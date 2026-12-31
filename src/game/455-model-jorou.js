/* 女郎蜘蛛のかたちと動き。+z が前。足先は地面に置いたまま動かず、離れすぎると一歩ふみだす */
var jrStyle = (kind, r, e) => ({
    r,
    ln: { lac: "#0a0612", face: "#5a2430", hair: "#080410", gold: "#5a3208", red: "#4a0820", dark: "#0a0610", tem: "#140a2c", fur: "#12081c", silk: "#6c5a80", horn: "#5a2c20" }[kind],
    st: { lac: [0.56, 0.46, 0.76], face: [0.8, 0.62, 0.74], hair: [0.5, 0.44, 0.74], gold: [0.76, 0.48, 0.42], red: [0.62, 0.34, 0.52], dark: [0.8, 0.8, 0.9], tem: [0.62, 0.5, 0.8], fur: [0.56, 0.42, 0.7], silk: [0.76, 0.72, 0.92], horn: [0.74, 0.56, 0.6] }[kind],
    ...e,
  }),
  JR_H = 2.15,
  JR_L = [2.75, 2.9, 1.45],
  /** 足を置く所: 前から四対 */
  JR_REST = [
    [2.5, 4.5],
    [4.35, 2.1],
    [4.5, -1.5],
    [3.1, -4.6],
  ],
  JR_HIP = [1.25, 0.6, -0.1, -0.75],
  jrA = vec(),
  jrB = vec(),
  jrC = vec(),
  jrD = vec(),
  jrE = vec(),
  jrPole = vec(),
  jrF = vec(),
  jrM = new Matrix4(),
  jrOut = vec(),
  /** ひもの先のふさ */
  jrTassel = (b, T, x, y, z, s, w0 = 0) => {
    b.ball(x, y, z, 0.1 * s, 0.1 * s, 0.1 * s, { ...jrStyle("gold", T.gold), n: 7, m: 10, w: w0 });
    for (let k = 0; k < 7; k++) {
      let a = (k / 7) * TAU,
        q = 0.07 * s;
      b.clump([[x + sin(a) * q * 0.4, y - 0.05 * s, z + cos(a) * q * 0.4], [x + sin(a) * q * 1.5, y - 0.3 * s, z + cos(a) * q * 1.5], [x + sin(a) * q * 1.7, y - 0.72 * s, z + cos(a) * q * 1.7]], [[0.05 * s, 0.03 * s], [0.07 * s, 0.04 * s], [0.05 * s, 0.02 * s]], { ...jrStyle("red", T.camel), n: 5, m: 6, out: (p) => [p[0] - x, 0, p[2] - z], w: (u, v) => w0 + v * 0.35 });
    }
  },
  /** 八重の椿 */
  jrTsubaki = (b, T, x, y, z, s, rx, ry) => {
    b.at(x, y, z, rx, ry, 0, s);
    for (let L of [0, 1])
      for (let k = 0; k < 6 - L; k++) {
        let a = (k / (6 - L)) * TAU + L * 0.5,
          r = 0.3 - L * 0.12;
        b.ball(sin(a) * r, cos(a) * r, 0.04 + L * 0.1, 0.2 - L * 0.03, 0.2 - L * 0.03, 0.1, { ...jrStyle("red", T.red), n: 7, m: 10, uv: (u, v) => [0.5, 0.35 + 0.6 * v] });
      }
    b.ball(0, 0, 0.22, 0.1, 0.1, 0.09, { ...jrStyle("gold", T.gold), n: 6, m: 9 });
    b.off();
  },
  JorouModel = class {
    constructor(scene) {
      let S = (this.S = inkUniforms({ key: [-0.42, 0.78, 0.46], rim: "#ffd8a8", rimK: 0.75, line: 0.024, sun: 0.22, inner: [0.3, 0.05, 0.16] })),
        T = (this.T0 = jorouTex()),
        M = (this.M = {});
      for (let k of ["body", "hair"]) M[k] = inkMat(S, T.map);
      M.body.gu.uWv.value.set(0.05, 0.06);
      M.hair.gu.uWv.value.set(0.1, 0.1);
      this.root = node(scene);
      this.up = node(this.root, 0, JR_H, 0);
      this.neck = node(this.up, 0, 0.3, 1.35);
      this.head = node(this.neck, 0, 0.1, 0.55);
      this.head.scale.setScalar(1.06);
      this.jaw = node(this.head, 0, -0.4, 0.3);
      this.abdo = node(this.up, 0, 0.2, -0.95);
      this.buildBody(T);
      this.buildHead(T);
      this.buildLegs(T);
      this.fx = new JorouFx(scene, this);
      this.sway = [new Sway(), new Sway()];
      this.t = 0;
      this.mouth = vec();
      this.spin = vec();
      this.hands = [vec(), vec()];
      this.q = { y: 0, z: 0, rx: 0, rz: 0, hx: 0, hy: 0, jw: 0.1, ax: 0, ay: 0 };
    }
    buildBody(T) {
      let b = new Builder(jrStyle("lac", T.lac)),
        h = new Builder(jrStyle("fur", T.fur));
      // 胸: 漆の甲。上から見ると、うしろへすぼむ
      b.ball(0, 0, 0.3, 1.16, 0.9, 1.5, {
        n: 20,
        m: 30,
        f: (x, y, z) => 1 - 0.16 * smooth((-z - 0.2) / 0.7) + 0.05 * smooth((y - 0.5) / 0.4),
        uv: (u, v, p) => [0.5 + p[0] * 0.38, p[1] > -0.1 ? 0.18 - (p[2] - 0.5) * 0.24 : 0.8],
        g: -0.35,
      });
      // 甲のふちの金と、放射の筋
      b.tube(Array.from({ length: 33 }, (_, k) => { let a = (k / 32) * TAU, z = cos(a); return [sin(a) * 1.13 * (1 - 0.14 * smooth((-z - 0.2) / 0.7)), 0.06 + 0.05 * cos(a * 8), 0.3 + z * 1.46]; }), [[0.07, 0.07], [0.07, 0.07]], { ...jrStyle("gold", T.gold), n: 56, m: 8, up: [0, 1, 0], g: -0.7 });
      for (let k = 0; k < 6; k++) {
        let a = (k / 6 + 1 / 12) * TAU;
        b.tube([[sin(a) * 0.32, 0.92, 0.42 + cos(a) * 0.4], [sin(a) * 0.72, 0.72, 0.4 + cos(a) * 0.86], [sin(a) * 1.05, 0.26, 0.34 + cos(a) * 1.32]], [[0.035, 0.03], [0.055, 0.045], [0.03, 0.03]], { ...jrStyle("gold", T.gold), n: 10, m: 7, g: -0.6 });
      }
      // 脚のつけ根
      for (let s of [-1, 1])
        for (let i = 0; i < 4; i++) {
          b.ball(s * 0.98, -0.14, JR_HIP[i], 0.36, 0.33, 0.33, { n: 9, m: 13, uv: () => [0.5, 0.7] });
          b.ball(s * 1.2, -0.08, JR_HIP[i], 0.22, 0.25, 0.25, { ...jrStyle("red", T.red), n: 8, m: 12, uv: (u, v) => [0.5, 0.25 + v * 0.5] });
        }
      // えり巻きの毛
      for (let row = 0; row < 3; row++)
        for (let k = 0; k < 15; k++) {
          let a = ((k + (row % 2) * 0.5) / 15) * TAU,
            r = 0.92 - row * 0.05,
            L = 0.62 + 0.16 * ((k * 7 + row * 3) % 5) * 0.25;
          h.clump([[sin(a) * r * 0.72, 0.12 + cos(a) * r * 0.62, 1.32 + row * 0.16], [sin(a) * r * 1.1, 0.12 + cos(a) * r * 0.98, 1.3 + row * 0.14], [sin(a) * r * 1.36, 0.1 + cos(a) * r * 1.22, 1.3 + row * 0.12 - L * 0.6]], [[0.17, 0.1], [0.21, 0.12], [0, 0]], { n: 7, m: 7, out: (p) => [p[0], p[1], 0.5], w: (u, v) => v * v * 0.25 });
        }
      addMesh(b, this.M.body, this.up);
      addMesh(h, this.M.hair, this.up);

      // 腹: てまり
      let c = new Builder(jrStyle("tem", T.temari)),
        o = new Builder(jrStyle("red", T.obi));
      c.at(0, 0.62, -1.95, -PI / 2, 0, 0);
      c.ball(0, 0, 0, 1.78, 1.98, 1.72, { n: 30, m: 48, uv: (u, v) => [u, v], f: (x, y, z) => 1 + 0.02 * cos(atan2(x, z) * 8) * (1 - y * y), g: -0.12 });
      c.off();
      // 尻のふさと、糸つむぎの口
      c.ball(0, 0.62, -3.95, 0.26, 0.26, 0.22, { ...jrStyle("gold", T.gold), n: 9, m: 14, g: -0.6 });
      c.ball(0, 0.62, -4.12, 0.14, 0.14, 0.14, { ...jrStyle("silk", T.silk), n: 8, m: 10 });
      for (let s of [-1, 1]) {
        o.tube([[s * 0.1, 0.6, -3.98], [s * 0.34, 0.3, -4.22], [s * 0.42, -0.24, -4.22], [s * 0.42, -0.6, -4.2]], [[0.045, 0.045], [0.045, 0.045]], { ...jrStyle("red", T.red), n: 10, m: 7, w: (u, v) => v * 0.4 });
        jrTassel(o, T, s * 0.42, -0.66, -4.2, 1.15, 0.4);
      }
      // 腰の帯と、大きなふくら雀の結び
      o.tube(Array.from({ length: 25 }, (_, k) => { let a = (k / 24) * TAU; return [sin(a) * 0.86, 0.12 + cos(a) * 0.8, -0.1]; }), [[0.1, 0.42], [0.1, 0.42]], { n: 34, m: 12, up: [0, 0, 1], uv: (u, v) => [(v * 3) % 1, 0.5 + 0.5 * sin(u * TAU)] });
      o.tube(Array.from({ length: 25 }, (_, k) => { let a = (k / 24) * TAU; return [sin(a) * 0.98, 0.12 + cos(a) * 0.92, -0.1]; }), [[0.055, 0.075], [0.055, 0.075]], { ...jrStyle("gold", T.gold), n: 34, m: 8, up: [0, 0, 1], g: -0.6 });
      for (let s of [-1, 1]) {
        let R = { n: 30, m: 12, up: [0, 0.3, 1], uv: (u, v) => [(v * 2.2) % 1, 0.5 + 0.5 * sin(u * TAU)], w: (u, v) => 0.3 * sin(v * PI) };
        o.tube([[0, 1.12, -0.16], [s * 0.6, 1.62, -0.1], [s * 1.4, 2.02, -0.16], [s * 1.98, 1.72, -0.22], [s * 1.78, 1.2, -0.2], [s * 1.02, 1.12, -0.14], [0, 1.06, -0.12]], [[0.05, 0.2], [0.055, 0.4], [0.06, 0.6], [0.06, 0.64], [0.06, 0.58], [0.05, 0.36], [0.05, 0.2]], R);
        o.tube([[0, 1.1, -0.2], [s * 0.5, 1.2, -0.52], [s * 1.0, 0.86, -0.76], [s * 1.34, 0.16, -0.8], [s * 1.5, -0.5, -0.72]], [[0.05, 0.2], [0.05, 0.3], [0.05, 0.38], [0.05, 0.42], [0.045, 0.44]], { ...R, uv: (u, v) => [(v * 1.6) % 1, 0.5 + 0.5 * sin(u * TAU)], w: (u, v) => v * 0.7, up: [0, 0.4, 1] });
      }
      o.ball(0, 1.18, -0.1, 0.36, 0.34, 0.46, { n: 12, m: 16, uv: (u, v) => [u, v] });
      o.tube([[-0.38, 1.2, -0.1], [0, 1.24, 0.38], [0.38, 1.2, -0.1]], [[0.06, 0.06], [0.06, 0.06]], { ...jrStyle("gold", T.gold), n: 12, m: 8, g: -0.6 });
      o.ball(0, 1.24, 0.38, 0.13, 0.13, 0.1, { ...jrStyle("red", T.coral, { ln: "#5a1018" }), n: 8, m: 12, g: -0.6 });
      addMesh(c, this.M.body, this.abdo);
      addMesh(o, this.M.hair, this.abdo);
    }
    buildHead(T) {
      let F = (u, v, p) => [0.5 + p[0] * 0.36, 0.5 - p[1] * 0.36],
        b = new Builder(jrStyle("face", T.face, { uv: F }));
      // 面の骨組み: 額はひろく、あごは細い
      b.ball(0, 0, 0, 0.98, 1.08, 0.98, {
        n: 28,
        m: 38,
        uv: F,
        f: (x, y, z) => 1 - 0.2 * smooth((-y - 0.05) / 0.8) * (0.6 + 0.4 * abs(x)) - 0.05 * smooth((z - 0.75) / 0.25) - 0.05 * smooth((-abs(y - 0.12) + 0.2) / 0.2) * smooth((z - 0.4) / 0.4),
      });
      for (let s of [-1, 1]) {
        // 目: 黒いくぼみに、金の目
        b.at(s * 0.37, 0.12, 0.83, -0.05, s * 0.4, s * 0.34);
        b.ball(0, 0, 0, 0.29, 0.17, 0.12, jrStyle("dark", T.dark, { n: 10, m: 18, lw: 0.6 }));
        b.ball(0, -0.01, 0.06, 0.215, 0.115, 0.1, { ...jrStyle("gold", T.eye), n: 10, m: 16, b: 1.75, lw: 0, uv: (u, v, p) => [0.5 + 0.5 * sin(u * TAU) * sin(v * PI), 0.5 + 0.5 * cos(v * PI)] });
        b.tube([[-0.3, -0.02, 0.09], [-0.12, 0.14, 0.15], [0.12, 0.15, 0.14], [0.33, 0.04, 0.05]], [[0.03, 0.03], [0.055, 0.05], [0.055, 0.05], [0.01, 0.01]], jrStyle("dark", T.dark, { n: 12, m: 8, lw: 0 }));
        b.off();
        // 眉の峰
        b.tube([[s * 0.05, 0.24, 0.93], [s * 0.2, 0.31, 0.91], [s * 0.44, 0.42, 0.79], [s * 0.64, 0.5, 0.6], [s * 0.76, 0.52, 0.42]], [[0.04, 0.04], [0.1, 0.09], [0.12, 0.1], [0.09, 0.08], [0.02, 0.02]], { n: 18, m: 12, uv: F, lw: 0.45 });
        // つの
        b.cap([[s * 0.44, 0.74, 0.46], [s * 0.66, 1.16, 0.62], [s * 0.68, 1.62, 0.5], [s * 0.46, 2.02, 0.16]], [0.17, 0.17], [0.012, 0.012], { ...jrStyle("horn", T.horn), n: 22, m: 12, g: -0.5, uv: (u, v) => [0.5, v] });
        for (let k = 0; k < 3; k++) b.tube(Array.from({ length: 11 }, (_, j) => { let a = (j / 10) * TAU, q = 0.165 - k * 0.02; return [s * (0.5 + k * 0.07) + cos(a) * q, 0.86 + k * 0.14 + s * cos(a) * -0.04, 0.51 + k * 0.05 + sin(a) * q]; }), 0.02, { ...jrStyle("gold", T.gold), n: 14, m: 5, lw: 0.5 });
        // 毒の牙
        b.cap([[s * 0.34, -0.74, 0.42], [s * 0.6, -0.98, 0.78], [s * 0.58, -1.36, 0.92], [s * 0.28, -1.72, 0.7]], [0.21, 0.2], [0.012, 0.012], { ...jrStyle("lac", T.claw), n: 20, m: 12, g: -0.5, uv: (u, v) => [0.5, v] });
        // 額とこめかみの、赤い小さな目
        for (let [x, y, z, r] of [[0.15, 0.78, 0.71, 0.075], [0.29, 0.9, 0.55, 0.055]]) {
          b.ball(s * x, y, z, r * 1.35, r * 1.3, r, jrStyle("dark", T.dark, { n: 6, m: 10, lw: 0.6 }));
          b.ball(s * x * 1.02, y, z + 0.045, r, r, r * 0.9, { ...jrStyle("red", T.ruby), n: 7, m: 10, b: 2.4, lw: 0, uv: (u, v) => [0.5, v] });
        }
        // さぐり足
        b.tube([[s * 0.58, -0.56, 0.3], [s * 0.96, -0.42, 0.9], [s * 0.92, -0.86, 1.34], [s * 0.72, -1.24, 1.36]], [[0.12, 0.12], [0.13, 0.12], [0.1, 0.1], [0.05, 0.05]], { ...jrStyle("lac", T.tibia), n: 14, m: 9 });
      }
      // 鼻
      b.tube([[0, 0.34, 0.94], [0, 0.12, 1.04], [0, -0.07, 1.13], [0, -0.13, 1.02]], [[0.05, 0.05], [0.06, 0.055], [0.1, 0.075], [0.05, 0.03]], { n: 16, m: 12, uv: F, lw: 0.6 });
      for (let s of [-1, 1]) b.ball(s * 0.085, -0.09, 1.0, 0.062, 0.05, 0.07, { n: 8, m: 11, uv: () => [0.5, 0.52], lw: 0.5 });
      // 口: 耳までさけた紅のくちびる
      let lip = (y0, k, z0, n = 17) => Array.from({ length: n }, (_, j) => { let x = (j / (n - 1)) * 2 - 1; return [x * 0.6, y0 + k * x * x, z0 - 0.42 * x * x]; });
      b.ball(0, -0.46, 0.62, 0.52, 0.24, 0.34, jrStyle("dark", T.dark, { n: 10, m: 16, lw: 0 }));
      b.tube(lip(-0.35, 0.16, 0.96), [[0.01, 0.01], [0.034, 0.034], [0.056, 0.054], [0.034, 0.034], [0.01, 0.01]], { ...jrStyle("red", T.red), n: 26, m: 9, uv: (u, v) => [0.5, 0.6 + 0.3 * sin(u * TAU)] });
      let teeth = (B, up) => {
        for (let j = 0; j < 10; j++) {
          let x = ((j + 0.5) / 10) * 2 - 1,
            fang = j === 1 || j === 8,
            y = up ? -0.38 + 0.15 * x * x : -0.02 + 0.13 * x * x,
            z = up ? 0.93 - 0.4 * x * x : 0.6 - 0.36 * x * x,
            d = up ? -1 : 1;
          B.cap([[x * 0.55, y - d * 0.03, z], [x * 0.55, y + d * (fang ? 0.26 : 0.11), z + 0.02]], [0.052, 0.045], fang ? [0.008, 0.008] : [0.045, 0.03], { ...jrStyle("face", T.tooth), n: 8, m: 8, lw: 0.6, uv: (u, v) => [0.5, 0.3 + 0.7 * v] });
        }
      };
      teeth(b, 1);
      addMesh(b, this.M.body, this.head);
      // 下あご
      let j = new Builder(jrStyle("face", T.face, { uv: (u, v, p) => [0.5 + p[0] * 0.08, 0.8 - p[1] * 0.07] }));
      j.ball(0, -0.3, 0.28, 0.5, 0.3, 0.42, { n: 14, m: 20, uv: (u, v, p) => [0.5 + p[0] * 0.08, 0.82 - p[1] * 0.05], f: (x, y, z) => 1 - 0.16 * max(0, -y) });
      j.tube(lip(-0.08, 0.14, 0.66), [[0.01, 0.01], [0.034, 0.032], [0.058, 0.052], [0.034, 0.032], [0.01, 0.01]], { ...jrStyle("red", T.red), n: 26, m: 9, uv: (u, v) => [0.5, 0.55 + 0.3 * sin(u * TAU)] });
      teeth(j, 0);
      addMesh(j, this.M.body, this.jaw);
      // 髪: まん中でわけて、左右と背へ長くながす
      let h = new Builder(jrStyle("hair", T.hair, { n: 14, m: 8 })),
        r = rng(9);
      h.ball(0, 0.16, -0.12, 1.06, 1.08, 0.98, { n: 18, m: 28, uv: (u, v) => [0.5, 0.2 + 0.3 * v], skip: (u, v) => { let a = u * TAU; return cos(a) > 0.1 && v < 0.84 - 0.12 * abs(sin(a)); }, g: 0.8, rg: (u) => u * 24 });
      for (let k = 0; k < 24; k++) {
        let u = k / 23,
          a = lerp(0.74, TAU - 0.74, u), // 0 が正面
          sx = sin(a),
          cz = cos(a),
          s = sx > 0 ? 1 : -1,
          fr = smooth((cz + 0.1) / 0.7),
          L = 1.5 + r() * 0.7 + (1 - fr) * 0.9;
        h.clump(
          [
            [s * 0.05 + sx * 0.12, 1.16, 0.32 * fr + cz * 0.1],
            [sx * 0.72, 1.02, cz * 0.7 - 0.06],
            [sx * 1.1, 0.42, cz * 0.92 - 0.12],
            [sx * 1.2 + (r() - 0.5) * 0.12, -0.2 - L * 0.24, cz * 0.86 - 0.2],
            [sx * 1.12 + (r() - 0.5) * 0.3, -0.2 - L * 0.8, cz * 0.8 - 0.3 - (1 - fr) * 0.3],
          ],
          [[0.1, 0.06], [0.24, 0.12], [0.25, 0.14], [0.2, 0.11], [0, 0]],
          { out: (p) => [p[0], (p[1] - 0.2) * 0.8, p[2] + 0.1], w: (q, v) => v * v * 0.55, g: 0.7, rg: (q) => k * 2 + 0.5 + 0.5 * cos(q * TAU) },
        );
      }
      // かんざし
      jrTsubaki(h, T, -0.92, 0.86, 0.5, 0.86, -0.3, -0.9);
      jrTsubaki(h, T, -1.1, 0.42, 0.34, 0.56, -0.1, -1.1);
      for (let k = 0; k < 4; k++) {
        let x = -1.0 - 0.07 * k,
          z = 0.72 - k * 0.12;
        h.tube([[x, 0.5, z], [x - 0.03, 0.0, z + 0.02], [x - 0.03, -0.42 - 0.08 * (k % 2), z + 0.02]], 0.014, { ...jrStyle("gold", T.gold), n: 6, m: 5, lw: 0.6, w: (u, v) => v * 0.3 });
        h.ball(x - 0.03, -0.46 - 0.08 * (k % 2), z + 0.02, 0.055, 0.075, 0.03, { ...jrStyle("gold", T.gold), n: 6, m: 8, w: 0.3, g: -0.8 });
      }
      h.at(0.52, 1.1, 0.12, -0.5, 0.5, -0.45).plate([-0.42, -0.1, 0.42, -0.1, 0.46, 0.12, 0.3, 0.32, 0, 0.4, -0.3, 0.32, -0.46, 0.12], 0.09, { ...jrStyle("gold", T.gold), g: -0.8, bulge: 0.2 }).off();
      for (let k = 0; k < 3; k++) {
        let a = -0.5 - k * 0.32;
        h.tube([[0.5, 0.94, -0.1], [0.5 - sin(a) * 1.05, 0.94 + cos(a) * 0.62, -0.3 - k * 0.06]], [[0.03, 0.03], [0.022, 0.022]], { ...jrStyle("gold", T.gold), n: 4, m: 7, g: -0.8 });
        h.ball(0.5 - sin(a) * 1.08, 0.94 + cos(a) * 0.64, -0.3 - k * 0.06, 0.105, 0.105, 0.105, { ...jrStyle("red", T.coral, { ln: "#5a1018" }), n: 8, m: 12, g: -0.6 });
      }
      addMesh(h, this.M.hair, this.head);
    }
    buildLegs(T) {
      let [A, B, C] = JR_L,
        geo = (front) => {
          let w = front ? 1.16 : 1,
            a = new Builder(jrStyle("lac", T.femur, { g: -0.45 })),
            b = new Builder(jrStyle("lac", T.tibia, { g: -0.45 })),
            c = new Builder(jrStyle("lac", T.claw, { g: -0.45 })),
            f = jrStyle("fur", T.fur, { n: 6, m: 6, lw: 0.8 });
          a.tube([[0, 0.12, 0], [0, -0.3, 0], [0, -A * 0.42, 0.03], [0, -A * 0.84, 0], [0, -A, 0]], [[0.12 * w, 0.12 * w], [0.23 * w, 0.23 * w], [0.27 * w, 0.27 * w], [0.2 * w, 0.2 * w], [0.17 * w, 0.17 * w]], { n: 18, m: 14 });
          a.ball(0, -A, 0, 0.27 * w, 0.26 * w, 0.27 * w, { ...jrStyle("gold", T.gold), n: 10, m: 14, g: -0.7 });
          // ひざの飾り毛
          for (let k = 0; k < 5; k++) {
            let q = (k - 2) * 0.55;
            a.clump([[sin(q) * 0.12, -A + 0.02, cos(q) * 0.16], [sin(q) * 0.36, -A - 0.18, cos(q) * 0.42], [sin(q) * 0.46, -A - 0.62 + 0.08 * abs(k - 2), cos(q) * 0.62]], [[0.1, 0.07], [0.12, 0.07], [0, 0]], { ...f, out: (p) => [p[0], 0.4, p[2]] });
          }
          b.tube([[0, 0, 0], [0, -0.3, 0], [0, -B * 0.5, 0.02], [0, -B * 0.9, 0], [0, -B, 0]], [[0.15 * w, 0.15 * w], [0.21 * w, 0.21 * w], [0.17 * w, 0.17 * w], [0.12 * w, 0.12 * w], [0.12 * w, 0.12 * w]], { n: 18, m: 12 });
          b.ball(0, -B, 0, 0.165 * w, 0.165 * w, 0.165 * w, { ...jrStyle("red", T.red), n: 8, m: 12, uv: (u, v) => [0.5, 0.2 + v * 0.7] });
          for (let k = 0; k < 6; k++) {
            let y = -B * (0.24 + k * 0.12),
              s = k % 2 ? 1 : -1;
            b.cap([[s * 0.08, y, 0.1], [s * 0.2, y - 0.22, 0.26]], [0.035, 0.035], [0.004, 0.004], { ...jrStyle("lac", T.claw), n: 5, m: 6, lw: 0.5, uv: () => [0.5, 0.35] });
          }
          front
            ? c.cap([[0, 0, 0], [0, -C * 0.35, 0.1], [0, -C * 0.8, 0.08], [0, -C * 1.12, -0.06]], [0.15, 0.15], [0.006, 0.006], { n: 18, m: 12, uv: (u, v) => [0.5, v], shape: null })
            : c.cap([[0, 0, 0], [0, -C * 0.4, 0.05], [0, -C, 0]], [0.12, 0.12], [0.008, 0.008], { n: 14, m: 10, uv: (u, v) => [0.5, v] });
          return [a.build(), b.build(), c.build()];
        },
        G = [geo(1), geo(0)];
      this.legs = [];
      for (let i = 0; i < 4; i++)
        for (let s of [-1, 1]) {
          let g = G[i ? 1 : 0],
            L = { i, s, n: [0, 1, 2].map((k) => { let n = node(this.root); addMesh(g[k], this.M.body, n); return n; }), p: vec(), a: vec(), z: vec(), k: 1, sw: (i + (s > 0 ? 1 : 0)) % 2, new: 1 };
          this.legs.push(L);
        }
    }
    update(f, b, dt, st = b.st, t = b.t) {
      this.t += dt;
      let S = this.S,
        D = b.d,
        mv = b.mv,
        id = st === "move" && mv ? mv.id : "",
        d = (mv && mv.d) || {},
        T = this.t,
        fr = dt * 60,
        E = (k) => 1 - Math.pow(1 - k, fr),
        P = { y: 0.05 * sin(T * 2.2), z: 0, rx: 0, rz: 0, hx: 0, hy: 0, jw: 0.1 + 0.05 * sin(T * 1.7), ax: 0.04 * sin(T * 2.2 + 1), ay: 0.05 * sin(T * 1.3) },
        kk = 0.2,
        O = {}, // 脚ごとの行き先: [x, y, z, 速さ, 座標(0=場 1=根 2=体)]
        rootY = b.y || 0,
        shake = 0,
        spread = 1,
        front = (fn) => [0, 1].forEach((j) => (O[j] = fn(j ? 1 : -1, j))),
        weave = (sp = 1, y = 2.1, z = 3.2) => front((s) => [s * (0.55 + 0.35 * sin(T * 13 * sp + s)), y + 0.4 * cos(T * 13 * sp + s * 1.4), z + 0.2 * sin(T * 9), 0.4, 1]),
        tuck = (k, y) => { for (let j = 0; j < 8; j++) { let L = this.legs[j], R = JR_REST[L.i]; O[j] = [L.s * R[0] * k, y + 0.1 * sin(T * 9 + j), R[1] * k, 0.35, 1]; } },
        curl = (k, y) => { for (let j = 0; j < 8; j++) { let L = this.legs[j]; O[j] = [L.s * k * (0.7 + 0.15 * L.i), y, JR_REST[L.i][1] * 0.3 * k, 0.16, 2]; } },
        rear = (u = 1) => ((P.rx = -0.42 * u), (P.y += 0.5 * u), (P.z = -0.3 * u), front((s) => [s * 2.3, 4.7 + 0.25 * sin(T * 10 + s), 3.1, 0.24, 1]), (O[2] = [-4.6, 3.2 + 0.2 * sin(T * 9), 2.6, 0.24, 1]), (O[3] = [4.6, 3.2 + 0.2 * cos(T * 9), 2.6, 0.24, 1]));
      let ang = clamp(wrapAng(atan2(f.p.x - b.x, f.p.z - b.z) - b.dir), -0.7, 0.7);
      P.hy = ang * 0.8;
      this.hang = 0;
      if (st === "intro") {
        let q = t / 60,
          c = smooth((q - 0.05) / 1.0);
        P.hy = 0;
        if (q < 1.05) {
          rootY = 10.5 * (1 - c ** 1.3);
          this.hang = 1 - smooth((q - 0.95) / 0.1);
          tuck(0.62, 0.9);
          P.rx = 0.5 * (1 - c);
          this.root.rotation.y += 0;
        } else if (q < 1.3) P.y = -0.8 * sin(((q - 1.05) / 0.25) * PI);
        else if (q < 2.4) (rear(1), (P.jw = 0.9), (P.hx = -0.2), (shake = 1));
      } else if (st === "dead") {
        // のけぞって跳ね、つぶれるように落ちて、脚を内へたたむ
        let c = smooth((t - 14) / 20),
          e = smooth((t - 34) / 40);
        P.y = 1.1 * sin(PI * clamp((t - 4) / 26)) - 1.22 * c;
        P.rz = 0.22 * c;
        P.rx = -0.4 * (1 - c) + 0.1 * c;
        P.jw = lerp(1, 0.4, c);
        P.hx = 0.45 * c - 0.3 * (1 - c);
        P.hy = 0.25 * c;
        if (t < 14) (rear(0.9), (P.y = 0.6));
        else for (let j = 0; j < 8; j++) { let L = this.legs[j], R = JR_REST[L.i], q = lerp(1.25, 0.46, e); O[j] = [L.s * R[0] * q, t < 34 ? 0.9 : 0.05 + 0.3 * sin(PI * e), R[1] * q, 0.2, 1]; }
        kk = 0.3;
      } else if (st === "down") {
        let up = b.downT - t < 24;
        P.y = up ? -0.4 : -1.12 + 0.03 * sin(T * 8);
        P.rz = up ? 0 : 0.2;
        P.hx = up ? 0 : 0.42;
        P.jw = 0.5;
        P.hy = 0.2;
        spread = 1.22;
        up || (O[1] = [2.9 + 0.2 * sin(T * 17), 0.5 + 0.35 * abs(sin(T * 11)), 4.2, 0.4, 1]);
      } else if (st === "break") {
        if (t < 62) {
          P.y = -0.5;
          P.rz = 0.14 * sin(t * 0.34);
          P.hy = 0.4 * sin(t * 0.4);
          P.hx = 0.3;
          front((s) => [s * 1.0, 2.6 + 0.3 * sin(T * 22 + s), 2.6, 0.3, 1]);
          shake = 0.6;
        } else (rear(1.1), (P.jw = 1), (P.hx = -0.25), (P.hy = 0), (shake = 1));
      } else if (id === "tsuki") {
        P.rx = -0.12;
        P.y -= 0.12;
        for (let j of [0, 1]) {
          let s = j ? 1 : -1,
            h = null;
          d.H.forEach((q, k) => k % 2 === j && t < q.at + d.D + 12 && (h = q));
          if (h) {
            let c = (t - h.at) / d.D;
            O[j] = c < 0.8 ? [s * 1.5, 4.9, 3.4, 0.3, 1] : [h.x, 0, h.z, c < 1 ? 0.62 : 0.95, 0];
            c > 0.8 && ((P.rx = 0.16), (P.hx = 0.1));
          }
        }
        P.jw = 0.3;
      } else if (id === "nagi") {
        let u = t - d.W;
        if (u < -2) (front((s) => [s * 5.6, 1.9, 1.2, 0.2, 1]), (P.y = -0.25), (P.rx = -0.14));
        else if (u < 12) (front((s) => [-s * 1.4, 0.9 + (s > 0 ? 0.4 : 0), 5.8, 0.5, 1]), (P.rx = 0.18));
        else if (d.two && u < 72) {
          let o = u < 48 ? 0 : 1;
          for (let j = 0; j < 4; j++) O[j] = [(j % 2 ? 1 : -1) * (o ? 6.2 : 2.4), o ? 0.7 : 2.4, j < 2 ? 3.2 : -0.2, 0.3, 1];
          P.y = o ? -0.5 : -0.2;
        }
        P.jw = 0.4;
      } else if (id === "kami" || (id === "hiki" && d.bit)) {
        let u = id === "kami" ? t : t - d.bit + 12;
        if (u < 40) (rear(smooth(u / 16)), (P.jw = 1), (P.hx = 0.1));
        else if (u < 92) {
          P.y = -1.02;
          P.rx = 0.3;
          P.z = 0.75;
          P.hx = 0.25;
          P.jw = u < 48 ? 0 : 0.35 + 0.1 * sin(T * 12);
          kk = 0.42;
          front((s) => [s * 3.4, 0, 4.2, 0.5, 1]);
        }
        P.hy = 0;
      } else if (id === "tobi") {
        let u = t - d.k * d.C - d.T;
        if (d.h) {
          let c = clamp(u / d.A);
          tuck(lerp(0.72, 1.05, smooth((c - 0.6) / 0.3)), c < 0.7 ? 0.7 : 0.2);
          P.rx = lerp(-0.4, 0.32, c);
          P.y = 0.2;
        } else (P.y = -0.9), (kk = 0.3), (P.jw = 0.4);
      } else if (id === "itodama" || id === "sudare") {
        weave(1);
        P.rx = -0.2;
        P.jw = 0.55;
        P.y += 0.1 * sin(T * 13);
        P.ax = -0.16 + 0.08 * sin(T * 13);
        if (id === "itodama") {
          // 玉を吐くたびに、腹をしぼり、体ごと前へつきだす
          let q = t - 26 + 8,
            c = q % 13;
          if (q > 0 && t < d.E + 4) {
            let s = floor(q / 13) % 2 ? 1 : -1;
            if (c < 8) ((P.z = -0.5 * smooth(c / 7)), (P.rx = -0.34), (P.ax = 0.3), (P.jw = 0.25));
            else ((P.z = 0.65), (P.rx = 0.06), (P.ax = -0.3), (P.jw = 1), (P.hy = s * 0.12));
            kk = 0.5;
          }
        } else {
          // 糸を高くたぐりあげ、張るのにあわせて、ふりおろす
          let n = clamp(round((t - 62) / d.P), 0, d.n - 1),
            h = t - 70 - n * d.P,
            s = n % 2 ? 1 : -1;
          if (h > -26 && h < 0) {
            let e = smooth((h + 26) / 18);
            rear(0.75 * e);
            P.ay = 0.22 * s * e;
            P.jw = 0.2;
            kk = 0.26;
          } else if (h >= 0 && h < 15) {
            front((q) => [q * 2.9 + s * 0.9, 0.05, 4.3, 0.2, 1]);
            P.y = -0.75;
            P.rx = 0.22;
            P.z = 0.45;
            P.ay = -0.22 * s;
            P.jw = 1;
            kk = 0.55;
          }
        }
      } else if (id === "hiki") {
        if (t < d.T + d.W - 4) {
          // 背のびして、腹を下から前へまわし、糸をたぐる
          let e = smooth(t / 18);
          (P.y = 0.75 * e), (P.rx = -0.46 * e), (P.ax = -1.0 * e), (P.hx = 0.35 * e), (P.jw = 0.15);
          front((s) => [s * (0.35 + 0.3 * abs(sin(T * 9 + s))), 1.5 + 0.5 * sin(T * 9 + s * 1.5), 3.6, 0.35, 1]);
        }
        else if (d.got) (front((s) => [s * 0.4, 1.7 + 0.5 * sin(T * 16 + s * 1.6), 2.6 + 0.8 * cos(T * 16 + s * 1.6), 0.5, 1]), (P.rx = -0.2), (P.z = -0.3), (P.jw = 0.9));
        else (front((s) => [s * 0.8, 0.7 + 0.2 * sin(T * 6 + s), 3.8, 0.3, 1]), (P.y = -0.6), (P.rx = 0.2), (P.hx = 0.3), (P.hy = 0.35 * sin(T * 3)), (P.jw = 0.5));
      } else if (id === "harai") {
        P.ax = t < 28 ? 0.95 * smooth(t / 20) : t < 48 ? -0.3 : 0;
        P.rx = t < 28 ? 0.14 : -0.2;
        P.y = t < 28 ? 0.2 : -0.6;
        kk = t < 28 ? 0.2 : 0.5;
      } else if (id === "kogumo") {
        P.ax = 0.75 + 0.14 * sin(T * 26);
        P.ay = 0.22 * sin(T * 19);
        P.rx = 0.34;
        P.hx = -0.25;
        P.y = -0.85;
        P.jw = 0.5;
      } else if (id === "tenjo") {
        if (t < 14) (P.y = -0.8), (kk = 0.3);
        else if (t <= d.S || b.gone) ((this.hang = 1), curl(1.5, -1.1), (P.rx = 0.7), (P.jw = 0.3));
        else if (t < d.E + d.A) (tuck(1.02, 0.4), (P.rx = 0));
        else (P.y = -1.0 * (1 - smooth((t - d.E - d.A - 24) / 30))), (P.jw = 0.5), (kk = 0.4);
      } else if (id === "itoguruma") {
        P.y = t < d.A ? 0 : -0.35 + 0.08 * sin(T * 10);
        t > d.A && t < d.E + 10 && (weave(t > d.B ? 1.4 : 0.7, 2.7, 2.6), (P.rx = -0.14), (P.jw = 0.8));
        t > d.E + 10 && ((P.y = -0.9), (P.hx = 0.35), (P.jw = 0.45));
      } else P.jw = 0.14 + 0.06 * sin(T * 1.9);

      let q = this.q,
        k = E(kk);
      for (let n in P) q[n] += (P[n] - q[n]) * (n === "jw" ? E(0.35) : k);
      let dis = (S.uDis.value = st === "dead" ? clamp((t - 62) / 106) : 0);
      S.uFade.value = b.vis ?? 1;
      this.root.visible = dis < 1;
      this.root.position.set(b.x, rootY, b.z);
      this.root.rotation.set(0, b.dir, 0);
      let sh = shake ? sin(T * 41) * 0.03 * shake : 0;
      this.up.position.set(0, JR_H + q.y, q.z);
      this.up.rotation.set(q.rx + sh, 0, q.rz + sh);
      this.neck.rotation.set(q.hx * 0.5 - q.rx * 0.55 + sh, q.hy * 0.5, 0);
      this.head.rotation.set(q.hx * 0.5 - q.rx * 0.2, q.hy * 0.5, 0.07 * sin(T * 0.8) + sh);
      this.jaw.rotation.x = q.jw * 0.5 + (shake ? abs(sin(T * 33)) * 0.06 : 0);
      this.abdo.rotation.set(q.ax - q.rx * 0.35, q.ay, 0);
      this.root.updateMatrixWorld(!0);

      // 足さき
      let c = cos(b.dir),
        s0 = sin(b.dir),
        air = rootY > 0.3,
        busy = [0, 0];
      for (let L of this.legs) L.k < 1 && busy[L.sw]++;
      this.legs.forEach((L, j) => {
        let R = JR_REST[L.i],
          o = O[j],
          lx = L.s * R[0] * spread,
          lz = R[1] * spread;
        // 進む先へ少しさきまわりして置く
        this.vx = this.vx || 0;
        jrA.set(b.x + lx * c + lz * s0 + this.vx * 0.11, 0, b.z - lx * s0 + lz * c + (this.vz || 0) * 0.11);
        if (L.new || hypot(L.p.x - b.x, L.p.z - b.z) > 13) (L.p.copy(jrA), (L.new = 0), (L.k = 1), air && (L.p.y = rootY));
        if (o) {
          if (o[4] === 0) jrB.set(o[0], o[1], o[2]);
          else if (o[4] === 1) jrB.set(b.x + o[0] * c + o[2] * s0, rootY + o[1], b.z - o[0] * s0 + o[2] * c);
          else jrB.set(o[0], o[1], o[2]).applyMatrix4(this.up.matrixWorld);
          L.p.lerp(jrB, E(o[3]));
          L.k = 1;
          L.free = 1;
        } else {
          if (L.free || L.p.y > 0.4 + 0.8) (L.free = 0), L.a.copy(L.p), (L.k = 0), (L.h = 0.15), L.z.copy(jrA);
          let e = hypot(jrA.x - L.p.x, jrA.z - L.p.z);
          if (L.k >= 1 && (e > 1.9 || (e > 0.62 && !busy[1 - L.sw]))) (L.a.copy(L.p), (L.k = 0), (L.h = 0.45 + 0.3 * min(1, e)), busy[L.sw]++);
          if (L.k < 1) {
            L.k = min(1, L.k + fr / 7.5);
            L.z.copy(jrA);
            let u = smooth(L.k);
            L.p.lerpVectors(L.a, L.z, u);
            L.p.y = lerp(L.a.y, 0, u) + sin(PI * L.k) * L.h;
            L.k >= 1 && (L.p.y = 0);
          }
        }
      });
      this.lx !== undefined && dt > 0 && ((this.vx = lerp(this.vx, clamp((b.x - this.lx) / dt, -14, 14), 0.3)), (this.vz = lerp(this.vz || 0, clamp((b.z - this.lz) / dt, -14, 14), 0.3)));
      this.lx = b.x;
      this.lz = b.z;
      jrM.copy(this.root.matrixWorld).invert();
      let [A, B, C] = JR_L,
        flip = cos(q.rz) < 0 ? -1 : 1;
      for (let L of this.legs) {
        jrA.set(L.s * 1.22, -0.08, JR_HIP[L.i]).applyMatrix4(this.up.matrixWorld).applyMatrix4(jrM); // つけ根
        jrB.copy(L.p).applyMatrix4(jrM); // 足さき
        let ra = smooth((jrB.y - 0.4) / 2.4);
        jrOut.subVectors(jrB, jrA);
        jrOut.y = 0;
        jrOut.normalize();
        // 足首は、立つときは真上、あげたときは腕の先へのびる
        jrD.subVectors(jrB, jrA).normalize();
        jrC.set(-jrOut.x * 0.22, 1, -jrOut.z * 0.22).normalize().lerp(jrD.multiplyScalar(-1), ra * 0.75).normalize().multiplyScalar(C).add(jrB);
        let Q = jrA.distanceTo(jrC),
          m = max(1, Q / ((A + B) * 0.985));
        jrPole.set(jrOut.x * 0.42 + L.s * 0.2, 1.15 * flip, jrOut.z * 0.42);
        jrE.copy(jrC);
        ik2(jrA, jrE, A * m, B * m, jrPole, jrF);
        aimBone(L.n[0], jrA, jrF, jrOut);
        aimBone(L.n[1], jrF, jrC, jrOut);
        aimBone(L.n[2], jrC, jrB, jrOut);
        L.n[0].scale.set(1, m, 1);
        L.n[1].scale.set(1, m, 1);
      }
      for (let j of [0, 1]) this.hands[j].copy(this.legs[j].p);
      let sw = this.sway[0].step(this.head, dt, 0.05, 0.6);
      this.M.hair.gu.uSw.value.set(sw.x, sw.y, sw.z, 0.05);
      S.uTm.value = T;
      this.root.updateMatrixWorld(!0);
      this.mouth.set(0, -0.5, 1.1).applyMatrix4(this.head.matrixWorld);
      this.spin.set(0, 0.62, -4.15).applyMatrix4(this.abdo.matrixWorld);
      this.fx.update(f, b, dt, st, t);
    }
    head3(t) {
      return t.set(0, 0.1, 0.4).applyMatrix4(this.head.matrixWorld);
    }
  };
