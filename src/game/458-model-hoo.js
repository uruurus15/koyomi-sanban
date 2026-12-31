/* 鳳凰のかたちと動き。+z が前、x の負が右。
   翼は、根もと(上げ・前後)→ 面のかたむき → 三本の骨(ひらき)の順に組む */
var HO_REST = {
    by: 0,
    bz: 0,
    ay: 0,
    hip: [-0.4, 0, 0],
    n1: [-0.06, 0, 0],
    n2: [0.52, 0, 0],
    head: [-0.08, 0, 0],
    jw: 0.04,
    fr: [-0.42, 0, 0.1],
    fl: [0.42, 0, 0.35],
    wf: 0.06, // ひらき
    wr: 0.12, // 面のかたむき(0: 羽根がたれる / 1.5: うしろへながれる)
    ws: -1.18, // うしろ(-)・前(+)へのふり
    wu: -0.2, // もちあげ
    wd: 0, // 左右のちがい(+ で左が前)
    fp: 0, // はばたき
    te: 0.62, // 尾のつけ根の上がり
    tf: 0.95, // 尾のひろがり
    cr: 0, // とさか
    spin: 0,
  },
  hoKeys = (...k) => keys(HO_REST, k),
  HO_HOVER = { hip: [-0.75, 0, 0], n1: [0.35, 0, 0], n2: [0.35, 0, 0], head: [0.35, 0, 0], wf: 1, wr: 0.75, ws: 0, wu: 0.2, fp: 1, fr: [-0.4, 0.75, -0.1], fl: [0.4, 0.62, 0.1], te: -0.6, tf: 0.8, cr: 0.5 },
  HO_GLIDE = { hip: [0.06, 0, 0], n1: [0.95, 0, 0], n2: [0.3, 0, 0], head: [-0.95, 0, 0], jw: 0.2, wf: 1, wr: 1.5, ws: -0.14, wu: 0.1, fp: 0, fr: [-0.34, 1.7, -1.5], fl: [0.34, 1.75, -1.4], te: 0.0, tf: 0.35, cr: 0.2 },
  HO_CROUCH = { by: -0.55, hip: [0.1, 0, 0], n1: [0.5, 0, 0], n2: [-0.2, 0, 0], head: [0, 0, 0], wf: 0.55, wr: 0.5, ws: -0.7, wu: 0.85, te: 0.5, tf: 0.7, cr: 0.6 },
  HO_ROAR = { by: 0.1, hip: [-0.6, 0, 0], n1: [0.0, 0, 0], n2: [0.12, 0, 0], head: [0.34, 0, 0], jw: 0.75, wf: 1, wr: 0.1, ws: 0.12, wu: 0.42, fr: [-0.55, 0, 0], fl: [0.55, 0, 0.3], te: 0.95, tf: 1.35, cr: 1 },
  HO_SLAM = { by: -0.62, bz: 0.2, hip: [0.36, 0, 0], n1: [0.55, 0, 0], n2: [0, 0, 0], head: [-0.2, 0, 0], jw: 0.5, wf: 1, wr: 0.5, ws: 0.3, wu: -0.28, fr: [-0.55, 0, 0.3], fl: [0.55, 0, 0.5], te: 0.9, tf: 1, cr: 1 },
  HO_WUP = { hip: [-0.5, 0, 0], by: 0.05, n1: [-0.1, 0, 0], n2: [0.2, 0, 0], head: [0.2, 0, 0], wf: 1, wr: 0.2, ws: -0.35, wu: 1.0, te: 0.6, tf: 0.9, cr: 0.8 },
  HO_LIE = { by: -1.32, hip: [0.12, 0, 0.28], n1: [1.15, 0.3, 0], n2: [0.45, 0.1, 0], head: [-0.45, 0.2, 0.3], jw: 0.35, wf: 0.95, wr: 1.25, ws: -0.1, wu: -0.12, fr: [-0.7, 0.1, -0.9], fl: [0.7, 0.1, -0.7], te: 0.1, tf: 1.1, cr: -0.4 },
  hoSlap = (s, B) =>
    hoKeys(
      [0, {}],
      [22, { hip: [-0.36, -s * 0.5, 0], wf: 0.95, wr: 0.15, ws: -0.75, wu: 0.35, wd: -s * 0.55, n1: [0, s * 0.3, 0], n2: [0.2, s * 0.2, 0], te: 0.5, cr: 0.6, fr: [-0.5, 0, 0.1], fl: [0.5, 0, 0.35] }, "o"],
      [29, { hip: [-0.4, -s * 0.6, 0], ws: -0.85 }],
      [36, { hip: [-0.05, s * 0.55, 0], bz: 0.3, by: -0.2, ws: 0.3, wu: 0.02, wd: s * 1.15, n1: [0.3, -s * 0.4, 0], n2: [0.2, -s * 0.2, 0], jw: 0.35 }, "q"],
      [42, {}],
      [B - 9, { hip: [-0.36, s * 0.6, 0], bz: 0.1, by: 0, ws: -0.75, wu: 0.35, wd: s * 0.55, jw: 0.05, n1: [0, -s * 0.35, 0], n2: [0.2, -s * 0.2, 0] }, "o"],
      [B + 2, { hip: [-0.05, -s * 0.55, 0], bz: 0.4, by: -0.2, ws: 0.3, wu: 0.02, wd: -s * 1.15, n1: [0.3, s * 0.4, 0], n2: [0.2, s * 0.2, 0], jw: 0.35 }, "q"],
      [B + 10, {}],
      [B + 40, REST],
    ),
  HO_POSES = {
    kaze: hoKeys([0, { ws: 0.2, wf: 0.95, wr: 0.15 }], [26, { ...HO_WUP, ws: -1.0, wu: 0.55, by: -0.1, hip: [-0.6, 0, 0] }, "o"], [34, { ...HO_WUP, ws: -1.1, wu: 0.6, hip: [-0.66, 0, 0] }], [41, { ...HO_SLAM, ws: 1.05, wu: 0.1, wr: 0.1, hip: [0.1, 0, 0], by: -0.25, bz: 0.4 }, "q"], [56, {}], [88, REST]),
    crouch: hoKeys([0, {}], [14, HO_CROUCH, "o"], [20, { by: -0.62 }]),
    rise: hoKeys([0, HO_CROUCH], [6, { ...HO_HOVER, wu: -0.7, hip: [-0.95, 0, 0], fr: [-0.4, 0.1, -0.4], fl: [0.4, 0.05, -0.3] }, "q"], [18, HO_HOVER]),
    talon: (H) => hoKeys([0, HO_CROUCH], [6, { ...HO_HOVER, wu: -0.7, hip: [-0.95, 0, 0] }, "q"], [H * 0.6, { ...HO_HOVER, wu: 0.55, hip: [-0.9, 0, 0], fr: [-0.5, 0.7, 0.5], fl: [0.5, 0.7, 0.6], n1: [0.6, 0, 0], n2: [0.4, 0, 0], fp: 0 }], [H - 2, { wu: 1.05, wr: 0.5, hip: [-0.8, 0, 0], fr: [-0.55, -0.35, 0.7], fl: [0.55, -0.35, 0.8] }], [H + 1, HO_SLAM, "i"], [H + 16, { by: -0.5 }], [H + 44, REST]),
    ame: hoKeys([0, {}], [14, { ...HO_CROUCH, wu: 0.2, wf: 0.8 }, "o"], [30, { ...HO_WUP, wu: 1.15, by: 0.12 }, "q"]),
    hashira: hoKeys([0, {}], [24, { ...HO_WUP, wu: 1.15, hip: [-0.75, 0, 0], by: 0.12, jw: 0.2 }, "o"], [33, { wu: 1.25, hip: [-0.8, 0, 0] }], [40, HO_SLAM, "i"], [54, { by: -0.52 }], [92, REST]),
    o: (s) => hoKeys([0, {}], [24, { by: -0.3, hip: [-0.1, -s * 0.5, 0], n1: [0.2, s * 0.7, 0], n2: [0.2, s * 0.6, 0], head: [0.1, s * 0.3, 0], wf: 0.5, ws: -0.6, wu: 0.3, te: 0.75, tf: 1.5, cr: 0.7, spin: -s * 0.55 }, "o"], [37, { spin: s * 0.9, hip: [0.05, s * 0.4, 0], by: -0.35, te: 0.12, tf: 1.7, wf: 0.8, wu: 0.5, n1: [0.2, -s * 0.5, 0], n2: [0.2, -s * 0.3, 0], head: [0.1, 0, 0] }, "q"], [48, {}], [72, REST]),
    down: hoKeys([0, {}], [12, { ...HO_ROAR, by: -0.2, hip: [-0.7, 0.2, 0.2], wu: 0.6, jw: 0.6 }, "o"], [30, HO_LIE, "i"], [38, { by: -1.22 }, "o"], [46, { by: -1.32 }, "i"]),
    broke: hoKeys([0, {}], [12, { by: -0.4, hip: [0.25, 0.25, 0.1], n1: [0.6, 0.3, 0], n2: [0.4, 0.2, 0], head: [0.2, 0, 0.2], wf: 0.5, wu: -0.2, ws: -0.6 }, "o"], [52, { by: -0.62, wf: 0.3 }], [68, { ...HO_CROUCH, by: -0.7 }], [78, HO_ROAR, "q"], [106, { ...HO_ROAR, wu: 0.55 }], [127, REST]),
    moe: hoKeys([0, {}], [40, { ...HO_ROAR, wf: 1, wr: 0.4, fp: 0.5, fr: [-0.4, 0.4, -0.2], fl: [0.4, 0.3, 0] }, "o"], [60, { ...HO_CROUCH, by: -1.0, wu: 0.1, wf: 0.4, ws: 0.5, hip: [0.3, 0, 0], n1: [1.1, 0, 0], n2: [0.8, 0, 0] }, "i"]),
    kaeru: hoKeys([0, { ...HO_CROUCH, by: -0.9, wf: 0.3 }], [7, { ...HO_ROAR, wu: 0.9, ay: 0.7 }, "q"], [30, { ...HO_ROAR, wu: 0.5, ay: 0.3 }], [54, REST]),
    kii: hoKeys([0, {}], [12, { ...HO_CROUCH, wf: 0.4, wu: 0.2 }, "o"], [22, HO_ROAR, "q"]),
    intro: hoKeys([0, { ...HO_GLIDE, ay: 8, hip: [0.4, 0, 0], wu: 0.45, fp: 0.6 }], [40, { ...HO_HOVER, ay: 3.4 }], [58, { ...HO_HOVER, ay: 0.5, wu: 0.7, fr: [-0.5, -0.1, 0.4], fl: [0.5, -0.1, 0.5] }], [64, { ...HO_SLAM, ay: 0 }, "i"], [84, { ...HO_REST, cr: 0.3 }], [104, HO_ROAR, "q"], [134, { ...HO_ROAR, wu: 0.5 }], [160, REST]),
  },
  hoP = vec(),
  hoQ = vec(),
  hoE = vec(),
  hoPole = vec(),
  hoA = vec(),
  hoFwd = vec(0, 0, 1),
  hoM = new Matrix4(),
  hoI = new Matrix4(),
  HO_TN = 44,
  HO_Y = 2.38,
  HO_S = 1,
  hoStyle = (kind, r, e) => ({
    r,
    ln: { red: "#48081c", gold: "#6c2c10", teal: "#04243c", bone: "#5c2c14", dark: "#08040c", ash: "#1c1018" }[kind],
    st: { red: [0.74, 0.4, 0.52], gold: [0.84, 0.56, 0.44], teal: [0.46, 0.56, 0.8], bone: [0.8, 0.56, 0.5], dark: [0.8, 0.8, 0.9], ash: [0.6, 0.5, 0.66] }[kind],
    ...e,
  }),
  HooModel = class {
    constructor(scene) {
      let S = (this.S = inkUniforms({ key: [-0.42, 0.78, 0.46], rim: "#ffd070", rimK: 0.85, line: 0.022, sun: 0.35, inner: [0.4, 0.14, 0.04] })),
        T = (this.T0 = hooTex()),
        M = (this.M = {}),
        r = rng(139);
      for (let k of ["body", "wing", "head"]) M[k] = inkMat(S, T.map);
      M.wing.gu.uWv.value.set(0.04, 0.05);
      M.head.gu.uWv.value.set(0.06, 0.05);
      this.root = node(scene);
      this.sc = node(this.root);
      this.sc.scale.setScalar(HO_S);
      this.hip = node(this.sc, 0, HO_Y, 0);
      this.buildBody(T, r);
      this.buildNeck(T, r);
      this.buildWings(T);
      this.buildLegs(T, r);
      this.buildTail(T);
      this.buildEgg(scene, T, r);
      this.fx = new HooFx(scene, this);
      this.T = {};
      this.P = {};
      setPose(this.P, HO_REST);
      this.t = 0;
      this.fl = 0;
      this.ph = 0;
      this.last = vec();
      this.hands = [vec(), vec()];
      this.mouth = vec();
      this.sway = new Sway();
      this.ty = null;
    }
    /** 羽根を一枚、面 p から d の向きへ、n を外にして植える */
    tuft(b, p, d, n, L, W, tex, lift = 0.12) {
      let a = (k, l) => [0, 1, 2].map((i) => p[i] + d[i] * L * k + n[i] * l);
      b.clump([a(0, 0), a(0.36, lift), a(0.72, lift * 0.8), a(1, lift * 0.25)], [[W * 0.5, W * 0.16], [W, W * 0.24], [W * 0.82, W * 0.16], [0.01, 0.01]], hoStyle("red", tex, { out: () => n, n: 12, m: 10, lw: 0.85, uv: (u, v) => [0.5 + 0.46 * cos(u * TAU), v], w: (u, v) => v * v * 0.3 }));
    }
    buildBody(T, r) {
      let b = new Builder(hoStyle("red", T.body)),
        E = [0.75, 0.82, 1.34],
        shell = (x, y, z) => { let g = [x / E[0] ** 2, y / E[1] ** 2, z / E[2] ** 2], l = hypot(...g); return g.map((v) => v / l); };
      b.ball(0, 0, 0, ...E, { n: 22, m: 30, uv: (u, v) => [abs(((u * 4) % 2) - 1), v] });
      // 胸から腰へ、かさなる羽。金 → 朱 → 紅
      for (let row = 0; row < 9; row++) {
        let z = lerp(1.12, -1.0, row / 8),
          q = sqrt(max(0.04, 1 - (z / E[2]) ** 2)),
          n = Math.round(9 + 8 * q);
        for (let k = 0; k < n; k++) {
          let a = ((k + (row % 2) * 0.5) / n) * TAU,
            low = -cos(a),
            x = sin(a) * q * E[0],
            y = cos(a) * q * E[1],
            nn = shell(x, y, z),
            tex = low > 0.35 ? (row < 5 ? T.gol : T.ora) : row < 2 ? T.gol : row < 4 ? T.ora : T.red;
          this.tuft(b, [x * 0.97, y * 0.97, z], [nn[0] * 0.25, nn[1] * 0.2 - 0.12, -1], nn, 0.62 + 0.1 * r(), 0.24, tex, 0.1);
        }
      }
      addMesh(b, this.M.body, this.hip);
      // 胸の玉かざり
      let g = new Builder(hoStyle("gold", T.gold, { g: -1 }));
      for (let k = 0; k < 9; k++) {
        let a = (k / 8 - 0.5) * 2.3;
        g.ball(sin(a) * 0.66, 0.5 - cos(a) * 0.5, 1.02 + cos(a) * 0.32, 0.075, 0.075, 0.075, { n: 7, m: 10 });
      }
      g.ball(0, -0.12, 1.43, 0.17, 0.2, 0.1, hoStyle("teal", T.teal, { g: -0.6, n: 10, m: 16 }));
      g.tube(Array.from({ length: 17 }, (_, k) => [sin((k / 16) * TAU) * 0.19, -0.12 + cos((k / 16) * TAU) * 0.22, 1.4]), 0.035, { n: 26, m: 8 });
      addMesh(g, this.M.body, this.hip);
    }
    buildNeck(T, r) {
      this.n1 = node(this.hip, 0, 0.42, 0.88);
      this.n2 = node(this.n1, 0, 0.98, 0.16);
      this.neck = node(this.n2, 0, 0.92, 0.12);
      this.neck.scale.setScalar(1.12); // 頭のつけ根
      let ruff = (b, R0, R1, H, rows, lean) => {
        b.tube([[0, -0.25, -0.06], [0, H * 0.5, 0.03], [0, H + 0.08, lean]], [[R0, R0], [(R0 + R1) / 2, (R0 + R1) / 2], [R1, R1]], { n: 10, m: 18, uv: (u, v) => [abs(((u * 4) % 2) - 1), 0.3 + v * 0.6] });
        for (let row = 0; row < rows; row++) {
          let v = 1 - row / rows,
            R = lerp(R0, R1, v),
            n = Math.round(7 + R * 9);
          for (let k = 0; k < n; k++) {
            let a = ((k + (row % 2) * 0.5) / n) * TAU,
              nn = [sin(a), 0.25, cos(a)];
            this.tuft(b, [sin(a) * R * 0.96, v * H + 0.06, lean * v + cos(a) * R * 0.96], [nn[0] * 0.24, -1, nn[2] * 0.24], nn, 0.4, 0.1 + R * 0.17, cos(a) > 0.2 ? T.gol : row % 2 ? T.ora : T.red, 0.08);
          }
        }
      };
      let a = new Builder(hoStyle("red", T.body)),
        b = new Builder(hoStyle("red", T.body));
      ruff(a, 0.47, 0.29, 0.98, 6, 0.16);
      ruff(b, 0.29, 0.23, 0.92, 6, 0.12);
      addMesh(a, this.M.body, this.n1);
      addMesh(b, this.M.body, this.n2);
      // 頭
      let h = new Builder(hoStyle("red", T.face));
      h.ball(0, 0.16, 0.1, 0.34, 0.35, 0.42, { n: 20, m: 28, uv: (u, v) => [abs(((u * 4) % 2) - 1), 1 - v], f: (x, y, z) => 1 - 0.13 * smooth((z - 0.35) / 0.5) * (1 - abs(y)) - 0.05 * smooth((abs(x) - 0.6) / 0.3) });
      // 頭のうしろへ流れる小羽
      for (let row = 0; row < 5; row++)
        for (let k = 0; k < 9 - row; k++) {
          let q = (k - (8 - row) / 2) / 4,
            e = 1.15 - row * 0.36, // 前から後ろへ
            nn = [sin(q * 1.35) * 0.9, cos(q * 1.35) * (0.45 + 0.55 * cos(e - 0.4)), sin(e) * cos(q * 1.35)],
            l = hypot(...nn);
          nn = nn.map((v) => v / l);
          this.tuft(h, [nn[0] * 0.33, 0.16 + nn[1] * 0.34, 0.1 + nn[2] * 0.38], [nn[0] * 0.2, 0.1 * nn[2] - 0.25 * (1 - nn[2]), -1], nn, 0.3 + row * 0.04, 0.085, row % 2 ? T.red : T.ora, 0.04);
        }
      // 上のくちばし
      h.surf(18, 14, (u, v) => { let an = u * TAU, c = cos(an), s = sin(an), [z, y, w, up] = sampleRow([[0.34, 0.12, 0.21, 0.2], [0.58, 0.13, 0.17, 0.17], [0.82, 0.1, 0.12, 0.13], [1.02, 0.02, 0.07, 0.09], [1.1, -0.12, 0.03, 0.05], [1.09, -0.22, 0.004, 0.004]], v); return [c * w, y + (s > 0 ? s * up : s * up * 0.22), z]; }, hoStyle("gold", T.beak, { wrap: !0, g: -0.35, uv: (u, v) => [0.5 + 0.5 * cos(u * TAU), v] }));
      for (let s of [-1, 1]) {
        h.at(s * 0.1, 0.23, 0.62, 0, s * 0.5, 0).ball(0, 0, 0, 0.022, 0.018, 0.05, hoStyle("dark", T.dark, { n: 6, m: 8, lw: 0 })).off();
        // 目と、つりあがる眉羽
        h.at(s * 0.262, 0.2, 0.3, -0.05, s * 0.98, s * 0.12);
        h.ball(0, 0, -0.03, 0.155, 0.13, 0.05, hoStyle("dark", T.dark, { n: 9, m: 18, lw: 0 }));
        h.ball(0, 0, 0, 0.125, 0.1, 0.055, hoStyle("gold", T.eye, { n: 10, m: 18, b: 1.5, lw: 0 }));
        h.off();
        for (let [y0, x1, y1, z1, w] of [[0.33, 0.42, 0.5, -0.1, 0.085], [0.27, 0.48, 0.34, -0.3, 0.065]]) h.clump([[s * 0.14, y0 - 0.03, 0.46], [s * 0.32, y0 + 0.0, 0.29], [s * x1, y1, z1], [s * (x1 + 0.12), y1 + 0.16, z1 - 0.3]], [[0.035, 0.03], [w, 0.045], [w * 0.8, 0.03], [0, 0]], hoStyle("gold", T.gol, { out: () => [s * 0.5, 0.8, 0.2], n: 14, m: 9, lw: 0.8, uv: (u, v) => [0.5 + 0.46 * cos(u * TAU), v] }));
        // 頬の青い羽
        for (let k = 0; k < 4; k++) h.clump([[s * 0.29, 0.06 - k * 0.05, 0.24 - k * 0.05], [s * (0.4 + k * 0.01), 0.0 - k * 0.09, 0.02], [s * (0.47 - k * 0.03), -0.02 - k * 0.16, -0.3 - k * 0.04]], [[0.04, 0.03], [0.075, 0.03], [0, 0]], hoStyle("teal", T.cov2, { out: () => [s, 0, 0.2], n: 10, m: 8, lw: 0.7, uv: (u, v) => [0.5 + 0.46 * cos(u * TAU), v] }));
        // のどの肉だれ
        h.clump([[s * 0.09, -0.06, 0.42], [s * 0.12, -0.24, 0.46], [s * 0.11, -0.42, 0.42]], [[0.05, 0.04], [0.085, 0.055], [0.01, 0.01]], hoStyle("red", T.mouth, { out: () => [s, 0, 0.3], n: 9, m: 9, lw: 0.7 }));
      }
      addMesh(h, this.M.head, this.neck);
      this.jaw = node(this.neck, 0, 0.06, 0.32);
      let j = new Builder(hoStyle("gold", T.beak, { g: -0.35 }));
      j.surf(14, 10, (u, v) => { let an = u * TAU, c = cos(an), s = sin(an), [z, y, w, d] = sampleRow([[-0.05, -0.03, 0.17, 0.1], [0.25, -0.02, 0.13, 0.08], [0.48, -0.03, 0.08, 0.055], [0.62, -0.05, 0.004, 0.004]], v); return [c * w, y + (s > 0 ? s * d * 0.25 : s * d), z]; }, { wrap: !0, uv: (u, v) => [0.5 + 0.5 * cos(u * TAU), v * 0.9] });
      j.tube([[0, 0, 0.0], [0, 0.03, 0.25], [0, 0.01, 0.45]], [[0.07, 0.03], [0.055, 0.025], [0, 0]], hoStyle("red", T.mouth, { up: [0, 1, 0], n: 8, m: 8, lw: 0 }));
      addMesh(j, this.M.head, this.jaw);
      // とさか: 長い軸の先に、玉のついた火の羽
      this.crest = Array.from({ length: 7 }, (_, k) => {
        let q = (k - 3) / 3,
          n = node(this.neck, q * 0.12, 0.44, -0.02 - abs(q) * 0.08),
          L = 1.3 - abs(q) * 0.4,
          c = new Builder(hoStyle("gold", T.gold));
        c.tube([[0, 0, 0], [q * 0.12, L * 0.42, -0.06], [q * 0.3, L * 0.74, -0.28]], [[0.032, 0.032], [0.022, 0.022], [0.016, 0.016]], hoStyle("bone", T.gold, { n: 9, m: 7, lw: 0.7 }));
        c.clump([[q * 0.26, L * 0.62, -0.2], [q * 0.34, L * 0.86, -0.36], [q * 0.42, L * 1.02, -0.62], [q * 0.5, L * 1.06, -0.86]], [[0.02, 0.02], [0.17, 0.05], [0.15, 0.04], [0, 0]], hoStyle("gold", T.ora, { out: () => [0, 0.7, -0.5], n: 14, m: 9, lw: 0.8, uv: (u, v) => [0.5 + 0.46 * cos(u * TAU), v] }));
        c.ball(q * 0.36, L * 0.93, -0.38, 0.055, 0.055, 0.055, hoStyle("teal", T.teal, { n: 8, m: 11, lw: 0.6, g: -0.5 }));
        addMesh(c, this.M.head, n);
        return { n, q };
      });
    }
    buildWings(T) {
      let feather = (b, s, x, y, z, rot, L, W, tex, cv = 0.06) => {
          let R = [],
            Q = [],
            n = 8;
          for (let k = 0; k <= n; k++) {
            let t = k / n,
              w = W * [0.35, 0.74, 0.92, 1, 1.02, 1, 0.9, 0.62, 0.06][k],
              c = cv * L * t * t;
            R.push([w + c, -L * t]);
            k < n && Q.push([-w * 0.94 + c, -L * t * 0.99]);
          }
          b.at(s * x, y, z, 0, 0, s * rot, [s, 1, 1]).plate([...Q, ...R.reverse()].flat(), 0.04, hoStyle(tex === T.cov2 ? "teal" : "red", tex, { bulge: 0.5, rings: 2, uv: undefined })).off();
        },
        bone = (b, s, L, a, c) => {
          b.tube([[-0.05 * s, 0, 0], [s * L * 0.5, 0.03, 0], [s * L, 0, 0]], [[a, a * 0.9], [(a + c) / 2, (a + c) * 0.42], [c, c * 0.9]], hoStyle("red", T.body, { n: 10, m: 14, up: [0, 1, 0], uv: (u, v) => [abs(((u * 2) % 2) - 1), v * 0.8] }));
          b.ball(s * L, 0, 0, c * 1.04, c, c * 0.95, hoStyle("red", T.body, { n: 9, m: 12, uv: (u, v) => [abs(((u * 2) % 2) - 1) * 0.5, v * 0.4] }));
        };
      this.wings = [-1, 1].map((s) => {
        let root = node(this.hip, s * 0.6, 0.52, 0.42),
          tilt = node(root),
          u = node(tilt),
          l = node(u, s * 1.25, 0, -0.02),
          h = node(l, s * 1.6, 0, -0.02),
          A = new Builder(),
          B = new Builder(),
          C = new Builder();
        bone(A, s, 1.25, 0.22, 0.17);
        for (let k = 0; k < 7; k++) {
          let t = k / 6;
          feather(A, s, 0.1 + t * 1.12, -0.05, -0.05 - (k % 2) * 0.022, -0.1 + t * 0.12, 1.35 + t * 0.42, 0.175, T.sec, 0.05);
          feather(A, s, 0.1 + t * 1.1, 0, 0.06 + (k % 2) * 0.016, -0.06 + t * 0.12, 0.82 + t * 0.14, 0.16, T.cov, 0.05);
          feather(A, s, 0.12 + t * 1.06, 0.07, 0.13 + (k % 2) * 0.016, t * 0.1, 0.42, 0.135, T.cov2, 0.05);
        }
        bone(B, s, 1.6, 0.17, 0.13);
        for (let k = 0; k < 11; k++) {
          let t = k / 10;
          feather(B, s, 0.03 + t * 1.56, -0.04, -0.055 - (k % 2) * 0.022, 0.06 + t * 0.26, 1.85 + 0.22 * sin(t * PI), 0.175, T.sec, 0.07);
          feather(B, s, 0.03 + t * 1.53, 0, 0.055 + (k % 2) * 0.016, 0.08 + t * 0.24, 0.98, 0.155, T.cov, 0.06);
          feather(B, s, 0.04 + t * 1.5, 0.06, 0.115 + (k % 2) * 0.016, 0.1 + t * 0.22, 0.48, 0.13, T.cov2, 0.05);
        }
        bone(C, s, 1.0, 0.13, 0.06);
        for (let k = 0; k < 11; k++) {
          let t = k / 10,
            x = 0.03 + t * 0.94;
          feather(C, s, x, -0.03, -0.05 - (k % 2) * 0.022 - t * 0.02, 0.32 + t * 1.16, 2.15 + 1.0 * sin(t * 2.4), 0.17 - t * 0.02, T.pri, 0.05);
          k < 10 && feather(C, s, x, 0, 0.05 + (k % 2) * 0.016, 0.32 + t * 1.12, 1.14, 0.145, T.cov, 0.05);
          k < 9 && feather(C, s, x, 0.04, 0.1 + (k % 2) * 0.016, 0.34 + t * 1.08, 0.54, 0.11, T.cov2, 0.04);
        }
        for (let [b, n] of [[A, u], [B, l], [C, h]]) addMesh(b, this.M.wing, n);
        return { s, root, tilt, u, l, h };
      });
    }
    buildLegs(T, r) {
      this.legs = [-1, 1].map((s) => {
        let u = node(this.sc),
          l = node(this.sc),
          f = node(this.sc),
          b = new Builder(hoStyle("red", T.body));
        // もも: 羽の袴
        b.tube([[0, 0.1, 0], [0, -0.35, 0.02], [0, -0.86, 0]], [[0.36, 0.42], [0.32, 0.36], [0.12, 0.13]], { n: 10, m: 18, uv: (u, v) => [abs(((u * 4) % 2) - 1), 0.4 + v * 0.5] });
        for (let row = 0; row < 4; row++)
          for (let k = 0; k < 10; k++) {
            let a = ((k + (row % 2) * 0.5) / 10) * TAU,
              R = [0.38, 0.38, 0.34, 0.26][row],
              nn = [sin(a), 0.2, cos(a)];
            this.tuft(b, [sin(a) * R, -0.02 - row * 0.2, cos(a) * R], [nn[0] * 0.05, -1, nn[2] * 0.05], nn, 0.46, 0.17, row < 2 ? T.ora : T.gol, 0.07);
          }
        addMesh(b, this.M.body, u);
        let c = new Builder(hoStyle("gold", T.leg, { g: -0.3 }));
        c.tube([[0, 0.05, 0], [0, -0.45, 0], [0, -0.92, 0]], [[0.12, 0.13], [0.09, 0.1], [0.11, 0.12]], { n: 10, m: 14 });
        c.tube(Array.from({ length: 13 }, (_, k) => [sin((k / 12) * TAU) * 0.13, -0.6, cos((k / 12) * TAU) * 0.13]), [[0.03, 0.07], [0.03, 0.07]], hoStyle("gold", T.gold, { n: 20, m: 7, up: [0, 1, 0], g: -1 }));
        addMesh(c, this.M.body, l);
        let g = new Builder(hoStyle("gold", T.leg, { g: -0.3 }));
        g.ball(0, 0.16, 0, 0.14, 0.12, 0.15, { n: 8, m: 12 });
        for (let [a, L] of [[-0.55, 0.62], [0, 0.72], [0.55, 0.62], [PI, 0.42]]) {
          let d = (q, y) => [sin(a) * q, y, cos(a) * q];
          g.tube([d(0.04, 0.18), d(L * 0.4, 0.19), d(L * 0.75, 0.09), d(L, 0.08)], [[0.085, 0.08], [0.075, 0.07], [0.07, 0.065], [0.06, 0.055]], { n: 12, m: 10 });
          g.tube([d(L - 0.03, 0.09), d(L + 0.16, 0.14), d(L + 0.3, 0.01)], [[0.055, 0.05], [0.045, 0.04], [0, 0]], hoStyle("dark", T.claw, { n: 9, m: 8, g: -0.4, lw: 0.8 }));
        }
        addMesh(g, this.M.body, f);
        u.scale.y = 1.12;
        l.scale.y = 1.15;
        return { s, u, l, f };
      });
    }
    buildTail(T) {
      let R = T.tail;
      this.tail = Array.from({ length: 7 }, (_, k) => {
        let q = (k - 3) / 3,
          big = 1 - 0.2 * abs(q),
          tb = new DynTube(HO_TN, 10, (v) => [big * (0.1 + 0.46 * Math.exp(-(((v - 0.8) / 0.15) ** 2)) + 0.05 * sin(v * PI)) * smooth((1 - v) * 9 + 0.02), 0.045 * (1 - 0.6 * v)], { uv: (v, s) => R.at(0.5 + 0.48 * cos(s), v), ln: "#48081c", st: [0.74, 0.42, 0.52], lw: 0.9, b: (v) => 0.25 * smooth((v - 0.5) * 2) });
        return { q, tb, m: addDyn(tb, this.M.body, this.root), F: [], L: (5.4 - abs(q) * 1.1) * 1.02, a: null };
      });
      // つけ根の短い尾羽
      let b = new Builder();
      for (let k = 0; k < 13; k++) {
        let q = (k - 6) / 6;
        b.clump([[q * 0.2, 0.18 - abs(q) * 0.1, -1.0], [q * 0.5, 0.3 - abs(q) * 0.16, -1.55], [q * 0.85, 0.2 - abs(q) * 0.2, -2.25 + abs(q) * 0.3]], [[0.1, 0.03], [0.2, 0.035], [0, 0]], hoStyle(k % 2 ? "teal" : "red", k % 2 ? T.cov2 : T.sec, { out: () => [0, 1, 0], n: 14, m: 9, lw: 0.8, uv: (u, v) => [0.5 + 0.46 * cos(u * TAU), v] }));
      }
      this.rump = node(this.hip);
      addMesh(b, this.M.body, this.rump);
    }
    buildEgg(scene, T, r) {
      this.nest = node(scene);
      let b = new Builder(hoStyle("ash", T.ash));
      b.surf(40, 10, (u, v) => { let a = u * TAU, R = 0.5 + v * 2.6; return [sin(a) * R * (1 + 0.08 * sin(a * 5)), 0.05 + 0.7 * sin(min(1, v * 1.7) * PI * 0.62) * (1 - v) ** 0.6 + 0.07 * sin(a * 9 + v * 7) * (1 - v), cos(a) * R * (1 + 0.06 * cos(a * 7))]; }, { wrap: !0, flip: !0, uv: (u, v) => [abs(((u * 6) % 2) - 1), v] });
      for (let k = 0; k < 15; k++) { let a = (k / 15) * TAU + r() * 0.2, R = 1.5 + r() * 0.5; b.clump([[sin(a) * R, 0.35, cos(a) * R], [sin(a) * (R + 0.3), 0.9 + r() * 0.3, cos(a) * (R + 0.3)], [sin(a + 0.3) * (R + 0.15), 1.3 + r() * 0.5, cos(a + 0.3) * (R + 0.15)]], [[0.16, 0.06], [0.2, 0.05], [0, 0]], hoStyle("red", k % 3 ? T.red : T.ora, { out: () => [sin(a), 0, cos(a)], n: 12, m: 8, lw: 0.8, uv: (u, v) => [0.5 + 0.46 * cos(u * TAU), v] })); }
      addMesh(b, this.M.body, this.nest);
      this.eggs = T.egg.map((tx, q) => {
        let n = node(this.nest, 0, 1.75, 0),
          e = new Builder(hoStyle("ash", tx, { ln: "#2c0c14", b: 0.25 + q * 0.4 }));
        e.ball(0, 0, 0, 1.28, 1.62, 1.28, { n: 26, m: 36, uv: (u, v) => [abs(((u * 2) % 2) - 1), 1 - v], f: (x, y) => 1 - 0.09 * y });
        addMesh(e, this.M.body, n);
        return n;
      });
      this.nest.visible = !1;
    }
    memo(k, f) {
      return ((this.mm ||= {})[k] ||= f());
    }
    update(f, b, dt, st = b.st, t = b.t) {
      this.t += dt;
      let o = this.T,
        a = this.P,
        K = HO_POSES,
        S = this.S,
        D = b.d,
        mv = b.mv,
        id = st === "move" && mv ? mv.id : "",
        d = (mv && mv.d) || {},
        fr = dt * 60,
        Z = this.t,
        k = 0.42,
        shake = 0;
      setPose(o, HO_REST);
      let vx = (b.x - this.last.x) / max(dt, 0.004),
        vz = (b.z - this.last.z) / max(dt, 0.004);
      this.last.set(b.x, 0, b.z);
      hypot(vx, vz) > 110 && (vx = vz = 0);
      let sn = sin(b.dir),
        cs = cos(b.dir),
        fwd = vx * sn + vz * cs,
        side = vx * cs - vz * sn;
      this.sp = damp(this.sp || 0, hypot(fwd, side), 12, dt);
      this.sd = damp(this.sd || 0, side, 9, dt);
      if (st === "intro") (sample(o, K.intro, t), (k = 0.5));
      else if (st === "dead") (sample(o, K.down, t), (k = 0.3));
      else if (st === "down") {
        sample(o, K.down, t);
        o.wu += 0.1 * max(0, sin(Z * 5));
        b.downT - t < 24 && setPose(o, { ...HO_REST, by: -0.25 });
      } else if (st === "break") (sample(o, K.broke, t), t > 70 && t < 110 && (shake = 1));
      else if (id === "tsuba") d.end && t > d.B + 6 ? sample(o, K.kaze, t - d.B - 6) : sample(o, this.memo("s" + d.s + d.B, () => hoSlap(d.s, d.B)), t);
      else if (id === "tsui") {
        let q = t < 34 ? t - 34 : (t - 34) % d.P,
          c = t < d.T - 1 && t >= 34 ? q - d.P : q; // つつくまで(負)
        t >= 34 && t < 34 + d.P * (d.n - 1) && q < 8 && (c = q);
        let up = { by: 0.08, hip: [-0.55, 0, 0], n1: [-0.42, 0, 0], n2: [-0.3, 0, 0], head: [0.95, 0, 0], jw: 0.3, wf: 0.35, wu: 0.35, ws: -0.9, cr: 0.9, te: 0.5, fl: [0.42, 0, 0.7], fr: [-0.42, 0, -0.35] },
          dn = { by: -0.3, bz: 0.35, hip: [0.42, 0, 0], n1: [0.95, 0, 0], n2: [0.42, 0, 0], head: [-0.3, 0, 0], jw: 0.05, wf: 0.45, wu: 0.2, ws: -1.05, cr: 0.4, te: 0.85, fl: [0.42, 0, 0.9], fr: [-0.42, 0, -0.5] };
        t > d.T + 34 ? (k = 0.14) : setPose(o, c >= -3 && c < 9 ? dn : up);
        k = t > d.T + 34 ? 0.14 : c >= -3 && c < 9 ? 0.62 : 0.34;
      } else if (id === "wataru") {
        if (d.run === 0) t < 16 ? sample(o, K.crouch, t) : sample(o, K.rise, t - 16);
        else if (d.run === 1) (setPose(o, t > d.t0 + d.k * d.P + d.W - 14 ? { ...HO_GLIDE, fp: 0 } : { ...HO_GLIDE, fp: 0.9, hip: [-0.2, 0, 0] }), (k = 0.22));
        else if (d.run === 2) (setPose(o, HO_GLIDE), (k = 0.5));
        else sample(o, this.memo("t46", () => K.talon(46)), t - d.E);
      } else if (id === "tsume") {
        if (d.k < 0) sample(o, K.crouch, t);
        else {
          let q = t - 20 - d.k * d.P;
          sample(o, this.memo("t" + d.H, () => K.talon(d.H)), q);
          d.k < d.n - 1 && q > d.H + 7 && setPose(o, HO_CROUCH);
        }
        k = 0.5;
      } else if (id === "ame") {
        sample(o, K.ame, t);
        if (t > d.A && t < d.B - 14) {
          // 大きくはばたいて、羽をふりまく。打ちおろすたびに、体がうきあがる
          let c = ((t - d.A) / (d.P * 2.6)) % 1,
            e = c < 0.32 ? smooth(c / 0.32) : 1 - smooth((c - 0.32) / 0.68);
          o.wu = lerp(1.2, -0.12, e);
          o.ws = lerp(-0.4, 0.35, e);
          o.wr = lerp(0.2, 0.55, e);
          o.by = lerp(-0.12, 0.34, e);
          o.hip = [lerp(-0.62, -0.28, e), 0.1 * sin(Z * 2.3), 0];
          o.n1 = [lerp(-0.2, 0.3, e), 0, 0];
          o.jw = 0.25 + 0.3 * e;
          o.te = lerp(0.8, 0.35, e);
          k = 0.42;
        } else if (t >= d.B - 14) {
          // 刺さった羽に火をつける: 首をのけぞらせて、鳴く
          t < d.B + 34 ? (setPose(o, t < d.B - 2 ? { ...HO_CROUCH, wf: 0.8, wu: 0.4 } : { ...HO_ROAR, wu: 0.5 + 0.08 * sin(Z * 7) }), (shake = t > d.B - 2 ? 0.6 : 0), (k = 0.26)) : (setPose(o, HO_REST), (o.cr = 0.8), (k = 0.12));
        }
      } else if (id === "hashira") {
        let q = t - (t > d.G + d.P * 0.55 && d.n > 1 ? d.P : 0);
        sample(o, K.hashira, q);
      } else if (id === "o") (sample(o, this.memo("o" + d.s, () => K.o(d.s)), t), (k = 0.55));
      else if (id === "nichirin") {
        if (t < d.A) (sample(o, K.rise, t), (o.fp = 1));
        else if (t < d.E + 6) {
          // 炎の輪のかなめとして、ひといき逆へねじってから、輪といっしょに回る
          let s = Math.sign(d.v),
            u = t - d.A - d.W,
            T2 = d.B - d.A - d.W,
            tw = u < 0 ? -0.45 * s * smooth((u + d.W) / 30) : u < T2 ? (d.v * u) / 60 - 0.45 * s * (1 - smooth(u / 14)) : (d.v * T2) / 60 - (d.v * max(0, u - T2 - 40)) / 60 + (u < T2 + 40 ? 0.35 * s * smooth((u - T2) / 26) : 0.35 * s * (1 - smooth((u - T2 - 40) / 14))),
            on = (u > 0 && u < T2) || u > T2 + 40;
          setPose(o, on ? { ...HO_ROAR, jw: 0.45, wu: 0.34 + 0.2 * sin(Z * 5.2), ws: 0.12 + 0.12 * sin(Z * 5.2 - 0.9), by: 0.06 + 0.07 * sin(Z * 5.2 + 1.6), hip: [-0.52, 0, -0.14 * s * (u > T2 ? -1 : 1)] } : u < 0 ? { ...HO_CROUCH, wf: 0.8, wr: 0.35, ws: 0.95, wu: 0.05, by: -0.25, hip: [0.12, 0, 0], n1: [0.75, 0, 0], n2: [0.5, 0, 0], jw: 0, cr: 1 } : { ...HO_WUP, wu: 0.95, ws: -0.55, by: -0.18, jw: 0.1 }); // 羽に身をつつんで、ためる
          let w = Z * 4.4;
          on && ((o.fr = [-0.5, 0.26 * max(0, sin(w)), 0]), (o.fl = [0.5, 0.26 * max(0, -sin(w)), 0.25]));
          o.spin = tw;
          shake = 0.4;
          k = 0.3;
        }
        else t < d.E + 34 ? setPose(o, HO_SLAM) : (k = 0.14);
      } else if (id === "kagero") {
        sample(o, K.kii, t);
        if (t > 24 && t < 24 + d.n * d.P) {
          // まぼろしを放つたびに、片翼ずつふりはらって指図する
          let q = t - 30,
            c = ((q % d.P) + d.P) % d.P,
            s = floor(q / d.P) % 2 ? 1 : -1,
            up = c > d.P - 18 || q < 0;
          up && (s = -s);
          setPose(o, up ? { ...HO_WUP, wu: 0.75, ws: -0.5, wd: -s * 1.2, by: -0.3, hip: [-0.42, -s * 0.75, 0.12 * s], n1: [0.1, s * 0.6, 0], n2: [0.2, s * 0.3, 0], jw: 0.05 } : c < 16 ? { ...HO_ROAR, wu: 0.1, wd: s * 0.95, ws: 0.22, by: -0.2, bz: 0.25, hip: [-0.12, s * 0.42, 0], n1: [0.35, -s * 0.3, 0], jw: 0.7 } : { ...HO_ROAR, wu: 0.12 + 0.06 * sin(Z * 5), wd: s * 0.75, ws: 0.1, by: -0.16, hip: [-0.3, s * 0.36, 0], n1: [0.2, -s * 0.3, 0], jw: 0.2 });
          k = c < 16 && !up ? 0.45 : 0.16;
        }
        t > 34 + d.n * d.P && (setPose(o, HO_REST), (k = 0.14));
      } else if (id === "yomi") {
        if (t < d.A + 2) (sample(o, K.moe, t), (shake = t > 20 ? 0.7 : 0));
        else if (t >= d.X) sample(o, K.kaeru, t - d.X);
      } else {
        // 歩み: 首をふって、ゆったりと
        let m = min(1, this.sp / 2.6);
        if (m > 0.08) {
          this.ph += fr * (0.07 + this.sp * 0.016);
          let w = this.ph,
            z = fwd / max(this.sp, 0.1),
            x = side / max(this.sp, 0.1),
            leg = (q) => [max(0, sin(q)) * 0.42 * m, cos(q) * 0.62 * m],
            [y1, s1] = leg(w),
            [y2, s2] = leg(w + PI);
          o.fr = [-0.4 + s1 * x * 0.8, y1, s1 * z + 0.18];
          o.fl = [0.4 + s2 * x * 0.8, y2, s2 * z + 0.22];
          o.by = -0.06 + abs(sin(w)) * 0.09 * m;
          o.n1 = [-0.06 + 0.16 * sin(w * 2) * m, 0, 0];
          o.n2 = [0.52 - 0.2 * sin(w * 2) * m, 0, 0];
          o.hip = [-0.38, sin(w) * 0.06, -x * 0.08 * m];
          o.te = 0.62 + 0.05 * sin(w * 2);
        } else {
          o.by = sin(Z * 1.7) * 0.03 - 0.03;
          o.n1 = [-0.06 + 0.03 * sin(Z * 1.7 - 0.5), 0.06 * sin(Z * 0.6), 0];
          o.wf = 0.06 + 0.025 * sin(Z * 1.7);
        }
        o.cr = 0.15 + 0.2 * (b.phase - 1);
        // 題名の画では、翼をひろげて見せる
        mode === "title" && setPose(o, { ...HO_ROAR, jw: 0.05, by: 0.02 + 0.03 * sin(Z * 1.5), hip: [-0.5, 0, 0], n1: [-0.04, 0, 0], n2: [0.4, 0, 0], head: [0.1, 0, 0], wu: 0.38 + 0.06 * sin(Z * 1.5), ws: -0.12, te: 0.8, tf: 1.3, cr: 0.8 });
        k = 0.17;
      }
      mixPose(a, o, 1 - Math.pow(1 - k, fr));
      id !== "o" && abs(a.spin) < 0.02 && (a.spin = 0);
      let egg = !!D.egg && st !== "dead",
        dis = (S.uDis.value = st === "dead" ? clamp((t - 60) / 110) : 0),
        vis = b.vis ?? 1;
      S.uFade.value = vis;
      S.uTm.value = Z;
      S.uRimK.value = 0.85 + (D.reb ? 0.5 : 0) + 0.15 * sin(Z * 4);
      this.root.visible = vis > 0.02 && dis < 1 && !egg;
      this.sc.visible = !egg;
      for (let q of this.tail) q.m.visible = !egg;
      this.root.position.set(b.x, (b.y || 0) + a.ay, b.z);
      this.root.rotation.set(0, b.dir + a.spin, clamp(-this.sd * 0.012, -0.3, 0.3) * (b.air ? 1.6 : 0.2));
      // はばたきは、先へいくほど遅れる
      this.fl += dt * (a.fp > 0.3 ? 10.5 : 3);
      let FA = a.fp,
        q1 = sin(this.fl) * 0.62 * FA,
        q2 = sin(this.fl - 0.8) * 0.42 * FA,
        q3 = sin(this.fl - 1.5) * 0.42 * FA,
        br = sin(Z * 1.7 + 0.4) * 0.03,
        wf = smooth(a.wf);
      this.hip.position.set(0, HO_Y + a.by + FA * 0.1 * sin(this.fl - 1.6), a.bz);
      this.hip.rotation.set(a.hip[0] + shake * 0.02 * sin(Z * 37), a.hip[1], a.hip[2]);
      this.n1.rotation.set(a.n1[0], a.n1[1], a.n1[2]);
      this.n2.rotation.set(a.n2[0], a.n2[1], a.n2[2]);
      // 頭は、体のかたむきを打ち消して、相手を見る
      let look = st === "idle" || id === "ame" || id === "kagero" || id === "hashira" ? clamp(wrapAng(f.angTo() - b.dir - a.spin), -0.7, 0.7) : 0;
      this.lk = damp(this.lk || 0, look, 6, dt);
      this.neck.rotation.set(a.head[0] - a.hip[0] * 0.5 - 0.1 + shake * 0.05 * sin(Z * 41), a.head[1] + this.lk, a.head[2] + shake * 0.04 * sin(Z * 33));
      this.jaw.rotation.x = a.jw * 0.8 + (shake ? 0.05 * sin(Z * 47) : 0);
      this.crest.forEach((c, i) => c.n.rotation.set(-0.5 + 0.55 * a.cr + 0.06 * sin(Z * 3 + i), 0, -c.q * (0.15 + 0.5 * max(0, a.cr))));
      for (let w of this.wings) {
        let s = w.s;
        w.root.rotation.set(0, -s * (a.ws + a.wd * s * 0.7), s * (a.wu + q1));
        w.tilt.rotation.x = a.wr;
        w.u.rotation.z = s * lerp(0.95, 0.12, wf);
        w.l.rotation.set(0, s * (q2 + br) - s * lerp(0.2, 0.04, wf), s * lerp(-2.62, -0.24, wf));
        w.h.rotation.set(0, s * (q3 + br), s * lerp(2.3, -0.05, wf));
      }
      this.root.updateMatrixWorld(!0);
      // 足
      hoM.copy(this.sc.matrixWorld).invert();
      this.legs.forEach((w, i) => {
        let R = i ? a.fl : a.fr;
        hoP.set(w.s * 0.36, -0.46, 0.05).applyMatrix4(this.hip.matrixWorld).applyMatrix4(hoM);
        hoQ.set(R[0], R[1] + 0.2, R[2]);
        hoPole.set(w.s * 0.25, 0, st === "down" || st === "dead" ? 1 : -1);
        ik2(hoP, hoQ, 0.98, 1.06, hoPole, hoE);
        aimBone(w.u, hoP, hoE, hoFwd);
        aimBone(w.l, hoE, hoQ, hoFwd);
        w.f.position.set(hoQ.x, hoQ.y - 0.16, hoQ.z);
        w.f.rotation.set(clamp(R[1] * 0.8, -0.3, 1.2) * (R[2] < 0 ? 1 : -0.6), w.s * 0.18, 0);
      });
      this.oba(a, b, dt, Z);
      this.rump.rotation.set(-a.te * 0.5, 0, 0);
      this.rump.scale.x = 0.7 + a.tf * 0.4;
      let sw = this.sway.step(this.neck, dt, 0.06, 0.7);
      this.M.head.gu.uSw.value.set(sw.x, sw.y, sw.z, 0.03);
      this.mouth.set(0, 0.05, 1.0).applyMatrix4(this.neck.matrixWorld);
      this.wings.forEach((w, i) => this.hands[i].set(w.s * 1.0, -1.9, 0).applyMatrix4(w.h.matrixWorld));
      // 灰の巣と、卵
      this.nest.visible = egg || (id === "yomi" && t >= d.X && t < d.X + 14);
      if (egg) {
        let q = id === "yomi" ? d.k : 0,
          near = id === "yomi" ? clamp((t - d.T) / (d.X - d.T)) : 0,
          i = q > 0.66 || near > 0.6 ? 2 : q > 0.3 || near > 0.05 ? 1 : 0,
          hp = b.hp;
        hp < (this.hp0 ?? hp) && (this.hit = 1);
        this.hp0 = hp;
        this.hit = damp(this.hit || 0, 0, 9, dt);
        let pu = 1 + 0.02 * sin(Z * 5) + near * 0.05 * sin(Z * 26) + this.hit * 0.05,
          app = smooth((t - (d.A ?? 0)) / 14);
        this.nest.position.set(b.x, 0, b.z);
        this.nest.scale.setScalar(0.4 + 0.6 * app);
        this.eggs.forEach((n, j) => {
          n.visible = i === j;
          n.scale.set(pu, 2 - pu, pu);
          n.rotation.set(0.05 * sin(Z * 2.1) + this.hit * 0.12 * sin(Z * 44), 0.4, 0.05 * cos(Z * 1.7) + (near + this.hit) * 0.07 * sin(Z * 38));
        });
      } else this.hp0 = undefined;
      this.fx.update(f, b, dt, this);
    }
    /** 尾: つけ根から弓なりに、地にふれたら地をはう。体の向きに遅れてついてくる */
    oba(a, b, dt, Z) {
      hoI.copy(this.root.matrixWorld).invert();
      hoP.set(0, 0.12, -1.02).applyMatrix4(this.hip.matrixWorld).applyMatrix4(hoI);
      let dir = b.dir + a.spin;
      this.ty ??= dir;
      let lag = clamp(wrapAng(this.ty - dir), -1.6, 1.6);
      this.ty = dampAng(this.ty, dir, 5.5, dt);
      let fly = clamp(this.sp / 22) * (b.air ? 1 : 0),
        ry = (b.y || 0) + a.ay;
      this.tf = damp(this.tf ?? a.tf, a.tf, 9, dt);
      this.te = damp(this.te ?? a.te, a.te, 9, dt);
      this.tail.forEach((T, k) => {
        let n = 10,
          sg = T.L / n,
          p = [hoP.x + T.q * 0.12, hoP.y, hoP.z],
          pts = [p.slice()],
          an = PI + T.q * this.tf * 0.62,
          e0 = this.te + 0.35 - abs(T.q) * 0.25 - a.hip[0] * 0.2;
        for (let j = 1; j <= n; j++) {
          let v = j / n,
            y = an + lag * v * 1.1 + 0.1 * sin(Z * 1.6 - v * 3 + k) * v - T.q * this.tf * 0.35 * v,
            e = lerp(e0, -0.55 + 1.1 * v * v, smooth(v * 1.3)) * (1 - fly * 0.8) + 0.08 * sin(Z * 2 - v * 4 + k * 1.3) + fly * 0.16 * sin(Z * 9 - v * 6 + k);
          p = [p[0] + sin(y) * cos(e) * sg, max(0.1 + 0.03 * k - ry, p[1] + sin(e) * sg), p[2] + cos(y) * cos(e) * sg];
          pts.push(p);
        }
        let P = spline(pts, HO_TN);
        T.F = frames(P, orUp, T.F);
        // 平たい羽: 横を、地面と水平に
        T.tb.set(P, T.F);
      });
    }
    head3(t) {
      if (this.nest.visible) return t.set(0, 1.9, 0).applyMatrix4(this.nest.matrixWorld);
      return t.set(0, 0.2, 0.1).applyMatrix4(this.neck.matrixWorld);
    }
  };
