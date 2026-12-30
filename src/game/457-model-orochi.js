/* 八岐大蛇のかたちと動き。首の先の位置は戦いの側(b.d.h)がきめ、首はここで曲線につなぐ。
   +z が前。根もとは苔むした小山のような胴で、背に杉と岩がはえている */
var orStyle = (kind, r, e) => ({
    r,
    ln: { scale: "#06181a", red: "#3c0814", horn: "#3c1c18", bone: "#6a4430", dark: "#08040c", fin: "#10102c", moss: "#12301c", wood: "#1c0c14", rock: "#1c1c2c", gold: "#5a3208" }[kind],
    st: { scale: [0.5, 0.58, 0.72], red: [0.72, 0.4, 0.5], horn: [0.72, 0.5, 0.5], bone: [0.8, 0.62, 0.62], dark: [0.8, 0.8, 0.9], fin: [0.6, 0.56, 0.86], moss: [0.52, 0.6, 0.66], wood: [0.6, 0.46, 0.62], rock: [0.58, 0.56, 0.76], gold: [0.76, 0.48, 0.42] }[kind],
    ...e,
  }),
  OR_FULL = { at: (u, v) => [u, v] }, // 絵をそのまま使う
  OR_N = 60, // 首の節
  OR_T = 72, // 尾の節
  OR_C = 120, // とぐろの節
  /** [前後, 高さ, 半幅, 上の厚み, 下の厚み] 後ろ→鼻先 */
  OR_SK = [
    [-0.95, 0.1, 0.5, 0.44, 0.44],
    [-0.6, 0.14, 0.78, 0.56, 0.48],
    [-0.15, 0.16, 0.98, 0.6, 0.42],
    [0.3, 0.15, 0.9, 0.56, 0.32],
    [0.7, 0.1, 0.66, 0.42, 0.24],
    [1.1, 0.05, 0.54, 0.32, 0.2],
    [1.5, 0.02, 0.5, 0.28, 0.18],
    [1.8, 0, 0.4, 0.23, 0.15],
    [1.95, -0.02, 0.2, 0.13, 0.09],
    [2.0, -0.03, 0.01, 0.01, 0.01],
  ],
  OR_JW = [
    [-0.4, -0.1, 0.62, 0.1, 0.24],
    [0.2, -0.16, 0.7, 0.09, 0.22],
    [0.8, -0.18, 0.54, 0.08, 0.17],
    [1.35, -0.16, 0.44, 0.08, 0.14],
    [1.7, -0.13, 0.3, 0.07, 0.1],
    [1.82, -0.1, 0.01, 0.01, 0.01],
  ],
  orV = vec(),
  orA = vec(),
  orB = vec(),
  orX = vec(),
  orY = vec(),
  orZ = vec(),
  orM = new Matrix4(),
  orI = new Matrix4(),
  orQ = new Quaternion(),
  orUp = [0, 1, 0.001],
  OrochiModel = class {
    constructor(scene) {
      let S = (this.S = inkUniforms({ key: [-0.42, 0.78, 0.46], rim: "#ffe0a0", rimK: 0.75, line: 0.026, sun: 0.3, inner: [0.3, 0.1, 0.06] })),
        T = (this.T0 = orochiTex()),
        r = rng(83),
        M = (this.M = { body: inkMat(S, T.body), head: inkMat(S, T.map), mound: inkMat(S, T.map) });
      M.head.gu.uWv.value.set(0.05, 0.04);
      M.mound.gu.uWv.value.set(0.02, 0.02);
      this.root = node(scene);
      this.up = node(this.root);
      this.buildBody(T, r);
      this.heads = OR_BASE.map((p, i) => this.buildHead(T, i, r));
      // 尾と、とぐろ
      let tube = (n, m, rf, len) =>
        new DynTube(n, m, rf, { uv: (b, s) => [s / TAU + 0.25, (-b * len) / 2.4], ln: "#06181a", st: (b, s) => (sin(s) < -0.7 ? [0.72, 0.4, 0.5] : [0.5, 0.58, 0.72]), g: -0.12, b: (b, s) => 0.08 * max(0, sin(s)) });
      this.tails = [0, 1].map(() => {
        let tb = tube(OR_T, 18, (q) => [lerp(1.25, 0.1, q ** 1.3), lerp(1.2, 0.1, q ** 1.3)], 26),
          g = node(this.root);
        addDyn(tb, M.body, g);
        let t = new Builder(orStyle("fin", T.fin[0]));
        for (let k = 0; k < 7; k++) {
          let a = (k / 7) * TAU;
          t.clump([[0, 0, 0], [cos(a) * 0.3, sin(a) * 0.3, 0.6], [cos(a) * 0.7, sin(a) * 0.55, 1.7]], [[0.12, 0.07], [0.24, 0.08], [0, 0]], { n: 8, m: 8, lw: -0.9, out: () => [cos(a), sin(a), 0.2] });
        }
        let tip = node(g);
        addMesh(t, M.head, tip);
        g.visible = !1;
        return { g, tb, tip, F: [] };
      });
      let cb = tube(OR_C, 18, (q) => { let k = smooth(q * 9) * (0.35 + 0.65 * smooth((1 - q) * 5)); return [1.05 * k + 0.06, 1.0 * k + 0.06]; }, 60);
      this.coil = { g: node(this.root), tb: cb, F: [], k: 0 };
      addDyn(cb, M.body, this.coil.g);
      this.coil.g.visible = !1;
      this.t = 0;
      this.mouths = OR_BASE.map(() => vec());
      this.mouth = this.mouths[0];
      this.hands = [this.mouths[0], this.mouths[1]];
      this.fx = new OrochiFx(scene, this);
      this.first = 1;
      this.bump = OR_BASE.map(() => 0);
      this.rise = 1;
    }
    buildBody(T, r) {
      // うろこの胴: 小山のような、とぐろ
      let b = new Builder(orStyle("scale", OR_FULL, { g: -0.12 })),
        tri = (x) => abs((((x % 2) + 2) % 2) - 1),
        loop = (cx, cy, cz, R, th, y1, n, a0, a1) =>
          b.surf(
            n,
            16,
            (u, v) => {
              let a = lerp(a0, a1, u),
                k = 1 - 0.75 * smooth((u - 0.8) / 0.2),
                q = v * TAU,
                rr = R + cos(q) * th * k;
              return [cx + sin(a) * rr * 1.25, cy + lerp(0, y1, u) + sin(q) * th * k, cz + cos(a) * rr * 0.72];
            },
            { uv: (u, v) => [((v + 0.25) % 1.0001), u * n * 0.09], lw: 1.1 },
          );
      loop(0, 0.6, -3.4, 8.2, 2.5, 0.6, 60, PI + 0.5, PI + TAU + 0.9);
      loop(0.4, 3.4, -3.8, 5.4, 2.2, 0.8, 48, 1.4, TAU + 2);
      loop(0, 5.6, -4.2, 2.8, 1.9, 0.6, 36, 0, TAU);
      // 首の根もとの肩
      for (let i = 0; i < 8; i++) {
        let p = OR_BASE[i];
        b.ball(p[0] * 0.52, 2.1 - abs(p[0]) * 0.09, 0.1 - abs(p[0]) * 0.16, 1.6, 1.7, 1.7, { n: 12, m: 18, uv: (u, v) => [0.2 + 0.6 * tri(u * 2), v * 2] });
      }
      this.body = node(this.up);
      addMesh(b, this.M.body, this.body);
      // 胸: 赤い蛇腹
      let c = new Builder(orStyle("red", OR_FULL, { g: -0.1 }));
      c.surf(26, 22, (u, v) => { let a = (u - 0.5) * 2.7, y = v * 5.4, w = 2.5 * sin(PI * (0.2 + 0.66 * v)); return [sin(a) * w * 1.15, y - 0.4, 0.2 + cos(a) * w * 0.98 + 0.5 * sin(v * PI)]; }, { uv: (u, v) => [((u - 0.5) * 0.24 + 1) % 1, v * 3.4], lw: 1.1, flip: !1 });
      this.chest = node(this.up);
      addMesh(c, this.M.body, this.chest);
      // 背の苔と、岩と、杉
      let m = new Builder(orStyle("moss", T.moss));
      for (let k = 0; k < 26; k++) {
        let a = r() * TAU,
          R = [8.4, 5.4, 2.6][k % 3],
          y = [2.9, 5.6, 7.4][k % 3],
          s = 0.8 + r() * 1.3;
        m.ball(sin(a) * R * 1.25, y + 0.1, cos(a) * R * 0.72 - 3.8, s * 1.5, s * 0.4, s, { n: 12, m: 26, uv: (u, v) => [abs(((u * 4) % 2) - 1), (v * 2.4) % 1], f: (x, yy, z) => 1 + 0.09 * sin(x * 7 + k) * cos(z * 6) + 0.05 * sin(x * 19 + z * 15) });
      }
      let sugi = (x, y, z, s, lean) => {
        m.at(x, y, z, lean * 0.6, r() * 6, lean, s);
        m.tube([[0, -0.6, 0], [0, 1.2, 0], [0, 4.4, 0]], [[0.24, 0.24], [0.17, 0.17], [0.05, 0.05]], { ...orStyle("wood", T.bark), n: 5, m: 8 });
        for (let k = 0; k < 5; k++) {
          let q = k / 4,
            R = lerp(1.25, 0.42, q),
            y0 = 1.0 + k * 0.78;
          m.surf(18, 5, (u, v) => { let a = u * TAU, w = R * v * (1 + 0.14 * sin(a * 6 + k * 2) * v); return [sin(a) * w, y0 + 1.15 - v * 1.25 - 0.14 * abs(sin(a * 3 + k)) * v, cos(a) * w]; }, { ...orStyle("moss", T.sugi), wrap: !0, flip: !0, lw: 1.1, w: (u, v) => v * 0.6 });
        }
        m.off();
      };
      for (let [x, y, z, s, l] of [[-7.6, 3, -5.4, 1.0, 0.16], [-4.4, 5.6, -5.8, 1.15, 0.1], [0.6, 7.4, -5, 1.3, -0.04], [4.8, 5.8, -5.4, 1.05, -0.12], [8.2, 3, -5.8, 1.1, -0.18], [-1.8, 7.2, -6, 0.85, 0.12], [2.9, 7, -6.2, 0.9, -0.14], [-9.8, 2.2, -4.2, 0.7, 0.24], [10, 2.2, -4, 0.75, -0.22]]) sugi(x, y, z, s, l);
      for (let k = 0; k < 9; k++) {
        let a = r() * TAU,
          s = 0.5 + r() * 0.7;
        m.ball(sin(a) * 6.4 * 1.25, 4.4, cos(a) * 6.4 * 0.72 - 3.6, s, s * 0.8, s * 0.9, { ...orStyle("rock", T.rock), n: 5, m: 8 });
      }
      // しめ縄の名ごり: 背の小さな祠
      m.at(-3.0, 7.0, -3.4, 0, 0.3, 0.08, 0.9);
      m.ball(0, 0.6, 0, 0.6, 0.55, 0.5, { ...orStyle("rock", T.rock), n: 6, m: 9 });
      m.at(0, 0, 0).off();
      addMesh(m, this.M.mound, (this.mound = node(this.up)));
    }
    buildHead(T, i, r) {
      let g = node(this.root),
        n = node(g),
        b = new Builder(orStyle("scale", T.skull, { g: -0.12 })),
        F = T.fin[i],
        big = i < 2 ? 1.18 : i < 4 ? 1.08 : i < 6 ? 1 : 0.94;
      n.scale.setScalar(1.08 * big);
      b.surf(
        36,
        30,
        (u, v) => {
          let a = u * TAU,
            c = cos(a),
            s = sin(a),
            [z, y, w, h, d] = sampleRow(OR_SK, v),
            x = Cn(c, 0.8) * w,
            br = Math.exp(-((z - 0.45) ** 2 / 0.12 + (abs(x) - 0.62) ** 2 / 0.05)) * 0.16;
          return [x, y + (s > 0 ? Cn(s, 0.82) * h + (s > 0.2 ? br : 0) : Cn(s, 0.8) * d), z];
        },
        { wrap: !0, uv: (u, v) => [u, v] },
      );
      for (let s of [-1, 1]) {
        // 目: 赤ほおずき
        b.at(s * 0.63, 0.36, 0.72, -0.05, s * 0.86, s * 0.3).ball(0, 0, 0, 0.29, 0.2, 0.15, orStyle("dark", T.eye, { n: 13, m: 18, b: 2.6, lw: 1.3 })).off();
        // まゆの、とがったうろこ
        b.tube([[s * 0.24, 0.42, 1.22], [s * 0.52, 0.62, 0.88], [s * 0.86, 0.72, 0.36], [s * 1.12, 0.78, -0.22]], [[0.05, 0.05], [0.15, 0.1], [0.17, 0.12], [0, 0]], orStyle("scale", T.scale, { n: 13, m: 10, uv: (u, v) => [0.5, 0.2 + v * 0.7] }));
        // 角
        b.tube([[s * 0.46, 0.55, -0.1], [s * 0.72, 1.0, -0.5], [s * 0.98, 1.34, -1.12], [s * 0.94, 1.9, -1.7]], [[0.2, 0.2], [0.16, 0.16], [0.11, 0.11], [0, 0]], orStyle("horn", T.horn, { n: 18, m: 12, g: -0.3 }));
        b.tube([[s * 0.8, 0.3, -0.3], [s * 1.2, 0.42, -0.7], [s * 1.5, 0.74, -1.2]], [[0.13, 0.13], [0.1, 0.1], [0, 0]], orStyle("horn", T.horn, { n: 10, m: 10, g: -0.3 }));
        // 鼻
        b.ball(s * 0.24, 0.14, 1.84, 0.1, 0.075, 0.09, orStyle("dark", T.dark, { n: 6, m: 9, lw: 0.4 }));
        // えらの、ひれ
        for (let [ex, ey, ez, w] of [[1.7, 0.7, -1.2, 0.24], [1.95, 0.16, -1.35, 0.27], [1.75, -0.4, -1.2, 0.24], [1.3, -0.8, -0.85, 0.19]])
          b.clump([[s * 0.66, ey * 0.3, -0.25], [s * lerp(0.8, ex, 0.5), ey * 0.75, ez * 0.42], [s * ex, ey, ez]], [[0.12, 0.06], [w, 0.09], [0, 0]], orStyle("fin", F, { out: (p) => [p[0], 0.2, 0.7], uv: (u, v) => [0.5 + 0.5 * cos(u * TAU), 1 - v], lw: -1, n: 10, w: (u, v) => v * v * 0.3 }));
        // きば
        tooth(b, [s * 0.36, -0.04, 1.62], [s * 0.4, -0.62, 1.74], 0.1, orStyle("bone", T.tooth, { lw: 0.8 }));
        for (let k = 0; k < 6; k++) tooth(b, [s * (0.47 + k * 0.035), -0.04, 1.36 - k * 0.2], [s * (0.48 + k * 0.035), -0.24 - (k % 2) * 0.08, 1.38 - k * 0.2], 0.062, orStyle("bone", T.tooth, { lw: 0.6 }));
      }
      // 口の中
      b.surf(10, 8, (u, v) => { let [z, y, w] = sampleRow(OR_SK, 0.25 + v * 0.62); return [(u - 0.5) * 2 * w * 0.8, y - 0.12 - 0.06 * sin(u * PI), z]; }, { ...orStyle("red", T.mouth), lw: 0, flip: !0, uv: (u, v) => [0.5, 0.3 + v * 0.5] });
      // とさか: 頭から首へ
      for (let k = 0; k < 7; k++) {
        let q = k / 6,
          L = (0.7 + 0.75 * sin(q * PI * 0.8 + 0.5)) * (i < 2 ? 1.2 : 1);
        b.clump([[0, 0.6 - q * 0.1, 0.35 - q * 1.3], [0, 0.7 + L * 0.55, 0.05 - q * 1.45], [0, 0.72 + L, -0.55 - q * 1.7]], [[0.24, 0.07], [0.3, 0.05], [0, 0]], orStyle("fin", F, { out: () => [1, 0, 0], uv: (u, v) => [0.5 + 0.5 * cos(u * TAU), 1 - v], n: 16, m: 10, lw: -0.95, w: (u, v) => v * v * 0.25 }));
      }
      // ひたいの金のかざり
      i < 2 && b.at(0, 0.62, 0.72, -0.7, 0, 0).plate([-0.16, -0.12, 0.16, -0.12, 0.24, 0.1, 0.08, 0.12, 0, 0.42, -0.08, 0.12, -0.24, 0.1], 0.06, orStyle("gold", T.gold, { bulge: 0.5, g: -1 })).off();
      addMesh(b, this.M.head, n);
      let j = node(n, 0, -0.12, -0.2),
        q = new Builder(orStyle("red", T.jaw));
      q.surf(26, 16, (u, v) => { let a = u * TAU, c = cos(a), s = sin(a), [z, y, w, h, d] = sampleRow(OR_JW, v); return [Cn(c, 0.82) * w, y + (s > 0 ? s * h * (1 - 1.5 * (1 - abs(c)) * (v < 0.9 ? 1 : 0)) : Cn(s, 0.85) * d), z]; }, { wrap: !0, uv: (u, v) => [u, v] });
      for (let s of [-1, 1]) {
        tooth(q, [s * 0.28, -0.12, 1.5], [s * 0.31, 0.26, 1.58], 0.075, orStyle("bone", T.tooth, { lw: 0.7 }));
        for (let k = 0; k < 5; k++) tooth(q, [s * (0.38 + k * 0.05), -0.12, 1.24 - k * 0.22], [s * (0.39 + k * 0.05), 0.1, 1.26 - k * 0.22], 0.05, orStyle("bone", T.tooth, { lw: 0.6 }));
      }
      // あごの下のひげ
      for (let k = 0; k < 5; k++) {
        let x = (k - 2) / 2;
        q.clump([[x * 0.36, -0.3, 0.7 - abs(x) * 0.6], [x * 0.46, -0.72, 0.5 - abs(x) * 0.7], [x * 0.4, -1.15 + abs(x) * 0.25, 0.05 - abs(x) * 0.7]], [[0.09, 0.06], [0.15, 0.09], [0, 0]], orStyle("fin", F, { n: 9, m: 8, lw: -0.9, out: (p) => [p[0], -0.4, 0.4], uv: (u, v) => [0.5 + 0.5 * cos(u * TAU), 1 - v], w: (u, v) => v * v * 0.8 }));
      }
      addMesh(q, this.M.head, j);
      // ふたまたの舌
      let w = new Builder(orStyle("red", T.tongue));
      w.tube([[0, 0, 0], [0, 0.03, 0.7], [0, 0, 1.3]], [[0.13, 0.05], [0.11, 0.045], [0.06, 0.03]], { n: 8, m: 8, up: [0, 1, 0], lw: 0.6 });
      for (let s of [-1, 1]) w.tube([[0, 0, 1.26], [s * 0.1, 0.05, 1.55], [s * 0.26, 0.14, 1.85]], [[0.045, 0.03], [0.035, 0.025], [0, 0]], { n: 6, m: 6, up: [0, 1, 0], lw: 0.6 });
      let to = node(j, 0, -0.06, 0.55);
      addMesh(w, this.M.head, to);
      // 首
      let rf = (v) => { let k = lerp(0.6, 1.12, smooth(v * 1.15)) * big; return [k * 0.95, k]; },
        tb = new DynTube(OR_N, 18, rf, { uv: (v, s) => [s / TAU + 0.25, (-v * 13) / 2.4], ln: "#06181a", st: (v, s) => (sin(s) < -0.7 ? [0.72, 0.4, 0.5] : [0.5, 0.58, 0.72]), g: -0.12, b: (v, s) => 0.08 * max(0, sin(s)) });
      addDyn(tb, this.M.body, this.root);
      // 首の背びれ
      let fb = new Builder(orStyle("fin", F));
      fb.clump([[0, -0.2, 0.1], [0, 0.3, 0], [0, 0.82, -0.6]], [[0.4, 0.07], [0.36, 0.05], [0, 0]], { out: () => [1, 0, 0], uv: (u, v) => [0.5 + 0.5 * cos(u * TAU), 1 - v], n: 12, m: 8, lw: 0.8 });
      let geo = fb.build(),
        NF = 13,
        fi = new Tl(geo, this.M.head.t, NF),
        fl = new Tl(geo, this.M.head.l, NF);
      fi.customDepthMaterial = this.M.head.d;
      fi.frustumCulled = fl.frustumCulled = !1;
      fi.castShadow = !0;
      this.root.add(fi, fl);
      return { i, g, n, j, to, tb, fi, fl, NF, big, F: [], p: null, d: vec(0, -0.2, 1), jw: 0.1, roll: 0, ey: 1 };
    }
    update(f, b, dt, st = b.st, r = b.t) {
      this.t += dt;
      let T = this.t,
        S = this.S,
        D = b.d,
        mv = b.mv,
        id = st === "move" && mv ? mv.id : "",
        d = (mv && mv.d) || {},
        t = r,
        fr = dt * 60,
        E = (k) => 1 - Math.pow(1 - k, fr),
        [ps, pf] = gsL(b, f.p.x, f.p.z),
        dead = st === "dead",
        rise = 1,
        roar = 0;
      if (st === "intro") {
        rise = smooth((t / 60 - 0.1) / 0.9);
        t / 60 > 1.5 && t / 60 < 2.4 && (roar = 1);
      } else if (st === "break") t > 64 && (roar = 1);
      else if ((id === "oshi" || id === "yairo" || id === "yatsu") && t < 34) roar = smooth(t / 10);
      let cr = dead ? smooth((t - 6) / 60) : 0,
        dis = (S.uDis.value = dead ? clamp((t - 74) / 110) : 0);
      S.uFade.value = b.vis ?? 1;
      S.uTm.value = T;
      this.root.visible = dis < 1;
      this.root.position.set(b.x, 0, b.z);
      this.root.rotation.set(0, b.dir, 0);
      let hara = id === "hara" ? (t < 40 ? smooth(t / 34) : 1 - smooth((t - 40) / 6)) : 0,
        sq = 1 + 0.012 * sin(T * 1.4);
      this.up.position.set(0, -7 * (1 - rise) + hara * 1.7 - cr * 0.9, hara * 0.8 - (id === "hara" && t > 40 && t < 80 ? -1.4 * (1 - smooth((t - 50) / 30)) : 0));
      this.up.rotation.x = -0.1 * hara + (id === "hara" && t > 40 ? 0.12 * (1 - smooth((t - 48) / 30)) : 0);
      this.up.scale.set(1, sq, 1);
      this.root.updateMatrixWorld(!0);
      for (let H of this.heads) {
        let i = H.i,
          h = D.h[i],
          B = OR_BASE[i],
          p = h.p.slice(),
          own = h.own && h.own === mv,
          yo = h.yoi > 0,
          low = p[1] < 1.3,
          jw = 0.06 + 0.05 * max(0, sin(T * 0.9 + i * 1.7)),
          look = [ps, 1.2, pf],
          k = 0.32,
          aim = null,
          roll = 0.08 * sin(T * 0.8 + i * 2.1),
          ey = 1;
        // ふだんのゆらぎ
        let w = yo || low ? 0 : 1;
        p[0] += w * 0.45 * sin(T * 0.7 + i * 1.9);
        p[1] += w * 0.35 * sin(T * 1.05 + i * 1.3);
        p[2] += w * 0.35 * cos(T * 0.6 + i * 2.3);
        if (st === "intro") {
          let q = smooth((t / 60 - 0.12 * ((i * 5) % 8)) / 0.8);
          p = [B[0] * lerp(0.5, 1, q), lerp(-4, B[1], q) + 1.1 * sin(q * PI), B[2] - 1.6 * (1 - q)];
        } else if (st === "break" && t < 64) {
          p = [B[0] + 1.6 * sin(t * 0.19 + i * 1.7), B[1] * 0.72 + 1.5 * sin(t * 0.23 + i), 3.4 + 1.4 * cos(t * 0.21 + i * 2)];
          jw = 0.7;
          aim = [sin(t * 0.17 + i), 0.5 * sin(t * 0.26 + i * 2), 1];
        } else if (dead) {
          let q = smooth((t - 6 - ((i * 3) % 8) * 5) / 26);
          p = [lerp(B[0], B[0] * 1.02, q), lerp(B[1] + 1.2 * sin(t * 0.3 + i) * (1 - q), 0.62, q * q), lerp(B[2], 6.4 + (i % 3) * 1.5, q)];
          jw = 0.75 - 0.3 * q;
          aim = [0.35 * sin(i * 3), lerp(0.4, -0.05, q), 1];
          roll = q * (i % 2 ? 1 : -1) * 0.8;
          ey = 1 - 0.8 * q;
          k = 0.5;
        }
        if (yo) {
          aim = [0.25 * sin(i * 2.4), -0.06, 1];
          roll = (i % 2 ? 1 : -1) * (0.75 + 0.08 * sin(T * 2.2));
          jw = 0.35 + 0.1 * max(0, sin(T * 2.2));
          ey = 0.2;
          p[1] += 0.05 * sin(T * 2.2);
        } else if (st === "down") {
          aim = [0.4 * sin(i * 3), -0.05, 1];
          roll = (i % 2 ? 1 : -1) * 0.4;
          jw = 0.4;
          ey = b.downT - t < 24 ? 1 : 0.35;
        } else if (own && d.B) {
          let q = d.B.filter((q) => q.i === i).pop();
          if (q) {
            let u = t - q.t0 - q.W;
            jw = u < -9 ? lerp(0.25, 1.15, smooth((u + q.W) / 22)) : u < 0 ? 1.25 : 0.04;
            let [s1, w1] = gsL(b, q.z.x, q.z.z);
            look = [s1, -0.6, w1 + (u > -9 ? 4 : 0)];
            u > -9 && (aim = [s1 - B[0] * 0.5, u < 0 ? -2.6 : -0.25, w1 + 1]);
            k = 0.6;
            low && (roll = 0);
          }
        } else if (id === "nagi" && d.h === i) {
          jw = t > d.W - 8 ? 0.9 : 0.4;
          let L = hypot(p[0], p[2]) || 1;
          aim = [p[0] / L - (d.s * p[2]) / L * (t > d.W ? 0.9 : 0), -0.05, p[2] / L + (d.s * p[0]) / L * (t > d.W ? 0.9 : 0)];
          k = t > d.W - 4 ? 1 : 0.4;
        } else if (id === "doku" && own) {
          jw = 0.35 + 0.7 * max(0, sin(t * 0.28 + d.H.indexOf(i) * PI));
        } else if (id === "hono" && own) {
          let e = d.H.indexOf(i),
            s = e ? -d.s0 : d.s0,
            u = clamp((t - d.W) / d.A);
          jw = t > d.W - 24 ? 1.1 : 0.4;
          // 火の帯の向き。横の + は場の − なので、裏がえす
          let a = s * 0.3 - s * 1.5 * u;
          aim = [-sin(-a), t < d.W ? 0.1 : -0.14, cos(a)];
          k = 0.6;
        } else if (id === "yairo") {
          let o = OR_LANE[i],
            m = floor((t - d.A + d.P) / d.P),
            u = t - d.A - (m - 1) * d.P,
            me = m > 0 && m <= d.n && (d.c + m - 1) % 2 === o % 2,
            ch = (d.c + m) % 2 === o % 2 && m < d.n;
          jw = me && u < 18 ? 1.25 : ch ? 0.75 : 0.15;
          aim = [0, me && u < 18 ? -0.12 : 0.12, 1];
          k = 0.5;
        }
        if (roar) {
          jw = max(jw, 1.15 * roar);
          aim = [0.3 * sin(i * 2), 0.5, 1];
          p[0] += 0.12 * sin(T * 40 + i);
        }
        let sh = this.bump[i] = max(0, this.bump[i] - dt * 4);
        H.p ? gsTo(H.p, p, this.first ? 1 : E(k)) : (H.p = p.slice());
        let P = H.p;
        orV.set(...(aim || [look[0] - P[0], look[1] - P[1], look[2] - P[2]])).normalize();
        orV.y = clamp(orV.y, -0.95, 0.8);
        H.d.lerp(orV, this.first ? 1 : E(aim ? 0.3 : 0.14)).normalize();
        H.jw += (jw - H.jw) * E(0.42);
        H.roll += (roll - H.roll) * E(0.14);
        H.ey += (ey - H.ey) * E(0.2);
        // 首の通り道: 頭のうしろ → 弓なり → 肩 → 胴の中
        let root = [B[0] * 0.52, 2.3 - abs(B[0]) * 0.09 + this.up.position.y, 0.2 - abs(B[0]) * 0.16],
          dx = P[0] - root[0],
          dz = P[2] - root[2],
          L = hypot(dx, P[1] - root[1], dz),
          sl = max(0, 13 - L),
          flat = low ? clamp((L - 5) / 9) : 0,
          sg = i % 2 ? 1 : -1,
          bk = 1.5,
          y0 = P[1] + 0.05,
          C = [
            [P[0] - H.d.x * 0.35, y0 - H.d.y * 0.35, P[2] - H.d.z * 0.35],
            [P[0] - H.d.x * bk, y0 - H.d.y * bk + 0.12, P[2] - H.d.z * bk],
            [lerp(root[0], P[0], 0.72) + sg * sl * 0.1 * sin(T * 0.8 + i), max(0.9, lerp(root[1], P[1], 0.72) + 0.4 + sl * 0.1 + flat * 1.4), lerp(root[2], P[2], 0.66) - sl * 0.08],
            [lerp(root[0], P[0], 0.4) + sg * (0.5 + sl * 0.12), max(1.2, lerp(root[1], P[1], 0.45) + 0.8 + sl * 0.2 + flat * 2.6), lerp(root[2], P[2], 0.36) + sl * 0.1],
            [root[0] + dx * 0.12, root[1] + 1.5, root[2] + 0.9 + dz * 0.05],
            [root[0], root[1] - 0.2, root[2] - 0.4],
          ],
          pts = spline(C, OR_N);
        H.F = frames(pts, orUp, H.F);
        Hw(H.F);
        H.tb.set(pts, H.F);
        for (let q = 0; q < H.NF; q++) {
          let N = 6 + Math.round((q * (OR_N - 18)) / H.NF),
            F = H.F[N],
            c = pts[N],
            R = H.tb.R[N][1],
            s = 0.75 + R * 0.55;
          orX.set(F[0], F[1], F[2]);
          orY.set(F[3], F[4], F[5]);
          orZ.set(-F[6], -F[7], -F[8]);
          orX.crossVectors(orY, orZ);
          orM.makeBasis(orX, orY, orZ);
          orQ.setFromRotationMatrix(orM);
          orA.set(...c).addScaledVector(orY, R * 0.88);
          orB.set(s, s * (1 + 0.1 * sin(T * 4 - q * 0.5)), s);
          orM.compose(orA, orQ, orB);
          H.fi.setMatrixAt(q, orM);
          H.fl.setMatrixAt(q, orM);
        }
        H.fi.instanceMatrix.needsUpdate = H.fl.instanceMatrix.needsUpdate = !0;
        // 頭
        H.g.position.set(...P);
        orX.set(0, 1, 0).cross(H.d).normalize();
        orY.crossVectors(H.d, orX);
        orM.makeBasis(orX, orY, H.d);
        H.g.quaternion.setFromRotationMatrix(orM);
        H.n.rotation.set(0, 0, H.roll + (roar ? sin(T * 37 + i) * 0.05 * roar : 0) + sh * 0.2 * sin(T * 50));
        H.n.position.set(0, 0, 0.25);
        H.j.rotation.x = H.jw * 0.62;
        let lick = max(0, sin(T * 1.3 + i * 2.7) - 0.86) * 7;
        H.to.scale.set(1, 1, 0.55 + (yo ? 0.7 : lick * 0.8) + (H.jw > 0.8 ? 0.35 : 0));
        H.to.position.y = -0.06 + (H.jw < 0.2 ? 0.03 : 0);
        H.to.rotation.x = yo ? 0.35 : sin(T * 22 + i) * 0.12 * lick - 0.1;
        H.g.updateMatrixWorld(!0);
        this.mouths[i].set(0, -0.1, 1.7).applyMatrix4(H.n.matrixWorld);
      }
      // 尾: 谷川からそびえて、ふりおろす
      this.tails.forEach((q, k) => {
        let L = id === "o" && d.L && d.L.filter((_, j) => j % 2 === k).pop();
        q.g.visible = !!L;
        if (!L) return;
        let u = t - L.t0,
          up = smooth(u / 22),
          hit = clamp((u - d.W + 9) / 9),
          out = smooth((u - d.W - 26) / 18),
          an = lerp(1.32 - 0.1 * sin(u * 0.12), 0, hit * hit),
          len = lerp(4, 20, up) * (1 - out * 0.95),
          s0 = gsL(b, L.x, L.z),
          // 場の角 → 体から見た向き
          dir = wrapAng(L.a - b.dir),
          sx = sin(dir),
          cz = cos(dir),
          y0 = -1.5 * (1 - up) - 2.4 * out + 0.4,
          pts = [];
        for (let j = 0; j <= 8; j++) {
          let v = j / 8,
            a = an * (1 - 0.35 * v * v) + (1 - hit) * 0.25 * sin(v * 3 + u * 0.12),
            pr = pts[j - 1];
          j ? pts.push([pr[0] + sx * cos(a) * (len / 8), max(0.35 * (1 - v) + 0.15, pr[1] + sin(a) * (len / 8)), pr[2] + cz * cos(a) * (len / 8)]) : pts.push([s0[0] - sx * 1.6, y0 - 1.2, s0[1] - cz * 1.6]);
        }
        let P = spline(pts, OR_T);
        q.F = frames(P, orUp, q.F);
        Hw(q.F);
        q.tb.set(P, q.F);
        let e = P[OR_T],
          e0 = P[OR_T - 3];
        q.tip.position.set(...e);
        orA.set(e[0] - e0[0], e[1] - e0[1], e[2] - e0[2]).normalize();
        q.tip.quaternion.setFromUnitVectors(gsFwd, orA);
      });
      // とぐろ
      let z = id === "maki" && d.z,
        c = this.coil;
      c.k = damp(c.k, id === "maki" && t < d.A + d.n * d.P - 20 ? 1 : 0, 6, dt);
      c.g.visible = c.k > 0.02;
      if (c.g.visible) {
        let R = z ? (z.t > 0 ? max(z.rr, 2) : lerp(16.5, 14.4, smooth((z.t + 40) / 40))) : 16.5,
          pts = [];
        z && z.t >= z.act && (R = 2 + (c.R || 0));
        for (let j = 0; j <= 40; j++) {
          let v = j / 40,
            a = v * TAU * 1.04 + T * 0.9;
          pts.push([sin(a) * R * (1 + 0.02 * sin(v * 40)), lerp(-1.6, 0.62, c.k) + 0.2 * sin(v * 30 + T * 6) + (v > 0.96 ? -0.5 : 0), b.z * 1 - cos(b.dir) * 0 + cos(a) * R]);
        }
        // 場のまん中は、体から前へ b.z のところ
        let P = spline(pts, OR_C);
        c.F = frames(P, orUp, c.F);
        Hw(c.F);
        c.tb.set(P, c.F);
      }
      this.first = 0;
      let g = D.g ?? 0,
        lead = own2(D, mv);
      this.lead = lead ?? g;
      this.mouth = this.mouths[this.lead];
      this.fx.update(f, b, dt, st, t, this);
    }
    head3(o) {
      return o.copy(this.heads[0].g.position).applyMatrix4(this.root.matrixWorld);
    }
  },
  /** いま技を出している首 */
  own2 = (D, mv) => {
    if (!mv) return null;
    let h = D.h && D.h.find((h) => h.own === mv);
    return h ? h.i : null;
  };
