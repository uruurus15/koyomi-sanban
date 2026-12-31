/* 隠神刑部のかたちと動き。+z が前、x の負が右 */
var TN_REST = {
    by: 0,
    bz: 0,
    hip: [0, 0, 0],
    chest: [0, 0, 0],
    head: [0, 0.06, 0],
    hr: [-1.55, 1.75, 0.75], // 右手: 煙管(肩にかつぐ)
    sw: [0.12, 0.72, -0.68],
    gr: 0, // 柄をにぎる所
    hl: [1.42, 1.12, 0.72], // 左手: 腰
    fr: [-0.58, 0, 0.02],
    fl: [0.58, 0, 0.12],
    jaw: 0.1,
    lid: 0.32,
    lean: 0,
    tail: [0, 0],
    ear: 0,
  },
  tnKeys = (...k) => keys(TN_REST, k),
  TN_W1 = { chest: [-0.02, -0.75, 0.05], hip: [0, -0.35, 0], head: [0, 0.75, 0], hr: [-1.65, 2.15, -0.75], sw: [-0.55, 0.62, -0.55], hl: [1.0, 1.85, 1.15], fr: [-0.68, 0, -0.4], fl: [0.6, 0, 0.35], by: -0.1, jaw: 0.02, lid: 0.05, tail: [0.5, 0] },
  TN_H1 = { chest: [0.14, 0.75, -0.05], hip: [0.04, 0.35, 0], head: [0.02, -0.55, 0], hr: [0.45, 1.5, 1.55], sw: [0.88, 0.02, 0.45], hl: [1.55, 1.9, -0.35], fr: [-0.6, 0, 0.45], fl: [0.68, 0, -0.35], by: -0.16, bz: 0.2, jaw: 0.45, lid: 0, tail: [-0.6, 0] },
  TN_W2 = { ...TN_H1, chest: [0.0, 1.0, 0], hr: [0.8, 1.9, 0.85], sw: [0.82, 0.52, -0.25], jaw: 0.05, by: -0.08 },
  TN_H2 = { ...TN_W1, chest: [0.12, -0.75, 0.05], head: [0.02, 0.55, 0], hr: [-1.6, 1.5, 0.85], sw: [-0.93, 0, 0.35], jaw: 0.45, by: -0.16, bz: 0.2, tail: [0.6, 0] },
  TN_POKE = { chest: [0.08, -0.6, 0], head: [0, 0.5, 0], hr: [-1.35, 1.6, -0.35], sw: [0.12, 0.05, 0.99], hl: [0.9, 2.0, 1.2], fr: [-0.6, 0, -0.5], fl: [0.55, 0, 0.35], by: -0.14, jaw: 0, lid: 0.35, gr: -0.2 },
  TN_CROUCH = { by: -0.42, chest: [0.3, 0, 0], head: [-0.3, 0, 0], hr: [-1.5, 1.1, 0.35], sw: [-0.4, 0.75, -0.5], hl: [1.5, 1.1, 0.35], fr: [-0.7, 0, -0.1], fl: [0.7, 0, 0.1], jaw: 0, lid: 0.1, tail: [0, 0.3] },
  TN_ROAR = { chest: [-0.3, 0, 0], head: [-0.25, 0, 0], hr: [-1.75, 2.5, 0.25], sw: [-0.35, 0.92, 0.1], hl: [1.75, 2.5, 0.25], by: -0.04, fr: [-0.75, 0, 0], fl: [0.75, 0, 0.1], jaw: 0.75, lid: 0, tail: [0, -0.4], ear: 0.5 },
  TN_LIE = { by: -0.36, bz: -0.35, hip: [-1.4, 0.05, 0.08], chest: [0, 0, 0], head: [0.3, 0.2, 0.15], hr: [-1.6, 0.4, -1.0], sw: [-0.85, 0.05, 0.5], hl: [1.6, 0.42, -1.0], fr: [-0.62, 0.95, 0.75], fl: [0.62, 0.75, 0.85], jaw: 0.5, lid: 0.7, tail: [0.3, 0.5] },
  TN_BELLY = { by: -0.12, bz: 1.0, hip: [1.42, 0, 0], chest: [0.05, 0, 0], head: [-1.0, 0.15, 0.12], hr: [-1.7, 0.5, 1.9], sw: [-0.6, 0.05, 0.8], hl: [1.7, 0.5, 1.9], fr: [-0.55, 0.35, -0.75], fl: [0.55, 0.3, -0.75], jaw: 0.5, lid: 0.5, tail: [0, 0.5] },
  TN_LAUGH = { chest: [-0.24, 0.1, 0], head: [-0.3, 0, 0.08], jaw: 0.7, lid: 0.8, hl: [0.85, 1.45, 1.35], ear: -0.3 },
  TN_POSES = {
    furi: tnKeys([0, {}], [24, TN_W1, "o"], [32, { ...TN_W1, chest: [-0.04, -0.9, 0.05] }], [39, TN_H1, "q"], [50, TN_H1], [84, REST]),
    furi2: tnKeys([0, TN_H1], [14, TN_W2, "o"], [27, { ...TN_W2, chest: [0, 1.1, 0] }], [35, TN_H2, "q"], [46, TN_H2], [80, REST]),
    furi3: tnKeys([0, TN_H2], [14, TN_W1, "o"], [27, { ...TN_W1, chest: [-0.04, -0.95, 0.05] }], [35, TN_H1, "q"], [46, TN_H1], [80, REST]),
    poke: tnKeys([0, {}], [14, TN_POKE, "o"], [36, { ...TN_POKE, chest: [0.1, -0.72, 0], hr: [-1.3, 1.55, -0.55] }], [41, { ...TN_POKE, chest: [0.24, 0.42, 0], head: [-0.1, -0.35, 0], hr: [-0.45, 1.75, 1.75], by: -0.24, bz: 0.35, fr: [-0.6, 0, 0.6], fl: [0.6, 0, -0.4], jaw: 0.6, lid: 0 }, "q"], [56, { ...TN_POKE, chest: [0.2, 0.36, 0], head: [-0.1, -0.3, 0], hr: [-0.45, 1.75, 1.7], bz: 0.3, jaw: 0.35 }], [86, REST]),
    toss: tnKeys([0, {}], [16, { chest: [0.3, 1.1, 0], hip: [0, 0.35, 0], head: [-0.1, -0.95, 0], hl: [1.15, 0.85, -0.85], hr: [-1.0, 1.9, 1.35], by: -0.36, lid: 0.5, jaw: 0.05, fr: [-0.65, 0, 0.5], fl: [0.65, 0, -0.35] }, "o"], [28, { chest: [0.34, 1.25, 0], hl: [1.05, 0.9, -1.05], by: -0.42 }], [36, { ...TN_LAUGH, hl: [1.35, 3.0, 0.75], by: 0.1, chest: [-0.28, -0.15, 0] }, "q"], [66, { ...TN_LAUGH, hl: [1.5, 2.7, 0.7] }], [92, REST]),
    smoke: tnKeys([0, {}], [16, { hr: [-0.75, 2.0, 1.35], sw: [-0.28, -0.12, 0.95], gr: 0.55, chest: [-0.12, 0.2, 0], head: [0.12, -0.22, 0], jaw: 0, lid: 0.7, hl: [1.3, 1.2, 0.9] }, "o"], [34, { chest: [-0.5, 0.2, 0], head: [-0.3, -0.2, 0], hl: [1.55, 1.5, 0.2], by: 0.05, lid: 0.95 }]),
    crouch: tnKeys([0, {}], [15, TN_CROUCH, "o"], [23, { ...TN_CROUCH, by: -0.52 }]),
    air: tnKeys([0, { ...TN_CROUCH, by: -0.3 }], [8, { ...TN_ROAR, by: 0.1, fr: [-0.5, -0.1, -0.3], fl: [0.5, -0.1, -0.2], tail: [0, 0.4] }, "q"], [20, { fr: [-0.6, 0.55, 0.5], fl: [0.6, 0.55, 0.5], jaw: 0.3 }]),
    tuck: tnKeys([0, {}], [8, TN_CROUCH, "o"], [14, { ...TN_CROUCH, by: 0.5, fr: [-0.4, 0.7, 0.4], fl: [0.4, 0.7, 0.4], hr: [-0.7, 1.7, 1.0], hl: [0.7, 1.7, 1.0], head: [0.4, 0, 0] }, "q"]),
    shippo: tnKeys([0, {}], [18, { chest: [0.2, 0.5, 0], hip: [0.1, 0.8, 0], head: [0, 0.6, 0], tail: [1.0, -0.2], hr: [-1.6, 1.9, 0.6], by: -0.2, lid: 0 }, "o"], [28, { chest: [0.2, 0.6, 0], hip: [0.1, 1.0, 0] }], [36, { chest: [0.25, -0.3, 0], hip: [0.15, -0.5, 0], head: [0, 0.2, 0], tail: [-1.1, -0.25], jaw: 0.4 }, "q"], [48, { tail: [-0.7, 0] }], [76, REST]),
    grow: tnKeys([0, {}], [14, { ...TN_CROUCH, by: -0.55, lid: 0.9 }, "o"], [20, { ...TN_CROUCH, by: -0.55 }], [40, TN_ROAR, "q"], [62, TN_ROAR], [76, { by: -0.05, hr: [-1.7, 1.8, 0.5], sw: [-0.4, 0.9, 0], hl: [1.7, 1.8, 0.5] }]),
    fall: tnKeys([0, {}], [26, { ...TN_ROAR, chest: [-0.4, 0, 0], hip: [-0.12, 0, 0], by: 0.1 }, "o"], [54, { ...TN_ROAR, chest: [-0.46, 0, 0], hip: [-0.18, 0, 0], by: 0.24, bz: -0.2, fr: [-0.6, 0, -0.1], fl: [0.6, 0, -0.1] }], [72, TN_BELLY, "i"], [79, { ...TN_BELLY, by: 0.06 }, "o"], [86, TN_BELLY, "i"]),
    intro: tnKeys(
      [0, { hr: [-0.75, 2.0, 1.35], sw: [-0.28, -0.12, 0.95], gr: 0.55, chest: [-0.05, 0.2, 0], head: [0.05, -0.1, 0], jaw: 0, lid: 0.75, hl: [1.3, 1.2, 0.9] }],
      [40, {}],
      [54, { hr: [-1.35, 1.7, 1.2], sw: [-0.2, 0.7, 0.68], gr: 0, chest: [-0.12, 0, 0], head: [-0.18, 0, 0], jaw: 0.3, lid: 0.6 }, "o"],
      [74, { ...TN_LAUGH, hr: [-1.55, 1.75, 0.75], sw: [0.12, 0.72, -0.68] }, "o"],
      [96, { ...TN_CROUCH }],
      [112, { ...TN_ROAR }, "q"],
      [140, TN_ROAR],
      [166, REST],
    ),
    down: tnKeys([0, {}], [9, { hip: [-0.35, 0.1, 0.05], chest: [-0.3, 0.1, 0], by: 0.2, hr: [-1.7, 2.5, -0.1], sw: [-0.5, 0.8, 0], hl: [1.7, 2.5, -0.1], fr: [-0.7, 0.4, 0.5], fl: [0.7, 0.2, 0.3], jaw: 0.6, lid: 0 }, "o"], [22, TN_LIE, "i"], [29, { ...TN_LIE, by: -0.22 }, "o"], [36, TN_LIE, "i"]),
    broke: tnKeys([0, { hip: [-0.2, 0.1, 0.1], chest: [-0.3, 0.3, 0.1], head: [-0.3, 0.2, 0.2], hr: [-1.7, 1.9, 0], sw: [-0.6, 0.7, 0], hl: [1.7, 2.2, 0], jaw: 0.5, lid: 0 }], [24, { ...TN_CROUCH, by: -0.5, head: [0.3, 0, 0], lid: 0.5 }, "o"], [58, { ...TN_CROUCH, by: -0.46, head: [0.34, 0, 0], lid: 0.4 }], [72, { ...TN_ROAR }, "q"], [108, TN_ROAR], [128, REST]),
  },
  tnStyle = (kind, r, e) => ({
    r,
    ln: { fur: "#3c1c14", dfur: "#1c0e10", belly: "#5c2c18", cloth: "#08202c", straw: "#4a2810", gold: "#5a3208", red: "#3a0616", iron: "#0a0812", stone: "#28343a", leaf: "#0c3820", leafB: "#3c1810", white: "#4a2c28", dark: "#0c060a", smoke: "#5c4878" }[kind],
    st: { fur: [0.68, 0.46, 0.5], dfur: [0.56, 0.42, 0.56], belly: [0.78, 0.58, 0.56], cloth: [0.46, 0.5, 0.72], straw: [0.72, 0.52, 0.52], gold: [0.76, 0.48, 0.42], red: [0.62, 0.36, 0.52], iron: [0.5, 0.5, 0.72], stone: [0.56, 0.62, 0.74], leaf: [0.5, 0.66, 0.56], leafB: [0.62, 0.46, 0.5], white: [0.8, 0.68, 0.72], dark: [0.8, 0.8, 0.9], smoke: [0.78, 0.72, 0.9] }[kind],
    ...e,
  }),
  tnP = vec(),
  tnQ = vec(),
  tnE = vec(),
  tnA = vec(),
  tnT = vec(),
  tnN = vec(),
  tnPole = vec(),
  tnFwd = vec(0, 0, 1),
  tnM = new Matrix4(),
  tnB = new Matrix4(),
  tnQt = new Quaternion(),
  /** 葉のかたち。(0,0) が付け根、上へのびる */
  TN_LEAF = [-0.06, 0.0, -0.2, 0.14, -0.27, 0.32, -0.23, 0.52, -0.1, 0.7, 0, 0.8, 0.1, 0.7, 0.23, 0.52, 0.27, 0.32, 0.2, 0.14, 0.06, 0.0].reduce((a, v, i, L) => (i % 2 ? a : [...a, v, L[i + 1]]), []),
  tnLeaf = (tex, kind) => {
    let b = new Builder(tnStyle(kind, tex)),
      P = [];
    // 反時計まわり(右下から上へ、左を下へ)
    for (let i = TN_LEAF.length - 2; i >= 0; i -= 2) P.push(TN_LEAF[i], TN_LEAF[i + 1]);
    b.surf(14, 10, (u, v) => {
      let w = 0.29 * sin(PI * clamp(v * 0.94 + 0.03)) ** 0.7 * (1 - 0.15 * v),
        x = (u * 2 - 1) * w;
      return [x, v * 0.8, 0.1 * abs(u * 2 - 1) - 0.22 * v * v];
    }, { flip: !0, uv: (u, v) => [u, 1 - v], w: (u, v) => v * 0.5 });
    b.surf(14, 10, (u, v) => {
      let w = 0.29 * sin(PI * clamp(v * 0.94 + 0.03)) ** 0.7 * (1 - 0.15 * v),
        x = (u * 2 - 1) * w;
      return [x, v * 0.8, 0.1 * abs(u * 2 - 1) - 0.22 * v * v - 0.025];
    }, { uv: (u, v) => [u, 1 - v], w: (u, v) => v * 0.5 });
    b.tube([[0, -0.2, 0.04], [0.02, -0.08, 0.0], [0, 0.04, 0]], [[0.024, 0.024], [0.026, 0.026], [0.02, 0.02]], { n: 6, m: 7, uv: () => [0.9, 0.9] });
    return b;
  },
  TanukiModel = class {
    constructor(scene) {
      let S = (this.S = inkUniforms({ key: [-0.42, 0.78, 0.46], rim: "#ffe0a0", rimK: 0.85, line: 0.019, sun: 0.26, inner: [0.24, 0.1, 0.06] })),
        T = (this.T0 = tanukiTex()),
        r = rng(77),
        M = (this.M = {});
      for (let k of ["body", "head", "cloth", "tool", "tail"]) M[k] = inkMat(S, T.map);
      M.head.gu.uWv.value.set(0.05, 0.05);
      M.cloth.gu.uWv.value.set(0.06, 0.06);
      M.tail.gu.uWv.value.set(0.07, 0.07);
      M.body.gu.uWv.value.set(0.03, 0.03);
      this.root = node(scene);
      this.sc = node(this.root);
      this.hip = node(this.sc, 0, 1.2, 0);
      this.chest = node(this.hip, 0, 0, 0);
      this.neck = node(this.chest, 0, 1.24, 0.2);
      this.sway = [new Sway(), new Sway(), new Sway()];
      this.buildBody(T, r);
      this.buildCloth(T, r);
      this.buildHead(T, r);
      this.buildLimbs(T, r);
      this.buildTail(T, r);
      this.buildKiseru(T, r);
      this.buildKama(T, r);
      this.buildJizo(T, r);
      this.fx = new TanukiFx(scene, this);
      this.P = setPose({}, TN_REST);
      this.T = {};
      this.t = 0;
      this.ph = 0;
      this.last = vec();
      this.mouth = vec();
      this.hands = [vec(), vec()];
      this.bump = 0;
      this.roll = 0;
      this.pop = 0;
      this.big = 0;
      this.fake = null;
      this.sceneR = scene;
    }
    buildBody(T, r) {
      let b = new Builder(tnStyle("fur", T.body));
      // 大きな腹。u=0.5 が前
      b.surf(
        44,
        30,
        (u, v) => {
          let a = (u - 0.5) * TAU,
            p = (1 - v) * PI,
            f = max(0, cos(a)) * sin(p),
            R = 1 + 0.05 * f;
          return [sin(a) * sin(p) * 1.13 * R, 0.36 + cos(p) * (cos(p) > 0 ? 1.12 : 0.98), cos(a) * sin(p) * 1.06 * R + 0.05];
        },
        { wrap: !0, uv: (u, v) => [u, 1 - v], w: (u, v) => 0.12 },
      );
      // 胸の毛
      for (let k = 0; k < 7; k++) {
        let a = (k / 6 - 0.5) * 1.25,
          q = k % 2 ? 0.1 : 0;
        b.clump([[sin(a) * 0.62, 1.16 - q, 0.12 + cos(a) * 0.56], [sin(a) * 0.86, 1.0 - q, 0.16 + cos(a) * 0.82], [sin(a) * 0.94, 0.72 - q, 0.14 + cos(a) * 0.94]], [[0.16, 0.1], [0.17, 0.11], [0, 0]], { ...tnStyle("belly", T.muzzle), n: 7, m: 8, out: (p) => [p[0], 0.2, p[2]], w: (a, v) => v * 0.3 });
      }
      addMesh(b, this.M.body, this.chest);
    }
    buildCloth(T, r) {
      let b = new Builder(tnStyle("cloth", T.happi)),
        // 胴の太さ(高さごと)
        rb = (y) => sqrt(max(0.02, 1 - ((y - 0.36) / (y > 0.36 ? 1.12 : 0.98)) ** 2)),
        F = (u, v, q) => {
          let a = PI + (u - 0.5) * 2 * lerp(2.5, 2.2, v),
            y = 1.42 - v * 1.76 - 0.1 * abs(sin(a)) * (1 - v),
            R = max(rb(min(y, 1.25)), y < 0.36 ? 1 + (0.36 - y) * 0.16 : 0) + 0.15 - q * 0.035,
            fold = (sin(u * 37) * 0.03 + sin(u * 19 + 1) * 0.03) * v,
            sh = 0.2 * (1 - smooth(v / 0.16));
          return [sin(a) * (R + fold) * 1.16 * (1 - sh * 0.2), y, cos(a) * (R + fold) * 1.08 + 0.05 - 0.1 * v * max(0, -cos(a))];
        };
      for (let q of [0, 1]) b.surf(56, 18, (u, v) => F(u, v, q), { ...(q ? tnStyle("cloth", T.lining) : {}), flip: !q, lw: q ? 0 : 1.1, uv: (u, v) => [u, v], w: (u, v) => v * v * 0.6 });
      // 黒いえり
      for (let u of [0, 1]) b.tube(Array.from({ length: 12 }, (_, k) => { let p = F(u, k / 11, 0); return [p[0], p[1], p[2] + 0.02]; }), [[0.12, 0.05], [0.13, 0.05]], { ...tnStyle("cloth", T.collar), n: 30, m: 8, up: [u ? 0.6 : -0.6, 0, 0.8], uv: (a, v) => [clamp(0.5 + 0.5 * cos(a * TAU)), v], w: (a, v) => v * v * 0.6 });
      b.tube(Array.from({ length: 21 }, (_, k) => { let p = F(k / 20, 0.01, 0); return [p[0], p[1] + 0.03, p[2]]; }), [[0.1, 0.06], [0.12, 0.08], [0.1, 0.06]], { ...tnStyle("cloth", T.collar), n: 40, m: 9, up: [0, 1, 0], uv: () => [0.05, 0.05] });
      addMesh(b, this.M.cloth, this.chest);
      // 帯のなわ、帳面、とっくり
      let h = new Builder(tnStyle("straw", T.straw)),
        band = (a) => [sin(a) * 1.1, -0.18 - 0.16 * max(0, cos(a)), cos(a) * 1.04 + 0.06];
      ropeRing(h, (a, u, v) => { let p = band(a); return [p[0] * (1 + u), p[1] + v, p[2] * (1 + u)]; }, 0.085, 15, tnStyle("straw", T.straw, { lw: 0.8 }));
      // 帳面(右の腰)
      let A = -0.86;
      h.at(sin(A) * 1.26, -0.36, cos(A) * 1.22, 0.12, A, 0.1);
      h.surf(20, 8, (u, v) => { let q = u * TAU, c = cos(q), s = sin(q), k = 1 / max(abs(c), abs(s)); return [c * k * 0.2, 0.34 - v * 0.68, s * k * 0.075]; }, { ...tnStyle("white", T.cho), wrap: !0, uv: (u, v) => { let q = u * TAU, c = cos(q); return [0.5 + (0.49 * c) / max(abs(c), abs(sin(q))), v]; } });
      for (let y of [0.34, -0.34]) h.at(sin(A) * 1.26, -0.36, cos(A) * 1.22, 0.12, A, 0.1).surf(1, 1, (u, v) => [(u - 0.5) * 0.4, y, (y > 0 ? 0.5 - v : v - 0.5) * 0.15], { ...tnStyle("white", T.cho), uv: () => [0.05, 0.05], lw: 0 });
      h.off();
      h.tube([[sin(A) * 1.18, -0.06, cos(A) * 1.14], [sin(A) * 1.28, -0.02, cos(A) * 1.26]], 0.03, { ...tnStyle("red", T.red), n: 3, m: 6 });
      // とっくり(左の腰)
      let B = 0.98;
      h.at(sin(B) * 1.3, -0.4, cos(B) * 1.26, 0.06, B, -0.14);
      lathe(h, 0, 0, 0, [[0, -0.42], [0.2, -0.42], [0.27, -0.32], [0.29, -0.12], [0.2, 0.1], [0.1, 0.22], [0.075, 0.34], [0.12, 0.42], [0.1, 0.44]], { ...tnStyle("white", T.tokkuri), m: 24, uv: (u, v) => [(u * 2 + 0.5) % 1, clamp(1 - (v * 0.9 + 0.05))] });
      h.tube(Array.from({ length: 13 }, (_, k) => [sin((k / 12) * TAU) * 0.1, 0.25, cos((k / 12) * TAU) * 0.1]), 0.03, { ...tnStyle("red", T.red), n: 18, m: 7 });
      h.off();
      h.tube([[sin(B) * 1.16, -0.1, cos(B) * 1.12], [sin(B) * 1.32, -0.02, cos(B) * 1.26], [sin(B) * 1.32, -0.16, cos(B) * 1.28]], 0.026, { ...tnStyle("red", T.red), n: 8, m: 6 });
      addMesh(h, this.M.body, this.chest);
      // 背の菅笠
      let k = new Builder(tnStyle("straw", T.kasa));
      k.at(0, 0.98, -1.02, -1.18, 0, 0);
      lathe(k, 0, 0, 0, [[1.02, -0.02], [0.72, 0.16], [0.36, 0.38], [0.1, 0.5], [0, 0.52]], { ...tnStyle("straw", T.kasa), m: 40, kx: 6 });
      lathe(k, 0, 0, 0, [[0, 0.46], [0.36, 0.32], [0.72, 0.1], [1.0, -0.06]], { ...tnStyle("straw", T.straw), m: 40, lw: 0 });
      k.tube(Array.from({ length: 33 }, (_, j) => [sin((j / 32) * TAU) * 1.02, -0.03, cos((j / 32) * TAU) * 1.02]), 0.036, { ...tnStyle("straw", T.straw), n: 48, m: 7, lw: 0.8 });
      k.off();
      for (let s of [-1, 1]) k.tube([[s * 0.5, 1.2, -0.72], [s * 0.66, 1.42, -0.2], [s * 0.5, 1.28, 0.74], [0, 1.0, 1.16]], 0.034, { ...tnStyle("red", T.red), n: 16, m: 7 });
      for (let s of [-1, 1]) k.tube([[0, 1.0, 1.16], [s * 0.17, 1.1, 1.18], [s * 0.24, 0.94, 1.2], [0, 0.98, 1.17]], 0.045, { ...tnStyle("red", T.red), n: 10, m: 7 }), k.tube([[0, 0.98, 1.17], [s * 0.1, 0.78, 1.24], [s * 0.08, 0.58, 1.26]], [[0.034, 0.034], [0.03, 0.03], [0.045, 0.045]], { ...tnStyle("red", T.red), n: 8, m: 7, w: (a, v) => v * 0.4 });
      addMesh(k, this.M.cloth, this.chest);
    }
    buildHead(T, r) {
      let H = (this.head = node(this.neck)),
        J = (this.jaw = node(H, 0, 0.24, 0.12)),
        yc = 0.56,
        F = (a, v, p) => [p[2] > -0.1 ? clamp(0.5 + p[0] * 0.58) : p[0] > 0 ? 0.97 : 0.03, clamp(0.5 - (p[1] - yc) * 0.66)],
        fc = { ...tnStyle("fur", T.face), uv: F },
        b = new Builder(fc);
      b.ball(0, yc, 0, 0.8, 0.66, 0.68, { ...fc, n: 26, m: 38, f: (x, y, z) => 1 + 0.07 * max(0, -y) * abs(x) - 0.05 * max(0, y) * abs(x) });
      // 口もと
      b.ball(0, 0.34, 0.6, 0.29, 0.2, 0.24, { ...tnStyle("belly", T.muzzle), n: 13, m: 22, lw: 0.7, uv: (u, v) => [0.5, 0.75 - 0.5 * v] });
      for (let s of [-1, 1]) b.ball(s * 0.13, 0.3, 0.68, 0.17, 0.135, 0.17, { ...tnStyle("belly", T.muzzle), n: 10, m: 16, lw: 0.6, uv: (u, v) => [0.5, 0.75 - 0.5 * v] });
      b.ball(0, 0.445, 0.83, 0.115, 0.085, 0.085, { ...tnStyle("dark", T.nose), n: 10, m: 16, uv: (u, v, p) => [0.5 + p[0] * 4, clamp(0.5 - (p[1] - 0.445) * 5.5)] });
      // 上の牙
      for (let s of [-1, 1]) tooth(b, [s * 0.17, 0.2, 0.74], [s * 0.18, 0.06, 0.76], 0.036, tnStyle("white", T.tooth, { lw: 0.6 }));
      b.ball(0, 0.22, 0.42, 0.24, 0.08, 0.28, { ...tnStyle("dark", T.mouth), n: 8, m: 16, uv: () => [0.5, 0.25], lw: 0 });
      // ひげ
      for (let s of [-1, 1]) for (let k = 0; k < 3; k++) b.tube([[s * 0.22, 0.32 - k * 0.045, 0.72], [s * 0.52, 0.36 - k * 0.1, 0.76], [s * 0.86, 0.36 - k * 0.17, 0.6]], [[0.012, 0.012], [0.01, 0.01], [0, 0]], { ...tnStyle("dark", T.dfur), n: 7, m: 5, lw: 0.4 });
      // ほおの毛
      let hs = (tex, k, e) => tnStyle(k, tex, { n: 9, m: 8, ...e });
      for (let s of [-1, 1]) {
        for (let k = 0; k < 6; k++) {
          let a = -0.62 + k * 0.27,
            z = 0.2 - k * 0.055,
            L = 0.3 + 0.09 * sin(k * 1.7) + (k === 1 || k === 2 ? 0.12 : 0);
          b.clump([[s * 0.68 * cos(a), yc + sin(a) * 0.6, z], [s * (0.86 * cos(a) + L * 0.3), yc + sin(a) * 0.78 - 0.06, z - 0.05], [s * (0.92 * cos(a) + L), yc + sin(a) * 0.95 - 0.17, z - 0.14]], [[0.17, 0.11], [0.15, 0.1], [0, 0]], hs(k % 2 ? T.fur : T.muzzle, k % 2 ? "fur" : "belly", { out: () => [0, 0.2, 1], w: (a, v) => v * 0.25, uv: (u, v) => [0.2 + 0.6 * abs(cos(u * PI)), 0.15 + 0.7 * v] }));
        }
        // 耳
        b.at(s * 0.56, 1.12, -0.04, -0.12, s * 0.35, -s * 0.42);
        b.ball(0, 0, 0, 0.25, 0.27, 0.12, { ...tnStyle("dfur", T.dfur), n: 12, m: 20 });
        b.ball(0, -0.02, 0.07, 0.165, 0.18, 0.07, { ...tnStyle("belly", T.ear), n: 10, m: 16, lw: 0.6 });
        for (let j = -1; j <= 1; j++) b.clump([[j * 0.07, -0.14, 0.1], [j * 0.1, -0.02, 0.17], [j * 0.09, 0.1, 0.14]], [[0.05, 0.03], [0.05, 0.03], [0, 0]], hs(T.muzzle, "belly", { n: 5, m: 6, out: () => [0, 0, 1], lw: 0.5 }));
        b.off();
      }
      // 後ろ頭の毛: うなじへ流れる、三だん
      for (let row = 0; row < 4; row++)
        for (let k = 0; k < 9 - row; k++) {
          let a = PI + ((k + 0.5 + (row % 2) * 0.0) / (9 - row) - 0.5) * 3.5,
            el = [0.95, 0.5, 0.05, -0.4][row],
            c = cos(el),
            P = (o, d) => [sin(a) * c * 0.8 * o, yc + sin(el) * 0.66 * o - d, cos(a) * c * 0.68 * o];
          b.clump([P(0.94, 0), P(1.1, 0.14), P(1.13, 0.4)], [[0.2, 0.1], [0.19, 0.1], [0, 0]], hs((row + k) % 4 === 3 ? T.dfur : T.fur, (row + k) % 4 === 3 ? "dfur" : "fur", { n: 6, out: (p) => [p[0], 0.1, p[2]], w: (a, v) => v * 0.2 }));
        }
      // 頭の毛
      for (let k = 0; k < 7; k++) {
        let a = (k / 6 - 0.5) * 1.5;
        b.clump([[sin(a) * 0.3, 1.14, 0.18], [sin(a) * 0.46, 1.34 - abs(a) * 0.1, 0.12], [sin(a) * 0.72 + 0.04, 1.46 - abs(a) * 0.2, -0.06]], [[0.1, 0.07], [0.1, 0.07], [0, 0]], hs(T.fur, "fur", { n: 7, out: (p) => [0, 0.4, 1], w: (a, v) => v * 0.3 }));
      }
      addMesh(b, this.M.head, H);
      // 目
      this.eyes = [-1, 1].map((s) => {
        let n = node(H, s * 0.3, 0.6, 0.5),
          e = new Builder(tnStyle("white", T.eye, { b: 1.5 }));
        n.rotation.set(-0.06, s * 0.34, s * 0.16);
        e.ball(0, 0, 0, 0.165, 0.15, 0.13, { n: 14, m: 22, ln: "#1c0a0c", uv: (u, v, p) => [0.5 - s * 0.05 + p[0] * 2.7, 0.52 - p[1] * 2.9] });
        addMesh(e, this.M.head, n);
        let l = node(n),
          c = new Builder(tnStyle("dfur", T.lid));
        c.ball(0, 0, 0, 0.178, 0.163, 0.145, { n: 14, m: 20, skip: (u, v) => v < 0.52, uv: (u, v) => [0.5, 0.2 + v * 0.5] });
        addMesh(c, this.M.head, l);
        return { n, l, s };
      });
      // 下あご
      let j = new Builder(tnStyle("belly", T.muzzle));
      j.ball(0, -0.06, 0.36, 0.24, 0.13, 0.3, { n: 12, m: 22, uv: (u, v) => [0.5, 0.65 - 0.4 * v] });
      j.ball(0, -0.01, 0.38, 0.19, 0.09, 0.25, { ...tnStyle("dark", T.mouth), n: 8, m: 16, uv: () => [0.5, 0.35], lw: 0 });
      j.at(0, 0.03, 0.44, 0.12, 0, 0).ball(0, 0, 0, 0.105, 0.04, 0.17, { ...tnStyle("red", T.tongue), n: 8, m: 14, lw: 0.5 }).off();
      for (let s of [-1, 1]) tooth(j, [s * 0.15, 0.03, 0.54], [s * 0.155, 0.16, 0.57], 0.03, tnStyle("white", T.tooth, { lw: 0.6 }));
      for (let k = -1; k <= 1; k++) j.clump([[k * 0.1, -0.14, 0.42], [k * 0.13, -0.26, 0.46], [k * 0.12, -0.4, 0.42]], [[0.09, 0.06], [0.08, 0.055], [0, 0]], hs(T.muzzle, "belly", { n: 6, out: () => [0, -0.2, 1], w: (a, v) => v * 0.4 }));
      addMesh(j, this.M.head, J);
      // 頭の葉
      this.leaf = node(H, 0, 1.24, 0.26);
      this.leaf.rotation.set(-0.42, 0, 0.12);
      this.leaf.scale.setScalar(0.95);
      this.leafG = addMesh(tnLeaf(T.leaf, "leaf"), this.M.head, this.leaf);
      this.leafB = tnLeaf(T.leafB, "leafB").build();
    }
    buildLimbs(T, r) {
      this.legs = [-1, 1].map((s) => {
        let u = node(this.sc),
          l = node(this.sc),
          f = node(this.sc),
          b = new Builder(tnStyle("fur", T.fur));
        b.tube([[0, 0.2, 0], [0, -0.1, 0.01], [0, -0.32, 0.02], [0, -0.48, 0]], [[0.42, 0.44], [0.46, 0.48], [0.36, 0.38], [0.27, 0.28]], { n: 12, m: 22 });
        addMesh(b, this.M.body, u);
        let c = new Builder(tnStyle("dfur", T.dfur));
        c.tube([[0, 0.12, 0], [0, -0.06, 0], [0, -0.26, 0], [0, -0.44, 0]], [[0.2, 0.2], [0.3, 0.31], [0.26, 0.27], [0.22, 0.23]], { n: 11, m: 20 });
        for (let k = 0; k < 8; k++) {
          let a = (k / 8) * TAU;
          c.clump([[sin(a) * 0.22, 0.04, cos(a) * 0.22], [sin(a) * 0.36, -0.1, cos(a) * 0.36], [sin(a) * 0.34, -0.26, cos(a) * 0.34]], [[0.12, 0.06], [0.11, 0.06], [0, 0]], tnStyle(k % 2 ? "fur" : "dfur", k % 2 ? T.fur : T.dfur, { n: 6, m: 7, out: () => [sin(a), 0, cos(a)], w: (a, v) => v * 0.2 }));
        }
        addMesh(c, this.M.body, l);
        let g = new Builder(tnStyle("dfur", T.dfur));
        g.ball(0, 0.15, 0.12, 0.29, 0.17, 0.4, { n: 13, m: 22, f: (x, y, z) => (y < -0.4 ? 0.86 : 1) });
        g.ball(0, 0.24, -0.04, 0.23, 0.2, 0.23, { n: 9, m: 16 });
        for (let k = 0; k < 4; k++) {
          let x = (k - 1.5) * 0.135;
          g.ball(x, 0.1, 0.47 - abs(k - 1.5) * 0.045, 0.085, 0.09, 0.115, { n: 8, m: 12, lw: 0.8 });
          tooth(g, [x, 0.1, 0.55 - abs(k - 1.5) * 0.045], [x * 1.06, 0.03, 0.7 - abs(k - 1.5) * 0.05], 0.042, tnStyle("dark", T.claw, { lw: 0.6 }));
        }
        g.ball(0, 0.035, 0.12, 0.17, 0.05, 0.2, { ...tnStyle("red", T.pad), n: 7, m: 14, lw: 0.4 });
        addMesh(g, this.M.body, f);
        return { s, u, l, f };
      });
      this.arms = [-1, 1].map((s) => {
        let u = node(this.sc),
          l = node(this.sc),
          h = node(this.sc),
          b = new Builder(tnStyle("fur", T.fur));
        b.tube([[0, 0.16, 0], [0, -0.12, 0], [0, -0.42, 0], [0, -0.74, 0]], [[0.24, 0.24], [0.33, 0.33], [0.29, 0.3], [0.22, 0.22]], { n: 13, m: 20 });
        // 法被の袖
        for (let q of [0, 1]) lathe(b, 0, 0, 0, [[0.2, 0.28], [0.36, 0.2], [0.43, 0.0], [0.45, -0.22], [0.48, -0.42]].map(([x, y]) => [x - q * 0.035, y]), { ...tnStyle("cloth", q ? T.lining : T.happi), flip: !q, m: 22, lw: q ? 0 : 1, uv: (u, v) => [0.05 + 0.24 * abs(u * 2 - 1), 0.42 + 0.56 * v] });
        addMesh(b, this.M.body, u);
        let c = new Builder(tnStyle("dfur", T.dfur));
        c.tube([[0, 0.1, 0], [0, -0.16, 0], [0, -0.44, 0], [0, -0.7, 0]], [[0.21, 0.21], [0.26, 0.26], [0.24, 0.24], [0.18, 0.18]], { n: 12, m: 18 });
        for (let k = 0; k < 7; k++) {
          let a = (k / 7) * TAU;
          c.clump([[sin(a) * 0.2, 0.06, cos(a) * 0.2], [sin(a) * 0.31, -0.08, cos(a) * 0.31], [sin(a) * 0.29, -0.24, cos(a) * 0.29]], [[0.11, 0.055], [0.1, 0.055], [0, 0]], tnStyle(k % 2 ? "fur" : "dfur", k % 2 ? T.fur : T.dfur, { n: 6, m: 7, out: () => [sin(a), 0, cos(a)], w: (a, v) => v * 0.2 }));
        }
        addMesh(c, this.M.body, l);
        // 手。右はにぎる、左はひらく。柄は y 軸
        let g = new Builder(tnStyle("dfur", T.dfur));
        g.ball(0, 0, -0.06, 0.19, 0.22, 0.17, { n: 10, m: 16 });
        for (let k = 0; k < 4; k++) {
          let y = (k - 1.5) * 0.115,
            P = s < 0
              ? Array.from({ length: 7 }, (_, j) => { let q = 2.2 - (j / 6) * 3.7; return [s * sin(q) * 0.17, y, cos(q) * 0.17 + 0.01]; })
              : [[s * 0.02, y, 0.02], [s * 0.03, y * 1.25, 0.16], [s * 0.0, y * 1.4, 0.28]];
          g.tube(P, [[0.075, 0.07], [0.078, 0.07], [0.06, 0.058]], { n: 9, m: 9, lw: 0.8 });
          let q = P[P.length - 1];
          tooth(g, q, s < 0 ? [q[0] * 0.9 + s * 0.04, y, q[2] - 0.12] : [q[0] - s * 0.04, q[1], q[2] + 0.13], 0.038, tnStyle("dark", T.claw, { lw: 0.5 }));
        }
        g.tube([[-s * 0.12, 0.13, -0.07], [-s * 0.17, 0.22, 0.05], [-s * 0.08, 0.26, 0.15]], [[0.085, 0.08], [0.078, 0.07], [0.05, 0.05]], { n: 8, m: 9, lw: 0.8 });
        s > 0 && g.ball(-0.1, 0, 0.02, 0.09, 0.13, 0.11, { ...tnStyle("red", T.pad), n: 8, m: 12, lw: 0.5 });
        addMesh(g, this.M.body, h);
        return { s, u, l, h };
      });
    }
    buildTail(T, r) {
      this.tail = node(this.hip, 0, -0.3, -0.92);
      let b = new Builder(tnStyle("fur", T.tail)),
        P = [[0, 0.1, 0.25], [0, -0.02, -0.3], [0, 0.12, -0.82], [0, 0.62, -1.16], [0, 1.22, -1.1], [0, 1.72, -0.72]],
        C = spline(P, 40),
        R = [[0.2, 0.2], [0.36, 0.34], [0.55, 0.5], [0.6, 0.56], [0.46, 0.44], [0, 0]];
      b.tube(P, R, { n: 30, m: 24, uv: (u, v) => [abs(u * 2 - 1), v], w: (u, v) => v * 0.7 });
      for (let k = 0; k < 46; k++) {
        let v = 0.12 + (k / 46) * 0.84,
          a = k * 2.4,
          p = C[Math.round(v * 40)],
          q = C[min(40, Math.round(v * 40) + 3)],
          t = [q[0] - p[0], q[1] - p[1], q[2] - p[2]],
          l = hypot(...t) || 1,
          rr = curve2(R, v)[0],
          n = [cos(a), sin(a) * (t[2] / l), -sin(a) * (t[1] / l)];
        t = t.map((x) => x / l);
        let at = (o, f) => [0, 1, 2].map((i) => p[i] + n[i] * rr * o + t[i] * f),
          band = (v > 0.3 && v < 0.4) || (v > 0.53 && v < 0.63) || v > 0.76;
        b.clump([at(0.82, 0), at(1.12, 0.2), at(1.18, 0.46)], [[0.13, 0.07], [0.13, 0.07], [0, 0]], tnStyle(band ? "dfur" : "fur", band ? T.dfur : T.fur, { n: 6, m: 7, out: () => n, w: v * 0.7 + 0.1 }));
      }
      addMesh(b, this.M.tail, this.tail);
    }
    buildKiseru(T, r) {
      let k = new Builder(tnStyle("red", T.rao)),
        G = tnStyle("gold", T.gold, { g: -1 });
      k.tube([[0, -0.72, 0], [0, 0.4, 0], [0, 1.25, 0]], [[0.075, 0.075], [0.085, 0.085], [0.095, 0.095]], { n: 14, m: 16, uv: (u, v) => [0.5 + 0.5 * cos(u * TAU), v] });
      // 吸い口
      k.tube([[0, -0.66, 0], [0, -0.86, 0], [0, -1.05, 0], [0, -1.16, 0]], [[0.105, 0.105], [0.085, 0.085], [0.05, 0.05], [0.06, 0.06]], { ...G, n: 9, m: 14 });
      // 雁首と火皿。+z へ口があく
      k.tube([[0, 1.18, 0], [0, 1.5, 0], [0, 1.78, 0.02], [0, 1.92, 0.14], [0, 1.93, 0.3]], [[0.12, 0.12], [0.11, 0.11], [0.1, 0.1], [0.1, 0.1], [0.12, 0.12]], { ...G, n: 18, m: 16 });
      k.at(0, 1.94, 0.3, PI / 2, 0, 0);
      lathe(k, 0, 0, 0, [[0.1, -0.02], [0.24, 0.05], [0.3, 0.2], [0.31, 0.3], [0.26, 0.31], [0.23, 0.2], [0, 0.17]], { ...G, m: 22 });
      k.ball(0, 0.2, 0, 0.21, 0.1, 0.21, { ...tnStyle("red", T.ember, { b: 1.4 }), n: 8, m: 14, lw: 0, uv: (u, v) => [0.5, 0.3 + 0.6 * v] });
      k.off();
      for (let y of [-0.66, 1.2]) k.tube(Array.from({ length: 17 }, (_, j) => [sin((j / 16) * TAU) * 0.115, y, cos((j / 16) * TAU) * 0.115]), 0.026, { ...G, n: 24, m: 7, lw: 0.7 });
      addMesh(k, this.M.tool, (this.kiseru = node(this.sc)));
    }
    /** 茶釜。まんなかを軸に転がる */
    buildKama(T, r) {
      this.kama = node(this.root);
      this.kr = node(this.kama, 0, 1.08, 0);
      let b = new Builder(tnStyle("iron", T.kama));
      lathe(b, 0, 0, 0, [[0, -1.02], [0.6, -1.0], [0.98, -0.82], [1.18, -0.5], [1.26, -0.16], [1.26, 0.0], [1.22, 0.24], [1.08, 0.5], [0.84, 0.68], [0.68, 0.72]], { m: 44, kx: 2 });
      let I = tnStyle("iron", T.iron);
      lathe(b, 0, 0, 0, [[1.24, -0.12], [1.44, -0.08], [1.48, -0.03], [1.44, 0.02], [1.24, 0.03]], { ...I, m: 44 });
      lathe(b, 0, 0, 0, [[0.7, 0.68], [0.66, 0.8], [0.72, 0.88], [0.62, 0.9]], { ...I, m: 34 });
      lathe(b, 0, 0, 0, [[0.66, 0.88], [0.5, 0.97], [0.2, 1.03], [0, 1.04]], { ...tnStyle("gold", T.gold, { g: -1 }), m: 34 });
      b.ball(0, 1.12, 0, 0.13, 0.12, 0.13, { ...tnStyle("gold", T.gold, { g: -1 }), n: 9, m: 14 });
      for (let s of [-1, 1]) {
        b.ball(s * 1.18, 0.34, 0, 0.13, 0.12, 0.13, { ...I, n: 8, m: 12 });
        b.tube(Array.from({ length: 21 }, (_, j) => [s * (1.3 + 0.04 * sin((j / 20) * TAU)), 0.22 + cos((j / 20) * TAU) * 0.2, sin((j / 20) * TAU) * 0.2]), 0.045, { ...tnStyle("gold", T.gold, { g: -1 }), n: 28, m: 8, lw: 0.8 });
      }
      addMesh(b, this.M.tool, this.kr);
      this.kama.visible = !1;
    }
    /** 石地蔵。耳としっぽが、かくしきれていない */
    buildJizo(T, r) {
      this.jizo = node(this.root);
      let S = tnStyle("stone", T.stone),
        b = new Builder(S),
        uvS = (u, v) => [abs(((u * 2) % 1) * 2 - 1), v];
      lathe(b, 0, 0, 0, [[0, 0], [1.3, 0], [1.34, 0.12], [1.28, 0.3], [1.02, 0.36], [0, 0.38]], { ...S, m: 34, uv: uvS });
      for (let k = 0; k < 12; k++) {
        let a = (k / 12) * TAU;
        b.at(sin(a) * 1.08, 0.44, cos(a) * 1.08, 0.5, a, 0).ball(0, 0, 0, 0.27, 0.2, 0.11, { ...S, n: 8, m: 12, lw: 0.8 }).off();
      }
      lathe(b, 0, 0, 0, [[0.98, 0.36], [1.02, 0.7], [0.96, 1.2], [0.86, 1.62], [0.62, 1.9], [0.4, 2.02], [0, 2.06]], { ...S, m: 34, uv: uvS });
      // 衣のひだ
      for (let k = 0; k < 7; k++) {
        let a = (k / 6 - 0.5) * 2.4;
        b.tube([[sin(a) * 0.84, 1.55, cos(a) * 0.84], [sin(a) * 1.0, 1.0, cos(a) * 1.0], [sin(a) * 1.05, 0.5, cos(a) * 1.05]], [[0.02, 0.03], [0.05, 0.05], [0.04, 0.05]], { ...S, n: 8, m: 7, lw: 0.7 });
      }
      b.ball(0, 2.5, 0.04, 0.68, 0.62, 0.62, { ...S, n: 20, m: 30 });
      // 合わせた手
      for (let s of [-1, 1]) {
        b.tube([[s * 0.8, 1.6, 0.2], [s * 0.74, 1.24, 0.7], [s * 0.12, 1.42, 1.02]], [[0.2, 0.2], [0.24, 0.24], [0.14, 0.14]], { ...S, n: 12, m: 14 });
        b.at(s * 0.055, 1.6, 1.06, -0.2, 0, 0).ball(0, 0, 0, 0.065, 0.2, 0.12, { ...S, n: 8, m: 12, lw: 0.8 }).off();
        // 丸い耳
        b.at(s * 0.5, 3.0, 0, 0, s * 0.3, -s * 0.4).ball(0, 0, 0, 0.22, 0.24, 0.11, { ...S, n: 10, m: 16 }).ball(0, -0.01, 0.07, 0.13, 0.14, 0.05, { ...tnStyle("stone", T.stoneD), n: 7, m: 12, lw: 0.4 }).off();
        // 笑った目
        b.tube([[s * 0.13, 2.52, 0.66], [s * 0.27, 2.62, 0.62], [s * 0.41, 2.5, 0.54]], [[0.02, 0.03], [0.034, 0.034], [0.02, 0.03]], { ...tnStyle("stone", T.stoneD), n: 9, m: 7, lw: 0 });
        for (let k = 0; k < 2; k++) b.tube([[s * 0.36, 2.34 - k * 0.07, 0.56], [s * 0.66, 2.34 - k * 0.12, 0.42]], [[0.014, 0.014], [0.006, 0.006]], { ...tnStyle("stone", T.stoneD), n: 3, m: 5, lw: 0 });
      }
      b.ball(0, 2.4, 0.67, 0.085, 0.06, 0.06, { ...tnStyle("stone", T.stoneD), n: 7, m: 11, lw: 0.6 });
      b.tube([[-0.18, 2.28, 0.6], [-0.08, 2.22, 0.63], [0, 2.27, 0.645], [0.08, 2.22, 0.63], [0.18, 2.28, 0.6]], 0.018, { ...tnStyle("stone", T.stoneD), n: 14, m: 6, lw: 0 });
      // 石のしっぽ
      b.tube([[0, 0.5, -0.8], [0, 0.62, -1.3], [0, 1.1, -1.55], [0, 1.65, -1.4], [0, 2.0, -1.1]], [[0.2, 0.2], [0.36, 0.34], [0.42, 0.4], [0.32, 0.3], [0, 0]], { ...S, n: 20, m: 18, uv: uvS });
      // こけ
      for (let [x, y, z, s] of [[0.5, 1.92, -0.3, 0.24], [-0.7, 0.5, 0.8, 0.26], [0.95, 0.36, 0.5, 0.2], [-0.3, 3.06, -0.2, 0.2], [-0.95, 1.1, -0.2, 0.2]]) b.ball(x, y, z, s, s * 0.45, s, { ...tnStyle("leaf", T.moss), n: 7, m: 12, lw: 0.6 });
      // 赤い前かけ
      b.surf(20, 8, (u, v) => { let a = (u - 0.5) * lerp(2.5, 1.7, v), R = lerp(0.56, 1.0, smooth(v * 1.1)); return [sin(a) * R, 2.06 - v * 0.82 - 0.05 * sin(u * 24) * v, cos(a) * R + 0.09]; }, { ...tnStyle("red", T.bib), flip: !0, uv: (u, v) => [u, v] });
      b.tube(Array.from({ length: 25 }, (_, j) => [sin((j / 24) * TAU) * 0.56, 2.05, cos((j / 24) * TAU) * 0.54 + 0.05]), 0.05, { ...tnStyle("red", T.red), n: 34, m: 8 });
      addMesh(b, this.M.tool, this.jizo);
      let l = node(this.jizo, 0, 3.06, 0.26);
      l.rotation.set(-0.42, 0, 0.12);
      addMesh(tnLeaf(T.leaf, "leaf"), this.M.head, l);
      this.jizo.visible = !1;
    }
    /** にせもの: いまの姿を、そのまま別の所へ写す。頭の葉だけが枯れ葉 */
    fakes(f, b) {
      let L = f && cur && cur.id === "tanuki" && b.d ? b.d.fakes : [];
      if (!L.length && !this.fake) return;
      if (!this.fake) {
        let src = [];
        this.sc.traverse((m) => {
          if (!m.isMesh) return;
          for (let o = m; o; o = o.parent) if (o === this.leaf) return;
          src.push(m);
        });
        this.fake = Array.from({ length: 4 }, () => {
          let g = node(this.sceneR),
            put = (geo, mat, sh) => {
              let c = new Mesh(geo, mat);
              c.matrixAutoUpdate = !1;
              c.frustumCulled = !1;
              c.castShadow = sh;
              c.receiveShadow = !0;
              g.add(c);
              return c;
            },
            H = this.M.head;
          return { g, ms: src.map((m) => { let c = put(m.geometry, m.material, m.castShadow); c.customDepthMaterial = m.customDepthMaterial; return [m, c]; }), lf: [put(this.leafB, H.t, !0), put(this.leafB, H.l, !1)] };
        });
      }
      this.fake.forEach((F, i) => {
        let q = L[i];
        F.g.visible = !!(q && q.on);
        if (!F.g.visible) return;
        // 根もとの行列をはずして、別の場所へ
        let j = q.j0 && b.t > q.j0 + 32 ? sin(PI * clamp((b.t - q.j0 - 32) / 12)) * 1.1 : abs(sin(this.t * 4.2 + q.k * 1.7)) * 0.16;
        tnB.makeRotationY(q.dir).setPosition(q.x, j, q.z);
        tnB.multiply(tnM.copy(this.root.matrixWorld).invert());
        for (let [m, c] of F.ms) {
          c.matrix.multiplyMatrices(tnB, m.matrixWorld);
          c.matrixWorldNeedsUpdate = !0;
          let v = !0;
          for (let o = m; o && o !== this.root && v; o = o.parent) v = o.visible;
          c.visible = v;
        }
        for (let c of F.lf) (c.matrix.multiplyMatrices(tnB, this.leaf.matrixWorld), (c.matrixWorldNeedsUpdate = !0));
      });
    }
    hit(n) {
      this.bump = n;
    }
    update(f, b, dt, st = b.st, r = b.t) {
      this.t += dt;
      let o = this.T,
        a = this.P,
        mv = b.mv,
        id = st === "move" && mv ? mv.id : "",
        d = mv ? mv.d || {} : {},
        D = b.d || {},
        fr = dt * 60,
        k = 0.45,
        t = r,
        K = TN_POSES,
        S = this.S,
        T = this.t,
        form = mode === "title" || st === "intro" || st === "dead" ? "" : D.form || "",
        dizzy = form ? 0 : D.dizzy || 0,
        shake = 0;
      setPose(o, TN_REST);
      let vx = (b.x - this.last.x) / max(dt, 0.004),
        vz = (b.z - this.last.z) / max(dt, 0.004);
      this.last.set(b.x, 0, b.z);
      hypot(vx, vz) > 80 && (vx = vz = 0);
      let sn = sin(b.dir),
        cs = cos(b.dir),
        fwd = vx * sn + vz * cs,
        side = vx * cs - vz * sn;
      this.sp = damp(this.sp || 0, hypot(fwd, side), 12, dt);
      let dizz = () => {
        let q = T * 3.2;
        setPose(o, { lean: sin(q) * 0.16, chest: [0.18 + cos(q) * 0.1, 0, sin(q) * 0.08], head: [0.1 + cos(q * 1.3) * 0.2, sin(q) * 0.2, sin(q * 1.3) * 0.34], hr: [-1.45, 1.2, 0.8], sw: [-0.3, -0.2, 0.9], hl: [1.5, 1.15, 0.7], jaw: 0.4, lid: 0.45, by: -0.12, tail: [sin(q) * 0.4, 0.3], ear: -0.6 });
        k = 0.2;
      };
      if (st === "intro") (sample(o, K.intro, t), (k = 0.55));
      else if (st === "dead") (sample(o, K.down, t), (k = 0.3));
      else if (st === "down") {
        sample(o, K.down, t);
        o.fr = [o.fr[0], o.fr[1] + (t > 34 ? 0.14 * sin(T * 7) : 0), o.fr[2]];
        o.fl = [o.fl[0], o.fl[1] + (t > 34 ? 0.14 * sin(T * 7 + 2) : 0), o.fl[2]];
        b.downT - t < 24 && setPose(o, { ...TN_REST, by: -0.25 });
      } else if (st === "break") (sample(o, K.broke, t), t > 70 && t < 112 && (shake = 1));
      else if (id === "kiseru") {
        if (d.poke && t > d.E - d.P + 10) sample(o, K.poke, t - (d.E - d.P + 6));
        else {
          let n = min(d.n - 1, t < d.W + 11 ? 0 : 1 + floor((t - d.W - 11) / d.P));
          n <= 0 ? sample(o, K.furi, t) : sample(o, n % 2 ? K.furi2 : K.furi3, t - d.W - (n - 1) * d.P);
        }
        k = 0.55;
      } else if (id === "hayashi") {
        // 腹をたたく。打つ手は、かわるがわる
        let q = t - d.A,
          hits = d.hs || (d.hs = [...d.R, ...d.R.map((x) => x + d.D)]),
          near = 99,
          past = 99,
          i = 0;
        for (let x of hits) (x >= q ? (near = min(near, x - q)) : ((past = min(past, q - x)), i++));
        let w = near < 13 ? smooth(near / 11) : past < 8 ? 0.15 + past / 11 : 0.75,
          up = (s) => (i % 2 === (s > 0 ? 0 : 1) ? w : 0.75),
          A = up(-1),
          B = up(1);
        if (t > 12 && q < hits[hits.length - 1] + 18)
          setPose(o, {
            chest: [-0.26 + 0.05 * w, (i % 2 ? 0.14 : -0.14) * (1 - w), 0],
            head: [-0.16, 0, (i % 2 ? -0.12 : 0.12)],
            hr: [-0.5 - A * 1.5, 1.25 + A * 1.0, 1.38 - A * 0.95],
            hl: [0.5 + B * 1.5, 1.25 + B * 1.0, 1.38 - B * 0.95],
            sw: [-0.2, 1, 0],
            gr: 0,
            fr: [-0.72, i % 2 && past < 9 ? 0.16 : 0, 0.1],
            fl: [0.72, !(i % 2) && past < 9 ? 0.16 : 0, 0.15],
            by: -0.08 + 0.08 * w,
            jaw: past < 9 ? 0.55 : 0.2,
            lid: 0.55,
            tail: [i % 2 ? 0.4 : -0.4, 0],
          });
        past < 2.5 && (this.bump = 1.3);
        k = 0.6;
      } else if (id === "okama" && !form) t < 20 ? sample(o, K.tuck, t) : 0;
      else if (id === "jizo") {
        if (dizzy) dizz();
        else if (t < d.T) sample(o, K.crouch, t);
        else if (t < d.E) sample(o, K.air, t - d.T);
      } else if (id === "koban") {
        sample(o, K.toss, t);
        t > 90 && b.phase > 2 && sample(o, K.poke, t - 90);
        t > 36 && t < 84 && (o.chest = [o.chest[0] + 0.05 * sin(T * 22), o.chest[1], 0]);
        k = 0.5;
      } else if (id === "kemuri") {
        let q = t - d.W + 8,
          n = floor(q / d.P),
          c = ((q % d.P) + d.P) % d.P;
        sample(o, K.smoke, min(t, 34));
        if (q > 0 && n < d.n && c < 15) setPose(o, { hr: [-1.3, 1.85, 1.1], sw: [-0.2, 0.6, 0.72], gr: 0, chest: [c < 8 ? -0.3 : 0.2, 0, 0], head: [c < 8 ? -0.2 : 0.1, 0, 0], jaw: c < 7 ? 0 : 0.4, lid: 0.3 });
        t > d.W + d.n * d.P && setPose(o, TN_REST);
        k = 0.4;
      } else if (id === "shippo") (sample(o, K.shippo, t), (k = 0.5));
      else if (id === "kurabe") {
        // 阿波おどりのように、手をあげて待つ
        if (t > d.G - 4) {
          let u = t - d.G;
          setPose(o, u % 17 < 8 ? { ...TN_ROAR, by: 0.05 } : { ...TN_ROAR, jaw: 0.5, chest: [-0.15, 0, 0] });
        } else {
          let q = T * 6.4,
            s = sin(q),
            c = cos(q);
          setPose(o, { chest: [-0.05, 0.22 * s, 0.1 * s], hip: [0, -0.15 * s, 0], head: [-0.05, -0.1 * s, -0.2 * s], hr: [-1.3 - 0.15 * s, 2.35 + 0.35 * s, 0.75], hl: [1.3 - 0.15 * s, 2.35 - 0.35 * s, 0.75], sw: [-0.5, 0.8, 0.2], fr: [-0.62, 0.3 * max(0, s), 0.15 * s], fl: [0.62, 0.3 * max(0, -s), -0.15 * s], by: 0.06 * abs(c), lean: 0.07 * s, jaw: 0.35, lid: 0.45, tail: [0.6 * s, 0] });
        }
        k = 0.4;
      } else if (id === "oobake") {
        if (t < d.W) sample(o, K.grow, t);
        else if (dizzy) dizz();
        else if (!d.fall) {
          let q = t - d.W - d.k * d.P,
            u = clamp((q - 10) / 34),
            s = d.s,
            h = q < 44 ? sin(PI * smooth(u) * 0.86) * 0.95 : 0,
            hi = [s * 0.62, h, 0.45],
            lo = [-s * 0.62, 0, -0.1];
          setPose(o, { lean: q < 44 ? -s * 0.16 * sin(u * PI) : 0, chest: [0.1 - 0.22 * h, s * 0.18, 0], head: [0.24, 0, 0], hr: [-1.75, 1.9 + 0.4 * h, 0.4], sw: [-0.45, 0.88, 0], hl: [1.75, 1.9 + 0.4 * h, 0.4], jaw: 0.4, lid: 0.05, by: q > 44 && q < 52 ? -0.24 : 0 });
          s < 0 ? ((o.fr = hi), (o.fl = lo)) : ((o.fl = hi), (o.fr = lo));
          k = 0.4;
        } else sample(o, K.fall, t - d.F);
      } else {
        // 腹をゆらして、のっしのっしと
        let m = min(1, this.sp / 2.4);
        if (dizzy) dizz();
        else if (m > 0.08) {
          this.ph += fr * (0.075 + this.sp * 0.016);
          let w = this.ph,
            z = fwd / max(this.sp, 0.1),
            x = side / max(this.sp, 0.1),
            leg = (q) => [max(0, sin(q)) * 0.26 * m, cos(q) * 0.42 * m],
            [y1, s1] = leg(w),
            [y2, s2] = leg(w + PI);
          o.fr = [-0.58 + s1 * x * 0.8, y1, s1 * z + 0.02];
          o.fl = [0.58 + s2 * x * 0.8, y2, s2 * z + 0.08];
          o.by = -0.04 + abs(sin(w)) * 0.08 * m;
          o.lean = sin(w) * 0.1 * m;
          o.chest = [0.02, sin(w) * 0.12, sin(w - 0.7) * 0.06];
          o.head = [0, 0.06 - sin(w) * 0.08, -sin(w - 1.1) * 0.1];
          o.hl = [1.42, 1.14, 0.72 + 0.3 * cos(w) * m];
          o.tail = [sin(w) * 0.35, 0];
          abs(sin(w)) < 0.12 && (this.bump = max(this.bump, 0.35 * m));
        } else {
          let q = T * 1.7;
          o.by = sin(q) * 0.025;
          o.chest = [-0.03 + sin(q) * 0.02, 0, 0];
          o.head = [0.02 * sin(q - 0.6), 0.06, 0.05 * sin(T * 0.9)];
          o.tail = [sin(T * 1.3) * 0.3, 0.05 * sin(T * 2.1)];
          // ときどき、腹をぽんと打つ
          let c = T % 5.2;
          if (c < 0.7) {
            let u = c / 0.7;
            o.hl = [lerp(1.3, 0.5, smooth(u * 2)), 1.35 + 0.3 * sin(u * PI), 1.3];
            u > 0.42 && u < 0.52 && (this.bump = 1);
            o.lid = 0.7;
            o.jaw = 0.3;
          }
        }
        k = 0.18;
      }
      mixPose(a, o, 1 - Math.pow(1 - k, fr));
      let dis = (S.uDis.value = st === "dead" ? clamp((t - 74) / 104) : 0),
        vis = b.vis ?? 1;
      S.uFade.value = vis;
      this.root.visible = vis > 0.02 && dis < 1;
      this.root.position.set(b.x, b.y || 0, b.z);
      this.root.rotation.set(0, b.dir, 0);
      // 大化け
      let bg = mode === "title" || !D.big ? 0 : D.big;
      this.big = bg > 0 ? lerp(this.big, bg * (1 + 0.12 * sin(bg * PI)), 1 - Math.pow(0.6, fr)) : 0;
      let bs = 1.02 * (1 + 1.2 * this.big);
      this.sc.scale.setScalar(bs);
      this.sc.rotation.z = a.lean;
      this.hip.position.set(-a.lean * 0.4, 1.2 + a.by, a.bz);
      this.hip.rotation.set(...a.hip);
      this.chest.rotation.set(...a.chest);
      this.bump *= Math.exp(-dt * 8);
      let bp = this.bump * 0.06 * cos(this.t * 30);
      this.chest.scale.set(1 + bp, 1 - bp * 0.6, 1 + bp * 1.5);
      this.neck.rotation.set(a.head[0] - a.chest[0] * 0.55 - a.hip[0] * 0.35, a.head[1], a.head[2] - a.lean * 0.5);
      shake && ((this.neck.rotation.y += sin(T * 41) * 0.035 * shake), (this.neck.rotation.x += sin(T * 33) * 0.03 * shake));
      this.jaw.rotation.x = a.jaw * 0.9 + (shake > 0.9 ? 0.05 * sin(T * 37) : 0);
      this.tail.rotation.set(-a.tail[1] - 0.05, a.tail[0], 0);
      this.leaf.rotation.set(-0.42 + 0.1 * sin(T * 2.3) - a.ear * 0.3, 0, 0.12 + 0.08 * sin(T * 1.7));
      let bl = (T % 3.3) < 0.11 ? 1 : 0;
      for (let e of this.eyes) e.l.rotation.x = lerp(-0.95, 1.25, clamp(max(a.lid, bl)));
      // 化けた姿
      let kam = form === "kama",
        jz = form === "jizo",
        pop = kam && (D.dizzy || (id === "okama" && t < d.W && t > 20)) ? 1 : 0;
      this.kama.visible = kam;
      this.jizo.visible = jz;
      this.hip.visible = !kam && !jz;
      this.kiseru.visible = !kam && !jz;
      for (let w of [...this.arms, ...this.legs]) w.u.visible = w.l.visible = !kam && !jz;
      this.pop = kam ? damp(this.pop, pop, 16, dt) : 0;
      for (let w of this.arms) w.h.visible = kam ? this.pop > 0.05 : !jz;
      for (let w of this.legs) w.f.visible = kam ? this.pop > 0.05 : !jz;
      let host = kam ? this.kama : this.chest;
      if (this.neck.parent !== host) {
        host.add(this.neck);
        (kam ? this.kama : this.hip).add(this.tail);
      }
      if (kam) {
        // 釜から、頭と手足としっぽが出る
        let sq = D.ft < 12 ? 1 + 0.35 * sin((D.ft / 12) * PI) * (1 - D.ft / 12) : 1,
          p = max(0.001, this.pop),
          q = id === "okama" && d.k >= 0 ? t - d.W - d.k * d.P : -1,
          going = q > 20 && q < 40 && t < d.E;
        this.kama.scale.set(sq, 2 - sq, sq);
        // 転がりだす前は、うしろへぶるぶると空回り
        let v = going ? 0.42 : q >= 0 && q <= 20 && t < d.E ? -0.16 * smooth(q / 12) : 0;
        this.roll += v * fr;
        v || (this.roll = wrapAng(this.roll) * Math.exp(-dt * 12));
        this.kr.rotation.set(this.roll, 0, D.dizzy ? sin(T * 4) * 0.16 : 0);
        this.kr.position.y = 1.08 + (q >= 0 && q <= 20 ? 0.03 * sin(T * 70) : 0) + 0.24 * abs(sin(this.roll)) * 1;
        let w = sin(T * 4) * 0.16 * (D.dizzy ? 1 : 0);
        this.neck.position.set(0, 0.86, 0.98 * p);
        this.neck.scale.setScalar(p * 0.92);
        this.neck.rotation.set(-0.05 + (D.dizzy ? 0.16 * cos(T * 4.4) : 0), D.dizzy ? 0.3 * sin(T * 3.1) : 0, D.dizzy ? 0.34 * sin(T * 4.4) : 0);
        this.jaw.rotation.x = D.dizzy ? 0.4 : 0.15;
        D.dizzy && this.eyes.forEach((e) => (e.l.rotation.x = 0.1));
        this.tail.position.set(0, 0.5, -1.15 * p);
        this.tail.scale.setScalar(p * 0.9);
        this.arms.forEach((n) => (n.h.position.set(n.s * 1.12 * p, 0.72 + n.s * w, 0.72 * p), n.h.scale.setScalar(p * 1.1), n.h.rotation.set(0.9, n.s * 0.5, 0)));
        this.legs.forEach((n) => (n.f.position.set(n.s * 0.86 * p, 0, 0.62 * p - 0.1), n.f.scale.setScalar(p), n.f.rotation.set(0, n.s * 0.35, 0)));
        this.root.updateMatrixWorld(!0);
      } else {
        this.neck.position.set(0, 1.24, 0.2);
        this.neck.scale.setScalar(1.08);
        this.tail.position.set(0, -0.3, -0.92);
        this.tail.scale.setScalar(1);
        this.kama.scale.setScalar(1);
        if (jz) {
          let q = D.ft < 14 ? 1 + 0.4 * sin((D.ft / 14) * PI) * (1 - D.ft / 14) : 1;
          b.y > 0 || (q = 1 - 0.0 * T);
          this.jizo.scale.set(q, 2 - q, q);
          this.jizo.rotation.set(0, 0, b.y > 0.1 ? 0.12 * sin(T * 26) * clamp(b.y / 3) : 0);
        }
        this.root.updateMatrixWorld(!0);
        tnM.copy(this.sc.matrixWorld).invert();
        this.arms.forEach((w, i) => {
          tnP.set(w.s * 0.94, 0.98, 0.08).applyMatrix4(this.chest.matrixWorld).applyMatrix4(tnM);
          let H = i ? a.hl : a.hr;
          tnQ.set(H[0], H[1] + a.by * 0.5, H[2] + a.bz * 0.6);
          tnPole.set(w.s * 1.0, -0.6, -0.35);
          ik2(tnP, tnQ, 0.76, 0.72, tnPole, tnE);
          aimBone(w.u, tnP, tnE, tnFwd);
          aimBone(w.l, tnE, tnQ, tnFwd);
          w.h.scale.setScalar(1);
          w.h.position.copy(tnQ);
          i ? tnA.set(w.s * 0.2, 0.3, 0).add(tnT.subVectors(tnQ, tnE).normalize().cross(tnFwd)) : tnA.set(...a.sw);
          tnA.normalize();
          tnT.subVectors(tnQ, tnE).normalize();
          tnT.addScaledVector(tnA, -tnT.dot(tnA));
          tnT.lengthSq() < 0.01 && tnT.set(0, 0, 1).addScaledVector(tnA, -tnA.z);
          tnT.normalize();
          tnN.crossVectors(tnA, tnT);
          tnB.makeBasis(tnN, tnA, tnT);
          tnQt.setFromRotationMatrix(tnB);
          w.h.quaternion.slerp(tnQt, 1 - Math.pow(0.36, fr));
          if (!i) {
            this.kiseru.quaternion.copy(w.h.quaternion);
            this.kiseru.position.copy(tnQ).addScaledVector(tnA.set(0, 1, 0).applyQuaternion(w.h.quaternion), a.gr);
          }
        });
        this.legs.forEach((w, i) => {
          let R = i ? a.fl : a.fr;
          tnP.set(w.s * 0.5, -0.42, 0.02).applyMatrix4(this.hip.matrixWorld).applyMatrix4(tnM);
          tnQ.set(R[0], R[1] + 0.3, R[2] - 0.02);
          tnPole.set(w.s * 0.7, 0, 1);
          ik2(tnP, tnQ, 0.46, 0.44, tnPole, tnE);
          aimBone(w.u, tnP, tnE, tnFwd);
          aimBone(w.l, tnE, tnQ, tnFwd);
          w.f.scale.setScalar(1);
          w.f.position.set(tnQ.x, tnQ.y - 0.3, tnQ.z + 0.02);
          w.f.rotation.set(clamp(R[1] * 0.4, -0.2, 0.7) + (a.hip[0] > 0.7 ? 1.2 : a.hip[0] < -0.8 ? -1.1 : 0), w.s * 0.34, -a.lean);
        });
      }
      let sw = this.sway[0].step(this.neck, dt, 0.06, 0.8),
        sc = this.sway[1].step(this.chest, dt, 0.06, 0.8),
        sl = this.sway[2].step(this.tail, dt, 0.09, 1);
      this.M.head.gu.uSw.value.set(sw.x, sw.y, sw.z, 0.04);
      this.M.cloth.gu.uSw.value.set(sc.x, sc.y, sc.z, 0.05);
      this.M.tail.gu.uSw.value.set(sl.x, sl.y, sl.z, 0.05);
      S.uTm.value = T;
      this.root.updateMatrixWorld(!0);
      this.hands[0].set(0, 1.94, 0.45).applyMatrix4(this.kiseru.matrixWorld);
      this.hands[1].set(0, 0, 0.2).applyMatrix4(this.arms[1].h.matrixWorld);
      this.mouth.set(0, 0.24, 0.9).applyMatrix4(this.head.matrixWorld);
      this.fakes(f, b);
      this.fx.update(f, b, dt, st, t, this);
    }
    head3(t) {
      return t.set(0, 0.56, 0).applyMatrix4(this.neck.matrixWorld);
    }
  };
