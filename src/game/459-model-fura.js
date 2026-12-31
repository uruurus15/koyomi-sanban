/* 風神雷神のかたちと動き。+z が前、x の負が右。k: 0 風神 / 1 雷神 */
var FR_BASE = {
    by: 0,
    bz: 0,
    ay: 0,
    hip: [0, 0, 0],
    chest: [0, 0, 0],
    head: [0, 0, 0],
    hr: [-1.3, 2.3, 0.35],
    hl: [1.3, 2.3, 0.35],
    br: [0.25, 0.92, 0.1], // 撥のむき
    bl: [-0.25, 0.92, 0.1],
    fr: [-0.52, 0, -0.22],
    fl: [0.52, 0, 0.26],
    jaw: 0.1,
    lid: 0.1,
    lean: 0,
    inf: 0.7, // 袋のふくらみ
    mo: 0, // 0: 両はしを持つ / 1: 口をそろえて前へ
    op: 0, // 口のひらき
    kc: 1, // 雲の大きさ
    spin: 0,
  },
  FR_REST = [
    { ...FR_BASE, hr: [-1.18, 2.42, 0.3], hl: [1.22, 2.3, 0.42], chest: [-0.02, 0.14, 0.03], head: [0.04, -0.1, 0], fr: [-0.56, 0.02, -0.34], fl: [0.6, 0.2, 0.36], jaw: 0.02 },
    { ...FR_BASE, hr: [-1.28, 2.5, 0.2], hl: [1.12, 1.35, 0.95], br: [0.5, 0.82, 0.2], bl: [-0.62, 0.5, 0.6], chest: [0.02, -0.18, -0.03], head: [0.04, 0.14, 0], fr: [-0.6, 0.2, 0.34], fl: [0.56, 0.02, -0.32], jaw: 0.35 },
  ],
  frKeys = (k, ...q) => keys(FR_REST[k], q),
  FR_CROUCH = { by: -0.42, chest: [0.42, 0, 0], hip: [0.16, 0, 0], head: [-0.4, 0, 0], hr: [-1.3, 1.1, 0.2], hl: [1.3, 1.1, 0.2], fr: [-0.6, 0, -0.1], fl: [0.6, 0, 0.1], jaw: 0.02, lid: 0, inf: 0.5 },
  FR_AIR = { by: 0.1, chest: [-0.12, 0, 0], hip: [0, 0, 0], head: [0.1, 0, 0], hr: [-1.4, 2.8, 0], hl: [1.4, 2.8, 0], fr: [-0.5, 0.42, 0.1], fl: [0.5, 0.3, -0.2], jaw: 0.6, lid: 0, br: [-0.4, 0.9, 0], bl: [0.4, 0.9, 0] },
  FR_LAND = { by: -0.62, bz: 0.1, chest: [0.6, 0, 0], hip: [0.24, 0, 0], head: [-0.6, 0, 0], hr: [-0.75, 0.6, 1.2], hl: [0.75, 0.6, 1.2], br: [0.1, 0.1, 1], bl: [-0.1, 0.1, 1], fr: [-0.75, 0, -0.3], fl: [0.75, 0, 0.3], jaw: 0.5, lid: 0, inf: 0.45 },
  FR_ROAR = { by: -0.12, chest: [-0.32, 0, 0], hip: [0, 0, 0], head: [-0.22, 0, 0], hr: [-1.5, 2.45, 0.3], hl: [1.5, 2.45, 0.3], br: [-0.55, 0.85, 0], bl: [0.55, 0.85, 0], fr: [-0.68, 0, -0.1], fl: [0.68, 0, 0.12], jaw: 0.8, lid: 0, inf: 1.05 },
  FR_LIE = { by: -0.86, bz: -0.35, hip: [-1.1, 0, 0.06], chest: [-0.1, 0, 0.06], head: [0.5, 0.2, 0.15], hr: [-1.3, 0.3, -0.7], hl: [1.3, 0.3, -0.75], br: [-0.8, 0.1, 0.4], bl: [0.8, 0.1, 0.4], fr: [-0.6, 0.12, 0.95], fl: [0.65, 0.05, 1.05], jaw: 0.5, lid: 0.7, inf: 0.28, kc: 0.45 },
  FR_ITAI = { by: 0.12, chest: [-0.4, 0.2, 0.16], head: [-0.4, 0, 0.25], hr: [-1.5, 2.4, -0.3], hl: [1.4, 2.7, -0.2], fr: [-0.5, 0.35, 0.4], fl: [0.6, 0.1, 0.5], jaw: 0.75, lid: 1 },
  FR_FLY = { by: -0.12, bz: 0.1, hip: [0.85, 0, 0], chest: [0.12, 0, 0], head: [-0.75, 0, 0], fr: [-0.42, 0.42, -0.95], fl: [0.42, 0.62, -0.8], lid: 0, jaw: 0.55 },
  // 袋の口を、両手で前へ
  FR_FUKU = { mo: 1, op: 0.1, hr: [-0.32, 1.42, 1.1], hl: [0.32, 1.42, 1.1], head: [-0.05, 0, 0], jaw: 0, lid: 0, fr: [-0.66, 0, -0.42], fl: [0.6, 0, 0.42] },
  FR_BLOW = { mo: 1, op: 1, hr: [-0.42, 1.3, 1.42], hl: [0.42, 1.3, 1.42], chest: [0.26, 0, 0], head: [-0.2, 0, 0], by: -0.26, bz: 0.2, jaw: 0.05, fr: [-0.72, 0, -0.55], fl: [0.66, 0, 0.5] },
  FR_P = [
    {
      fuku: frKeys(0, [0, {}], [16, { ...FR_FUKU, inf: 0.75, chest: [-0.12, 0.12, 0] }, "o"], [38, { inf: 1.18, chest: [-0.34, 0, 0], by: 0.05 }]),
      intro: frKeys(0, [0, { ...FR_AIR, ay: 9, inf: 0.9, jaw: 0.05 }], [40, { ay: 0.4 }, "o"], [50, { ...FR_LAND, ay: 0 }, "i"], [74, { ...FR_REST[0] }], [98, { ...FR_FUKU, inf: 1.1, chest: [-0.3, 0, 0] }], [114, { ...FR_ROAR, jaw: 0.3 }, "q"], [142, { inf: 1.1 }], [166, REST]),
    },
    {
      intro: frKeys(1, [0, { ...FR_AIR, ay: 12 }], [54, { ay: 0.5 }, "o"], [62, { ...FR_LAND, ay: 0 }, "i"], [80, { ...FR_REST[1] }], [92, { hr: [-1.6, 2.7, -0.3], hl: [1.0, 1.5, 0.6] }], [97, { hr: [-1.3, 2.0, -0.4], hl: [1.6, 2.7, -0.3], chest: [0, 0.3, 0] }, "i"], [106, { hl: [1.3, 2.0, -0.4], hr: [-1.6, 2.8, -0.2], chest: [0, -0.3, 0] }, "i"], [116, FR_ROAR, "q"], [142, {}], [166, REST]),
    },
  ],
  FR_ALL = [0, 1].map((k) => ({
    crouch: frKeys(k, [0, {}], [14, FR_CROUCH, "o"]),
    air: (A) => frKeys(k, [0, { ...FR_CROUCH }], [8, FR_AIR, "q"], [A * 0.75, { ...FR_AIR, hr: [-1.2, 3.0, -0.3], hl: [1.2, 3.0, -0.3], chest: [-0.3, 0, 0], br: [-0.1, 0.6, -0.8], bl: [0.1, 0.6, -0.8] }], [A, FR_LAND, "i"], [A + 14, { by: -0.52 }], [A + 42, REST]),
    down: frKeys(k, [0, {}], [9, { ...FR_ITAI }, "o"], [24, FR_LIE, "i"], [30, { by: -0.74 }], [38, { by: -0.86 }]),
    broke: frKeys(k, [0, FR_ITAI], [24, { ...FR_CROUCH, by: -0.55, head: [0.3, 0, 0], lid: 0.8 }, "o"], [58, { by: -0.5 }], [72, FR_ROAR, "q"], [108, {}], [126, REST]),
  })),
  frStyle = (kind, r, e) => ({
    r,
    ln: { s0: "#07303c", s1: "#5c1426", h0: "#4a0812", h1: "#6c2e04", horn: "#5a2810", k0: "#141a44", k1: "#4a100c", t0: "#24504c", t1: "#1c0c40", bag: "#26405c", drum: "#3c0614", skinT: "#3c0c1c", gold: "#6c3a0a", wood: "#341408", tooth: "#6a3a28", dark: "#100818", c0: "#2c6470", c1: "#0c0828" }[kind],
    st: { s0: [0.52, 0.6, 0.84], s1: [0.86, 0.66, 0.74], h0: [0.68, 0.4, 0.5], h1: [0.84, 0.56, 0.5], horn: [0.76, 0.52, 0.48], k0: [0.52, 0.5, 0.8], k1: [0.72, 0.42, 0.48], t0: [0.7, 0.8, 0.9], t1: [0.56, 0.46, 0.82], bag: [0.7, 0.78, 0.92], drum: [0.6, 0.36, 0.5], skinT: [0.82, 0.72, 0.74], gold: [0.78, 0.52, 0.42], wood: [0.64, 0.46, 0.5], tooth: [0.8, 0.66, 0.7], dark: [0.8, 0.8, 0.9], c0: [0.72, 0.84, 0.94], c1: [0.56, 0.5, 0.82] }[kind],
    ...e,
  }),
  frV = vec(),
  frQ = vec(),
  frE = vec(),
  frA = vec(),
  frT = vec(),
  frN = vec(),
  frPole = vec(),
  frFwd = vec(0, 0, 1),
  frM = new Matrix4(),
  frB = new Matrix4(),
  frQt = new Quaternion(),
  /** 太鼓の輪。胸から見た場所 */
  FR_DN = 7,
  FR_DR = 1.86,
  frDrum = (k) => {
    let a = (k / (FR_DN - 1) - 0.5) * 4.1;
    return [sin(a) * FR_DR, 1.16 + cos(a) * FR_DR, -0.66, a];
  },
  /** ひとり分のからだ */
  FuraOni = class {
    constructor(root, k, S, T) {
      this.k = k;
      this.TX = T;
      let r = rng(71 + k * 13),
        M = (this.M = {});
      for (let q of ["body", "head", "tool", "ten", "kumo"]) M[q] = inkMat(S, T.map);
      M.head.gu.uWv.value.set(0.07, 0.07);
      M.body.gu.uWv.value.set(0.04, 0.04);
      M.kumo.gu.uWv.value.set(0.05, 0.05);
      this.root = node(root);
      this.sc = node(this.root);
      this.hip = node(this.sc, 0, 1.22, 0);
      this.chest = node(this.hip, 0, 0.08, 0);
      this.neck = node(this.chest, 0, 1.24, 0.1);
      this.neck.scale.setScalar(1.36);
      this.sway = [new Sway(), new Sway()];
      this.buildTorso(T, r);
      this.buildHead(T, r);
      this.buildLimbs(T, r);
      k ? this.buildDrums(T, r) : this.buildBag(T);
      this.buildTen(T);
      this.buildKumo(T, r);
      this.P = setPose({}, FR_REST[k]);
      this.O = {};
      this.t = k * 3.1;
      this.beat = new Float32Array(FR_DN);
      this.last = vec();
      this.hands = [vec(), vec()];
      this.mouth = vec();
      this.bump = 0;
      this.puff = 0;
      this.vis = 1;
    }
    sk(e) {
      return frStyle("s" + this.k, this.TX.k[this.k].skin, e);
    }
    buildTorso(T, r) {
      let k = this.k,
        G = frStyle("gold", T.gold, { g: -1 }),
        b = new Builder(frStyle("s" + k, T.k[k].torso)),
        UV = (a, v, p) => [p[2] > -0.05 ? 0.5 + (p[0] / 0.98) * 0.5 : (abs(p[0]) < 0.004 ? a > 0.5 : p[0] > 0) ? 0.985 : 0.015, 1 - clamp((p[1] + 0.16) / 1.58)];
      b.tube([[0, -0.16, 0], [0, 0.06, 0.05], [0, 0.34, 0.1], [0, 0.64, 0.07], [0, 0.94, 0.03], [0, 1.18, 0], [0, 1.34, 0.04], [0, 1.44, 0.08]], [[0.52, 0.6], [0.6, 0.68], [0.68, 0.72], [0.64, 0.78], [0.6, 0.88], [0.5, 0.74], [0.36, 0.42], [0.28, 0.28]], { n: 30, m: 40, up: [-1, 0, 0], uv: UV });
      for (let s of [-1, 1]) {
        b.at(s * 0.34, 0.97, 0.45, -0.2, s * 0.34, s * 0.1).ball(0, 0, 0, 0.39, 0.27, 0.2, { n: 12, m: 22, lw: 0.75, uv: (u, v, p) => UV(u, v, p) }).off();
        b.at(s * 0.38, 1.26, -0.02, 0, 0, -s * 0.42).ball(0, 0, 0, 0.36, 0.17, 0.25, { ...this.sk(), n: 9, m: 14, lw: 0.5 }).off();
      }
      // 金の首かざり
      b.tube(Array.from({ length: 25 }, (_, j) => { let a = (j / 24) * TAU, c = cos(a); return [sin(a) * 0.52, 1.3 - 0.24 * max(0, c), 0.08 + c * (c > 0 ? 0.56 : 0.42)]; }), 0.05, { ...G, n: 40, m: 8 });
      for (let j = -3; j <= 3; j++) {
        let a = j * 0.34,
          c = cos(a);
        b.ball(sin(a) * 0.54, 1.22 - 0.24 * c, 0.1 + c * 0.58, 0.075, j ? 0.1 : 0.14, 0.05, { ...(j ? G : frStyle("drum", T.drum)), n: 7, m: 11, lw: 0.8 });
      }
      addMesh(b, this.M.body, this.chest);
      // 皮の腰巻と、ひるがえる布
      let h = new Builder(frStyle("k" + k, T.k[k].kawa));
      for (let q of [0, 1])
        h.surf(
          64,
          8,
          (u, v) => {
            let a = u * TAU,
              zz = abs(((u * 11) % 1) * 2 - 1),
              L = 0.56 + 0.16 * zz + 0.05 * sin(a * 3 + 1),
              R = 0.7 + 0.2 * v + 0.03 * sin(a * 9) * v - q * 0.03;
            return [sin(a) * R, 0.14 - v * L, cos(a) * R * 0.92 + 0.03];
          },
          { wrap: !0, flip: !q, uv: (u, v) => [u, v], w: (u, v) => v * v * 0.4, lw: q ? 0 : 1 },
        );
      h.tube([[0, 0.18, 0], [0, -0.1, 0], [0, -0.36, 0]], [[0.6, 0.54], [0.62, 0.56], [0.24, 0.24]], { ...frStyle("dark", T.dark), n: 8, m: 22, lw: 0 });
      let tn = frStyle("t" + k, T.k[k].ten);
      h.tube(Array.from({ length: 25 }, (_, j) => { let a = (j / 24) * TAU; return [sin(a) * 0.74, 0.13 + 0.04 * cos(a), cos(a) * 0.7 + 0.04]; }), [[0.055, 0.1], [0.055, 0.1]], { ...tn, n: 36, m: 9, up: [0, 1, 0] });
      for (let s of [-1, 1]) {
        h.clump([[s * 0.04, 0.1, 0.8], [s * 0.26, 0.26, 0.84], [s * 0.42, 0.1, 0.78], [s * 0.2, 0.02, 0.8]], [[0.04, 0.03], [0.11, 0.05], [0.12, 0.05], [0.03, 0.03]], { ...tn, n: 12, m: 8, out: () => [0, 0, 1] });
        h.clump([[s * 0.05, 0.06, 0.8], [s * 0.18, -0.2, 0.88], [s * 0.16, -0.5, 0.86], [s * 0.3, -0.78, 0.92]], [[0.04, 0.03], [0.1, 0.04], [0.13, 0.04], [0.09, 0.03]], { ...tn, n: 10, m: 8, out: () => [0, 0, 1], w: (a, v) => v * v * 0.8 });
      }
      h.ball(0, 0.1, 0.82, 0.1, 0.09, 0.07, { ...tn, n: 7, m: 11 });
      addMesh(h, this.M.body, this.hip);
    }
    buildHead(T, r) {
      let k = this.k,
        TK = T.k[k],
        H = (this.head = node(this.neck)),
        J = (this.jaw = node(H, 0, 0.2, 0.06)),
        sk = frStyle("s" + k, TK.skin),
        F = (a, v, p) => [p[2] > -0.05 ? 0.5 + p[0] * 0.92 : 0.02, clamp(0.5 - (p[1] - 0.42) * 0.92)],
        fc = { ...frStyle("s" + k, TK.face), uv: F },
        G = frStyle("gold", T.gold, { g: -1 }),
        b = new Builder(sk);
      b.tube([[0, -0.16, -0.06], [0, 0.18, 0]], [[0.27, 0.26], [0.27, 0.27]], { ...sk, n: 4, m: 16 });
      b.ball(0, 0.5, 0.02, 0.5, 0.47, 0.46, { ...fc, n: 24, m: 34, f: (x, y, z) => 1 + 0.06 * max(0, z) * max(0, -y) - 0.03 * max(0, y) });
      b.ball(0, 0.36, 0.3, 0.33, 0.15, 0.2, { ...fc, n: 12, m: 22, lw: 0.6 });
      for (let s of [-1, 1]) {
        b.at(s * 0.3, 0.38, 0.33, 0, s * 0.5, s * 0.35).ball(0, 0, 0, 0.17, 0.13, 0.12, { ...fc, n: 9, m: 15, lw: 0.4 }).off();
        b.at(s * 0.22, 0.7, 0.38, 0.15, s * 0.4, s * (k ? 0.42 : 0.3)).ball(0, 0, 0, 0.2, 0.07, 0.1, { ...fc, n: 9, m: 15, lw: 0.7 }).off();
        b.at(s * 0.48, 0.47, -0.02, 0, s * 0.5, -s * 0.8).plate([-0.07, -0.15, 0.08, -0.1, 0.13, 0.1, 0.03, 0.42, -0.06, 0.16, -0.1, 0], 0.09, { ...sk, bulge: 0.4 }).off();
        b.tube(Array.from({ length: 13 }, (_, j) => [s * (0.56 + 0.02 * sin((j / 12) * TAU)), 0.27 + cos((j / 12) * TAU) * 0.085, sin((j / 12) * TAU) * 0.085]), 0.026, { ...G, n: 20, m: 7, lw: 0.7 });
        b.ball(s * 0.085, 0.435, 0.545, 0.075, 0.062, 0.07, { ...sk, n: 8, m: 12, lw: 0.6, uv: () => [0.62, 0.5] });
      }
      // 獅子鼻
      b.tube([[0, 0.66, 0.42], [0, 0.56, 0.5], [0, 0.47, 0.585], [0, 0.4, 0.53]], [[0.045, 0.045], [0.06, 0.055], [0.1, 0.085], [0.03, 0.03]], { ...sk, n: 12, m: 14, up: [1, 0, 0], uv: () => [0.62, 0.45] });
      // 口と歯。風神は「うん」、雷神は「あ」
      b.ball(0, 0.27, 0.27, 0.27, 0.12, 0.23, { ...frStyle("dark", T.mouth), n: 9, m: 18, uv: () => [0.5, 0.25] });
      for (let j = -4; j <= 4; j++) {
        let a = j * 0.26,
          fang = abs(j) === 3;
        tooth(b, [sin(a) * 0.285, 0.29, 0.2 + cos(a) * 0.28], [sin(a) * 0.28, 0.29 - (fang ? 0.17 : 0.09), 0.21 + cos(a) * 0.275], fang ? 0.05 : 0.042, frStyle("tooth", T.tooth, { lw: 0.55 }));
      }
      // 髪
      let hs = (tex, e) => frStyle("h" + k, tex, { n: 14, m: 8, lw: -0.85, ...e }),
        out = (p) => [p[0], (p[1] - 0.45) * 0.6, p[2]],
        clump = (pts, w, d, tex, sw = 0.4) => b.clump(pts, [[w * 0.62, d * 0.6], [w, d], [w * 0.94, d * 0.95], [w * 0.6, d * 0.6], [0, 0]], hs(tex, { out, w: (a, v) => v * v * sw }));
      // 眉
      for (let s of [-1, 1])
        for (let j = 0; j < 3; j++)
          b.clump([[s * (0.06 + j * 0.06), 0.69 + j * 0.03, 0.5 - j * 0.02], [s * (0.26 + j * 0.06), (k ? 0.85 : 0.8) + j * 0.045, 0.45 - j * 0.05], [s * (0.5 + j * 0.05), (k ? 1.04 : 0.86) + j * 0.07, 0.28 - j * 0.06]], [[0.05, 0.05], [0.085, 0.06], [0, 0]], hs(TK.hairD, { n: 7, out: () => [0, 0.5, 1], w: (a, v) => v * 0.15 }));
      for (let row = 0; row < 5; row++) {
        let n = [7, 11, 13, 12, 9][row];
        for (let q = 0; q < n; q++) {
          let a = ((q + (row % 2) * 0.5) / (n - 0.5) - 0.5) * [4.4, 4.8, 4.6, 4.2, 3.6][row] + PI,
            el = [1.2, 0.8, 0.42, 0.04, -0.32][row],
            c = cos(el),
            sx = sin(a) * c,
            sz = cos(a) * c,
            x = sx * 0.5,
            y = 0.52 + sin(el) * 0.47,
            z = sz * 0.5,
            j = (r() - 0.5) * 0.3;
          if (sz > 0.42) continue;
          if (k) {
            // 雷神: 天をついて、放射にさかだつ
            let L = [0.66, 0.74, 0.76, 0.68, 0.52][row] * (0.82 + r() * 0.4),
              zg = 0.13 * (q % 2 ? 1 : -1);
            clump([[x * 0.9, y, z * 0.9], [x * 1.45 + zg, y + 0.22 * L + 0.05, z * 1.35], [x * 1.95 - zg * 0.8, y + 0.62 * L, z * 1.7 - 0.05], [x * 2.5 + zg, y + 0.98 * L, z * 2.05 - 0.1], [x * 2.95 + j * 0.4, y + 1.38 * L, z * 2.3 - 0.12]], 0.18, 0.11, (row + q) % 3 === 1 ? TK.hairD : TK.hair, 0.22);
          } else {
            // 風神: 後ろななめ上へ、なびく
            let L = [0.9, 1.15, 1.25, 1.2, 1.0][row] * (0.8 + r() * 0.45);
            clump([[x * 0.9, y, z * 0.9], [x * 1.5, y + 0.2, z * 1.3 - 0.16], [x * 1.6 + 0.1 + j * 0.5, y + 0.3 + 0.08 * L, z * 1.3 - 0.5 * L], [x * 1.5 + 0.2 + j, y + 0.16 + 0.24 * L, z * 1.2 - 0.95 * L], [x * 1.7 + 0.34 + j * 1.6, y + 0.36 + 0.42 * L, z * 1.1 - 1.4 * L]], 0.19, 0.11, (row + q) % 3 === 1 ? TK.hairD : TK.hair, 0.7);
          }
        }
      }
      for (let q = 0; q < 9; q++) {
        let a = (q / 8 - 0.5) * 2.5,
          x = sin(a) * 0.42,
          y = 0.87 - abs(a) * 0.08,
          z = cos(a) * 0.35;
        k
          ? clump([[x, y, z], [x * 1.25, y + 0.26, z * 1.1], [x * 1.4 + 0.06 * (q % 2 ? 1 : -1), y + 0.5, z * 0.9], [x * 1.8, y + 0.66 - abs(a) * 0.1, z * 0.7]], 0.14, 0.1, q % 2 ? TK.hair : TK.hairD, 0.12)
          : clump([[x, y, z], [x * 1.2, y + 0.24, z * 0.95], [x * 1.35 + 0.06, y + 0.32, z * 0.3], [x * 1.5 + 0.16, y + 0.42, -0.5]], 0.14, 0.1, q % 2 ? TK.hair : TK.hairD, 0.3);
      }
      let horn = (p, w) => b.tube(p, [[w, w], [w * 0.92, w * 0.92], [w * 0.6, w * 0.6], [0, 0]], { ...frStyle("horn", T.horn), n: 14, m: 13 });
      for (let s of [-1, 1]) k ? horn([[s * 0.26, 0.86, 0.26], [s * 0.4, 1.12, 0.36], [s * 0.42, 1.4, 0.32], [s * 0.34, 1.64, 0.2]], 0.11) : horn([[s * 0.28, 0.84, 0.28], [s * 0.42, 1.02, 0.4], [s * 0.5, 1.2, 0.4]], 0.115);
      // 金の輪かんむり
      b.tube(Array.from({ length: 19 }, (_, j) => { let a = (j / 18 - 0.5) * 3.1; return [sin(a) * 0.47, 0.83 + 0.05 * cos(a), 0.03 + cos(a) * 0.4]; }), 0.036, { ...G, n: 30, m: 7, lw: 0.8 });
      b.ball(0, 0.9, 0.44, 0.07, 0.085, 0.045, { ...frStyle("drum", T.drum), n: 7, m: 11, lw: 0.8 });
      addMesh(b, this.M.head, H);
      this.eyes = [-1, 1].map((s) => {
        let n = node(H, s * 0.205, 0.55, 0.36),
          e = new Builder(frStyle("tooth", TK.eye, { b: 1.5 }));
        n.rotation.set(-0.04, s * 0.26, s * 0.12);
        e.ball(0, 0, 0, 0.165, 0.145, 0.14, { n: 14, m: 22, ln: "#2c0a10", uv: (u, v, p) => [0.5 + p[0] * 2.9, 0.5 - p[1] * 3.3] });
        addMesh(e, this.M.head, n);
        let l = node(n),
          c = new Builder(sk);
        c.ball(0, 0, 0, 0.178, 0.158, 0.154, { n: 14, m: 20, skip: (u, v) => v < 0.52, uv: () => [0.6, 0.4] });
        addMesh(c, this.M.head, l);
        return { n, l, s };
      });
      let j = new Builder(frStyle("s" + k, TK.face, { uv: (a, v, p) => [clamp(0.5 + p[0] * 0.92), clamp(0.5 - (p[1] - 0.22) * 0.92)] }));
      j.ball(0, -0.03, 0.17, 0.35, 0.18, 0.32, { n: 14, m: 28 });
      j.ball(0, 0.02, 0.23, 0.26, 0.12, 0.23, { ...frStyle("dark", T.mouth), n: 8, m: 18, uv: () => [0.5, 0.3], lw: 0 });
      j.at(0, 0.09, 0.27, 0.1, 0, 0).ball(0, 0, 0, 0.13, 0.05, 0.18, { ...frStyle("drum", T.tongue), n: 8, m: 14, lw: 0.5 }).off();
      for (let q = -4; q <= 4; q++) {
        let a = q * 0.27,
          tk = abs(q) === 3;
        tooth(j, [sin(a) * 0.29, 0.09, 0.17 + cos(a) * 0.285], [sin(a) * (tk ? 0.35 : 0.285), 0.09 + (tk ? 0.2 : 0.08), 0.18 + cos(a) * (tk ? 0.31 : 0.275)], tk ? 0.055 : 0.043, frStyle("tooth", T.tooth, { lw: 0.6 }));
      }
      // あごひげ
      for (let q = 0; q < 7; q++) {
        let u = q / 6 - 0.5,
          a = u * 2.4,
          x = sin(a) * 0.32,
          z = 0.17 + cos(a) * 0.29,
          L = 0.36 - abs(u) * 0.3;
        j.clump([[x * 0.96, -0.1, z], [x * 1.15, -0.2, z + 0.06], [x * 1.1 + (k ? 0.04 * (q % 2 ? 1 : -1) : 0.05), -0.2 - L * 0.6, z + 0.09], [x * 0.95, -0.2 - L, z + (k ? 0.16 : 0.02)]], [[0.06, 0.04], [0.095, 0.06], [0.065, 0.045], [0, 0]], hs(q % 2 ? TK.hair : TK.hairD, { n: 8, out: (p) => [p[0], -0.1, p[2]], w: (a, v) => v * v * 0.35 }));
      }
      addMesh(j, this.M.head, J);
    }
    buildLimbs(T, r) {
      let sk = this.sk(),
        G = frStyle("gold", T.gold, { g: -1 }),
        ring = (b, R, y, w, z = 0) => b.tube(Array.from({ length: 17 }, (_, j) => [sin((j / 16) * TAU) * R, y, z + cos((j / 16) * TAU) * R]), [[w * 0.55, w], [w * 0.55, w]], { ...G, n: 26, m: 8, up: [0, 1, 0], lw: 0.7 });
      this.legs = [-1, 1].map((s) => {
        let u = node(this.sc),
          l = node(this.sc),
          f = node(this.sc),
          b = new Builder(sk);
        b.tube([[0, 0.12, 0], [0, -0.12, 0.01], [0, -0.38, 0.02], [0, -0.6, 0]], [[0.26, 0.28], [0.32, 0.34], [0.28, 0.3], [0.2, 0.21]], { n: 13, m: 20 });
        addMesh(b, this.M.body, u);
        let c = new Builder(sk);
        c.ball(0, 0, 0.03, 0.2, 0.19, 0.2, { n: 8, m: 14 });
        c.tube([[0, 0.02, 0], [0, -0.18, -0.05], [0, -0.38, -0.02], [0, -0.58, 0]], [[0.2, 0.2], [0.25, 0.27], [0.18, 0.19], [0.145, 0.15]], { n: 12, m: 18 });
        ring(c, 0.18, -0.52, 0.055);
        addMesh(c, this.M.body, l);
        let g = new Builder(sk);
        g.ball(0, 0.12, 0.08, 0.19, 0.13, 0.3, { n: 11, m: 18, f: (x, y, z) => (y < -0.4 ? 0.86 : 1) });
        g.ball(0, 0.2, -0.02, 0.155, 0.16, 0.17, { n: 8, m: 13 });
        for (let q = 0; q < 3; q++) {
          let x = (q - 1) * 0.125;
          g.ball(x, 0.08, 0.34 - abs(q - 1) * 0.03, 0.075, 0.08, 0.11, { n: 8, m: 11, lw: 0.8 });
          tooth(g, [x, 0.09, 0.41 - abs(q - 1) * 0.03], [x * 1.08, 0.03, 0.55 - abs(q - 1) * 0.03], 0.048, frStyle("horn", T.nail, { lw: 0.7 }));
        }
        addMesh(g, this.M.body, f);
        return { s, u, l, f };
      });
      this.arms = [-1, 1].map((s) => {
        let u = node(this.sc),
          l = node(this.sc),
          h = node(this.sc),
          b = new Builder(sk);
        b.ball(0, -0.02, 0, 0.31, 0.3, 0.3, { n: 11, m: 18 });
        b.tube([[0, 0.08, 0], [0, -0.24, 0.02], [0, -0.5, 0.02], [0, -0.78, 0]], [[0.25, 0.25], [0.27, 0.28], [0.25, 0.26], [0.17, 0.18]], { n: 13, m: 18 });
        ring(b, 0.285, -0.34, 0.075, 0.02);
        b.ball(0, -0.34, 0.31, 0.07, 0.09, 0.04, { ...frStyle("drum", T.drum), n: 7, m: 10, lw: 0.7 });
        addMesh(b, this.M.body, u);
        let c = new Builder(sk);
        c.ball(0, 0, 0, 0.175, 0.17, 0.18, { n: 8, m: 13 });
        c.tube([[0, 0.04, 0], [0, -0.2, 0.01], [0, -0.46, 0], [0, -0.76, 0]], [[0.18, 0.18], [0.235, 0.235], [0.18, 0.18], [0.125, 0.13]], { n: 12, m: 18 });
        ring(c, 0.165, -0.64, 0.07);
        addMesh(c, this.M.body, l);
        let g = new Builder(sk);
        g.ball(0, 0, -0.06, 0.13, 0.19, 0.13, { n: 9, m: 14 });
        for (let q = 0; q < 4; q++) {
          let y = (q - 1.5) * 0.098,
            P = Array.from({ length: 7 }, (_, j) => { let w = 2.3 - (j / 6) * 3.9; return [s * sin(w) * 0.13, y, cos(w) * 0.13 + 0.01]; });
          g.tube(P, [[0.063, 0.057], [0.06, 0.054], [0.048, 0.046]], { n: 9, m: 8, lw: 0.8 });
        }
        g.tube([[-s * 0.1, 0.14, -0.07], [-s * 0.12, 0.2, 0.04], [0, 0.21, 0.13]], [[0.068, 0.064], [0.064, 0.06], [0.044, 0.044]], { n: 8, m: 9, lw: 0.8 });
        addMesh(g, this.M.body, h);
        let bt = null;
        if (this.k) {
          // 撥: 両はしに金の玉
          let q = new Builder(frStyle("wood", T.wood));
          q.tube([[0, -0.36, 0], [0, 0.58, 0]], 0.055, { n: 6, m: 10 });
          for (let [y, R] of [[-0.42, 0.12], [0.68, 0.17]]) q.ball(0, y, 0, R, R, R, { ...G, n: 10, m: 15 });
          for (let y of [-0.28, 0.5]) q.tube([[0, y - 0.03, 0], [0, y + 0.03, 0]], [[0.085, 0.085], [0.085, 0.085]], { ...frStyle("drum", T.drum), n: 2, m: 12, lw: 0.6 });
          addMesh(q, this.M.tool, (bt = node(this.sc)));
        }
        return { s, u, l, h, bt };
      });
    }
    buildDrums(T, r) {
      // 太鼓をつなぐ輪
      let b = new Builder(frStyle("gold", T.gold, { g: -1 }));
      b.tube(Array.from({ length: 33 }, (_, j) => { let a = (j / 32 - 0.5) * 4.5; return [sin(a) * FR_DR, 1.16 + cos(a) * FR_DR, -0.76]; }), 0.055, { n: 60, m: 8 });
      for (let s of [-1, 1]) b.tube([[s * 0.4, 0.86, -0.42], [s * 0.95, 0.42, -0.7], [sin(s * 2.25) * FR_DR, 1.16 + cos(2.25) * FR_DR, -0.76]], 0.045, { n: 12, m: 8 });
      addMesh(b, this.M.tool, this.chest);
      let d = new Builder(frStyle("drum", T.drum)),
        G = frStyle("gold", T.gold, { g: -1 });
      d.tube([[0, 0, -0.19], [0, 0, -0.1], [0, 0, 0.06], [0, 0, 0.17]], [[0.27, 0.27], [0.345, 0.345], [0.345, 0.345], [0.28, 0.28]], { n: 8, m: 22, up: [0, 1, 0] });
      for (let z of [-0.17, 0.16]) d.tube(Array.from({ length: 21 }, (_, j) => [sin((j / 20) * TAU) * 0.285, cos((j / 20) * TAU) * 0.285, z]), 0.032, { ...frStyle("wood", T.dark), n: 28, m: 7, lw: 0.6 });
      for (let j = 0; j < 9; j++) d.ball(sin((j / 9) * TAU) * 0.325, cos((j / 9) * TAU) * 0.325, 0.09, 0.035, 0.035, 0.03, { ...G, n: 5, m: 7, lw: 0.5 });
      // 皮。まえへ、すこしふくらむ
      d.surf(22, 4, (u, v) => [sin(u * TAU) * 0.28 * v, cos(u * TAU) * 0.28 * v, 0.215 - 0.03 * v * v], { ...frStyle("skinT", T.taiko, { b: 0.4 }), wrap: !0, lw: 0.4, uv: (u, v, p) => [0.5 + p[0] / 0.56, 0.5 - p[1] / 0.56] });
      let g = d.build();
      this.drums = Array.from({ length: FR_DN }, (_, q) => {
        let [x, y, z, a] = frDrum(q),
          n = node(this.chest, x, y, z);
        n.rotation.set(0.05, a * 0.12, -a);
          n.scale.setScalar(1.14);
        addMesh(g, this.M.tool, n);
        return n;
      });
    }
    buildBag(T) {
      this.BN = 30;
      this.bag = new DynTube(this.BN, 20, () => [0.1, 0.1], { uv: (v, s) => T.bag.at(0.5 + 0.5 * cos(s), v), ln: "#26405c", st: [0.7, 0.78, 0.92], lw: 1.1 });
      addDyn(this.bag, this.M.tool, this.sc);
      this.bc = Array.from({ length: 5 }, () => [0, 2, 0]);
      this.bv = Array.from({ length: 5 }, () => [0, 0, 0]);
      this.gi = this.P ? this.P.inf : 0.7;
    }
    buildTen(T) {
      this.TN = 44;
      let R = T.k[this.k].ten;
      this.ten = new DynTube(this.TN, 8, (v) => [0.2 * smooth(min(v, 1 - v) * 14 + 0.25), 0.028], { uv: (v, s) => R.at(0.5 + 0.48 * cos(s), v), ln: frStyle("t" + this.k, 0).ln, st: frStyle("t" + this.k, 0).st, lw: 0.9 });
      addDyn(this.ten, this.M.ten, this.root.parent);
      this.tp = null;
      this.nkp = vec();
    }
    buildKumo(T, r) {
      let b = new Builder(frStyle("c" + this.k, T.k[this.k].kumo));
      for (let [x, y, z, R] of [[0, 0.02, 0.1, 0.7], [-0.62, 0, 0.32, 0.46], [0.62, 0, 0.3, 0.48], [0, -0.02, 0.72, 0.44], [-0.72, 0.02, -0.34, 0.46], [0.7, 0.02, -0.4, 0.44], [0, 0.04, -0.72, 0.52], [0.34, 0.02, -1.22, 0.36], [-0.24, 0.05, -1.5, 0.28], [0.06, 0.1, -1.94, 0.2], [-1.06, -0.04, 0.0, 0.26], [1.08, -0.04, 0.04, 0.27]])
        b.at(x, y, z, 0, r() * 6, 0).ball(0, 0, 0, R, R * 0.6, R, { n: 13, m: 20, w: 0.25, f: (u, v, w) => 1 + 0.05 * sin(u * 5 + z * 3) * cos(w * 4) }).off();
      this.kumo = node(this.root, 0, 0.12, 0);
      addMesh(b, this.M.kumo, this.kumo);
    }
    /** 太鼓の打ち手。k ばんめの太鼓が鳴る */
    don(k) {
      this.beat[((k % FR_DN) + FR_DN) % FR_DN] = 1;
      this.bump = 1;
    }
    /** o: めざす姿 / a: 1コマで寄る率 */
    pose(o, a, x, y, z, dir, dt, o2) {
      let P = this.P,
        fr = dt * 60,
        T = (this.t += dt),
        k = this.k,
        M = this.M,
        S = o2.S;
      mixPose(P, o, 1 - Math.pow(1 - a, fr));
      let vx = (x - this.last.x) / max(dt, 0.004),
        vz = (z - this.last.z) / max(dt, 0.004);
      hypot(vx, vz) > 90 && (vx = vz = 0);
      this.last.set(x, y, z);
      let sn = sin(dir),
        cs = cos(dir),
        fw = vx * sn + vz * cs,
        sd = vx * cs - vz * sn;
      this.fw = damp(this.fw || 0, fw, 8, dt);
      this.sd = damp(this.sd || 0, sd, 8, dt);
      let bob = 0.05 * sin(T * 2.1) * P.kc;
      this.root.position.set(x, y + P.ay, z);
      this.root.rotation.set(0, dir + P.spin, 0);
      let kc = max(0.01, P.kc);
      this.kumo.scale.set(kc * (1 + 0.03 * sin(T * 3)), kc * (1 + 0.05 * sin(T * 3 + 1.5)), kc * (1 + clamp(abs(this.fw) * 0.012, 0, 0.3)));
      this.kumo.position.y = 0.12 * kc + bob * 0.6;
      this.kumo.rotation.set(clamp(-this.fw * 0.008, -0.2, 0.2), 0.08 * sin(T * 0.9), clamp(-this.sd * 0.02, -0.25, 0.25));
      let up = 0.3 * kc + bob;
      this.sc.position.y = up;
      this.sc.rotation.z = P.lean + clamp(-this.sd * 0.018, -0.2, 0.2);
      this.sc.rotation.x = clamp(this.fw * 0.012, -0.12, 0.2);
      this.hip.position.set(-P.lean * 0.4, 1.22 + P.by, P.bz);
      this.hip.rotation.set(...P.hip);
      this.chest.rotation.set(P.chest[0] + 0.02 * sin(T * 2.1 - 0.6), P.chest[1], P.chest[2]);
      this.bump *= Math.exp(-dt * 9);
      let bp = this.bump * 0.05 + 0.012 * sin(T * 2.1);
      this.chest.scale.set(1 + bp, 1 - bp * 0.4, 1 + bp * 1.3);
      let sh = o2.shake || 0;
      this.neck.rotation.set(P.head[0] - P.chest[0] * 0.55 - P.hip[0] * 0.35 + sh * 0.035 * sin(T * 33), P.head[1] + sh * 0.04 * sin(T * 41) + (o2.look || 0), P.head[2] - P.lean * 0.5);
      this.jaw.rotation.x = P.jaw + sh * 0.05 * sin(T * 37);
      // 風神のほお
      this.puff = damp(this.puff, k ? 0 : P.mo * (1 - P.op) * 0.6, 10, dt);
      this.jaw.scale.set(1 + this.puff * 0.2, 1, 1 + this.puff * 0.1);
      let bl = T % 3.3 < 0.11 ? 1 : 0;
      for (let e of this.eyes) e.l.rotation.x = lerp(-0.95, 1.25, clamp(max(P.lid, bl)));
      this.root.updateMatrixWorld(!0);
      frM.copy(this.sc.matrixWorld).invert();
      this.arms.forEach((w, i) => {
        frV.set(w.s * 0.8, 1.08, 0).applyMatrix4(this.chest.matrixWorld).applyMatrix4(frM);
        let H = i ? P.hl : P.hr;
        frQ.set(H[0], H[1] + P.by * 0.5, H[2] + P.bz * 0.6);
        frPole.set(w.s * 0.9, -0.8, -0.5);
        ik2(frV, frQ, 0.8, 0.78, frPole, frE);
        aimBone(w.u, frV, frE, frFwd);
        aimBone(w.l, frE, frQ, frFwd);
        w.h.position.copy(frQ);
        frA.set(...(k ? (i ? P.bl : P.br) : [w.s * 0.2, 0.3, 0.9])).normalize();
        frT.subVectors(frQ, frE).normalize();
        frT.addScaledVector(frA, -frT.dot(frA));
        frT.lengthSq() < 0.01 && frT.set(0, 0, 1).addScaledVector(frA, -frA.z);
        frT.normalize();
        frN.crossVectors(frA, frT);
        frB.makeBasis(frN, frA, frT);
        frQt.setFromRotationMatrix(frB);
        w.h.quaternion.slerp(frQt, 1 - Math.pow(0.36, fr));
        w.el ||= vec();
        w.el.copy(frE);
        if (w.bt) (w.bt.position.copy(frQ), w.bt.quaternion.copy(w.h.quaternion));
      });
      this.legs.forEach((w, i) => {
        let R = i ? P.fl : P.fr;
        frV.set(w.s * 0.3, -0.08, 0).applyMatrix4(this.hip.matrixWorld).applyMatrix4(frM);
        frQ.set(R[0], R[1] + 0.24, R[2] - 0.02);
        frPole.set(w.s * 0.6, 0, 1);
        ik2(frV, frQ, 0.55, 0.55, frPole, frE);
        aimBone(w.u, frV, frE, frFwd);
        aimBone(w.l, frE, frQ, frFwd);
        w.f.position.set(frQ.x, frQ.y - 0.24, frQ.z + 0.02);
        w.f.rotation.set(clamp(R[1] * 0.7, 0, 0.9) + (P.hip[0] > 0.6 ? 1.1 : 0), w.s * 0.35, 0);
      });
      if (this.drums)
        this.drums.forEach((n, q) => {
          let v = (this.beat[q] *= Math.exp(-dt * 8)),
            s = 1 + 0.32 * v * abs(cos((1 - v) * 9));
          n.scale.set(s * 1.14, s * 1.14, 1.14 + 0.5 * v);
        });
      if (this.bag) this.poseBag(P, dt, fr);
      this.poseTen(P, dt, fr, T, dir);
      let s0 = this.sway[0].step(this.neck, dt, 0.06, 0.8),
        s1 = this.sway[1].step(this.hip, dt, 0.05, 0.6);
      M.head.gu.uSw.value.set(s0.x, s0.y, s0.z, 0.04);
      M.body.gu.uSw.value.set(s1.x, s1.y, s1.z, 0.03);
      this.arms.forEach((w, i) => {
        w.h.updateMatrixWorld(!0);
        w.bt && w.bt.updateMatrixWorld(!0);
        this.hands[i].set(0, k ? 0.68 : 0, 0).applyMatrix4((w.bt || w.h).matrixWorld);
      });
      this.head.updateMatrixWorld(!0);
      this.mouth.set(0, 0.2, 0.6).applyMatrix4(this.head.matrixWorld);
    }
    poseBag(P, dt, fr) {
      let hr = this.arms[0].h.position,
        hl = this.arms[1].h.position,
        m = P.mo,
        mx = (hr.x + hl.x) / 2,
        my = (hr.y + hl.y) / 2,
        mz = (hr.z + hl.z) / 2,
        big = P.inf,
        by = P.by,
        // 両はしを持って、頭のうしろへ帆のようにふくらむ
        A = [
          [hr.x, hr.y, hr.z],
          [hr.x * 1.12, max(hr.y, hl.y) + 0.36 + 0.25 * big, -0.42],
          [0, 3.05 + by + 0.3 * big, -0.78 - 0.2 * big],
          [hl.x * 1.12, max(hr.y, hl.y) + 0.36 + 0.25 * big, -0.42],
          [hl.x, hl.y, hl.z],
        ],
        B = [
          [mx, my, mz + 0.24],
          [mx - 0.86, my + 0.62, mz - 0.62],
          [mx - 0.92, my + 1.15 + 0.2 * big, mz - 1.75],
          [mx - 0.2, my + 1.2 + 0.3 * big, mz - 2.7 - 0.2 * big],
          [mx + 0.75, my + 1.0, mz - 3.15 - 0.3 * big],
        ];
      for (let i = 0; i < 5; i++)
        for (let j = 0; j < 3; j++) {
          let g = lerp(A[i][j], B[i][j], m);
          if (i === 0 || (i === 4 && m < 0.5)) ((this.bc[i][j] = g), (this.bv[i][j] = 0));
          else ((this.bv[i][j] = (this.bv[i][j] + (g - this.bc[i][j]) * 0.16 * fr) * Math.pow(0.68, fr)), (this.bc[i][j] += this.bv[i][j] * fr));
        }
      let n = this.BN,
        pts = spline(this.bc, n),
        T = this.t;
      for (let i = 0; i <= n; i++) {
        let v = i / n,
          e = min(v, 1 - v),
          neck = 0.075 + 0.11 * smooth(1 - e * 13), // 口のひだ
          belly = sin(PI * clamp((e - 0.045) / 0.455) * 0.5) ** 0.75 * (0.2 + 0.5 * big) * (e > 0.045 ? 1 : 0),
          w = belly * (1 + 0.035 * sin(T * 9 + v * 14) * (0.4 + P.op)),
          q = max(neck, w) + (v < 0.06 ? m * P.op * 0.3 * (1 - v / 0.06) : 0);
        v > 0.985 && (q *= (1 - v) * 60);
        v < 0.012 && !(m > 0.4) && (q *= 0.35 + v * 50);
        this.bag.R[i][0] = q;
        this.bag.R[i][1] = q * lerp(0.86, 1, m);
      }
      this.bag.set(pts, (this.bF = frames(pts, [0, 1, 0], this.bF)));
    }
    /** 天衣。右の袖からうなじの上をまわって、左の袖へ。はしは風にのる */
    poseTen(P, dt, fr, T, dir) {
      let w = this.sc.matrixWorld,
        L = [],
        at = (x, y, z) => (frV.set(x, y, z).applyMatrix4(w), [frV.x, frV.y, frV.z]),
        eR = this.arms[0].el,
        eL = this.arms[1].el,
        wv = (q) => 0.12 * sin(T * 3.1 + q * 2.3),
        nk = this.nkp;
      nk.setFromMatrixPosition(this.neck.matrixWorld).applyMatrix4(frM);
      let ny = nk.y,
        nz = nk.z;
      L.push(at(eR.x - 0.55 + wv(1), eR.y - 0.5 + wv(4), eR.z - 2.0));
      L.push(at(eR.x - 0.5 + wv(2), eR.y - 0.1 + wv(5), eR.z - 1.15));
      L.push(at(eR.x - 0.22, eR.y - 0.12, eR.z - 0.3));
      L.push(at(eR.x - 0.12, eR.y + 0.24, eR.z - 0.05));
      L.push(at(-1.15 + nk.x, ny + 0.2 + wv(3), nz - 1.2));
      L.push(at(nk.x, ny + 1.4 + wv(6), nz - 1.55));
      L.push(at(1.15 + nk.x, ny + 0.2 + wv(7), nz - 1.2));
      L.push(at(eL.x + 0.12, eL.y + 0.24, eL.z - 0.05));
      L.push(at(eL.x + 0.22, eL.y - 0.12, eL.z - 0.3));
      L.push(at(eL.x + 0.5 + wv(8), eL.y - 0.1 + wv(9), eL.z - 1.15));
      L.push(at(eL.x + 0.55 + wv(10), eL.y - 0.5 + wv(11), eL.z - 2.0));
      let C = this.tp;
      if (!C || hypot(C[5][0] - L[5][0], C[5][2] - L[5][2]) > 8) C = this.tp = L.map((p) => p.slice());
      else
        for (let i = 0; i < L.length; i++) {
          let near = i === 2 || i === 3 || i === 7 || i === 8,
            e = near ? 1 : 1 - Math.pow(i < 1 || i > 9 ? 0.86 : 0.78, fr);
          for (let j = 0; j < 3; j++) C[i][j] = lerp(C[i][j], L[i][j], e);
          C[i][1] = max(C[i][1], 0.12);
        }
      let pts = spline(C, this.TN);
      this.ten.set(pts, (this.tF = frames(pts, [cos(dir), 0.4, -sin(dir)], this.tF)));
    }
  },
  FuraModel = class {
    constructor(scene) {
      let S = (this.S = inkUniforms({ key: [-0.42, 0.78, 0.46], rim: "#fff0c0", rimK: 0.8, line: 0.018, sun: 0.24, inner: [0.3, 0.1, 0.06] })),
        T = (this.T0 = furaTex());
      this.root = node(scene);
      this.o = [0, 1].map((k) => new FuraOni(this.root, k, S, T));
      this.fx = new FuraFx(scene, this);
      this.pos = [vec(), vec()];
      this.dir = [PI, PI];
      this.mouth = this.o[0].mouth;
      this.hands = this.o[1].hands;
      this.t = 0;
      this.new = 1;
    }
    hit(n) {
      this.o[this.who || 0].bump = n;
    }
    memo(k, f) {
      return ((this.mm ||= {})[k] ||= f());
    }
    head3(t) {
      if (this.plain) return t.set(0, 0.5, 0).applyMatrix4(this.o[0].neck.matrixWorld).lerp(frV.set(0, 0.5, 0).applyMatrix4(this.o[1].neck.matrixWorld), 0.5);
      return t.set(0, 0.5, 0).applyMatrix4(this.o[this.who || 0].neck.matrixWorld);
    }
    update(f, b, dt, st = b.st, r = b.t) {
      this.t += dt;
      let D = b.d,
        S = this.S,
        T = this.t,
        ttl = mode === "title",
        plain = (this.plain = ttl || st === "intro"),
        mv = b.mv,
        id = st === "move" && mv ? mv.id : "",
        d = mv ? mv.d || {} : {},
        who = (this.who = plain ? 0 : D.who),
        dis = (S.uDis.value = st === "dead" ? clamp((r - 74) / 104) : 0),
        vis = b.vis ?? 1;
      S.uTm.value = T;
      S.uFade.value = vis;
      this.root.visible = vis > 0.02 && dis < 1;
      this.o.forEach((m, k) => {
        let q = k === who ? b : D.o,
          x = q.x,
          y = q.y || 0,
          z = q.z,
          dir = q.dir;
        if (plain) {
          // ならんで立つ
          let s = k ? 1 : -1,
            w = ttl ? (isTall() ? 1.35 : 1.75) : 1.9;
          x = b.x + cos(b.dir) * s * w * -1;
          z = b.z - sin(b.dir) * s * w * -1 + (k ? 0.5 : 0);
          y = ttl ? (k ? 0.75 : 0.1) + 0.12 * sin(T * 1.1 + k * 2) : 0;
          dir = b.dir + (ttl ? s * 0.16 : 0);
        }
        let p = this.pos[k],
          e = this.new || plain || k === who || hypot(p.x - x, p.z - z) > 4 ? 1 : 1 - Math.exp(-dt * 34);
        p.set(lerp(p.x, x, e), lerp(p.y, y, this.new ? 1 : 1 - Math.exp(-dt * 40)), lerp(p.z, z, e));
        this.dir[k] = this.new ? dir : dampAng(this.dir[k], dir, 22, dt);
        this.act(m, k, f, b, D, st, id, d, r, dt, p, ttl);
      });
      this.new = 0;
      this.fx.update(f, b, dt, st, r, this);
    }
    act(m, k, f, b, D, st, id, d, t, dt, p, ttl) {
      let o = m.O,
        lead = k === D.who,
        a = 0.4,
        K = FR_ALL[k],
        Q = FR_P[k],
        T = m.t,
        shake = 0,
        look = 0,
        fight2 = st === "down" && D.fight,
        rest = FR_REST[k];
      setPose(o, rest);
      // 吹く・吸う
      let fuku = (q, W, T1, suck) => {
          if (q < W) sample(o, Q.fuku, q * (38 / max(38, W - 6)));
          else if (q < W + T1) (setPose(o, { ...FR_BLOW, inf: suck ? 0.45 + 0.75 * ((q - W) / T1) : 1.18 - 0.8 * ((q - W) / T1), chest: suck ? [-0.3, 0, 0] : [0.26, 0.08 * sin(T * 11), 0] }), (shake = 0.8), (a = 0.5));
          else (setPose(o, { ...rest, inf: 0.4, by: -0.12 }), (a = 0.13));
        },
        /** 太鼓: 打つ手と、つぎの太鼓 */
        drum = (R, q, big) => {
          let i = 0;
          for (; i < R.length && R[i] <= q; ) i++;
          let pr = i ? q - R[i - 1] : 99,
            nx = i < R.length ? R[i] - q : 99,
            // つぎに打つ手をふりあげ、打った手は太鼓にのこす
            hand = (h) => {
              let c = frDrum(h ? 5 - (i % 2) : 1 + (i % 2)),
                mine = (i % 2 === 1) === !!h,
                up = mine ? smooth(1 - nx / 13) * (nx < 13 ? 1 : 0) : 0,
                hit = !mine && pr < 9 ? 1 - pr / 9 : 0,
                s = h ? 1 : -1;
              return { h: [c[0] * (0.92 - 0.02 * up) + s * 0.18 * up, 1.2 + c[1] * 0.86 + 0.35 * up - 0.12 * hit, 0.02 + 0.5 * up - 0.16 * hit], d: [-s * lerp(0.1, 0.5, up), lerp(0.55, 0.8, up), lerp(-0.85, 0.3, up)] };
            },
            R0 = hand(0),
            L0 = hand(1),
            sw = i % 2 ? 1 : -1;
          setPose(o, { hr: R0.h, hl: L0.h, br: R0.d, bl: L0.d, chest: [-0.12 + (pr < 8 ? 0.16 : 0), sw * 0.32, sw * 0.08], head: [pr < 8 ? 0.14 : -0.08, -sw * 0.2, 0], by: pr < 8 ? -0.2 : -0.02, fr: [-0.66, 0, -0.1], fl: [0.66, 0, 0.14], jaw: pr < 10 ? 0.65 : 0.25, lid: 0, lean: sw * 0.06 });
          a = big ? 0.6 : 0.5;
        };
      if (ttl) {
        o.head = [0, 0.06 * sin(T * 0.7), 0.05 * sin(T * 0.9)];
        k ? ((o.hr = [-1.3, 2.62 + 0.08 * sin(T * 1.6), 0.1]), (o.hl = [1.3, 1.5 + 0.08 * sin(T * 1.6 + 2), 0.85])) : (o.inf = 0.86 + 0.08 * sin(T * 1.3));
      } else if (st === "intro") (sample(o, Q.intro, t), (a = 0.6), t > 114 && t < 142 && (shake = 1));
      else if (st === "dead") (sample(o, K.down, t), (a = 0.3));
      else if (fight2) {
        // つかみあい、にらみあい、共だおれ
        if (t < 92) {
          let g = sin(T * 17 + k * PI),
            s = k ? 1 : -1;
          setPose(o, { by: -0.16, bz: 0.32 + 0.12 * g, chest: [0.34, 0.12 * g, 0.1 * g], hip: [0.14, 0, 0], head: [-0.05, 0, 0.12 * g], hr: [-0.5, 1.75 + 0.3 * g, 1.25], hl: [0.5, 1.75 - 0.3 * g, 1.25], br: [0.5, 0.8, 0.4], bl: [-0.5, 0.8, 0.4], fr: [-0.6, 0, -0.55], fl: [0.6, 0, -0.3 + 0.2 * g], jaw: 0.75, lid: 0, inf: 0.42 });
          t < 14 && setPose(o, FR_ITAI);
          shake = 1.4;
          a = 0.45;
        } else (sample(o, K.down, t - 92), (o.head[2] += 0.18 * sin(T * 3 + k)));
        b.downT - t < 24 && setPose(o, rest);
      } else if (st === "down") {
        sample(o, K.down, t - k * 5);
        o.head[2] += 0.14 * sin(T * 3 + k);
        b.downT - t < 24 && setPose(o, rest);
      } else if (st === "break") (sample(o, K.broke, t), t > 70 && t < 112 && (shake = 1));
      else if (D.itai[k] > 0) {
        // 巻きぞえをくって、とびあがる。そのあと、相棒をにらむ
        D.itai[k] > 44 ? (setPose(o, FR_ITAI), (a = 0.5)) : (setPose(o, { chest: [0.2, 0.5 * (k ? 1 : -1), 0], head: [0.1, 0.5 * (k ? 1 : -1), 0], jaw: 0.7, lid: 0.25, by: -0.1, hr: [-1.0, 2.5, 0.5], hl: [1.0, 1.3, 0.6] }), (shake = 1.2));
      } else if (id === "ran") {
        let i = k ? 0 : 1,
          L = d.L + i * 34;
        if (t < 14) sample(o, K.crouch, t);
        else if (t < L) k ? drum([20, 52, 84, 116, 148, 180, 212].map((x) => x + d.U), t, 1) : fuku(t - 20, 24, 400, 0);
        else sample(o, this.memo("air" + k + d.A, () => K.air(d.A)), t - L);
        a = 0.45;
      } else if (id === "suiyose") {
        if (k) t < d.A + d.W ? drum([0, 28, 52, 72, 88, 100].map((x) => x + d.A), t, 1) : sample(o, this.memo("slam", () => frKeys(1, [0, { ...FR_ROAR, hr: [-1.0, 3.1, 0.3], hl: [1.0, 3.1, 0.3] }], [5, FR_LAND, "i"], [30, {}], [62, REST])), t - d.A - d.W);
        else fuku(t - 8, d.A - 8, d.W - 4, 1);
        k && t > d.A + d.W - 13 && t < d.A + d.W && setPose(o, { ...FR_ROAR, hr: [-1.0, 3.1, 0.3], hl: [1.0, 3.1, 0.3] });
        k && d.n > 1 && t > d.A + d.W + 44 && t < d.A + d.W + 74 && setPose(o, { ...FR_ROAR, hr: [-1.0, 3.1, 0.3], hl: [1.0, 3.1, 0.3] });
        k && d.n > 1 && t >= d.A + d.W + 74 && sample(o, this.memo("slam"), t - d.A - d.W - 74);
      } else if (id === "hasami") {
        let q = t - max(0, d.k) * d.C - d.G;
        if (q < 0) setPose(o, { ...FR_FLY, hip: [0.3, 0, 0], head: [-0.2, 0, 0], hr: [-1.2, 2.0, -0.2], hl: [1.2, 2.0, -0.2], jaw: 0.3 });
        else if (q < d.W) (setPose(o, { ...FR_CROUCH, chest: [0.2, 0, 0], bz: -0.3, hr: [-1.2, 2.1, -0.7], hl: [1.2, 2.1, -0.7], br: [-0.2, 0.6, -0.8], bl: [0.2, 0.6, -0.8], inf: 0.95 }), (shake = 0.6));
        else (setPose(o, k ? { ...FR_FLY, hr: [-0.45, 1.6, 1.75], hl: [0.45, 1.6, 1.75], br: [0, 0.2, 1], bl: [0, 0.2, 1] } : { ...FR_FLY, hr: [-0.9, 2.1, 0.9], hl: [0.9, 2.1, 0.9], inf: 1.05 }), (a = 0.6));
      } else if (id === "kawari") {
        if (lead) t < d.T ? sample(o, K.crouch, t) : sample(o, this.memo("air" + k + d.A, () => K.air(d.A)), t - d.T);
        else t < d.T ? sample(o, K.crouch, t) : t < d.T + d.A ? setPose(o, { ...FR_AIR, chest: [-0.2, 0, 0] }) : D.act && (k ? drum([12], D.act.t) : fuku(D.act.t, 12, 26, 0));
        a = 0.5;
      } else if (!lead) {
        if (D.act) k ? drum([12, 26], D.act.t) : fuku(D.act.t - 2, 12, 22, 0);
        else {
          // ひかえている間は、雲の上でくつろぐ
          k ? ((o.hr = [-1.1, 1.7, 0.9]), (o.br = [0.3, 0.9, 0.3]), (o.hl = [1.1, 1.3, 0.8])) : (o.inf = 0.62 + 0.06 * sin(T * 1.7));
          o.lean = 0.06 * sin(T * 1.3);
          a = 0.14;
        }
        look = clamp(wrapAng(atan2(f.p.x - p.x, f.p.z - p.z) - this.dir[k]), -0.7, 0.7);
      } else if (id === "tsumuji") {
        let q = t - d.W;
        if (q < -4) fuku(t, d.W, 1, 0);
        else if (q < d.n * d.P) {
          let c = ((q + 4) % d.P) / d.P;
          setPose(o, c < 0.45 ? { ...FR_BLOW, inf: 1.05 - 0.09 * floor((q + 4) / d.P), bz: 0.34 } : { ...FR_BLOW, op: 0.2, chest: [-0.12, 0, 0], bz: 0, inf: 1.1 - 0.09 * floor((q + 4) / d.P) });
          a = 0.55;
        } else a = 0.14;
      } else if (id === "fukuro") fuku(t % d.C, d.W, d.T, 0);
      else if (id === "kazenori") {
        if (d.run === 1) (setPose(o, { ...FR_FLY, hr: [-0.95, 2.15, 0.85], hl: [0.95, 2.15, 0.85], inf: 1.12 }), (a = 0.6));
        else if (d.run === 2) (setPose(o, { by: -0.15, chest: [-0.25, 0.3, 0], jaw: 0.4, inf: 0.6 }), (a = 0.16));
        else (setPose(o, { ...FR_CROUCH, hip: [0.3, 0, 0], chest: [0.62, 0, 0], head: [-0.75, 0, 0], by: -0.5, bz: -0.55 * smooth(d.s / d.w0), fr: [-0.6, 0, -0.85], fl: [0.6, 0, 0.45], hr: [-1.25, 2.3, -0.85], hl: [1.25, 2.3, -0.85], inf: 0.6 + 0.6 * smooth(d.s / d.w0) }), (shake = 0.5));
      } else if (id === "bachi") {
        if (t < d.E - 22) {
          let n = clamp(floor((t - d.W - 8) / d.P) + 1, 0, d.n - 1),
            c = t - d.W - n * d.P,
            s = (n % 2 ? 1 : -1) * d.s, // どちらの手か
            W = { chest: [-0.12, 0.85 * s, 0], head: [0, -0.6 * s, 0], by: -0.04, bz: -0.1, jaw: 0.2, lid: 0, fr: [-0.62, 0, 0.3 * s], fl: [0.62, 0, -0.3 * s] },
            H = { chest: [0.24, -0.75 * s, 0], head: [-0.05, 0.5 * s, 0], by: -0.24, bz: 0.32, jaw: 0.6, lid: 0, fr: [-0.62, 0, -0.4 * s], fl: [0.62, 0, 0.4 * s] },
            up = [1.5 * s, 2.75, -0.45],
            dn = [-0.35 * s, 1.0, 1.65],
            gd = [-1.1 * s, 1.5, 0.75];
          if (c < 0) setPose(o, s > 0 ? { ...W, hl: up, hr: gd, bl: [0.4, 0.7, -0.6], br: [0.4, 0.8, 0.4] } : { ...W, hr: up, hl: gd, br: [-0.4, 0.7, -0.6], bl: [-0.4, 0.8, 0.4] });
          else setPose(o, s > 0 ? { ...H, hl: dn, hr: [-1.4, 2.0, -0.2], bl: [-0.6, -0.1, 0.8], br: [-0.3, 0.8, -0.3] } : { ...H, hr: dn, hl: [1.4, 2.0, -0.2], br: [0.6, -0.1, 0.8], bl: [0.3, 0.8, -0.3] });
          a = c < 0 ? 0.3 : 0.62;
        } else sample(o, this.memo("bs", () => frKeys(1, [0, {}], [12, { ...FR_ROAR, by: 0.16, hr: [-0.8, 3.0, -0.35], hl: [0.8, 3.0, -0.35], br: [0.1, 0.6, -0.8], bl: [-0.1, 0.6, -0.8] }, "o"], [18, {}], [23, FR_LAND, "i"], [40, {}], [64, REST])), t - d.E + 22);
      } else if (id === "taiko") t < d.W - 14 ? (setPose(o, { chest: [-0.2, 0, 0], hr: [-1.2, 2.9, 0.3], hl: [1.2, 2.9, 0.3], jaw: 0.4 }), (a = 0.25)) : drum(d.R.map((x) => x + d.W), t);
      else if (id === "inazuma") {
        let q = t - 4,
          c = q - d.W - clamp(round((q - d.W) / d.P), 0, d.m - 1) * d.P,
          s = clamp(round((q - d.W) / d.P), 0, d.m - 1) % 2 ? 1 : -1;
        if (c < 0 || (c > 13 && c < d.P / 2 && q < d.W + d.P * (d.m - 1))) (setPose(o, { ...FR_ROAR, chest: [-0.3, 0.3 * s, 0], by: 0.08, hr: [-0.75, 3.05, 0.1], hl: [0.75, 3.05, 0.1], br: [0.5, 0.8, 0], bl: [-0.5, 0.8, 0] }), (shake = 0.9));
        else if (c < 16) (setPose(o, { chest: [0.42, -0.35 * s, 0], head: [-0.4, 0.2 * s, 0], by: -0.4, bz: 0.25, hr: [-1.25, 0.9, 1.2], hl: [1.25, 0.9, 1.2], br: [-0.4, -0.2, 0.9], bl: [0.4, -0.2, 0.9], fr: [-0.75, 0, -0.35], fl: [0.75, 0, 0.35], jaw: 0.8, lid: 0 }), (a = 0.6));
        else a = 0.15;
      } else {
        // 前に立って、間をはかる
        o.lean = 0.05 * sin(T * 1.6);
        o.by = -0.05 + 0.03 * sin(T * 2.1);
        k ? ((o.hr = [-1.28, 2.5 + 0.08 * sin(T * 2.6), 0.2]), (o.hl = [1.12, 1.35 + 0.08 * sin(T * 2.6 + 2.4), 0.95])) : (o.inf = 0.7 + 0.07 * sin(T * 1.9));
        a = 0.16;
        look = clamp(wrapAng(atan2(f.p.x - p.x, f.p.z - p.z) - this.dir[k]), -0.6, 0.6);
      }
      m.lk = damp(m.lk || 0, look, 6, dt);
      m.pose(o, a, p.x, p.y, p.z, this.dir[k], dt, { S: this.S, shake, look: m.lk });
    }
  };
