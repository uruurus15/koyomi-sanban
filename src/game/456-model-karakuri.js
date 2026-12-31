/* からくり姫のかたちと動き。+z が前、x の負が右。すその下は車輪で、足はない */
var KK_REST = {
    by: 0,
    bz: 0,
    lean: 0,
    pit: 0,
    hip: [0, 0, 0],
    chest: [0.02, 0.14, 0],
    head: [0.04, -0.14, 0.07],
    hr: [-0.72, 1.92, 0.62], // 右手: 傘
    sw: [0.12, 0.86, -0.5],
    op: 1, // 傘のひらき
    ks: 1,
    hl: [0.78, 1.98, 0.8], // 左手: 扇
    fd: [0.28, 1, 0.12],
    fo: 1,
    fs: 1,
    jaw: 0,
    lid: 0.16,
    // 背からのびる二本の腕と、刀
    er: [-1.55, 2.7, 0.1],
    el: [1.55, 2.7, 0.1],
    ka: [-0.42, 0.9, 0.1],
    kb: [0.42, 0.9, 0.1],
    sl: 0, // そでの広がり
    hem: 0, // すその広がり
  },
  kkKeys = (...k) => keys(KK_REST, k),
  KK_AIM = { chest: [0.12, -0.75, 0], head: [-0.05, 0.6, 0], hr: [-0.95, 1.9, -0.35], sw: [0.1, 0.02, 1], op: 0, hl: [0.95, 2.1, 0.75], fd: [0.4, 0.9, 0], fo: 0, pit: -0.1, jaw: 0.1, lid: 0.05 },
  KK_STAB = { chest: [0.3, 0.62, 0], head: [-0.2, -0.45, 0], hr: [-0.12, 1.85, 1.72], sw: [0.02, -0.02, 1], op: 0, hl: [1.1, 2.0, -0.55], fd: [0.7, 0.7, -0.2], fo: 0, pit: 0.2, bz: 0.35, jaw: 0.5, lid: 0 },
  KK_WIND = { chest: [-0.12, -0.2, 0], head: [-0.15, 0.1, 0], hr: [-1.1, 2.5, 0.1], hl: [1.1, 2.5, 0.1], ks: 0.01, fs: 0.01, jaw: 0.15, lid: 0.1, sw: [0, 0.3, 1], fd: [0, 0.3, 1] },
  KK_TWIRL = { chest: [0, 0, 0], head: [-0.1, 0.1, 0], hr: [-1.55, 2.25, 0.1], sw: [-0.7, 0.7, 0], op: 1, hl: [1.55, 2.25, 0.1], fd: [0.7, 0.7, 0], fo: 1, sl: 1, by: 0.12, jaw: 0.35, lid: 0 },
  KK_LIMP = { by: -0.62, bz: 0.25, hip: [0.95, 0, 0.06], chest: [0.35, 0, 0], head: [0.55, 0.15, 0.35], hr: [-0.75, 0.55, 1.35], sw: [-0.75, 0.12, 0.6], op: 0.35, hl: [0.85, 0.5, 1.3], fd: [0.8, 0.1, 0.5], fo: 0.3, jaw: 0.35, lid: 0.55, er: [-1.5, 0.8, 0.8], el: [1.6, 0.7, 0.6], ka: [-0.7, -0.2, 0.6], kb: [0.7, -0.2, 0.6], hem: 0.35 },
  KK_ROAR = { chest: [-0.3, 0, 0], head: [-0.2, 0, 0], hr: [-1.45, 2.5, 0.5], sw: [-0.6, 0.8, 0.1], op: 1, hl: [1.45, 2.5, 0.5], fd: [0.6, 0.8, 0.1], jaw: 0.95, lid: 0, by: 0.12, sl: 0.6 },
  KK_BACK = { chest: [0.1, 0, 0], head: [0.22, 0, 0], hr: [-0.26, 2.55, 0.62], hl: [0.26, 2.55, 0.62], ks: 0.01, fs: 0.01, sw: [0.6, 0.8, 0], fd: [-0.6, 0.8, 0], lid: 1, jaw: 0 },
  KK_LOOK = { chest: [0.2, 0, 0], head: [-0.12, 0, 0.32], hr: [-1.35, 2.35, 0.75], hl: [1.35, 2.35, 0.75], ks: 0.01, fs: 0.01, sw: [-0.2, 0.9, 0.3], fd: [0.2, 0.9, 0.3], lid: 0, jaw: 0.75, by: 0.16, pit: 0.1 },
  KK_POSES = {
    tsuki: kkKeys([0, {}], [24, KK_AIM, "o"], [31, { ...KK_AIM, chest: [0.1, -0.92, 0], hr: [-1.0, 1.9, -0.6] }], [38, KK_STAB, "q"], [44, KK_STAB]),
    tsuki2: (P) => kkKeys([0, KK_STAB], [P * 0.62, KK_AIM, "o"], [P - 5, { ...KK_AIM, chest: [0.1, -0.92, 0], hr: [-1.0, 1.9, -0.6] }], [P, KK_STAB, "q"], [P + 6, KK_STAB]),
    hiraku: kkKeys([0, KK_STAB], [14, { ...KK_AIM, hr: [-0.45, 2.0, 0.75], chest: [-0.1, -0.2, 0], sw: [0.05, 0.12, 1] }, "o"], [22, { ...KK_STAB, chest: [0.2, 0.1, 0], hr: [-0.3, 1.95, 1.35], sw: [0.03, 0.1, 1], op: 1 }, "q"], [40, { ...KK_STAB, chest: [0.15, 0.1, 0], hr: [-0.3, 1.95, 1.3], sw: [0.03, 0.12, 1], op: 1 }], [70, REST]),
    nageru: (P) => kkKeys([0, { hr: [-0.3, 1.85, 0.75], hl: [0.3, 1.85, 0.75], ks: 0.01, chest: [0.2, 0, 0] }], [P * 0.45, { hr: [-0.75, 3.35, -0.2], hl: [0.75, 3.35, -0.2], ks: 0.01, chest: [-0.34, 0, 0], head: [0.1, 0, 0], jaw: 0.2 }, "o"], [P * 0.68, { hr: [-0.8, 1.7, 1.5], hl: [0.8, 1.7, 1.5], ks: 0.01, chest: [0.25, 0, 0], jaw: 0.4 }, "q"], [P, { hr: [-0.3, 1.85, 0.75], hl: [0.3, 1.85, 0.75], ks: 0.01, chest: [0.2, 0, 0] }]),
    hirogeru: (P) =>
      kkKeys(
        [0, { hr: [-1.6, 2.0, 0.7], hl: [1.6, 2.0, 0.7], ks: 0.01, chest: [0.05, 0, 0] }],
        [P * 0.42, { hr: [0.55, 2.35, 0.85], hl: [-0.55, 2.15, 1.05], fd: [-0.5, 0.85, 0.2], ks: 0.01, chest: [0.32, 0, 0], head: [0.22, 0, 0], by: -0.12, jaw: 0, lid: 0.7 }, "o"],
        [P * 0.56, { hr: [0.68, 2.4, 0.75], hl: [-0.68, 2.2, 0.95], chest: [0.38, 0, 0] }],
        [P * 0.7, { hr: [-1.75, 2.2, 0.75], hl: [1.75, 2.2, 0.75], fd: [0.8, 0.6, 0], ks: 0.01, chest: [-0.12, 0, 0], head: [-0.1, 0, 0], by: 0.05, jaw: 0.4, lid: 0.05 }, "q"],
        [P, { hr: [-1.6, 2.0, 0.7], hl: [1.6, 2.0, 0.7], ks: 0.01, chest: [0.05, 0, 0] }],
      ),
    neji: kkKeys([0, {}], [24, { chest: [0.4, 0, 0], head: [0.2, 0, 0], hr: [-0.4, 1.6, 0.9], hl: [0.4, 1.6, 0.9], pit: 0.14, op: 0, fo: 0 }, "o"], [34, { chest: [-0.3, 0, 0], head: [-0.3, 0, 0], hr: [-1.3, 2.4, 0.5], hl: [1.3, 2.4, 0.5], pit: -0.12, jaw: 0.6, lid: 0, op: 1 }, "q"], [46, { chest: [-0.2, 0, 0], hr: [-1.3, 2.3, 0.5], hl: [1.3, 2.3, 0.5] }], [72, REST]),
    tsuru: kkKeys([0, {}], [14, { hr: [-0.24, 2.1, 0.95], hl: [0.24, 2.1, 0.95], ks: 0.01, fs: 0.01, head: [0.2, 0, 0], chest: [0.15, 0, 0], lid: 0.7 }, "o"], [24, { hr: [-1.3, 2.95, 0.3], hl: [1.3, 2.95, 0.3], ks: 0.01, fs: 0.01, head: [-0.3, 0, 0], chest: [-0.2, 0, 0], lid: 0, jaw: 0.3, by: 0.15, sl: 0.4 }, "q"], [48, { hr: [-1.3, 2.8, 0.4], hl: [1.3, 2.8, 0.4], ks: 0.01, fs: 0.01, head: [-0.2, 0, 0], chest: [-0.15, 0, 0], sl: 0.4 }]),
    down: kkKeys([0, {}], [7, { chest: [-0.4, 0.2, 0.1], head: [-0.5, 0.3, -0.2], hr: [-1.5, 2.9, 0], hl: [1.5, 2.9, 0], pit: -0.12, by: 0.15, jaw: 0.6, lid: 0 }, "o"], [18, KK_LIMP, "i"], [25, { ...KK_LIMP, by: -0.52 }], [32, KK_LIMP]),
    broke: kkKeys([0, { chest: [-0.4, 0.3, 0.1], head: [-0.4, 0.2, 0.2], hr: [-1.4, 2.6, 0], hl: [1.4, 2.6, 0], jaw: 0.5, lid: 0 }], [22, { ...KK_LIMP, by: -0.4 }, "o"], [60, { ...KK_LIMP, by: -0.4 }], [72, KK_ROAR, "q"], [108, KK_ROAR], [126, REST]),
  },
  kkStyle = (kind, r, e) => ({
    r,
    ln: { face: "#5c2030", hair: "#05030c", robe: "#4a0618", lining: "#100828", obi: "#4a240c", wood: "#4a2010", brass: "#4a2808", dark: "#06040c", steel: "#1c2048", red: "#3a0616", white: "#4c3c6c", cord: "#043834", horn: "#4a1814", silver: "#2c3058", kasa: "#4a0618", tooth: "#6a3a28" }[kind],
    st: { face: [0.84, 0.66, 0.76], hair: [0.5, 0.46, 0.76], robe: [0.62, 0.36, 0.52], lining: [0.5, 0.44, 0.76], obi: [0.72, 0.5, 0.54], wood: [0.72, 0.48, 0.5], brass: [0.74, 0.48, 0.42], dark: [0.8, 0.8, 0.9], steel: [0.6, 0.64, 0.86], red: [0.62, 0.36, 0.52], white: [0.74, 0.66, 0.86], cord: [0.55, 0.66, 0.8], horn: [0.76, 0.5, 0.5], silver: [0.66, 0.66, 0.86], kasa: [0.66, 0.42, 0.56], tooth: [0.8, 0.66, 0.7] }[kind],
    ...e,
  }),
  kkP = vec(),
  kkQ = vec(),
  kkE = vec(),
  kkA = vec(),
  kkT = vec(),
  kkN = vec(),
  kkPole = vec(),
  kkFwd = vec(0, 0, 1),
  kkM = new Matrix4(),
  kkB = new Matrix4(),
  kkQt = new Quaternion(),
  /** 真鍮の歯車。y 軸まわり */
  gearG = (b, x, y, z, r, n, h, T, e = {}) => {
    let G = kkStyle("brass", T.brass, { g: -1, lw: 0.8, ...e });
    b.surf(n * 4, 3, (u, v) => {
      let k = Math.round(u * n * 4),
        R = [0.45, k % 4 < 2 ? 1 : 0.8, k % 4 < 2 ? 1 : 0.8, 0.45][Math.round(v * 3)] * r,
        a = u * TAU;
      return [x + sin(a) * R, y + (v < 0.5 ? -h / 2 : h / 2), z + cos(a) * R];
    }, { ...G, wrap: !0, uv: (u, v) => [0.5, 0.3 + v * 0.4] });
    for (let k = 0; k < 4; k++) { let a = (k / 4) * PI; b.tube([[x - sin(a) * r * 0.5, y, z - cos(a) * r * 0.5], [x + sin(a) * r * 0.5, y, z + cos(a) * r * 0.5]], [[h * 0.34, r * 0.07], [h * 0.34, r * 0.07]], { ...G, n: 2, m: 6 }); }
    b.ball(x, y, z, r * 0.2, h * 0.8, r * 0.2, { ...G, n: 6, m: 10 });
  },
  KarakuriModel = class {
    constructor(scene) {
      let S = (this.S = inkUniforms({ key: [-0.42, 0.78, 0.46], rim: "#ffd8a0", rimK: 0.7, line: 0.017, sun: 0.24, inner: [0.34, 0.1, 0.12] })),
        T = (this.T0 = karakuriTex()),
        r = rng(23),
        M = (this.M = {});
      for (let k of ["body", "head", "robe", "tool", "slv"]) M[k] = inkMat(S, T.map);
      M.head.gu.uWv.value.set(0.03, 0.04);
      M.robe.gu.uWv.value.set(0.04, 0.05);
      M.slv.gu.uWv.value.set(0.06, 0.07);
      this.root = node(scene);
      this.sc = node(this.root);
      this.sc.scale.setScalar(1.08);
      this.base = node(this.sc);
      this.hip = node(this.sc, 0, 1.5, 0);
      this.chest = node(this.hip, 0, 0.05, 0);
      this.neck = node(this.chest, 0, 1.02, 0.03);
      this.neck.scale.setScalar(1.22);
      this.sway = [new Sway(), new Sway(), new Sway()];
      this.buildSkirt(T, r);
      this.buildTorso(T, r);
      this.buildHead(T, r);
      this.buildArms(T, r);
      this.buildTools(T, r);
      this.fx = new KarakuriFx(scene, this);
      this.P = setPose({}, KK_REST);
      this.T = {};
      this.t = 0;
      this.spin = 0;
      this.key = 0;
      this.roll = 0;
      this.last = vec();
      this.mouth = vec();
      this.hands = [vec(), vec()];
      this.tips = [vec(), vec()];
      this.edges = [0, 1].map(() => [vec(), vec()]);
      this.bump = 0;
      this.oni = 0;
      this.sink = 0;
    }
    buildSkirt(T, r) {
      // 車輪のついた台
      let b = new Builder(kkStyle("wood", T.dwood));
      lathe(b, 0, 0, 0, [[0, 0.16], [1.02, 0.16], [1.12, 0.22], [1.12, 0.36], [1.02, 0.4], [0, 0.4]], { ...kkStyle("wood", T.dwood), m: 28 });
      b.tube(Array.from({ length: 25 }, (_, k) => [sin((k / 24) * TAU) * 1.13, 0.29, cos((k / 24) * TAU) * 1.13]), 0.035, { ...kkStyle("brass", T.brass), n: 36, m: 7, g: -1, lw: 0.7 });
      addMesh(b, this.M.body, this.base);
      this.wheels = [0, 1, 2, 3].map((k) => {
        let a = (k + 0.5) * (PI / 2),
          n = node(this.base, sin(a) * 1.0, 0.24, cos(a) * 1.0),
          w = new Builder(kkStyle("wood", T.wood));
        w.at(0, 0, 0, 0, 0, PI / 2);
        lathe(w, 0, -0.07, 0, [[0, 0], [0.2, 0], [0.24, 0.02], [0.24, 0.12], [0.2, 0.14], [0, 0.14]], { ...kkStyle("wood", T.wood), m: 18 });
        gearG(w, 0, 0.09, 0, 0.17, 8, 0.05, T);
        w.off();
        addMesh(w, this.M.body, n);
        return n;
      });
      // すそ: 白と藍の下がさね、そのうえに緋の打掛
      this.hemN = node(this.sc, 0, 0.3, 0);
      let q = new Builder(kkStyle("robe", T.robe)),
        prof = (v) => [lerp(0.5, 1.52, v ** 1.35) + 0.06 * sin(v * 5), 1.3 * (1 - v)],
        ring = (R, y0, tex, st, k, f0) =>
          q.surf(60, 9, (u, v) => {
            let a = u * TAU,
              [x, y] = prof(v),
              o = x * R + 0.045 * v * sin(a * 11 + f0);
            return [sin(a) * o, y + y0 * v, cos(a) * o * 0.98];
          }, { ...kkStyle(st, tex), wrap: !0, uv: (u, v) => [(u * k) % 1, v], w: (u, v) => v * v * 0.35 });
      ring(0.9, -0.1, T.lining, "lining", 3, 0);
      ring(0.955, -0.04, T.white, "white", 3, 1);
      for (let d of [0, 1])
        q.surf(72, 12, (u, v) => {
          let gap = lerp(0.1, 0.5, v),
            a = PI + (u - 0.5) * 2 * (PI - gap),
            [x, y] = prof(v),
            o = x * 1.04 + 0.075 * v * sin(a * 9 + 0.6) + 0.05 * v * v * sin(a * 17) - d * 0.035;
          // うしろは、裾をひく
          return [sin(a) * o, y + 0.02 - 0.05 * v + d * 0.0, cos(a) * o * (cos(a) < 0 ? 1 + 0.2 * v * v : 1)];
        }, { ...(d ? kkStyle("lining", T.lining) : {}), flip: !d, lw: d ? 0 : 1.1, uv: (u, v) => [u, v], w: (u, v) => v * v * 0.45 });
      // ふき(綿の入ったすそ)
      q.tube(Array.from({ length: 41 }, (_, k) => {
        let u = k / 40,
          a = PI + (u - 0.5) * 2 * (PI - 0.5),
          o = 1.52 * 1.04 + 0.06 + 0.075 * sin(a * 9 + 0.6) + 0.05 * sin(a * 17);
        return [sin(a) * o, -0.02, cos(a) * o * (cos(a) < 0 ? 1.2 : 1)];
      }), 0.075, { ...kkStyle("obi", T.obi), n: 70, m: 9, w: 0.45, uv: (a, v) => [(v * 5) % 1, 0.4 + 0.2 * cos(a * TAU)] });
      // 前みごろのえり
      for (let s of [-1, 1])
        q.tube(Array.from({ length: 9 }, (_, k) => {
          let v = k / 8,
            [x, y] = prof(v),
            a = s * lerp(0.1, 0.5, v),
            o = x * 1.04 + 0.05 + 0.075 * v * sin((PI * 2 - a * s) * 9 + 0.6) * 0.3;
          return [sin(a) * o, y + 0.02 - 0.05 * v, cos(a) * o];
        }), [[0.1, 0.045], [0.13, 0.06]], { ...kkStyle("obi", T.obi), n: 20, m: 8, uv: (a, v) => [0.3 + 0.16 * cos(a * TAU), (v * 2) % 1], w: (a, v) => v * v * 0.4 });
      addMesh(q, this.M.robe, this.hemN);
    }
    buildTorso(T, r) {
      let b = new Builder(kkStyle("robe", T.robe)),
        UV = (a, v, p) => [clamp(0.5 + p[0] * 0.42 + (p[2] < 0 ? 0.3 : 0)), clamp(0.5 - p[1] * 0.36)];
      b.tube([[0, -0.2, 0], [0, 0.1, 0], [0, 0.42, 0.02], [0, 0.7, 0], [0, 0.88, -0.01], [0, 0.98, 0]], [[0.52, 0.5], [0.46, 0.42], [0.5, 0.42], [0.56, 0.38], [0.4, 0.3], [0.2, 0.2]], { n: 22, m: 32, uv: UV });
      // かさねえり
      for (let [k, tex, st] of [[0, T.white, "white"], [1, T.lining, "lining"], [2, T.obi, "obi"]])
        for (let s of [-1, 1])
          b.tube([[s * 0.13, 1.02 - k * 0.03, -0.16 - k * 0.03], [s * (0.24 + k * 0.045), 0.96 - k * 0.03, 0.08], [s * (0.15 + k * 0.05), 0.72 - k * 0.01, 0.33 + k * 0.012], [-s * (0.03 - k * 0.03), 0.4, 0.43 + k * 0.012 + (s > 0 ? 0.015 : 0)]], [[0.055, 0.035], [0.065, 0.04], [0.07, 0.035], [0.05, 0.03]], { ...kkStyle(st, tex), n: 16, m: 8, lw: 0.8, uv: (a, v) => [0.5 + 0.5 * cos(a * TAU), v] });
      b.tube([[-0.14, 1.03, -0.17], [0, 1.05, -0.24], [0.14, 1.03, -0.17]], [[0.05, 0.04], [0.06, 0.04], [0.05, 0.04]], { ...kkStyle("white", T.white), n: 8, m: 8, lw: 0.8 });
      // 首すじ(木の継ぎ目)
      b.tube([[0, 0.86, 0.02], [0, 1.2, 0.03]], [[0.15, 0.15], [0.14, 0.14]], { ...kkStyle("face", T.lid), n: 3, m: 16, uv: () => [0.5, 0.8] });
      // 帯
      b.tube([[0, -0.12, 0], [0, 0.12, 0], [0, 0.36, 0.01]], [[0.565, 0.53], [0.53, 0.49], [0.555, 0.49]], { ...kkStyle("obi", T.obi), n: 5, m: 34, uv: (u, v) => [(u * 3) % 1, v], shape: (a) => [cos(a), sin(a)] });
      b.tube(Array.from({ length: 21 }, (_, k) => [sin((k / 20) * TAU) * 0.56, 0.13, cos((k / 20) * TAU) * 0.52]), 0.036, { ...kkStyle("cord", T.cord), n: 34, m: 7, lw: 0.7 });
      b.ball(0, 0.13, 0.54, 0.1, 0.085, 0.06, { ...kkStyle("brass", T.brass), n: 8, m: 14, g: -1 });
      // 前にたらした帯(まないた帯)
      b.surf(8, 14, (u, v) => [(u - 0.5) * lerp(0.46, 0.66, v), 0.02 - v * 1.24, 0.6 + 0.34 * smooth(v) + 0.05 * sin(v * 5) - 0.24 * (u - 0.5) ** 2], { ...kkStyle("obi", T.obi), flip: !0, uv: (u, v) => [0.05 + u * 0.46, (v * 1.0) % 1], w: (u, v) => v * 0.4 });
      b.surf(8, 14, (u, v) => [(u - 0.5) * lerp(0.46, 0.66, v), 0.02 - v * 1.24, 0.57 + 0.34 * smooth(v) + 0.05 * sin(v * 5) - 0.24 * (u - 0.5) ** 2], { ...kkStyle("lining", T.lining), w: (u, v) => v * 0.4 });
      for (let s of [-1, 1]) {
        b.clump([[0, 0.06, 0.52], [s * 0.3, 0.22, 0.66], [s * 0.5, 0.06, 0.62], [s * 0.3, -0.06, 0.64], [0, 0.0, 0.62]], [[0.1, 0.06], [0.17, 0.09], [0.19, 0.09], [0.15, 0.08], [0.08, 0.05]], { ...kkStyle("obi", T.obi), n: 14, m: 10, out: () => [0, 0, 1], uv: (u, v) => [0.2 + 0.2 * cos(u * TAU), 0.1 + v * 0.8] });
        for (let k = 0; k < 5; k++) b.tube([[s * (0.2 + k * 0.03), -1.2, 0.95], [s * (0.2 + k * 0.03) + 0.01, -1.38, 0.97]], 0.02, { ...kkStyle("red", T.red), n: 3, m: 5, lw: 0.6, w: 0.5 });
      }
      b.ball(0, 0.04, 0.66, 0.12, 0.13, 0.09, { ...kkStyle("obi", T.obi), n: 8, m: 14 });
      // 肩
      for (let s of [-1, 1]) b.at(s * 0.45, 0.74, 0, 0, 0, -s * 0.5).ball(0, 0, 0, 0.27, 0.2, 0.26, { n: 10, m: 16, uv: UV, lw: 0.6 }).off();
      // 背の歯車の座
      b.at(0, 0.5, -0.4, -PI / 2, 0, 0);
      gearG(b, 0, 0.02, 0, 0.4, 14, 0.08, T);
      b.off();
      addMesh(b, this.M.robe, this.chest);
      // ぜんまいのねじ
      let k = new Builder(kkStyle("brass", T.brass, { g: -1 }));
      k.tube([[0, 0, 0.1], [0, 0, -0.62]], [[0.075, 0.075], [0.065, 0.065]], { n: 4, m: 12, up: [0, 1, 0] });
      k.ball(0, 0, -0.62, 0.12, 0.12, 0.12, { n: 9, m: 14 });
      for (let s of [-1, 1]) {
        k.tube(Array.from({ length: 21 }, (_, j) => { let a = (j / 20) * TAU; return [s * (0.4 - cos(a) * 0.32), sin(a) * 0.29 * (1 + 0.24 * (1 - cos(a)) * 0.5), -0.66]; }), [[0.085, 0.07], [0.085, 0.07]], { n: 30, m: 10, up: [0, 0, 1] });
        k.ball(s * 0.73, 0, -0.66, 0.1, 0.1, 0.09, { n: 7, m: 11 });
      }
      addMesh(k, this.M.tool, (this.keyN = node(this.chest, 0, 0.5, -0.46)));
    }
    buildHead(T, r) {
      let H = (this.head = node(this.neck)),
        FU = (a, v, p) => [p[2] > -0.05 ? 0.5 + p[0] * 1.02 : 0.02, clamp(0.5 - (p[1] - 0.42) * 1.0)],
        shape = (x, y, z) => 1 - 0.2 * max(0, -y) ** 1.4 * (0.35 + abs(x)) + 0.03 * max(0, y),
        shell = (tex, side) => {
          let b = new Builder(kkStyle("face", tex));
          b.ball(0, 0.44, 0.02, 0.47, 0.47, 0.46, { n: 28, m: 40, uv: FU, f: shape, ...(side ? { skip: (u) => (side < 0 ? u < 0.5 : u >= 0.5) } : {}) });
          for (let s of side ? [side] : [-1, 1]) {
            b.at(s * 0.45, 0.42, -0.02, 0, s * 0.5, -s * 0.12).plate([-0.05, -0.12, 0.05, -0.1, 0.08, 0.06, 0.02, 0.14, -0.05, 0.1], 0.07, { ...kkStyle("face", T.lid), uv: () => [0.5, 0.8], bulge: 0.4, lw: 0.7 }).off();
          }
          if (!side || side > 0) b.ball(0, 0.335, 0.462, 0.028, 0.036, 0.035, { ...kkStyle("face", T.lid), n: 8, m: 12, lw: 0.12, uv: () => [0.5, 0.85] });
          let n = node(H);
          addMesh(b, this.M.head, n);
          return n;
        };
      this.hime = shell(T.face, 0);
      this.oniR = shell(T.oni, 1);
      this.oniL = shell(T.oni, -1);
      // 割れ面の下
      let m = new Builder(kkStyle("dark", T.mech));
      m.ball(0, 0.44, 0, 0.42, 0.43, 0.41, { n: 18, m: 26, lw: 0, uv: (a, v, p) => [clamp(0.5 + p[0] * 1.1), clamp(0.5 - (p[1] - 0.44) * 1.1)] });
      for (let [x, y, z, q, n] of [[-0.12, 0.66, 0.37, 0.11, 9], [-0.31, 0.3, 0.29, 0.12, 9], [-0.36, 0.52, 0.2, 0.08, 7], [-0.12, 0.28, 0.41, 0.07, 7]]) {
        m.at(x, y, z, PI / 2 - 0.1, 0, 0);
        gearG(m, 0, 0, 0, q, n, 0.05, T);
        m.off();
      }
      // のこった面のふち
      m.tube(Array.from({ length: 15 }, (_, k) => { let q = (k / 14) * 2.7 - 1.35, z = 0.02 + cos(q) * 0.472; return [0.012 * sin(k * 2.4), 0.44 + sin(q) * 0.472, z]; }), 0.016, { ...kkStyle("dark", T.dark), n: 26, m: 6, lw: 0.6 });
      addMesh(m, this.M.head, (this.mech = node(H)));
      this.mech.visible = !1;
      let lens = new Builder(kkStyle("brass", T.brass, { g: -1 }));
      lens.tube(Array.from({ length: 17 }, (_, k) => [sin((k / 16) * TAU) * 0.13, cos((k / 16) * TAU) * 0.13, 0.05]), 0.032, { n: 24, m: 8 });
      lens.ball(0, 0, 0, 0.125, 0.125, 0.09, { ...kkStyle("red", T.lens, { b: 1.4 }), n: 10, m: 18, uv: (u, v, p) => [0.5 + p[0] * 3.8, 0.5 - p[1] * 3.8] });
      addMesh(lens, this.M.head, (this.lens = node(H, -0.185, 0.45, 0.4)));
      this.lens.rotation.y = -0.32;
      this.lens.visible = !1;
      // 口の中と、くちびる
      let b = new Builder(kkStyle("hair", T.hair));
// 姫の口は、小さくほほえむ。鬼の口は、あごごと開く
      let lo = new Builder(kkStyle("red", T.lip)),
        lh = new Builder(kkStyle("red", T.lip));
      lo.tube([[-0.062, 0.232, 0.446], [-0.028, 0.244, 0.46], [0, 0.236, 0.464], [0.028, 0.244, 0.46], [0.062, 0.232, 0.446]], [[0.006, 0.006], [0.019, 0.018], [0.016, 0.016], [0.019, 0.018], [0.006, 0.006]], { ...kkStyle("red", T.lip), n: 12, m: 8, lw: 0.4 });
      addMesh(lo, this.M.head, (this.lipO = node(H)));
      lh.tube([[-0.07, 0.278, 0.44], [-0.032, 0.268, 0.459], [0, 0.262, 0.463], [0.032, 0.268, 0.459], [0.07, 0.278, 0.44]], [[0.004, 0.004], [0.018, 0.014], [0.013, 0.013], [0.018, 0.014], [0.004, 0.004]], { n: 14, m: 8, lw: 0.4 });
      addMesh(lh, this.M.head, (this.lipH = node(H)));
      let ll = new Builder(kkStyle("red", T.lip));
      ll.ball(0, 0, 0.012, 0.033, 0.017, 0.014, { n: 8, m: 14, lw: 0.4 });
      this.lipL = node(this.lipH, 0, 0.243, 0.444);
      addMesh(ll, this.M.head, this.lipL);
      let lm = new Builder(kkStyle("dark", T.dark));
      lm.ball(0, 0, 0, 0.034, 0.03, 0.012, { n: 8, m: 14, lw: 0 });
      this.lipM = node(this.lipH, 0, 0.252, 0.446);
      addMesh(lm, this.M.head, this.lipM);
      // 髪: うしろへ結いあげる
      let hs = (e) => kkStyle("hair", T.hair, { n: 13, m: 9, lw: -0.8, ...e }),
        out = (p) => [p[0], p[1] - 0.4, p[2]];
      b.ball(0, 0.5, -0.06, 0.5, 0.49, 0.47, { ...hs(), n: 18, m: 26, skip: (u, v) => { let a = u * TAU, z = cos(a) * sin((1 - v) * PI); return z > 0.42 && v < 0.82; }, uv: (u, v) => [abs(((u * 6) % 1) * 2 - 1), 1 - v] });
      for (let k = -6; k <= 6; k++) {
        let a = k * 0.235,
          c = abs(k) / 6;
        b.clump([[sin(a) * 0.4, 0.75 - c * c * 0.2, 0.03 + cos(a) * 0.38], [sin(a) * 0.5, 0.94 - c * 0.18, cos(a) * 0.36], [sin(a) * 0.44, 1.03 - c * 0.15, cos(a) * 0.1], [sin(a) * 0.12, 0.98, -0.22]], [[0.05, 0.03], [0.115, 0.09], [0.11, 0.08], [0.05, 0.04]], hs({ out }));
      }
      for (let s of [-1, 1]) {
        // びん(横のはり)
        for (let q = 0; q < 3; q++) b.clump([[s * 0.4, 0.62 - q * 0.1, 0.2 - q * 0.08], [s * (0.66 + 0.03 * q), 0.6 - q * 0.12, 0.12 - q * 0.1], [s * (0.68 - q * 0.04), 0.6 - q * 0.1, -0.16 - q * 0.06], [s * 0.28, 0.66, -0.42]], [[0.05, 0.04], [0.13, 0.08], [0.13, 0.08], [0.05, 0.05]], hs({ out: (p) => [s, 0.1, 0] }));
        // まげの輪
        b.tube(Array.from({ length: 19 }, (_, k) => { let a = (k / 18) * TAU; return [s * (0.24 - cos(a) * 0.2 + 0.05), 1.22 + sin(a) * 0.29, -0.16 - 0.05 * sin(a)]; }), [[0.13, 0.1], [0.13, 0.1]], { ...hs({ lw: 1 }), n: 28, m: 12, up: [0, 0, 1], uv: (a, v) => [0.5 + 0.5 * cos(a * TAU), abs(((v * 2) % 1) * 2 - 1)] });
        // こめかみの、ひとふさ
        b.clump([[s * 0.43, 0.56, 0.2], [s * 0.5, 0.3, 0.24], [s * 0.47, 0.02, 0.26], [s * 0.49, -0.2, 0.28]], [[0.05, 0.035], [0.075, 0.045], [0.06, 0.035], [0, 0]], hs({ out: (p) => [s, 0, 0.6], w: (a, v) => v * v * 0.5 }));
        // かんざし: 扇のようにさした、べっ甲
        for (let q = 0; q < 4; q++) {
          let a = 0.5 + q * 0.36,
            x = sin(a),
            y = cos(a),
            G = kkStyle("brass", T.brass, { g: -1, lw: 0.7 });
          b.tube([[s * x * 0.3, 0.86 + y * 0.18, -0.02 - q * 0.02], [s * x * 1.02, 0.86 + y * 0.72, 0.06 - q * 0.02]], [[0.024, 0.024], [0.03, 0.03]], { ...G, n: 3, m: 7 });
          b.ball(s * x * 1.07, 0.86 + y * 0.76, 0.06 - q * 0.02, 0.07, 0.07, 0.045, { ...(q % 2 ? kkStyle("red", T.red) : G), n: 7, m: 11 });
        }
        // 花かんざし
        for (let [fx0, fy, fz, R] of [[0.47, 0.88, 0.24, 0.16], [0.6, 0.7, 0.2, 0.12]])
          for (let k = 0; k < 6; k++) {
            let a = (k / 5) * TAU + 0.3;
            if (k === 5) b.ball(s * fx0, fy, fz + 0.06, R * 0.26, R * 0.26, R * 0.2, { ...kkStyle("brass", T.brass, { g: -1, lw: 0.6 }), n: 6, m: 10 });
            else b.at(s * fx0 + sin(a) * R * 0.6, fy + cos(a) * R * 0.6, fz, 0, 0, -a).ball(0, 0, 0, R * 0.42, R * 0.52, R * 0.2, { ...kkStyle(R > 0.14 ? "red" : "white", R > 0.14 ? T.lip : T.white), n: 7, m: 11, lw: 0.7 }).off();
          }
        // びらびら
        for (let k = 0; k < 5; k++) {
          let x = s * (0.55 + k * 0.032),
            z = 0.26 - k * 0.012,
            L = 0.34 + 0.07 * sin(k * 2.1);
          b.tube([[x, 0.66, z], [x, 0.66 - L, z]], 0.007, { ...kkStyle("silver", T.silver), n: 4, m: 4, lw: 0.4, w: (a, v) => v * 0.7 });
          b.at(x, 0.64 - L, z).plate([-0.028, 0.03, 0.028, 0.03, 0.02, -0.06, 0, -0.08, -0.02, -0.06], 0.014, { ...kkStyle("silver", T.silver), g: -1, lw: 0.5, w: 0.7 }).off();
        }
      }
      b.ball(0, 0.98, -0.16, 0.24, 0.13, 0.22, { ...kkStyle("red", T.red), n: 9, m: 16 });
      // 金の前ざし(天冠)
      for (let k = -2; k <= 2; k++) b.at(k * 0.12, 1.02 - abs(k) * 0.035, 0.27 - abs(k) * 0.03, -0.3, k * 0.25, -k * 0.2).plate([-0.05, -0.06, 0.05, -0.06, 0.07, 0.08, 0, 0.24 - abs(k) * 0.03, -0.07, 0.08], 0.04, { ...kkStyle("brass", T.brass), g: -1, bulge: 0.5 }).off();
      b.ball(0, 1.05, 0.31, 0.045, 0.055, 0.035, { ...kkStyle("red", T.red), n: 7, m: 11 });
      addMesh(b, this.M.head, H);
      // 目
      this.eyes = [1, -1].map((s) => {
        let n = node(H, s * 0.195, 0.44, 0.345),
          e = new Builder(kkStyle("white", T.eye, { b: 0.55 }));
        n.rotation.set(-0.02, s * 0.3, 0);
        e.ball(0, 0, 0, 0.142, 0.146, 0.125, { n: 14, m: 24, ln: "#2c1020", uv: (u, v, p) => [p[2] >= 0 ? 0.25 + p[0] * 1.62 : 0.75 - p[0] * 1.62, 0.5 - p[1] * 3.3] });
        let g = node(n);
        addMesh(e, this.M.head, g);
        let l = node(n),
          c = new Builder(kkStyle("face", T.lid));
        c.ball(0, 0, 0, 0.155, 0.16, 0.14, { n: 16, m: 22, ln: "#2c1020", skip: (u, v) => v < 0.5, uv: (u, v) => [0.5, (v - 0.5) / 0.5] });
        addMesh(c, this.M.head, l);
        return { n, g, l, s };
      });
      // 下あご
      let j = new Builder(kkStyle("face", T.jaw)),
        J = (this.jaw = node(H, 0, 0.24, 0.12));
      j.ball(0, -0.09, 0.225, 0.118, 0.13, 0.098, { n: 14, m: 24, f: (x, y, z) => 1 - 0.08 * max(0, y), uv: (u, v, p) => [clamp(0.5 + p[0] * 3), clamp(-p[1] * 4.2)] });
      this.fang = node(J);
      let g = new Builder(kkStyle("tooth", T.tooth));
      for (let k = -2; k <= 2; k++) tooth(g, [k * 0.045, 0.02, 0.33 - abs(k) * 0.015], [k * 0.045, 0.02 + (abs(k) === 2 ? 0.12 : 0.05), 0.345 - abs(k) * 0.015], 0.024, kkStyle("tooth", T.tooth, { lw: 0.5 }));
      addMesh(j, this.M.head, J);
      addMesh(g, this.M.head, this.fang);
      // 角と、上のきば
      this.horns = [-1, 1].map((s) => {
        let n = node(H, s * 0.24, 0.83, 0.26),
          h = new Builder(kkStyle("horn", T.horn));
        h.tube([[0, -0.05, 0], [s * 0.05, 0.2, 0.08], [s * 0.16, 0.44, 0.1], [s * 0.2, 0.68, 0.02]], [[0.085, 0.085], [0.075, 0.075], [0.05, 0.05], [0, 0]], { n: 14, m: 12 });
        addMesh(h, this.M.head, n);
        return n;
      });
      let u = new Builder(kkStyle("tooth", T.tooth));
      u.ball(0, 0.2, 0.3, 0.125, 0.09, 0.125, { ...kkStyle("dark", T.dark), n: 8, m: 14, lw: 0 });
      for (let s of [-1, 1]) tooth(u, [s * 0.075, 0.25, 0.44], [s * 0.085, 0.1, 0.455], 0.03, kkStyle("tooth", T.tooth, { lw: 0.6 }));
      for (let k = -1; k <= 1; k++) tooth(u, [k * 0.04, 0.25, 0.455], [k * 0.04, 0.19, 0.46], 0.024, kkStyle("tooth", T.tooth, { lw: 0.5 }));
      addMesh(u, this.M.head, (this.fangU = node(H)));
      // ほどけた髪(鬼女から)
      let w = new Builder(kkStyle("hair", T.wild));
      for (let k = 0; k < 26; k++) {
        let a = PI + ((k + 0.5) / 26 - 0.5) * 4.3,
          x = sin(a),
          z = cos(a),
          L = 0.9 + r() * 0.75,
          o = r() * 0.4;
        w.clump([[x * 0.42, 0.52 + r() * 0.3, z * 0.42 - 0.04], [x * (0.75 + o * 0.4), 0.6 + o * 0.5, z * (0.7 + o * 0.3) - 0.1], [x * (0.95 + o), 0.3 - L * 0.3, z * (0.8 + o * 0.6) - 0.16], [x * (1.0 + o * 1.4), 0.2 - L * 0.7, z * (0.85 + o) - 0.2], [x * (1.2 + o * 1.7), 0.24 - L, z * (1 + o) - 0.24]], [[0.05, 0.04], [0.11, 0.06], [0.1, 0.06], [0.06, 0.04], [0, 0]], kkStyle("hair", T.wild, { n: 13, m: 7, lw: -0.8, out: (p) => [x, 0.2, z], w: (a, v) => v * v * 0.7 }));
      }
      addMesh(w, this.M.head, (this.wild = node(H)));
    }
    buildArms(T, r) {
      let W = kkStyle("wood", T.wood),
        G = kkStyle("brass", T.brass, { g: -1, lw: 0.7 }),
        bone = (b, L, w0, w1) => {
          b.ball(0, 0, 0, w0 * 1.25, w0 * 1.25, w0 * 1.25, { ...G, n: 9, m: 14 });
          b.tube([[0, -w0 * 0.8, 0], [0, -L * 0.4, 0], [0, -L + w1 * 0.8, 0]], [[w0 * 0.75, w0 * 0.75], [w0 * 1.1, w0 * 1.1], [w1 * 0.85, w1 * 0.85]], { ...W, n: 9, m: 14, uv: (a, v) => [0.5 + 0.5 * cos(a * TAU), v] });
          b.tube([[0, -L * 0.42 - 0.03, 0], [0, -L * 0.42 + 0.03, 0]], [[w0 * 1.16, w0 * 1.16], [w0 * 1.16, w0 * 1.16]], { ...G, n: 2, m: 14 });
        },
        hand = (s) => {
          // にぎった手。柄は y 軸
          let g = new Builder(W);
          g.ball(0, -0.02, -0.1, 0.09, 0.09, 0.09, { ...G, n: 8, m: 12 });
          g.ball(0, 0, -0.03, 0.095, 0.15, 0.095, { n: 9, m: 14, uv: () => [0.55, 0.4] });
          for (let k = 0; k < 4; k++) {
            let y = (k - 1.5) * 0.074,
              P = Array.from({ length: 6 }, (_, j) => { let q = 2.2 - (j / 5) * 3.7; return [s * sin(q) * 0.1, y, cos(q) * 0.1 + 0.02]; });
            g.tube(P, [[0.044, 0.04], [0.042, 0.038], [0.03, 0.03]], { n: 9, m: 8, lw: 0.7, uv: () => [0.6, 0.4] });
            g.ball(P[5][0], y, P[5][2], 0.028, 0.026, 0.03, { ...kkStyle("red", T.nail), n: 5, m: 7, lw: 0.4 });
          }
          g.tube([[-s * 0.08, 0.1, -0.04], [-s * 0.09, 0.16, 0.04], [0, 0.16, 0.1]], [[0.045, 0.042], [0.042, 0.04], [0.03, 0.03]], { n: 7, m: 8, lw: 0.7, uv: () => [0.6, 0.4] });
          return g;
        };
      this.arms = [-1, 1].map((s) => {
        let u = node(this.sc),
          l = node(this.sc),
          h = node(this.sc),
          p = node(this.sc),
          b = new Builder(kkStyle("robe", T.robe));
        b.tube([[0, 0.12, 0], [0, -0.2, 0], [0, -0.58, 0], [0, -0.82, 0]], [[0.24, 0.23], [0.25, 0.24], [0.27, 0.27], [0.23, 0.23]], { n: 10, m: 20, uv: (a, v) => [(0.1 + 0.3 * (0.5 + 0.5 * cos(a * TAU))), 0.1 + v * 0.4] });
        addMesh(b, this.M.robe, u);
        let c = new Builder(W);
        bone(c, 0.76, 0.1, 0.075);
        // そで口
        for (let q of [0, 1]) c.tube([[0, 0.12, 0], [0, -0.16, 0], [0, -0.44, 0]], [[0.22 - q * 0.03, 0.22 - q * 0.03], [0.26 - q * 0.02, 0.26 - q * 0.02], [0.33 - q * 0.015, 0.31 - q * 0.015]], { ...(q ? kkStyle("lining", T.lining, { lw: 0 }) : kkStyle("robe", T.robe)), flip: !!q, n: 7, m: 22, uv: (a, v) => [0.5 + 0.3 * cos(a * TAU), 0.5 + v * 0.3] });
        c.tube(Array.from({ length: 19 }, (_, k) => [sin((k / 18) * TAU) * 0.33, -0.44, cos((k / 18) * TAU) * 0.31]), 0.03, { ...kkStyle("obi", T.obi), n: 26, m: 7, lw: 0.7 });
        addMesh(c, this.M.robe, l);
        addMesh(hand(s), this.M.body, h);
        // 長いたもと。ひじから手首にかけて、まっすぐたれる
        let q = new Builder(kkStyle("robe", T.robe)),
          E = [-0.38, -0.5, -0.36, -1.3, -0.24, -1.46, 0.1, -1.5, 0.34, -1.42, 0.42, -1.2, 0.4, -0.5, 0.34, 0.16, -0.36, 0.1];
        q.plate(E, 0.15, { bulge: 0.35, rings: 4, uv: (d, v, p) => [clamp(0.5 + p[0] * 0.75), clamp(0.06 - p[1] * 0.62)], w: (d, v, p) => clamp(-p[1] / 1.5) ** 1.5 * 0.9 });
        q.tube([[0.335, 0.12, 0], [0.42, -0.5, 0], [0.44, -1.2, 0], [0.34, -1.45, 0], [0.1, -1.53, 0], [-0.25, -1.49, 0], [-0.38, -1.3, 0]], 0.035, { ...kkStyle("obi", T.obi), n: 30, m: 7, lw: 0.7, w: (a, v) => min(1, v * 1.4) * 0.8 });
        addMesh(q, this.M.slv, p);
        return { s, u, l, h, p, yaw: 0 };
      });
      // 背の二本の腕: 袖はなく、木のまま
      this.extra = [-1, 1].map((s) => {
        let u = node(this.sc),
          l = node(this.sc),
          h = node(this.sc),
          b = new Builder(W),
          c = new Builder(W);
        bone(b, 0.95, 0.12, 0.1);
        bone(c, 0.92, 0.105, 0.08);
        addMesh(b, this.M.body, u);
        addMesh(c, this.M.body, l);
        addMesh(hand(s), this.M.body, h);
        // 刀
        let k = new Builder(kkStyle("steel", T.steel)),
          n = 14;
        k.surf(6, n, (u, v) => {
          let a = u * TAU,
            y = 0.16 + v * 1.65,
            c0 = -0.13 * v * v,
            w = 0.062 * (v > 0.9 ? (1 - v) * 10 : 1);
          return [cos(a) * 0.018 * (v > 0.98 ? 0.2 : 1), y, c0 + sin(a) * w];
        }, { ...kkStyle("steel", T.steel), wrap: !0, uv: (u, v) => [0.5 + 0.5 * sin(u * TAU), v], b: 0.25 });
        k.tube([[0, -0.3, 0], [0, 0.12, 0]], [[0.036, 0.045], [0.036, 0.045]], { ...kkStyle("red", T.red), n: 4, m: 10 });
        lathe(k, 0, 0.11, 0, [[0, 0], [0.12, 0], [0.13, 0.02], [0.12, 0.045], [0, 0.045]], { ...G, m: 16 });
        k.ball(0, -0.31, 0, 0.05, 0.045, 0.055, { ...G, n: 6, m: 10 });
        addMesh(k, this.M.tool, h);
        return { s, u, l, h };
      });
    }
    buildTools(T, r) {
      let G = kkStyle("brass", T.brass, { g: -1 });
      // 傘: 柄は y 軸。手もとは 0、さきは 2.1
      this.kasa = node(this.sc);
      let b = new Builder(kkStyle("wood", T.dwood));
      b.tube([[0, -0.55, 0], [0, 2.02, 0]], [[0.034, 0.034], [0.03, 0.03]], { ...kkStyle("dark", T.dark), n: 5, m: 9 });
      b.ball(0, -0.57, 0, 0.055, 0.07, 0.055, { ...G, n: 7, m: 10 });
      b.tube([[0, 1.94, 0], [0, 2.08, 0], [0, 2.34, 0]], [[0.075, 0.075], [0.05, 0.05], [0, 0]], { ...G, n: 6, m: 10 });
      addMesh(b, this.M.tool, this.kasa);
      // かさ紙は、横へのちぢみで閉じる
      this.kami = node(this.kasa, 0, 2.02, 0);
      let c = new Builder(kkStyle("kasa", T.kasa)),
        K = (u, v, q) => {
          let a = u * TAU,
            e = abs(((u * 24) % 1) * 2 - 1),
            R = v * 1.55 * (1 - 0.018 * e * v);
          return [sin(a) * R, -0.62 * v ** 1.25 - 0.012 * (1 - e) * v - q * 0.02, cos(a) * R];
        };
      for (let q of [0, 1]) c.surf(96, 7, (u, v) => K(u, v, q), { ...(q ? kkStyle("wood", T.wood, { lw: 0 }) : {}), wrap: !0, flip: !q, uv: (u, v) => (q ? [abs(((u * 24) % 1) * 2 - 1), v] : [u, v]) });
      for (let k = 0; k < 24; k++) { let a = (k / 24) * TAU; c.tube([[sin(a) * 0.05, -0.05, cos(a) * 0.05], [sin(a) * 0.8, -0.33, cos(a) * 0.8], [sin(a) * 1.55, -0.68, cos(a) * 1.55]], 0.014, { ...kkStyle("wood", T.wood), n: 5, m: 4, lw: 0.4 }); }
      c.tube(Array.from({ length: 25 }, (_, k) => [sin((k / 24) * TAU) * 1.55, -0.63, cos((k / 24) * TAU) * 1.55]), 0.022, { ...G, n: 48, m: 6, lw: 0.7 });
      addMesh(c, this.M.tool, this.kami);
      // 扇: かなめが手もと、+y へひらく
      this.fan = node(this.sc);
      addMesh(fanG(T), this.M.tool, this.fan);
      // 糸: 手をつなぐ二本と、上から吊る四本
      let wire = (n) => { let w = new Builder(kkStyle("silver", T.silver)); w.tube([[0, 0, 0], [0, -1, 0]], n, { n: 2, m: 6, lw: 0.5, b: 0.35 }); return w; };
      this.wires = [0, 1].map(() => { let n = node(this.sc); addMesh(wire(0.03), this.M.tool, n, { shadow: !1 }); return n; });
      this.lines = [0, 1, 2, 3].map(() => { let n = node(this.root); addMesh(wire(0.007), this.M.tool, n, { shadow: !1 }); return n; });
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
        fr = dt * 60,
        k = 0.42,
        t = r,
        K = KK_POSES,
        S = this.S,
        T = this.t,
        shake = 0,
        spun = 0,
        wind = 0.03,
        fly = [null, null],
        sink = 0,
        ph = st === "break" ? b.phase + (t > 66 ? 1 : 0) : b.phase,
        // 人形らしく、こまを落として動く
        Tq = floor(T * 10) / 10;
      setPose(o, KK_REST);
      let vx = (b.x - this.last.x) / max(dt, 0.004),
        vz = (b.z - this.last.z) / max(dt, 0.004);
      this.last.set(b.x, 0, b.z);
      hypot(vx, vz) > 90 && (vx = vz = 0);
      let sn = sin(b.dir),
        cs = cos(b.dir),
        fwd = vx * sn + vz * cs,
        side = vx * cs - vz * sn;
      this.fw = damp(this.fw || 0, clamp(fwd, -8, 8), 9, dt);
      this.sd = damp(this.sd || 0, clamp(side, -8, 8), 9, dt);
      let turnAt = (T0, L, n = 1) => { let q = clamp((t - T0) / L); return n * TAU * (q < 1 ? smooth(q) : 0); };
      if (st === "intro") {
        // 幕あき: 糸の切れた人形が、かくんと起きあがる
        let q = (z, l) => clamp((t - z) / l);
        setPose(o, KK_LIMP);
        t > 40 && sample(o, this.memo("in", () => kkKeys([0, KK_LIMP], [10, { ...KK_LIMP, hip: [0.5, 0, 0], by: -0.3, head: [0.5, 0, 0.3] }, "q"], [22, { ...KK_LIMP, hip: [0.5, 0, 0], by: -0.3, head: [0.5, 0, 0.3] }], [30, { hip: [0, 0, 0], head: [0.5, 0, -0.4], hr: [-0.8, 1.2, 0.8], hl: [0.8, 1.2, 0.8], op: 0, fo: 0, lid: 1 }, "q"], [44, { hip: [0, 0, 0], head: [0.4, 0, -0.4], hr: [-0.8, 1.2, 0.8], hl: [0.8, 1.2, 0.8], op: 0, fo: 0, lid: 1 }], [50, { head: [0, 0, 0], lid: 0, op: 0, fo: 0 }, "q"], [66, { head: [0, 0, 0], lid: 0, op: 0, fo: 0 }], [76, { ...KK_TWIRL, sl: 0.6 }, "q"], [104, { ...KK_TWIRL, sl: 0.4 }], [122, REST])), t - 40);
        t > 106 && t < 136 && ((this.spin = turnAt(106, 30)), (spun = 1));
        wind = t > 40 ? 0.16 : 0;
        k = 0.6;
      } else if (st === "dead") {
        sample(o, K.down, t);
        k = 0.3;
        wind = 0.5 * max(0, 1 - t / 60);
        t < 60 && (shake = 1);
      } else if (st === "down") {
        sample(o, K.down, t);
        wind = 0;
        if (b.downT - t < 26) {
          setPose(o, { ...KK_REST, by: -0.1 });
          wind = 0.3;
        } else if (t > 40 && (T * 0.7) % 1 < 0.1) o.head = [0.45, 0.25, 0.25];
      } else if (st === "break") {
        sample(o, K.broke, t);
        t > 56 && t < 74 && ((o.head = [0, (t - 56) * 0.7, 0]), (k = 1));
        t > 70 && t < 112 && (shake = 1);
        wind = 0.35;
      } else if (id === "tsuki") {
        let E = d.W + (d.n - 1) * d.P;
        if (t < d.W + 4) sample(o, K.tsuki, t);
        else if (t < E + 4) sample(o, this.memo("t" + d.P, () => K.tsuki2(d.P)), ((t - d.W - 4) % d.P) + 4);
        else sample(o, K.hiraku, t - E - 4);
        k = 0.55;
      } else if (id === "ude") {
        setPose(o, KK_WIND);
        for (let q of d.L) {
          let u = t - q.T,
            i = q.s < 0 ? 0 : 1,
            H = i ? "hl" : "hr";
          if (u < -26 || u > 34) continue;
          if (u < 0) {
            let w = smooth((u + 26) / 18);
            o[H] = [q.s * lerp(0.9, 1.25, w), lerp(2.2, 1.9, w), lerp(0.6, -0.75, w)];
            o.chest = [-0.05, q.s * 0.5 * w, 0];
            o.head = [0, -q.s * 0.4 * w, 0];
          } else {
            let e = u < 5 ? smooth(u / 5) : u < 16 ? 1 : 1 - smooth((u - 16) / 15);
            fly[i] = { x: q.h.x + sin(q.h.a) * q.h.len * e, z: q.h.z + cos(q.h.a) * q.h.len * e, a: q.h.a, e };
            o[H] = [q.s * 0.75, 1.9, 1.25];
            o.chest = [0.18, -q.s * 0.35, 0];
            o.jaw = 0.55;
          }
        }
        k = 0.5;
      } else if (id === "koma" || id === "ougi") {
        let P = d.P,
          T0 = id === "koma" ? 30 : 34,
          q = t - T0 + P * 0.68,
          n = floor(q / P);
        if (n < d.n) sample(o, id === "ougi" ? this.memo("g" + P, () => K.hirogeru(P)) : this.memo("n" + P, () => K.nageru(P)), q < 0 ? P * 0.45 * smooth(t / 14) : q % P);
        else if (q >= 0) setPose(o, { hr: [-0.8, 1.7, 1.4], hl: [0.8, 1.7, 1.4], ks: 0.01, chest: [0.2, 0, 0] });
        id === "ougi" && (o.fs = q > 0 && (q % P) / P > 0.62 && n < d.n ? 0.01 : 1);
        k = 0.45;
      } else if (id === "mai" || id === "zenmai") {
        if (id === "mai") {
          setPose(o, t < d.W - 12 ? { ...KK_TWIRL, chest: [0, -0.7 * smooth(t / 26), 0], sl: 0.2, by: -0.06 } : KK_TWIRL);
          for (let i = 0; i < d.n; i++) {
            let F = d.W + i * d.P,
              q = clamp((t - F + 11) / 26);
            if (t > F - 11 && t < F + 15) {
              this.spin = TAU * smooth(q);
              spun = 1;
              let far = (i + d.far0) % 2,
                u = max(0, 1 - abs(t - F - 2) / 13);
              far ? ((o.hem = u * 1.0), (o.sl = 0.3)) : (o.sl = 1 + u * 0.5);
            }
          }
          t > d.W + (d.n - 1) * d.P + 22 && setPose(o, KK_REST);
          k = 0.5;
        } else {
          let W = d.W;
          if (t < W) {
            // 自分の手で、背のねじを巻く
            let q = sin(T * 16);
            setPose(o, { chest: [0.25, 0, 0], head: [0.1, q * 0.06, 0], hr: [-0.75, 2.2, -0.85 + q * 0.12], hl: [0.75, 2.2, -0.85 - q * 0.12], ks: 0.01, fs: 0.01, jaw: 0.4, lid: 0, by: -0.1 });
            wind = 0.55;
            t > 20 && (shake = 0.6);
          } else if (t < d.E + 14) {
            setPose(o, { ...KK_TWIRL, op: 0.55, sl: 1.3, hem: 0.5, by: 0.05, er: [-1.75, 2.0, 0.3], el: [1.75, 2.0, 0.3], ka: [-1, 0.1, 0.1], kb: [1, 0.1, 0.1] });
            this.vs = 0.62;
            this.spin += this.vs * fr;
            spun = 1;
            wind = -0.7;
          } else {
            // ぜんまい切れ: ぎ、ぎ、と止まる
            let q = t - d.E - 14,
              e = d.E + 152 - t;
            if (q < 34) ((this.spin += 0.42 * (1 - q / 34) ** 2 * fr * (floor(q / 4) % 2 ? 0.3 : 1)), (spun = 1));
            setPose(o, { ...KK_LIMP, hip: [0.42, 0, 0.05], by: -0.25, head: [0.6, 0, 0.2] });
            q < 20 && setPose(o, { ...KK_TWIRL, sl: 0.4 });
            e < 0 && setPose(o, KK_REST);
            wind = 0;
            k = 0.16;
          }
        }
      } else if (id === "neji") {
        sample(o, K.neji, t);
        wind = t < 30 ? -0.12 : t < 54 ? 1.3 : 0.05;
        k = 0.55;
      } else if (id === "seri") {
        if (t < d.S) ((sink = smooth((t - 4) / 28) * 4.6), setPose(o, { hr: [-0.24, 2.3, 0.85], hl: [0.24, 2.3, 0.85], ks: 0.01, fs: 0.01, sw: [0.5, 0.8, 0], fd: [-0.5, 0.8, 0], lid: 0.9, head: [0.15, 0, 0] }));
        else if (!d.up) sink = 4.6;
        else {
          let q = t - d.Z - d.A;
          sink = 4.6 * (1 - smooth((q + 4) / 9));
          setPose(o, q < 26 ? { ...KK_ROAR, by: 0.3 * max(0, 1 - q / 20) } : KK_REST);
          if (q < 24) ((this.spin = TAU * 2 * (smooth((q + 4) / 28) - 1)), (spun = 1));
        }
        k = 0.6;
      } else if (id === "tsuru") {
        sample(o, K.tsuru, t);
        if (t > 50) {
          let q = floor((t - 50) / d.G);
          q < d.n && setPose(o, q % 2 ? { hr: [-0.6, 2.1, 1.35], hl: [1.3, 2.7, 0.3], chest: [0.05, 0.35, 0], jaw: 0.3 } : { hl: [0.6, 2.1, 1.35], hr: [-1.3, 2.7, 0.3], chest: [0.05, -0.35, 0], jaw: 0.3 });
          t > 50 + d.n * d.G + 10 && setPose(o, KK_REST);
        }
      } else if (id === "nitou") {
        setPose(o, { chest: [0.1, 0, 0], head: [-0.05, 0, 0], hr: [-0.5, 1.7, 0.8], hl: [0.5, 1.7, 0.8], ks: 0.01, fs: 0.01, jaw: 0.4, lid: 0, er: [-1.7, 3.0, -0.2], el: [1.7, 3.0, -0.2], ka: [-0.5, 0.85, -0.3], kb: [0.5, 0.85, -0.3] });
        for (let i = 0; i <= d.n; i++) {
          let big = i === d.n,
            F = big ? d.X : d.W + i * d.P,
            s = big ? 0 : i % 2 ? -d.s0 : d.s0,
            u = t - F;
          if (u < -20 || u > (big ? 30 : 14)) continue;
          // s>0 は左(x 正)がわを斬る
          let w = smooth((u + 20) / 12),
            h = smooth((u + 3) / 6),
            L = (p, q, e) => [lerp(p[0], q[0], e), lerp(p[1], q[1], e), lerp(p[2], q[2], e)],
            cut = (e) => {
              let H = e < 0 ? "er" : "el",
                B = e < 0 ? "ka" : "kb";
              o[H] = L(L(o[H], [e * 1.9, 3.15, -0.5], w), [-e * 0.15, 1.35, 1.65], h);
              o[B] = L(L(o[B], [e * 0.4, 0.75, -0.6], w), [-e * 0.75, -0.2, 0.75], h);
            };
          if (big) (cut(-1), cut(1), (o.chest = [lerp(-0.3 * w, 0.45, h), 0, 0]), (o.jaw = 0.8));
          else (cut(s), (o.chest = [0.1 + 0.1 * h, lerp(s * 0.6 * w, -s * 0.5, h), 0]), (o.head = [0, lerp(-s * 0.4 * w, s * 0.3, h), 0]));
        }
        t > d.X + 30 && setPose(o, KK_REST);
        k = 0.62;
      } else if (id === "daruma") {
        if (d.look) (setPose(o, KK_LOOK), (k = 0.75), (o.head[1] = sin(floor(T * 16)) * 0.03));
        else {
          setPose(o, KK_BACK);
          let i = d.R.findIndex((q) => t < q[1]),
            q = i < 0 ? 1 : clamp((t - d.R[i][0]) / (d.R[i][1] - d.R[i][0]));
          // 音にあわせて、かくん、かくん
          o.head = [0.24, 0, (floor(q * 10) % 2 ? 1 : -1) * 0.13];
          o.lean = (floor(q * 10) % 2 ? 1 : -1) * 0.04;
          wind = 0.12;
          k = 0.5;
        }
      } else {
        let q = Tq * 1.4,
          c = (T % 8) / 8;
        o.chest = [0.02 + 0.02 * sin(q * 1.3), 0.14 + 0.05 * sin(q), 0.02 * sin(q)];
        o.head = [0.04, -0.14 + 0.1 * sin(q * 0.7), 0.07 + 0.06 * sin(q * 1.1)];
        o.hl = [0.78, 1.98 + 0.05 * sin(q * 2), 0.8];
        o.fd = [0.28 + 0.16 * sin(Tq * 5), 1, 0.12];
        o.by = 0.02 * sin(q * 2);
        // ときどき扇で口もとをかくし、首をかしげる
        c > 0.6 && c < 0.85 && ((o.hl = [0.14, 2.62, 0.92]), (o.fd = [0.35, 0.9, 0.1]), (o.head = [0.06, 0.1, c > 0.72 ? 0.36 : -0.1]));
        this.kr = (this.kr || 0) + dt * 0.8;
        k = 0.3;
      }
      // 走りだしと止まりで、かたむく
      o.pit += clamp(this.fw * 0.022, -0.16, 0.16);
      o.lean -= clamp(this.sd * 0.02, -0.12, 0.12);
      mixPose(a, o, 1 - Math.pow(1 - k, fr));
      if (!spun) this.spin = abs(this.spin) > 0.01 ? wrapAng(this.spin) * Math.exp(-dt * 9) : 0;
      this.sink = st === "move" && id === "seri" ? sink : damp(this.sink, 0, 20, dt);
      let dis = (S.uDis.value = st === "dead" ? clamp((t - 74) / 104) : 0),
        vis = b.vis ?? 1;
      S.uFade.value = vis;
      this.root.visible = vis > 0.02 && dis < 1;
      this.root.position.set(b.x, (b.y || 0) - this.sink, b.z);
      this.root.rotation.set(0, b.dir + this.spin, 0);
      this.sc.rotation.set(a.pit, 0, a.lean);
      this.key += wind * fr;
      this.keyN.rotation.z = this.key;
      this.roll += (this.fw * dt) / 0.24;
      this.wheels.forEach((w, i) => (w.rotation.x = this.roll + i));
      this.hip.position.set(0, 1.5 + a.by, a.bz);
      this.hip.rotation.set(...a.hip);
      this.chest.rotation.set(...a.chest);
      this.hemN.position.set(0, 0.3, a.bz * 0.5);
      this.hemN.scale.set(1 + a.hem * 0.42, max(0.3, 1 + a.by * 0.72 - a.hem * 0.12), 1 + a.hem * 0.42);
      this.bump *= Math.exp(-dt * 9);
      this.neck.rotation.set(a.head[0] - a.chest[0] * 0.5 - a.hip[0] * 0.3 - a.pit * 0.5, a.head[1], a.head[2] - a.lean * 0.5 + this.bump * 0.12 * sin(T * 40));
      shake && ((this.neck.rotation.y += sin(T * 43) * 0.05 * shake), (this.neck.rotation.z += sin(T * 37) * 0.05 * shake));
      // 面がわり
      this.oni = damp(this.oni, ph > 1 ? 1 : 0, ph > 1 ? 14 : 99, dt);
      let on = ph > 1,
        cr = ph > 2,
        w = this.oni;
      this.hime.visible = !on;
      this.oniR.visible = on;
      this.oniL.visible = on && !cr;
      this.mech.visible = this.lens.visible = cr;
      this.fang.visible = this.fangU.visible = on;
      for (let q of this.horns) ((q.visible = w > 0.03), q.scale.setScalar(max(0.01, w)));
      this.wild.visible = w > 0.03;
      this.wild.scale.set(0.6 + 0.4 * w, max(0.05, w), 0.6 + 0.4 * w);
      let look = id === "daruma" && d.look,
        bl = (T % 4.1) < 0.1 ? 1 : 0;
      for (let e of this.eyes) {
        let dead = cr && e.s < 0;
        e.n.visible = !dead;
        e.n.rotation.z = e.s * lerp(-0.1, 0.16, max(w, look ? 1 : 0));
        e.g.rotation.y = damp(e.g.rotation.y, on || look ? PI : 0, 22, dt);
        e.l.rotation.x = lerp(-0.85, 1.15, clamp(max(a.lid * 0.8, look ? 0 : bl)));
      }
      this.lens.scale.setScalar(look ? 1.35 : 1 + 0.06 * sin(T * 7));
      this.jaw.visible = this.lipO.visible = on;
      this.lipH.visible = !on;
      let mo = clamp(a.jaw * 1.4);
      this.lipM.scale.set(0.8 + mo * 0.25, 0.15 + mo, 1);
      this.lipM.position.y = 0.254 - mo * 0.014;
      this.lipL.position.y = 0.243 - mo * 0.036;
      this.jaw.rotation.x = a.jaw * (on ? 1 : 0.55) + (shake > 0.5 ? 0.12 * max(0, sin(T * 50)) : 0);
      this.root.updateMatrixWorld(!0);
      kkM.copy(this.sc.matrixWorld).invert();
      let grip = (h, A, E) => {
        // 柄の向き A。手の甲は、ひじの向き
        kkA.set(...A).normalize();
        kkT.subVectors(kkQ, E).normalize();
        kkT.addScaledVector(kkA, -kkT.dot(kkA));
        kkT.lengthSq() < 0.01 && kkT.set(0, 0, 1).addScaledVector(kkA, -kkA.z);
        kkT.normalize();
        kkN.crossVectors(kkA, kkT);
        kkB.makeBasis(kkN, kkA, kkT);
        kkQt.setFromRotationMatrix(kkB);
        h.quaternion.slerp(kkQt, 1 - Math.pow(0.34, fr));
        h.position.copy(kkQ);
      };
      this.arms.forEach((w, i) => {
        kkP.set(w.s * 0.5, 0.74, 0).applyMatrix4(this.chest.matrixWorld).applyMatrix4(kkM);
        let H = i ? a.hl : a.hr;
        kkQ.set(H[0], H[1] + a.by * 0.8, H[2] + a.bz * 0.7);
        kkPole.set(w.s * 0.9, -0.8, -0.35);
        ik2(kkP, kkQ, 0.8, 0.76, kkPole, kkE);
        aimBone(w.u, kkP, kkE, kkFwd);
        aimBone(w.l, kkE, kkQ, kkFwd);
        // たもと
        kkT.subVectors(kkQ, kkE);
        let yw = atan2(-kkT.z, kkT.x),
          fl = hypot(kkT.x, kkT.z),
          pt = clamp(atan2(kkT.y, max(0.2, fl)), -0.9, 0.9);
        w.yaw += wrapAng(yw - w.yaw) * (1 - Math.exp(-dt * 16 * clamp(fl * 2)));
        w.p.position.copy(kkE).lerp(kkQ, 0.32);
        let sp = a.sl;
        w.p.rotation.set(0, w.yaw, pt * 0.8 + sp * 1.0 * (kkT.x * w.s > -0.2 ? 1 : 0), "YZX");
        w.p.scale.set(1, 1 + 0.1 * sp, 1);
        let F = fly[i],
          wr = this.wires[i];
        wr.visible = !!F;
        if (F) {
          kkP.copy(kkQ);
          kkQ.set(F.x, 1.25 + this.root.position.y, F.z).applyMatrix4(kkM);
          kkN.subVectors(kkQ, kkP);
          let L = max(0.01, kkN.length());
          aimBone(wr, kkP, kkQ, kkFwd);
          wr.scale.set(1, L, 1);
          kkE.copy(kkP);
          grip(w.h, [0, 1, 0.01], kkE);
          w.h.scale.setScalar(1 + 1.1 * F.e);
        } else {
          w.h.scale.setScalar(1.15);
          grip(w.h, i ? a.fd : a.sw, kkE);
        }
        let tool = i ? this.fan : this.kasa,
          sz = i ? a.fs : a.ks;
        tool.visible = sz > 0.06 && !F;
        tool.position.copy(w.h.position);
        tool.quaternion.copy(w.h.quaternion);
        tool.scale.setScalar(max(0.01, sz));
      });
      this.fan.scale.x *= 0.12 + 0.88 * a.fo;
      let op = a.op;
      this.kami.scale.set(0.075 + 0.925 * op, lerp(2.5, 1, op), 0.075 + 0.925 * op);
      this.kami.rotation.y = (this.kr || 0) + (id ? T * 3 : 0);
      // 背の腕
      let ex = damp(this.ex || 0, ph > 1 && st !== "dead" ? 1 : ph > 1 ? 1 : 0, 9, dt);
      this.ex = ex;
      this.extra.forEach((w, i) => {
        let vs = ex > 0.04;
        w.u.visible = w.l.visible = w.h.visible = vs;
        if (!vs) return;
        kkP.set(w.s * 0.3, 0.62, -0.34).applyMatrix4(this.chest.matrixWorld).applyMatrix4(kkM);
        let H = i ? a.el : a.er,
          jt = id ? 0 : 0.07;
        kkQ.set(H[0] * ex + jt * sin(Tq * 2 + i), H[1] + jt * sin(Tq * 2.6 + i * 2), H[2]).lerp(kkP, (1 - ex) * 0.9);
        kkPole.set(w.s * 1, 0.5, -0.6);
        ik2(kkP, kkQ, 0.95, 0.92, kkPole, kkE);
        aimBone(w.u, kkP, kkE, kkFwd);
        aimBone(w.l, kkE, kkQ, kkFwd);
        w.h.scale.setScalar(1.15 * max(0.05, ex));
        grip(w.h, i ? a.kb : a.ka, kkE);
      });
      let sk = this.sway[0].step(this.neck, dt, 0.06, 0.8),
        s2 = this.sway[1].step(this.chest, dt, 0.07, 0.9),
        s3 = this.sway[2].step(this.arms[0].p, dt, 0.05, 0.9);
      this.M.head.gu.uSw.value.set(sk.x, sk.y, sk.z, 0.05);
      this.M.robe.gu.uSw.value.set(s2.x, s2.y, s2.z, 0.03);
      this.M.slv.gu.uSw.value.set(s3.x, s3.y, s3.z, 0.05);
      S.uTm.value = T;
      this.root.updateMatrixWorld(!0);
      // 吊り糸: 暴走すると切れる
      let cut = cr || st === "dead" || st === "down" || this.sink > 0.5;
      this.lines.forEach((n, i) => {
        n.visible = !cut && !spun;
        if (cut || spun) return;
        let q = i < 1 ? [this.head, 0, 1.3, -0.1] : i < 2 ? [this.head, 0, 0.9, -0.5] : [this.arms[i - 2].h, 0, 0.1, 0];
        kkP.set(q[1], q[2], q[3]).applyMatrix4(q[0].matrixWorld);
        this.root.worldToLocal(kkP);
        kkQ.set(kkP.x * 1.7 + (i > 1 ? 0 : 0), 13, kkP.z * 0.4 - 0.6);
        aimBone(n, kkQ, kkP, kkFwd);
        n.scale.set(1, kkQ.distanceTo(kkP), 1);
        n.updateMatrixWorld(!0);
      });
      this.hands[0].set(0, 0, 0).applyMatrix4(this.arms[0].h.matrixWorld);
      this.hands[1].set(0, 0, 0).applyMatrix4(this.arms[1].h.matrixWorld);
      this.tips.forEach((q, i) => q.set(0, 1.5, -0.1).applyMatrix4(this.extra[i].h.matrixWorld));
      this.edges.forEach((q, i) => (q[0].set(0, 0.5, -0.02).applyMatrix4(this.extra[i].h.matrixWorld), q[1].set(0, 1.8, -0.13).applyMatrix4(this.extra[i].h.matrixWorld)));
      this.mouth.set(0, 0.2, 0.55).applyMatrix4(this.head.matrixWorld);
      this.fx.update(f, b, dt, st, t, this);
    }
    memo(k, f) {
      return ((this.mm ||= {})[k] ||= f());
    }
    head3(t) {
      return t.set(0, 0.5, 0).applyMatrix4(this.neck.matrixWorld);
    }
  };
/** 扇をひとつ */
function fanG(T, R = 0.82) {
  let b = new Builder(kkStyle("kasa", T.ougi)),
    W = 1.18,
    F = (u, v, q) => {
      let a = (u - 0.5) * 2 * W,
        k = Math.round(u * 26),
        z = (k % 2 ? 0.028 : -0.028) * v,
        r = lerp(0.3, 1, v) * R;
      return [sin(a) * r, cos(a) * r, z + q];
    };
  for (let q of [0, 1]) b.surf(26, 3, (u, v) => F(u, v, q ? -0.012 : 0.012), { flip: !!q, uv: (u, v) => [q ? 1 - u : u, 1 - v], lw: q ? 0.6 : 1 });
  for (let k = 0; k <= 13; k++) {
    let a = (k / 13 - 0.5) * 2 * W,
      e = k === 0 || k === 13;
    b.tube([[0, 0, 0], [sin(a) * R * (e ? 1 : 0.34), cos(a) * R * (e ? 1 : 0.34), 0]], e ? 0.022 : 0.012, { ...kkStyle("red", T.red), n: 3, m: 5, lw: e ? 0.8 : 0.4 });
  }
  b.ball(0, 0, 0, 0.035, 0.035, 0.04, { ...kkStyle("brass", T.brass, { g: -1 }), n: 6, m: 9 });
  return b;
}
