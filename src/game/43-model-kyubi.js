/* 玉藻のかたちと動き。+z が前、x の負が右。長さの単位はメートル */
var KY_REST = {
    by: 0,
    bz: 0,
    body: [0, 0, 0],
    neck: [0, 0, 0],
    jaw: 0.04,
    fR: [-0.36, 0, 0.84],
    fL: [0.36, 0, 0.84],
    hR: [-0.42, 0, -1.1],
    hL: [0.42, 0, -1.1],
    ear: 0,
    fan: 0.62,
    low: 0,
  },
  kyKeys = (...k) => keys(KY_REST, k),
  kyFront = (x, y, z) => ({ fR: [-x, y, z], fL: [x, y, z] }),
  kyHind = (x, y, z) => ({ hR: [-x, y, z], hL: [x, y, z] }),
  KY_REAR = { body: [-0.72, 0, 0], by: 0.42, bz: -0.25, ...kyFront(0.42, 2.7, 1.25), neck: [0.42, 0, 0], jaw: 0.7, ear: 0.8, fan: 1 },
  KY_SLAM = { body: [0.2, 0, 0], by: -0.42, bz: 0.35, ...kyFront(0.5, 0, 1.95), neck: [-0.25, 0, 0], jaw: 0.45, ear: 1, fan: 0.9 },
  KY_CROUCH = { body: [0.1, 0, 0], by: -0.62, bz: -0.3, ...kyFront(0.5, 0, 1.25), ...kyHind(0.55, 0, -0.95), neck: [-0.08, 0, 0], jaw: 0.12, ear: 1, fan: 0.4, low: 0.35 },
  KY_LIE = {
    body: [0.02, 0, 1.02],
    by: -1.08,
    fR: [0.5, 0.12, 1.5],
    fL: [1.35, 0.3, 1.1],
    hR: [0.65, 0.1, -1.35],
    hL: [1.35, 0.3, -1],
    neck: [0.35, 0.1, 0.15],
    jaw: 0.3,
    ear: 1,
    fan: 0.5,
    low: 1,
  },
  KY_HOWL = { body: [-0.12, 0, 0], by: 0.05, neck: [-0.78, 0, 0], jaw: 0.85, ear: 0.9, fan: 1.15 },
  KY_POSES = {
    tsume: kyKeys(
      [0, {}],
      [23, { body: [-0.2, -0.38, 0.14], fR: [-1.35, 2.3, 0.7], neck: [0.1, 0.34, 0], jaw: 0.4, ear: 0.8, by: 0.02, bz: -0.25 }, "o"],
      [29, { fR: [-1.45, 2.55, 0.45], body: [-0.24, -0.46, 0.16] }],
      [35, { body: [0.14, 0.42, -0.12], fR: [0.95, 0.35, 2.5], neck: [-0.1, -0.3, 0], jaw: 0.7, by: -0.2, bz: 0.5 }, "q"],
      [41, { fR: [0.8, 0.05, 1.9] }],
      [49, { body: [-0.18, 0.46, -0.14], fL: [1.4, 2.4, 0.6], fR: [-0.25, 0, 1.2], neck: [0.1, -0.34, 0], by: 0, bz: 0.1 }, "o"],
      [51, { fL: [1.45, 2.5, 0.5] }],
      [57, { body: [0.14, -0.42, 0.12], fL: [-0.95, 0.35, 2.5], neck: [-0.1, 0.3, 0], jaw: 0.7, by: -0.2, bz: 0.55 }, "q"],
      [68, { fL: [-0.5, 0, 1.8] }],
      [90, REST],
    ),
    orosi: (len) =>
      kyKeys(
        [0, { body: [0.14, -0.42, 0.12], fL: [-0.95, 0.35, 2.5], by: -0.2, bz: 0.55, jaw: 0.6, ear: 1 }],
        [20, KY_REAR, "o"],
        [len - 9, { ...KY_REAR, by: 0.75 }],
        [len, KY_SLAM, "i"],
        [len + 18, { ...KY_SLAM, by: -0.3 }],
        [len + 42, REST],
      ),
    crouch: kyKeys([0, {}], [14, KY_CROUCH, "o"], [22, { ...KY_CROUCH, by: -0.7, bz: -0.42 }], [28, { ...KY_CROUCH, by: -0.3, body: [-0.4, 0, 0] }, "i"]),
    leap: kyKeys(
      [0, { body: [-0.62, 0, 0], ...kyFront(0.32, 1.3, 1.5), ...kyHind(0.36, 0.1, -1.7), neck: [0.4, 0, 0], ear: 1, jaw: 0.3, fan: 0.35, low: 0.7 }],
      [22, { body: [0, 0, 0], ...kyFront(0.36, 1.4, 2.1), ...kyHind(0.4, 0.9, -1.9), neck: [0.05, 0, 0], jaw: 0.6, fan: 0.8, low: 0.3 }],
      [38, { body: [0.55, 0, 0], ...kyFront(0.42, 0.75, 1.85), ...kyHind(0.4, 1.5, -1.3), neck: [-0.3, 0, 0], jaw: 0.8 }, "i"],
      [44, { ...KY_SLAM, by: -0.6 }],
      [54, { ...KY_SLAM, by: -0.35 }],
      [84, REST],
    ),
    spin: kyKeys(
      [0, { ...KY_CROUCH, low: 1, fan: 0.7 }],
      [18, { ...KY_CROUCH, by: -0.5, low: 1, fan: 0.55, neck: [0, 0.5, 0] }, "o"],
      [30, { ...KY_CROUCH, by: -0.35, low: 1, fan: 0.75, neck: [0, -0.3, 0], jaw: 0.6 }],
      [48, { ...KY_CROUCH, by: -0.4, low: 0.7, fan: 0.6 }],
      [64, REST],
    ),
    harai: kyKeys(
      [0, {}],
      [22, { body: [0.1, 0.92, 0.16], by: -0.4, bz: 0.15, ...kyFront(0.62, 0, 1.1), ...kyHind(0.66, 0, -1.0), neck: [0.05, -1.2, 0], low: 1, fan: 0.35, ear: 1, jaw: 0.4 }, "o"],
      [32, { body: [0.2, -0.62, -0.12], by: -0.05, neck: [0.1, 0.7, 0], low: 1, fan: 0.5, jaw: 0.6 }, "q"],
      [44, { body: [0.12, -0.3, 0], low: 0.8 }],
      [64, REST],
    ),
    yari: kyKeys([0, {}], [26, { body: [0.14, 0, 0], by: -0.5, ...kyFront(0.62, 0, 1.25), ...kyHind(0.62, 0, -1.15), neck: [-0.3, 0, 0], jaw: 0.55, ear: 1, fan: 1 }, "o"]),
    call: kyKeys([0, {}], [16, KY_HOWL, "o"], [34, { ...KY_HOWL, neck: [-0.7, 0, 0] }], [50, { neck: [-0.18, 0, 0], jaw: 0.25, fan: 1.1, body: [-0.05, 0, 0], ear: 0.3 }]),
    // 狐火: うしろ足で立ち、片手で火をまねく
    maneki: kyKeys(
      [0, {}],
      [20, { body: [-0.56, 0.12, 0.05], by: 0.16, bz: -0.35, fR: [-0.62, 2.75, 1.2], fL: [0.55, 1.25, 1.35], ...kyHind(0.52, 0, -0.7), neck: [0.42, -0.1, 0.12], jaw: 0.3, ear: 0.4, fan: 1.35 }, "o"],
      [58, { fR: [-0.66, 3.0, 0.95], body: [-0.62, 0.16, 0.05] }],
      [66, { body: [-0.3, -0.1, 0], fR: [-0.4, 1.35, 2.35], neck: [0.1, 0, 0], jaw: 0.75, by: 0 }, "q"],
      [80, { fR: [-0.4, 1.2, 2.2] }],
      [98, REST],
    ),
    intro: kyKeys(
      [0, { body: [-0.42, 0, 0], by: -0.42, bz: -0.35, ...kyFront(0.24, 0, 0.72), ...kyHind(0.5, 0, -0.75), neck: [0.52, 0, 0], fan: 0.08, low: 0.25, ear: 0 }],
      [46, { neck: [0.42, 0.12, 0.08], fan: 0.12 }],
      [78, { ...KY_HOWL, neck: [-0.35, 0, 0], jaw: 0.2, fan: 1.2, low: 0 }, "o"],
      [104, { ...KY_HOWL, fan: 1.25 }, "o"],
      [138, KY_HOWL],
      [166, REST],
    ),
    down: kyKeys([0, {}], [9, { by: 0.25, body: [-0.2, 0.2, 0.5], neck: [-0.4, 0, 0], jaw: 0.8, ear: 1 }, "o"], [22, KY_LIE, "i"], [28, { ...KY_LIE, by: -1.02 }], [34, KY_LIE]),
    broke: kyKeys(
      [0, { body: [-0.3, 0.2, 0.12], neck: [-0.5, 0.2, 0], jaw: 0.8, by: 0.1, ear: 1 }],
      [22, { ...KY_CROUCH, neck: [0.35, 0, 0], by: -0.75, low: 0.8 }, "o"],
      [60, { ...KY_CROUCH, neck: [0.4, 0.05, 0], by: -0.7, low: 0.5 }],
      [72, { ...KY_HOWL, fan: 1.3 }, "q"],
      [106, KY_HOWL],
      [126, REST],
    ),
    gouka: kyKeys(
      [0, {}],
      [28, { by: 0.55, body: [-0.3, 0, 0], ...kyFront(0.26, 1.05, 1.0), ...kyHind(0.34, 0.45, -1.05), neck: [0.15, 0, 0], jaw: 0.3, ear: 0.6, fan: 1.3 }, "o"],
    ),
  },
  kyStyle = (kind, r, e) => ({
    r,
    ln: { gold: "#6a3210", white: "#7a4a4a", red: "#3a0616", dark: "#200810", metal: "#5a3208" }[kind],
    st: { gold: [0.84, 0.6, 0.62], white: [0.7, 0.66, 0.9], red: [0.62, 0.4, 0.6], dark: [0.6, 0.5, 0.7], metal: [0.76, 0.48, 0.42] }[kind],
    ...e,
  }),
  KY_TRUNK = [
    [-1.44, 0.12, 0.01, 0.01, 0.01],
    [-1.34, 0.11, 0.27, 0.28, 0.3],
    [-1.02, 0.07, 0.44, 0.42, 0.46],
    [-0.55, 0.05, 0.45, 0.4, 0.4],
    [0, 0.05, 0.42, 0.38, 0.36],
    [0.5, 0.08, 0.48, 0.43, 0.52],
    [0.95, 0.14, 0.5, 0.48, 0.62],
    [1.25, 0.24, 0.4, 0.42, 0.54],
    [1.42, 0.32, 0.2, 0.24, 0.3],
    [1.5, 0.34, 0.01, 0.01, 0.01],
  ],
  KY_SKULL = [
    [-0.52, 0.06, 0.01, 0.01, 0.01],
    [-0.46, 0.06, 0.25, 0.25, 0.2],
    [-0.26, 0.07, 0.42, 0.35, 0.29],
    [0, 0.05, 0.47, 0.35, 0.29],
    [0.21, 0, 0.385, 0.285, 0.21],
    [0.39, -0.055, 0.25, 0.19, 0.115],
    [0.57, -0.085, 0.185, 0.145, 0.08],
    [0.72, -0.095, 0.15, 0.12, 0.065],
    [0.82, -0.1, 0.1, 0.085, 0.045],
    [0.855, -0.1, 0.01, 0.01, 0.01],
  ],
  KY_JAW = [
    [-0.1, -0.02, 0.01, 0.01, 0.01],
    [0, -0.02, 0.25, 0.03, 0.125],
    [0.2, -0.02, 0.21, 0.03, 0.125],
    [0.38, -0.01, 0.155, 0.025, 0.1],
    [0.55, 0.005, 0.115, 0.02, 0.07],
    [0.64, 0.02, 0.06, 0.015, 0.04],
    [0.67, 0.02, 0.01, 0.01, 0.01],
  ],
  KY_TAILS = 9,
  KY_TL = 4.1,
  kyV = vec(),
  kyA = vec(),
  kyB = vec(),
  kyC = vec(),
  kyP = vec(),
  kyF = vec(0, 0, 1),
  KyubiModel = class {
    constructor(scene) {
      let S = (this.S = inkUniforms({ key: [-0.42, 0.78, 0.46], rim: "#d8a8ff", rimK: 0.85, line: 0.0175, sun: 0.26, inner: [0.32, 0.09, 0.03] })),
        T = kyubiTex(),
        r = rng(19),
        root = (this.root = node(scene)),
        M = (this.M = {});
      for (let k of ["trunk", "neck", "head", "limb"]) ((M[k] = inkMat(S, T.map)), M[k].gu.uWv.value.set(0.035, 0.035));
      this.bodyN = node(root, 0, 1.72, -0.05);
      this.trunk = node(this.bodyN);
      this.sway = [new Sway(), new Sway()];
      this.buildTrunk(T, r);
      this.buildNeck(T, r);
      this.buildHead(T, r);
      this.buildLegs(T, r);
      this.buildTails(T, r);
      this.P = setPose({}, KY_REST);
      this.T = {};
      this.ph = 0;
      this.t = 0;
      this.sp = 0;
      this.look = 0;
      this.gait = 0;
      this.mouth = vec();
      this.hands = [vec(), vec()];
      this.last = vec();
      this.lastDir = 0;
      this.lag = vec();
      this.lit = 0;
    }
    buildTrunk(T, r) {
      let u = new Builder(kyStyle("gold", T.trunk));
      loft(u, KY_TRUNK, { nu: 34, nv: 28 });
      for (let s of [-1, 1]) {
        u.at(s * 0.34, -0.02, 0.86, 0.1, s * 1.2, 0)
          .ball(0, 0, 0, 0.44, 0.52, 0.27, kyStyle("gold", T.haunch, { n: 14, m: 20, lw: 0.5 }))
          .off();
        u.at(s * 0.32, -0.08, -0.93, 0, s * 1.5, 0)
          .ball(0, 0, 0, 0.5, 0.56, 0.28, kyStyle("gold", T.haunch, { n: 14, m: 20, lw: 0.5 }))
          .off();
      }
      // 背すじの毛
      for (let k = 0; k < 15; k++) {
        let z = 1.05 - k * 0.15,
          [, y, , up] = sampleRow(KY_TRUNK, findRow(KY_TRUNK, z)),
          l = 0.34 + r() * 0.16,
          x = (k % 2 ? 1 : -1) * 0.05;
        u.clump(
          [
            [x * 0.4, y + up * 0.9, z + 0.1],
            [x, y + up + 0.07, z - l * 0.4],
            [x * 1.5, y + up + 0.05, z - l],
          ],
          [
            [0.06, 0.03],
            [0.13, 0.07],
            [0, 0],
          ],
          kyStyle("gold", k % 3 ? T.gold : T.goldD, { out: () => [0, 1, 0], n: 7, m: 7, lw: -0.85, w: (a, v) => v * v * 0.4 }),
        );
      }
      // 脇腹の毛なみ。火の隈取りの上と下をなでるように流れる
      for (let s of [-1, 1])
        for (let [a0, n1, z0, dz, tx] of [
          [0.62, 9, 0.72, 0.2, 0],
          [2.02, 8, 0.6, 0.2, 1],
        ])
          for (let k = 0; k < n1; k++) {
            let z = z0 - k * dz + (r() - 0.5) * 0.06,
              a = a0 + (r() - 0.5) * 0.22 + (tx ? 0 : (k % 2) * 0.2),
              at = (z, o) => {
                let [, y, w, up, dn] = sampleRow(KY_TRUNK, findRow(KY_TRUNK, z));
                return [s * sin(a) * w * o, y + cos(a) * (cos(a) > 0 ? up : dn) * o, z];
              },
              l = 0.38 + r() * 0.16,
              e = at(z - l, 1.13);
            e[1] -= 0.06 + tx * 0.08;
            u.clump(
              [at(z + 0.06, 0.95), at(z - l * 0.4, 1.09), e],
              [
                [0.06, 0.03],
                [0.12, 0.05],
                [0, 0],
              ],
              kyStyle(tx ? "white" : "gold", tx ? (k % 3 ? T.white : T.whiteD) : k % 3 ? T.gold : T.goldD, { out: () => [s * sin(a), cos(a), 0], n: 7, m: 7, lw: -0.85, w: (_, v) => v * v * 0.4 }),
            );
          }
      // 肩と腰のふくらみのふちに、毛のかさなり
      for (let s of [-1, 1])
        for (let [cz, cy, R, H, n1] of [
          [0.86, -0.02, 0.46, 0.5, 8],
          [-0.93, -0.06, 0.52, 0.55, 9],
        ])
          for (let k = 0; k < n1; k++) {
            let a = 0.55 + (k / (n1 - 1)) * 2.5,
              l = 0.3 + r() * 0.12,
              dz = -sin(a),
              dy = cos(a);
            u.clump(
              [
                [s * 0.55, cy + dy * H * 0.72, cz + dz * R * 0.72],
                [s * 0.62, cy + dy * H * 0.98 - 0.04, cz + dz * R * 1.02 - 0.05],
                [s * 0.52, cy + dy * H * 1.08 - l * 0.55, cz + dz * R * 1.12 - l * 0.7],
              ],
              [
                [0.07, 0.03],
                [0.14, 0.06],
                [0, 0],
              ],
              kyStyle("gold", k % 3 === 1 ? T.goldD : T.gold, { out: () => [s, 0.1, 0], n: 7, m: 7, lw: -0.85, w: (_, v) => v * v * 0.35 }),
            );
          }
      // 腹と胸の白い毛
      for (let k = 0; k < 22; k++) {
        let z = 1.15 - (k >> 1) * 0.2 - r() * 0.08,
          s = k % 2 ? 1 : -1,
          [, y, w, , dn] = sampleRow(KY_TRUNK, findRow(KY_TRUNK, z)),
          a = 0.5 + r() * 0.4,
          l = 0.26 + r() * 0.14 + max(0, z) * 0.12;
        u.clump(
          [
            [s * sin(a) * w * 0.9, y - cos(a) * dn * 0.88, z + 0.06],
            [s * sin(a) * w * 0.98, y - cos(a) * dn - l * 0.4, z - 0.08],
            [s * sin(a) * w * 0.8, y - cos(a) * dn - l, z - 0.22],
          ],
          [
            [0.07, 0.04],
            [0.15, 0.06],
            [0, 0],
          ],
          kyStyle("white", k % 3 ? T.white : T.whiteD, { out: (p) => [p[0], -0.5, 0], n: 7, m: 7, lw: -0.85, w: (_, v) => v * v * 0.5 }),
        );
      }
      // 腰のうしろ、尾の付け根をつつむ毛
      for (let k = 0; k < 14; k++) {
        let a = (k / 14) * TAU,
          l = 0.45 + r() * 0.2;
        u.clump(
          [
            [sin(a) * 0.3, 0.1 + cos(a) * 0.3, -1.12],
            [sin(a) * 0.42, 0.12 + cos(a) * 0.4, -1.12 - l * 0.5],
            [sin(a) * 0.36, 0.14 + cos(a) * 0.36, -1.12 - l],
          ],
          [
            [0.08, 0.05],
            [0.15, 0.09],
            [0, 0],
          ],
          kyStyle("gold", k % 3 === 1 ? T.goldD : T.gold, { out: (p) => [p[0], p[1] - 0.1, 0], n: 7, m: 7, lw: -0.85, w: (_, v) => v * v * 0.3 }),
        );
      }
      addMesh(u, this.M.trunk, this.trunk);
    }
    buildNeck(T, r) {
      let n = (this.neck = node(this.trunk, 0, 0.26, 1.02)),
        c = new Builder(kyStyle("white", T.white));
      c.tube(
        [
          [0, -0.12, -0.16],
          [0, 0.3, 0.12],
          [0, 0.7, 0.42],
          [0, 0.98, 0.6],
        ],
        [
          [0.42, 0.46],
          [0.36, 0.4],
          [0.29, 0.31],
          [0.25, 0.27],
        ],
        kyStyle("gold", T.gold, { n: 12, m: 22, up: [0, -0.5, 1], uv: (a) => [0.5, 0.25 + 0.3 * (0.5 - 0.5 * sin(a * TAU))] }),
      );
      // えり毛: うしろは金、胸は白くゆたかに
      for (let [n1, b, len, wid, off] of [
        [11, 0.02, 1.0, 0.27, 0],
        [12, 0.27, 1.05, 0.25, 0.5],
        [12, 0.52, 0.95, 0.22, 0],
        [11, 0.76, 0.75, 0.18, 0.5],
      ])
        for (let k = 0; k < n1; k++) {
          let a = ((k + off + (r() - 0.5) * 0.5) / n1) * TAU, // 0 = 胸がわ
            f = (1 + cos(a)) / 2,
            cy = lerp(-0.12, 0.98, b),
            cz = lerp(-0.12, 0.6, b),
            R = lerp(0.42, 0.27, b),
            l = len * (0.68 + r() * 0.6) * (0.55 + 0.6 * f),
            sx = sin(a),
            // 首の軸(前上がり)に直交する輪の上の点
            ux = [0, -0.56, 0.83],
            px = sx * R,
            py = cy + cos(a) * ux[1] * R,
            pz = cz + cos(a) * ux[2] * R;
          c.clump(
            [
              [px * 0.86, py + 0.02, pz * 0.94],
              [px * 1.36, py - l * 0.3 + 0.02, pz + cos(a) * 0.15],
              [px * 1.52 + (r() - 0.5) * 0.12, py - l * 0.68, pz + cos(a) * 0.17 - 0.03],
              [px * 1.42 + (r() - 0.5) * 0.2, py - l, pz + cos(a) * 0.14 - 0.05],
            ],
            [
              [0.09, 0.06],
              [wid, 0.12],
              [wid * 0.62, 0.08],
              [0, 0],
            ],
            kyStyle(f > 0.42 ? "white" : "gold", f > 0.42 ? (k % 3 === 1 ? T.whiteD : T.white) : k % 3 === 1 ? T.goldD : T.gold, {
              out: () => [sx, 0.12, cos(a)],
              n: 9,
              m: 8,
              lw: -0.92,
              w: (_, v) => v * v * 0.6,
            }),
          );
        }
      addMesh(c, this.M.neck, n);
      // 組紐の首かざりと、神鏡
      let o = new Builder(kyStyle("red", T.red)),
        ring = (k, dy) => {
          let a = k * TAU;
          return [sin(a) * 0.72, 0.34 + dy - cos(a) * 0.44, 0.26 + cos(a) * (cos(a) > 0 ? 0.79 : 0.68)];
        };
      for (let j of [-0.045, 0.045])
        o.surf(
          40,
          8,
          (k, v) => {
            let a = v * TAU,
              p = ring(k, j),
              w = 0.056 + 0.015 * sin(k * TAU * 14 + j * 90);
            return [p[0] * (1 + cos(a) * w * 1.6), p[1] + sin(a) * w, p[2] + cos(k * TAU) * cos(a) * w];
          },
          kyStyle("red", j < 0 ? T.red : T.redD, { lw: 0.7 }),
        );
      addMesh(o, this.M.neck, n);
      let m = (this.pend = node(n, 0, -0.09, 1.09)),
        e = new Builder(kyStyle("metal", T.goldM));
      e.surf(
        28,
        6,
        (a, v) => {
          let q = a * TAU,
            [R, z] = curve2(
              [
                [0, 0.055],
                [0.2, 0.05],
                [0.25, 0.06],
                [0.27, 0.03],
                [0.24, -0.03],
                [0, 0],
              ],
              v,
            );
          return [sin(q) * R, -0.26 + cos(q) * R, z - 0.02 * (v > 0.9)];
        },
        kyStyle("metal", T.mirror, { wrap: !0, g: -0.7, uv: (a, v, p) => [0.5 + p[0] * 1.8, 0.5 - (p[1] + 0.26) * 1.8] }),
      );
      e.ball(0, 0.03, 0.02, 0.075, 0.06, 0.05, kyStyle("red", T.red, { n: 8, m: 10 }));
      for (let s of [-1, 1]) {
        e.tube(
          [
            [s * 0.16, -0.44, 0],
            [s * 0.19, -0.56, 0.02],
            [s * 0.18, -0.66, 0.02],
          ],
          0.018,
          kyStyle("red", T.red, { n: 5, m: 6, lw: 0.6 }),
        );
        e.ball(s * 0.18, -0.68, 0.02, 0.045, 0.045, 0.045, kyStyle("metal", T.goldM, { n: 6, m: 8, lw: 0.7 }));
        e.tube(
          [
            [s * 0.18, -0.7, 0.02],
            [s * 0.18, -0.85, 0.02],
            [s * 0.18, -1.0, 0.02],
          ],
          [
            [0.035, 0.035],
            [0.06, 0.05],
            [0.075, 0.06],
          ],
          kyStyle("red", T.red, { n: 5, m: 9 }),
        );
      }
      addMesh(e, this.M.neck, m);
    }
    buildHead(T, r) {
      let h = (this.head = node(this.neck, 0, 1.02, 0.62)),
        p = new Builder(kyStyle("white", T.skull));
      h.scale.setScalar(1.12);
      loft(p, KY_SKULL, { nu: 40, nv: 36, e: 0.92, uv: Iw });
      p.ball(0, -0.05, 0.835, 0.068, 0.054, 0.05, kyStyle("dark", T.nose, { n: 8, m: 10, g: -0.8 }));
      for (let s of [-1, 1]) {
        // 目: つり上がった金の目と、紅のふち
        p.at(s * 0.262, 0.115, 0.265, -0.18, s * 0.86, s * 0.5)
          .ball(0, 0, 0, 0.13, 0.07, 0.05, kyStyle("dark", T.eye, { n: 10, m: 16, b: 2.6, lw: 0.9 }))
          .off();
        p.tube(
          [
            [s * 0.15, 0.075, 0.405],
            [s * 0.235, 0.18, 0.325],
            [s * 0.355, 0.245, 0.17],
            [s * 0.43, 0.32, 0.02],
          ],
          [
            [0.012, 0.012],
            [0.032, 0.022],
            [0.03, 0.022],
            [0, 0],
          ],
          kyStyle("red", T.red, { n: 10, m: 7, lw: 0.55 }),
        );
        // 耳: うしろは先が黒い金、内は紅
        let ear = node(h, s * 0.255, 0.31, -0.12);
        ear.rotation.set(-0.12, s * 0.22, -s * 0.24);
        (this.ears ||= []).push(ear);
        let q = new Builder(kyStyle("gold", T.ear)),
          eb = [
            [0.17, 0.05],
            [0.2, 0.07],
            [0.16, 0.055],
            [0.085, 0.03],
            [0, 0],
          ],
          line = [
            [0, -0.1, 0],
            [0, 0.18, -0.01],
            [s * 0.02, 0.44, -0.02],
            [s * 0.03, 0.66, 0],
            [s * 0.02, 0.86, 0.05],
          ];
        q.tube(line, eb, { n: 14, m: 14, up: [0, 0, 1], uv: (a, v) => [0.5, v] });
        q.tube(
          line.map(([x, y, z]) => [x, y * 0.86 + 0.02, z + 0.045]),
          eb.map(([a, b]) => [a * 0.7, b * 0.62]),
          kyStyle("red", T.earIn, { n: 12, m: 12, lw: 0, uv: (a, v) => [0.5, v] }),
        );
        for (let k = 0; k < 4; k++)
          q.clump(
            [
              [(k - 1.5) * 0.065, -0.02, 0.05],
              [(k - 1.5) * 0.075, 0.14, 0.11],
              [(k - 1.5) * 0.05, 0.3 + (k % 2) * 0.06, 0.08],
            ],
            [
              [0.03, 0.02],
              [0.045, 0.02],
              [0, 0],
            ],
            kyStyle("white", T.white, { n: 6, m: 6, lw: -0.5, out: () => [0, 0, 1] }),
          );
        addMesh(q, this.M.head, ear);
        // 頬の毛
        for (let [a, l, w, z] of [
          [0.62, 0.42, 0.13, -0.1],
          [0.2, 0.56, 0.16, -0.02],
          [-0.22, 0.6, 0.17, 0],
          [-0.62, 0.5, 0.15, 0],
          [-1.0, 0.36, 0.12, 0.04],
        ]) {
          let cx = cos(a),
            sy = sin(a);
          p.clump(
            [
              [s * cx * 0.36, sy * 0.24 + 0.02, z + 0.1],
              [s * cx * 0.53, sy * 0.34 - 0.03, z - l * 0.25],
              [s * (cx * 0.62 + 0.04), sy * 0.46 - 0.1, z - l * 0.72],
              [s * (cx * 0.62 + 0.06), sy * 0.6 - 0.16, z - l * 1.08],
            ],
            [
              [0.06, 0.03],
              [w, 0.07],
              [w * 0.75, 0.055],
              [0, 0],
            ],
            kyStyle("white", a > 0.5 ? T.gold : a > -0.4 ? T.white : T.whiteD, { out: () => [s * cx, sy, 0.25], n: 9, m: 8, lw: -0.85, w: (_, v) => v * v * 0.3 }),
          );
        }
        // 牙
        tooth(p, [s * 0.1, -0.14, 0.7], [s * 0.103, -0.28, 0.715], 0.03, kyStyle("white", T.tooth, { lw: 0.5 }));
        for (let k = 0; k < 3; k++) tooth(p, [s * (0.125 + k * 0.025), -0.145, 0.58 - k * 0.09], [s * (0.125 + k * 0.025), -0.2, 0.585 - k * 0.09], 0.018, kyStyle("white", T.tooth, { lw: 0.35 }));
      }
      // 額から頭のうしろへ流れる金の毛
      for (let k = 0; k < 17; k++) {
        let a = ((k / 16) * 2 - 1) * 1.45,
          l = 0.5 + r() * 0.2;
        p.clump(
          [
            [sin(a) * 0.27, 0.05 + cos(a) * 0.29, -0.2],
            [sin(a) * 0.4, 0.08 + cos(a) * 0.4, -0.2 - l * 0.42],
            [sin(a) * 0.42, 0.04 + cos(a) * 0.38, -0.2 - l],
          ],
          [
            [0.06, 0.04],
            [0.13, 0.07],
            [0, 0],
          ],
          kyStyle("gold", k % 3 === 1 ? T.goldD : T.gold, { out: (q) => [q[0], q[1], 0.1], n: 7, m: 7, lw: -0.85, w: (_, v) => v * v * 0.35 }),
        );
      }
      // 後ろ頭から頬のうしろへ、かさなる毛
      for (let row = 0; row < 3; row++)
        for (let s of [-1, 1])
          for (let k = 0; k < 5; k++) {
            let a = 1.2 + k * 0.4 + row * 0.12,
              z = [0.02, -0.16, -0.32][row],
              q = [1, 0.96, 0.8][row],
              l = 0.42 + r() * 0.16,
              x = (o) => s * sin(a) * 0.43 * q * o,
              y = (o) => 0.06 + cos(a) * 0.31 * q * o;
            p.clump(
              [
                [x(0.93), y(0.93), z],
                [x(1.16), y(1.16), z - l * 0.4],
                [x(1.12), y(1.12) - 0.07, z - l],
              ],
              [
                [0.08, 0.04],
                [0.15, 0.07],
                [0, 0],
              ],
              kyStyle(a < 1.75 ? "gold" : "white", a < 1.75 ? (k + row) % 3 === 1 ? T.goldD : T.gold : (k + row) % 3 === 1 ? T.whiteD : T.white, { out: () => [s * sin(a), cos(a), 0.1], n: 7, m: 7, lw: -0.85, w: (_, v) => v * v * 0.35 }),
            );
          }
      // うなじ。頭の骨のうしろを、まるくつつむ
      for (let [n1, q, z, off] of [
        [13, 0.36, -0.38, 0],
        [9, 0.2, -0.46, 0.5],
        [5, 0.06, -0.5, 0],
      ])
        for (let k = 0; k < n1; k++) {
          let a = ((k + off) / n1) * TAU,
            x = sin(a) * q,
            y = 0.07 + cos(a) * q * 0.82,
            gd = cos(a) > -0.35,
            l = 0.34 + r() * 0.14;
          p.clump(
            [
              [x * 0.8, y, z + 0.08],
              [x * 1.25, y + cos(a) * 0.06 - 0.02, z - l * 0.4],
              [x * 1.3, y - 0.16 - q * 0.2, z - l],
            ],
            [
              [0.08, 0.05],
              [0.14, 0.08],
              [0, 0],
            ],
            kyStyle(gd ? "gold" : "white", gd ? (k % 3 === 1 ? T.goldD : T.gold) : T.white, { out: () => [sin(a), cos(a), -0.6], n: 7, m: 7, lw: -0.85, w: (_, v) => v * v * 0.35 }),
          );
        }
      addMesh(p, this.M.head, h);
      let j = (this.jaw = node(h, 0, -0.135, 0.1)),
        g = new Builder(kyStyle("white", T.jaw));
      g.surf(
        24,
        16,
        (a, v) => {
          let q = a * TAU,
            c = cos(q),
            s = sin(q),
            [z, y, w, up, dn] = sampleRow(KY_JAW, v);
          return [Cn(c, 0.86) * w, y + (s > 0 ? s * up : Cn(s, 0.86) * dn), z];
        },
        { wrap: !0, uv: (a, v) => [0.5, v] },
      );
      g.surf(
        12,
        8,
        (a, v) => {
          let q = a * TAU;
          return [cos(q) * 0.075 * sqrt(max(0, 1 - (v * 2 - 1) ** 4)), 0.03 + max(0, sin(q)) * 0.022 + v * v * 0.03, 0.02 + v * 0.52];
        },
        kyStyle("red", T.mouth, { wrap: !0, lw: 0, uv: (a, v) => [0.5, 0.45 + v * 0.55] }),
      );
      for (let s of [-1, 1]) {
        tooth(g, [s * 0.072, 0.015, 0.59], [s * 0.076, 0.13, 0.605], 0.025, kyStyle("white", T.tooth, { lw: 0.5 }));
        for (let k = 0; k < 3; k++) tooth(g, [s * (0.1 + k * 0.02), 0, 0.49 - k * 0.09], [s * (0.1 + k * 0.02), 0.055, 0.495 - k * 0.09], 0.017, kyStyle("white", T.tooth, { lw: 0.35 }));
      }
      for (let k = 0; k < 5; k++)
        g.clump(
          [
            [(k - 2) * 0.055, -0.08, 0.2],
            [(k - 2) * 0.075, -0.2, 0.12],
            [(k - 2) * 0.06, -0.34 - (k === 2) * 0.06, 0],
          ],
          [
            [0.04, 0.03],
            [0.07, 0.04],
            [0, 0],
          ],
          kyStyle("white", k % 2 ? T.whiteD : T.white, { out: () => [0, -0.3, 1], n: 6, m: 7, lw: -0.8 }),
        );
      addMesh(g, this.M.head, j);
      // 口のなか
      let i = new Builder(kyStyle("dark", T.mouth));
      i.ball(0, -0.12, 0.26, 0.12, 0.045, 0.36, { n: 8, m: 12, lw: 0, uv: () => [0.5, 0.15] });
      addMesh(i, this.M.head, h, { line: !1, shadow: !1 });
    }
    buildLegs(T, r) {
      let fur = (b, n, y, R, len, tex, kind = "gold") => {
          for (let k = 0; k < n; k++) {
            let a = PI + ((k + 0.5) / n - 0.5) * 3.4,
              l = len * (0.8 + r() * 0.4);
            b.clump(
              [
                [sin(a) * R * 0.8, y, cos(a) * R * 0.8],
                [sin(a) * R * 1.35, y - l * 0.5, cos(a) * R * 1.35],
                [sin(a) * R * 1.1, y - l, cos(a) * R * 1.2 - 0.05],
              ],
              [
                [0.04, 0.03],
                [0.09, 0.045],
                [0, 0],
              ],
              kyStyle(kind, tex, { out: () => [sin(a), 0, cos(a)], n: 6, m: 7, lw: -0.8, w: (_, v) => v * v * 0.2 }),
            );
          }
        },
        paw = (s, big) => {
          let b = new Builder(kyStyle("white", T.paw));
          b.ball(0, 0.105, 0.04, 0.165 * big, 0.115, 0.2 * big, { n: 10, m: 16 });
          for (let k = -1; k <= 1; k += 1) {
            b.ball(k * 0.095 * big, 0.085, 0.2 * big - abs(k) * 0.035, 0.068 * big, 0.08, 0.1, { n: 8, m: 10, lw: 0.8 });
            tooth(b, [k * 0.1 * big, 0.085, 0.27 * big - abs(k) * 0.035], [k * 0.112 * big, 0.02, 0.41 * big - abs(k) * 0.04], 0.032, kyStyle("red", T.nail, { lw: 0.6, g: -0.4 }));
          }
          // 足首の紅い紋
          b.surf(18, 3, (a, v) => {
            let q = a * TAU,
              R = 0.128 * big + 0.012;
            return [sin(q) * R, 0.225 + v * 0.05, -0.03 + cos(q) * R];
          }, kyStyle("red", T.red, { wrap: !0, lw: 0.4 }));
          return b;
        };
      this.fore = [-1, 1].map((s) => {
        let u = node(this.root),
          l = node(this.root),
          p = node(this.root),
          b = new Builder(kyStyle("gold", T.leg));
        b.tube(
          [
            [0, 0.2, 0],
            [0, -0.3, 0],
            [0, -0.7, 0],
          ],
          [
            [0.24, 0.3],
            [0.19, 0.22],
            [0.135, 0.15],
          ],
          { n: 10, m: 16, uv: (a, v) => [0.5, v * 0.45] },
        );
        b.ball(0, -0.7, 0, 0.142, 0.13, 0.155, { n: 8, m: 14, uv: () => [0.5, 0.45] });
        fur(b, 5, -0.42, 0.16, 0.36, T.goldD);
        addMesh(b, this.M.limb, u);
        let c = new Builder(kyStyle("white", T.leg));
        c.tube(
          [
            [0, 0.05, 0],
            [0, -0.4, 0.015],
            [0, -0.86, 0],
          ],
          [
            [0.14, 0.155],
            [0.112, 0.122],
            [0.118, 0.13],
          ],
          { n: 10, m: 14, uv: (a, v) => [0.5, 0.42 + v * 0.5] },
        );
        c.ball(0, -0.86, 0, 0.12, 0.11, 0.132, { n: 8, m: 12, uv: () => [0.5, 0.95] });
        fur(c, 5, -0.05, 0.12, 0.34, T.gold);
        addMesh(c, this.M.limb, l);
        addMesh(paw(s, 1), this.M.limb, p);
        return { s, u, l, p };
      });
      this.hind = [-1, 1].map((s) => {
        let u = node(this.root),
          l = node(this.root),
          m = node(this.root),
          p = node(this.root),
          b = new Builder(kyStyle("gold", T.leg));
        b.tube(
          [
            [0, 0.34, 0],
            [0, 0.24, 0],
            [0, 0, 0.01],
            [0, -0.32, 0.03],
            [0, -0.62, 0.02],
            [0, -0.8, 0],
          ],
          [
            [0.06, 0.1],
            [0.2, 0.3],
            [0.28, 0.43],
            [0.25, 0.37],
            [0.17, 0.22],
            [0.14, 0.17],
          ],
          { n: 10, m: 18, uv: (a, v) => [0.5, v * 0.4] },
        );
        b.ball(0, -0.8, 0, 0.15, 0.15, 0.18, { n: 8, m: 14, uv: () => [0.5, 0.4] });
        fur(b, 6, -0.35, 0.24, 0.5, T.goldD);
        for (let row = 0; row < 2; row++)
          for (let k = 0; k < 4; k++) {
            let z = 0.24 - k * 0.17 - row * 0.05,
              y = 0.02 - row * 0.34 - abs(k - 1.5) * 0.04,
              l = 0.36 + r() * 0.1,
              x = [0.27, 0.23][row] * Math.sqrt(max(0.1, 1 - (z / 0.46) ** 2));
            b.clump(
              [[s * x * 0.94, y, z], [s * (x + 0.075), y - l * 0.45, z - 0.05], [s * (x + 0.03), y - l, z - 0.13]],
              [[0.06, 0.03], [0.12, 0.05], [0, 0]],
              kyStyle("gold", (k + row) % 3 === 1 ? T.goldD : T.gold, { out: () => [s, 0.1, 0], n: 7, m: 7, lw: -0.85, w: (_, v) => v * v * 0.35 }),
            );
          }
        addMesh(b, this.M.limb, u);
        let c = new Builder(kyStyle("gold", T.leg));
        c.tube(
          [
            [0, 0.05, 0],
            [0, -0.35, -0.02],
            [0, -0.86, 0],
          ],
          [
            [0.15, 0.18],
            [0.125, 0.15],
            [0.085, 0.1],
          ],
          { n: 10, m: 14, uv: (a, v) => [0.5, 0.3 + v * 0.3] },
        );
        c.ball(0, -0.86, 0, 0.092, 0.09, 0.115, { n: 8, m: 12, uv: () => [0.5, 0.6] });
        fur(c, 5, -0.55, 0.09, 0.32, T.gold);
        addMesh(c, this.M.limb, l);
        let d = new Builder(kyStyle("white", T.leg));
        d.tube(
          [
            [0, 0.06, 0],
            [0, -0.3, 0],
            [0, -0.66, 0],
          ],
          [
            [0.085, 0.11],
            [0.08, 0.09],
            [0.115, 0.125],
          ],
          { n: 8, m: 12, uv: (a, v) => [0.5, 0.58 + v * 0.36] },
        );
        addMesh(d, this.M.limb, m);
        addMesh(paw(s, 0.95), this.M.limb, p);
        return { s, u, l, m, p };
      });
    }
    buildTails(T, r) {
      let rad = [
          [0.1, 0.1],
          [0.13, 0.13],
          [0.17, 0.17],
          [0.23, 0.22],
          [0.29, 0.28],
          [0.31, 0.3],
          [0.25, 0.24],
          [0.12, 0.11],
          [0.004, 0.004],
        ],
        b = new Builder(kyStyle("gold", T.tail)),
        shade = (a) => -0.06 - 0.2 * smooth(-sin(a * TAU) * 1.3),
        L = KY_TL;
      b.surf(
        22,
        26,
        (a, v) => {
          let [x, y] = curve2(rad, v),
            q = a * TAU;
          return [cos(q) * x, sin(q) * y, v * L];
        },
        { wrap: !0, L, uv: (a, v) => [(a * 2) % 1, v], b: shade },
      );
      for (let [v0, n, len, w, off] of [
        [0.2, 4, 0.55, 0.11, 0],
        [0.34, 5, 0.66, 0.14, 0.5],
        [0.47, 6, 0.75, 0.16, 0],
        [0.59, 6, 0.75, 0.16, 0.5],
        [0.71, 5, 0.72, 0.145, 0],
        [0.82, 4, 0.55, 0.11, 0.5],
      ])
        for (let k = 0; k < n; k++) {
          let a = ((k + off) / n) * TAU + (r() - 0.5) * 0.3,
            v = v0 + (r() - 0.5) * 0.04,
            l = len * (0.85 + r() * 0.35),
            [R] = curve2(rad, v),
            [R2] = curve2(rad, min(1, v + (l / L) * 0.6)),
            white = v > 0.6;
          b.clump(
            [
              [cos(a) * R * 0.86, sin(a) * R * 0.82, v * L],
              [cos(a) * (max(R, R2) + 0.06), sin(a) * (max(R, R2) + 0.05), v * L + l * 0.45],
              [cos(a + 0.12) * (R2 + 0.12), sin(a + 0.12) * (R2 + 0.1), v * L + l],
            ],
            [
              [0.07, 0.04],
              [w, 0.07],
              [0, 0],
            ],
            {
              ...kyStyle(white ? "white" : "gold", T.tail),
              L,
              n: 7,
              m: 7,
              lw: -0.85,
              out: (p) => [p[0], p[1], 0],
              uv: (_, q) => [0.2 + 0.6 * ((k * 0.37) % 1), clamp(v + (q * l) / L)],
              b: () => shade(a / TAU),
            },
          );
        }
      let g = b.build();
      this.tails = [];
      for (let i = 0; i < KY_TAILS; i++) {
        let m = (this.M["tail" + i] = inkMat(this.S, T.map, { spine: !0 }));
        m.gu.uIL.value = 0.3;
        addMesh(g, m, this.root);
        this.tails.push({ m, pts: Array.from({ length: 8 }, () => vec()), arr: Array.from({ length: 8 }, () => [0, 0, 0]), tip: vec(), k: 0 });
      }
      this.tailNew = !0;
    }
    /** 尾 i の形。扇 → うしろへ流す(low) */
    tailShape(i, b, a, out) {
      let f = (i - 4) / 4,
        th = f * a.fan * (1.75 + 0.55 * b),
        up = 1 - a.low,
        R = 3.55 * b ** 1.08 * (1 - 0.1 * (i % 2)),
        w = sin(this.t * 1.7 - b * 2.6 + i * 0.8) * b * 0.24,
        lean = 1.55 * sin(b * 2.05) - 0.5 * b * b * b;
      let x = sin(th) * R + w * cos(th),
        y = (0.12 + cos(th) * R * 0.94) * 1 + w * 0.3,
        z = -lean - 0.12 * abs(f) - (i % 2) * 0.35 * b,
        lx = f * (0.35 + a.fan * 2.5) * b + w,
        ly = 0.42 * sin(b * 2.4) + (1 - abs(f)) * 0.8 * b - 0.35 * b * b + (i % 2) * 0.25 * b,
        lz = -3.7 * b + abs(f) * 0.5 * b;
      return out.set(lx + (x - lx) * up, ly + (y - ly) * up, lz + (z - lz) * up);
    }
    update(f, b, dt, st = b.st, r = b.t) {
      this.t += dt;
      let o = this.T,
        a = this.P,
        mv = b.mv,
        id = st === "move" && mv ? mv.id : "",
        c = r,
        d = mv ? mv.d || {} : {},
        fr = dt * 60,
        S = this.S,
        k = 0.4,
        spin = 0,
        tail = null, // 尾の特別な形 (i, b, out) => 混ぜる強さ
        tk = 0.2;
      setPose(o, KY_REST);
      // 体の速さ(体から見た前後・左右)
      let vx = (b.x - this.last.x) / max(dt, 0.004),
        vz = (b.z - this.last.z) / max(dt, 0.004),
        sn = sin(b.dir),
        cs = cos(b.dir);
      this.last.set(b.x, 0, b.z);
      hypot(vx, vz) > 70 && (vx = vz = 0);
      let fwd = vx * sn + vz * cs,
        side = vx * cs - vz * sn,
        sp = hypot(fwd, side),
        gallop = 0;
      this.sp = damp(this.sp, sp, 12, dt);
      let gait = (amt) => {
        let v = max(this.sp, 0.01);
        gallop = smooth((v - 8) / 5);
        let stride = 0.42 + v * 0.085,
          lift = 0.2 + min(0.35, v * 0.035),
          dirF = sp > 0.05 ? fwd / sp : 1,
          dirS = sp > 0.05 ? side / sp : 0;
        this.ph += min(0.62, ((v * PI) / (stride * 2 * 60)) * 1) * fr;
        let foot = (key, off) => {
          let p = this.ph + off,
            q = cos(p) * stride,
            y = max(0, sin(p)) * lift;
          o[key] = [KY_REST[key][0] + q * dirS * amt * 0.7, y * amt, KY_REST[key][2] + q * dirF * amt];
        };
        foot("fR", 0);
        foot("fL", PI * (1 - gallop * 0.8));
        foot("hR", PI * (1 - gallop * 0.05));
        foot("hL", PI * gallop * 1.15);
        o.by = (abs(sin(this.ph)) * 0.05 - 0.05) * amt - 0.16 * gallop;
        o.body = [0.03 * sin(this.ph * 2) * amt + gallop * 0.12 * sin(this.ph), sin(this.ph) * 0.05 * amt, -dirS * 0.07 * amt];
        o.neck = [0.03 * sin(this.ph * 2) + gallop * 0.32, 0, 0];
        o.low = clamp((v - 2.5) / 9);
        o.fan = 0.62 - 0.2 * gallop;
      };
      if (st === "intro") sample(o, KY_POSES.intro, c);
      else if (st === "dead") (sample(o, KY_POSES.down, c), (k = 0.24));
      else if (st === "down") {
        sample(o, KY_POSES.down, c);
        c > 30 && ((o.neck = [o.neck[0] + sin(this.t * 2.6) * 0.08, o.neck[1], o.neck[2]]), (o.by += 0.02 * sin(this.t * 4)));
        b.downT - c < 24 && setPose(o, KY_REST);
      } else if (st === "break") sample(o, KY_POSES.broke, c);
      else if (id === "tsume") {
        let T = d.T - 58;
        d.end && c > 58 ? sample(o, this.oro(T), c - 58) : sample(o, KY_POSES.tsume, c);
        k = 0.6;
      } else if (id === "tobi") {
        k = 0.55;
        if (d.S.length) {
          let q = c - d.S[0];
          sample(o, KY_POSES.spin, max(0, q));
          q < 0 && setPose(o, { ...KY_SLAM, by: -0.5 });
          spin = q < 16 ? -0.55 * smooth(q / 16) : -0.55 + (TAU + 0.55) * smooth((q - 16) / 22);
          tk = 0.45;
        } else if (d.up) sample(o, KY_POSES.leap, c - d.t0);
        else if (d.t0) sample(o, KY_POSES.leap, 44 + (c - d.t0 - 44));
        else sample(o, KY_POSES.crouch, c);
      } else if (id === "kake" || id === "bakashi") {
        k = 0.5;
        if (d.run === 1) {
          let q = clamp((c - (id === "kake" ? d.k * d.P + 4 + d.W : 14 + d.k * d.P + 50)) / 16);
          Object.assign(o, {
            body: [0.02, 0, 0],
            by: -0.35 + sin(q * PI) * 0.3,
            bz: 0.3,
            fR: [-0.34, 0.45 + 0.4 * sin(q * PI), 1.95 - q * 0.8],
            fL: [0.34, 0.6 + 0.4 * sin(q * PI), 1.75 - q * 0.9],
            hR: [-0.38, 0.35 * sin(q * PI) + 0.1, -2.0 + q * 0.9],
            hL: [0.38, 0.5 * sin(q * PI) + 0.1, -1.85 + q * 0.9],
            neck: [0.42, 0, 0],
            jaw: 0.95 - q * 0.8,
            ear: 1,
            low: 1,
            fan: 0.35,
          });
          k = 0.75;
          tk = 0.5;
        } else {
          gait(1);
          let q = id === "kake" ? c - (d.k * d.P + 4) : c - (14 + d.k * d.P + 20),
            W = id === "kake" ? d.W : 30;
          if (d.k >= 0 && d.run === 0) {
            let u = smooth(q / (W * 0.5));
            o.by -= 0.42 * u;
            o.bz -= 0.2 * u;
            o.neck = [o.neck[0] + 0.25 * u, 0, 0];
            o.ear = u;
            o.jaw = 0.1 + 0.35 * u;
            o.fan = 0.75;
            // 走りだす前: 前足をつっぱり、胸を地につけて、尻を高くあげる
            if (q > 4) (setPose(o, { body: [0.42 * u, 0, 0.05 * sin(this.t * 22) * u], by: -0.55 * u, bz: -0.45 * u, ...kyFront(0.6, 0, lerp(1.2, 2.0, u)), ...kyHind(0.55, 0, -0.9), neck: [-0.5 * u, 0, 0], jaw: 0.1 + 0.45 * u, ear: 1, fan: 0.55, low: 0 }), (k = 0.34));
          } else o.by -= 0.2;
        }
      } else if (id === "kitsunebi") (sample(o, KY_POSES.maneki, c < 112 ? c : c - 108), (tk = 0.2), (k = 0.3));
      else if (id === "yomeiri") {
        sample(o, KY_POSES.call, c);
        let q = (c - 34) % 52;
        c > 34 && c < 34 + d.n * 52 && q < 26 && (o.neck = [-0.18 - 0.4 * sin((q / 26) * PI), 0, 0]) && (o.jaw = 0.25 + 0.5 * sin((q / 26) * PI));
        tk = 0.12;
      } else if (id === "yari") {
        sample(o, KY_POSES.yari, c);
        k = 0.4;
        let n = 0;
        while (n < d.n && c > d.T[n] + 16) n++;
        let end = n >= d.n,
          T = d.T[min(n, d.n - 1)],
          prevT = n ? d.T[n - 1] + 16 : 0,
          ang = d.A[min(n, d.A.length - 1)] ?? 0,
          s = c - T;
        if (!end) {
          let fly = s < 0 ? 0 : 1 - clamp((s - 8) / 9) ** 2,
            charge = smooth((c - prevT) / 24);
          s >= 0 && s < 12 && ((o.by = -0.68), (o.jaw = 0.85));
          tk = s >= -1 && s < 8 ? 0.72 : 0.24;
          tail = (i, q, out) => {
            // それぞれの尾を、いちばん近い槍の向きへ。根元から持ちあげ、地面すれすれに突く
            let w = wrapAng(PI + ((i - 4) / 9) * TAU - ang),
              A = ang + Math.round(w / (TAU / 9)) * (TAU / 9),
              len = lerp(3, 12.6, fly),
              e = q * len,
              rise = s < 0 ? 2.1 * sin(q * 1.7) + 0.25 * sin(this.t * 24 + i) * q * charge * 0.35 : 1.55 * sin(min(1, q * 2.4) * PI) * (1 - fly * 0.35) - 1.35 * smooth(q * 2.2);
            // 根元はからだのうしろ、先は中心から放射
            out.set(sin(A) * e, rise, cos(A) * e + 1.35 * smooth(q * 3));
            return 0.94 * charge;
          };
        } else setPose(o, KY_REST);
      } else if (id === "harai") {
        sample(o, KY_POSES.harai, c);
        k = 0.55;
        tk = 0.5;
        let w = c < 22 ? 1.25 * smooth(c / 20) : 1.25 - 2.7 * KS.o(clamp((c - 24) / 11)),
          kk = clamp(c / 14) * clamp((60 - c) / 16);
        tail = (i, q, out) => {
          let A = PI + w * smooth(q * 1.4) + ((i - 4) / 4) * 0.42;
          out.set(sin(A) * q * 4.3, 0.3 * sin(q * 3) - 0.95 * q + 0.12 * (i % 3), cos(A) * q * 4.3);
          return kk;
        };
      } else if (id === "gouka") {
        sample(o, KY_POSES.gouka, c);
        o.by += 0.12 * sin(this.t * 2.2);
        tk = 0.12;
        for (let T of d.T) {
          let q = c - T;
          if (q > -46 && q < 0) {
            // 身をそらせて火をため、左右にゆれながら、のびあがる
            let e = smooth((q + 46) / 32),
              side = d.T.indexOf(T) % 2 ? 1 : -1;
            o.body = [o.body[0] - 0.26 * e, side * 0.3 * e, side * 0.1 * e];
            o.neck = [lerp(o.neck[0], -0.5, e), -side * 0.32 * e, 0];
            o.by += 0.5 * e + 0.03 * sin(c * 1.3) * e;
            o.fan = lerp(o.fan, 1.75, e);
            tk = 0.12 + 0.16 * e;
          }
          if (q >= 0 && q < 18) {
            // 前へたたきつけるように、いっせいに放つ
            let e = q < 5 ? 1 : 1 - smooth((q - 5) / 13);
            o.body = [lerp(o.body[0], 0.3, e), 0, 0];
            o.neck = [0.45 * e, 0, 0];
            o.jaw = 1;
            o.by -= 0.95 * e;
            o.fan = lerp(o.fan, 0.75, e);
            tk = 0.45;
            k = 0.6;
          }
        }
        c > d.T[3] + 26 && setPose(o, KY_REST);
      } else {
        if (sp > 0.25 || this.sp > 0.5) gait(min(1, this.sp / 1.2));
        else {
          let w = sin(this.t * 1.9);
          o.by = w * 0.02;
          o.body = [0.012 * w, 0, 0];
          o.neck = [0.02 * sin(this.t * 1.9 + 1), 0, sin(this.t * 0.7) * 0.05];
        }
        // 相手から目をはなさない
        let turnA = st === "idle" && f && f.p ? clamp(wrapAng(f.angTo() - b.dir), -0.8, 0.8) : 0;
        this.look = damp(this.look, turnA, 6, dt);
        o.neck = [o.neck[0], o.neck[1] + this.look * 0.85, o.neck[2]];
        k = 0.24;
        // ときどき耳をぴくりと
        o.ear = max(0, sin(this.t * 0.9) - 0.94) * 9;
      }
      mixPose(a, o, 1 - Math.pow(1 - k, fr));
      this.root.position.set(b.x, b.y || 0, b.z);
      this.root.rotation.y = b.dir + spin;
      let N = this.bodyN;
      N.position.set(0, 1.72 + a.by, -0.05 + a.bz);
      N.rotation.set(a.body[0], a.body[1], a.body[2]);
      let br = 1 + 0.014 * sin(this.t * 2);
      this.trunk.scale.set(br, br, 1);
      this.neck.rotation.set(a.neck[0] * 0.75 - a.body[0] * 0.3, a.neck[1] * 0.6, a.neck[2]);
      this.head.rotation.set(0.16 + a.neck[0] * 0.42 - a.body[0] * 0.45, a.neck[1] * 0.5, a.neck[2] * 0.6);
      this.jaw.rotation.x = a.jaw * 0.78;
      this.ears.forEach((e, i) => {
        let s = i ? 1 : -1;
        e.rotation.set(-0.12 - a.ear * 0.75, s * (0.22 + a.ear * 0.35), -s * (0.24 + a.ear * 0.22));
      });
      N.updateMatrix();
      this.root.updateMatrixWorld();
      this.fore.forEach((w, i) => {
        kyV.set(w.s * 0.37, -0.12, 0.9).applyMatrix4(N.matrix);
        let P = i ? a.fL : a.fR,
          lift = clamp(P[1] / 0.5);
        kyA.set(P[0], P[1] + 0.27, P[2] - 0.05 - lift * 0.05);
        kyP.set(w.s * 0.16, 0.05, -1);
        ik2(kyV, kyA, 0.7, 0.86, kyP, kyC);
        aimBone(w.u, kyV, kyC, kyF);
        aimBone(w.l, kyC, kyA, kyF);
        w.p.position.set(kyA.x, kyA.y - 0.27, kyA.z + 0.05);
        w.p.rotation.set(lift * (P[2] > 1.7 ? -0.35 : 0.85), a.body[1] * 0.5, 0);
      });
      this.hind.forEach((w, i) => {
        kyV.set(w.s * 0.34, -0.1, -0.95).applyMatrix4(N.matrix);
        let P = i ? a.hL : a.hR,
          lift = clamp(P[1] / 0.6),
          back = clamp((-P[2] - 1.1) / 0.9);
        // かかと(飛節)
        kyB.set(P[0], P[1] + 0.68 - 0.18 * back, P[2] - 0.3 - 0.26 * back + lift * 0.05);
        kyP.set(w.s * 0.25, 0.15, 1);
        ik2(kyV, kyB, 0.8, 0.88, kyP, kyC);
        aimBone(w.u, kyV, kyC, kyF);
        aimBone(w.l, kyC, kyB, kyF);
        kyA.set(P[0], P[1] + 0.13, P[2] - 0.03);
        aimBone(w.m, kyB, kyA, kyF);
        w.p.position.set(P[0], P[1], P[2]);
        w.p.rotation.set(lift * 0.8 + back * 0.5, 0, 0);
      });
      // 首かざりは重さで垂れる
      this.pend.rotation.set(-a.neck[0] * 0.75 - a.body[0] * 0.7 + sin(this.t * 2.3) * 0.04, 0, sin(this.t * 1.8) * 0.05);
      // 尾
      let base = kyV.set(0, 0.14, -1.2).applyMatrix4(N.matrix),
        bx = base.x,
        by = base.y,
        bz = base.z,
        yaw = wrapAng(b.dir + spin - this.lastDir);
      this.lastDir = b.dir + spin;
      abs(yaw) > 1.2 && (yaw = 0);
      this.lag.lerp(kyA.set(clamp(-side * 0.05, -0.9, 0.9), 0, clamp(-fwd * 0.03, -0.8, 0.8)), 1 - Math.pow(0.85, fr));
      this.tails.forEach((T, i) => {
        T.pts.forEach((p, j) => {
          let q = j / 7;
          this.tailShape(i, q, a, kyA);
          if (tail) {
            let m = tail(i, q, kyB);
            kyA.lerp(kyB, m);
          }
          kyA.x += bx + this.lag.x * q * q + sin(((i - 4) / 4) * 1.4) * 0.12 * (1 - q);
          kyA.y += by + cos(((i - 4) / 4) * 1.4) * 0.1 * (1 - q);
          kyA.z += bz + this.lag.z * q * q;
          kyA.y = max(kyA.y, 0.14 + 0.24 * sin(q * PI) - (b.y || 0));
          // 体の向きが変わっても、先のほうは遅れてついてくる
          if (yaw && !tail) {
            let cc = cos(yaw * q * 0.8),
              ss = sin(yaw * q * 0.8),
              X = p.x * cc - p.z * ss,
              Z = p.x * ss + p.z * cc;
            p.x = X;
            p.z = Z;
          }
          this.tailNew || !j ? p.copy(kyA) : p.lerp(kyA, 1 - Math.pow(1 - tk * (1.5 - q * 0.7) * 0.66, fr));
          let A = T.arr[j];
          A[0] = p.x;
          A[1] = p.y;
          A[2] = p.z;
        });
        setSpine(T.m, T.arr, [0, 1, 0]);
        this.root.localToWorld(T.tip.copy(T.pts[7]));
      });
      this.tailNew = !1;
      S.uTm.value = this.t;
      let sw = this.sway[0].step(N, dt),
        sh = this.sway[1].step(this.head, dt);
      for (let m of ["trunk", "limb"]) this.M[m].gu.uSw.value.set(sw.x, sw.y, sw.z, 0.03);
      for (let m of ["neck", "head"]) this.M[m].gu.uSw.value.set(sh.x, sh.y, sh.z, 0.03 + a.jaw * 0.05);
      this.mouth.set(0, -0.16, 0.8).applyMatrix4(this.head.matrixWorld);
      this.fore.forEach((w, i) => this.hands[i].set(0, 0.1, 0.3).applyMatrix4(w.p.matrixWorld));
      S.uDis.value = st === "dead" ? clamp((c - 56) / 104) : 0;
    }
    oro(n) {
      return (this._o ||= {})[n] || (this._o[n] = KY_POSES.orosi(n));
    }
    head3(v) {
      return v.set(0, 0.06, 0.3).applyMatrix4(this.head.matrixWorld);
    }
  };
