/* がしゃどくろのかたちと動き。+z が前、x の負が右。手と頭の位置は戦いの側(b.d.H, b.d.h)がきめる */
var gsStyle = (kind, r, e) => ({
    r,
    ln: { bone: "#4a2c3c", dark: "#0a0610", hair: "#080410", cloth: "#1c0818", white: "#5a5070", bead: "#2a0820", gold: "#5a3208", wood: "#1c1018", dirt: "#1c101c", rope: "#5a3a20" }[kind],
    st: { bone: [0.66, 0.56, 0.74], dark: [0.8, 0.8, 0.9], hair: [0.5, 0.46, 0.7], cloth: [0.55, 0.4, 0.62], white: [0.76, 0.74, 0.92], bead: [0.6, 0.4, 0.6], gold: [0.76, 0.48, 0.42], wood: [0.6, 0.46, 0.62], dirt: [0.56, 0.48, 0.66], rope: [0.72, 0.56, 0.62] }[kind],
    ...e,
  }),
  GS_ARM = 6.1,
  gsP = vec(),
  gsQ = vec(),
  gsE = vec(),
  gsA = vec(),
  gsC = vec(),
  gsPole = vec(),
  gsFwd = vec(0, 0, 1),
  gsM = new Matrix4(),
  gsEu = new Euler(0, 0, 0, "YXZ"),
  gsQt = new Quaternion(),
  /** 手のかたち: r ひねり(+で手のひらが内)、p 上むき、c 指のまがり、w 指のひらき */
  GS_CLAW = { r: 0, p: 0, c: 0.52, w: 0.2 },
  GS_FLAT = { r: 0, p: 0, c: 0.05, w: 0.32 },
  gsBone = (b, a, c, r0, r1, tex, e = {}) => {
    // 両はしがふくらんだ長い骨
    let d = [c[0] - a[0], c[1] - a[1], c[2] - a[2]],
      at = (t) => [a[0] + d[0] * t, a[1] + d[1] * t, a[2] + d[2] * t];
    b.tube([at(-0.02), at(0.04), at(0.13), at(0.5), at(0.87), at(0.96), at(1.02)], [[r0 * 0.5, r0 * 0.45], [r0 * 1.1, r0 * 0.95], [r0 * 0.68, r0 * 0.62], [(r0 + r1) * 0.29, (r0 + r1) * 0.27], [r1 * 0.68, r1 * 0.62], [r1 * 1.1, r1 * 0.95], [r1 * 0.5, r1 * 0.45]], { ...gsStyle("bone", tex), n: 18, m: 12, uv: (u, v) => [0.5 + 0.42 * cos(u * TAU), 0.12 + 0.76 * v], ...e });
  },
  GashaModel = class {
    constructor(scene) {
      let S = (this.S = inkUniforms({ key: [-0.42, 0.78, 0.46], rim: "#a8ffc8", rimK: 0.7, line: 0.026, sun: 0.2, inner: [0.06, 0.3, 0.16] })),
        T = (this.T0 = gashaTex()),
        r = rng(45),
        M = (this.M = {});
      for (let k of ["body", "head"]) M[k] = inkMat(S, T.map);
      M.body.gu.uWv.value.set(0.05, 0.06);
      M.head.gu.uWv.value.set(0.12, 0.1);
      this.root = node(scene);
      this.up = node(this.root); // もぐるときに下がる
      this.chest = node(this.up, 0, -0.6, -0.4);
      this.head = node(this.up, 0, 6.3, 2.6);
      this.jaw = node(this.head, 0, -0.55, -0.35);
      this.buildChest(T, r);
      this.buildHead(T, r);
      this.buildArms(T, r);
      this.buildNeck(T, r);
      this.buildMound(T, r);
      this.bones = new GashaBones(scene, this);
      this.sway = new Sway();
      this.t = 0;
      this.mouth = vec();
      this.hands = [vec(), vec()];
      this.heart = vec();
      this.hp = [0, 6.3, 2.6];
      this.Hp = GS_HAND.map((h) => h.slice());
      this.G = [0, 1].map(() => ({ ...GS_CLAW, y: 0 }));
      this.jw = 0.1;
      this.ln = 0;
      this.pt = 0.2;
      this.yw = 0;
      this.cr = 0;
    }
    buildChest(T, r) {
      let b = new Builder(gsStyle("bone", T.bone, { lw: 1 }));
      // 背骨
      for (let k = 0; k < 9; k++) {
        let y = 0.2 + k * 0.6,
          z = -1.0 + 0.22 * sin(k * 0.42);
        b.ball(0, y, z, 0.42 - k * 0.012, 0.27, 0.4, { n: 8, m: 14, r: T.old });
        b.tube([[0, y, z - 0.3], [0, y - 0.1, z - 0.75], [0, y - 0.3, z - 1.02]], [[0.13, 0.17], [0.09, 0.15], [0, 0]], { r: T.old, n: 6, m: 8 });
      }
      // 肋骨
      for (let k = 0; k < 7; k++) {
        let y = 4.95 - k * 0.56,
          W = [1.25, 1.75, 2.05, 2.2, 2.2, 2.05, 1.8][k],
          D = [1.0, 1.35, 1.6, 1.72, 1.7, 1.5, 1.15][k],
          open = k > 4;
        for (let s of [-1, 1]) {
          let brk = s > 0 && k === 3; // 折れた一本
          b.tube(
            [
              [s * 0.3, y, -1.0],
              [s * W * 0.68, y + 0.12, -1.2],
              [s * W, y - 0.22, -0.3],
              [s * W * 0.94, y - 0.6, D * 0.55],
              ...(brk ? [[s * W * 0.8, y - 0.78, D * 0.86]] : [[s * W * 0.55, y - 0.86, D], [s * (open ? 0.75 : 0.26), y - 0.82 + (open ? 0.16 : 0), D * (open ? 1.02 : 1.08)]]),
            ],
            [[0.17, 0.2], [0.2, 0.24], [0.2, 0.25], [0.19, 0.24], [0.17, 0.22], brk || open ? [0.05, 0.06] : [0.16, 0.2]],
            { n: 30, m: 10, up: [0, 1, 0], r: k % 2 ? T.bone : T.old, uv: (a, v) => [0.5 + 0.5 * cos(a * TAU), (v * 2) % 1] },
          );
        }
      }
      // 胸骨と鎖骨、肩甲骨
      b.tube([[0, 4.7, 1.0], [0, 3.9, 1.55], [0, 2.9, 1.86], [0, 2.2, 1.78]], [[0.34, 0.16], [0.28, 0.16], [0.26, 0.15], [0.1, 0.08]], { n: 14, m: 12, up: [0, 0, 1] });
      for (let s of [-1, 1]) {
        b.tube([[s * 0.18, 4.72, 1.0], [s * 1.0, 5.1, 0.95], [s * 1.8, 5.12, 0.35], [s * 2.5, 4.9, 0.05]], [[0.24, 0.22], [0.16, 0.16], [0.16, 0.16], [0.26, 0.24]], { n: 14, m: 10 });
        b.at(s * 1.75, 4.2, -1.25, 0.1, s * 0.35, s * 0.12).plate([-0.75, 0.7, -0.85, 0.2, -0.3, -1.3, 0.1, -1.5, 0.5, -0.5, 0.8, 0.5, 0.75, 0.85, 0, 0.75].map((v, i) => (i % 2 ? v : v * s)).reduce((a, v, i, L) => (s > 0 ? [...a, v] : a.concat(i % 2 ? [] : [L[L.length - 2 - i], L[L.length - 1 - i]])), []), 0.22, { r: T.old, bulge: 0.5 }).off();
        b.ball(s * 2.5, 4.72, 0.0, 0.5, 0.48, 0.48, { n: 10, m: 14, r: T.old });
      }
      addMesh(b, this.M.body, this.chest);
      // 胸の火(弱点)。FX がまわりに炎をのせる
      let c = new Builder(gsStyle("bone", T.fire, { ln: "#0c5a40", b: 2.4, st: [1, 1, 1] }));
      c.ball(0, 0, 0, 0.62, 0.72, 0.6, { n: 14, m: 18, f: (x, y) => 1 + 0.12 * y + 0.1 * max(0, y) ** 2 });
      this.core = node(this.chest, 0, 3.2, 0.15);
      addMesh(c, this.M.body, this.core, { shadow: !1 });
      // ぼろの袈裟: 左肩から
      let q = new Builder(gsStyle("cloth", T.cloth)),
        kz = new Builder(gsStyle("cloth", T.cloth));
      for (let f of [0, 1]) {
        let hem = Array.from({ length: 19 }, () => 0.78 + r() * 0.3);
        r = rng(45);
        kz.surf(
          18,
          14,
          (u, v) => {
            let a = (u - 0.5) * 2,
              L = hem[Math.round(u * 18)],
              w = 1 + v * 0.35;
            return [2.35 + a * 0.55 * w + 0.55 * sin(v * 1.9), 5.42 - v * 3.6 * L - 0.35 * a * a, (a > 0 ? 1 : 1) * (a * 1.15 * w) + 0.1 + 0.12 * sin(a * 7 + v * 5) * v + f * 0.05];
          },
          { flip: !f, lw: 0, w: (u, v) => 0.05 + v * 0.8 },
        );
      }
      kz.tube(Array.from({ length: 11 }, (_, k) => { let a = k / 5 - 1; return [2.35 + a * 0.55 + 0.02, 5.44 - 0.35 * a * a, a * 1.15 + 0.1]; }), [[0.09, 0.13], [0.09, 0.13]], gsStyle("gold", T.gold, { n: 14, m: 8, g: -0.6 }));
      addMesh(kz, this.M.head, this.chest, { line: !1 });
      // 刺さった槍と矢
      let W = gsStyle("wood", T.wood),
        I = gsStyle("bone", T.iron, { ln: "#1c2438", g: -0.5 });
      q.tube([[-1.5, 5.0, -0.6], [-2.4, 7.2, -1.8], [-3.05, 8.8, -2.7]], [[0.08, 0.08], [0.07, 0.07]], { ...W, n: 6, m: 8 });
      q.tube([[-1.5, 5.0, -0.6], [-1.3, 4.5, -0.35], [-1.12, 4.05, -0.1]], [[0.1, 0.07], [0.13, 0.05], [0, 0]], { ...I, n: 7, m: 8 });
      for (let [x, y, z, a, c2] of [
        [1.2, 5.2, -1.0, 0.7, 0.4],
        [0.6, 5.0, -1.3, 0.3, 0.9],
        [-0.8, 4.6, -1.5, -0.4, 1.0],
      ]) {
        let e = [x + a * 1.7, y + 1.7, z - c2 * 1.4];
        q.tube([[x, y, z], e], 0.035, { ...W, n: 3, m: 6 });
        for (let k = 0; k < 3; k++) q.at(e[0], e[1], e[2], -c2 * 0.7, (k / 3) * TAU, -a * 0.8).plate([0.02, -0.55, 0.18, -0.4, 0.18, 0.05, 0.02, -0.05], 0.02, gsStyle("white", T.white, { rings: 1, lw: 0.5 })).off();
      }
      addMesh(q, this.M.head, this.chest);
      // 首の大数珠
      let j = new Builder(gsStyle("bead", T.bead, { g: -0.4 }));
      for (let k = 0; k < 22; k++) {
        let a = (k / 22) * TAU,
          big = k === 0,
          fr = max(0, cos(a));
        j.ball(sin(a) * 1.72, 5.35 - fr * 1.05 - 0.15 * cos(a * 2), 0.1 + cos(a) * (1.35 + fr * 0.45), big ? 0.44 : 0.29, big ? 0.44 : 0.29, big ? 0.44 : 0.29, { n: 10, m: 14, uv: (u, v) => [0.5, 1 - v] });
      }
      for (let s of [-0.13, 0.13]) j.tube([[s, 3.95, 2.0], [s * 1.5, 3.4, 2.12], [s * 2, 2.8, 2.05]], [[0.06, 0.06], [0.14, 0.14], [0.19, 0.17]], { ...gsStyle("bead", T.bead), n: 8, m: 9, w: (a, v) => v * 0.5 });
      addMesh(j, this.M.body, this.chest);
    }
    buildHead(T, r) {
      let b = new Builder(gsStyle("bone", T.skull)),
        F = (a, v, p) => [p[2] > -0.2 ? 0.5 + p[0] * 0.3 : 0.5 + p[0] * 0.2, 0.46 - (p[1] - 0.1) * 0.28];
      // 頭蓋: 眼窩・こめかみ・眉の峰・頬・上あごを、ひとつづきの面に彫る
      let G = (x, y, z, X, Y, Z, R) => Math.exp(-((x - X) ** 2 + (y - Y) ** 2 + (z - Z) ** 2) / (R * R));
      b.ball(0, 0.42, -0.25, 1.36, 1.3, 1.62, {
        n: 60,
        m: 84,
        uv: F,
        f: (x, y, z) => {
          let k = 1,
            X = abs(x);
          k -= 0.1 * smooth((-y - 0.1) / 0.5) * (z > 0 ? 0.6 : 1); // 下はしぼむ
          k -= 0.15 * G(X, y, z, 0.88, 0.02, 0.42, 0.34); // こめかみ
          k += 0.06 * smooth((z - 0.5) / 0.4) * smooth((0.35 - abs(y - 0.1)) / 0.3); // ひたい
          k -= 0.34 * G(X, y, z, 0.43, -0.2, 0.88, 0.25); // 眼窩
          let e = 0.02 + 0.3 * clamp((X - 0.06) / 0.62); // つりあがる眉の峰
          k += 0.1 * Math.exp(-(((y - e) / 0.085) ** 2)) * smooth((0.86 - X) / 0.2) * smooth((z - 0.2) / 0.4);
          k -= 0.07 * G(X, y, z, 0, 0.1, 1, 0.14); // 眉間のしわ
          k += 0.13 * G(X, y, z, 0.62, -0.52, 0.6, 0.22); // 頬
          k += 0.1 * G(X, y, z, 0, -0.62, 0.78, 0.3); // 上あごのもと
          k -= 0.035 * Math.exp(-((x / 0.03) ** 2)) * smooth((y - 0.3) / 0.3); // 頭のまん中の縫い目
          return k;
        },
      });
      let boneUv = (o) => (u, v) => [0.1 + 0.8 * v, o + 0.3 * (0.5 - 0.5 * cos(u * TAU))];
      for (let s of [-1, 1]) {
        // 眼窩: 奥の闇と、まわりの骨のふち
        b.at(s * 0.57, 0.1, 1.06, 0.06, s * 0.34, s * 0.34);
        b.ball(0, 0, 0.02, 0.47, 0.38, 0.26, gsStyle("dark", T.dark, { n: 14, m: 26, lw: 0 }));
        b.tube(Array.from({ length: 29 }, (_, k) => { let a = (k / 28) * TAU; return [cos(a) * 0.49, sin(a) * 0.4 + 0.03 * cos(a * 2), 0.13 + 0.03 * cos(a) - 0.03 * sin(a)]; }), (v) => [0.075 + 0.05 * max(0, sin(v * TAU)), 0.085 + 0.05 * max(0, sin(v * TAU))], { n: 44, m: 12, r: T.bone, uv: boneUv(0.1) });
        // 目じりのしわ
        for (let k = 0; k < 3; k++) b.tube([[s * 0.5, -0.02 - k * 0.12, 0.2], [s * 0.66, 0.04 - k * 0.17, 0.12], [s * 0.82, 0.1 - k * 0.24, -0.06]], [[0.012, 0.01], [0.02, 0.016], [0, 0]], gsStyle("dark", T.dark, { n: 6, m: 5, lw: 0 }));
        b.off();
        // 頬骨の弓: 頬からこめかみのうしろへ、すきまをあけてわたる
        b.tube([[s * 0.4, -0.5, 1.12], [s * 0.72, -0.44, 1.14], [s * 1.06, -0.3, 0.86], [s * 1.3, -0.14, 0.34], [s * 1.27, -0.02, -0.16], [s * 1.0, 0.06, -0.5]], [[0.05, 0.05], [0.17, 0.15], [0.2, 0.15], [0.11, 0.1], [0.11, 0.1], [0.16, 0.12]], { n: 26, m: 14, r: T.bone, uv: boneUv(0.12) });
        b.tube([[s * 1.13, -0.3, 0.8], [s * 1.2, -0.16, 0.62], [s * 1.31, -0.13, 0.5]], [[0.02, 0.012], [0.025, 0.014], [0, 0]], gsStyle("dark", T.dark, { n: 6, m: 5, lw: 0 }));
      }
      // 鼻のあな
      for (let s of [-1, 1]) b.at(s * 0.11, -0.26, 1.4, 0.12, s * 0.28, s * 0.36).ball(0, 0, 0, 0.125, 0.27, 0.09, gsStyle("dark", T.dark, { n: 8, m: 12, lw: 0.4 })).off();
      // こめかみの割れあな。ひびが四方へ走る
      b.at(0.98, 0.98, 0.42, -0.5, 1.0, 0.2).ball(0, 0, 0.02, 0.3, 0.24, 0.12, gsStyle("dark", T.dark, { n: 8, m: 14, lw: 0.6 }));
      for (let k = 0; k < 6; k++) {
        let a = k * 1.05 + 0.4,
          l = 0.5 + 0.2 * (k % 3);
        b.tube([[cos(a) * 0.26, sin(a) * 0.2, 0.07], [cos(a + 0.2) * l * 0.8, sin(a + 0.2) * l * 0.7, -0.02], [cos(a - 0.05) * l * 1.2, sin(a - 0.05) * l, -0.16]], [[0.035, 0.03], [0.022, 0.02], [0, 0]], gsStyle("dark", T.dark, { n: 6, m: 5, lw: 0 }));
      }
      b.off();
      // 口の中の闇
      b.ball(0, -0.72, 0.62, 0.66, 0.4, 0.72, gsStyle("dark", T.dark, { n: 8, m: 14, lw: 0 }));
      b.tube([[0, 0.26, 1.36], [0, 0.04, 1.5], [0, -0.1, 1.55]], [[0.12, 0.07], [0.1, 0.09], [0.02, 0.02]], { n: 12, m: 14, r: T.bone, uv: boneUv(0.1) });
      // 上あご
      b.tube(Array.from({ length: 13 }, (_, k) => { let a = (k / 12 - 0.5) * 2.9; return [sin(a) * 0.7, -0.72 + 0.03 * cos(k * PI), 0.46 + cos(a) * 0.88]; }), [[0.1, 0.16], [0.17, 0.2], [0.1, 0.16]], { n: 40, m: 14, up: [0, 1, 0], r: T.bone, uv: boneUv(0.3) });
      b.ball(0, -0.52, 0.86, 0.52, 0.3, 0.5, { n: 16, m: 26, uv: (u, v) => [0.1 + 0.8 * u, 0.2 + 0.4 * v] });
      // 歯の根のふくらみ
      for (let k = 0; k < 12; k++) { let a = ((k + 0.5) / 12 - 0.5) * 2.5; b.tube([[sin(a) * 0.6, -0.42, 0.45 + cos(a) * 0.78], [sin(a) * 0.71, -0.6, 0.45 + cos(a) * 0.9], [sin(a) * 0.74, -0.82, 0.45 + cos(a) * 0.91]], [[0.03, 0.02], [0.075, 0.05], [0.07, 0.045]], { n: 8, m: 8, lw: 0.5, r: T.bone, uv: boneUv(0.05) }); }
      let teeth = (B, y, dir, R, Z) => {
        for (let k = 0; k < 12; k++) {
          let a = ((k + 0.5) / 12 - 0.5) * 2.5,
            fang = k === 2 || k === 9,
            miss = dir > 0 && k === 7;
          if (miss) continue;
          B.at(sin(a) * R, y, Z + cos(a) * R * 1.17, 0, a, 0);
          B.cap([[0, dir * 0.16, -0.04], [0, 0, 0.02], [0, -dir * (fang ? 0.56 : 0.36) * (0.86 + r() * 0.28), 0.03]], [0.088, 0.09], fang ? [0.02, 0.02] : [0.088, 0.05], gsStyle("bone", T.tooth, { n: 8, m: 10, lw: 0.7, uv: (u, v) => [0.5, v] }));
          B.off();
        }
      };
      teeth(b, -0.88, 1, 0.74, 0.45);
      addMesh(b, this.M.head, this.head);
      // 目の火
      let fire = (e) => gsStyle("bone", T.fire, { ln: "#0c5a40", b: 2.4, st: [1, 1, 1], lw: 0, ...e });
      this.eyes = [-1, 1].map((s) => {
        let n = node(this.head, s * 0.52, 0.06, 1.3),
          k = new Builder(fire());
        // 燃える玉と、細いひとみ。目じりから火がなびく
        k.ball(0, 0, 0, 0.2, 0.2, 0.12, { n: 14, m: 20 });
        k.ball(-s * 0.02, -0.01, 0.1, 0.035, 0.12, 0.04, gsStyle("dark", T.dark, { n: 8, m: 10, lw: 0 }));
        n.fl = [0, 1, 2].map((q) => {
          let c = node(n, s * (0.06 + q * 0.05), 0.02 - q * 0.05, 0.02),
            h = new Builder(fire()),
            L = [1, 0.72, 0.5][q];
          h.clump([[0, 0, 0.02], [s * 0.18 * L, 0.05 * L, 0.05], [s * 0.36 * L, 0.2 * L, 0.02], [s * 0.44 * L, 0.42 * L, -0.02], [s * 0.6 * L, 0.66 * L, -0.12]], [[0.13, 0.04], [0.11, 0.05], [0.08, 0.04], [0.06, 0.03], [0, 0]], { out: () => [0, 0, 1], n: 22, m: 10, uv: (u, v) => [0.5 + 0.44 * v, 0.5 + 0.44 * v * cos(u * TAU)] });
          addMesh(h, this.M.head, c, { shadow: !1, line: !1 });
          return c;
        });
        addMesh(k, this.M.head, n, { shadow: !1, line: !1 });
        return n;
      });
      // 下あご
      let j = new Builder(gsStyle("bone", T.bone));
      j.tube(Array.from({ length: 13 }, (_, k) => { let a = (k / 12 - 0.5) * 3.1; return [sin(a) * 0.76, -0.64 - 0.1 * max(0, cos(a)) ** 3, 0.6 + cos(a) * 0.98]; }), [[0.13, 0.26], [0.15, 0.24], [0.2, 0.22], [0.27, 0.36], [0.2, 0.22], [0.15, 0.24], [0.13, 0.26]], { n: 28, m: 10, up: [0, 1, 0] });
      for (let s of [-1, 1]) j.tube([[s * 0.76, -0.62, 0.6], [s * 0.96, -0.34, 0.2], [s * 1.0, 0.12, 0.08], [s * 0.96, 0.3, 0.06]], [[0.17, 0.25], [0.13, 0.32], [0.12, 0.22], [0.1, 0.12]], { n: 12, m: 10 });
      teeth(j, -0.42, -1, 0.7, 0.68);
      addMesh(j, this.M.head, this.jaw);
      // 残り髪: うしろと左右に長くたれる
      let h = new Builder(gsStyle("hair", T.hair, { n: 11, m: 7, lw: -0.8 }));
      for (let row = 0; row < 3; row++)
        for (let k = 0; k < 13; k++) {
          let a = PI + ((k + (row % 2) * 0.5) / 12.5 - 0.5) * 3.5,
            el = [0.42, 0.08, -0.22][row],
            x = sin(a) * cos(el) * 1.34,
            y = 0.42 + sin(el) * 1.3,
            z = -0.25 + cos(a) * cos(el) * 1.6,
            L = (1.9 + r() * 1.5) * (1 - 0.12 * row);
          h.clump(
            [
              [x * 0.9, y + 0.16, z * 0.94],
              [x * 1.22, y - 0.15, z * 1.16 - 0.1],
              [x * 1.34 + (r() - 0.5) * 0.4, y - L * 0.6, z * 1.24 - 0.3],
              [x * 1.24 + (r() - 0.5) * 0.9, y - L * 1.15, z * 1.2 - 0.2 - r() * 0.4],
            ],
            [[0.03, 0.02], [0.25, 0.13], [0.19, 0.1], [0, 0]],
            { out: (p) => [p[0], (p[1] - 0.4) * 0.5, p[2] + 0.2], n: 16, m: 10, w: (u, v) => v * v * 0.9, r: T.hair },
          );
        }
      // 天冠(ひたいの三角の布)と、ひも
      h.at(0, 1.14, 1.2, -0.5, 0, 0.05).plate([-0.62, -0.42, 0.62, -0.42, 0.02, 0.72], 0.05, gsStyle("white", T.white, { bulge: 0.12, w: 0.1 })).off();
      h.tube(Array.from({ length: 25 }, (_, k) => { let a = (k / 24) * TAU; return [sin(a) * 1.36, 0.84 + 0.1 * cos(a), -0.25 + cos(a) * (cos(a) > 0 ? 1.64 : 1.56)]; }), [[0.05, 0.1], [0.05, 0.1]], gsStyle("white", T.white, { n: 40, m: 8, up: [0, 1, 0], uv: () => [0.1, 0.2] }));
      // 髪にさいた彼岸花
      for (let [x, y, z, s, yaw, tl] of [
        [-1.12, 0.98, 0.42, 0.92, -1.2, 0.5],
        [-1.36, 0.42, 0.12, 0.72, -1.5, 0.9],
        [-0.72, 1.44, 0.2, 0.62, -0.9, 0.3],
      ])
        lilyAt(h, T, x, y, z, s, yaw, tl);
      addMesh(h, this.M.head, this.head);
    }
    buildNeck(T, r) {
      this.vert = Array.from({ length: 9 }, (_, k) => {
        let n = node(this.up),
          b = new Builder(gsStyle("bone", k % 2 ? T.old : T.bone)),
          R = 0.4 - k * 0.012;
        b.ball(0, 0, 0, R, 0.27, R * 0.94, { n: 8, m: 14 });
        for (let s of [-1, 1]) b.ball(s * R * 0.95, 0, -0.08, 0.2, 0.12, 0.13, { n: 6, m: 9 });
        b.tube([[0, 0, -0.3], [0, -0.06, -0.6], [0, -0.16, -0.78]], [[0.1, 0.14], [0.08, 0.11], [0, 0]], { n: 5, m: 8 });
        addMesh(b, this.M.body, n);
        return n;
      });
    }
    buildArms(T, r) {
      this.arms = [-1, 1].map((s) => {
        let u = node(this.up),
          l = node(this.up),
          h = node(this.up),
          b = new Builder(gsStyle("bone", T.bone)),
          c = new Builder(gsStyle("bone", T.bone));
        gsBone(b, [0, 0.1, 0], [0, -GS_ARM, 0], 0.5, 0.52, T.bone, { n: 22, m: 16 });
        // ひじ: ふたつにわかれた節
        for (let q of [-1, 1]) b.ball(q * 0.3, -GS_ARM + 0.02, 0.05, 0.34, 0.42, 0.44, { n: 10, m: 14, r: T.old });
        b.ball(0, -GS_ARM + 0.1, -0.34, 0.24, 0.36, 0.24, { n: 8, m: 12 });
        // 二の腕の縄と紙垂
        if (s < 0) {
          ropeRing(b, (a, x, y) => [sin(a) * (0.42 + x), -2.4 + y + 0.05 * sin(a * 2), cos(a) * (0.42 + x)], 0.13, 9, gsStyle("rope", T.rope));
          for (let k = 0; k < 3; k++) shide(b, sin(k * 2.1) * 0.55, -2.55, cos(k * 2.1) * 0.55, 0.62, k * 2.1, gsStyle("white", T.white, { lw: 0, w: (u, v) => v * 0.5 }));
        }
        // 尺骨と橈骨
        gsBone(c, [-0.24, 0, -0.08], [-0.24, -GS_ARM + 0.22, 0], 0.32, 0.25, T.bone);
        gsBone(c, [0.25, -0.12, 0.1], [0.24, -GS_ARM + 0.22, 0.02], 0.26, 0.32, T.old);
        if (s > 0) {
          c.tube(Array.from({ length: 17 }, (_, k) => [sin((k / 16) * TAU) * 0.5, -GS_ARM + 1.1, cos((k / 16) * TAU) * 0.42]), [[0.1, 0.16], [0.1, 0.16]], gsStyle("gold", T.gold, { n: 26, m: 8, g: -1, up: [0, 1, 0] }));
          c.tube(Array.from({ length: 6 }, (_, k) => [0.5 + 0.05 * sin(k), -GS_ARM + 1.0 - k * 0.22, 0.1]), 0.07, gsStyle("gold", T.gold, { n: 14, m: 7, g: -1 }));
        }
        addMesh(b, this.M.body, u);
        addMesh(c, this.M.body, l);
        // 手: 手首の骨、甲の骨、指は三節
        let g = new Builder(gsStyle("bone", T.bone));
        for (let k = 0; k < 7; k++) g.ball(((k % 4) - 1.5) * 0.26 + (k > 3 ? 0.13 : 0), 0.06 + (k % 2) * 0.05, -0.92 + (k > 3 ? 0.25 : 0), 0.19, 0.17, 0.18, { n: 6, m: 9, r: k % 2 ? T.old : T.bone });
        let F = [];
        for (let k = 0; k < 5; k++) {
          let th = k === 4, // 親指
            x = th ? -s * 0.62 : (k - 1.5) * 0.4,
            z0 = th ? -0.62 : -0.62,
            x1 = th ? -s * 1.0 : (k - 1.5) * 0.5,
            z1 = th ? -0.05 : 0.45 + 0.12 * (1 - abs(k - 1.6) * 0.8);
          gsBone(g, [x * 0.75, 0.08, z0], [x1, 0.1, z1], 0.15, 0.17, T.bone, { n: 9, m: 9 });
          let par = node(h, x1, 0.1, z1),
            ch = [],
            Ls = th ? [0.66, 0.58] : [0.86, 0.66, 0.6].map((v) => v * [0.88, 1, 1, 0.8][k]);
          Ls.forEach((L, j) => {
            let n = j ? node(ch[j - 1], 0, 0, Ls[j - 1]) : par,
              q = new Builder(gsStyle("bone", j % 2 ? T.old : T.bone)),
              last = j === Ls.length - 1;
            if (last) q.tube([[0, 0, 0], [0, 0.02, L * 0.5], [0, -0.1, L * 1.25]], [[0.17, 0.16], [0.11, 0.11], [0, 0]], { n: 9, m: 9 });
            else gsBone(q, [0, 0, 0], [0, 0, L], 0.17 - j * 0.015, 0.16 - j * 0.015, j % 2 ? T.old : T.bone, { n: 9, m: 9 });
            addMesh(q, this.M.body, n);
            ch.push(n);
          });
          F.push({ ch, th, a: th ? -s * 0.75 : (k - 1.5) * 0.5, k });
        }
        addMesh(g, this.M.body, h);
        return { s, u, l, h, F };
      });
    }
    buildMound(T, r) {
      // 出てきた所の、もりあがった土と、こぼれた骨
      let b = new Builder(gsStyle("dirt", T.dirt));
      for (let k = 0; k < 15; k++) {
        let a = (k / 15) * TAU + r() * 0.3,
          R = 2.5 + r() * 0.5,
          s = 0.62 + r() * 0.5,
          x = sin(a) * R * 1.1,
          z = cos(a) * R * 0.8 - 0.4;
        b.ball(x, 0.05, z, s * 1.15, s * 0.75, s, { n: 8, m: 12, f: (u, v, w) => 1 + 0.16 * sin(u * 6 + k) * cos(w * 5 + v * 4) });
      }
      for (let k = 0; k < 9; k++) {
        let a = r() * TAU,
          R = 2.9 + r() * 0.9,
          x = sin(a) * R * 1.1,
          z = cos(a) * R * 0.8 - 0.3,
          q = r() * 6;
        if (k % 3 === 0) {
          // 小さなされこうべ
          b.at(x, 0.52, z, 0.2, a, (r() - 0.5) * 0.7, 0.36);
          b.ball(0, 0.2, 0, 0.82, 0.8, 0.95, { ...gsStyle("bone", T.bone), n: 12, m: 16 });
          b.ball(0, -0.42, 0.5, 0.5, 0.34, 0.42, { ...gsStyle("bone", T.old), n: 8, m: 12 });
          for (let s of [-1, 1]) b.ball(s * 0.34, 0.06, 0.78, 0.24, 0.23, 0.2, gsStyle("dark", T.dark, { n: 8, m: 12 }));
          b.off();
        } else gsBone(b, [x, 0.3, z], [x + sin(q) * 0.9, 0.55, z + cos(q) * 0.9], 0.13, 0.13, T.old, { n: 8, m: 8 });
      }
      this.mound = node(this.root);
      addMesh(b, this.M.body, this.mound);
    }
    update(f, b, dt, st = b.st, r = b.t) {
      this.t += dt;
      st === "intro" && r < 2 && this.bones.clear();
      this.bones.update(dt);
      let S = this.S,
        D = b.d,
        mv = b.mv,
        id = st === "move" && mv ? mv.id : "",
        d = (mv && mv.d) || {},
        t = r,
        fr = dt * 60,
        E = (k) => 1 - Math.pow(1 - k, fr),
        T = this.t,
        h = D.h.slice(),
        H = D.H.map((x) => x.slice()),
        g = [{ ...GS_CLAW }, { ...GS_CLAW }],
        jw = 0.08 + 0.05 * sin(T * 1.7),
        pt = 0.22,
        ln = clamp((h[2] - 2.6) * 0.1, -0.1, 0.62),
        sink = D.sink || 0,
        cr = 0, // くずれ
        kk = 0.42,
        shake = 0,
        [ps, pf] = gsL(b, f.p.x, f.p.z),
        yw = clamp(atan2(ps - h[0], pf - h[2]), -0.6, 0.6);
      H.forEach((x, i) => {
        if (x[1] > 0.15) {
          let q = smooth(x[1] / 2.4);
          g[i].c = lerp(0.52, 0.34, q);
          g[i].p = -0.45 * q;
        }
      });
      h[1] += 0.12 * sin(T * 1.5);
      if (st === "intro") {
        // 手が土を破り、頭がせりあがる
        let q = t / 60;
        sink = 1 - smooth((q - 0.35) / 1.0);
        H = [0, 1].map((i) => [(i ? 1 : -1) * lerp(2.4, 3.6, smooth((q - 0.5) / 0.7)), 3.4 * smooth((q - 0.1 * i) / 0.3) * (1 - smooth((q - 0.7 - i * 0.12) / 0.2)), 4.2 + smooth((q - 0.6) / 0.6) * 1.6]);
        h = [0, lerp(4.2, 6.4, smooth((q - 0.5) / 0.9)), lerp(1.2, 2.8, smooth((q - 0.6) / 1))];
        q > 1.55 && q < 2.35 && ((jw = 0.85), (pt = -0.25), (shake = 1));
        yw = 0;
        kk = 0.6;
      } else if (st === "dead") {
        cr = smooth((t - 8) / 46);
        h = [0.5 * cr, lerp(7, 1.4, smooth((t - 14) / 30) ** 1.4), lerp(1.2, 5.6, cr)];
        H = [
          [-5.6, 0, 4.6],
          [5.4, 0, 6.2],
        ];
        g = [{ ...GS_FLAT, c: 0.3 }, { ...GS_FLAT, c: 0.4 }];
        jw = 0.7;
        pt = lerp(-0.5, 0.42, cr);
        ln = 0.75 * cr;
        yw = 0.3 * cr;
        kk = 0.3;
      } else if (st === "down") {
        let up = b.downT - t < 24;
        h = up ? [0, 4, 3.4] : [0, 1.42 + 0.05 * sin(T * 9), 7.2];
        H = [
          [-5.2, 0, 7.4],
          [5.2, 0, 6.6],
        ];
        g = [{ ...GS_FLAT, c: 0.28 }, { ...GS_FLAT, c: 0.2 }];
        jw = 0.45;
        pt = 0.3;
        yw = 0.18;
        ln = up ? 0.3 : 0.62;
        kk = 0.22;
      } else if (st === "break") {
        if (t < 62) {
          h = [sin(t * 0.32) * 1.1, 5.2 + sin(t * 0.21), 1.8];
          H = [
            [-2.2, 5.6, 2.6],
            [2.3, 5.2, 2.8],
          ];
          g = [{ r: 0.6, p: -0.9, c: 0.6, w: 0.25 }, { r: 0.6, p: -0.9, c: 0.6, w: 0.25 }];
          jw = 0.6;
          pt = 0.4;
        } else {
          h = [0, 7.6, 1.6];
          H = [
            [-5.4, 0, 6],
            [5.4, 0, 6],
          ];
          jw = 0.95;
          pt = -0.35;
          shake = 1;
        }
        yw *= 0.3;
        kk = 0.2;
      } else if (id === "tataki") {
        if (d.k >= 0 && d.h) {
          let c = clamp((t - d.t0) / d.D);
          g[d.i] = c < 0.84 ? { ...GS_FLAT, p: -0.55, w: 0.42, c: 0.12 } : { ...GS_FLAT, w: 0.4 };
          pt = 0.3;
        } else if (d.k >= 0 && !d.h) g[d.i] = { ...GS_FLAT, w: 0.4 };
        t > 6 && (jw = 0.3);
      } else if (id === "nagi") {
        let i = d.s > 0 ? 1 : 0;
        g[i] = { r: 0.75, p: 0.05, c: 0.42, w: 0.3 };
        t > d.W - 6 && (jw = 0.4);
        ln = 0.3;
      } else if (id === "kami") {
        let q = t - d.T[d.n > 1 && t > d.T[0] + 20 ? 1 : 0];
        jw = q < -8 ? lerp(0.2, 1.15, smooth((t % 100) / 30)) : q < 0 ? 1.15 : q < 5 ? -0.05 : 0.08;
        pt = q < -6 ? -0.1 : 0.28;
        ln = q < -6 ? -0.08 : q < 58 ? 0.72 : 0.2;
        yw *= q < -10 ? 1 : 0;
      } else if (id === "hone") pt = 0.35;
      else if (id === "onibi") {
        jw = t > 24 && t < d.E ? 0.75 : 0.2;
        pt = 0.05;
      } else if (id === "hasami") {
        for (let i of [0, 1]) g[i] = t < 84 ? { r: 1.35, p: 0, c: 0.16, w: 0.3 } : { ...GS_CLAW };
        jw = t > 48 && t < 70 ? 0.5 : 0.15;
      } else if (id === "kakae") for (let i of [0, 1]) g[i] = { r: 0.95, p: 0, c: 0.4, w: 0.3 };
      else if (id === "moguri") {
        if (t > d.E + 40 && t < d.E + 90) ((jw = 0.9), (pt = -0.3), (shake = 1));
        else if (t < d.S) ((jw = 0.3 + 0.3 * abs(sin(t * 0.5))), (pt = 0.4));
      } else if (id === "ibuki") {
        if (t > d.A && t < d.B) {
          let c = (t - d.A) / (d.B - d.A);
          jw = 0.5 + 0.55 * smooth(c * 3);
          pt = -0.22;
          shake = c * 0.7;
          ln = -0.12;
        } else if (t >= d.B && t < d.E) ((jw = 1.2), (pt = 0.32), (shake = 0.8), (ln = 0.4));
        else if (t < d.A) ((jw = 0.7), (pt = -0.3));
        yw = 0;
      }
      let k = E(kk);
      gsTo(this.hp, h, k);
      for (let i of [0, 1]) {
        gsTo(this.Hp[i], H[i], E(kk + 0.15));
        for (let q in g[i]) this.G[i][q] += (g[i][q] - this.G[i][q]) * E(0.3);
      }
      this.jw += (jw - this.jw) * E(id === "kami" ? 0.6 : 0.25);
      this.pt += (pt - this.pt) * E(0.2);
      this.ln += (ln - this.ln) * E(0.16);
      this.yw += (yw - this.yw) * E(0.1);
      this.cr = cr;
      let dis = (S.uDis.value = st === "dead" ? clamp((t - 62) / 106) : 0);
      S.uFade.value = b.vis ?? 1;
      this.root.visible = dis < 1;
      this.root.position.set(b.x, b.y || 0, b.z);
      this.root.rotation.set(0, b.dir, 0);
      this.up.position.set(0, -8.6 * sink - 1.1 * cr, 0);
      this.mound.scale.setScalar(max(0.01, st === "intro" ? smooth(t / 20) : 1));
      let sh = shake ? sin(T * 37) * 0.05 * shake : 0;
      this.chest.rotation.set(0.12 + this.ln + 0.02 * sin(T * 1.5), clamp((this.Hp[1][2] - this.Hp[0][2]) * -0.03, -0.25, 0.25), clamp((this.Hp[0][1] - this.Hp[1][1]) * -0.03, -0.2, 0.2) + sh * 0.4);
      this.head.position.set(this.hp[0], this.hp[1], this.hp[2]);
      this.head.rotation.set(this.pt + sh, this.yw + this.chest.rotation.y * 0.5, 0.06 * sin(T * 0.9) + sh * 0.7 + 0.3 * cr);
      this.jaw.rotation.x = this.jw * 0.62 + (shake ? abs(sin(T * 31)) * 0.06 : 0);
      let pu = 1 + 0.09 * sin(T * 5.2) + 0.05 * sin(T * 13);
      this.core.scale.set(pu, pu * 1.06, pu);
      let bl = this.eyes;
      bl.forEach((n, i) => n.scale.set(1 + 0.1 * sin(T * 11 + i), (st === "down" || st === "dead" ? 0.35 : 1) * (1 + 0.1 * sin(T * 13 + i * 2)), 1));
      let lit = st === "down" || st === "dead" ? 0.3 : 1 + 0.35 * (b.phase - 1);
      bl.forEach((n, i) => n.fl.forEach((c, q) => (c.scale.set(1, lit * (1 + 0.22 * sin(T * (12 + q * 3) + i * 2 + q)), 1), (c.rotation.z = 0.1 * sin(T * (7 + q * 2) + q * 2 + i)))));
      this.root.updateMatrixWorld(!0);
      gsM.copy(this.up.matrixWorld).invert();
      // 首: 背骨の上から頭のつけ根へ、弓なりに骨をならべる
      gsP.set(0, 5.35, -0.75).applyMatrix4(this.chest.matrixWorld).applyMatrix4(gsM);
      gsQ.set(0, -0.35, -1.25).applyMatrix4(this.head.matrixWorld).applyMatrix4(gsM);
      let L = gsP.distanceTo(gsQ),
        n = this.vert.length;
      gsC.set(0, 1, 0.35).applyQuaternion(this.chest.quaternion).multiplyScalar(L * 0.42).add(gsP);
      gsE.set(0, -0.25, -1).applyQuaternion(this.head.quaternion).multiplyScalar(L * 0.36).add(gsQ);
      let bz = (q, o) => {
        let a = (1 - q) ** 3,
          c = 3 * q * (1 - q) ** 2,
          e = 3 * q * q * (1 - q),
          g = q ** 3;
        return o.set(gsP.x * a + gsC.x * c + gsE.x * e + gsQ.x * g, gsP.y * a + gsC.y * c + gsE.y * e + gsQ.y * g, gsP.z * a + gsC.z * c + gsE.z * e + gsQ.z * g);
      };
      this.vert.forEach((v, i) => {
        let q = (i + 0.3) / n;
        bz(q, v.position);
        bz(min(1, q + 0.04), gsA).sub(v.position).normalize();
        v.quaternion.setFromUnitVectors(gsUp, gsA);
        v.scale.set(1, clamp(L / (n * 0.46), 0.8, 1.7), 1);
      });
      // 腕と手
      this.arms.forEach((w, i) => {
        let P = this.Hp[i],
          G = this.G[i];
        gsP.set(w.s * 2.62, 4.72, 0.05).applyMatrix4(this.chest.matrixWorld).applyMatrix4(gsM);
        // もぐるときは、手も体について沈む
        gsQ.set(P[0], P[1] + 0.42, P[2]);
        let yaw = atan2(gsQ.x - gsP.x, gsQ.z - gsP.z) * 0.62;
        gsEu.set(G.p, yaw, -w.s * G.r);
        gsQt.setFromEuler(gsEu);
        w.h.position.copy(gsQ);
        w.h.quaternion.copy(gsQt);
        gsA.set(0, 0.16, -1.02).applyQuaternion(gsQt).add(gsQ);
        let R = gsP.distanceTo(gsA),
          La = max(GS_ARM * 0.72, min(GS_ARM, R * 0.62), R * 0.505),
          k = La / GS_ARM;
        gsPole.set(w.s * 1.1, 0.75, -0.5);
        ik2(gsP, gsA, La, La, gsPole, gsE);
        aimBone(w.u, gsP, gsE, gsFwd);
        aimBone(w.l, gsE, gsA, gsFwd);
        w.u.scale.set(1, k, 1);
        w.l.scale.set(1, k, 1);
        for (let F of w.F) {
          let c = G.c,
            q = 0.05 * sin(T * 1.9 + F.k + i);
          F.ch[0].rotation.set(F.th ? 0.1 + c * 0.35 : -0.62 * smooth(c * 2) + (c > 0.55 ? (c - 0.55) * 2.6 : 0) + q, F.a * (F.th ? 1 : 0.5 + G.w * 1.4), 0, "YXZ");
          for (let j = 1; j < F.ch.length; j++) F.ch[j].rotation.x = c * (F.th ? 0.9 : j === 1 ? 1.35 : 1.0) + 0.04 + q;
        }
        this.hands[i].set(0, 0.2, 0.8).applyMatrix4(w.h.matrixWorld);
      });
      let sw = this.sway.step(this.head, dt, 0.05, 0.6);
      this.M.head.gu.uSw.value.set(sw.x, sw.y, sw.z, 0.05);
      S.uTm.value = T;
      this.mouth.set(0, -0.9, 1.3).applyMatrix4(this.head.matrixWorld);
      this.heart.set(0, 0, 0).applyMatrix4(this.core.matrixWorld);
    }
    head3(t) {
      return t.set(0, 0.2, 0.4).applyMatrix4(this.head.matrixWorld);
    }
  },
  gsUp = vec(0, 1, 0),
  Je0 = vec();
