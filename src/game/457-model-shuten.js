/* 酒呑童子のかたちと動き。+z が前、x の負が右 */
var ST_REST = {
    by: 0,
    bz: 0,
    hip: [0, 0, 0],
    chest: [0.02, -0.1, 0],
    head: [0.02, 0.1, 0],
    hr: [-1.18, 2.15, 1.0], // 右手: 金棒(肩にかつぐ)
    sw: [-0.3, 0.62, -0.74],
    hl: [1.35, 2.05, 1.1], // 左手: 朱盃
    fd: [0.12, 1, 0.1],
    fr: [-0.62, 0, -0.18],
    fl: [0.62, 0, 0.22],
    jaw: 0.08,
    lid: 0.16,
    lean: 0,
    cs: 1, // 盃の大きさ
    puff: 0,
  },
  stKeys = (...k) => keys(ST_REST, k),
  ST_WIND = { chest: [-0.04, -0.95, 0.04], hip: [0, -0.3, 0], head: [0, 0.85, 0], hr: [-1.95, 2.25, -0.75], sw: [-0.72, 0.42, -0.55], hl: [1.15, 2.2, 1.35], fr: [-0.72, 0, -0.5], fl: [0.62, 0, 0.45], by: -0.12, jaw: 0.02, lid: 0 },
  ST_HIT = { chest: [0.22, 0.85, -0.05], hip: [0.05, 0.3, 0], head: [0, -0.6, 0], hr: [0.62, 1.75, 1.75], sw: [0.86, -0.1, 0.5], hl: [1.75, 2.3, -0.35], fr: [-0.62, 0, 0.6], fl: [0.7, 0, -0.45], by: -0.28, bz: 0.25, jaw: 0.3, lid: 0 },
  ST_WIND2 = { ...ST_HIT, chest: [0.05, 1.15, 0], hr: [1.05, 2.15, 0.95], sw: [0.86, 0.45, -0.2], jaw: 0.05, by: -0.15 },
  ST_HIT2 = { ...ST_WIND, chest: [0.2, -0.9, 0.05], head: [0, 0.6, 0], hr: [-1.75, 1.75, 0.95], sw: [-0.95, -0.08, 0.3], jaw: 0.3, by: -0.28, bz: 0.25 },
  ST_UP = { chest: [-0.3, -0.12, 0], head: [-0.1, 0.05, 0], hr: [-0.42, 3.55, -0.15], sw: [0.06, 0.5, -0.86], hl: [1.45, 2.95, 0.35], fd: [0.35, 0.9, 0], by: 0.06, fr: [-0.7, 0, -0.55], fl: [0.7, 0, 0.55], jaw: 0.02, lid: 0 },
  ST_SLAM = { chest: [0.72, 0.1, 0], hip: [0.2, 0, 0], head: [-0.55, 0, 0], hr: [-0.2, 1.3, 1.95], sw: [0.03, -0.24, 0.97], hl: [1.75, 2.1, -0.55], fd: [0.8, 0.6, 0], by: -0.5, bz: 0.3, fr: [-0.75, 0, -0.75], fl: [0.75, 0, 0.75], jaw: 0.32, lid: 0 },
  ST_CROUCH = { by: -0.62, chest: [0.45, 0, 0], hip: [0.2, 0, 0], head: [-0.5, 0, 0], hr: [-1.6, 1.35, 0.3], sw: [-0.4, 0.7, -0.5], hl: [1.7, 1.5, 0.3], fr: [-0.75, 0, -0.35], fl: [0.75, 0, 0.35], jaw: 0.02, lid: 0 },
  ST_SIT = { by: -1.1, hip: [-0.4, 0, 0], chest: [0.12, 0, 0], head: [0.15, 0, 0], hr: [-1.95, 1.2, 0.2], sw: [-0.7, 0.7, 0], hl: [1.9, 1.35, 0.25], fd: [0.5, 0.85, 0], fr: [-0.85, 0.07, 1.42], fl: [0.85, 0.07, 1.42], jaw: 0.4, lid: 0.1 },
  ST_FLOP = { by: -0.95, bz: 0.55, hip: [1.05, 0, 0], chest: [0.3, 0, 0], head: [-0.75, 0.15, 0.1], hr: [-1.6, 0.42, 1.9], sw: [-0.35, 0.06, 0.93], hl: [1.65, 0.45, 1.95], fd: [0.6, 0.75, 0.2], fr: [-0.6, 0.05, -1.35], fl: [0.6, 0.05, -1.25], jaw: 0.45, lid: 0.45 },
  ST_LIE = { by: -1.0, bz: -0.5, hip: [-1.32, 0.05, 0.05], chest: [-0.12, 0, 0.05], head: [0.25, 0.25, 0.1], hr: [-1.75, 0.4, -1.25], sw: [-0.85, 0.02, 0.5], hl: [1.8, 0.42, -1.2], fd: [0.7, 0.5, -0.3], fr: [-0.85, 0.12, 1.05], fl: [0.9, 0.04, 1.15], jaw: 0.42, lid: 0.75 },
  ST_ROAR = { chest: [-0.36, 0, 0], head: [-0.28, 0, 0], hr: [-2.0, 2.6, 0.35], sw: [-0.35, 0.92, 0.1], hl: [2.0, 2.6, 0.35], fd: [0.4, 0.9, 0], by: -0.18, fr: [-0.85, 0, -0.15], fl: [0.85, 0, 0.2], jaw: 0.75, lid: 0 },
  ST_DRINK = { chest: [-0.22, 0.05, 0], head: [-0.48, 0.02, 0], hr: [-1.75, 1.3, 0.35], sw: [-0.1, -0.98, 0.1], hl: [0.42, 3.35, 1.42], fd: [-0.12, 0.62, -0.78], by: -0.2, fr: [-0.8, 0, 0], fl: [0.8, 0, 0.15], jaw: 0.4, lid: 0.7, cs: 1.9 },
  ST_POSES = {
    furi: stKeys([0, {}], [26, ST_WIND, "o"], [34, { ...ST_WIND, chest: [-0.06, -1.08, 0.04] }], [41, ST_HIT, "q"], [52, ST_HIT], [88, REST]),
    furi2: stKeys([0, ST_HIT], [16, ST_WIND2, "o"], [31, { ...ST_WIND2, chest: [0.02, 1.25, 0] }], [39, ST_HIT2, "q"], [50, ST_HIT2], [86, REST]),
    furi3: stKeys([0, ST_HIT2], [16, ST_WIND, "o"], [31, { ...ST_WIND, chest: [-0.06, -1.15, 0.04] }], [39, ST_HIT, "q"], [50, ST_HIT], [86, REST]),
    oroshi: (T) => stKeys([0, {}], [22, ST_UP, "o"], [T - 7, { ...ST_UP, chest: [-0.42, -0.12, 0], by: 0.16 }], [T + 1, ST_SLAM, "i"], [T + 12, { ...ST_SLAM, by: -0.44 }]),
    nuke: stKeys([0, ST_SLAM], [14, { ...ST_SLAM, chest: [0.6, 0.1, 0.05], jaw: 0.1 }], [24, { ...ST_SLAM, chest: [0.78, 0.05, -0.05] }], [36, { ...ST_SLAM, chest: [0.55, 0.12, 0.06], jaw: 0.1 }], [48, { ...ST_SLAM, chest: [0.76, 0, -0.06] }], [57, { chest: [-0.35, -0.3, 0], hr: [-0.9, 2.6, 0.6], sw: [0.1, 0.9, 0.3], by: 0.1, head: [-0.1, 0, 0] }, "q"], [76, REST]),
    flop: (A) => stKeys([0, {}], [10, { chest: [-0.5, 0.2, 0.12], head: [-0.5, 0, 0.2], hr: [-2.0, 2.9, -0.2], sw: [-0.5, 0.8, -0.3], hl: [2.0, 3.0, -0.2], fl: [0.6, 0.5, 0.9], by: 0.05, jaw: 0.4, lid: 0 }, "o"], [24, { chest: [-0.35, -0.2, -0.14], head: [-0.4, 0, -0.2], hr: [-2.1, 2.3, 0.3], hl: [2.0, 3.2, 0], fl: [0.6, 0, 0.35], fr: [-0.6, 0.55, 0.7], by: 0.05 }], [A - 9, { chest: [-0.2, 0, 0.05], hr: [-1.9, 3.1, 0.4], hl: [1.9, 3.1, 0.4], fr: [-0.6, 0, 0.3], by: 0.12 }], [A + 1, ST_FLOP, "i"], [A + 8, { ...ST_FLOP, by: -0.82 }], [A + 14, ST_FLOP], [A + 56, ST_FLOP], [A + 82, { ...ST_REST, by: -0.1 }]),
    fuki: stKeys([0, {}], [16, { chest: [-0.25, 0.1, 0], head: [-0.5, 0, 0], hl: [0.42, 3.3, 1.4], fd: [-0.12, 0.62, -0.78], jaw: 0.35, lid: 0.5 }, "o"], [30, { chest: [-0.28, 0.1, 0] }], [40, { chest: [-0.42, 0, 0], head: [-0.35, 0, 0], hl: [1.7, 1.9, 0.6], fd: [0.3, 1, 0], jaw: 0, puff: 1, lid: 0, by: 0.05 }, "o"], [48, { chest: [-0.5, 0, 0] }], [54, { chest: [0.32, 0, 0], head: [-0.12, 0, 0], jaw: 0.62, puff: 0, by: -0.35, bz: 0.15, fr: [-0.75, 0, -0.6], fl: [0.75, 0, 0.55], hr: [-1.75, 1.6, 0.2], sw: [-0.6, 0.6, -0.5] }, "q"]),
    drink: stKeys([0, {}], [18, { hl: [1.3, 2.6, 1.3], cs: 1.9, head: [-0.1, -0.2, 0], hr: [-1.75, 1.3, 0.35], sw: [-0.1, -0.98, 0.1], by: -0.1 }, "o"], [34, ST_DRINK], [122, { ...ST_DRINK, chest: [-0.4, 0.05, 0], head: [-0.62, 0, 0], fd: [-0.05, 0.1, -1] }], [132, { ...ST_ROAR, chest: [-0.1, 0, 0], jaw: 0.3, cs: 1 }, "q"], [142, ST_ROAR], [156, ST_ROAR], [176, REST]),
    seat: stKeys([0, {}], [16, { ...ST_CROUCH, by: -0.4 }, "o"], [27, { by: 0.5, chest: [0.1, 0, 0], fr: [-0.7, 0.45, 0.3], fl: [0.7, 0.45, 0.35], hr: [-2, 2.8, 0], hl: [2, 2.8, 0], jaw: 0.4 }, "o"], [35, ST_SIT, "i"], [41, { ...ST_SIT, by: -0.9 }], [47, ST_SIT], [60, ST_SIT], [82, REST]),
    crouch: stKeys([0, {}], [16, ST_CROUCH, "o"], [26, { ...ST_CROUCH, by: -0.76 }]),
    air: (A) => stKeys([0, { ...ST_CROUCH, by: -0.4 }], [8, { ...ST_REST, by: 0.1, chest: [-0.1, 0, 0], fr: [-0.5, -0.1, -0.5], fl: [0.5, -0.1, -0.4], hr: [-1.9, 3.1, 0], sw: [-0.4, 0.9, 0], hl: [1.9, 3.1, 0], jaw: 0.5, lid: 0 }, "q"], [A * 0.6, { ...ST_SIT, by: -0.1, fr: [-0.8, 0.9, 0.9], fl: [0.8, 0.9, 0.9], hr: [-2, 2.9, 0], hl: [2, 2.9, 0] }], [A, ST_SIT, "i"], [A + 7, { ...ST_SIT, by: -0.85 }], [A + 14, ST_SIT], [A + 52, { ...ST_SIT, lid: 0.4 }], [A + 80, REST]),
    nage: stKeys([0, {}], [24, { chest: [0.12, 1.25, 0.05], hip: [0, 0.4, 0], head: [-0.1, -1.05, 0], hr: [1.15, 2.0, -0.35], sw: [0.55, -0.2, -0.82], hl: [2.0, 2.45, 0.2], fd: [0.4, 0.9, 0], by: -0.42, fr: [-0.7, 0, 0.55], fl: [0.7, 0, -0.45], jaw: 0.3, lid: 0 }, "o"], [34, { chest: [0.16, 1.45, 0.05], hr: [1.2, 2.0, -0.6], by: -0.5 }], [41, { ...ST_HIT, hr: [0.1, 2.0, 1.95], chest: [0.3, 0.7, 0] }, "q"], [54, { ...ST_HIT, hr: [0.1, 2.0, 1.9], chest: [0.25, 0.6, 0] }], [70, { hr: [-1.5, 2.2, 1.45], sw: [-0.2, 0.2, 0.95], chest: [0.1, -0.2, 0], hl: [1.7, 2.0, 0.5], jaw: 0.2, fr: [-0.75, 0, 0.35], fl: [0.7, 0, -0.35], by: -0.15 }], [99, { hr: [-1.5, 2.2, 1.45] }], [103, { hr: [-1.7, 2.2, 0.2], chest: [-0.25, -0.75, 0], by: -0.05, sw: [-0.5, 0.6, -0.6] }, "q"], [120, REST]),
    nageE: stKeys([0, { hr: [-1.7, 2.2, 0.2], chest: [-0.25, -0.75, 0] }], [30, REST]),
    intro: stKeys(
      [0, { ...ST_SIT, hl: [0.42, 2.35, 1.35], fd: [-0.12, 0.62, -0.78], chest: [-0.12, 0, 0], head: [-0.42, 0, 0], hr: [-1.55, 1.05, 0.9], sw: [-0.2, 0.05, 0.98], cs: 1.6, lid: 0.8, jaw: 0.35 }],
      [34, {}],
      [48, { hl: [1.5, 1.6, 1.2], fd: [0.1, 1, 0.1], chest: [0.12, 0, 0], head: [0.05, 0, 0], lid: 0.45, jaw: 0.1, cs: 1 }, "o"],
      [66, { lid: 0, head: [-0.05, 0, 0], jaw: 0.18 }],
      [88, { ...ST_CROUCH }],
      [106, { ...ST_UP }, "o"],
      [114, { ...ST_ROAR, hr: [-1.9, 2.0, 1.0], sw: [-0.15, 0.98, 0.1] }, "q"],
      [140, { ...ST_ROAR }],
      [166, REST],
    ),
    down: stKeys([0, {}], [9, { hip: [-0.4, 0.1, 0.05], chest: [-0.45, 0.1, 0], by: 0.15, hr: [-1.9, 2.9, -0.1], sw: [-0.5, 0.8, 0], hl: [1.9, 2.9, -0.1], fr: [-0.7, 0.5, 0.8], fl: [0.7, 0.2, 0.5], jaw: 0.5, lid: 0 }, "o"], [22, ST_LIE, "i"], [29, { ...ST_LIE, by: -0.88 }], [36, ST_LIE]),
    broke: stKeys([0, { hip: [-0.2, 0.1, 0.1], chest: [-0.4, 0.3, 0.1], head: [-0.4, 0.2, 0.2], hr: [-1.9, 2.1, 0], sw: [-0.6, 0.7, 0], hl: [1.9, 2.5, 0], jaw: 0.5, lid: 0 }], [24, { ...ST_CROUCH, by: -0.8, head: [0.3, 0, 0], hr: [-1.1, 1.5, 1.35], sw: [-0.05, 1, 0.05] }, "o"], [58, { ...ST_CROUCH, by: -0.74, head: [0.38, 0, 0], hr: [-1.1, 1.5, 1.35], sw: [-0.05, 1, 0.05] }], [72, ST_ROAR, "q"], [108, ST_ROAR], [126, REST]),
  },
  stStyle = (kind, r, e) => ({
    r,
    ln: { skin: "#4a0a18", hair: "#070310", horn: "#4a2014", haori: "#180a38", lining: "#3c0620", iron: "#0a0814", gold: "#5a3208", red: "#3a0616", tiger: "#4a2410", gourd: "#4a2010", rope: "#2a0e48", dark: "#0a0610", tooth: "#6a3a28", jade: "#063430", wool: "#0a0814" }[kind],
    st: { skin: [0.68, 0.38, 0.5], hair: [0.5, 0.4, 0.62], horn: [0.72, 0.5, 0.5], haori: [0.5, 0.42, 0.76], lining: [0.55, 0.36, 0.56], iron: [0.5, 0.5, 0.74], gold: [0.76, 0.48, 0.42], red: [0.62, 0.36, 0.52], tiger: [0.76, 0.54, 0.5], gourd: [0.72, 0.48, 0.5], rope: [0.6, 0.46, 0.76], dark: [0.8, 0.8, 0.9], tooth: [0.8, 0.66, 0.7], jade: [0.6, 0.6, 0.72], wool: [0.56, 0.5, 0.74] }[kind],
    ...e,
  }),
  stP = vec(),
  stQ = vec(),
  stE = vec(),
  stA = vec(),
  stT = vec(),
  stN = vec(),
  stPole = vec(),
  stFwd = vec(0, 0, 1),
  stM = new Matrix4(),
  stB = new Matrix4(),
  stQt = new Quaternion(),
  ShutenModel = class {
    constructor(scene) {
      let S = (this.S = inkUniforms({ key: [-0.42, 0.78, 0.46], rim: "#ffc0dc", rimK: 0.8, line: 0.019, sun: 0.24, inner: [0.34, 0.08, 0.05] })),
        T = (this.T0 = shutenTex()),
        r = rng(57),
        M = (this.M = {});
      for (let k of ["body", "head", "cape", "club"]) M[k] = inkMat(S, T.map);
      M.head.gu.uWv.value.set(0.05, 0.05);
      M.cape.gu.uWv.value.set(0.07, 0.07);
      M.body.gu.uWv.value.set(0.03, 0.03);
      this.root = node(scene);
      this.sc = node(this.root);
      this.sc.scale.setScalar(1.06);
      this.hip = node(this.sc, 0, 1.42, 0);
      this.chest = node(this.hip, 0, 0.1, 0);
      this.neck = node(this.chest, 0, 1.62, 0.2);
      this.neck.scale.setScalar(1.18);
      this.sway = [new Sway(), new Sway()];
      this.buildTorso(T, r);
      this.buildCape(T, r);
      this.buildHead(T, r);
      this.buildLegs(T, r);
      this.buildArms(T, r);
      this.buildTools(T, r);
      this.fx = new ShutenFx(scene, this);
      this.P = setPose({}, ST_REST);
      this.T = {};
      this.t = 0;
      this.ph = 0;
      this.spin = 0;
      this.last = vec();
      this.mouth = vec();
      this.hands = [vec(), vec()];
      this.cq = new Quaternion();
      this.bump = 0;
    }
    buildTorso(T, r) {
      let b = new Builder(stStyle("skin", T.torso)),
        UV = (a, v, p) => [p[2] > -0.05 ? 0.5 + (p[0] / 1.12) * 0.5 : p[0] > 0 ? 0.985 : 0.015, 1 - clamp((p[1] + 0.2) / 1.9)];
      b.tube(
        [
          [0, -0.2, 0],
          [0, 0.08, 0.08],
          [0, 0.44, 0.17],
          [0, 0.82, 0.12],
          [0, 1.18, 0.05],
          [0, 1.46, 0.02],
          [0, 1.66, 0.06],
          [0, 1.8, 0.12],
        ],
        [
          [0.8, 0.7],
          [0.95, 0.86],
          [1.03, 0.98],
          [0.97, 0.86],
          [1.0, 0.72],
          [0.86, 0.6],
          [0.5, 0.42],
          [0.32, 0.32],
        ],
        { n: 34, m: 44, uv: UV },
      );
      // 胸板
      for (let s of [-1, 1]) {
        b.at(s * 0.4, 1.2, 0.56, -0.2, s * 0.32, s * 0.1).ball(0, 0, 0, 0.46, 0.33, 0.24, { n: 14, m: 24, lw: 0.75, uv: (u, v, p) => [0.5 + (p[0] / 1.12) * 0.5, 1 - (p[1] + 0.2) / 1.9] }).off();
        // 僧帽筋
        b.at(s * 0.42, 1.56, -0.02, 0, 0, -s * 0.42).ball(0, 0, 0, 0.42, 0.2, 0.3, { ...stStyle("skin", T.skin), n: 10, m: 16, lw: 0.5 }).off();
      }
      // 大きな数珠
      for (let k = 0; k < 21; k++) {
        let a = (k / 21) * TAU,
          x = sin(a) * 0.72,
          c = cos(a),
          y = 1.66 - 0.66 * max(0, c) ** 1.25 + 0.06 * min(0, c),
          z = 0.08 + c * (c > 0 ? 0.92 : 0.62),
          big = k % 7 === 0;
        b.ball(x, y, z, big ? 0.155 : 0.108, big ? 0.155 : 0.108, big ? 0.14 : 0.1, { ...stStyle(big ? "gold" : k % 2 ? "jade" : "red", big ? T.gold : k % 2 ? T.jade : T.red), n: 9, m: 13, g: big ? -1 : 0, lw: 0.8 });
      }
      addMesh(b, this.M.body, this.chest);
      // 腰: 虎の皮
      let h = new Builder(stStyle("tiger", T.tiger));
      for (let q of [0, 1])
        h.surf(
          72,
          8,
          (u, v) => {
            let a = u * TAU,
              zz = abs(((u * 13) % 1) * 2 - 1),
              L = 0.72 + 0.17 * zz + 0.06 * sin(a * 3 + 1),
              R = 0.92 + 0.2 * v + 0.035 * sin(a * 9) * v - q * 0.03;
            return [sin(a) * R, 0.16 - v * L, cos(a) * R * 0.92 + 0.04];
          },
          { wrap: !0, flip: !q, uv: (u, v) => [u, v], w: (u, v) => v * v * 0.35, lw: q ? 0 : 1 },
        );
      h.tube([[0, 0.2, 0], [0, -0.1, 0], [0, -0.42, 0]], [[0.8, 0.72], [0.82, 0.74], [0.3, 0.3]], { ...stStyle("dark", T.dark), n: 8, m: 24, lw: 0 });
      // しめ縄の帯
      ropeRing(h, (a, u, v) => [sin(a) * (0.98 + u), 0.14 + v + 0.05 * cos(a), cos(a) * (0.93 + u) + 0.05], 0.092, 13, stStyle("rope", T.rope, { lw: 0.8 }));
      for (let s of [-1, 1]) {
        h.tube([[s * 0.04, 0.12, 1.1], [s * 0.3, 0.3, 1.16], [s * 0.42, 0.12, 1.12], [s * 0.22, 0.02, 1.13], [s * 0.04, 0.1, 1.1]], 0.066, { ...stStyle("rope", T.rope), n: 18, m: 8 });
        h.tube([[s * 0.05, 0.08, 1.12], [s * 0.16, -0.16, 1.15], [s * 0.2, -0.46, 1.1]], [[0.066, 0.066], [0.06, 0.06], [0.075, 0.075]], { ...stStyle("rope", T.rope), n: 10, m: 8, w: (a, v) => v * 0.4 });
        for (let k = 0; k < 6; k++) {
          let a = (k / 6) * TAU,
            x = s * 0.2 + sin(a) * 0.05,
            z = 1.1 + cos(a) * 0.05;
          h.clump([[x, -0.44, z], [x + sin(a) * 0.06, -0.62, z + cos(a) * 0.06], [x + sin(a) * 0.07, -0.84, z + cos(a) * 0.06]], [[0.04, 0.03], [0.055, 0.035], [0.02, 0.015]], { ...stStyle("rope", T.rope), n: 5, m: 6, out: (p) => [sin(a), 0, cos(a)], w: 0.6 });
        }
        h.ball(s * 0.2, -0.43, 1.1, 0.09, 0.07, 0.09, { ...stStyle("gold", T.gold), n: 7, m: 11, g: -1, w: 0.4 });
      }
      h.ball(0, 0.12, 1.14, 0.12, 0.1, 0.09, { ...stStyle("rope", T.rope), n: 8, m: 12 });
      // ひょうたん
      h.at(1.12, -0.16, 0.3, 0.1, 0.4, 0.22);
      h.tube([[0, 0.34, 0], [0, 0.22, 0], [0, 0.08, 0], [0, -0.1, 0], [0, -0.34, 0], [0, -0.56, 0]], [[0.05, 0.05], [0.12, 0.12], [0.165, 0.165], [0.105, 0.105], [0.27, 0.27], [0, 0]], { ...stStyle("gourd", T.gourd), n: 22, m: 20 });
      h.tube([[0, 0.34, 0], [0, 0.44, 0]], [[0.05, 0.05], [0.055, 0.055]], { ...stStyle("red", T.red), n: 3, m: 10 });
      h.tube(Array.from({ length: 15 }, (_, k) => [sin((k / 14) * TAU) * 0.125, -0.09, cos((k / 14) * TAU) * 0.125]), 0.034, { ...stStyle("red", T.red), n: 22, m: 7 });
      h.off();
      addMesh(h, this.M.body, this.hip);
    }
    buildCape(T, r) {
      // 肩にかけた羽織。x の両はしは前へまわる
      let b = new Builder(stStyle("haori", T.haori)),
        F = (u, v, q) => {
          let a = PI + (u - 0.5) * 2 * lerp(2.02, 1.72, v),
            fold = sin(u * 41) * 0.05 * v + sin(u * 23 + 1) * 0.05 * v * v,
            // 肩のはり
            sh = 1 - smooth(v / 0.2),
            R = lerp(1.0, 1.42, smooth(v)) + fold - q * 0.045,
            y = 1.68 - 0.34 * abs(sin(a)) ** 1.5 * (0.35 + 0.65 * smooth(v * 6)) - v * 2.05 - 0.05 * cos((u - 0.5) * 7) * v,
            k = 1 - 0.46 * sh;
          return [sin(a) * R * k * 1.14, y, cos(a) * R * k * 0.84 - 0.12 - 0.24 * v];
        };
      for (let q of [0, 1])
        b.surf(56, 16, (u, v) => F(u, v, q), { ...(q ? stStyle("lining", T.lining) : {}), flip: !q, lw: q ? 0 : 1.1, uv: (u, v) => [u, v], w: (u, v) => v * v * 0.85 });
      // えりとふち
      let edge = (u) => Array.from({ length: 12 }, (_, k) => { let p = F(u, k / 11, 0); return [p[0], p[1], p[2]]; });
      for (let u of [0, 1]) b.tube(edge(u), [[0.075, 0.04], [0.075, 0.04]], { ...stStyle("haori", T.collar), n: 30, m: 8, uv: (a, v) => [0.5 + 0.5 * cos(a * TAU), v], w: (a, v) => v * v * 0.85 });
      b.tube(Array.from({ length: 21 }, (_, k) => { let p = F(k / 20, 0, 0); return [p[0] * 1.02, p[1] + 0.03, p[2]]; }), [[0.11, 0.075], [0.13, 0.09], [0.11, 0.075]], { ...stStyle("haori", T.collar), n: 40, m: 10, up: [0, 1, 0], uv: (a, v) => [0.5 + 0.5 * cos(a * TAU), v] });
      // 胸の前でとめる、金の輪とひも
      for (let s of [-1, 1]) {
        let p = F(s < 0 ? 0 : 1, 0.12, 0);
        b.ball(p[0], p[1], p[2] + 0.05, 0.12, 0.12, 0.07, { ...stStyle("gold", T.gold), n: 8, m: 14, g: -1 });
        b.ball(p[0], p[1], p[2] + 0.11, 0.06, 0.06, 0.04, { ...stStyle("red", T.red), n: 7, m: 11, lw: 0.6 });
      }
      addMesh(b, this.M.cape, this.chest);
    }
    buildHead(T, r) {
      let H = (this.head = node(this.neck, 0, 0, 0)),
        J = (this.jaw = node(H, 0, 0.2, 0.06)),
        b = new Builder(stStyle("skin", T.face)),
        F = (a, v, p) => [p[2] > -0.05 ? 0.5 + p[0] * 0.92 : 0.02, clamp(0.5 - (p[1] - 0.42) * 0.92)],
        fc = { ...stStyle("skin", T.face), uv: F };
      // 首と頭
      b.tube([[0, -0.16, -0.06], [0, 0.18, 0]], [[0.34, 0.33], [0.32, 0.32]], { ...stStyle("skin", T.skin), n: 4, m: 18 });
      b.ball(0, 0.5, 0.02, 0.5, 0.48, 0.47, { ...fc, n: 24, m: 34, f: (x, y, z) => 1 + 0.06 * max(0, z) * max(0, -y) - 0.04 * max(0, y) });
      // 上あごと、ほお
      b.ball(0, 0.36, 0.3, 0.34, 0.16, 0.22, { ...fc, n: 12, m: 22, lw: 0.6 });
      for (let s of [-1, 1]) {
        b.at(s * 0.29, 0.4, 0.33, 0, s * 0.5, s * 0.35).ball(0, 0, 0, 0.17, 0.12, 0.12, { ...fc, n: 9, m: 15, lw: 0.4 }).off();
        // 眉の峰
        b.at(s * 0.21, 0.665, 0.4, 0.15, s * 0.4, s * 0.38).ball(0, 0, 0, 0.22, 0.075, 0.11, { ...fc, n: 9, m: 15, lw: 0.7 }).off();
        // 耳と金の輪
        b.at(s * 0.49, 0.47, -0.02, 0, s * 0.5, -s * 0.75).plate([-0.07, -0.15, 0.08, -0.1, 0.13, 0.1, 0.03, 0.44, -0.06, 0.16, -0.1, 0], 0.09, { ...stStyle("skin", T.skin), bulge: 0.4 }).off();
        b.tube(Array.from({ length: 13 }, (_, k) => [s * (0.58 + 0.02 * sin((k / 12) * TAU)), 0.27 + cos((k / 12) * TAU) * 0.1, 0.0 + sin((k / 12) * TAU) * 0.1]), 0.024, { ...stStyle("gold", T.gold), n: 20, m: 7, g: -1, lw: 0.7 });
        b.ball(s * 0.115, 0.455, 0.545, 0.095, 0.078, 0.085, { ...stStyle("skin", T.skin), n: 8, m: 12, lw: 0.6, uv: () => [0.62, 0.5] });
        b.ball(s * 0.085, 0.418, 0.605, 0.032, 0.022, 0.03, { ...stStyle("dark", T.dark), n: 5, m: 8, lw: 0 });
      }
      // 大きな鼻
      b.tube([[0, 0.68, 0.4], [0, 0.58, 0.54], [0, 0.475, 0.63], [0, 0.4, 0.58]], [[0.05, 0.05], [0.075, 0.07], [0.115, 0.1], [0.03, 0.03]], { ...stStyle("skin", T.skin), n: 12, m: 14, up: [1, 0, 0], uv: () => [0.62, 0.45] });
      // 口の中と、上の歯
      b.ball(0, 0.27, 0.27, 0.27, 0.12, 0.24, { ...stStyle("dark", T.mouth), n: 9, m: 18, uv: (u, v) => [0.5, 0.25] });
      for (let k = -4; k <= 4; k++) {
        let a = k * 0.26,
          fang = abs(k) === 3;
        tooth(b, [sin(a) * 0.29, 0.285, 0.2 + cos(a) * 0.29], [sin(a) * 0.285, 0.285 - (fang ? 0.16 : 0.09), 0.21 + cos(a) * 0.285], fang ? 0.045 : 0.042, stStyle("tooth", T.tooth, { lw: 0.55 }));
      }
      // 眉
      let hs = (tex, e) => stStyle("hair", tex, { n: 15, m: 8, lw: -0.85, ...e }),
        out = (p) => [p[0], (p[1] - 0.45) * 0.6, p[2]],
        clump = (pts, w, d, tex, sw = 0.4) => b.clump(pts, [[w * 0.62, d * 0.6], [w, d], [w * 0.94, d * 0.95], [w * 0.6, d * 0.6], [0, 0]], hs(tex, { out, w: (a, v) => v * v * sw }));
      for (let s of [-1, 1])
        for (let k = 0; k < 4; k++)
          b.clump(
            [
              [s * (0.055 + k * 0.055), 0.655 + k * 0.035, 0.53 - k * 0.02],
              [s * (0.25 + k * 0.06), 0.77 + k * 0.045, 0.49 - k * 0.05],
              [s * (0.5 + k * 0.05), 0.94 + k * 0.07, 0.33 - k * 0.06],
            ],
            [[0.045, 0.045], [0.085, 0.06], [0, 0]],
            hs(T.beard, { n: 7, out: () => [0, 0.5, 1], w: (a, v) => v * 0.15 }),
          );
      // 蓬髪: 炎のように逆立ち、背へ流れる
      for (let row = 0; row < 5; row++) {
        let n = [8, 12, 14, 14, 11][row];
        for (let k = 0; k < n; k++) {
          let a = ((k + (row % 2) * 0.5) / (n - 0.5) - 0.5) * [4.4, 4.9, 4.7, 4.2, 3.6][row] + PI,
            el = [1.15, 0.78, 0.4, 0.02, -0.35][row],
            c = cos(el),
            sx = sin(a) * c,
            sz = cos(a) * c,
            R = 0.5,
            x = sx * R,
            y = 0.52 + sin(el) * 0.47,
            z = 0.0 + sz * R,
            j = (r() - 0.5) * 0.3,
            up = [0.66, 0.5, 0.26, 0.04, -0.1][row] * (0.8 + r() * 0.5),
            L = [0.35, 0.7, 1.15, 1.5, 1.6][row] * (0.8 + r() * 0.45),
            o = 1.75 + r() * 0.5;
          if (sz > 0.42) continue;
          clump(
            [
              [x * 0.9, y - 0.02, z * 0.9],
              [x * o * 0.95 + j * 0.3, y + up * 0.8, z * o * 0.85 - 0.14],
              [x * (o + 0.4) + j * 0.8, y + up * 0.75 - L * 0.3, z * (o + 0.15) - 0.42],
              [x * (o + 0.62) + j * 1.3, y + up * 0.35 - L * 0.66, z * (o + 0.3) - 0.62],
              [x * (o + 1.05) + j * 2, y + up * 0.5 - L * 0.86, z * (o + 0.45) - 0.86 - r() * 0.2],
            ],
            0.19,
            0.11,
            (row + k) % 3 === 1 ? T.hairD : T.hair,
            0.55,
          );
        }
      }
      // 額ぎわ
      for (let k = 0; k < 11; k++) {
        let q = (k / 10 - 0.5) * 2.6,
          x = sin(q) * 0.42;
        clump(
          [
            [x, 0.86 - abs(q) * 0.07, cos(q) * 0.36],
            [x * 1.25, 1.14 - abs(q) * 0.07, cos(q) * 0.32 - 0.02],
            [x * 1.65, 1.26 - abs(q) * 0.13, 0.05 + cos(q) * 0.05],
            [x * 2.1, 1.22 - abs(q) * 0.2, -0.32],
          ],
          0.15,
          0.1,
          k % 2 ? T.hair : T.hairD,
          0.2,
        );
      }
      // 五本の角
      let horn = (p, w) => b.tube(p, [[w, w], [w * 0.92, w * 0.92], [w * 0.6, w * 0.6], [0, 0]], { ...stStyle("horn", T.horn), n: 16, m: 14 });
      horn([[0, 0.86, 0.36], [0, 1.08, 0.5], [0, 1.36, 0.52], [0, 1.62, 0.44]], 0.105);
      for (let s of [-1, 1]) {
        horn([[s * 0.24, 0.88, 0.27], [s * 0.32, 1.1, 0.34], [s * 0.36, 1.3, 0.32], [s * 0.37, 1.46, 0.26]], 0.078);
        horn([[s * 0.42, 0.8, 0.1], [s * 0.72, 0.98, 0.16], [s * 0.92, 1.3, 0.16], [s * 0.84, 1.72, 0.1]], 0.135);
        b.tube(Array.from({ length: 13 }, (_, k) => [s * (0.5 + 0.0 * k) + s * sin((k / 12) * TAU) * 0.075, 0.855 + cos((k / 12) * TAU) * 0.115 - s * 0, 0.115 + cos((k / 12) * TAU + 1.57) * 0.125]), 0.026, { ...stStyle("gold", T.gold), n: 20, m: 7, g: -1, lw: 0.6 });
      }
      addMesh(b, this.M.head, H);
      // 目とまぶた
      this.eyes = [-1, 1].map((s) => {
        let n = node(H, s * 0.21, 0.545, 0.385),
          e = new Builder(stStyle("tooth", T.eye, { b: 1.5 }));
        n.rotation.set(-0.04, s * 0.26, s * 0.2);
        e.ball(0, 0, 0, 0.15, 0.122, 0.13, { n: 14, m: 22, ln: "#2c0a10", uv: (u, v, p) => [0.5 + p[0] * 3.1, 0.5 - p[1] * 3.7] });
        addMesh(e, this.M.head, n);
        let l = node(n),
          c = new Builder(stStyle("skin", T.skin));
        c.ball(0, 0, 0, 0.162, 0.135, 0.145, { n: 14, m: 20, skip: (u, v) => v < 0.52, uv: () => [0.6, 0.4] });
        addMesh(c, this.M.head, l);
        return { n, l, s };
      });
      // 下あご
      let j = new Builder(stStyle("skin", T.face, { uv: (a, v, p) => [clamp(0.5 + p[0] * 0.92), clamp(0.5 - (p[1] + 0.2 - 0.42) * 0.92)] }));
      j.ball(0, -0.03, 0.17, 0.37, 0.2, 0.34, { n: 14, m: 28, skip: (u, v) => v > 0.72 && 0 });
      j.ball(0, 0.02, 0.24, 0.27, 0.13, 0.24, { ...stStyle("dark", T.mouth), n: 8, m: 18, uv: () => [0.5, 0.3], lw: 0 });
      j.at(0, 0.1, 0.28, 0.1, 0, 0).ball(0, 0, 0, 0.13, 0.05, 0.19, { ...stStyle("red", T.tongue), n: 8, m: 14, lw: 0.5 }).off();
      for (let k = -4; k <= 4; k++) {
        let a = k * 0.27,
          tk = abs(k) === 3;
        tooth(j, [sin(a) * 0.3, 0.1, 0.18 + cos(a) * 0.3], [sin(a) * (tk ? 0.4 : 0.295), 0.1 + (tk ? 0.27 : 0.085), 0.19 + cos(a) * (tk ? 0.34 : 0.29)], tk ? 0.062 : 0.043, stStyle("tooth", T.tooth, { lw: 0.6 }));
      }
      for (let row = 0; row < 3; row++)
        for (let k = 0; k < 9; k++) {
          let u = (k + (row % 2) * 0.5) / 8.5 - 0.5,
            a = u * 2.9,
            x = sin(a) * 0.35,
            z = 0.17 + cos(a) * 0.31,
            L = (0.5 - abs(u) * 0.35) * (0.85 + r() * 0.35);
          j.clump(
            [
              [x * 0.96, -0.08 - row * 0.035, z - row * 0.04],
              [x * 1.2, -0.2 - row * 0.03, z + 0.07 - row * 0.05],
              [x * 1.12, -0.18 - L * 0.65, z + 0.1 - row * 0.05],
              [x * 0.9, -0.16 - L, z + 0.13 - row * 0.03],
            ],
            [[0.06, 0.04], [0.1, 0.065], [0.07, 0.045], [0, 0]],
            hs(T.beard, { n: 8, out: (p) => [p[0], -0.1, p[2]], w: (a, v) => v * v * 0.4 }),
          );
        }
      addMesh(j, this.M.head, J);
    }
    buildLegs(T, r) {
      this.legs = [-1, 1].map((s) => {
        let u = node(this.sc),
          l = node(this.sc),
          f = node(this.sc),
          b = new Builder(stStyle("skin", T.skin));
        b.tube([[0, 0.16, 0], [0, -0.14, 0.01], [0, -0.46, 0.02], [0, -0.74, 0]], [[0.36, 0.38], [0.43, 0.45], [0.38, 0.4], [0.27, 0.28]], { n: 14, m: 24 });
        addMesh(b, this.M.body, u);
        let c = new Builder(stStyle("skin", T.skin));
        c.ball(0, 0, 0.03, 0.27, 0.25, 0.27, { n: 9, m: 15 });
        c.tube([[0, 0.02, 0], [0, -0.2, -0.05], [0, -0.44, -0.02], [0, -0.7, 0]], [[0.27, 0.27], [0.32, 0.34], [0.24, 0.25], [0.2, 0.21]], { n: 12, m: 20 });
        // 毛のすね当て
        c.tube([[0, -0.26, -0.02], [0, -0.48, 0], [0, -0.72, 0]], [[0.33, 0.34], [0.285, 0.295], [0.26, 0.28]], { ...stStyle("wool", T.wool), n: 8, m: 22 });
        for (let y of [-0.27, -0.7]) c.tube(Array.from({ length: 17 }, (_, k) => [sin((k / 16) * TAU) * (y > -0.5 ? 0.335 : 0.265), y, cos((k / 16) * TAU) * (y > -0.5 ? 0.345 : 0.285)]), 0.042, { ...stStyle("gold", T.gold), n: 28, m: 8, g: -1, lw: 0.7 });
        addMesh(c, this.M.body, l);
        let g = new Builder(stStyle("skin", T.skin));
        g.ball(0, 0.15, 0.1, 0.24, 0.16, 0.36, { n: 12, m: 20, f: (x, y, z) => (y < -0.4 ? 0.86 : 1) });
        g.ball(0, 0.26, -0.02, 0.2, 0.2, 0.21, { n: 9, m: 15 });
        for (let k = 0; k < 4; k++) {
          let x = (k - 1.5) * 0.118;
          g.ball(x, 0.09, 0.42 - abs(k - 1.5) * 0.035, 0.074, 0.085, 0.115, { n: 8, m: 11, lw: 0.8 });
          tooth(g, [x, 0.1, 0.49 - abs(k - 1.5) * 0.035], [x * 1.08, 0.03, 0.66 - abs(k - 1.5) * 0.04], 0.052, stStyle("horn", T.nail, { lw: 0.7 }));
        }
        addMesh(g, this.M.body, f);
        return { s, u, l, f };
      });
    }
    buildArms(T, r) {
      this.arms = [-1, 1].map((s) => {
        let u = node(this.sc),
          l = node(this.sc),
          h = node(this.sc),
          b = new Builder(stStyle("skin", T.skin));
        b.ball(0, -0.02, 0, 0.4, 0.38, 0.38, { n: 12, m: 20 });
        b.tube([[0, 0.1, 0], [0, -0.3, 0.02], [0, -0.62, 0.02], [0, -0.96, 0]], [[0.32, 0.32], [0.33, 0.35], [0.31, 0.32], [0.22, 0.23]], { n: 14, m: 20 });
        // 二の腕の金の輪
        b.tube(Array.from({ length: 17 }, (_, k) => [sin((k / 16) * TAU) * 0.35, -0.4, 0.02 + cos((k / 16) * TAU) * 0.365]), [[0.035, 0.075], [0.035, 0.075]], { ...stStyle("gold", T.gold), n: 28, m: 8, g: -1, up: [0, 1, 0] });
        addMesh(b, this.M.body, u);
        let c = new Builder(stStyle("skin", T.skin));
        c.ball(0, 0, 0, 0.225, 0.22, 0.23, { n: 9, m: 14 });
        c.tube([[0, 0.04, 0], [0, -0.24, 0.01], [0, -0.56, 0], [0, -0.92, 0]], [[0.23, 0.23], [0.3, 0.3], [0.23, 0.23], [0.16, 0.165]], { n: 12, m: 20 });
        // 鉄の腕輪
        c.tube([[0, -0.5, 0], [0, -0.68, 0], [0, -0.88, 0]], [[0.275, 0.275], [0.235, 0.24], [0.225, 0.23]], { ...stStyle("iron", T.iron), n: 7, m: 20 });
        for (let y of [-0.5, -0.87]) c.tube(Array.from({ length: 17 }, (_, k) => [sin((k / 16) * TAU) * (y > -0.7 ? 0.275 : 0.228), y, cos((k / 16) * TAU) * (y > -0.7 ? 0.275 : 0.233)]), 0.036, { ...stStyle("gold", T.gold), n: 26, m: 7, g: -1, lw: 0.7 });
        for (let k = 0; k < 6; k++) {
          let a = (k / 6) * TAU;
          c.ball(sin(a) * 0.25, -0.68, cos(a) * 0.25, 0.045, 0.045, 0.045, { ...stStyle("gold", T.gold), n: 6, m: 9, g: -1, lw: 0.6 });
        }
        addMesh(c, this.M.body, l);
        // にぎった手。柄は y 軸
        let g = new Builder(stStyle("skin", T.skin));
        g.ball(0, 0, -0.08, 0.16, 0.24, 0.16, { n: 10, m: 15 });
        for (let k = 0; k < 4; k++) {
          let y = (k - 1.5) * 0.122,
            P = Array.from({ length: 7 }, (_, j) => {
              let q = 2.3 - (j / 6) * 3.9;
              return [s * sin(q) * 0.165, y, cos(q) * 0.165 + 0.01];
            });
          g.tube(P, [[0.078, 0.07], [0.074, 0.067], [0.06, 0.058]], { n: 10, m: 9, lw: 0.8 });
          tooth(g, P[6], [P[6][0] * 0.9 + s * 0.04, y, P[6][2] - 0.13], 0.05, stStyle("horn", T.nail, { lw: 0.6 }));
        }
        g.tube([[-s * 0.13, 0.17, -0.09], [-s * 0.15, 0.25, 0.05], [0, 0.26, 0.16]], [[0.085, 0.08], [0.08, 0.075], [0.055, 0.055]], { n: 8, m: 9, lw: 0.8 });
        addMesh(g, this.M.body, h);
        return { s, u, l, h };
      });
    }
    buildTools(T, r) {
      // 金棒: 八角、金の鋲
      let k = new Builder(stStyle("iron", T.iron)),
        G = stStyle("gold", T.gold, { g: -1 }),
        oct = (a) => { let q = (((a % (TAU / 8)) + TAU / 8) % (TAU / 8)) - TAU / 16, c = cos(TAU / 16) / cos(q); return [cos(a) * c, sin(a) * c]; };
      k.tube([[0, -0.62, 0], [0, 0.62, 0]], [[0.082, 0.082], [0.088, 0.088]], { ...stStyle("red", T.wrap), n: 8, m: 12 });
      k.ball(0, -0.7, 0, 0.14, 0.12, 0.14, { ...G, n: 9, m: 14 });
      k.tube(Array.from({ length: 13 }, (_, j) => [sin((j / 12) * TAU) * 0.11, -0.9 + cos((j / 12) * TAU) * 0.11, 0]), 0.03, { ...G, n: 22, m: 7, lw: 0.7 });
      k.tube([[0, 0.56, 0], [0, 0.66, 0], [0, 0.76, 0]], [[0.12, 0.12], [0.19, 0.19], [0.17, 0.17]], { ...G, n: 6, m: 16 });
      k.tube([[0, 0.7, 0], [0, 1.2, 0], [0, 1.9, 0], [0, 2.5, 0], [0, 2.62, 0]], [[0.16, 0.16], [0.215, 0.215], [0.275, 0.275], [0.315, 0.315], [0.28, 0.28]], { n: 18, m: 32, shape: oct });
      k.tube([[0, 2.6, 0], [0, 2.72, 0], [0, 2.8, 0]], [[0.27, 0.27], [0.2, 0.2], [0, 0]], { ...G, n: 7, m: 18 });
      for (let y of [0.86, 1.62, 2.44]) {
        let R = lerp(0.18, 0.325, (y - 0.86) / 1.58);
        k.tube([[0, y - 0.045, 0], [0, y + 0.045, 0]], [[R, R], [R * 1.02, R * 1.02]], { ...G, n: 2, m: 32, shape: oct, lw: 0.7 });
      }
      for (let row = 0; row < 5; row++)
        for (let j = 0; j < 8; j++) {
          let y = [1.08, 1.36, 1.84, 2.06, 2.26][row],
            a = ((j + (row % 2) * 0.5) / 8) * TAU,
            R = lerp(0.18, 0.31, (y - 0.86) / 1.58) * 0.93;
          k.tube([[sin(a) * R, y, cos(a) * R], [sin(a) * (R + 0.06), y, cos(a) * (R + 0.06)], [sin(a) * (R + 0.15), y, cos(a) * (R + 0.15)]], [[0.075, 0.075], [0.06, 0.06], [0, 0]], { ...G, n: 5, m: 8, up: [0, 1, 0], lw: 0.7 });
        }
      addMesh(k, this.M.club, (this.club = node(this.sc)));
      // 朱盃
      let c = new Builder(stStyle("red", T.red));
      lathe(c, 0, 0.18, 0, [[0.09, -0.1], [0.12, -0.02], [0.16, 0.0], [0.34, 0.06], [0.44, 0.15], [0.47, 0.2]], { ...stStyle("red", T.red), m: 30, uv: (u, v) => [0.5, 0.35 + 0.35 * v] });
      lathe(c, 0, 0.18, 0, [[0.47, 0.2], [0.43, 0.165], [0.32, 0.085], [0.15, 0.045], [0, 0.04]], { ...stStyle("red", T.cup), m: 30, lw: 0, uv: (u, v, p) => [0.5 + p[0] / 0.98, 0.5 + p[2] / 0.98] });
      c.tube(Array.from({ length: 25 }, (_, j) => [sin((j / 24) * TAU) * 0.47, 0.38, cos((j / 24) * TAU) * 0.47]), 0.022, { ...G, n: 36, m: 7, lw: 0.6 });
      addMesh(c, this.M.club, (this.cup = node(this.sc)));
      let s = new Builder(stStyle("tooth", T.sake, { b: 0.7 }));
      s.surf(28, 3, (u, v) => [sin(u * TAU) * v * 0.4, 0, -cos(u * TAU) * v * 0.4], { lw: 0, wrap: !0, nrm: () => [0, 1, 0], uv: (u, v, p) => [0.5 + p[0] * 1.2, 0.5 + p[2] * 1.2] });
      addMesh(s, this.M.club, (this.sake = node(this.cup, 0, 0.32, 0)), { shadow: !1 });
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
        k = 0.45,
        t = r,
        K = ST_POSES,
        S = this.S,
        T = this.t,
        shake = 0,
        spun = 0,
        yoi = b.d && b.d.yoi > 0 ? 1 : 0,
        free = null, // 手をはなれた金棒
        cupHead = 0;
      setPose(o, ST_REST);
      let vx = (b.x - this.last.x) / max(dt, 0.004),
        vz = (b.z - this.last.z) / max(dt, 0.004);
      this.last.set(b.x, 0, b.z);
      hypot(vx, vz) > 80 && (vx = vz = 0);
      let sn = sin(b.dir),
        cs = cos(b.dir),
        fwd = vx * sn + vz * cs,
        side = vx * cs - vz * sn;
      this.sp = damp(this.sp || 0, hypot(fwd, side), 12, dt);
      if (st === "intro") (sample(o, K.intro, t), (k = 0.55));
      else if (st === "dead") (sample(o, K.down, t), (k = 0.3));
      else if (st === "down") {
        sample(o, K.down, t);
        o.chest = [o.chest[0] + sin(T * 5) * 0.03, 0, o.chest[2]];
        b.downT - t < 24 && setPose(o, { ...ST_REST, by: -0.35 });
      } else if (st === "break") (sample(o, K.broke, t), t > 70 && t < 112 && (shake = 1));
      else if (id === "furi") {
        let q = max(0, floor((t - d.W - 1) / d.P + 1)),
          n = min(d.n - 1, t < d.W + 12 ? 0 : 1 + floor((t - d.W - 12) / d.P));
        n <= 0 ? sample(o, K.furi, t) : sample(o, n % 2 ? K.furi2 : K.furi3, t - d.W - (n - 1) * d.P);
        k = q >= 0 ? 0.55 : 0.4;
      } else if (id === "oroshi") {
        let T1 = d.T,
          E = d.two ? d.U : d.T;
        if (t < T1 + 12) sample(o, this.memo("o" + T1, () => K.oroshi(T1)), t);
        else if (d.two && t < d.U + 1) sample(o, this.memo("p44", () => stKeys([0, ST_SLAM], [18, ST_UP, "o"], [37, { ...ST_UP, chest: [-0.42, -0.12, 0], by: 0.16 }], [45, ST_SLAM, "i"])), t - T1 - 12);
        else sample(o, K.nuke, t - E);
        t > E + 10 && t < E + 50 && (shake = 0.5);
      } else if (id === "chidori") {
        if (t < 14) setPose(o, { chest: [-0.2, 0, 0], lean: 0.1 * d.s, jaw: 0.3 });
        else if (t < d.E) {
          let q = clamp((t - 14 - d.k * d.P) / (d.P - 3)),
            s = d.s,
            up = sin(q * PI);
          setPose(o, { lean: -s * 0.34 * sin(q * PI * 0.9 + 0.2), chest: [0.12 + 0.1 * up, s * 0.35, s * 0.12], head: [0.1, -s * 0.2, -s * 0.3], hr: [-1.85, 2.1 + 0.5 * up, 0.3 + 0.3 * s], sw: [-0.6, 0.75, -0.2], hl: [1.9, 2.3 + 0.4 * up, 0.4 - 0.3 * s], fd: [0.3 * s, 1, 0.1], by: -0.12 + 0.18 * up, jaw: 0.25, lid: 0.35 });
          let hi = [s * 0.3, 0.95 * up, 0.35 * up],
            lo = [-s * 0.75, 0, -0.2];
          s < 0 ? ((o.fr = [-0.6 + hi[0], hi[1], hi[2]]), (o.fl = lo)) : ((o.fl = [0.6 + hi[0], hi[1], hi[2]]), (o.fr = lo));
          k = 0.32;
        } else sample(o, this.memo("fl", () => K.flop(d.A)), t - d.E);
      } else if (id === "tsuzumi") {
        // 金棒は地に立て、盃は頭にのせる
        let q = t - d.A,
          near = 99,
          past = 99;
        for (let x of d.R) (x >= q ? (near = min(near, x - q)) : (past = min(past, q - x)));
        let L = d.R[d.R.length - 1],
          w = near < 14 ? smooth(near / 12) : past < 8 ? 0.2 + past / 12 : 0.85,
          i = d.R.filter((x) => x < q).length;
        if (t > 14 && q < L + 22) {
          let A = [-0.5 - w * 1.35, 1.9 + w * 0.45, 1.32 - w * 0.35],
            B = [0.5 + w * 1.35, 1.9 + w * 0.45, 1.32 - w * 0.35];
          setPose(o, { chest: [-0.24 + 0.06 * w, (i % 2 ? 0.1 : -0.1) * w, 0], head: [-0.1, 0, sin(q * 0.1) * 0.1], hr: A, hl: B, sw: [-0.2, 1, 0], fd: [0.2, 1, 0], by: -0.2 + 0.08 * w, fr: [-0.85, 0, 0.05], fl: [0.85, 0, 0.15], jaw: past < 10 ? 0.5 : 0.15, lid: 0.3 });
          cupHead = 1;
          free = "stand";
          past < 3 && (this.bump = 1);
        }
        k = 0.6;
      } else if (id === "hifuki") {
        sample(o, K.fuki, t);
        if (t > d.W && t < d.E) ((o.head = [o.head[0], (d.a || 0) * 0.75, 0]), (o.chest = [o.chest[0], (d.a || 0) * 0.45, 0]), (shake = 0.5));
        t > d.E && setPose(o, { ...ST_REST, jaw: 0.2 });
      } else if (id === "tsubo") {
        let q = t - d.W + 9,
          n = floor(q / d.P),
          c = (((q % d.P) + d.P) % d.P) / d.P;
        if (n < d.n) {
          let w = c < 0.45 ? 1 - smooth(c / 0.45) : smooth((c - 0.5) / 0.4);
          q < 0 && (w = 1);
          setPose(o, { hr: [-1.75, 1.7, 1.0], sw: [-0.4, 0.9, 0.2], hl: [lerp(0.75, 1.55, w), lerp(2.6, 3.4, w), lerp(1.9, -0.45, w)], fd: [0, 0.6, 0.6], chest: [lerp(0.22, -0.22, w), lerp(-0.6, 0.55, w), 0], head: [0, lerp(0.4, -0.4, w), 0], jaw: 0.25, by: -0.1, fl: [0.65, 0, 0.5], fr: [-0.65, 0, -0.4], cs: 0.01 });
        } else if (d.snap && t > d.E) setPose(o, t < d.E + 20 ? { hl: [1.0, 3.0, 1.35], fd: [0.1, 1, 0.1], chest: [-0.1, 0.2, 0], jaw: 0.1, lid: 0.3 } : { hl: [1.15, 3.35, 1.0], fd: [0.3, 1, -0.2], chest: [-0.2, 0, 0], head: [-0.2, 0, 0], jaw: 0.6, lid: 0 });
        k = 0.4;
      } else if (id === "nomi") {
        sample(o, K.drink, t);
        t > 34 && t < 128 && ((o.chest = [o.chest[0] + sin((t - 34) * 0.262) * 0.035, 0.05, 0]), (this.bump = max(this.bump, 0.25 + 0.25 * sin((t - 34) * 0.262))));
        t > 134 && t < 156 && (shake = 1);
      } else if (id === "shiri") sample(o, K.seat, t);
      else if (id === "tobi") t < d.T ? sample(o, K.crouch, t) : sample(o, this.memo("air", () => K.air(d.A)), t - d.T);
      else if (id === "nage") {
        let q = t - d.k * d.C;
        q < d.C + 2 && t < d.n * d.C ? sample(o, K.nage, q) : sample(o, K.nageE, t - d.n * d.C);
        q > d.W && q < d.W + d.G + 14 && t < d.n * d.C && (free = q);
        k = 0.5;
      } else if (id === "guruma") {
        let W = d.W,
          E = d.E;
        if (t < W) setPose(o, { ...ST_WIND, chest: [0, -1.2 * smooth(t / 40), 0], hr: [-2.1, 2.2, -0.3], sw: [-1, 0.12, -0.2], hl: [2.1, 2.3, -0.1], fd: [0.4, 0.9, 0], by: -0.25 * smooth(t / 40), jaw: 0.35 });
        else if (t < E) {
          let u = t - W,
            sp = smooth(u / 34) * (1 - 0.65 * smooth((t - E + 40) / 40));
          this.vs = sp * 0.44;
          setPose(o, { chest: [0.05, 0, sin(T * 9) * 0.06], hip: [0, 0, sin(T * 9 + 1) * 0.06], head: [-0.1, 0, sin(T * 6) * 0.15], hr: [-2.15, 2.25, 0.15], sw: [-0.99, 0.06, 0.12], hl: [2.15, 2.3, 0.15], fd: [0.7, 0.7, 0], fr: [-0.7, 0.05 + 0.2 * max(0, sin(T * 14)), 0], fl: [0.7, 0.05 + 0.2 * max(0, -sin(T * 14)), 0], by: -0.15, jaw: 0.6, lid: 0.1 });
          this.spin += this.vs * fr;
          spun = 1;
        } else {
          // 目を回す
          let u = t - E,
            w = 1 - smooth((u - 116) / 26),
            q = T * 3.3;
          setPose(o, { lean: sin(q) * 0.2 * w, chest: [0.28 * w + cos(q) * 0.14 * w, 0, sin(q) * 0.1 * w], head: [0.2 * w + cos(q * 1.4) * 0.2 * w, 0, sin(q * 1.4) * 0.35 * w], hr: [-1.5, 1.55, 0.9], sw: [-0.25, -0.15, 0.95], hl: [1.6, 1.5, 0.75], fd: [0.7, 0.7, 0.3], by: -0.28 * w, fr: [-0.75 + sin(q) * 0.12 * w, 0, -0.1], fl: [0.75 + sin(q) * 0.12 * w, 0, 0.2], jaw: 0.4 * w, lid: 0.62 * w });
          k = 0.2;
        }
      } else {
        // 歩み。酔って、ゆらりゆらりと
        let m = min(1, this.sp / 2.4);
        if (m > 0.08) {
          this.ph += fr * (0.062 + this.sp * 0.014);
          let w = this.ph,
            z = fwd / max(this.sp, 0.1),
            x = side / max(this.sp, 0.1),
            leg = (q) => [max(0, sin(q)) * 0.34 * m, cos(q) * 0.6 * m],
            [y1, s1] = leg(w),
            [y2, s2] = leg(w + PI);
          o.fr = [-0.6 + s1 * x * 0.8, y1, s1 * z - 0.05];
          o.fl = [0.6 + s2 * x * 0.8, y2, s2 * z + 0.05];
          o.by = -0.1 + abs(sin(w)) * 0.1 * m;
          o.lean = sin(w) * 0.13 * m;
          o.chest = [0.06, -0.1 + sin(w) * 0.12, sin(w - 0.7) * 0.07];
          o.head = [0.02, 0.1 - sin(w) * 0.08, -sin(w - 1.1) * 0.12];
          o.hl = [1.38, 2.05 + 0.08 * sin(w), 1.1 + 0.08 * cos(w)];
        } else {
          let q = T * 1.25;
          o.lean = sin(q) * 0.055;
          o.by = sin(T * 1.9) * 0.025 - 0.05;
          o.chest = [0.02 + cos(q) * 0.035, -0.1, sin(q - 0.6) * 0.04];
          o.head = [0.02 + sin(q * 2) * 0.04, 0.1, sin(q - 1.2) * 0.1];
          // ときどき、ひとくち
          let c = (T % 7) - 5.1;
          c > 0 && c < 1.5 && ((o.hl = [0.42, 3.25, 1.42]), (o.fd = [-0.12, 0.62, -0.78]), (o.head = [-0.42, 0, 0]), (o.chest = [-0.18, 0, 0]), (o.lid = 0.7), (o.jaw = 0.3));
        }
        // しゃっくり
        let h = (T % 4.3) / 0.22;
        h < 1 && ((o.by += 0.12 * sin(h * PI)), (o.jaw += 0.25 * sin(h * PI)));
        k = 0.17;
      }
      if (id !== this.cur) this.cur = id;
      mixPose(a, o, 1 - Math.pow(1 - k, fr));
      if (!spun) this.spin = abs(this.spin) > 0.01 ? wrapAng(this.spin) * Math.exp(-dt * 7) : 0;
      let dis = (S.uDis.value = st === "dead" ? clamp((t - 74) / 104) : 0),
        vis = b.vis ?? 1;
      S.uFade.value = vis;
      this.root.visible = vis > 0.02 && dis < 1;
      this.root.position.set(b.x, b.y || 0, b.z);
      this.root.rotation.set(0, b.dir + this.spin, 0);
      this.sc.rotation.z = a.lean;
      this.hip.position.set(-a.lean * 0.5, 1.42 + a.by, a.bz);
      this.hip.rotation.set(...a.hip);
      this.chest.rotation.set(...a.chest);
      this.bump *= Math.exp(-dt * 9);
      let bp = this.bump * 0.055;
      this.chest.scale.set(1 + bp, 1 - bp * 0.5, 1 + bp * 1.4);
      this.neck.rotation.set(a.head[0] - a.chest[0] * 0.55 - a.hip[0] * 0.35, a.head[1], a.head[2] - a.lean * 0.5);
      shake && ((this.neck.rotation.y += sin(T * 41) * 0.035 * shake), (this.neck.rotation.x += sin(T * 33) * 0.03 * shake));
      this.jaw.rotation.x = a.jaw + (shake > 0.9 ? 0.05 * sin(T * 37) : 0);
      this.jaw.scale.set(1 + a.puff * 0.16, 1, 1 + a.puff * 0.08);
      let bl = (T % 3.7) < 0.11 ? 1 : 0;
      for (let e of this.eyes) e.l.rotation.x = lerp(-0.95, 1.25, clamp(max(a.lid, bl)));
      this.root.updateMatrixWorld(!0);
      stM.copy(this.sc.matrixWorld).invert();
      this.arms.forEach((w, i) => {
        stP.set(w.s * 0.98, 1.36, 0.02).applyMatrix4(this.chest.matrixWorld).applyMatrix4(stM);
        let H = i ? a.hl : a.hr;
        stQ.set(H[0], H[1] + 0.2 + a.by * 0.5, H[2] + a.bz * 0.6);
        stPole.set(w.s * 0.9, -0.75, -0.4);
        ik2(stP, stQ, 0.98, 0.94, stPole, stE);
        aimBone(w.u, stP, stE, stFwd);
        aimBone(w.l, stE, stQ, stFwd);
        w.h.position.copy(stQ);
        stA.set(...(i ? a.fd : a.sw)).normalize();
        stT.subVectors(stQ, stE).normalize();
        stT.addScaledVector(stA, -stT.dot(stA));
        stT.lengthSq() < 0.01 && stT.set(0, 0, 1).addScaledVector(stA, -stA.z);
        stT.normalize();
        stN.crossVectors(stA, stT);
        stB.makeBasis(stN, stA, stT);
        stQt.setFromRotationMatrix(stB);
        w.h.quaternion.slerp(stQt, 1 - Math.pow(0.36, fr));
        if (i) (this.cup.position.copy(stQ).addScaledVector(stA, 0.14 * a.cs), this.cup.quaternion.copy(w.h.quaternion), this.cup.scale.setScalar(max(0.01, a.cs)));
        else if (!free) (this.club.position.copy(stQ), this.club.quaternion.copy(w.h.quaternion));
      });
      if (cupHead) {
        stP.set(0, 1.0, -0.1).applyMatrix4(this.head.matrixWorld).applyMatrix4(stM);
        this.cup.position.copy(stP);
        this.cup.quaternion.copy(this.hip.quaternion);
      }
      this.cup.visible = a.cs > 0.06;
      if (free === "stand") {
        this.club.position.lerp(stP.set(-2.0, 3.0, 0.55), 1 - Math.pow(0.6, fr));
        stQt.set(0, 0, 1, 0);
        this.club.quaternion.slerp(stQt, 1 - Math.pow(0.55, fr));
      } else if (free !== null) {
        let h = d.h,
          g = d.r,
          q = free - d.W,
          x,
          z,
          y = 1.15;
        if (!g || g.t < 0) {
          let u = clamp(q / 16) * h.len;
          ((x = h.x + sin(h.a) * u), (z = h.z + cos(h.a) * u));
          q > 16 && (y += sin(q * 0.3) * 0.08);
        } else {
          let u = clamp(g.t / 14) * g.len;
          ((x = g.x + sin(g.a) * u), (z = g.z + cos(g.a) * u));
          y = lerp(1.15, 2.2, smooth(g.t / 14));
        }
        stP.set(x, y, z);
        stP.applyMatrix4(stM);
        this.club.position.copy(stP);
        this.tw = (this.tw || 0) + 0.52 * fr;
        stQt.setFromAxisAngle(stA.set(0, 1, 0), this.tw);
        this.club.quaternion.setFromAxisAngle(stA.set(1, 0, 0), PI / 2).premultiply(stQt);
        // 真ん中で回す
        stT.set(0, 1, 0).applyQuaternion(this.club.quaternion);
        this.club.position.addScaledVector(stT, -1.2);
      }
      this.legs.forEach((w, i) => {
        let R = i ? a.fl : a.fr;
        stP.set(w.s * 0.42, -0.1, 0).applyMatrix4(this.hip.matrixWorld).applyMatrix4(stM);
        stQ.set(R[0], R[1] + 0.32, R[2] - 0.02);
        stPole.set(w.s * 0.6, 0, 1);
        ik2(stP, stQ, 0.66, 0.66, stPole, stE);
        aimBone(w.u, stP, stE, stFwd);
        aimBone(w.l, stE, stQ, stFwd);
        w.f.position.set(stQ.x, stQ.y - 0.32, stQ.z + 0.02);
        w.f.rotation.set(clamp(R[1] * 0.6, -0.2, 0.9) + (a.hip[0] > 0.6 ? 1.1 : 0), w.s * 0.3, -a.lean);
      });
      let sw = this.sway[0].step(this.neck, dt, 0.06, 0.8),
        sc = this.sway[1].step(this.chest, dt, 0.07, 0.9);
      this.M.head.gu.uSw.value.set(sw.x, sw.y, sw.z, 0.04);
      this.M.cape.gu.uSw.value.set(sc.x, sc.y, sc.z, 0.05);
      S.uTm.value = T;
      this.club.updateMatrixWorld(!0);
      this.cup.updateMatrixWorld(!0);
      this.hands[0].set(0, 2.5, 0).applyMatrix4(this.club.matrixWorld);
      this.hands[1].set(0, 0.35, 0).applyMatrix4(this.cup.matrixWorld);
      this.mouth.set(0, 0.2, 0.62).applyMatrix4(this.head.matrixWorld);
      this.fx.update(f, b, dt, st, t, this);
    }
    memo(k, f) {
      return ((this.mm ||= {})[k] ||= f());
    }
    head3(t) {
      return t.set(0, 0.5, 0).applyMatrix4(this.neck.matrixWorld);
    }
  };
