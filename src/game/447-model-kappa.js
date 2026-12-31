/* 九千坊のかたちと動き。+z が前、x の負が右 */
var KP_REST = {
    by: -0.1,
    bz: 0,
    hip: [0, 0, 0],
    chest: [0.1, 0, 0],
    head: [-0.04, 0, 0],
    hr: [-1.2, 1.35, 1.1],
    hl: [1.2, 1.35, 1.1],
    pr: 0.55, // てのひらを、前へ向ける度合い
    pl: 0.55,
    fr: [-0.74, 0, 0.0],
    fl: [0.74, 0, 0.12],
    jaw: 0.08,
    lid: 0.26,
    lean: 0,
    pitch: 0,
    tuck: 0, // 手足をひっこめる
    ear: 0,
  },
  kpKeys = (...k) => keys(KP_REST, k),
  /** 左右をうらがえす */
  kpM = (p) => {
    let q = { ...p },
      X = (v) => v && [-v[0], v[1], v[2]],
      Y = (v) => v && [v[0], -v[1], -v[2]];
    (q.hr = X(p.hl)), (q.hl = X(p.hr)), (q.fr = X(p.fl)), (q.fl = X(p.fr));
    (q.pr = p.pl), (q.pl = p.pr);
    for (let k of ["hip", "chest", "head"]) q[k] = Y(p[k]);
    p.lean !== undefined && (q.lean = -p.lean);
    for (let k in q) q[k] === undefined && delete q[k];
    return q;
  },
  KP_SIKIRI = { by: -0.62, bz: 0.1, hip: [0.35, 0, 0], chest: [0.62, 0, 0], head: [-0.75, 0, 0], hr: [-0.62, 0.22, 1.35], hl: [0.62, 0.22, 1.35], pr: 0, pl: 0, fr: [-0.95, 0, -0.15], fl: [0.95, 0, -0.1], jaw: 0, lid: 0.05 },
  KP_RUN = { by: -0.42, hip: [0.4, 0, 0], chest: [0.55, 0, 0], head: [-0.62, 0, 0], hr: [-0.85, 1.3, 1.25], hl: [0.85, 1.3, 1.25], pr: 1, pl: 1, jaw: 0.35, lid: 0 },
  KP_CROUCH = { by: -0.55, hip: [0.12, 0, 0], chest: [0.36, 0, 0], head: [-0.4, 0, 0], hr: [-1.2, 0.85, 0.75], hl: [1.2, 0.85, 0.75], pr: 0.1, pl: 0.1, fr: [-0.95, 0, 0], fl: [0.95, 0, 0.05], jaw: 0, lid: 0.15 },
  KP_ROAR = { by: -0.12, chest: [-0.24, 0, 0], head: [-0.26, 0, 0], hr: [-1.95, 2.3, 0.45], hl: [1.95, 2.3, 0.45], pr: 0.9, pl: 0.9, fr: [-1.0, 0, 0], fl: [1.0, 0, 0.05], jaw: 0.85, lid: 0, ear: 0.5 },
  /** 右足をあげる */
  KP_AGE = { lean: 0.42, by: 0.02, hip: [0, 0.1, 0.1], chest: [0.1, 0.1, 0.12], head: [0, -0.1, 0.12], fr: [-1.75, 1.55, 0.35], fl: [0.62, 0, 0.05], hr: [-1.35, 1.75, 0.8], hl: [1.1, 1.05, 0.75], pr: 0.1, pl: 0.1, jaw: 0, lid: 0.35 },
  KP_FUMI = { lean: 0, by: -0.58, hip: [0.1, 0, 0], chest: [0.3, 0, 0], head: [-0.32, 0, 0], fr: [-1.1, 0, 0.15], fl: [1.0, 0, 0.05], hr: [-1.05, 0.95, 0.8], hl: [1.05, 0.95, 0.8], pr: 0.1, pl: 0.1, jaw: 0.6, lid: 0 },
  /** 甲羅を下に、ひっくり返る */
  KP_LIE = { by: -0.2, bz: -0.4, hip: [-1.42, 0, 0], chest: [0, 0, 0], head: [0.42, 0.15, 0.1], hr: [-1.5, 1.35, -0.5], hl: [1.5, 1.25, -0.55], pr: 0.2, pl: 0.2, fr: [-0.75, 1.25, 0.75], fl: [0.75, 1.1, 0.85], jaw: 0.55, lid: 0.6 },
  KP_POSES = {
    sikiri: kpKeys([0, {}], [20, KP_SIKIRI, "o"], [44, { ...KP_SIKIRI, by: -0.68, bz: -0.12 }], [54, KP_RUN, "q"]),
    neko: kpKeys([0, {}], [18, { chest: [-0.24, 0, 0], head: [0.1, 0, 0], hr: [-0.95, 3.35, 0.15], hl: [0.95, 3.35, 0.15], pr: 0.2, pl: 0.2, by: 0.12, fr: [-0.55, 0, -0.1], fl: [0.55, 0, 0.05], lid: 0 }, "o"], [25, { chest: [-0.32, 0, 0], hr: [-1.05, 3.45, -0.1], hl: [1.05, 3.45, -0.1], pr: 0.2, pl: 0.2, by: 0.16 }], [28, { chest: [0.32, 0, 0], head: [-0.25, 0, 0], hr: [-0.12, 1.7, 1.75], hl: [0.12, 1.7, 1.75], pr: 0.3, pl: 0.3, by: -0.28, jaw: 0.5, lid: 0 }, "q"], [40, { chest: [0.3, 0, 0], head: [-0.25, 0, 0], hr: [-0.14, 1.65, 1.7], hl: [0.14, 1.65, 1.7], pr: 0.3, pl: 0.3, by: -0.28, jaw: 0.3 }]),
    suu: kpKeys([0, {}], [18, { hip: [-0.12, 0, 0], chest: [-0.5, 0, 0], head: [-0.42, 0, 0], hr: [-0.78, 0.95, 1.15], hl: [0.78, 0.95, 1.15], pr: 0, pl: 0, jaw: 0.7, lid: 0.4, by: -0.1, fr: [-1.0, 0, 0.1], fl: [1.0, 0, 0.1] }, "o"], [38, { hip: [-0.16, 0, 0], chest: [-0.62, 0, 0], head: [-0.24, 0, 0], hr: [-0.74, 1.0, 1.25], hl: [0.74, 1.0, 1.25], jaw: 0, lid: 0.75, by: 0.04 }]),
    nobi: kpKeys([0, {}], [22, { chest: [0.05, -0.75, 0], hip: [0, -0.2, 0], head: [-0.05, 0.7, 0], hr: [-1.25, 1.75, -0.65], hl: [0.75, 1.55, 1.5], pr: 0.6, pl: 0.6, by: -0.22, fr: [-0.85, 0, -0.35], fl: [0.7, 0, 0.4], jaw: 0, lid: 0.05 }, "o"], [36, { chest: [0.05, -0.92, 0], hip: [0, -0.25, 0], head: [-0.05, 0.85, 0], hr: [-1.2, 1.8, -0.9], hl: [0.7, 1.5, 1.6], pr: 0.6, pl: 0.6, by: -0.26, fr: [-0.85, 0, -0.35], fl: [0.7, 0, 0.4] }]),
    fly: kpKeys([0, KP_CROUCH], [6, { pitch: 0.2, by: 0.1, chest: [-0.2, 0, 0], hr: [-0.8, 2.9, 0.4], hl: [0.8, 2.9, 0.4], pr: 0, pl: 0, fr: [-0.4, -0.05, -0.2], fl: [0.4, 0, -0.1], jaw: 0.3 }, "q"], [16, { pitch: 1.0, chest: [-0.1, 0, 0], head: [-0.3, 0, 0], hr: [-0.35, 3.3, 0.5], hl: [0.35, 3.3, 0.5], pr: 0, pl: 0, fr: [-0.35, -0.1, -0.2], fl: [0.35, 0.05, -0.1] }], [28, { pitch: 2.1, chest: [0, 0, 0], head: [0.1, 0, 0], hr: [-0.2, 3.4, 0.4], hl: [0.2, 3.4, 0.4], pr: 0, pl: 0, fr: [-0.3, -0.1, -0.2], fl: [0.3, 0, -0.1] }]),
    ochi: kpKeys([0, { pitch: -0.2, by: 0.1, hr: [-1.7, 2.6, 0.2], hl: [1.7, 2.6, 0.2], fr: [-0.8, 0.1, 0.1], fl: [0.8, 0.2, 0.1], jaw: 0.4, lid: 0 }], [22, { hr: [-1.8, 2.7, 0.2], hl: [1.8, 2.7, 0.2], fr: [-0.9, 0.55, 0.45], fl: [0.9, 0.5, 0.45], chest: [0.1, 0, 0], head: [0.3, 0, 0], jaw: 0.6, lid: 0 }], [38, { ...KP_FUMI, by: -0.7 }, "q"], [56, KP_FUMI], [84, REST]),
    idomu: kpKeys([0, {}], [16, KP_SIKIRI, "o"], [30, KP_SIKIRI], [46, { by: -0.3, chest: [0.12, 0, 0], head: [-0.2, 0, 0], hr: [-1.95, 1.85, 0.85], hl: [1.95, 1.85, 0.85], pr: 0.5, pl: 0.5, fr: [-0.95, 0, -0.2], fl: [0.95, 0, 0.3], jaw: 0.6, lid: 0 }, "o"], [60, { by: -0.3, chest: [0.05, 0, 0], head: [-0.2, 0, 0], hr: [-2.05, 1.9, 0.75], hl: [2.05, 1.9, 0.75], pr: 0.5, pl: 0.5, fr: [-0.95, 0, -0.2], fl: [0.95, 0, 0.3], jaw: 0.6, lid: 0 }], [67, { by: -0.42, chest: [0.5, 0, 0], head: [-0.4, 0, 0], hr: [-0.35, 1.15, 1.8], hl: [0.35, 1.05, 1.8], pr: 0.1, pl: 0.1, fr: [-0.85, 0, -0.5], fl: [0.85, 0, 0.5], jaw: 0.3, lid: 0.1 }, "q"]),
    nage: kpKeys([0, { by: -0.42, chest: [0.4, 0, 0], hr: [-0.4, 1.1, 1.8], hl: [0.4, 1.0, 1.8] }], [7, { by: -0.3, chest: [0.1, 0.9, 0.1], hip: [0, 0.4, 0], head: [-0.1, -0.7, 0], hr: [0.7, 1.7, 1.9], hl: [1.8, 1.9, 0.9], pr: 0.8, pl: 0.8, jaw: 0.7, lid: 0 }, "q"], [28, { by: -0.25, chest: [0.05, 0.8, 0.1], hip: [0, 0.3, 0], head: [-0.1, -0.6, 0], hr: [0.6, 1.8, 1.7], hl: [1.8, 1.9, 0.9], jaw: 0.6 }], [46, REST]),
    ooshiko: kpKeys([0, {}], [12, KP_AGE, "o"], [26, { ...KP_AGE, lean: 0.48 }], [34, KP_FUMI, "q"], [44, KP_FUMI], [62, KP_ROAR, "o"]),
    intro: kpKeys(
      [0, { ...KP_SIKIRI, by: -0.66, chest: [0.15, 0, 0], head: [0.05, 0, 0], hip: [0, 0, 0], hr: [-0.95, 0.85, 0.75], hl: [0.95, 0.85, 0.75], lid: 0.95 }],
      [30, { ...KP_SIKIRI, by: -0.66, chest: [0.05, 0, 0], head: [-0.05, 0, 0], hip: [0, 0, 0], hr: [-0.12, 1.55, 1.5], hl: [0.12, 1.55, 1.5], pr: 0.3, pl: 0.3, lid: 0.8 }, "o"],
      [38, { ...KP_SIKIRI, by: -0.66, chest: [0.05, 0, 0], head: [-0.05, 0, 0], hip: [0, 0, 0], hr: [-0.12, 1.55, 1.5], hl: [0.12, 1.55, 1.5], pr: 0.3, pl: 0.3, lid: 0.6 }],
      [56, { ...KP_SIKIRI, by: -0.6, chest: [-0.05, 0, 0], head: [-0.05, 0, 0], hip: [0, 0, 0], hr: [-2.0, 1.75, 0.6], hl: [2.0, 1.75, 0.6], pr: 0.5, pl: 0.5, lid: 0.2 }, "o"],
      [70, { ...KP_AGE }, "o"],
      [90, { ...KP_AGE, lean: 0.48 }],
      [99, KP_FUMI, "q"],
      [112, KP_FUMI],
      [124, KP_ROAR, "o"],
      [146, KP_ROAR],
      [168, REST],
    ),
    down: kpKeys([0, {}], [9, { hip: [-0.4, 0.1, 0.05], chest: [-0.2, 0, 0], by: 0.25, hr: [-1.7, 2.6, 0], hl: [1.7, 2.6, 0], fr: [-0.7, 0.5, 0.6], fl: [0.7, 0.3, 0.4], jaw: 0.7, lid: 0 }, "o"], [22, KP_LIE, "i"], [28, { ...KP_LIE, by: -0.05 }, "o"], [35, KP_LIE, "i"]),
    broke: kpKeys([0, { hip: [-0.2, 0.1, 0.1], chest: [-0.3, 0.3, 0.1], head: [-0.3, 0.2, 0.2], hr: [-1.7, 1.9, 0], hl: [1.7, 2.2, 0], jaw: 0.5, lid: 0 }], [24, { ...KP_CROUCH, head: [0.3, 0, 0], lid: 0.55 }, "o"], [46, KP_AGE, "o"], [62, { ...KP_AGE, lean: 0.5 }], [71, KP_FUMI, "q"], [82, KP_ROAR, "o"], [112, KP_ROAR], [128, REST]),
  },
  kpStyle = (kind, r, e) => ({
    r,
    ln: { skin: "#0c3830", belly: "#6c4424", cloth: "#0c1030", shell: "#24121a", gold: "#5a3208", red: "#3a0616", white: "#2c3868", hair: "#0a0818", beak: "#6c2c10", dark: "#0c060a", water: "#0c4c90", rope: "#4c547c" }[kind],
    st: { skin: [0.5, 0.66, 0.68], belly: [0.84, 0.68, 0.62], cloth: [0.46, 0.46, 0.74], shell: [0.6, 0.48, 0.56], gold: [0.76, 0.48, 0.42], red: [0.62, 0.36, 0.52], white: [0.7, 0.76, 0.92], hair: [0.5, 0.5, 0.76], beak: [0.84, 0.58, 0.48], dark: [0.5, 0.5, 0.6], water: [0.9, 0.96, 1], rope: [0.74, 0.78, 0.94] }[kind],
    ...e,
  }),
  kpP = vec(),
  kpQ = vec(),
  kpE = vec(),
  kpF = vec(),
  kpN = vec(),
  kpX = vec(),
  kpPole = vec(),
  kpM4 = new Matrix4(),
  kpB4 = new Matrix4(),
  kpQt = new Quaternion(),
  /** 頭のかたち: 上がたいらで、皿がのる */
  KP_HC = 0.5,
  KappaModel = class {
    constructor(scene) {
      let S = (this.S = inkUniforms({ key: [-0.42, 0.78, 0.46], rim: "#e8fff0", rimK: 0.8, line: 0.019, sun: 0.26, inner: [0.06, 0.2, 0.14] })),
        T = (this.T0 = kappaTex()),
        M = (this.M = {});
      for (let k of ["body", "head", "cloth", "tool"]) M[k] = inkMat(S, T.map);
      M.water = inkMat(S, T.map);
      M.head.gu.uWv.value.set(0.05, 0.05);
      M.cloth.gu.uWv.value.set(0.09, 0.07);
      this.root = node(scene);
      this.sc = node(this.root);
      this.hip = node(this.sc, 0, 1.18, 0);
      this.chest = node(this.hip, 0, 0, 0);
      this.neck = node(this.chest, 0, 1.2, 0.2);
      this.sway = [new Sway(), new Sway()];
      this.buildBody(T);
      this.buildShell(T);
      this.buildCloth(T);
      this.buildHead(T);
      this.buildLimbs(T);
      this.fx = new KappaFx(scene, this);
      this.P = setPose({}, KP_REST);
      this.T = {};
      this.t = 0;
      this.ph = 0;
      this.last = vec();
      this.mouth = vec();
      this.sara = vec();
      this.hands = [vec(), vec()];
      this.bump = 0;
      this.spin = 0;
      this.lv = 1;
      this.st = [1, 1];
      this.slosh = { x: 0, z: 0, vx: 0, vz: 0 };
    }
    buildBody(T) {
      let b = new Builder(kpStyle("skin", T.body)),
        prof = (y) => 1 + 0.07 * Math.exp(-(((y - 0.86) / 0.3) ** 2)); // 胸の厚み
      b.surf(
        44,
        30,
        (u, v) => {
          let a = (u - 0.5) * TAU,
            p = (1 - v) * PI,
            c = cos(p),
            s = sin(p) ** 0.86,
            y = 0.34 + c * (c > 0 ? 1.02 : 0.94),
            f = max(0, cos(a)) * s,
            R = prof(y) * (1 + 0.06 * f * (c < 0.2 ? 1 : 0.4));
          return [sin(a) * s * 1.08 * R, y, cos(a) * s * 0.96 * R + 0.04];
        },
        { wrap: !0, uv: (u, v) => [u, 1 - v] },
      );
      // 首と、肩の肉
      b.tube([[0, 1.0, 0.08], [0, 1.24, 0.16], [0, 1.42, 0.2]], [[0.56, 0.5], [0.42, 0.4], [0.38, 0.36]], { ...kpStyle("skin", T.skin), n: 6, m: 20 });
      for (let s of [-1, 1]) b.ball(s * 0.86, 0.92, 0.06, 0.38, 0.32, 0.4, { ...kpStyle("skin", T.skin), n: 12, m: 18 });
      addMesh(b, this.M.body, this.chest);
    }
    buildShell(T) {
      let b = new Builder(kpStyle("shell", T.shell)),
        W = 1.14,
        H = 1.2,
        yc = 0.42;
      // 甲羅の山。六角ごとに、すこし盛りあがる
      b.surf(
        48,
        16,
        (u, v) => {
          let a = u * TAU,
            r = sin(v * PI * 0.5),
            d = cos(v * PI * 0.5),
            q = 0.04 * cos(r * PI * 3.3) * d;
          return [sin(a) * r * W, yc + cos(a) * r * H, -0.42 - (0.86 + q) * d];
        },
        { wrap: !0, flip: !0, uv: (u, v) => { let a = u * TAU, r = sin(v * PI * 0.5) * 0.98; return [0.5 + sin(a) * r * 0.5, 0.5 - cos(a) * r * 0.5]; } },
      );
      // ふち
      let E = Array.from({ length: 45 }, (_, k) => { let a = (k / 44) * TAU, z = 1 + 0.03 * cos(a * 14); return [sin(a) * W * 1.0 * z, yc + cos(a) * H * 1.0 * z, -0.38]; });
      b.tube(E, [[0.15, 0.13], [0.15, 0.13]], { ...kpStyle("shell", T.rim), n: 72, m: 12, up: [0, 0, 1], uv: (u, v) => [(v * 6) % 1, 0.5 + 0.5 * cos(u * TAU)] });
      // うら: 体とのすきまをふさぐ
      b.surf(36, 3, (u, v) => { let a = u * TAU, r = v; return [sin(a) * r * W, yc + cos(a) * r * H, -0.34]; }, { ...kpStyle("shell", T.rim), wrap: !0, flip: !0, lw: 0, uv: () => [0.05, 0.95] });
      // しっぽ
      b.tube([[0, -0.42, -0.86], [0, -0.62, -1.12], [0, -0.6, -1.38]], [[0.17, 0.15], [0.12, 0.1], [0, 0]], { ...kpStyle("skin", T.skin), n: 9, m: 12 });
      addMesh(b, this.M.body, this.chest);
    }
    buildCloth(T) {
      let b = new Builder(kpStyle("red", T.obi)),
        ring = (a, k, y) => [sin(a) * 0.99 * k, y - 0.1 * max(0, cos(a)), cos(a) * 0.9 * k + 0.06];
      // まわしの帯
      for (let q of [0, 1])
        b.surf(48, 6, (u, v) => { let a = u * TAU, p = ring(a, 1 + 0.05 * sin(v * PI) - q * 0.05, -0.12 - v * 0.42); return p; }, { wrap: !0, flip: !0, lw: q ? 0 : 1, uv: (u, v) => [(u * 5) % 1, v] });
      // 股をくぐる布
      b.tube([[0, -0.36, 0.98], [0, -0.7, 0.66], [0, -0.86, 0.1], [0, -0.7, -0.5], [0, -0.4, -0.84]], [[0.3, 0.07], [0.27, 0.08], [0.25, 0.08], [0.2, 0.08], [0.18, 0.06]], { n: 22, m: 12, up: [1, 0, 0], shape: (a) => [sin(a), cos(a)] });
      addMesh(b, this.M.body, this.hip);
      // 横綱: まっ白い、ふとい縄
      let r = new Builder(kpStyle("rope", T.rope));
      ropeRing(r, (a, u, v) => { let p = ring(a, 1.08, -0.07); return [p[0] * (1 + u), p[1] + v + 0.05, p[2] * (1 + u)]; }, 0.12, 13, kpStyle("rope", T.rope, { lw: 0.8 }));
      // うしろの輪
      for (let s of [-1, 1]) r.tube(Array.from({ length: 15 }, (_, k) => { let a = (k / 14) * TAU; return [s * (0.98 + 0.2 * (1 - cos(a))), 0.14 + 0.3 * sin(a * 0.5) * 1.3 + 0.1 * sin(a), -0.42 - 0.18 * (1 - cos(a))]; }), 0.1, { n: 26, m: 9, uv: (u, v) => [0.5 + 0.5 * cos(u * TAU), (v * 4) % 1] });
      addMesh(r, this.M.body, this.hip);
      // 垂れ(紙垂)
      let c = new Builder(kpStyle("white", T.white));
      for (let k = -2; k <= 2; k++) {
        if (!k) continue;
        let a = k * 0.46,
          p = ring(a, 1.2, -0.16);
        shide(c, p[0], p[1], p[2], 0.3, a, { ...kpStyle("white", T.white), lw: 0.7, w: (u, v) => 0.3 + v * 0.3 });
      }
      // 化粧まわし
      let F = (u, v, q) => {
        let x = (u - 0.5) * lerp(0.98, 1.16, v),
          y = -0.26 - v * 1.06,
          z = sqrt(max(0.05, 1 - (x / 1.25) ** 2)) * 0.98 + 0.16 + 0.1 * sin(v * PI * 0.8) + 0.035 * sin(u * 14 + 1) * v - q * 0.03;
        return [x, y, z];
      };
      for (let q of [0, 1]) c.surf(20, 16, (u, v) => F(u, v, q), { ...kpStyle("cloth", T.mawa), flip: !q, lw: q ? 0 : 1.1, uv: q ? () => [0.5, 0.02] : (u, v) => [u, v], w: (u, v) => v * v * 0.8 });
      addMesh(c, this.M.cloth, this.hip);
      // 胸の、勾玉の首かざり
      let g = new Builder(kpStyle("gold", T.gold, { g: -1 }));
      for (let k = 0; k < 15; k++) {
        let a = (k / 14 - 0.5) * 2.5,
          y = 1.12 - 0.42 * cos(a * 0.62) ** 3,
          R = sqrt(max(0.05, 1 - ((y - 0.34) / 1.04) ** 2)) ** 0.86;
        g.ball(sin(a) * (1.1 * R + 0.02), y, cos(a) * (0.98 * R + 0.04) + 0.1, k === 7 ? 0.13 : 0.075, k === 7 ? 0.15 : 0.075, k === 7 ? 0.09 : 0.075, { ...(k % 2 && k !== 7 ? kpStyle("red", T.red) : kpStyle("gold", T.gold, { g: -1 })), n: 8, m: 12, lw: 0.7 });
      }
      addMesh(g, this.M.body, this.chest);
    }
    buildHead(T) {
      let H = (this.head = node(this.neck)),
        J = (this.jaw = node(H, 0, 0.28, 0.2)),
        yc = KP_HC,
        F = (a, v, p) => [p[2] > -0.1 ? clamp(0.5 + p[0] * 0.6) : p[0] > 0 ? 0.98 : 0.02, clamp(0.5 - (p[1] - yc) * 0.72)],
        b = new Builder({ ...kpStyle("skin", T.face), uv: F });
      b.ball(0, yc, 0, 0.76, 0.62, 0.68, { uv: F, n: 26, m: 38, f: (x, y, z) => (1 + 0.08 * max(0, -y) * abs(x)) * (y > 0.55 ? 1 - (y - 0.55) * 0.42 : 1) });
      // くちばし(上)
      b.surf(
        22,
        12,
        (u, v) => {
          let a = (u - 0.5) * PI * 1.02,
            r = lerp(0.35, 0.02, v ** 1.5),
            z = 0.5 + 0.56 * v;
          return [sin(a) * r * 1.18, 0.38 + cos(a) * r * 0.74 * (1 - 0.1 * v) - 0.07 * v * v, z];
        },
        { ...kpStyle("beak", T.beak), flip: !0, uv: (u, v) => [u, 0.12 + (1 - cos((u - 0.5) * PI)) * 0.7 + 0.1 * v] },
      );
      b.surf(16, 6, (u, v) => { let x = (u - 0.5) * 2, r = lerp(0.35, 0.02, v ** 1.5); return [x * r * 1.18, 0.38 - 0.07 * v * v - 0.02 * (1 - x * x), 0.5 + 0.56 * v]; }, { ...kpStyle("dark", T.mouth), uv: () => [0.5, 0.5], lw: 0 });
      let hs = (e) => kpStyle("hair", T.hair, { n: 8, m: 8, ...e });
      // 皿のまわりの、おかっぱの毛
      for (let row = 0; row < 2; row++)
        for (let k = 0; k < 20; k++) {
          let a = ((k + row * 0.5) / 20) * TAU,
            f = cos(a),
            up = 0.17 * smooth((f - 0.05) / 0.5),
            L = row ? 0.3 : f > 0.35 ? 0.12 : f > -0.1 ? 0.42 : 0.5,
            r0 = 0.5,
            r1 = 0.74 + row * 0.03,
            r2 = 0.84 + (f < 0 ? 0.06 : 0) + row * 0.04;
          b.clump(
            [
              [sin(a) * r0, 1.06 + row * 0.03, cos(a) * r0 * 0.92],
              [sin(a) * r1 * 0.97, 0.98 + row * 0.04 - L * 0.12, cos(a) * r1 * 0.92],
              [sin(a) * r2, 0.86 - L * 0.62 + (row ? 0.12 : 0) + up * 0.6, cos(a) * r2 * 0.92],
              [sin(a + 0.06) * (r2 + 0.03 + 0.1 * L), 0.74 - L * 1.05 + (row ? 0.2 : 0) + up, cos(a + 0.06) * (r2 + 0.02) * 0.94],
            ],
            [[0.11, 0.05], [0.15, 0.07], [0.12, 0.06], [0, 0]],
            hs({ out: (p) => [p[0], 0.3, p[2]], w: (u, v) => v * v * 0.5 }),
          );
        }
      for (let s of [-1, 1]) {
        // 耳のひれ
        b.at(s * 0.76, 0.5, -0.1, 0, s * 0.5, -s * 0.2);
        for (let k = 0; k < 3; k++) {
          let q = 0.55 - k * 0.5;
          b.tube([[0, 0.02, 0], [s * 0.24 * cos(q), 0.24 * sin(q), -0.04], [s * 0.5 * cos(q), 0.5 * sin(q), -0.12]], [[0.05, 0.04], [0.04, 0.03], [0, 0]], { ...kpStyle("skin", T.skinD), n: 6, m: 7, lw: 0.7 });
        }
        for (let q of [0, 1]) b.surf(8, 4, (u, v) => { let a = 0.55 - u * 1.0, r = v * (0.42 - 0.07 * abs(sin(u * TAU))); return [s * r * cos(a), r * sin(a), -0.1 * v - 0.02 * q]; }, { ...kpStyle("skin", T.web), flip: (s > 0) === !!q, lw: q ? 0 : 0.7, uv: (u, v) => [0.5, 1 - v] });
        b.off();
        // 眉: 白くて、ふとい
        b.clump([[s * 0.12, 0.72, 0.63], [s * 0.32, 0.87, 0.6], [s * 0.58, 0.86, 0.44], [s * 0.78, 0.72, 0.3]], [[0.055, 0.06], [0.09, 0.08], [0.075, 0.06], [0, 0]], { ...kpStyle("white", T.white), n: 9, m: 9, out: () => [0, 0.5, 1], lw: 0.9 });
      }
      addMesh(b, this.M.head, H);
      // 目
      this.eyes = [-1, 1].map((s) => {
        let n = node(H, s * 0.31, 0.58, 0.5),
          e = new Builder(kpStyle("white", T.eye, { b: 1.5 }));
        n.rotation.set(-0.06, s * 0.36, s * 0.1);
        e.ball(0, 0, 0, 0.18, 0.165, 0.14, { n: 14, m: 22, ln: "#1c0a0c", uv: (u, v, p) => [0.5 - s * 0.05 + p[0] * 2.5, 0.52 - p[1] * 2.7] });
        addMesh(e, this.M.head, n);
        let l = node(n),
          c = new Builder(kpStyle("skin", T.lid));
        c.ball(0, 0, 0, 0.196, 0.18, 0.158, { n: 14, m: 20, skip: (u, v) => v < 0.52, uv: (u, v) => [0.5, 0.2 + v * 0.5] });
        addMesh(c, this.M.head, l);
        return { n, l, s };
      });
      // くちばし(下)
      let j = new Builder(kpStyle("beak", T.beak));
      j.surf(20, 10, (u, v) => { let a = (u - 0.5) * PI, r = lerp(0.32, 0.03, v ** 1.6); return [-sin(a) * r * 1.12, 0.08 - cos(a) * r * 0.5 - 0.05 * v * v, 0.28 + 0.5 * v]; }, { uv: (u, v) => [u, 0.55 + 0.3 * cos((u - 0.5) * PI)] });
      j.surf(14, 6, (u, v) => { let x = (u - 0.5) * 2, r = lerp(0.32, 0.03, v ** 1.6); return [-x * r * 1.12, 0.08 - 0.05 * v * v, 0.28 + 0.5 * v]; }, { ...kpStyle("dark", T.mouth), uv: () => [0.5, 0.4], lw: 0 });
      j.at(0, 0.1, 0.42, 0.1, 0, 0).ball(0, 0, 0, 0.14, 0.045, 0.24, { ...kpStyle("red", T.tongue), n: 8, m: 14, lw: 0.5 }).off();
      j.ball(0, 0.02, 0.2, 0.36, 0.2, 0.26, { ...kpStyle("skin", T.skin), n: 10, m: 18 });
      addMesh(j, this.M.head, J);
      // 皿
      this.dish = node(H, 0, 1.03, 0.02);
      this.dish.rotation.x = 0.13;
      this.dish.scale.set(1.06, 1.2, 1.06);
      let d = new Builder(kpStyle("white", T.sara));
      lathe(d, 0, 0, 0, [[0.34, -0.04], [0.52, 0.03], [0.63, 0.14], [0.655, 0.18], [0.62, 0.185]], { ...kpStyle("white", T.sara), m: 40, uv: (u, v) => { let a = u * TAU, r = 0.36 + 0.12 * v; return [0.5 + sin(a) * r, 0.5 - cos(a) * r]; } });
      lathe(d, 0, 0, 0, [[0.62, 0.185], [0.5, 0.08], [0.25, 0.03], [0, 0.02]], { ...kpStyle("white", T.sara), m: 40, lw: 0, uv: (u, v) => { let a = u * TAU, r = 0.48 * (1 - v); return [0.5 + sin(a) * r, 0.5 - cos(a) * r]; } });
      addMesh(d, this.M.head, this.dish);
      // 皿の水
      this.water = node(this.dish, 0, 0.14, 0);
      let w = new Builder(kpStyle("water", T.water, { b: 0.9 }));
      w.surf(40, 8, (u, v) => { let a = u * TAU, r = (1 - v) * 0.56; return [sin(a) * r, 0.012 * cos(r * 26) + 0.02 * (1 - r), cos(a) * r]; }, { wrap: !0, lw: 0, uv: (u, v) => { let r = 1 - v; return [0.5, clamp(0.4 + 0.36 * cos(r * 15 + 0.6) * (0.3 + r))]; }, w: 0.1 });
      addMesh(w, this.M.water, this.water, { shadow: !1 });
    }
    buildLimbs(T) {
      this.legs = [-1, 1].map((s) => {
        let u = node(this.sc),
          l = node(this.sc),
          f = node(this.sc),
          b = new Builder(kpStyle("skin", T.skin));
        b.tube([[0, 0.2, 0], [0, -0.1, 0.01], [0, -0.34, 0.02], [0, -0.52, 0]], [[0.42, 0.42], [0.45, 0.47], [0.36, 0.38], [0.26, 0.27]], { n: 12, m: 22 });
        addMesh(b, this.M.body, u);
        let c = new Builder(kpStyle("skin", T.skin));
        c.tube([[0, 0.12, 0], [0, -0.08, -0.02], [0, -0.28, 0], [0, -0.46, 0]], [[0.2, 0.2], [0.28, 0.31], [0.22, 0.24], [0.17, 0.18]], { n: 11, m: 20 });
        // さがり(白い布を巻いた足首)
        for (let k = 0; k < 3; k++) c.tube(Array.from({ length: 15 }, (_, j) => { let a = (j / 14) * TAU; return [sin(a) * (0.215 - k * 0.012), -0.27 - k * 0.07 + 0.012 * sin(a + k), cos(a) * (0.225 - k * 0.012)]; }), 0.038, { ...kpStyle("white", T.white), n: 18, m: 7, lw: 0.7 });
        addMesh(c, this.M.body, l);
        // 水かきのある足
        let g = new Builder(kpStyle("skin", T.skin));
        g.ball(0, 0.16, 0.0, 0.22, 0.19, 0.27, { n: 11, m: 18 });
        for (let q of [0, 1])
          g.surf(18, 6, (a, v) => { let e = (a - 0.5) * 1.5, L = 0.74 - 0.16 * abs(cos(a * PI * 3)) ** 0.6; return [sin(e) * L * v * 1.02, 0.16 - 0.13 * v + (q ? -0.03 : 0.02 * cos(a * PI * 6) * v), 0.02 + cos(e) * L * v]; }, { ...kpStyle("skin", T.web), flip: !q, lw: q ? 0 : 1, uv: (a, v) => [0.5, 1 - v * 0.8] });
        for (let k = 0; k < 4; k++) {
          let e = ((k / 3) - 0.5) * 1.5,
            P = (r, y) => [sin(e) * r, y, 0.02 + cos(e) * r];
          g.tube([P(0.08, 0.17), P(0.42, 0.12), P(0.74, 0.07)], [[0.1, 0.09], [0.085, 0.075], [0.07, 0.06]], { n: 8, m: 9, lw: 0.8 });
          tooth(g, P(0.72, 0.07), P(0.92, 0.03), 0.05, kpStyle("beak", T.claw, { lw: 0.6 }));
        }
        addMesh(g, this.M.body, f);
        return { s, u, l, f };
      });
      this.arms = [-1, 1].map((s) => {
        let u = node(this.sc),
          l = node(this.sc),
          h = node(this.sc),
          b = new Builder(kpStyle("skin", T.skin));
        b.tube([[0, 0.14, 0], [0, -0.14, 0], [0, -0.44, 0], [0, -0.8, 0]], [[0.28, 0.28], [0.33, 0.34], [0.27, 0.28], [0.19, 0.19]], { n: 13, m: 20 });
        addMesh(b, this.M.body, u);
        let c = new Builder(kpStyle("skin", T.skin));
        c.tube([[0, 0.1, 0], [0, -0.18, 0], [0, -0.46, 0], [0, -0.78, 0]], [[0.19, 0.19], [0.25, 0.25], [0.2, 0.2], [0.13, 0.13]], { n: 12, m: 18 });
        // 金の腕輪
        c.tube(Array.from({ length: 17 }, (_, j) => { let a = (j / 16) * TAU; return [sin(a) * 0.17, -0.66, cos(a) * 0.17]; }), 0.05, { ...kpStyle("gold", T.gold, { g: -1 }), n: 22, m: 9, lw: 0.8 });
        addMesh(c, this.M.body, l);
        // 手: 指は +y、てのひらは +z、親指は内側
        let g = new Builder(kpStyle("skin", T.skin));
        g.ball(0, 0.1, 0, 0.19, 0.2, 0.11, { n: 11, m: 18 });
        g.ball(0, 0.1, 0.07, 0.13, 0.14, 0.07, { ...kpStyle("belly", T.web), n: 8, m: 14, lw: 0.3 });
        for (let q of [0, 1])
          g.surf(16, 6, (a, v) => { let e = (a - 0.5) * 1.55, L = 0.52 - 0.12 * abs(cos(a * PI * 3)) ** 0.6; return [sin(e) * L * v, 0.1 + cos(e) * L * v, 0.03 * v * v + (q ? 0.03 : -0.0)]; }, { ...kpStyle("skin", T.web), flip: !!q, lw: q ? 0 : 1, uv: (a, v) => [0.5, 1 - v * 0.8] });
        for (let k = 0; k < 4; k++) {
          let e = (k / 3 - 0.5) * 1.55,
            P = (r, z) => [sin(e) * r, 0.1 + cos(e) * r, z];
          g.tube([P(0.08, 0.01), P(0.32, 0.03), P(0.56, 0.07)], [[0.075, 0.075], [0.065, 0.065], [0.055, 0.055]], { n: 8, m: 9, lw: 0.8 });
          g.ball(...P(0.57, 0.075), 0.082, 0.082, 0.07, { n: 7, m: 11, lw: 0.8 });
        }
        g.tube([[-s * 0.12, 0.02, 0.03], [-s * 0.3, 0.1, 0.1], [-s * 0.38, 0.24, 0.13]], [[0.08, 0.075], [0.07, 0.065], [0.05, 0.05]], { n: 8, m: 9, lw: 0.8 });
        g.ball(-s * 0.385, 0.26, 0.135, 0.08, 0.085, 0.07, { n: 7, m: 11, lw: 0.8 });
        addMesh(g, this.M.body, h);
        return { s, u, l, h, ln: 1 };
      });
    }
    hit(n) {
      this.bump = n;
    }
    /** 皿の水がゆれる */
    splash(n) {
      this.slosh.vx += (Rt() - 0.5) * 8 * n;
      this.slosh.vz += (Rt() - 0.5) * 8 * n;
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
        K = KP_POSES,
        S = this.S,
        T = this.t,
        plain = mode === "title" || st === "intro" || st === "dead",
        dizzy = plain ? 0 : D.dizzy || 0,
        shake = 0,
        spin = 0,
        reach = null;
      setPose(o, KP_REST);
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
          let q = T * 3.4;
          setPose(o, { lean: sin(q) * 0.17, chest: [0.2 + cos(q) * 0.1, 0, sin(q) * 0.08], head: [0.1 + cos(q * 1.3) * 0.18, sin(q) * 0.2, sin(q * 1.3) * 0.3], hr: [-1.4, 1.0, 0.75], hl: [1.4, 1.0, 0.75], pr: 0.2, pl: 0.2, jaw: 0.45, lid: 0.5, by: -0.2 });
          k = 0.2;
        },
        /** 足をはこぶ */
        walk = (m, rate, amp, base) => {
          this.ph += fr * rate;
          let w = this.ph,
            z = this.sp > 0.1 ? fwd / this.sp : 1,
            x = this.sp > 0.1 ? side / this.sp : 0,
            leg = (q) => [max(0, sin(q)) * 0.26 * m, cos(q) * amp * m],
            [y1, s1] = leg(w),
            [y2, s2] = leg(w + PI);
          o.fr = [-base + s1 * x * 0.8, y1, s1 * z];
          o.fl = [base + s2 * x * 0.8, y2, s2 * z + 0.05];
          return w;
        };
      if (st === "intro") (sample(o, K.intro, t), (k = 0.55));
      else if (st === "dead" || st === "down") {
        sample(o, K.down, t);
        k = 0.3;
        if (st === "down") {
          // 甲羅を下に、ゆりかごのようにゆれて、手足をばたつかせる
          let q = clamp((t - 30) / 20);
          o.lean = 0.16 * sin(T * 3.4) * q;
          o.fr = [o.fr[0], o.fr[1] + 0.2 * sin(T * 8) * q, o.fr[2] + 0.12 * cos(T * 8) * q];
          o.fl = [o.fl[0], o.fl[1] + 0.2 * sin(T * 8 + 2.4) * q, o.fl[2] + 0.12 * cos(T * 8 + 2.4) * q];
          o.hr = [o.hr[0], o.hr[1] + 0.3 * sin(T * 7 + 1) * q, o.hr[2]];
          o.hl = [o.hl[0], o.hl[1] + 0.3 * sin(T * 7 + 3.6) * q, o.hl[2]];
          b.downT - t < 24 && setPose(o, { ...KP_REST, by: -0.3 });
        }
      } else if (st === "break") (sample(o, K.broke, t), t > 76 && t < 112 && (shake = 1));
      else if (dizzy && id !== "koura" && id !== "kumi") dizz();
      else if (id === "harite") {
        if (t < d.E - 34) {
          // つぎの一発と、いまの一発
          let q = (t - d.W) / d.P,
            n = floor(q),
            c = q - n,
            sd = (j) => (j % 2 ? 1 : -1) * d.s,
            next = min(n + 1, d.n - 1),
            ext = [0, 0];
          if (t < d.W) {
            next = 0;
            c = clamp((t - d.W + 7) / 7);
          } else ext[sd(n) > 0 ? 1 : 0] = n < d.n ? 1 - smooth((c - 0.3) / 0.5) : 0;
          n + 1 < d.n && (ext[sd(next) > 0 ? 1 : 0] = max(ext[sd(next) > 0 ? 1 : 0], t < d.W ? smooth(c) : smooth((c - 0.6) / 0.4)));
          let R = ext[0],
            L = ext[1],
            H = (s, e) => [s * lerp(1.2, 0.42, e), lerp(1.45, 1.8, e), lerp(0.45, 2.3, e)];
          setPose(o, { by: -0.3, bz: 0.1, chest: [0.26, 0.42 * (R - L), 0], hip: [0.05, 0.16 * (R - L), 0], head: [-0.24, -0.36 * (R - L), 0], hr: H(-1, R), hl: H(1, L), pr: 1, pl: 1, jaw: 0.35, lid: 0.02 });
          if (t < d.W - 8) {
            // 腰をおとし、両手をわきへ引きしぼって、間をつくる
            let u = smooth(t / 16);
            setPose(o, { by: -0.58 * u, bz: -0.25 * u, chest: [0.34 * u, 0, 0], hip: [0.1, 0, 0], head: [-0.4 * u, 0, 0], hr: [-1.25, lerp(1.4, 1.15, u), lerp(0.6, -0.75, u)], hl: [1.25, lerp(1.4, 1.15, u), lerp(0.6, -0.75, u)], pr: 0.9, pl: 0.9, fr: [-1.1, 0, 0], fl: [1.1, 0, 0.1], jaw: 0.05, lid: 0 });
          }
          if (t > d.W - 10) walk(1, 0.34, 0.34, 0.8);
          else ((o.fr = [-0.95, 0, -0.1]), (o.fl = [0.95, 0, 0.1]));
          k = 0.62;
        } else {
          let q = t - (d.E - 34),
            c = q < 26 ? smooth(q / 20) : 1 - smooth((q - 28) / 6),
            e = q > 27 ? smooth((q - 27) / 6) * (1 - smooth((q - 52) / 20)) : 0;
          setPose(o, { by: -0.25 - 0.2 * c, bz: -0.3 * c + 0.3 * e, chest: [-0.12 * c + 0.36 * e, 0, 0], head: [-0.1 - 0.2 * e, 0, 0], hr: [-lerp(1.15, 0.5, e), 1.4 + 0.3 * e, lerp(1.1 - 0.7 * c, 2.4, e)], hl: [lerp(1.15, 0.5, e), 1.4 + 0.3 * e, lerp(1.1 - 0.7 * c, 2.4, e)], pr: 1, pl: 1, fr: [-0.85, 0, -0.3 - 0.2 * e], fl: [0.85, 0, 0.2 + 0.45 * e], jaw: e ? 0.7 : 0, lid: 0 });
          k = 0.55;
        }
      } else if (id === "buchi") {
        if (d.run) {
          setPose(o, KP_RUN);
          walk(1, 0.62, 0.62, 0.62);
          o.by = -0.42 + 0.08 * abs(sin(this.ph));
        } else {
          sample(o, K.sikiri, d.k ? 20 + min(23, d.s) : min(d.s, 44));
          d.s > d.w0 - 9 && (o.bz = -0.24);
        }
        k = 0.5;
      } else if (id === "shiko" || id === "oomizu") {
        if (id === "oomizu") {
          t < 60 ? sample(o, K.ooshiko, max(0, t - 0)) : setPose(o, { ...KP_ROAR, jaw: 0.4, hr: [-1.95, 2.3 + 0.18 * sin(T * 3), 0.45], hl: [1.95, 2.3 + 0.18 * sin(T * 3), 0.45] });
        } else {
          let j = t < d.W + 6 ? 0 : 1 + floor((t - d.W - 6) / d.P),
            q = t < d.W + 6 ? t - d.W : t - d.W - j * d.P, // 負: 踏むまで
            A = j % 2 ? kpM(KP_AGE) : KP_AGE,
            B = j % 2 ? kpM(KP_FUMI) : KP_FUMI;
          if (j < d.n) (setPose(o, q < -36 ? (j ? (j % 2 ? KP_FUMI : kpM(KP_FUMI)) : KP_REST) : q < -5 ? A : B), q >= -5 && q < 0 && (k = 0.7), q > -30 && q < -5 && (o.lean *= 1 + 0.12 * smooth((q + 30) / 20)));
          else q < 12 - d.P && setPose(o, (j - 1) % 2 ? kpM(KP_FUMI) : KP_FUMI);
        }
        k = max(k, id === "shiko" ? 0.24 : 0.4);
        id === "shiko" && t > d.W - 5 && (t - d.W + 5 + d.P * 9) % d.P < 12 && (k = 0.72);
      } else if (id === "mizu") {
        let q = t - d.W + 7,
          n = floor(q / d.P),
          c = ((q % d.P) + d.P) % d.P;
        sample(o, K.suu, min(t, 38));
        if (q > 0 && n < d.n) setPose(o, c < 5 ? { hip: [-0.12, 0, 0], chest: [-0.6, 0, 0], head: [-0.2, 0, 0], hr: [-0.76, 1.0, 1.2], hl: [0.76, 1.0, 1.2], jaw: 0, lid: 0.6 } : { chest: [0.34 - 0.012 * c, 0, 0], head: [-0.12, 0, 0], hr: [-1.3, 1.1, 0.35], hl: [1.3, 1.1, 0.35], jaw: c < 16 ? 0.75 : 0.2, lid: 0.15, by: -0.2 });
        t > d.W + d.n * d.P && setPose(o, KP_REST);
        k = 0.45;
      } else if (id === "neko") (sample(o, K.neko, t), (k = 0.65));
      else if (id === "nobi") {
        // 左右でつながった腕。片方がのびれば、もう片方はちぢむ
        let s = d.s,
          p0 = {};
        sample(o, K.nobi, min(t, 36));
        if (s < 0) (Object.assign(p0, o), Object.assign(o, kpM(p0)));
        let e = t < d.W - 3 ? 0 : t < d.W + 4 ? smooth((t - d.W + 3) / 6) : 1,
          ret = d.sw ? d.S + 50 : d.W + 26,
          back = t > ret ? smooth((t - ret) / 22) : 0,
          an = d.sw && t > d.S ? d.w * min(t - d.S, 48) / 60 : 0,
          L = 12.6 * e * (1 - back);
        if (e > 0) {
          // のばす腕は s の側(右が -1)
          let tw = s * 0.5 * (1 - back);
          o.chest = [0.2, -s * -0.0 + clamp(an, -0.8, 0.8) * 0.8 - tw * 0.6, 0];
          o.head = [-0.12, clamp(an, -0.8, 0.8) * 0.5, 0];
          o.jaw = 0.5;
          o.by = -0.28;
          let far = [sin(an) * L * 0.98 + s * 0.4 * back, lerp(1.75, 0.95, e) * (1 - back) + 1.4 * back, cos(an) * L * 0.98 + 0.5 * back],
            near = [-s * 0.72, 1.35, 0.35];
          s < 0 ? ((o.hr = far), (o.hl = near)) : ((o.hl = far), (o.hr = near));
          o.pr = o.pl = 0.75 * (1 - back) + 0.3 * back;
          reach = { i: s < 0 ? 0 : 1, big: e * (1 - back) };
          k = 0.75;
        } else k = 0.5;
      } else if (id === "koura") {
        if (dizzy) dizz();
        else {
          let c = clamp((t - 8) / 16);
          setPose(o, { ...KP_CROUCH, tuck: smooth(c), by: -0.55 + 0.05 * c, hip: [0.12 + 1.2 * smooth(c), 0, 0], chest: [0.36 * (1 - c), 0, 0], lid: 0.9, jaw: 0 });
          t > d.W + d.L - 6 && setPose(o, { ...KP_CROUCH });
          spin = t < 14 ? 0 : t < d.W ? ((t - 14) / (d.W - 14)) * 0.5 : t < d.W + d.L - 20 ? 0.62 : max(0, 0.62 * ((d.W + d.L - t) / 20));
        }
        k = 0.4;
      } else if (id === "moguri") {
        if (t < d.W) setPose(o, { ...KP_CROUCH, by: -0.62, bz: -0.2, hip: [0.35, 0, 0], chest: [0.42, 0, 0], head: [-0.2, 0, 0], hr: [-0.22, 2.35, 1.25], hl: [0.22, 2.35, 1.25], pr: 0, pl: 0 });
        else if (t < d.J) (sample(o, K.fly, t - d.W), (k = 0.6));
        else if (d.fly) {
          let q = T * 24;
          setPose(o, { pitch: 1.5, by: 0, chest: [-0.12, 0, 0.1 * sin(q * 0.5)], head: [-0.75, 0, 0], hr: [-0.16, 3.3, 0.5], hl: [0.16, 3.3, 0.5], pr: 0, pl: 0, fr: [-0.4, 0.1, -0.2 + 0.4 * sin(q)], fl: [0.4, 0.1, -0.2 - 0.4 * sin(q)], jaw: 0, lid: 0.1 });
          k = 1;
        } else if (d.up) (sample(o, K.ochi, max(0, t - d.G - 40)), (k = 0.7));
      } else if (id === "kumi") {
        if (dizzy) dizz();
        else if (d.g === 1) {
          // がっぷり四つ。押すと、足がすべる
          let q = T * 9,
            e = clamp(-d.s / d.R, -1, 1);
          setPose(o, { by: -0.46, bz: -0.1, hip: [0.22 - 0.24 * max(0, e), 0, 0], chest: [0.46 - 0.4 * max(0, e), 0.06 * sin(q * 0.5), 0.04 * sin(q)], head: [-0.4, 0.05 * sin(q), 0.05 * sin(q * 0.7)], hr: [-0.42, 1.2, 1.75], hl: [0.42, 1.05, 1.75], pr: 0.1, pl: 0.1, jaw: 0.2 + 0.3 * max(0, e), lid: 0.05 });
          walk(1, 0.24, 0.3, 0.88);
          o.fr[2] -= 0.35;
          o.fl[2] -= 0.2;
          shake = 0.6;
          k = 0.5;
        } else if (d.g === 3) (sample(o, K.nage, t - (d.t1 || t)), (k = 0.6));
        else if (d.g) setPose(o, { ...KP_CROUCH, by: -0.3 });
        else (sample(o, K.idomu, t), (k = 0.6));
      } else {
        let m = min(1, this.sp / 2.2);
        if (m > 0.08) {
          // すり足
          let w = walk(m, 0.07 + this.sp * 0.02, 0.4, 0.78);
          o.by = -0.22 + abs(sin(w)) * 0.06 * m;
          o.lean = sin(w) * 0.09 * m;
          o.chest = [0.14, sin(w) * 0.12, sin(w - 0.7) * 0.05];
          o.head = [-0.08, -sin(w) * 0.08, -sin(w - 1.1) * 0.08];
          o.hr = [-1.25, 1.3 + 0.1 * sin(w), 1.1 - 0.25 * cos(w) * m];
          o.hl = [1.25, 1.3 - 0.1 * sin(w), 1.1 + 0.25 * cos(w) * m];
        } else {
          let q = T * 1.8;
          o.by = -0.12 + sin(q) * 0.03;
          o.chest = [0.06 + sin(q) * 0.025, 0, 0];
          o.head = [0.02 * sin(q - 0.6), 0.05 * sin(T * 0.7), 0.04 * sin(T * 0.9)];
          o.hr = [-1.2, 1.32 + 0.05 * sin(q - 0.5), 1.1];
          o.hl = [1.2, 1.32 + 0.05 * sin(q - 0.8), 1.1];
          // ときどき、まわしをぽんとたたく
          let c = T % 5.6;
          if (c < 0.6) {
            let u = c / 0.6,
              z = abs(sin(u * TAU));
            o.hr = [-1.0 - 0.35 * z, 1.05 + 0.15 * z, 0.9];
            o.hl = [1.0 + 0.35 * z, 1.05 + 0.15 * z, 0.9];
            o.pr = o.pl = 0.1;
          }
        }
        // からの皿: しょんぼり
        if (D.dry && !plain) ((o.head[0] += 0.22), (o.lid = 0.55), (o.jaw = 0.3), (o.by -= 0.08));
        k = 0.18;
      }
      mixPose(a, o, 1 - Math.pow(1 - k, fr));
      let dis = (S.uDis.value = st === "dead" ? clamp((t - 74) / 104) : 0),
        vis = b.vis ?? 1;
      S.uFade.value = vis;
      this.root.visible = vis > 0.02 && dis < 1;
      this.root.position.set(b.x, b.y || 0, b.z);
      this.root.rotation.set(0, b.dir, 0);
      this.spin = spin ? this.spin + spin * fr : wrapAng(this.spin) * Math.exp(-dt * 9);
      let pv = a.pitch;
      this.sc.scale.setScalar(1.06);
      this.sc.rotation.set(pv, this.spin, a.lean, "YXZ");
      this.sc.position.set(0, pv ? 1.5 * (1 - cos(pv)) - 1.1 * sin(min(pv, PI / 2)) * (d.fly ? 0.9 : 0.4) : 0, -1.5 * sin(pv));
      this.hip.position.set(-a.lean * 0.4, 1.18 + a.by - 0.22 * a.tuck, a.bz);
      this.hip.rotation.set(...a.hip);
      this.chest.rotation.set(...a.chest);
      this.bump *= Math.exp(-dt * 8);
      let bp = this.bump * 0.05 * cos(this.t * 30);
      this.chest.scale.set(1 + bp, 1 - bp * 0.6, 1 + bp * 1.4);
      let tk = a.tuck;
      this.neck.position.set(0, 1.2 - 0.62 * tk, 0.2 - 0.06 * tk);
      this.neck.scale.setScalar(1.05 * (1 - 0.5 * tk));
      this.neck.rotation.set(a.head[0] - a.chest[0] * 0.55 - a.hip[0] * 0.35, a.head[1], a.head[2] - a.lean * 0.5);
      shake && ((this.neck.rotation.y += sin(T * 41) * 0.03 * shake), (this.neck.rotation.x += sin(T * 33) * 0.025 * shake));
      this.jaw.rotation.x = a.jaw * 0.7 + (shake > 0.9 ? 0.05 * sin(T * 37) : 0);
      let bl = (T % 3.7) < 0.11 ? 1 : 0;
      for (let e of this.eyes) e.l.rotation.x = lerp(-0.95, 1.25, clamp(max(a.lid, bl)));
      this.root.updateMatrixWorld(!0);
      kpM4.copy(this.sc.matrixWorld).invert();
      this.arms.forEach((w, i) => {
        kpP.set(w.s * 0.98, 0.94, 0.06).applyMatrix4(this.chest.matrixWorld).applyMatrix4(kpM4);
        let H = i ? a.hl : a.hr;
        kpQ.set(H[0], H[1] + a.by * 0.5, H[2] + a.bz * 0.6);
        tk > 0.01 && kpQ.lerp(kpE.set(w.s * 0.7, 0.9, 0.25), tk);
        kpPole.set(w.s * 1.0, -0.6, -0.3);
        // のび腕: 骨ごと、のばす
        let R = kpP.distanceTo(kpQ),
          ln = max(1, R / 1.577);
        w.ln = ln;
        ik2(kpP, kpQ, 0.8 * ln, 0.78 * ln, kpPole, kpE);
        aimBone(w.u, kpP, kpE, tnFwd);
        aimBone(w.l, kpE, kpQ, tnFwd);
        let g = 1 - 0.55 * tk,
          thin = ln > 1.02 ? 0.72 + 0.28 / ln : 1;
        w.u.scale.set(g * thin, ln, g * thin);
        w.l.scale.set(g * thin, ln, g * thin);
        w.h.position.copy(kpQ);
        w.h.scale.setScalar(g * (reach && reach.i === i ? 1 + 0.9 * reach.big : 1.12));
        let q = i ? a.pl : a.pr;
        kpX.subVectors(kpQ, kpE).normalize();
        kpF.copy(kpX).lerp(kpN.set(w.s * 0.12, 1, 0.1), q).normalize();
        kpN.set(-w.s * 0.8, -0.35, 0.45).lerp(kpX, q);
        kpN.addScaledVector(kpF, -kpN.dot(kpF)).normalize();
        kpX.crossVectors(kpF, kpN);
        kpB4.makeBasis(kpX, kpF, kpN);
        kpQt.setFromRotationMatrix(kpB4);
        w.h.quaternion.slerp(kpQt, 1 - Math.pow(0.3, fr));
      });
      this.legs.forEach((w, i) => {
        let R = i ? a.fl : a.fr;
        kpP.set(w.s * 0.5, -0.42, 0.02).applyMatrix4(this.hip.matrixWorld).applyMatrix4(kpM4);
        kpQ.set(R[0], R[1] + 0.27, R[2] - 0.02);
        tk > 0.01 && kpQ.lerp(kpE.set(w.s * 0.5, 0.62, -0.5), tk);
        kpPole.set(w.s * 0.9, 0, 1);
        ik2(kpP, kpQ, 0.5, 0.46, kpPole, kpE);
        aimBone(w.u, kpP, kpE, tnFwd);
        aimBone(w.l, kpE, kpQ, tnFwd);
        let g = 1 - 0.5 * tk;
        for (let n of [w.u, w.l, w.f]) n.scale.setScalar(g);
        w.f.position.set(kpQ.x, kpQ.y - 0.25 * g, kpQ.z + 0.02);
        let air = clamp((R[1] - 0.3) / 0.8);
        w.f.rotation.set(-0.35 * air + (a.hip[0] < -0.8 ? -1.2 : 0) + (pv > 0.6 ? 1.1 : 0), w.s * (0.42 + 0.3 * air), -a.lean + w.s * 0.35 * air, "YXZ");
      });
      // 皿の水: 残りの分だけ、水かさがある
      let lvT = plain ? 1 : (D.sara ?? 3) / 3,
        W = this.slosh;
      this.lv = damp(this.lv, lvT, 5, dt);
      let ax = clamp((this.neck.rotation.x + a.chest[0] + a.hip[0]) * 0.4, -0.5, 0.5),
        az = clamp((a.lean + a.head[2]) * 0.6, -0.5, 0.5);
      W.vx += ((-ax - W.x) * 60 - W.vx * 3.4) * dt;
      W.vz += ((-az - W.z) * 60 - W.vz * 3.4) * dt;
      W.x = clamp(W.x + W.vx * dt, -0.4, 0.4);
      W.z = clamp(W.z + W.vz * dt, -0.4, 0.4);
      let l = this.lv;
      this.water.visible = l > 0.04;
      this.water.position.y = 0.045 + 0.1 * l;
      this.water.scale.set(0.5 + 0.5 * l, 1, 0.5 + 0.5 * l);
      this.water.rotation.set(W.x * 0.5, T * 0.5, W.z * 0.5);
      let sw = this.sway[0].step(this.neck, dt, 0.05, 0.7),
        sc = this.sway[1].step(this.hip, dt, 0.08, 0.9);
      this.M.head.gu.uSw.value.set(sw.x, sw.y, sw.z, 0.04);
      this.M.cloth.gu.uSw.value.set(sc.x, sc.y, sc.z, 0.06);
      S.uTm.value = T;
      this.root.updateMatrixWorld(!0);
      this.arms.forEach((w, i) => this.hands[i].set(0, 0.35, 0.05).applyMatrix4(w.h.matrixWorld));
      this.mouth.set(0, 0.34, 1.0).applyMatrix4(this.head.matrixWorld);
      this.sara.set(0, 0.2, 0).applyMatrix4(this.dish.matrixWorld);
      this.fx.update(f, b, dt, st, t, this);
    }
    head3(t) {
      return t.set(0, 0.5, 0).applyMatrix4(this.neck.matrixWorld);
    }
  };
