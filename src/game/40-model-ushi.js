var sampleRow = (i, t) => {
    let e = i.length - 1,
      n = clamp(t) * e,
      s = min(e - 1, floor(n)),
      r = n - s,
      o = i[max(0, s - 1)],
      a = i[s],
      u = i[s + 1],
      l = i[min(e, s + 2)];
    return a.map(
      (c, h) =>
        0.5 * (2 * a[h] + (u[h] - o[h]) * r + (2 * o[h] - 5 * a[h] + 4 * u[h] - l[h]) * r * r + (3 * a[h] - o[h] - 3 * u[h] + l[h]) * r * r * r),
    );
  },
  Cn = (i, t) => Math.sign(i) * abs(i) ** t,
  tooth = (i, t, e, n, s) =>
    i.tube(
      [t, [(t[0] + e[0]) / 2, (t[1] + e[1]) / 2, (t[2] + e[2]) / 2], e],
      [
        [n, n],
        [n * 0.62, n * 0.62],
        [0, 0],
      ],
      { n: 4, m: 8, ...s },
    ),
  Iw = (i, t) => [abs(((i + 1.25) % 1) - 0.5) * 2, t],
  loft = (i, t, e = {}) => {
    let { nu: n = 32, nv: s = 26, e: r = 0.86, f: o } = e;
    return i.surf(
      n,
      s,
      (a, u) => {
        let l = a * TAU,
          c = cos(l),
          h = sin(l),
          [f, p, d, v, m] = sampleRow(t, u),
          g = o ? o(c, h, u, f) : 1;
        return [Cn(c, r) * d * g, p + Cn(h, r) * (h > 0 ? v : m) * g, f];
      },
      { wrap: !0, uv: Iw, ...e },
    );
  },
  mirrorUV = (i) => (t, e) => {
    let n = abs(2 * t - 1);
    return [i > 0 ? 1 - n : n, e];
  },
  ropeRing = (i, t, e, n, s) => {
    for (let r of [0, 1]) {
      let o = n * 8,
        a = [];
      for (let u = 0; u <= o; u++) {
        let l = (u / o) * TAU,
          c = l * n + r * PI;
        a.push(t(l, e * 0.6 * cos(c), e * 0.6 * sin(c)));
      }
      i.tube(a, e, { n: o, m: 8, uv: (u, l) => [0.5 + 0.5 * cos(u * TAU), abs(((l * n) % 2) - 1)], ...s });
    }
  },
  Sway = class {
    constructor() {
      ((this.l = vec()), (this.v = vec()), (this.f = !0));
    }
    step(t, e, n = 0.05, s = 0.6) {
      return (
        t.getWorldPosition(op),
        this.f && (this.l.copy(op), (this.f = !1)),
        qo.copy(op).sub(this.l).divideScalar(max(e, 0.004)),
        this.l.copy(op),
        qo.length() > 60 && qo.set(0, 0, 0),
        t.getWorldQuaternion(P5).invert(),
        qo.applyQuaternion(P5).multiplyScalar(-n),
        qo.set(clamp(qo.x, -s, s), clamp(qo.y, -s, s), clamp(qo.z, -s, s)),
        this.v.lerp(qo, 1 - Math.pow(0.86, e * 60))
      );
    }
  },
  op = vec(),
  qo = vec(),
  P5 = new Quaternion();
var USHI_REST = {
    by: 0,
    bz: 0,
    bx: 0,
    body: [0, 0, 0],
    neck: [0.12, 0, 0],
    jaw: 0.08,
    aR: [-1.95, 0.42, 1.9],
    aL: [1.95, 0.42, 1.9],
    lR: [-1.05, 0, -1.6],
    lL: [1.05, 0, -1.6],
    tail: 0,
    sq: 1,
    fist: 0,
  },
  ushiKeys = (...i) => keys(USHI_REST, i),
  Fn = (i, t, e, n = i) => ({ aR: [-i, t, e], aL: [n, t, e] }),
  rc = { body: [-0.62, 0, 0], ...Fn(1.5, 5.3, 0.9), neck: [-0.35, 0, 0], jaw: 0.6, by: 0.25, bz: -0.3 },
  Pa = { body: [0.34, 0, 0], ...Fn(0.95, 0.3, 3.4), neck: [-0.3, 0, 0], jaw: 0.35, by: -0.45, bz: 0.6 },
  USHI_POSES = {
    nagi: ushiKeys(
      [0, {}],
      [30, { body: [-0.08, -0.62, 0.12], aR: [-3.3, 3.1, -0.4], neck: [0.05, 0.5, 0], jaw: 0.3, bz: -0.3 }, "o"],
      [36, { body: [-0.1, -0.75, 0.15], aR: [-3.3, 3.4, -0.8] }],
      [43, { body: [0.12, 0.55, -0.1], aR: [2.1, 0.8, 3.5], neck: [0, -0.3, 0], jaw: 0.5, bz: 0.5 }, "q"],
      [52, { body: [0.08, 0.72, 0], aR: [2.4, 1.2, 2.6], aL: [3.1, 2.4, 0.6] }],
      [63, { body: [-0.06, 0.8, -0.14], aL: [3.3, 3.4, -0.7], aR: [-0.6, 0.45, 2.4], neck: [0.05, -0.5, 0], bz: 0 }, "o"],
      [71, { body: [0.12, -0.55, 0.1], aL: [-2.1, 0.8, 3.5], neck: [0, 0.3, 0], bz: 0.6 }, "q"],
      [82, { body: [0.08, -0.6, 0], aL: [-2.2, 0.9, 2.8] }],
      [96, REST],
    ),
    nagi3: (i) =>
      ushiKeys(
        [0, { body: [0.08, -0.6, 0], aL: [-2.2, 0.9, 2.8] }],
        [22 + i * 0.7, rc, "o"],
        [32 + i, { ...rc, by: 0.45 }],
        [36 + i, Pa, "i"],
        [52 + i, Pa],
        [78 + i, REST],
      ),
    tataki: ushiKeys(
      [0, {}],
      [14, { body: [0.18, 0, 0], by: -0.4, ...Fn(1.7, 0.4, 1.2) }],
      [38, rc, "o"],
      [47, { ...rc, by: 0.45, body: [-0.7, 0, 0] }],
      [53, Pa, "i"],
      [68, Pa],
      [98, REST],
    ),
    tataki2: ushiKeys([0, Pa], [28, rc, "o"], [38, { ...rc, by: 0.45 }], [42, Pa, "i"], [58, Pa], [88, REST]),
    tsuno: ushiKeys(
      [0, {}],
      [17, { body: [0.12, 0.42, 0.14], neck: [0.32, 0.8, 0.95], bz: -0.8, by: -0.3, ...Fn(1.9, 0.42, 1.3) }, "o"], // 首をひねり、片角を地にすれすれに
      [22, { body: [0.12, 0.5, 0.16], neck: [0.34, 0.9, 1.05], bz: -1 }],
      [29, { body: [-0.24, -0.25, -0.1], neck: [-0.75, -0.4, -0.45], bz: 1, by: 0.3, jaw: 0.4, ...Fn(1.8, 0.7, 2.6) }, "q"],
      [40, { body: [-0.1, 0, 0], neck: [-0.4, 0, 0] }],
      [62, REST],
    ),
    leap: ushiKeys(
      [0, {}],
      [28, { by: -0.85, body: [0.22, 0, 0], ...Fn(2.3, 0.42, 1.4), neck: [-0.2, 0, 0], lR: [-1.35, 0, -1], lL: [1.35, 0, -1] }, "o"],
      [34, { by: -0.95 }],
      [40, { by: 0.3, body: [-0.5, 0, 0], ...Fn(1.8, 3.4, 1.8), lR: [-1, 0.4, -2.7], lL: [1, 0.4, -2.7], jaw: 0.6 }, "q"],
      [66, { body: [0.1, 0, 0], ...Fn(2.1, 4.8, 1.2), lR: [-1.2, 1.3, -1.2], lL: [1.2, 1.3, -1.2] }],
      [90, { body: [0.3, 0, 0], ...Fn(1.4, 1.4, 3), jaw: 0.7 }],
      [94, { ...Pa, ...Fn(1.7, 0.3, 2.6), by: -0.9 }, "i"],
      [106, { by: -0.8 }],
      [130, REST],
    ),
    ushiro: ushiKeys(
      [0, {}],
      [18, { body: [0.1, 0.35, 0], neck: [0.1, 1, 0], by: -0.35, lR: [-1, 0, -0.9], lL: [1, 0, -0.9] }, "o"],
      [30, { body: [0.62, 0, 0], by: 0.35, bz: 0.4, lR: [-0.7, 2.3, -3.7], lL: [0.8, 1.9, -3.9], neck: [-0.4, 0.3, 0], ...Fn(1.8, 0.42, 2.4) }, "q"],
      [38, { lR: [-0.8, 1.6, -3.1], lL: [0.8, 1.3, -3.2] }],
      [62, REST],
    ),
    shio: ushiKeys(
      [0, {}],
      [36, { body: [-0.35, 0, 0], neck: [-0.55, 0, 0], jaw: 0.1, by: 0.1, bz: -0.5, ...Fn(2.2, 0.42, 1.3) }, "o"],
      [48, { body: [-0.4, 0, 0], neck: [-0.7, 0, 0] }],
      [53, { body: [0.14, 0, 0], neck: [0.12, 0, 0], jaw: 1, by: -0.35, bz: 0.3, ...Fn(2.3, 0.42, 2) }, "q"],
      [108, {}],
      [142, REST],
    ),
    hoe: ushiKeys(
      [0, {}],
      [12, { body: [0.15, 0, 0], by: -0.4 }],
      [30, { body: [-0.5, 0, 0], neck: [-0.6, 0, 0], jaw: 1, ...Fn(2.9, 2.6, 0.6), by: 0.2 }, "o"],
      [62, {}],
      [84, REST],
    ),
    down: ushiKeys(
      [0, { body: [-0.2, 0, 0.2] }],
      [
        18,
        {
          body: [0.3, 0.1, 0.24],
          by: -1.35,
          neck: [0.4, 0.35, 0.2],
          jaw: 0.6,
          aR: [-2.9, 0.3, 1.5],
          aL: [2.2, 0.3, 2.8],
          lR: [-1.7, 0, -1.6],
          lL: [1.7, 0, -2.3],
        },
        "i",
      ],
    ),
    broke: ushiKeys(
      [0, { body: [-0.35, 0.3, 0.1], neck: [-0.5, 0.3, 0], ...Fn(2.6, 2.4, 0.6) }],
      [22, { body: [0.3, 0, 0], by: -0.9, neck: [0.7, 0, 0], ...Fn(1.9, 0.35, 2) }],
      [58, {}],
      [72, { body: [-0.6, 0, 0], neck: [-0.7, 0, 0], jaw: 1, by: 0.35, ...Fn(3, 3.4, 0.4) }, "q"],
      [108, {}],
      [128, REST],
    ),
  },
  I5 = {
    hide: [0.5, 0.46, 0.8],
    red: [0.58, 0.36, 0.58],
    mane: [0.42, 0.54, 0.8],
    bone: [0.74, 0.6, 0.74],
    rope: [0.72, 0.54, 0.6],
    gold: [0.76, 0.48, 0.42],
    paper: [0.7, 0.7, 0.95],
  },
  k5 = { hide: "#0d0f2e", red: "#2a0512", mane: "#052028", bone: "#3a221e", rope: "#573212", gold: "#66380c", paper: "#565b92" },
  ushiStyle = (i, t, e) => ({ r: t, ln: k5[i], st: I5[i], ...e }),
  kw = [0, 0, 1],
  Qm = [
    [-1.32, -0.08, 0.01, 0.01, 0.01],
    [-1.2, -0.06, 0.55, 0.5, 0.5],
    [-0.75, 0.08, 1.02, 0.94, 0.9],
    [-0.15, 0.22, 1.12, 1, 0.98],
    [0.45, 0.4, 1.22, 1.08, 1.04],
    [1.05, 0.6, 1.5, 1.28, 1.18],
    [1.65, 0.76, 1.66, 1.42, 1.28],
    [2.2, 0.74, 1.4, 1.18, 1.1],
    [2.62, 0.6, 0.8, 0.7, 0.66],
    [2.72, 0.58, 0.01, 0.01, 0.01],
  ],
  Lw = [
    [-0.6, 0, 1.12, 1.06, 1],
    [0, 0, 1.04, 1, 0.94],
    [0.36, 0, 0.9, 0.86, 0.8],
    [0.76, -0.02, 0.7, 0.62, 0.6],
  ],
  t2 = [
    [-0.42, 0.2, 0.7, 0.6, 0.6],
    [0.05, 0.24, 0.9, 0.68, 0.62],
    [0.45, 0.16, 0.81, 0.58, 0.5],
    [0.85, -0.02, 0.6, 0.42, 0.36],
    [1.2, -0.18, 0.53, 0.34, 0.3],
    [1.5, -0.27, 0.57, 0.35, 0.26],
    [1.68, -0.29, 0.43, 0.24, 0.18],
    [1.74, -0.29, 0.01, 0.01, 0.01],
  ],
  e2 = [
    [-0.2, -0.12, 0.54, 0.1, 0.24],
    [0.3, -0.26, 0.51, 0.1, 0.23],
    [0.75, -0.3, 0.44, 0.1, 0.21],
    [1.1, -0.27, 0.36, 0.09, 0.17],
    [1.3, -0.24, 0.22, 0.06, 0.11],
    [1.36, -0.22, 0.01, 0.01, 0.01],
  ],
  findRow = (i, t) => {
    let e = 0;
    for (; e < 1 && sampleRow(i, e)[0] < t;) e += 0.01;
    return e;
  },
  Dw = [
    [0.17, -0.06],
    [0.13, 0.1],
    [0.1, 0.17],
    [0.075, 0.165],
    [0.06, 0.06],
  ],
  UshiModel = class {
    constructor(t) {
      let e = (this.S = inkUniforms({ key: [-0.42, 0.8, 0.42], rim: "#ffb98a", rimK: 0.75, line: 0.021, sun: 0.3, inner: [0.015, 0.1, 0.11] })),
        n = R5(),
        s = rng(7),
        r = (this.root = node(t)),
        o = (this.M = {});
      for (let g of ["trunk", "neck", "head", "jaw", "limb", "tail", "tuft"]) ((o[g] = inkMat(e, n.map)), o[g].gu.uWv.value.set(0.05, 0.05));
      this.bodyN = node(r, 0, 1.9, -1.1);
      let a = (this.trunk = node(this.bodyN)),
        u = new Builder(ushiStyle("hide", n.trunk));
      ((this.sway = [new Sway(), new Sway()]),
        loft(u, Qm, { nu: 36, nv: 28, f: (g, _, b) => 1 + 0.02 * sin(b * 60) * (_ < 0.4 && b > 0.25 && b < 0.6 ? 1 : 0) }));
      for (let g of [-1, 1]) {
        (u
          .at(g * 0.6, 0.2, 2.16, 0.28, g * 0.36, 0)
          .ball(0, 0, 0, 0.68, 0.62, 0.5, ushiStyle("hide", n.pec))
          .off(),
          u
            .at(g * 1.4, 0.96, 1.6, -0.12, g * 0.95, 0)
            .ball(0, 0, 0, 1, 0.94, 0.94, ushiStyle("hide", n.delt, { n: 20, m: 26 }))
            .off(),
          u
            .at(g * 0.92, -0.18, -0.35, 0, g * 1.45, 0)
            .ball(0, 0, 0, 0.95, 0.98, 0.72, ushiStyle("hide", n.delt, { n: 18, m: 24 }))
            .off());
        for (let _ = 0; _ < 8; _++) {
          let b = s() * TAU,
            S = 0.12 + s() * 0.38,
            M = 0.8 + s() * 0.7;
          u.at(
            g * (1.62 + cos(b) * S),
            1.74 - S * S * 0.8 - max(0, cos(b)) * S * 0.4,
            1.3 + sin(b) * S,
            sin(b) * 0.6,
            0,
            -g * (0.25 + cos(b) * 0.5),
            M,
          )
            .surf(
              10,
              8,
              (y, x) => {
                let [A, E] = curve2(Dw, x),
                  w = y * TAU,
                  T = A * (1 + 0.1 * cos(w * 5));
                return [sin(w) * T, E, cos(w) * T];
              },
              ushiStyle("bone", n.shell, { wrap: !0, lw: 0.7 }),
            )
            .off();
        }
      }
      for (let g of [-1, 1])
        for (let [_, b, S, M, y, x, A, E] of [[0.92, -0.18, -0.35, 1.45, 0.92, 0.42, 13, 0.55]])
          for (let w = 0; w < A; w++) {
            let T = g * M + ((w + 0.5) / A - 0.5) * 3.9,
              R = sin(T),
              C = cos(T),
              P = E * (0.8 + s() * 0.45),
              z = _ * g;
            u.clump(
              [
                [z + R * y * 0.8, b - x * 0.55, S + C * y * 0.8],
                [z + R * y * 0.96, b - x - P * 0.1, S + C * y * 0.96],
                [z + R * y * 0.94, b - x - P * 0.6, S + C * y * 0.94],
                [z + R * y * 0.82, b - x - P, S + C * y * 0.82],
              ],
              [
                [0.12, 0.05],
                [0.2, 0.09],
                [0.14, 0.07],
                [0, 0],
              ],
              ushiStyle("hide", w % 3 === 1 ? n.hairL : n.hair, { out: () => [R, 0.1, C], n: 8, m: 8, lw: -0.9, w: (L, I) => I * I * 0.2 }),
            );
          }
      for (let g = 0; g < 9; g++) {
        let _ = lerp(-0.95, 2.4, g / 8),
          b = smooth((_ + 0.95) / 3),
          [, S, M, y] = sampleRow(Qm, findRow(Qm, _)),
          x = 10 + Math.round(b * 6),
          A = 0.98 + b * 0.5;
        for (let E = 0; E < x; E++) {
          let w = (((E + (g % 2) * 0.5) / (x - 0.5)) * 2 - 1) * A,
            T = sin(w),
            R = cos(w),
            C = (1.05 + 0.7 * b) * (0.8 + s() * 0.5),
            P = (s() - 0.5) * 0.3,
            z = s();
          u.clump(
            [
              [T * M * 0.9, S + R * y * 0.9, _ + 0.12],
              [T * M * 1.12, S + R * y * 1.17, _ - C * 0.32],
              [T * M * 1.2 + P, S + R * y * 1.16 - 0.03, _ - C * 0.7],
              [T * M * 1.16 + P * 0.4, S + R * y * 1.02 - 0.1, _ - C * 1.12],
            ],
            [
              [0.12, 0.1],
              [0.25, 0.19],
              [0.18, 0.13],
              [0, 0],
            ],
            ushiStyle("mane", z < 0.3 ? n.maneD : z > 0.85 ? n.maneL : n.mane, {
              out: (L) => [L[0], L[1] - S + 0.2, -0.15],
              n: 9,
              m: 8,
              lw: -0.95,
              w: (L, I) => I * I,
            }),
          );
        }
      }
      addMesh(u, o.trunk, a);
      let l = (this.neck = node(a, 0, 0.78, 2.35)),
        c = new Builder(ushiStyle("hide", n.trunk));
      loft(c, Lw, { nu: 28, nv: 10 });
      for (let [g, _, b, S, M, y, x] of [
        [19, 0.02, 1.6, 1.15, 0.36, 0, n.maneD],
        [21, 0.18, 1.5, 0.92, 0.32, 0.5, n.mane],
        [21, 0.34, 1.32, 0.62, 0.25, 0, n.mane],
      ])
        for (let A = 0; A < g; A++) {
          let E = ((A + y) / g) * TAU,
            w = sin(E),
            T = cos(E),
            R = S * (0.88 + s() * 0.28),
            C = T < 0 ? -T * 0.55 : 0;
          c.clump(
            [
              [w * 0.84, T * 0.8, _],
              [w * lerp(0.9, b, 0.6), T * lerp(0.9, b, 0.6), _ - R * 0.12],
              [w * b, T * b - 0.05 - C * 0.6, _ - R * 0.5],
              [w * b * 1.06, T * b * 1.06 - 0.14 - C, _ - R],
            ],
            [
              [0.15, 0.1],
              [M, 0.18],
              [M * 0.8, 0.14],
              [0, 0],
            ],
            ushiStyle("mane", A % 5 === 2 ? n.maneL : A % 3 === 1 ? n.maneD : x, {
              out: (P) => [P[0], P[1], 0.35],
              n: 10,
              m: 8,
              lw: -0.95,
              w: (P, z) => z * z * 0.9,
            }),
          );
        }
      (ropeRing(c, (g, _, b) => [sin(g) * (1.13 + _), cos(g) * (1.08 + _), 0.46 + b], 0.16, 10, ushiStyle("rope", n.rope)),
        addMesh(c, o.neck, l),
        (this.shide = []));
      for (let g of [-0.85, -0.29, 0.29, 0.85]) {
        let _ = node(l, sin(g) * 1.17, -cos(g) * 1.12, 0.58),
          b = new Builder(ushiStyle("paper", n.paper, { lw: 0.8 }));
        for (let S = 0; S < 4; S++) {
          let M = S % 2 ? 0.1 : -0.07,
            y = -0.04 - S * 0.2;
          b.plate([M - 0.13, y - 0.22, M + 0.13, y - 0.26, M + 0.13, y + 0.02, M - 0.13, y + 0.06], 0.022, { rings: 1 });
        }
        (addMesh(b, o.neck, _), this.shide.push(_));
      }
      let h = (this.head = node(l, 0, 0.02, 0.62)),
        f = new Builder(ushiStyle("red", n.face));
      loft(f, t2, { nu: 40, nv: 32, e: 0.84 });
      for (let g of [-1, 1]) {
        (f
          .at(g * 0.54, 0.31, 0.6, 0.02, g * 0.74, g * 0.34)
          .ball(0, 0, 0, 0.29, 0.19, 0.16, ushiStyle("red", n.eye, { n: 14, m: 20, b: 3, lw: 1.5 }))
          .off(),
          f.tube(
            [
              [g * 0.1, 0.4, 1],
              [g * 0.4, 0.61, 0.8],
              [g * 0.76, 0.68, 0.44],
              [g * 0.96, 0.55, 0.02],
            ],
            [
              [0.07, 0.07],
              [0.17, 0.14],
              [0.18, 0.14],
              [0.04, 0.04],
            ],
            ushiStyle("red", n.brow, { n: 14, m: 12, uv: (S, M) => [0.5 + 0.5 * cos(S * TAU), 0.1 + M * 0.35] }),
          ),
          f.tube(
            [
              [g * 0.4, 0.06, 0.98],
              [g * 0.7, 0.05, 0.72],
              [g * 0.9, 0.2, 0.28],
            ],
            [
              [0.03, 0.03],
              [0.1, 0.09],
              [0.04, 0.04],
            ],
            ushiStyle("red", n.brow, { n: 10, m: 10, lw: 0.8, uv: (S, M) => [0.5 + 0.5 * cos(S * TAU), 0.55 + M * 0.3] }),
          ));
        for (let [S, M] of [
          [
            [
              [g * 0.22, 0.52, 0.95],
              [g * 0.48, 0.86, 0.66],
              [g * 0.78, 1.16, 0.2],
            ],
            0.17,
          ],
          [
            [
              [g * 0.46, 0.62, 0.78],
              [g * 0.8, 0.94, 0.44],
              [g * 1.14, 1.14, -0.06],
            ],
            0.17,
          ],
          [
            [
              [g * 0.7, 0.66, 0.52],
              [g * 1.02, 0.84, 0.2],
              [g * 1.3, 0.92, -0.2],
            ],
            0.14,
          ],
        ])
          f.clump(
            S,
            [
              [0.09, 0.07],
              [M, 0.11],
              [0, 0],
            ],
            ushiStyle("red", n.brow, { out: (y) => [y[0] * 0.5, 0.6, 0.8], n: 9, m: 10, lw: -1, w: (y, x) => x * x * 0.25 }),
          );
        (f.ball(g * 0.27, -0.2, 1.58, 0.21, 0.19, 0.18, ushiStyle("red", n.nose, { n: 12, m: 16, g: -0.4 })),
          f
            .at(g * 0.3, -0.19, 1.735, 0, g * 0.35, g * 0.5)
            .ball(0, 0, 0, 0.1, 0.07, 0.05, ushiStyle("red", n.dark, { n: 7, m: 10, lw: 0.4 }))
            .off(),
          f.clump(
            [
              [g * 0.74, 0.4, -0.02],
              [g * 1.2, 0.36, -0.1],
              [g * 1.72, 0.02, 0.06],
            ],
            [
              [0.1, 0.07],
              [0.29, 0.1],
              [0, 0],
            ],
            ushiStyle("hide", n.ear, { out: () => [g * 0.1, 0.35, 1], n: 12, m: 12, k: 0.3 }),
          ),
          f.tube(
            Array.from({ length: 17 }, (S, M) => {
              let y = (M / 16) * TAU;
              return [g * 1.42 + sin(y) * 0.13, -0.04 + cos(y) * 0.13, 0.08];
            }),
            0.035,
            ushiStyle("gold", n.gold, { n: 20, m: 8, g: -1, lw: 0.7 }),
          ));
        let _ = [
            [g * 0.5, 0.56, 0.02],
            [g * 1.3, 0.72, -0.16],
            [g * 2.06, 1.02, 0.14],
            [g * 2.26, 1.68, 0.74],
            [g * 1.98, 2.3, 1.36],
          ],
          b = spline(_, 30);
        f.tube(
          _,
          [
            [0.39, 0.39],
            [0.36, 0.36],
            [0.27, 0.27],
            [0.165, 0.165],
            [0, 0],
          ],
          ushiStyle("bone", n.horn, { n: 34, m: 18, g: -0.3 }),
        );
        for (let [S, M] of [
          [6, 1.13],
          [8, 1.13],
        ]) {
          let y = lerp(0.39, 0.3, S / 13) * M;
          f.tube(
            [b[S], [0, 1, 2].map((x) => (b[S][x] + b[S + 1][x]) / 2), b[S + 1]],
            [
              [y * 0.94, y * 0.94],
              [y, y],
              [y * 0.94, y * 0.94],
            ],
            ushiStyle("gold", n.gold, { n: 4, m: 20, g: -1, lw: 0.8 }),
          );
        }
        for (let S = 0; S < 6; S++) {
          let M = 1.5 - S * 0.17,
            y = sampleRow(t2, findRow(t2, M)),
            x = y[2] * 0.8;
          tooth(
            f,
            [g * x, y[1] - y[4] * 0.72, M],
            [g * x, y[1] - y[4] * 0.72 - 0.24 - (S % 2) * 0.06, M + 0.02],
            0.075,
            ushiStyle("bone", n.tooth, { lw: 0.6 }),
          );
        }
        for (let S of [0.09, 0.26]) tooth(f, [g * S, -0.42, 1.6], [g * S, -0.62, 1.62], 0.07, ushiStyle("bone", n.tooth, { lw: 0.6 }));
      }
      (f.tube(
        Array.from({ length: 25 }, (g, _) => {
          let b = (_ / 24) * TAU;
          return [sin(b) * 0.25, -0.5 + cos(b) * 0.25, 1.8 + 0.06 * cos(b)];
        }),
        0.058,
        ushiStyle("gold", n.gold, { n: 32, m: 10, g: -1 }),
      ),
        f
          .at(0, 0.7, 0.86, -0.8)
          .plate(
            [0, 0.44, 0.09, 0.2, 0.19, 0.16, 0.14, -0.12, 0, -0.32, -0.14, -0.12, -0.19, 0.16, -0.09, 0.2],
            0.06,
            ushiStyle("red", n.flame, { b: 3, bulge: 0.5, flip: !1 }),
          )
          .off());
      for (let g = 0; g < 9; g++) {
        let _ = (g - 4) / 4,
          b = 1 - abs(_) * 0.3;
        f.clump(
          [
            [_ * 0.42, 0.78, -0.22],
            [_ * 0.56, 1.2, -0.06],
            [_ * 0.62, 1.24 * b, 0.36],
            [_ * 0.55, 0.98 - abs(_) * 0.12, 0.62 * b],
          ],
          [
            [0.13, 0.09],
            [0.21, 0.14],
            [0.16, 0.11],
            [0, 0],
          ],
          ushiStyle("mane", g % 3 === 1 ? n.maneL : n.mane, {
            out: (S) => [S[0] * 0.6, S[1], 0.5],
            n: 10,
            m: 8,
            lw: -0.95,
            w: (S, M) => M * M * 0.4,
          }),
        );
      }
      addMesh(f, o.head, h);
      let p = (this.jaw = node(h, 0, -0.22, 0.25)),
        d = new Builder(ushiStyle("red", n.jaw));
      (loft(d, e2, { nu: 28, nv: 16 }),
        d.tube(
          [
            [0, -0.2, 0.1],
            [0, -0.17, 0.6],
            [0, -0.13, 1],
            [0, -0.17, 1.2],
          ],
          [
            [0.26, 0.06],
            [0.26, 0.07],
            [0.19, 0.06],
            [0.02, 0.02],
          ],
          ushiStyle("red", n.nose, { up: [0, 1, 0], n: 10, m: 12, lw: 0.7, g: -0.4 }),
        ));
      for (let g of [-1, 1]) {
        d.tube(
          [
            [g * 0.36, -0.26, 0.98],
            [g * 0.6, -0.2, 1.16],
            [g * 0.74, 0.1, 1.2],
            [g * 0.66, 0.46, 1.16],
          ],
          [
            [0.12, 0.12],
            [0.125, 0.125],
            [0.085, 0.085],
            [0, 0],
          ],
          ushiStyle("bone", n.claw, { n: 14, m: 12, g: -0.35, uv: (_, b) => [0.5 + 0.5 * cos(_ * TAU), b * 0.62] }),
        );
        for (let _ = 0; _ < 5; _++) {
          let b = 0.94 - _ * 0.17,
            S = sampleRow(e2, findRow(e2, b));
          tooth(d, [g * S[2] * 0.82, -0.22, b], [g * S[2] * 0.84, 0 + (_ % 2) * 0.05, b + 0.02], 0.06, ushiStyle("bone", n.tooth, { lw: 0.6 }));
        }
      }
      for (let g = 0; g < 11; g++) {
        let _ = (g - 5) / 5,
          b = 1.2 - abs(_) * 0.35;
        d.clump(
          [
            [_ * 0.34, -0.38, 0.98 - abs(_) * 0.6],
            [_ * 0.44, -0.44 - b * 0.35, 1.02 - abs(_) * 0.6],
            [_ * 0.42, -0.44 - b * 0.72, 0.9 - abs(_) * 0.6],
            [_ * 0.3, -0.44 - b, 0.62 - abs(_) * 0.5],
          ],
          [
            [0.1, 0.07],
            [0.17, 0.12],
            [0.13, 0.1],
            [0, 0],
          ],
          ushiStyle("mane", g % 4 === 1 ? n.maneL : g % 3 ? n.mane : n.maneD, {
            out: (S) => [S[0], 0, 0.6],
            n: 9,
            m: 8,
            lw: -0.95,
            w: (S, M) => M * M,
          }),
        );
      }
      addMesh(d, o.jaw, p);
      let v = (g, _, b, S, M, y, x, A, E) => {
        for (let w = 0; w < _; w++) {
          let T = (w + 0.5) / _,
            R = b + (((w * 0.618) % 1) - 0.5) * S,
            C = lerp(y, x, T),
            P = A * (0.85 + s() * 0.3),
            z = sin(R),
            L = cos(R);
          g.clump(
            [
              [z * M * 0.86, C + 0.05, L * M * 0.86],
              [z * M * 1.4, C - P * 0.18, L * M * 1.4],
              [z * M * 1.62, C - P * 0.62, L * M * 1.62],
              [z * M * 1.5, C - P, L * M * 1.5],
            ],
            [
              [0.12, 0.08],
              [0.23, 0.14],
              [0.17, 0.11],
              [0, 0],
            ],
            ushiStyle("mane", w % 4 === 1 ? n.maneL : w % 3 ? E : n.maneD, {
              out: () => [z, 0.25, L],
              n: 8,
              m: 8,
              lw: -0.95,
              w: (I, N) => N * N * 0.6,
            }),
          );
        }
      };
      ((this.arms = [-1, 1].map((g) => {
        let _ = node(r),
          b = new Builder(ushiStyle("hide", n.arm)),
          S = mirrorUV(g),
          M = (w, T, R) => Math.exp(-(((w - T) / R) ** 2));
        b.tube(
          [
            [0, 0.38, 0],
            [0, -0.1, 0],
            [0, -0.8, 0.02],
            [0, -1.6, 0],
          ],
          [
            [0.6, 0.62],
            [0.7, 0.74],
            [0.64, 0.68],
            [0.47, 0.48],
          ],
          {
            n: 16,
            m: 28,
            uv: S,
            shape: (w, T) => {
              let R = cos(w),
                C = sin(w),
                P = 1 + 0.13 * M(T, 0.52, 0.2) * max(0, C) ** 2 + 0.1 * M(T, 0.42, 0.22) * max(0, -C) ** 2 - 0.07 * M(T, 0.5, 0.28) * abs(R) ** 6;
              return [R * P, C * P];
            },
          },
        );
        for (let w = 0; w < 17; w++) {
          let T = ((w + 0.5) / 17) * TAU,
            R = sin(T),
            C = cos(T),
            P = 0.62 * (0.8 + s() * 0.5);
          b.clump(
            [
              [R * 0.55, 0.06, C * 0.58],
              [R * 0.8, -0.12, C * 0.84],
              [R * 0.82, -0.12 - P * 0.55, C * 0.87],
              [R * 0.75, -0.12 - P, C * 0.79],
            ],
            [
              [0.12, 0.05],
              [0.2, 0.08],
              [0.14, 0.06],
              [0, 0],
            ],
            ushiStyle("hide", w % 3 === 1 ? n.hairL : n.hair, { out: () => [R, 0.1, C], n: 8, m: 8, lw: -0.9, w: (z, L) => L * L * 0.2 }),
          );
        }
        addMesh(b, o.limb, _);
        let y = node(r),
          x = new Builder(ushiStyle("hide", n.fore));
        (x.tube(
          [
            [0, 0.16, 0],
            [0, -0.34, 0],
            [0, -0.9, 0],
            [0, -1.66, 0],
          ],
          [
            [0.46, 0.48],
            [0.66, 0.67],
            [0.63, 0.65],
            [0.46, 0.47],
          ],
          {
            n: 16,
            m: 28,
            uv: S,
            shape: (w, T) => {
              let R = cos(w),
                C = sin(w),
                P = 1 + 0.1 * M(T, 0.36, 0.18) * max(0, R * g) ** 2 + 0.06 * M(T, 0.45, 0.2) * max(0, C) ** 3;
              return [R * P, C * P];
            },
          },
        ),
          x.ball(0, 0, 0, 0.5, 0.42, 0.52, { r: n.arm, n: 10, m: 16 }),
          v(x, 17, PI + g * 0.35, 2.5, 0.6, 0.05, -1.05, 0.85, n.mane));
        for (let w = 0; w < 15; w++) {
          let T = ((w + 0.5) / 15) * TAU,
            R = sin(T),
            C = cos(T),
            P = 0.5 * (0.8 + ((w * 0.618) % 1) * 0.55);
          x.clump(
            [
              [R * 0.4, 0.3, C * 0.4],
              [R * 0.68, 0.12, C * 0.69],
              [R * 0.79, 0.02 - P * 0.45, C * 0.8],
              [R * 0.74, 0.02 - P, C * 0.75],
            ],
            [
              [0.14, 0.06],
              [0.2, 0.09],
              [0.15, 0.07],
              [0, 0],
            ],
            ushiStyle("hide", w % 3 === 1 ? n.hairL : n.hair, { out: () => [R, 0.15, C], n: 8, m: 8, lw: -0.9, w: (z, L) => L * L * 0.2 }),
          );
        }
        (ropeRing(x, (w, T, R) => [sin(w) * (0.57 + T), -1.36 + R, cos(w) * (0.58 + T)], 0.115, 7, ushiStyle("rope", n.rope)), addMesh(x, o.limb, y));
        let A = node(r),
          E = new Builder(ushiStyle("hide", n.leg));
        E.ball(0, 0.03, 0.08, 0.62, 0.43, 0.66, { n: 14, m: 20, r: n.pec });
        for (let w = 0; w < 4; w++) {
          let T = (w - 1.5) * 0.3;
          (E.tube(
            [
              [T * 0.8, 0.02, 0.36],
              [T * 1.08, 0.17, 0.72],
              [T * 1.2, 0.02, 1],
              [T * 1.22, -0.12, 1.12],
            ],
            [
              [0.2, 0.2],
              [0.205, 0.2],
              [0.195, 0.19],
              [0.15, 0.14],
            ],
            { up: [0, 1, 0], n: 10, m: 14, uv: (R, C) => [0.15 + 0.3 * abs(cos(R * TAU)), C] },
          ),
            E.tube(
              [
                [T * 1.19, 0, 1],
                [T * 1.3, 0.03, 1.38],
                [T * 1.34, -0.3, 1.72],
              ],
              [
                [0.155, 0.15],
                [0.13, 0.13],
                [0, 0],
              ],
              ushiStyle("bone", n.claw, { n: 12, m: 12, g: -0.35 }),
            ),
            E.clump(
              [
                [T * 0.9, 0.3, -0.22],
                [T * 1.15, 0.52, 0.08],
                [T * 1.25, 0.42, 0.42],
                [T * 1.25, 0.24, 0.66],
              ],
              [
                [0.1, 0.07],
                [0.19, 0.11],
                [0.15, 0.09],
                [0, 0],
              ],
              ushiStyle("mane", w % 2 ? n.mane : n.maneD, { out: () => [T * 0.4, 1, 0.2], n: 8, m: 8, lw: -0.95 }),
            ));
        }
        return (
          E.tube(
            [
              [-g * 0.4, 0, 0.02],
              [-g * 0.68, 0.1, 0.3],
              [-g * 0.76, -0.04, 0.52],
            ],
            [
              [0.18, 0.18],
              [0.18, 0.17],
              [0.14, 0.13],
            ],
            { up: [0, 1, 0], n: 8, m: 12, uv: (w, T) => [0.15 + 0.3 * abs(cos(w * TAU)), T] },
          ),
          E.tube(
            [
              [-g * 0.75, -0.01, 0.44],
              [-g * 0.84, 0, 0.74],
              [-g * 0.82, -0.26, 0.98],
            ],
            [
              [0.13, 0.13],
              [0.11, 0.11],
              [0, 0],
            ],
            ushiStyle("bone", n.claw, { n: 10, m: 10, g: -0.35 }),
          ),
          addMesh(E, o.limb, A),
          { s: g, u: _, l: y, h: A }
        );
      })),
        (this.legs = [-1, 1].map((g) => {
          let _ = node(r),
            b = new Builder(ushiStyle("hide", n.leg)),
            S = mirrorUV(g);
          (b.tube(
            [
              [0, 0.3, 0],
              [0, -0.4, 0.05],
              [0, -1.1, 0],
            ],
            [
              [0.6, 0.74],
              [0.6, 0.7],
              [0.36, 0.4],
            ],
            { n: 12, m: 22, uv: S },
          ),
            addMesh(b, o.limb, _));
          let M = node(r),
            y = new Builder(ushiStyle("hide", n.leg));
          (y.ball(0, 0, 0.02, 0.38, 0.34, 0.4, { n: 8, m: 14 }),
            y.tube(
              [
                [0, 0.12, 0],
                [0, -0.45, -0.05],
                [0, -1.08, 0],
              ],
              [
                [0.36, 0.38],
                [0.3, 0.33],
                [0.27, 0.29],
              ],
              { n: 10, m: 18, uv: S },
            ),
            v(y, 12, 0, 6.2, 0.29, -0.62, -0.78, 0.55, n.mane),
            addMesh(y, o.limb, M));
          let x = node(r),
            A = new Builder(ushiStyle("bone", n.hoof));
          for (let E of [-0.16, 0.16])
            A.tube(
              [
                [E * 0.9, 0.4, -0.06],
                [E * 1.05, 0.2, 0.03],
                [E * 1.12, 0, 0.1],
              ],
              [
                [0.16, 0.22],
                [0.2, 0.31],
                [0.23, 0.4],
              ],
              { n: 6, m: 14, g: -0.3 },
            );
          return (addMesh(A, o.limb, x), { s: g, u: _, l: M, h: x });
        })),
        (this.tail = new DynTube(
          26,
          12,
          (g) =>
            curve2(
              [
                [0.23, 0.23],
                [0.15, 0.15],
                [0.11, 0.11],
                [0.09, 0.09],
              ],
              g,
            ),
          { uv: (g, _) => n.leg.at(0.25 + 0.2 * abs(cos(_)), g), ln: k5.hide, st: I5.hide },
        )),
        addDyn(this.tail, o.tail, r),
        (this.tp = Array.from({ length: 15 }, () => [0, 0, 0])),
        (this.tF = []),
        (this.tuft = node(r)));
      let m = new Builder(ushiStyle("mane", n.mane));
      for (let [g, _, b, S, M] of [
        [5, 0.12, 1.5, 0.2, 0],
        [7, 0.3, 1.15, 0.2, 0.4],
        [6, 0.4, 0.75, 0.17, 0],
      ])
        for (let y = 0; y < g; y++) {
          let x = ((y + M) / g) * TAU,
            A = b * (0.88 + s() * 0.24);
          m.clump(
            [
              [cos(x) * 0.04, sin(x) * 0.04, 0.18],
              [cos(x) * _, sin(x) * _, -A * 0.3],
              [cos(x + 0.2) * _ * 1.1, sin(x + 0.2) * _ * 1.1, -A * 0.65],
              [cos(x + 0.4) * _ * 0.9, sin(x + 0.4) * _ * 0.9, -A],
            ],
            [
              [0.08, 0.06],
              [S, 0.12],
              [S * 0.8, 0.1],
              [0, 0],
            ],
            { r: y % 4 === 1 ? n.maneL : y % 3 ? n.mane : n.maneD, out: (E) => [E[0], E[1], 0.12], n: 9, m: 8, lw: -0.9, w: (E, w) => w * w * 0.6 },
          );
        }
      (addMesh(m, o.tuft, this.tuft),
        (this.P = setPose({}, USHI_REST)),
        (this.T = {}),
        (this.ph = 0),
        (this.mouth = vec()),
        (this.hands = [vec(), vec()]),
        (this.t = 0),
        (this.last = vec()));
    }
    update(t, e, n, s = e.st, r = e.t) {
      this.t += n;
      let o = this.T,
        a = this.P,
        u = e.mv,
        l = s === "move" && u ? u.id : "",
        c = r,
        h = u ? u.d || {} : {},
        f = n * 60,
        p = this.S,
        d = 0.42,
        v = null,
        m = !1;
      setPose(o, USHI_REST);
      let g = e.x - this.last.x,
        _ = e.z - this.last.z,
        b = min(1.6, Math.hypot(g, _) / max(n, 0.004) / 3.4);
      this.last.set(e.x, 0, e.z);
      let S = (w, T, R, C) => {
        this.ph += f * T;
        let P = this.ph,
          z = (I, N, D) => [N, 0.42 + max(0, sin(I)) * C * w, D + cos(I) * R * w],
          L = (I, N, D) => [N, max(0, sin(I)) * C * 0.7 * w, D + cos(I) * R * 0.8 * w];
        ((o.aR = z(P, -1.95, 1.9)),
          (o.aL = z(P + PI, 1.95, 1.9)),
          (o.lR = L(P + PI * 1.1, -1.05, -1.6)),
          (o.lL = L(P + PI * 0.1, 1.05, -1.6)),
          (o.body = [0.03 * sin(P * 2), sin(P) * 0.09 * w, cos(P) * 0.06 * w]),
          (o.by = abs(sin(P)) * 0.12 * w - 0.05));
      };
      if (s === "intro") sample(o, USHI_POSES.hoe, c);
      else if (s === "dead") (sample(o, USHI_POSES.down, c), (d = 0.2));
      else if (s === "down")
        (sample(o, USHI_POSES.down, c),
          (o.neck = [o.neck[0] + sin(this.t * 3) * 0.1, o.neck[1] + sin(this.t * 2.1) * 0.25, o.neck[2]]),
          e.downT - c < 26 && setPose(o, USHI_REST));
      else if (s === "break") sample(o, USHI_POSES.broke, c);
      else if (l === "nagi") (h.three && c > 76 ? sample(o, this.n3(h.late), c - 76) : sample(o, USHI_POSES.nagi, c), (d = 0.62));
      else if (l === "tataki") (h.n > 1 && c > 54 ? sample(o, USHI_POSES.tataki2, c - 50) : sample(o, USHI_POSES.tataki, c), (d = 0.6));
      else if (l === "tsuno") (sample(o, USHI_POSES.tsuno, c), (d = 0.62));
      else if (l === "ushiro") (sample(o, USHI_POSES.ushiro, c), (d = 0.6));
      else if (l === "shio") {
        (sample(o, USHI_POSES.shio, h.twice && c > 108 ? min(108, 60) : c), h.twice && c > 176 && setPose(o, USHI_REST));
        let w =
          c > 50 && c < 110
            ? h.s * (-1.05 + (2.15 * (c - 50)) / 60)
            : c <= 50
              ? -h.s * 1.05 * smooth(c / 40)
              : h.twice && c < 180
                ? h.s * (1.05 - 2.8 * clamp((c - 136) / 60))
                : 0;
        ((o.neck = [o.neck[0], w * 0.72, 0]), (o.body = [o.body[0], w * 0.3, 0]), (d = 0.6));
      } else if (l === "shiobashira") sample(o, USHI_POSES.hoe, c);
      else if (l === "jishin") {
        let w = h.T,
          T = 0;
        for (; T < w.length && c > w[T] + 8;) T++;
        let R = T % 2,
          C = T < w.length ? w[T] : 1e9,
          P = T < w.length ? clamp(1 - (C - c) / 26) : 0,
          z = R ? "aL" : "aR",
          L = R ? 1 : -1;
        if (T < w.length) {
          let I = c < C ? smooth(P) : 0;
          ((o[z] = [L * 1.5, 0.35 + I * 4.6, 2 + (1 - I) * 0.6]),
            (o.body = [-0.34 * I + (c >= C ? 0.2 : 0), L * -0.25 * I, L * 0.16 * I]),
            (o.neck = [-0.2, 0, 0]),
            (o.jaw = 0.4));
        }
        d = c >= C ? 0.85 : 0.5;
      } else if (l === "tobi") {
        let w = h.n,
          T = c - (h.up ? h.t0 : 0);
        (h.up
          ? sample(o, USHI_POSES.leap, 34 + (T / 58) * 58)
          : c < 34
            ? sample(o, USHI_POSES.leap, c)
            : sample(o, USHI_POSES.leap, min(130, 92 + (c - (h.t0 + 58)) * (h.k >= w, 1))),
          (d = 0.6));
      } else if (l === "tosshin") {
        if (h.stun)
          (sample(o, USHI_POSES.down, min(18, h.s * 1.4)),
            (o.neck = [0.3 + sin(this.t * 7) * 0.12, sin(this.t * 5) * 0.45, sin(this.t * 6) * 0.2]),
            h.s > 80 && setPose(o, USHI_REST));
        else if (h.run)
          (S(1.5, 0.62, 1.5, 1.2),
            (o.body = [0.2 + 0.12 * sin(this.ph * 1), 0, 0]),
            (o.neck = [0.62, 0, 0]),
            (o.jaw = 0.35),
            (o.by = -0.35 + 0.28 * abs(sin(this.ph))),
            (d = 0.7));
        else {
          let w = max(0, sin(c * 0.3));
          ((o.body = [0.24, 0, 0]),
            (o.neck = [0.7 + 0.05 * sin(c * 0.6), 0, 0]),
            (o.by = -0.45),
            (o.bz = -0.5),
            (o.aR = [-1.9, 0.42 + w * 0.75, 1.5 + cos(c * 0.3) * 1]),
            (o.aL = [2.1, 0.42, 2.1]),
            (o.jaw = 0.25));
        }
      } else {
        if (b > 0.08) S(min(1, b), 0.09 + b * 0.06, 0.85, 0.7);
        else {
          let w = sin(this.t * 2);
          ((o.by = w * 0.05), (o.body = [0.02 * w, 0, 0]));
        }
        ((o.neck = [0.1 + sin(this.t * 2 + 1) * 0.04, 0, sin(this.t * 0.9) * 0.05]), (d = 0.16));
      }
      (mixPose(a, o, 1 - Math.pow(1 - d, f)), this.root.position.set(e.x, e.y || 0, e.z), (this.root.rotation.y = e.dir));
      let M = this.bodyN;
      (M.position.set(a.bx, 1.9 + a.by, -1.1 + a.bz), M.rotation.set(a.body[0], a.body[1], a.body[2]));
      let y = 1 + 0.012 * sin(this.t * 2.2);
      (this.trunk.scale.set(y, y, 1),
        this.neck.rotation.set(a.neck[0] - a.body[0] * 0.5, a.neck[1], a.neck[2]),
        this.head.rotation.set(a.neck[0] * 0.4, a.neck[1] * 0.3, 0),
        (this.jaw.rotation.x = a.jaw * 0.75),
        M.updateMatrix(),
        this.root.updateMatrixWorld(),
        this.arms.forEach((w, T) => {
          (qs.set(w.s * 1.5, 0.75, 1.65).applyMatrix4(M.matrix),
            ar.set(...(T ? a.aL : a.aR)),
            ap.set(w.s * 1, 0.25, -0.75),
            ik2(qs, ar, 1.5, 1.62, ap, oc),
            ac.set(0, 0, 1),
            aimBone(w.u, qs, oc, ac),
            aimBone(w.l, oc, ar, ac),
            w.h.position.copy(ar));
          let R = clamp((ar.y - 0.5) / 2);
          w.h.rotation.set(-0.1 - R * 0.9 + (ar.z > 2.6 ? 0.35 : 0), a.body[1] * 0.7, 0);
        }),
        this.legs.forEach((w, T) => {
          qs.set(w.s * 0.85, -0.25, -0.35).applyMatrix4(M.matrix);
          let R = T ? a.lL : a.lR;
          (ar.set(R[0], R[1] + 0.32, R[2]),
            ap.set(w.s * 0.35, 0.1, 1),
            ik2(qs, ar, 1.02, 1.05, ap, oc),
            ac.set(0, 0, 1),
            aimBone(w.u, qs, oc, ac),
            aimBone(w.l, oc, ar, ac),
            w.h.position.set(ar.x, ar.y - 0.32, ar.z),
            (w.h.rotation.x = clamp(R[1] * 0.6, 0, 1.4)));
        }),
        this.shide.forEach((w, T) => {
          w.rotation.set(-a.neck[0] - a.body[0] * 0.5 + sin(this.t * 2.6 + T) * 0.08, 0, sin(this.t * 2 + T * 2) * 0.1);
        }),
        qs.set(0, -0.05, -1.2).applyMatrix4(M.matrix));
      for (let w = 0; w < 15; w++) {
        let T = w / 14,
          R = this.tp[w],
          C = sin(this.t * 2.6 - T * 3.4) * T;
        ((R[0] = qs.x + C * 0.8), (R[1] = qs.y + 0.25 * sin(T * 3) - T * T * 1.2 + (b > 0.6 ? T * 0.9 : 0)), (R[2] = qs.z - T * 1.75));
      }
      let x = spline(this.tp, 26),
        A = x[26],
        E = x[23];
      (frames(x, kw, this.tF),
        this.tail.set(x, this.tF),
        this.tuft.position.set(...A),
        qs
          .set(A[0] - E[0], A[1] - E[1], A[2] - E[2])
          .negate()
          .add(this.tuft.position),
        this.root.localToWorld(qs),
        this.tuft.lookAt(qs),
        (p.uTm.value = this.t));
      for (let [w, T, R] of [
        [0, "trunk", M],
        [1, "head", this.head],
      ]) {
        let C = this.sway[w].step(R, n);
        for (let P of w ? ["head", "jaw", "neck"] : ["trunk", "limb"]) this.M[P].gu.uSw.value.set(C.x, C.y, C.z, 0.04 + a.jaw * 0.1);
      }
      (this.mouth.set(0, -0.35, 1.6).applyMatrix4(this.head.matrixWorld),
        this.arms.forEach((w, T) => this.hands[T].set(0, 0, 0.7).applyMatrix4(w.h.matrixWorld)),
        (p.uDis.value = s === "dead" ? clamp((c - 56) / 104) : 0));
    }
    n3(t) {
      return (this._n || (this._n = {}))[t] || (this._n[t] = USHI_POSES.nagi3(t));
    }
    head3(t) {
      return t.set(0, 0.4, 0.6).applyMatrix4(this.head.matrixWorld);
    }
  },
  qs = vec(),
  ar = vec(),
  oc = vec(),
  ap = vec(),
  ac = vec();
