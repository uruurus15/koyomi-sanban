/* 大天狗のかたちと動き。+z が前、x の負が右 */
var TG_REST = {
    by: 0,
    bz: 0,
    ay: 0, // 足もとからの高さ(登場のとき)
    hip: [0, 0, 0],
    chest: [0.06, -0.16, 0],
    head: [0, 0.14, 0],
    hr: [-0.92, 1.62, 0.66], // 右手: 錫杖
    sw: [-0.1, 1, 0.1],
    hl: [0.86, 1.5, 0.66], // 左手: 羽うちわ
    fd: [0.34, 0.84, 0.36],
    fr: [-0.38, 0, -0.26],
    fl: [0.38, 0, 0.3],
    wf: 0.2, // 翼のひらき
    ws: -0.35, // うしろ(-)・前(+)へのふり
    wu: 0, // もちあげ
    fp: 0, // はばたきの強さ
    spin: 0,
  },
  tgKeys = (...k) => keys(TG_REST, k),
  TG_HOVER = { fr: [-0.24, 0.1, -0.42], fl: [0.26, 0.3, -0.05], wf: 1, ws: -0.1, wu: 0.1, fp: 1, hip: [0.12, 0, 0] },
  TG_SLAMUP = { chest: [-0.28, -0.2, 0], hr: [-0.42, 2.85, 0.05], sw: [0.05, 0.55, -0.85], hl: [0.95, 2.1, 0.2], fd: [0.8, 0.6, -0.2], wf: 0.85, wu: 0.4, ws: -0.4, by: 0.06, fl: [0.42, 0, 0.5], fr: [-0.42, 0, -0.5], hip: [0, 0, 0] },
  TG_SLAM = { chest: [0.55, 0.12, 0], hip: [0.16, 0, 0], hr: [-0.16, 1.25, 1.32], sw: [0.04, -0.22, 1], hl: [1.05, 1.75, -0.35], fd: [0.7, 0.5, -0.6], wf: 0.75, wu: 0.5, ws: -0.7, by: -0.4, bz: 0.2, fr: [-0.45, 0, -0.75], fl: [0.45, 0, 0.75], head: [-0.4, 0, 0] },
  TG_FANUP = { chest: [-0.12, 0.85, 0], hip: [0, 0.25, 0], hl: [1.05, 2.55, -0.5], fd: [0.45, 0.72, -0.6], hr: [-0.7, 1.5, 0.95], wf: 0.7, wu: 0.25, ws: -0.7, fr: [-0.4, 0, 0.45], fl: [0.42, 0, -0.5], head: [0, -0.6, 0], by: -0.05 },
  TG_FANHIT = { chest: [0.28, -0.75, 0], hip: [0.08, -0.25, 0], hl: [-0.2, 1.55, 1.3], fd: [-0.62, 0.1, 0.78], hr: [-1.05, 1.5, 0.1], wf: 0.9, wu: 0, ws: 0.45, fr: [-0.42, 0, -0.55], fl: [0.42, 0, 0.6], head: [0, 0.6, 0], by: -0.22, bz: 0.2 },
  TG_FANBACK = { chest: [0.12, 0.75, 0], hip: [0.05, 0.2, 0], hl: [1.3, 1.75, 0.55], fd: [0.92, 0.25, 0.3], hr: [-0.7, 1.5, 0.9], wf: 1, wu: 0.1, ws: 0.4, head: [0, -0.6, 0], by: -0.2, bz: 0.15 },
  TG_CROUCH = { by: -0.62, chest: [0.42, 0, 0], hip: [0.2, 0, 0], head: [-0.45, 0, 0], hr: [-0.95, 1.25, 0.5], sw: [-0.35, 0.85, 0.3], hl: [0.95, 1.0, 0.45], fd: [0.8, 0.5, 0.2], wf: 0.55, wu: 0.75, ws: -0.55, fr: [-0.42, 0, -0.42], fl: [0.42, 0, 0.36] },
  TG_FUMI = { by: 0.1, chest: [0.22, 0, 0], hip: [-0.1, 0, 0], head: [0.35, 0, 0], hr: [-1.05, 2.15, 0.1], sw: [-0.6, 0.75, -0.2], hl: [1.1, 2.1, 0], fd: [0.7, 0.7, -0.2], fr: [-0.08, -0.12, 0.16], fl: [0.36, 0.95, 0.42], wf: 0.95, wu: 0.75, ws: -0.35 },
  TG_LAND = { by: -0.7, chest: [0.5, 0, 0], hip: [0.2, 0, 0], head: [-0.4, 0, 0], hr: [-1.05, 1.15, 0.35], sw: [-0.5, 0.75, 0.3], hl: [1.15, 1.2, 0.3], fd: [0.85, 0.4, 0.1], fr: [-0.3, 0, 0.12], fl: [0.52, 0, -0.35], wf: 0.95, wu: 0.35, ws: -0.4 },
  TG_GLIDE = { hip: [1.22, 0, 0], chest: [0.06, 0, 0], head: [-1.0, 0, 0], by: -0.35, bz: -0.3, hr: [-0.42, 1.35, 1.95], sw: [0.06, -0.02, 1], hl: [0.95, 1.5, 0.75], fd: [0.4, 0.15, -0.9], fr: [-0.24, 1.2, -1.7], fl: [0.24, 1.35, -1.6], wf: 1, ws: -0.45, wu: 0.05, fp: 0 },
  TG_ROAR = { chest: [-0.32, 0, 0], head: [-0.35, 0, 0], hr: [-1.25, 1.95, 0.25], sw: [-0.25, 1, 0.05], hl: [1.25, 1.95, 0.25], fd: [0.6, 0.8, 0], wf: 1.05, wu: 0.3, ws: 0.15, by: -0.1, fr: [-0.5, 0, -0.2], fl: [0.5, 0, 0.25] },
  TG_LIE = { hip: [-1.42, 0.12, 0], chest: [-0.05, 0, 0.08], by: -1.42, bz: -0.35, head: [0.2, 0.3, 0], hr: [-1.2, 0.36, -1.3], sw: [-0.4, 0.02, 0.9], hl: [1.25, 0.3, -1.2], fd: [0.8, 0.12, -0.5], fr: [-0.42, 0.1, 1.15], fl: [0.5, -0.02, 1.2], wf: 0.95, ws: 0.02, wu: 0.1 },
  TG_POSES = {
    shaku1: tgKeys(
      [0, {}],
      [22, { chest: [-0.05, -0.95, 0], hip: [0, -0.25, 0], hr: [-1.2, 1.9, -0.35], sw: [-0.5, 0.62, -0.62], head: [0, 0.8, 0], hl: [0.7, 1.7, 0.9], wf: 0.45, by: -0.06 }, "o"],
      [30, { chest: [-0.05, -1.05, 0] }],
      [36, { chest: [0.2, 0.75, 0], hip: [0.05, 0.25, 0], hr: [0.25, 1.4, 1.2], sw: [0.86, -0.1, 0.55], head: [0, -0.55, 0], hl: [1.1, 1.6, -0.2], fr: [-0.4, 0, 0.55], fl: [0.42, 0, -0.45], by: -0.2, bz: 0.2 }, "q"],
      [44, {}],
      [52, { chest: [0.05, 1.0, 0], hr: [0.55, 1.75, 0.75], sw: [0.9, 0.35, -0.2], by: -0.08 }, "o"],
      [61, { chest: [0.2, -0.8, 0], hip: [0.05, -0.25, 0], hr: [-0.95, 1.4, 0.95], sw: [-0.86, -0.12, 0.55], head: [0, 0.6, 0], hl: [0.7, 1.75, 0.7], fr: [-0.42, 0, -0.45], fl: [0.42, 0, 0.55], by: -0.2, bz: 0.35 }, "q"],
      [68, {}],
      [94, REST],
    ),
    shaku2: (T) => tgKeys([0, { chest: [0.2, -0.8, 0], hr: [-0.95, 1.4, 0.95], sw: [-0.86, -0.12, 0.55], hl: [0.7, 1.75, 0.7], by: -0.2, bz: 0.35 }], [20, TG_SLAMUP, "o"], [T - 7, { ...TG_SLAMUP, chest: [-0.36, -0.2, 0], by: 0.12 }], [T + 1, TG_SLAM, "i"], [T + 22, { ...TG_SLAM, by: -0.34 }], [T + 46, REST]),
    uchiwa: tgKeys([0, {}], [24, TG_FANUP, "o"], [37, { ...TG_FANUP, chest: [-0.18, 0.95, 0] }], [46, TG_FANHIT, "q"], [58, TG_FANHIT], [90, REST]),
    uchiwa2: tgKeys([0, TG_FANHIT], [14, { ...TG_FANHIT, chest: [0.2, -0.95, 0], hl: [-0.45, 1.9, 0.85], fd: [-0.8, 0.5, 0.1] }, "o"], [35, { ...TG_FANHIT, chest: [0.2, -1.02, 0], hl: [-0.5, 1.95, 0.75], fd: [-0.85, 0.5, -0.05] }], [47, TG_FANBACK, "q"], [60, TG_FANBACK], [90, REST]),
    crouch: tgKeys([0, {}], [14, TG_CROUCH, "o"], [18, { ...TG_CROUCH, by: -0.72 }]),
    rise: tgKeys([0, { ...TG_CROUCH }], [7, { ...TG_HOVER, wu: -0.55, ws: 0.1, chest: [0.1, 0, 0], head: [0.25, 0, 0], by: 0.1, fr: [-0.2, -0.1, -0.3], fl: [0.2, -0.05, -0.2] }, "q"], [20, { wu: 0.45, fp: 1 }]),
    fumi: (H) => tgKeys([0, TG_CROUCH], [6, { ...TG_FUMI, fr: [-0.25, 0.1, -0.2], fl: [0.28, 0.2, 0], wu: -0.5, wf: 1 }, "q"], [H * 0.55, TG_FUMI, "s"], [H - 3, { ...TG_FUMI, wu: 0.95 }], [H, TG_LAND, "i"], [H + 14, { ...TG_LAND, by: -0.6 }], [H + 44, REST]),
    tsubasa: tgKeys([0, {}], [22, { chest: [0.3, 0.3, 0], by: -0.35, wf: 0.6, ws: -1.1, wu: 0.3, hl: [0.5, 1.4, 0.9], hr: [-0.5, 1.5, 0.9], spin: 0.5 }, "o"], [36, { chest: [0.05, 0, 0], wf: 1.1, ws: 0.6, wu: 0, by: -0.2, hl: [1.2, 1.8, 0.3], hr: [-1.2, 1.7, 0.3], spin: -TAU }, "q"], [48, {}], [66, { ...TG_REST, spin: -TAU }]),
    jingle: tgKeys([0, {}], [14, { hr: [-0.62, 2.75, 0.35], sw: [-0.05, 1, 0.05], chest: [-0.2, -0.3, 0], head: [-0.3, 0.2, 0], hl: [0.95, 1.35, 0.4], wf: 0.7, wu: 0.3 }, "o"], [18, { hr: [-0.62, 2.35, 0.5], by: -0.1 }, "i"], [30, { hr: [-0.62, 2.6, 0.4], by: 0 }]),
    intro: tgKeys(
      [0, { ...TG_HOVER, ay: 5.2, wf: 1, wu: 0.5, fp: 1, chest: [0.15, 0, 0], head: [0.3, 0, 0] }],
      [34, { ay: 2.4, wu: 0.4 }],
      [46, { ...TG_LAND, ay: 0, fp: 0, wu: 0.7 }, "i"],
      [62, { ...TG_LAND, wf: 0.3, wu: 0.1, by: -0.75, head: [0.1, 0, 0] }],
      [92, { ...TG_REST, wf: 0.12, head: [0.18, 0, 0] }],
      [112, { ...TG_ROAR, by: 0.05 }, "q"],
      [138, TG_ROAR],
      [166, REST],
    ),
    down: tgKeys([0, {}], [8, { hip: [-0.5, 0.2, 0.1], chest: [-0.4, 0.2, 0], by: 0.25, hr: [-1.2, 2.2, -0.1], hl: [1.2, 2.2, -0.1], wf: 1, wu: 0.4, fr: [-0.4, 0.4, 0.7], fl: [0.4, 0.2, 0.5], head: [-0.4, 0, 0] }, "o"], [22, TG_LIE, "i"], [28, { ...TG_LIE, by: -1.36 }], [34, TG_LIE]),
    broke: tgKeys(
      [0, { hip: [-0.2, 0.2, 0.1], chest: [-0.35, 0.3, 0], head: [-0.4, 0.2, 0], hr: [-1.25, 1.7, 0], hl: [1.25, 1.9, 0], wf: 0.9, wu: 0.5, by: 0.05 }],
      [24, { ...TG_LAND, by: -0.85, hr: [-0.72, 1.35, 0.85], sw: [-0.05, 1, 0.05], wf: 0.35, wu: -0.1, head: [0.35, 0, 0] }, "o"],
      [58, { ...TG_LAND, by: -0.8, hr: [-0.72, 1.35, 0.85], sw: [-0.05, 1, 0.05], wf: 0.3, wu: -0.05, head: [0.4, 0, 0] }],
      [72, TG_ROAR, "q"],
      [108, TG_ROAR],
      [126, REST],
    ),
  },
  tgStyle = (kind, r, e) => ({
    r,
    ln: { skin: "#4c0c18", hair: "#5a5080", wing: "#0a0c20", cloth: "#5c3a34", haka: "#0c2a34", black: "#0c0818", gold: "#5a3208", red: "#3a0616", wood: "#240c14", fan: "#5a2c30" }[kind],
    st: { skin: [0.7, 0.42, 0.52], hair: [0.72, 0.68, 0.88], wing: [0.68, 0.7, 0.92], cloth: [0.76, 0.62, 0.68], haka: [0.46, 0.5, 0.68], black: [0.55, 0.5, 0.72], gold: [0.76, 0.48, 0.42], red: [0.62, 0.36, 0.52], wood: [0.6, 0.42, 0.55], fan: [0.76, 0.62, 0.72] }[kind],
    ...e,
  }),
  tgP = vec(),
  tgQ = vec(),
  tgE = vec(),
  tgH = vec(),
  tgA = vec(),
  tgF = vec(),
  tgT = vec(),
  tgN = vec(),
  tgPole = vec(),
  tgUp = vec(0, 1, 0.001),
  tgFwd = vec(0, 0, 1),
  tgM = new Matrix4(),
  tgB = new Matrix4(),
  tgQt = new Quaternion(),
  TenguModel = class {
    constructor(scene) {
      let S = (this.S = inkUniforms({ key: [-0.42, 0.78, 0.46], rim: "#ffe0a8", rimK: 0.85, line: 0.0165, sun: 0.26, inner: [0.34, 0.08, 0.05] })),
        T = tenguTex(),
        r = rng(33),
        M = (this.M = {});
      for (let k of ["body", "head", "wing"]) M[k] = inkMat(S, T.map);
      M.body.gu.uWv.value.set(0.03, 0.03);
      M.head.gu.uWv.value.set(0.05, 0.04);
      M.wing.gu.uWv.value.set(0.05, 0.05);
      this.root = node(scene);
      this.sc = node(this.root);
      this.sc.scale.setScalar(1.12);
      this.hip = node(this.sc, 0, 1.95, 0);
      this.chest = node(this.hip, 0, 0.12, 0);
      this.neck = node(this.chest, 0, 1.36, 0.06);
      this.neck.scale.setScalar(1.2);
      this.sway = new Sway();
      this.buildTorso(T, r);
      this.buildHead(T, r);
      this.buildLimbs(T, r);
      this.buildWings(T, r);
      this.buildArms(T, r);
      this.P = setPose({}, TG_REST);
      this.T = {};
      this.t = 0;
      this.ph = 0;
      this.fl = 0;
      this.last = vec();
      this.mouth = vec();
      this.hands = [vec(), vec()];
      this.fanTip = vec();
      this.cur = "";
    }
    buildTorso(T, r) {
      let b = new Builder(tgStyle("cloth", T.robe));
      // 胸
      b.tube(
        [
          [0, -0.12, 0],
          [0, 0.3, 0.01],
          [0, 0.72, 0.03],
          [0, 1.05, 0.02],
          [0, 1.3, 0],
          [0, 1.42, 0],
        ],
        [
          [0.44, 0.34],
          [0.47, 0.37],
          [0.6, 0.44],
          [0.62, 0.42],
          [0.36, 0.28],
          [0.18, 0.18],
        ],
        { r: T.chest, n: 18, m: 32, uv: (a, v, p) => [p[2] > 0 ? 0.5 + p[0] * 0.74 : p[0] > 0 ? 0.96 : 0.04, 1 - (p[1] + 0.12) / 1.5] },
      );
      b.tube([[0, 1.3, 0.02], [0, 1.5, 0.05]], [[0.2, 0.2], [0.19, 0.19]], tgStyle("skin", T.skin, { n: 3, m: 14 }));
      // 帯と、うしろの毛皮
      b.tube(Array.from({ length: 25 }, (_, k) => [sin((k / 24) * TAU) * 0.47, -0.06 + 0.02 * cos((k / 24) * TAU), cos((k / 24) * TAU) * 0.37]), [[0.075, 0.13], [0.075, 0.13]], tgStyle("black", T.black, { n: 32, m: 10, up: [0, 1, 0] }));
      ropeRing(b, (a, u, v) => [sin(a) * (0.55 + u), -0.04 + v + 0.02 * cos(a), cos(a) * (0.45 + u)], 0.035, 9, tgStyle("red", T.red, { lw: 0.6 }));
      // 結袈裟: 肩から帯へ下りる帯と、ぼんてん
      for (let s of [-1, 1]) {
        b.tube(
          [
            [s * 0.42, 1.2, -0.3],
            [s * 0.43, 1.33, -0.02],
            [s * 0.4, 1.08, 0.37],
            [s * 0.3, 0.72, 0.47],
            [s * 0.17, 0.36, 0.42],
            [s * 0.09, 0.02, 0.41],
          ],
          [
            [0.09, 0.03],
            [0.09, 0.03],
          ],
          { ...tgStyle("red", T.red), n: 26, m: 8, up: [0, 0.3, 1] },
        );
        for (let [x, y, z, R] of [
          [0.37, 0.98, 0.47, 0.155],
          [0.235, 0.54, 0.51, 0.145],
        ])
          b.ball(s * x, y, z, R, R, R * 0.92, tgStyle("cloth", T.pom, { ln: "#7a2410", n: 12, m: 18, f: (a, c, d) => 1 + 0.07 * sin(a * 11 + c * 7) * sin(d * 9 + c * 11), w: 0.1 }));
      }
      addMesh(b, this.M.body, this.chest);
      // 腰まわり: 袴のふくらみ、毛皮、帯のたれ
      let h = new Builder(tgStyle("haka", T.haka));
      h.tube(
        [
          [0, 0.14, 0],
          [0, -0.1, 0],
          [0, -0.34, 0],
          [0, -0.46, 0],
        ],
        [
          [0.45, 0.36],
          [0.52, 0.43],
          [0.5, 0.42],
          [0.2, 0.2],
        ],
        { n: 10, m: 28 },
      );
      for (let q of [0, 1])
      h.surf(
        10,
        10,
        (u, v) => {
          let x = (u - 0.5) * 2,
            w = 0.36 * (1 - 0.25 * v * v);
          return [x * w, 0.1 - v * 0.95 - 0.12 * (1 - x * x) * v * v, -0.4 - 0.1 * v - 0.08 * (1 - x * x) + 0.05 * sin(v * 5) + q * 0.03];
        },
        tgStyle("cloth", T.fur, { ln: "#4a2418", flip: !!q, lw: q ? 0 : 1, w: (u, v) => 0.05 + v * 0.3 }),
      );
      for (let s of [-1, 1])
        h.tube(
          [
            [s * 0.07, 0.04, 0.44],
            [s * 0.13, -0.24, 0.53],
            [s * 0.15, -0.62, 0.52],
          ],
          [
            [0.06, 0.03],
            [0.085, 0.022],
            [0.11, 0.018],
          ],
          tgStyle("black", T.black, { n: 8, m: 8, w: (u, v) => v * 0.4 }),
        );
      h.ball(0, 0.03, 0.49, 0.1, 0.085, 0.07, tgStyle("black", T.black, { n: 8, m: 12 }));
      // ほら貝
      h.at(-0.55, -0.14, 0.12, 0.3, -0.3, -0.7);
      h.tube([[0, 0.26, 0], [0, 0.05, 0], [0, -0.2, 0.02], [0.02, -0.34, 0.05]], [[0.02, 0.02], [0.1, 0.1], [0.155, 0.13], [0.09, 0.06]], tgStyle("cloth", T.robe, { ln: "#6a3a2c", n: 14, m: 14, shape: (a, f) => { let k = 1 + 0.12 * sin(a + f * 30); return [cos(a) * k, sin(a) * k]; } }));
      h.off();
      addMesh(h, this.M.body, this.hip);
    }
    buildHead(T, r) {
      let b = new Builder(tgStyle("skin", T.face)),
        F = (a, v, p) => [p[2] > -0.05 ? 0.5 + p[0] * 1.12 : 0.02, 0.5 - (p[1] - 0.33) * 1.02];
      b.ball(0, 0.34, 0.03, 0.39, 0.45, 0.4, { n: 22, m: 32, uv: F, f: (x, y, z) => 1 + 0.05 * max(0, z) * (y < -0.1 ? 1 : 0) - 0.05 * max(0, y) });
      // 頬骨と眉の峰
      for (let s of [-1, 1]) {
        b.at(s * 0.2, 0.24, 0.31, 0, s * 0.45, s * 0.3).ball(0, 0, 0, 0.13, 0.085, 0.095, { n: 8, m: 14, lw: 0.4, uv: () => [0.5 + s * 0.26, 0.55] }).off();
        b.at(s * 0.168, 0.445, 0.36, 0.1, s * 0.42, s * 0.46).ball(0, 0, 0, 0.185, 0.058, 0.085, { n: 8, m: 14, lw: 0.7, uv: (u, v) => [0.5 + s * 0.2, 0.3 + v * 0.06] }).off();
        b.at(s * 0.172, 0.385, 0.365, -0.02, s * 0.4, s * 0.24).ball(0, 0, 0, 0.115, 0.07, 0.05, tgStyle("black", T.eye, { n: 10, m: 18, b: 1.6, lw: 0.9 })).off();
        // 耳
        b.at(s * 0.385, 0.34, 0.0, 0, s * 0.5, -s * 0.5).plate([-0.05, -0.12, 0.06, -0.08, 0.1, 0.06, 0.05, 0.3, -0.03, 0.12, -0.08, 0], 0.07, tgStyle("skin", T.skin, { bulge: 0.4 })).off();
        // 小鼻
        b.ball(s * 0.085, 0.275, 0.45, 0.07, 0.06, 0.07, tgStyle("skin", T.nose, { n: 8, m: 10, lw: 0.6, uv: () => [0.2, 0.3] }));
      }
      // 長い鼻
      b.tube(
        [
          [0, 0.44, 0.3],
          [0, 0.36, 0.48],
          [0, 0.37, 0.76],
          [0, 0.42, 1.04],
          [0, 0.44, 1.13],
        ],
        [
          [0.05, 0.06],
          [0.115, 0.12],
          [0.092, 0.096],
          [0.1, 0.1],
          [0, 0],
        ],
        tgStyle("skin", T.nose, { n: 22, m: 16, up: [0, 1, 0], g: -0.4, uv: (a, v) => [0.5 - 0.42 * cos(a * TAU), v] }),
      );
      // 口: への字に牙
      b.at(0, 0.09, 0.365, 0.16, 0, 0).ball(0, 0, 0, 0.155, 0.065, 0.05, tgStyle("black", T.mouth, { n: 8, m: 16 })).off();
      for (let s of [-1, 1]) {
        tooth(b, [s * 0.1, 0.05, 0.4], [s * 0.115, 0.175, 0.43], 0.026, tgStyle("cloth", T.tooth, { lw: 0.6 }));
        for (let k = 0; k < 2; k++) b.ball(s * (0.025 + k * 0.045), 0.115 - k * 0.006, 0.41, 0.022, 0.022, 0.016, tgStyle("cloth", T.tooth, { n: 5, m: 8, lw: 0.4 }));
      }
      let H = (tex, e) => tgStyle("hair", tex, { n: 18, m: 7, lw: -0.85, ...e }),
        clump = (pts, w, d, tex, sw = 0.4) =>
          b.clump(
            pts,
            [
              [w * 0.55, d * 0.6],
              [w, d],
              [w * 0.7, d * 0.7],
              [0, 0],
            ],
            H(tex, { out: (p) => [p[0], (p[1] - 0.3) * 0.6, p[2]], w: (a, v) => v * v * sw }),
          );
      // 眉: 外へはねあがる
      for (let s of [-1, 1])
        for (let k = 0; k < 4; k++)
          b.clump(
            [
              [s * (0.045 + k * 0.045), 0.43 + k * 0.026, 0.45 - k * 0.018],
              [s * (0.21 + k * 0.05), 0.53 + k * 0.045, 0.425 - k * 0.04],
              [s * (0.4 + k * 0.05), 0.69 + k * 0.06, 0.27 - k * 0.05],
            ],
            [[0.035, 0.035], [0.066, 0.05], [0, 0]],
            H(T.hair, { n: 7, out: () => [0, 0.5, 1], w: (a, v) => v * 0.15 }),
          );
      // 口ひげ
      for (let s of [-1, 1])
        for (let k = 0; k < 4; k++)
          b.clump(
            [
              [s * 0.03, 0.225 - k * 0.012, 0.43 + 0.012 * k],
              [s * (0.17 + k * 0.02), 0.19 - k * 0.035, 0.45 - k * 0.012],
              [s * (0.33 - k * 0.02), 0.06 - k * 0.08, 0.36],
              [s * (0.45 - k * 0.05), 0.06 - k * 0.17, 0.27 + k * 0.03],
            ],
            [[0.035, 0.035], [0.065, 0.055], [0.045, 0.04], [0, 0]],
            H(k % 2 ? T.hairD : T.hair, { out: () => [s * 0.2, 0.3, 1], w: (a, v) => v * v * 0.5 }),
          );
      // あごひげ: 胸へ長く
      for (let row = 0; row < 3; row++)
        for (let k = 0; k < 7; k++) {
          let u = (k + (row % 2) * 0.5) / 6.5 - 0.5,
            x = u * 0.62,
            l = (1.0 - abs(u) * 0.9) * (0.78 + row * 0.12) * (0.9 + r() * 0.2),
            z = 0.33 - abs(u) * 0.24 + (2 - row) * 0.035 - 0.05;
          clump(
            [
              [x * 0.95, 0.05 - row * 0.02, z],
              [x * 1.12, -0.12 - row * 0.02, z + 0.1],
              [x * 1.0, -0.1 - l * 0.55, z + 0.13],
              [x * 0.55, -0.1 - l, z + 0.1 + r() * 0.05],
            ],
            0.1,
            0.06,
            (row + k) % 3 ? T.hair : T.hairD,
            0.7,
          );
        }
      // もみあげと、うしろへ流れる蓬髪。太い束の上に、細い束をかさねる
      for (let row = 0; row < 5; row++) {
        let n = [11, 13, 14, 13, 17][row],
          thin = row === 4;
        for (let k = 0; k < n; k++) {
          let a = ((k + (row % 2) * 0.5) / (n - 1) - 0.5) * 4.3 + PI,
            el = [0.95, 0.6, 0.2, -0.15, 0.75][row],
            c = cos(el),
            sx = sin(a) * c,
            sz = cos(a) * c;
          if (sz > 0.55) continue;
          let R = 0.4,
            L = (thin ? 1.05 : 0.55 + row * 0.2) * (0.85 + r() * 0.45),
            x = sx * R,
            y = 0.36 + sin(el) * 0.45,
            z = 0.02 + sz * R,
            j = (r() - 0.5) * 0.2,
            o = (thin ? 1.95 : 1.62) + r() * 0.42, // 外へのはね
            up = (thin ? 0.17 : 0.07) + r() * 0.1;
          clump(
            [
              [x * 0.9, y - 0.02, z * 0.9],
              [x * lerp(1, o, 0.5) + j * 0.2, y + up, z * lerp(1, o, 0.42) - 0.04],
              [x * o * 0.97 + j * 0.6, y + up * 0.2 - L * 0.16, z * o * 0.88 - 0.14],
              [x * o + j, y - L * 0.5, z * o * 0.95 - 0.24],
              [x * (o + 0.12) + j * 1.4, y - L * 0.8, z * (o + 0.06) - 0.28],
              [x * (o + 0.5) + j * 2, y - L, z * (o + 0.25) - 0.4 - r() * 0.2],
            ],
            thin ? 0.075 : 0.135,
            thin ? 0.055 : 0.085,
            (row + k) % 3 ? T.hair : T.hairD,
            0.7,
          );
        }
      }
      // 額ぎわの、短くたちあがる毛
      for (let k = 0; k < 9; k++) {
        let a = (k / 8 - 0.5) * 2.7,
          x = sin(a) * 0.33;
        clump(
          [
            [x, 0.66 - abs(a) * 0.05, cos(a) * 0.3],
            [x * 1.3, 0.84 - abs(a) * 0.05, cos(a) * 0.22 - 0.05],
            [x * 1.7, 0.86 - abs(a) * 0.12, -0.12 + cos(a) * 0.1],
            [x * 2, 0.74 - abs(a) * 0.16, -0.36],
          ],
          0.12,
          0.07,
          k % 2 ? T.hair : T.hairD,
          0.25,
        );
      }
      // 頭襟とひも
      b.at(0, 0.735, 0.3, 0.62, 0, 0);
      lathe(b, 0, 0, 0, [[0.155, -0.03], [0.165, 0], [0.165, 0.03], [0.13, 0.14], [0.075, 0.2], [0, 0.215]], tgStyle("black", T.black, { m: 12, st: [0.55, 0.5, 0.72] }));
      b.tube(Array.from({ length: 13 }, (_, k) => [sin((k / 12) * TAU) * 0.166, 0.005, cos((k / 12) * TAU) * 0.166]), 0.022, tgStyle("gold", T.gold, { n: 24, m: 7, g: -1, lw: 0.6 }));
      b.ball(0, 0.11, 0.115, 0.04, 0.04, 0.03, tgStyle("gold", T.gold, { n: 7, m: 10, g: -1, lw: 0.6 }));
      b.off();
      for (let s of [-1, 1])
        b.tube([[s * 0.13, 0.71, 0.37], [s * 0.35, 0.56, 0.26], [s * 0.43, 0.3, 0.13], [s * 0.36, 0, 0.2], [s * 0.2, -0.13, 0.32]], 0.022, tgStyle("red", T.red, { n: 14, m: 7, lw: 0.6 }));
      this.head = node(this.neck, 0, 0.02, 0.02);
      addMesh(b, this.M.head, this.head);
    }
    buildLimbs(T, r) {
      this.legs = [-1, 1].map((s) => {
        let u = node(this.sc),
          l = node(this.sc),
          f = node(this.sc),
          b = new Builder(tgStyle("haka", T.haka));
        b.tube(
          [
            [0, 0.12, 0],
            [0, -0.25, 0.01],
            [0, -0.6, 0.02],
            [0, -0.82, 0.01],
            [0, -0.92, 0],
          ],
          [
            [0.26, 0.29],
            [0.33, 0.36],
            [0.35, 0.37],
            [0.26, 0.27],
            [0.15, 0.15],
          ],
          { n: 18, m: 24, shape: (a, f) => { let k = 1 + 0.05 * sin(a * 7 + s) * smooth(f * 2); return [cos(a) * k, sin(a) * k]; } },
        );
        addMesh(b, this.M.body, u);
        let c = new Builder(tgStyle("black", T.black));
        c.tube(
          [
            [0, 0.06, 0],
            [0, -0.2, -0.02],
            [0, -0.5, 0],
            [0, -0.82, 0],
          ],
          [
            [0.16, 0.17],
            [0.18, 0.2],
            [0.14, 0.15],
            [0.115, 0.12],
          ],
          { n: 12, m: 16 },
        );
        for (let y of [-0.06, -0.36, -0.68]) {
          let R = y > -0.2 ? 0.19 : y > -0.5 ? 0.172 : 0.135;
          c.tube(Array.from({ length: 13 }, (_, k) => [sin((k / 12) * TAU) * R, y, cos((k / 12) * TAU) * R * 1.06]), 0.024, tgStyle("red", T.red, { n: 20, m: 6, lw: 0.6 }));
        }
        addMesh(c, this.M.body, l);
        // 足袋と一本歯の下駄
        let g = new Builder(tgStyle("cloth", T.robe));
        g.ball(0, 0.36, 0.08, 0.125, 0.095, 0.24, { n: 10, m: 16 });
        g.ball(0, 0.42, -0.04, 0.115, 0.12, 0.13, { n: 8, m: 14 });
        g.at(0, 0.265, 0.05, PI / 2).plate([-0.13, -0.27, 0.13, -0.27, 0.165, -0.1, 0.165, 0.18, 0.13, 0.31, -0.13, 0.31, -0.165, 0.18, -0.165, -0.1], 0.075, tgStyle("red", T.geta, { bulge: 0.1 })).off();
        beam(g, [[0, 0.25, 0.02], [0, 0.0, 0.02]], [0.13, 0.17][0] * 1.1, 0.055, tgStyle("red", T.geta, { up: [0, 0, 1], m: 12 }));
        for (let q of [-1, 1]) g.tube([[0, 0.3, 0.27], [q * 0.08, 0.45, 0.15], [q * 0.15, 0.31, -0.02]], 0.028, tgStyle("gold", T.gold, { n: 10, m: 7, lw: 0.6 }));
        addMesh(g, this.M.body, f);
        return { s, u, l, f };
      });
    }
    buildWings(T, r) {
      // x: 外へ、-y: 羽根のたれる向き
      let feather = (b, s, x, y, z, rot, L, W, tex, cv = 0.06) => {
        let R = [],
          Q = [],
          n = 7;
        for (let k = 0; k <= n; k++) {
          let t = k / n,
            w = W * [0.35, 0.8, 0.96, 1, 1, 0.94, 0.72, 0.1][k],
            c = cv * L * t * t;
          R.push([w + c, -L * t]);
          k < n && Q.push([-w * 0.94 + c, -L * t * 0.99]);
        }
        b.at(s * x, y, z, 0, 0, s * rot, [s, 1, 1])
          .plate([...Q, ...R.reverse()].flat(), 0.034, tgStyle("wing", tex, { bulge: 0.5, rings: 2, uv: undefined }))
          .off();
      };
      let boneTube = (b, s, L, a, c) => {
        b.tube([[-0.05 * s, 0, 0], [s * L * 0.5, 0.03, 0], [s * L, 0, 0]], [[a, a * 0.9], [(a + c) / 2, (a + c) * 0.42], [c, c * 0.9]], tgStyle("wing", T.cov, { n: 8, m: 12, up: [0, 1, 0] }));
        b.ball(s * L, 0, 0, c * 1.02, c, c * 0.95, tgStyle("wing", T.cov, { n: 8, m: 10 }));
      };
      this.wings = [-1, 1].map((s) => {
        let root = node(this.chest, s * 0.24, 0.98, -0.38),
          u = node(root),
          l = node(u, s * 0.92, 0, -0.03),
          h = node(l, s * 1.1, 0, -0.03),
          A = new Builder(),
          B = new Builder(),
          C = new Builder();
        boneTube(A, s, 0.92, 0.15, 0.115);
        for (let k = 0; k < 6; k++) {
          let t = k / 5;
          feather(A, s, 0.08 + t * 0.82, -0.04, -0.03 - (k % 2) * 0.018, -0.1 + t * 0.12, 1.0 + t * 0.32, 0.135, T.sec, 0.05);
          feather(A, s, 0.08 + t * 0.8, 0, 0.045 + (k % 2) * 0.012, -0.06 + t * 0.12, 0.56 + t * 0.1, 0.12, T.cov, 0.05);
          feather(A, s, 0.1 + t * 0.78, 0.05, 0.1 + (k % 2) * 0.012, t * 0.1, 0.28, 0.1, T.cov2, 0.05);
        }
        boneTube(B, s, 1.1, 0.115, 0.095);
        for (let k = 0; k < 9; k++) {
          let t = k / 8;
          feather(B, s, 0.02 + t * 1.08, -0.03, -0.035 - (k % 2) * 0.018, 0.06 + t * 0.24, 1.34 + 0.14 * sin(t * PI), 0.135, T.sec, 0.07);
          feather(B, s, 0.02 + t * 1.06, 0, 0.04 + (k % 2) * 0.012, 0.08 + t * 0.22, 0.68, 0.12, T.cov, 0.06);
          feather(B, s, 0.03 + t * 1.03, 0.045, 0.085 + (k % 2) * 0.012, 0.1 + t * 0.2, 0.33, 0.1, T.cov2, 0.05);
        }
        boneTube(C, s, 0.66, 0.095, 0.05);
        for (let k = 0; k < 9; k++) {
          let t = k / 8,
            x = 0.02 + t * 0.62;
          feather(C, s, x, -0.02, -0.035 - (k % 2) * 0.018 - t * 0.02, 0.32 + t * 1.12, 1.5 + 0.62 * sin(t * 2.4), 0.13 - t * 0.02, T.pri, 0.05);
          k < 8 && feather(C, s, x, 0.0, 0.035 + (k % 2) * 0.012, 0.32 + t * 1.1, 0.8, 0.11, T.cov, 0.05);
          k < 7 && feather(C, s, x, 0.03, 0.07 + (k % 2) * 0.012, 0.34 + t * 1.05, 0.38, 0.085, T.cov2, 0.04);
        }
        for (let [b, n] of [
          [A, u],
          [B, l],
          [C, h],
        ])
          addMesh(b, this.M.wing, n);
        return { s, root, u, l, h };
      });
    }
    buildArms(T, r) {
      this.arms = [-1, 1].map((s) => {
        let u = node(this.sc),
          l = node(this.sc),
          h = node(this.sc),
          b = new Builder(tgStyle("cloth", T.robe));
        // ひじで広がる袖
        b.ball(0, -0.02, 0, 0.23, 0.22, 0.24, { n: 10, m: 16 });
        b.tube(
          [
            [0, 0.05, 0],
            [0, -0.3, 0],
            [0, -0.62, -0.03],
            [0, -0.84, -0.06],
          ],
          [
            [0.21, 0.22],
            [0.2, 0.22],
            [0.25, 0.29],
            [0.29, 0.36],
          ],
          { n: 12, m: 20, w: (a, v) => v * v * 0.12, shape: (a, f) => { let k = 1 + 0.06 * sin(a * 5) * f; return [cos(a) * k, sin(a) * k]; } },
        );
        b.tube([[0, -0.845, -0.06], [0, -0.7, -0.04]], [[0.285, 0.355], [0.16, 0.18]], tgStyle("black", T.black, { n: 3, m: 20, lw: 0 }));
        b.tube(Array.from({ length: 17 }, (_, k) => [cos((k / 16) * TAU) * 0.29, -0.84, -0.06 + sin((k / 16) * TAU) * 0.36]), 0.026, tgStyle("red", T.red, { n: 30, m: 6, lw: 0.6 }));
        b.tube([[0, -0.45, 0], [0, -0.84, 0]], [[0.12, 0.13], [0.13, 0.13]], tgStyle("skin", T.skin, { n: 5, m: 12 }));
        addMesh(b, this.M.body, u);
        let c = new Builder(tgStyle("skin", T.skin));
        c.ball(0, 0, 0, 0.13, 0.13, 0.135, { n: 8, m: 12 });
        c.tube([[0, 0.04, 0], [0, -0.2, 0.01], [0, -0.42, 0], [0, -0.74, 0]], [[0.125, 0.13], [0.16, 0.165], [0.125, 0.13], [0.085, 0.09]], { n: 12, m: 16 });
        c.tube([[0, -0.36, 0], [0, -0.55, 0], [0, -0.75, 0]], [[0.15, 0.155], [0.128, 0.132], [0.112, 0.116]], tgStyle("black", T.black, { n: 8, m: 14 }));
        for (let y of [-0.37, -0.73]) c.tube(Array.from({ length: 13 }, (_, k) => [sin((k / 12) * TAU) * (y > -0.5 ? 0.15 : 0.115), y, cos((k / 12) * TAU) * (y > -0.5 ? 0.155 : 0.118)]), 0.02, tgStyle("gold", T.gold, { n: 20, m: 6, g: -1, lw: 0.6 }));
        addMesh(c, this.M.body, l);
        // にぎった手。柄は y 軸
        let g = new Builder(tgStyle("skin", T.skin));
        g.ball(0, 0, -0.045, 0.085, 0.13, 0.085, { n: 8, m: 12 });
        for (let k = 0; k < 4; k++) {
          let y = (k - 1.5) * 0.066;
          g.tube(
            Array.from({ length: 7 }, (_, j) => {
              let q = 2.3 - (j / 6) * 4.0;
              return [s * sin(q) * 0.09, y, cos(q) * 0.09 + 0.005];
            }),
            [[0.042, 0.038], [0.04, 0.036], [0.034, 0.032]],
            { n: 10, m: 8, lw: 0.8 },
          );
        }
        g.tube([[-s * 0.07, 0.1, -0.05], [-s * 0.08, 0.13, 0.03], [s * 0.0, 0.135, 0.09]], [[0.045, 0.042], [0.042, 0.04], [0.03, 0.03]], { n: 8, m: 8, lw: 0.8 });
        addMesh(g, this.M.body, h);
        return { s, u, l, h };
      });
      // 錫杖
      let k = new Builder(tgStyle("wood", T.wood)),
        G = tgStyle("gold", T.gold, { g: -1 });
      k.at(0, -0.34, 0);
      k.tube([[0, -1.5, 0], [0, 0.2, 0], [0, 1.8, 0]], [[0.045, 0.045], [0.042, 0.042]], { n: 12, m: 10 });
      k.tube([[0, -1.42, 0], [0, -1.56, 0], [0, -1.78, 0]], [[0.06, 0.06], [0.055, 0.055], [0, 0]], { ...G, n: 6, m: 10 });
      for (let y of [-0.9, -0.55, 0.55, 1.1, 1.7]) k.tube([[0, y, 0], [0, y + 0.07, 0]], 0.056, { ...G, n: 2, m: 10, lw: 0.6 });
      let ring = (a) => [sin(a) * 0.3 * (1 - 0.18 * cos(a)), 2.18 - cos(a) * 0.38 + 0.04 * max(0, -cos(a)) ** 6, 0];
      k.tube(Array.from({ length: 25 }, (_, j) => ring((j / 24) * TAU)), 0.045, { ...G, n: 48, m: 10 });
      k.tube([[0, 1.75, 0], [0, 1.95, 0], [0, 2.18, 0], [0, 2.36, 0]], [[0.065, 0.065], [0.09, 0.09], [0.035, 0.035], [0, 0]], { ...G, n: 12, m: 12 });
      k.tube([[0, 2.54, 0], [0, 2.66, 0], [0, 2.9, 0]], [[0.07, 0.07], [0.075, 0.05], [0, 0]], { ...G, n: 8, m: 10 });
      k.off();
      addMesh(k, this.M.body, (this.staff = node(this.sc)));
      this.jing = [];
      for (let s of [-1, 1])
        for (let j = 0; j < 3; j++) {
          let c = ring(s * (0.95 + j * 0.42)),
            n = node(this.staff, c[0], c[1] - 0.34, 0),
            g = new Builder(G);
          g.tube(Array.from({ length: 15 }, (_, q) => [0, -0.1 + cos((q / 14) * TAU) * 0.115, sin((q / 14) * TAU) * 0.115]), 0.022, { n: 22, m: 7, lw: 0.6, up: [1, 0, 0] });
          addMesh(g, this.M.body, n);
          this.jing.push(n);
        }
      // 羽うちわ
      let f = new Builder(tgStyle("fan", T.fan));
      f.tube([[0, -0.34, 0], [0, 0, 0], [0, 0.34, 0]], [[0.04, 0.04], [0.036, 0.036], [0.05, 0.04]], tgStyle("wood", T.wood, { n: 8, m: 10 }));
      f.tube([[0, -0.32, 0], [0, -0.4, 0]], [[0.055, 0.055], [0.03, 0.03]], { ...G, n: 4, m: 10 });
      for (let j = 0; j < 11; j++) {
        let q = (j - 5) / 5,
          a = q * 1.42,
          L = 1.18 - 0.34 * abs(q) ** 1.6,
          P = [];
        for (let m = 0; m <= 7; m++) P.push([0.15 * [0.22, 0.5, 0.78, 0.98, 1.05, 1, 0.74, 0.08][m], L * (m / 7)]);
        let O = [...P.map(([x, y]) => [x, y]), ...P.slice(0, 7).reverse().map(([x, y]) => [-x, y])];
        f.at(-sin(a) * 0.05, 0.28 + cos(a) * 0.03, (j % 2 ? 0.02 : -0.02) + (1 - abs(q)) * 0.012, 0, 0, a)
          .plate(O.flat(), 0.03, { bulge: 0.5, rings: 2, uv: (d, v, p) => { let c = cos(-a), s = sin(-a), x = p[0] + sin(a) * 0.05, y = p[1] - 0.28 - cos(a) * 0.03; return [0.5 + (x * c - y * s) / 0.34, (x * s + y * c) / L]; } })
          .off();
      }
      for (let z of [0.045, -0.045]) f.ball(0, 0.36, z, 0.15, 0.13, 0.045, { ...G, n: 8, m: 18 });
      for (let z of [0.08, -0.08]) f.ball(0, 0.36, z, 0.07, 0.065, 0.025, tgStyle("red", T.red, { n: 7, m: 12, lw: 0.6 }));
      f.tube([[0, -0.38, 0], [0.02, -0.46, 0.01], [0.03, -0.54, 0.02], [0.02, -0.72, 0.02]], [[0.012, 0.012], [0.02, 0.02], [0.045, 0.045], [0.055, 0.05]], tgStyle("red", T.red, { n: 7, m: 9, w: (a, v) => v * 0.3 }));
      addMesh(f, this.M.body, (this.fan = node(this.sc)));
    }
    update(f, b, dt, st = b.st, r = b.t) {
      this.t += dt;
      let o = this.T,
        a = this.P,
        mv = b.mv,
        id = st === "move" && mv ? mv.id : "",
        d = mv ? mv.d || {} : {},
        fr = dt * 60,
        k = 0.45,
        t = r,
        K = TG_POSES,
        S = this.S,
        shake = 0,
        spin = null;
      setPose(o, TG_REST);
      let vx = (b.x - this.last.x) / max(dt, 0.004),
        vz = (b.z - this.last.z) / max(dt, 0.004);
      this.last.set(b.x, 0, b.z);
      hypot(vx, vz) > 80 && (vx = vz = 0);
      let sn = sin(b.dir),
        cs = cos(b.dir),
        fwd = vx * sn + vz * cs,
        side = vx * cs - vz * sn;
      this.sp = damp(this.sp || 0, hypot(fwd, side), 12, dt);
      this.sd = damp(this.sd || 0, side, 9, dt);
      if (st === "intro") (sample(o, K.intro, t), (k = 0.6));
      else if (st === "dead") (sample(o, K.down, t), (k = 0.3));
      else if (st === "down") {
        sample(o, K.down, t);
        o.wu += sin(this.t * 9) * 0.08;
        b.downT - t < 22 && setPose(o, { ...TG_REST, by: -0.3 });
      } else if (st === "break") (sample(o, K.broke, t), t > 70 && t < 112 && (shake = 1));
      else if (id === "shaku") t < 68 ? sample(o, K.shaku1, t) : d.end ? sample(o, this.memo("s2" + d.T, () => K.shaku2(d.T - 68)), t - 68) : sample(o, K.shaku1, t);
      else if (id === "uchiwa") t < 58 || d.n < 2 ? sample(o, K.uchiwa, t) : sample(o, K.uchiwa2, t - 44);
      else if (id === "hane") {
        let q = (t - 40) / d.P,
          c = q - floor(q),
          up = floor(q) % 2 === 0;
        setPose(o, TG_HOVER);
        if (t < 40 + (d.n - 0.4) * d.P) {
          // 羽うちわを左右にふって投げる
          let g = t < 40 ? 0 : c < 0.3 ? 1 : 1 - smooth((c - 0.3) / 0.6);
          setPose(o, t < 40 ? { ...TG_HOVER, hl: TG_FANUP.hl, fd: TG_FANUP.fd, chest: [-0.05, 0.6, 0] } : up ? { hl: TG_FANHIT.hl, fd: TG_FANHIT.fd, chest: [0.15, -0.5, 0] } : { hl: TG_FANBACK.hl, fd: TG_FANBACK.fd, chest: [0.1, 0.55, 0] });
          o.ws = -0.35 + g * 0.8;
        }
        k = 0.35;
        t > 40 + d.n * d.P && sample(o, tgLand, t - 40 - d.n * d.P);
      } else if (id === "kakko") {
        let E = d.E;
        if (d.run === 0) t < 18 ? sample(o, K.crouch, t) : sample(o, K.rise, t - 18);
        else if (d.run === 1) {
          let q = t - (46 + d.k * d.P) - (d.W - 9);
          setPose(o, q > -2 ? TG_GLIDE : { ...TG_HOVER, hip: [0.5, 0, 0], chest: [0.1, 0, 0], head: [-0.2, 0, 0], hr: [-0.75, 1.9, 0.9], sw: [-0.3, 0.55, 0.75], fr: [-0.2, 0.2, -0.75], fl: [0.24, 0.35, -0.6] });
          k = 0.25;
        } else if (d.run === 2) (setPose(o, TG_GLIDE), (k = 0.5));
        else if (d.run === 3) (setPose(o, { ...TG_HOVER, hip: [0.25, 0, 0], chest: [-0.2, 0, 0], fr: [-0.2, 0.1, -0.8], fl: [0.24, 0.25, -0.6] }), (k = 0.2));
        else sample(o, this.memo("f40", () => K.fumi(40)), t - E);
      } else if (id === "geta") {
        if (d.k < 0) sample(o, K.crouch, t);
        else {
          let q = t - 20 - d.k * d.P;
          sample(o, this.memo("f" + d.H, () => K.fumi(d.H)), q);
          d.k < d.n - 1 && q > d.H + 6 && setPose(o, TG_CROUCH);
        }
        k = 0.55;
      } else if (id === "tsubasa") (sample(o, K.tsubasa, t), (spin = o.spin), (k = 0.6));
      else if (id === "tsubute") {
        sample(o, K.jingle, t);
        if (t > 26 && t < d.E) {
          // うちわで空をあおぎ、石を落とす。三つごとに、大きくふりおろす
          let P = (d.P || 13) * 3,
            c = (((t - 34) % P) + P) % P;
          setPose(o, c < 6 ? { hl: [0.35, 1.5, 1.15], fd: [-0.2, -0.25, 1], chest: [0.3, -0.35, 0], head: [-0.2, 0.3, 0], hip: [0.1, -0.1, 0], by: -0.24, wf: 0.95, wu: -0.1, ws: 0.3 } : c < P - 12 ? { hl: [0.6, 1.75, 0.95], fd: [0.1, 0.4, 0.9], chest: [0.16, -0.2, 0], head: [-0.12, 0.15, 0], by: -0.14, wf: 0.8, wu: 0.2, ws: 0 } : { hl: [0.95, 2.75, -0.15], fd: [0.35, 0.9, -0.35], chest: [-0.22, 0.35, 0], head: [-0.2, -0.3, 0], by: 0.05, wf: 0.95, wu: 0.6, ws: -0.4 });
          o.hr = [-0.8, 1.95 + 0.06 * sin(t * 0.55), 0.6];
          k = c < 6 ? 0.55 : 0.2;
        }
      } else if (id === "kamikaze") {
        setPose(o, TG_HOVER);
        let q = t * 0.13;
        if (t < d.B - 14) {
          // うちわで風をまわす
          setPose(o, { chest: [-0.08, sin(q) * 0.3, 0], hl: [0.65 + sin(q) * 0.5, 2.55, 0.35 + cos(q) * 0.5], fd: [0.3 + sin(q) * 0.6, 0.75, cos(q) * 0.6], hr: [-1.05, 2.0, 0.2], sw: [-0.3, 1, 0], head: [0.1, 0, 0] });
          t > d.A && (o.ws = -0.2 + 0.25 * sin(this.t * 7));
        } else if (t < d.B) setPose(o, { chest: [0.5, 0, 0], hip: [0.35, 0, 0], hl: [0.5, 1.7, 0.9], fd: [-0.3, 0.6, 0.6], hr: [-0.5, 1.7, 0.9], sw: [0.35, 0.8, 0.3], fr: [-0.24, 0.8, 0.2], fl: [0.24, 0.7, 0.3], wf: 0.45, ws: 0.9, fp: 0, head: [0.2, 0, 0] });
        else if (t < d.C + 14) setPose(o, { ...TG_ROAR, fr: [-0.4, 0.05, -0.3], fl: [0.4, 0.2, 0], ws: t > d.C - 12 ? 0.7 : 0.1 });
        else sample(o, tgLand, t - d.C - 10);
        k = 0.3;
      } else {
        // 歩み。速いときは翼をひらいて、すべるように
        let m = min(1, this.sp / 2.6);
        if (m > 0.08) {
          this.ph += fr * (0.075 + this.sp * 0.018);
          let w = this.ph,
            z = fwd / max(this.sp, 0.1),
            x = side / max(this.sp, 0.1),
            leg = (q) => [max(0, sin(q)) * 0.3 * m, cos(q) * 0.55 * m];
          let [y1, s1] = leg(w),
            [y2, s2] = leg(w + PI);
          o.fr = [-0.36 + s1 * x * 0.8, y1, s1 * z - 0.05];
          o.fl = [0.36 + s2 * x * 0.8, y2, s2 * z + 0.05];
          o.by = -0.08 + abs(sin(w)) * 0.08 * m;
          o.chest = [0.06 + 0.1 * z * m, -0.16 + sin(w) * 0.09, -x * 0.08 * m];
          o.hr = [-0.92, 1.62 + 0.06 * sin(w), 0.66 + 0.08 * cos(w)];
          o.wf = 0.2 + 0.12 * m;
          o.ws = -0.35 - 0.1 * m;
        } else {
          o.by = sin(this.t * 1.9) * 0.025 - 0.03;
          o.wf = 0.2 + 0.03 * sin(this.t * 1.9 - 0.6);
          o.hl = [0.86, 1.5 + 0.03 * sin(this.t * 1.9), 0.66];
        }
        k = 0.18;
      }
      id !== this.cur && ((this.cur = id), abs(a.spin) > 3 && (a.spin += a.spin > 0 ? -TAU : TAU));
      mixPose(a, o, 1 - Math.pow(1 - k, fr));
      spin === null && (a.spin = 0);
      let dis = (S.uDis.value = st === "dead" ? clamp((t - 56) / 104) : 0),
        vis = b.vis ?? 1;
      S.uFade.value = vis;
      this.root.visible = vis > 0.02 && dis < 1;
      this.root.position.set(b.x, (b.y || 0) + a.ay * 1.12, b.z);
      this.root.rotation.set(0, b.dir + a.spin, clamp(-this.sd * 0.012, -0.22, 0.22) * (b.air ? 1.5 : 0.3));
      this.hip.position.set(0, 1.95 + a.by + (b.y > 0.6 ? 0.06 * sin(this.fl - 0.5) * a.fp : 0), a.bz);
      this.hip.rotation.set(...a.hip);
      this.chest.rotation.set(...a.chest);
      this.neck.rotation.set(a.head[0] - a.chest[0] * 0.55, a.head[1], a.head[2]);
      if (shake) ((this.neck.rotation.y += sin(this.t * 41) * 0.035 * shake), (this.neck.rotation.x += sin(this.t * 33) * 0.03 * shake));
      // 翼。骨をひらき、羽ばたきは先へいくほど遅れる
      this.fl += dt * (a.fp > 0.3 ? 11.5 : 3);
      let wf = a.wf,
        FA = a.fp;
      for (let w of this.wings) {
        let s = w.s,
          q = sin(this.fl) * 0.5 * FA,
          q2 = sin(this.fl - 0.9) * 0.42 * FA,
          q3 = sin(this.fl - 1.7) * 0.4 * FA,
          br = sin(this.t * 1.9 + 0.4) * 0.03;
        w.root.rotation.set(0.12, -s * a.ws + s * q * 0.25, s * (a.wu + q));
        w.u.rotation.z = s * lerp(1.12, 0.42, wf);
        w.l.rotation.z = s * (lerp(-2.5, -0.22, smooth(wf)) + q2 + br);
        w.l.rotation.y = -s * lerp(0.22, 0.05, wf);
        w.h.rotation.z = s * (lerp(-0.5, -0.05, smooth(wf)) + q3 + br);
      }
      this.root.updateMatrixWorld(!0);
      tgM.copy(this.sc.matrixWorld).invert();
      // 腕と持ちもの
      this.arms.forEach((w, i) => {
        tgP.set(w.s * 0.58, 1.02, 0.02).applyMatrix4(this.chest.matrixWorld).applyMatrix4(tgM);
        let H = i ? a.hl : a.hr;
        tgQ.set(H[0], H[1] + 0.42 * smooth((H[1] - 0.5) / 0.8) + a.by * 0.5, H[2] + a.bz * 0.6);
        tgPole.set(w.s * 0.8, -0.8, -0.35);
        ik2(tgP, tgQ, 0.8, 0.76, tgPole, tgE);
        aimBone(w.u, tgP, tgE, tgFwd);
        aimBone(w.l, tgE, tgQ, tgFwd);
        w.h.position.copy(tgQ);
        tgA.set(...(i ? a.fd : a.sw)).normalize();
        tgT.subVectors(tgQ, tgE).normalize();
        tgT.addScaledVector(tgA, -tgT.dot(tgA));
        tgT.lengthSq() < 0.01 && tgT.set(0, 0, 1).addScaledVector(tgA, -tgA.z);
        tgT.normalize();
        tgN.crossVectors(tgA, tgT);
        tgB.makeBasis(tgN, tgA, tgT);
        tgQt.setFromRotationMatrix(tgB);
        w.h.quaternion.slerp(tgQt, 1 - Math.pow(0.4, fr));
        let it = i ? this.fan : this.staff;
        it.position.copy(tgQ);
        it.quaternion.copy(w.h.quaternion);
        // うちわは面を前へ向ける
        if (i) {
          tgT.set(0, 0, 1).addScaledVector(tgA, -tgA.z);
          tgT.lengthSq() < 0.03 && tgT.set(1, 0, 0).addScaledVector(tgA, -tgA.x);
          tgT.normalize();
          tgN.crossVectors(tgA, tgT);
          tgB.makeBasis(tgN, tgA, tgT);
          tgQt.setFromRotationMatrix(tgB);
          (this.fq ||= tgQt.clone()).slerp(tgQt, 1 - Math.pow(0.45, fr));
          it.quaternion.copy(this.fq);
        }
      });
      this.jing.forEach((n, i) => (n.rotation.z = sin(this.t * (8 + shake * 18) + i * 1.9) * (0.12 + 0.5 * shake + min(0.5, this.sp * 0.03))));
      this.legs.forEach((w, i) => {
        let R = i ? a.fl : a.fr;
        tgP.set(w.s * 0.25, -0.12, 0).applyMatrix4(this.hip.matrixWorld).applyMatrix4(tgM);
        tgQ.set(R[0], R[1] + 0.44, R[2] - 0.02);
        tgPole.set(w.s * 0.35, 0, 1);
        ik2(tgP, tgQ, 0.8, 0.8, tgPole, tgE);
        aimBone(w.u, tgP, tgE, tgFwd);
        aimBone(w.l, tgE, tgQ, tgFwd);
        w.f.position.set(tgQ.x, tgQ.y - 0.44, tgQ.z + 0.02);
        w.f.rotation.set(clamp(R[1] * 0.7, -0.2, 1.1), w.s * 0.22, 0);
      });
      let sw = this.sway.step(this.neck, dt, 0.06, 0.7);
      this.M.head.gu.uSw.value.set(sw.x, sw.y, sw.z, 0.03);
      S.uTm.value = this.t;
      this.staff.updateMatrixWorld(!0);
      this.fan.updateMatrixWorld(!0);
      this.hands[0].set(0, 2.1, 0).applyMatrix4(this.staff.matrixWorld);
      this.hands[1].set(0, 1.35, 0).applyMatrix4(this.fan.matrixWorld);
      this.mouth.set(0, 0.1, 0.6).applyMatrix4(this.neck.matrixWorld);
    }
    memo(k, f) {
      return ((this.mm ||= {})[k] ||= f());
    }
    head3(t) {
      return t.set(0, 0.4, 0).applyMatrix4(this.neck.matrixWorld);
    }
  },
  tgLand = tgKeys([0, TG_HOVER], [12, { ...TG_HOVER, wu: 0.4, fr: [-0.32, 0.05, -0.1], fl: [0.34, 0, 0.1] }], [20, { ...TG_LAND, by: -0.4 }], [44, REST]);
