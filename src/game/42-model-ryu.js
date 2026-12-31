var mp = { blue: [0.4, 0.5, 0.82], cream: [0.82, 0.64, 0.62], mane: [0.55, 0.64, 0.95], horn: [0.74, 0.5, 0.38], red: [0.6, 0.4, 0.55] },
  d2 = { blue: "#0a1a3c", cream: "#5e3d1c", mane: "#2f4a8c", horn: "#4a260c", red: "#3a0a1c" },
  bi = (i, t, e) => ({ r: t, ln: d2[i], st: mp[i], ...e }),
  O5 = [0, 0, 1],
  P0 = 27,
  Ps = 104,
  uh = 0.25,
  h2 = (i) => {
    let t =
      i < 0.03 ? 0.62 : i < 0.3 ? lerp(0.62, 0.88, smooth((i - 0.03) / 0.27)) : i < 0.55 ? 0.88 : lerp(0.88, 0.1, Math.pow((i - 0.55) / 0.45, 1.15));
    return [t * 0.94, t];
  },
  B5 = [
    [-1, 0.12, 0.42, 0.42, 0.4],
    [-0.62, 0.16, 0.66, 0.6, 0.5],
    [-0.15, 0.18, 0.8, 0.66, 0.46],
    [0.28, 0.17, 0.71, 0.58, 0.34],
    [0.62, 0.12, 0.53, 0.42, 0.25],
    [0.95, 0.07, 0.46, 0.3, 0.21],
    [1.28, 0.045, 0.45, 0.26, 0.2],
    [1.54, 0.04, 0.42, 0.27, 0.18],
    [1.7, 0.02, 0.3, 0.2, 0.13],
    [1.76, 0, 0.01, 0.01, 0.01],
  ],
  G5 = [
    [-0.3, -0.08, 0.46, 0.1, 0.2],
    [0.2, -0.13, 0.47, 0.09, 0.2],
    [0.7, -0.15, 0.4, 0.08, 0.17],
    [1.15, -0.14, 0.34, 0.08, 0.14],
    [1.4, -0.11, 0.24, 0.08, 0.11],
    [1.5, -0.08, 0.01, 0.01, 0.01],
  ],
  RyuModel = class {
    constructor(t) {
      let e = (this.S = inkUniforms({ key: [-0.42, 0.8, 0.42], rim: "#a8e4ff", rimK: 0.85, line: 0.02, sun: 0.3, inner: [0.05, 0.13, 0.42] })),
        n = C5(),
        s = rng(11),
        r = (this.root = node(t)),
        o = (this.M = { body: inkMat(e, n.body) });
      for (let b of ["head", "jaw", "fin", "leg", "tuft", "wh"]) o[b] = inkMat(e, n.map);
      for (let b of ["fin", "leg", "wh"]) o[b].gu.uWv.value.set(0, 0);
      ((this.tube = new DynTube(Ps, 26, h2, {
        uv: (b, S) => [S / TAU + 0.25, (-b * Ps * uh) / 2],
        ln: d2.blue,
        st: (b, S) => (sin(S) < -0.7 ? mp.cream : mp.blue),
        g: -0.12,
        b: (b, S) => 0.1 * max(0, sin(S)),
      })),
        addDyn(this.tube, o.body, r),
        (this.p = Array.from({ length: Ps + 1 }, (b, S) => [0, 2, -S * uh])),
        (this.q = this.p.map((b) => b.slice())));
      let a = { out: () => [1, 0, 0], lens: 1, k: 0, b: 0 },
        u = (b, S) => [0.5 + 0.5 * cos(b * TAU), 1 - S],
        l = new Builder(bi("blue", n.fin, { lw: 0.9 }));
      l.clump(
        [
          [0, -0.16, 0.02],
          [0, 0.3, -0.02],
          [0, 0.72, -0.3],
          [0, 1.02, -0.78],
        ],
        [
          [0.3, 0.1],
          [0.36, 0.13],
          [0.25, 0.08],
          [0, 0],
        ],
        { ...a, uv: u, n: 10, m: 12, g: -0.2 },
      );
      for (let b of [-1, 1])
        for (let [S, M, y, x] of [
          [0.12, 0.6, 0.13, n.mane],
          [-0.16, 0.46, 0.12, n.maneD],
        ])
          l.clump(
            [
              [b * 0.05, -0.1, S],
              [b * 0.2, M * 0.42, S - 0.12],
              [b * 0.2, M * 0.8, S - 0.5],
            ],
            [
              [0.07, 0.05],
              [y, 0.07],
              [0, 0],
            ],
            bi("mane", x, { out: () => [b, 0.35, 0], n: 7, m: 8, lw: -0.9 }),
          );
      let c = l.build();
      ((this.nf = 44),
        (this.fins = new Tl(c, o.fin.t, this.nf)),
        (this.finl = new Tl(c, o.fin.l, this.nf)),
        (this.fins.customDepthMaterial = o.fin.d),
        (this.fins.frustumCulled = this.finl.frustumCulled = !1),
        (this.fins.castShadow = this.fins.receiveShadow = !0),
        r.add(this.fins, this.finl),
        (this.tuft = node(r)));
      let h = new Builder(bi("mane", n.mane));
      for (let [b, S, M, y, x] of [
        [5, 0.16, 2.3, 0.3, 0],
        [7, 0.36, 1.75, 0.3, 0.4],
        [8, 0.5, 1.4, 0.22, 0],
      ])
        for (let A = 0; A < b; A++) {
          let E = ((A + x) / b) * TAU,
            w = M * (0.88 + s() * 0.24),
            T = E + 0.5;
          h.clump(
            [
              [cos(E) * 0.05, sin(E) * 0.05, 0.25],
              [cos(E) * S, sin(E) * S, -w * 0.28],
              [cos(E + 0.2) * S * 1.15, sin(E + 0.2) * S * 1.15, -w * 0.65],
              [cos(T) * S * (S > 0.45 ? 1.5 : 0.9), sin(T) * S * (S > 0.45 ? 1.5 : 0.9), -w],
            ],
            [
              [0.12, 0.08],
              [y, 0.17],
              [y * 0.8, 0.14],
              [0, 0],
            ],
            { out: (R) => [R[0], R[1], 0.12], n: 9, m: 8, lw: -0.9, w: (R, C) => C * C * 0.7, r: A % 3 ? n.mane : n.maneD },
          );
        }
      addMesh(h, o.tuft, this.tuft);
      let f = (this.head = node(r)),
        p = new Builder(bi("blue", n.skull)),
        d = (b) => [b[0], b[1] - 0.1, b[2] * 0.25];
      (f.scale.setScalar(1.12),
        p.surf(
          34,
          30,
          (b, S) => {
            let M = b * TAU,
              y = cos(M),
              x = sin(M),
              [A, E, w, T, R] = sampleRow(B5, S),
              C = Cn(y, 0.84) * w,
              P = Math.exp(-((S - 0.42) ** 2 / 0.006 + (abs(C) - 0.42) ** 2 / 0.03)) * 0.07;
            return [C, E + (x > 0 ? Cn(x, 0.86) * T + (x > 0.2 ? P : 0) : Cn(x, 0.8) * R), A];
          },
          { wrap: !0, uv: (b, S) => [b, S], g: -0.12 },
        ));
      for (let b of [-1, 1]) {
        (p.ball(b * 0.21, 0.15, 1.55, 0.155, 0.135, 0.18, bi("blue", n.pale, { n: 10, m: 14, g: -0.3, lw: 0.8 })),
          p.ball(b * 0.265, 0.17, 1.69, 0.06, 0.055, 0.05, bi("blue", n.dark, { n: 6, m: 8, lw: 0.3 })),
          p
            .at(b * 0.53, 0.33, 0.56, -0.06, b * 0.78, b * 0.34)
            .ball(0, 0, 0, 0.25, 0.185, 0.13, bi("blue", n.eye, { n: 14, m: 18, b: 3, lw: 1.3 }))
            .off(),
          p.tube(
            [
              [b * 0.15, 0.34, 1.02],
              [b * 0.4, 0.53, 0.76],
              [b * 0.7, 0.61, 0.36],
              [b * 0.86, 0.5, -0.05],
            ],
            [
              [0.05, 0.05],
              [0.13, 0.1],
              [0.14, 0.11],
              [0.03, 0.03],
            ],
            bi("blue", n.blue, { n: 12, m: 10 }),
          ),
          p.tube(
            [
              [b * 0.36, 0.13, 0.82],
              [b * 0.62, 0.13, 0.55],
              [b * 0.78, 0.24, 0.2],
            ],
            [
              [0.03, 0.03],
              [0.07, 0.06],
              [0.03, 0.03],
            ],
            bi("blue", n.blue, { n: 8, m: 8, lw: 0.8 }),
          ));
        for (let [S, M] of [
          [
            [
              [b * 0.2, 0.48, 0.96],
              [b * 0.52, 0.72, 0.6],
              [b * 0.96, 0.84, 0.05],
              [b * 1.42, 1.18, -0.5],
            ],
            0.21,
          ],
          [
            [
              [b * 0.42, 0.56, 0.7],
              [b * 0.8, 0.68, 0.25],
              [b * 1.2, 0.68, -0.2],
              [b * 1.5, 0.8, -0.55],
            ],
            0.15,
          ],
        ])
          p.clump(
            S,
            [
              [0.08, 0.07],
              [M, 0.14],
              [M * 0.8, 0.12],
              [0, 0],
            ],
            bi("mane", n.brow, { out: (y) => [y[0] * 0.4, 1, 0.5], n: 12, m: 10, lw: -1, w: (y, x) => x ** 3 * 0.35 }),
          );
        for (let [S, M, y, x] of [
          [1.3, 0.42, -0.95, 0.17],
          [1.5, 0.02, -1.02, 0.2],
          [1.3, -0.4, -0.85, 0.17],
          [0.95, -0.62, -0.55, 0.14],
        ])
          p.clump(
            [
              [b * 0.6, 0.02 + M * 0.2, 0],
              [b * lerp(0.7, S, 0.45), M * 0.7, y * 0.45],
              [b * S, M, y],
            ],
            [
              [0.1, 0.06],
              [x, 0.09],
              [0, 0],
            ],
            bi("blue", n.fin, {
              out: (A) => [A[0], 0.2, 0.7],
              uv: (A, E) => [0.5 + 0.5 * cos(A * TAU), 1 - E],
              lw: -1,
              n: 9,
              w: (A, E) => E * E * 0.25,
            }),
          );
        (p.tube(
          [
            [b * 0.32, 0.5, 0],
            [b * 0.56, 1.1, -0.48],
            [b * 0.76, 1.62, -1.12],
            [b * 0.64, 2.3, -1.72],
          ],
          [
            [0.18, 0.18],
            [0.145, 0.145],
            [0.1, 0.1],
            [0, 0],
          ],
          bi("horn", n.horn, { n: 22, m: 12, g: -0.35 }),
        ),
          p.tube(
            [
              [b * 0.58, 1.18, -0.58],
              [b * 0.96, 1.58, -0.56],
              [b * 1.08, 2.06, -0.82],
            ],
            [
              [0.11, 0.11],
              [0.085, 0.085],
              [0, 0],
            ],
            bi("horn", n.horn, { n: 10, m: 10, g: -0.35, uv: (S, M) => [0.5 + 0.5 * cos(S * TAU), 0.42 + M * 0.58] }),
          ),
          p.tube(
            [
              [b * 0.74, 1.56, -1.06],
              [b * 1.14, 1.8, -1.44],
              [b * 1.34, 2.2, -1.86],
            ],
            [
              [0.09, 0.09],
              [0.07, 0.07],
              [0, 0],
            ],
            bi("horn", n.horn, { n: 10, m: 10, g: -0.35, uv: (S, M) => [0.5 + 0.5 * cos(S * TAU), 0.5 + M * 0.5] }),
          ),
          tooth(p, [b * 0.34, -0.06, 1.42], [b * 0.36, -0.44, 1.5], 0.075, bi("cream", n.tooth, { lw: 0.7 })));
        for (let S = 0; S < 6; S++) {
          let M = 1.18 - S * 0.18,
            y = sampleRow(B5, 0.67 - S * 0.052)[2] * 0.86;
          tooth(p, [b * y, -0.05, M], [b * y * 1.01, -0.24 - (S % 2) * 0.05, M + 0.02], 0.055, bi("cream", n.tooth, { lw: 0.6 }));
        }
        for (let S of [0.07, 0.2]) tooth(p, [b * S, -0.05, 1.6], [b * S, -0.2, 1.63], 0.045, bi("cream", n.tooth, { lw: 0.6 }));
      }
      tooth(p, [0, 0.24, 1.36], [0, 0.58, 1.18], 0.085, bi("horn", n.claw, { n: 6, lw: 0.8 }));
      let v = (b, S, M, y, x, A, E, w, T) => {
        for (let R = 0; R < b; R++) {
          let C = (((R + M) / (b - 1)) * 2 - 1) * S,
            P = 0.88 + s() * 0.26,
            z = sin(C),
            L = cos(C),
            I = E * P;
          p.clump(
            [
              [z * y, 0.14 + L * y * 0.95, A],
              [z * lerp(y, x, 0.6), 0.16 + L * lerp(y, x, 0.62), A + (I - A) * 0.3],
              [z * x, 0.2 + L * x * 0.96, A + (I - A) * 0.66],
              [z * x * 1.12 + (s() - 0.5) * 0.2, 0.26 + L * x * 1.16, I],
            ],
            [
              [w * 0.55, 0.1],
              [w, 0.17],
              [w * 0.8, 0.14],
              [0, 0],
            ],
            bi("mane", R % 4 === 1 ? n.maneD : T, { out: (N) => [N[0], N[1] - 0.14, 0.3], n: 11, m: 8, lw: -0.95, w: (N, D) => D * D }),
          );
        }
      };
      (v(15, 2.5, 0, 0.42, 0.92, -0.72, -2.7, 0.3, n.maneD),
        v(16, 2.45, 0, 0.55, 1.12, -0.5, -2.1, 0.3, n.mane),
        v(17, 2.35, 0, 0.66, 1.2, -0.22, -1.35, 0.24, n.mane),
        (this.hm = addMesh(p, o.head, f)));
      let m = (this.jaw = node(f, 0, -0.12, 0)),
        g = new Builder(bi("cream", n.jaw));
      (g.surf(
        26,
        18,
        (b, S) => {
          let M = b * TAU,
            y = cos(M),
            x = sin(M),
            [A, E, w, T, R] = sampleRow(G5, S);
          return [Cn(y, 0.84) * w, E + (x > 0 ? x * T * (1 - 1.5 * (1 - abs(y)) * (S < 0.9 ? 1 : 0)) : Cn(x, 0.85) * R), A];
        },
        { wrap: !0, uv: (b, S) => [b, S] },
      ),
        g.tube(
          [
            [0, -0.06, 0.1],
            [0, 0.01, 0.65],
            [0, 0.07, 1.08],
            [0, 0.03, 1.36],
          ],
          [
            [0.2, 0.06],
            [0.2, 0.06],
            [0.14, 0.05],
            [0.01, 0.01],
          ],
          bi("red", n.tongue, { up: [0, 1, 0], n: 12, m: 12, lw: 0.7, g: -0.4 }),
        ));
      for (let b of [-1, 1]) {
        tooth(g, [b * 0.25, -0.1, 1.26], [b * 0.27, 0.22, 1.32], 0.065, bi("cream", n.tooth, { lw: 0.7 }));
        for (let S = 0; S < 6; S++) {
          let M = 1.06 - S * 0.18,
            y = sampleRow(G5, 0.72 - S * 0.085)[2] * 0.88;
          tooth(g, [b * y, -0.1, M], [b * y, 0.07 + (S % 2) * 0.05, M + 0.02], 0.05, bi("cream", n.tooth, { lw: 0.6 }));
        }
      }
      let _ = (b) => [b[0], b[1] + 0.1, b[2] * 0.4];
      for (let b = 0; b < 13; b++) {
        let S = (b - 6) / 6,
          M = 1.35 - abs(S) * 0.45;
        g.clump(
          [
            [S * 0.36, -0.24, 0.96 - abs(S) * 0.95],
            [S * 0.5, -0.24 - M * 0.42, 0.86 - abs(S) * 1.05],
            [S * 0.5, -0.24 - M * 0.8, 0.6 - abs(S) * 1.15],
            [S * 0.4, -0.24 - M * 1.05, 0.2 - abs(S) * 1.2],
          ],
          [
            [0.09, 0.07],
            [0.17, 0.12],
            [0.13, 0.1],
            [0, 0],
          ],
          bi("mane", b % 3 === 1 ? n.maneD : n.mane, { out: _, n: 10, m: 8, lw: -0.95, w: (y, x) => x * x }),
        );
      }
      (addMesh(g, o.jaw, m),
        (this.wh = [-1, 1].map((b) => {
          let S = new DynTube(64, 9, (M) => curve2([0.105, 0.075, 0.062, 0.05, 0.034, 0.006], M), {
            uv: (M) => n.gold.at(0.5, 0.15 + M * 0.85),
            ln: d2.horn,
            st: mp.horn,
            g: -0.7,
            lw: 0.75,
          });
          return (addDyn(S, o.wh, r), { s: b, tb: S, w: null, F: [], p: Array.from({ length: P0 + 1 }, () => [0, 0, 0]) });
        })),
        (this.legs = [
          [-1, 20, 1],
          [1, 20, 1],
          [-1, 56, 0],
          [1, 56, 0],
        ].map(([b, S, M]) => {
          let y = node(r),
            x = new Builder(bi("blue", n.leg)),
            A = (C) => [C[0], 0.15, C[2]];
          x.tube(
            [
              [0, 0.22, 0],
              [0, -0.4, 0],
              [0, -1.12, 0],
            ],
            [
              [0.38, 0.42],
              [0.37, 0.41],
              [0.22, 0.24],
            ],
            { n: 10, m: 18, g: -0.12 },
          );
          for (let C = 0; C < 7; C++) {
            let P = (C / 7) * TAU;
            x.clump(
              [
                [cos(P) * 0.26, 0.16, sin(P) * 0.26],
                [cos(P) * 0.48, -0.08, sin(P) * 0.48],
                [cos(P) * 0.56, -0.5 - (C % 2) * 0.16, sin(P) * 0.6],
              ],
              [
                [0.1, 0.07],
                [0.19, 0.11],
                [0, 0],
              ],
              bi("mane", C % 3 ? n.mane : n.maneD, { out: A, n: 7, lw: -0.9 }),
            );
          }
          addMesh(x, o.leg, y);
          let E = node(r),
            w = new Builder(bi("blue", n.leg));
          (w.tube(
            [
              [0, 0.08, 0],
              [0, -0.45, 0],
              [0, -1.14, 0],
            ],
            [
              [0.23, 0.25],
              [0.25, 0.27],
              [0.15, 0.16],
            ],
            { n: 10, m: 16, g: -0.12 },
          ),
            w.ball(0, 0, 0, 0.27, 0.2, 0.28, { n: 10, m: 14 }));
          for (let C = 0; C < 6; C++) {
            let P = -PI / 2 + (C % 2 ? 0.42 : -0.42) * (C < 4 ? 1 : 0.3),
              z = 0.06 - C * 0.12;
            w.clump(
              [
                [cos(P) * 0.16, z, sin(P) * 0.16],
                [cos(P) * 0.38, z + 0.04, sin(P) * 0.46],
                [cos(P) * 0.5, z + 0.3, sin(P) * 0.92],
              ],
              [
                [0.08, 0.06],
                [0.14, 0.09],
                [0, 0],
              ],
              bi("mane", n.mane, { out: () => [cos(P), -0.6, 0], n: 7, lw: -0.9 }),
            );
          }
          addMesh(w, o.leg, E);
          let T = node(r),
            R = new Builder(bi("blue", n.pale));
          R.ball(0, 0.02, 0, 0.27, 0.2, 0.29, bi("blue", n.leg, { n: 12, m: 16 }));
          for (let C = 0; C < 4; C++) {
            let P = C < 3 ? (C - 1) * 0.58 : PI,
              z = sin(P),
              L = cos(P);
            (R.tube(
              [
                [z * 0.12, 0.02, L * 0.12],
                [z * 0.36, 0.1, L * 0.36],
                [z * 0.56, 0.02, L * 0.56],
                [z * 0.66, -0.08, L * 0.66],
              ],
              [
                [0.12, 0.12],
                [0.115, 0.115],
                [0.115, 0.115],
                [0.085, 0.085],
              ],
              { n: 9, m: 10, up: [0, 1, 0], g: -0.2 },
            ),
              R.tube(
                [
                  [z * 0.58, -0.03, L * 0.58],
                  [z * 0.78, 0.06, L * 0.78],
                  [z * 0.98, 0, L * 0.98],
                  [z * 1.1, -0.15, L * 1.1],
                ],
                [
                  [0.1, 0.1],
                  [0.095, 0.1],
                  [0.06, 0.07],
                  [0, 0],
                ],
                bi("horn", n.claw, { n: 14, m: 12, up: [0, 1, 0], g: -0.4 }),
              ));
          }
          return (addMesh(R, o.leg, T), { s: b, at: S, fore: M, u: y, l: E, h: T, t: vec(), c: vec() });
        })),
        (this.t = 0),
        (this.mouth = vec()),
        (this.jawK = 0),
        (this.hp = vec(0, 3, 0)),
        (this.hd = vec(0, 0, 1)),
        (this.fly = 0),
        (this.first = !0),
        (this.hands = [this.legs[0].c, this.legs[1].c]),
        (this.claw = [0, 0]),
        (this.fork = 0),
        (this.F = []),
        (this.lh = vec()),
        (this.sw = vec()));
    }
    coil(t, e) {
      let n = sin(t.dir),
        s = cos(t.dir),
        r = this.hp.x,
        o = this.hp.y,
        a = this.hp.z,
        u = this.base,
        l = this.t * 0.35,
        c = [[r, o, a]],
        h = t.x,
        f = t.z,
        p = (b, S, M) => [h + n * b + s * S, M, f + s * b - n * S],
        d = this.hd.x,
        v = this.hd.y,
        m = this.hd.z;
      c.push([r - d * 1.1, o - v * 1.1 + 0.12, a - m * 1.1]);
      let g = max(u + 2.6, min(u + 4, o + 1.1));
      (c.push(p(0.9, 0, g)), c.push(p(-0.75, 0.15, u + 2.5)), c.push(p(-1.1, 1.1, u + 1.6)));
      let _ = 6;
      for (let b = 0; b < _; b++) {
        let S = t.dir + PI * 0.72 - b * 0.98 + sin(l) * 0.12,
          M = 1.75 + b * 0.12;
        c.push([h + sin(S) * M, u + 0.95 - b * 0.12 + 0.18 * sin(this.t * 1.6 + b), f + cos(S) * M]);
      }
      if (e) {
        let { a: b, y: S, r: M } = e,
          y = c[c.length - 1],
          x = [h + sin(b) * 2.4, max(0.75, S * 0.6), f + cos(b) * 2.4];
        c.push([(y[0] + x[0]) / 2 + sin(b) * 0.4, (y[1] + x[1]) / 2, (y[2] + x[2]) / 2 + cos(b) * 0.4], x);
        for (let A = 1; A <= 4; A++) {
          let E = A / 4,
            w = b - e.lag * E * E;
          c.push([h + sin(w) * lerp(2.4, M, E), lerp(x[1], S, E), f + cos(w) * lerp(2.4, M, E)]);
        }
      } else {
        let b = t.dir + PI * 0.72 - _ * 0.98;
        for (let S = 0; S < 5; S++) {
          let M = b - S * 0.34,
            y = 2.6 + S * 0.75;
          c.push([h + sin(M) * y, u + 0.45 + S * 0.34 + 0.35 * sin(this.t * 1.9 - S * 0.8), f + cos(M) * y]);
        }
      }
      return spline(c, Ps);
    }
    update(t, e, n, s = e.st, r = e.t) {
      this.t += n;
      let o = e.mv,
        a = s === "move" && o ? o.id : "",
        u = o ? o.d || {} : {},
        l = r,
        c = n * 60,
        h = sin(e.dir),
        f = cos(e.dir),
        p = e.d.h || [2.9, 0, 3.1],
        d = this.p,
        v = 0.08,
        m = 0,
        g = 0,
        _ = 0.75,
        b = 0.3,
        S = "coil",
        M = null,
        y = [0, 0],
        x = 0,
        A = !1,
        E = p[0],
        w = p[1],
        T = p[2] + sin(this.t * 1.7) * 0.12;
      if (s === "intro") {
        let I = smooth((l - 22) / 26),
          N = smooth((l - 92) / 26);
        ((A = l < 3),
          (v = l > 42 && l < 96 ? 1 : 0.06 + 0.12 * max(0, sin(l * 0.25))),
          (T = lerp(lerp(2.3, 5.2, I), 3.1, N)),
          (E = lerp(lerp(3.7, 1.7, I), 2.9, N)),
          (w = lerp(0.35, 0, I)),
          (m = l > 34 && l < 94 ? -0.4 : 0.06),
          (g = -0.22 * (1 - I)),
          (b = 0.17));
      } else if (s === "down" || s === "dead") ((T = 0.55), (E = 4.4), (w = 1), (_ = -0.35), (v = 0.5), (m = 0.05), (g = 0.5), (b = 0.1));
      else if (s === "break") {
        let I = l > 70;
        ((T = I ? 5.4 : 2 + sin(l * 0.4) * 0.3),
          (E = I ? 1.4 : 2.4),
          (w = I ? 0 : sin(l * 0.3) * 0.9),
          (v = I ? 1 : 0.6),
          (m = I ? -0.5 : 0.3),
          (_ = 0.9),
          (b = 0.2));
      }
      if (a === "kami") {
        let I = u.T,
          N = 0;
        for (; N < u.n - 1 && l > I[N] + 16;) N++;
        let D = l - I[N];
        ((v = D > -26 && D < 1 ? 1 : D < 8 ? 0 : 0.15), (m = D < 0 ? 0.35 : 0.1), (b = 0.5));
      } else if (a === "tsume") {
        let I = [36, 63, 96];
        for (let N = 0; N < 2; N++) {
          let D = l - I[N];
          ((y[N] = D < -26 ? 0 : D < -3 ? -smooth((D + 26) / 18) : D < 16 ? 1 : 1 - clamp((D - 16) / 10)), (this.claw[N] = clamp((D + 3) / 11)));
        }
        if (u.three && l > 70) {
          let N = l - 96;
          y = N < 0 ? [-1, -1] : N < 20 ? [2, 2] : [0, 0];
        }
        ((_ = 0.95), (v = 0.3), (b = 0.4));
      } else if (a === "rakurai") ((v = l > 10 && l < 40 ? 1 : 0.5), (m = -0.75), (_ = 1.1));
      else if (a === "ibuki") {
        let I =
          l < 54
            ? -u.s * 1.35 * smooth(l / 40)
            : l < 116
              ? u.s * (-1.35 + (2.65 * (l - 54)) / 60)
              : u.two && l < 192
                ? u.s * (1.35 - 3.9 * clamp((l - 150) / 60, 0, 0.7))
                : 0;
        ((g = I),
          (v = (l > 50 && l < 118) || (u.two && l > 148 && l < 192) ? 1 : l < 50 ? 0.35 : 0.1),
          (m = 0.05),
          (w += sin(I) * 1.4),
          (E += (cos(I) - 1) * 1.1),
          (b = 0.4));
      } else if (a === "raigyoku") v = 0.75;
      else if (a === "arashi") ((v = 0.8), (m = -0.9), (_ = 1.7 + 0.5 * smooth(l / 40)), (b = 0.14));
      else if (a === "o") {
        let I = (N, D, B) =>
          l < N
            ? { a: e.dir - B * 2.1, y: (4.4 + 0.3 * sin(l * 0.7)) * smooth((l - (N - D)) / (D * 0.55)) + 0.6 - (l > N - 5 ? 3.2 : 0), r: 8, lag: 0 }
            : { a: e.dir + B * (-2.1 + (9.7 * (l - N)) / 60), y: 0.75, r: 9.2, lag: B * 0.35 };
        (l < 74 ? l < 72 && (M = I(42, 42, u.s)) : u.two && l < 134 && (M = I(102, 28, -u.s)), (b = 0.4), (v = 0.3));
        // 尾をふりあげるあいだ、あごを引いて横目で見すえ、払いにあわせて首をふる
        let W = l < 72 || !u.two ? [42, 42, u.s] : [102, 28, -u.s],
          q = l - W[0],
          up = q < 0 ? smooth((q + W[1]) / 22) : 0;
        q < 0 ? ((g = -W[2] * 0.75 * up), (T += 0.9 * up), (E -= 0.7 * up), (w += W[2] * 0.8 * up), (m = 0.22 * up)) : q < 32 && ((g = W[2] * 1.0 * sin(PI * clamp(q / 32))), (w -= W[2] * 1.2 * sin(PI * clamp(q / 32))), (T -= 0.7 * sin(PI * clamp(q / 32))), (v = 0.8));
      } else
        a === "tenshou" && (u.up && (S = u.k >= 0 ? "dive" : "rise"), l < 30 && ((T = 3 - l * 0.02), (m = -0.6), (v = 0.9)), u.land && (b = 0.09));
      let R = (I) => 1 - Math.pow(1 - I, c);
      if (((this.base = lerp(this.base ?? _, _, R(0.1))), (this.jawK = lerp(this.jawK, v, R(0.45))), S === "dive")) {
        let [I, N, D] = u.L[u.k],
          B = (l - u.t0) / 26,
          H = sin(D),
          W = cos(D);
        for (let Q = 0; Q <= Ps; Q++) {
          let V = B - (Q * uh) / 34,
            Y = 2 * clamp(V, -0.6, 1.8) - 1,
            st = d[Q],
            bt = sin(Q * 0.16 - this.t * 9) * 0.55 * min(1, Q / 14);
          ((st[0] = I + H * V * 34 + W * bt),
            (st[2] = N + W * V * 34 - H * bt),
            (st[1] = 1.15 + 9 * Math.pow(abs(Y), 3.2) + 0.25 * sin(Q * 0.2 - this.t * 8)));
        }
        (this.hp.set(...d[0]), this.hd.set(d[0][0] - d[5][0], d[0][1] - d[5][1], d[0][2] - d[5][2]).normalize(), (this.jawK = 0.9));
      } else if (S === "rise") {
        let I = max(0, l - 30),
          N = (this.ra = (this.ra ?? e.dir) + 0.1 * c),
          D = I < 40 ? 0.42 * c : 0;
        ((this.hp.x += sin(N) * 0.2 * c),
          (this.hp.z += cos(N) * 0.2 * c),
          (this.hp.y = min(30, this.hp.y + D)),
          (d[0][0] = this.hp.x),
          (d[0][1] = this.hp.y),
          (d[0][2] = this.hp.z));
        for (let B = 1; B <= Ps; B++) {
          let H = d[B - 1],
            W = d[B],
            Q = W[0] - H[0],
            V = W[1] - H[1],
            Y = W[2] - H[2],
            st = Math.hypot(Q, V, Y) || 1,
            bt = uh / st;
          st > uh && ((W[0] = H[0] + Q * bt), (W[1] = H[1] + V * bt), (W[2] = H[2] + Y * bt));
        }
        this.hd.set(d[0][0] - d[3][0], d[0][1] - d[3][1] + 0.01, d[0][2] - d[3][2]).normalize();
      } else {
        if (((this.ra = void 0), this.first || (u.land && !u.set))) {
          ((this.first = !1), (u.set = 1));
          for (let H = 0; H <= Ps; H++) ((d[H][0] = e.x + sin(H * 0.1) * 2), (d[H][1] = 14 + H * 0.16), (d[H][2] = e.z + cos(H * 0.1) * 2));
          this.hp.set(e.x, 13, e.z);
        }
        let I = e.x + h * E + f * w,
          N = e.z + f * E - h * w;
        (Di.set(I, T, N), this.hp.lerp(Di, R(a === "kami" ? 0.85 : b)));
        let D = e.dir + g;
        (Di.set(sin(D) * cos(m), -sin(m), cos(D) * cos(m)),
          t && !a && s === "idle" && (ho.set(t.p.x - this.hp.x, 1 - this.hp.y, t.p.z - this.hp.z).normalize(), Di.lerp(ho, 0.6).normalize()),
          this.hd.lerp(Di, R(0.35)).normalize(),
          A && (this.hp.set(I, T, N), this.hd.copy(Di).normalize()));
        let B = this.coil(e, M);
        for (let H = 0; H <= Ps; H++) {
          let W = A ? 1 : R(H < 12 ? lerp(0.95, 0.4, H / 12) : M && H > 60 ? 0.6 : lerp(0.4, 0.16, (H - 12) / (Ps - 12))),
            Q = d[H],
            V = B[H];
          ((Q[0] += (V[0] - Q[0]) * W), (Q[1] += (V[1] - Q[1]) * W), (Q[2] += (V[2] - Q[2]) * W));
        }
        ((d[0][0] = this.hp.x), (d[0][1] = this.hp.y), (d[0][2] = this.hp.z));
      }
      ((this.F = frames(d, O5, this.F)), Hw(this.F), this.tube.set(d, this.F));
      let C = this.F,
        P = this.head;
      (P.position.set(d[0][0] + this.hd.x * 0.35, d[0][1] + this.hd.y * 0.35 + 0.05, d[0][2] + this.hd.z * 0.35),
        Di.copy(P.position).add(this.hd),
        P.up.set(0, 1, 0),
        P.lookAt(Di),
        (this.jaw.rotation.x = this.jawK * 0.62),
        P.updateMatrixWorld(),
        this.mouth.set(0, -0.1, 1.5).applyMatrix4(P.matrixWorld));
      for (let I = 0; I < this.nf; I++) {
        let N = 5 + Math.round((I * (Ps - 12)) / this.nf),
          D = C[N],
          B = d[N],
          H = h2(N / Ps)[1],
          W = 0.6 + H * 0.75;
        (fo.set(D[0], D[1], D[2]),
          hh.set(D[3], D[4], D[5]),
          fh.set(-D[6], -D[7], -D[8]),
          dh.makeBasis(fh, hh, fo),
          pp.setFromRotationMatrix(dh),
          Di.set(B[0], B[1], B[2]).addScaledVector(hh, H * 0.9),
          ho.set(W, W * (1 + 0.1 * sin(this.t * 5 - N * 0.3)), W),
          dh.compose(Di, pp, ho),
          this.fins.setMatrixAt(I, dh),
          this.finl.setMatrixAt(I, dh));
      }
      this.fins.instanceMatrix.needsUpdate = this.finl.instanceMatrix.needsUpdate = !0;
      let z = d[Ps],
        L = d[Ps - 4];
      (this.tuft.position.set(...z),
        Di.set(z[0] * 2 - L[0], z[1] * 2 - L[1], z[2] * 2 - L[2]),
        this.tuft.lookAt(Di),
        this.tuft.rotateY(PI),
        this.legs.forEach((I, N) => {
          let D = C[I.at],
            B = d[I.at],
            H = h2(I.at / Ps)[0];
          (fo.set(D[0], D[1], D[2]), hh.set(D[3], D[4], D[5]));
          let W = fo.x * f - fo.z * h > 0 ? 1 : -1;
          Xo.set(B[0], B[1], B[2])
            .addScaledVector(fo, I.s * W * H * 0.75)
            .addScaledVector(hh, -H * 0.35);
          let Q = sin(this.t * 2 + N * 1.7) * 0.15,
            V = S !== "coil";
          if (
            (Rn.copy(Xo).addScaledVector(fo, I.s * W * 0.7),
            V
              ? ((Rn.x -= D[6] * -1.2), (Rn.y -= D[7] * -1.2 + 0.4), (Rn.z -= D[8] * -1.2))
              : ((Rn.y = max(0.2, Rn.y - 1.15 - Q)), (Rn.x += h * 0.7), (Rn.z += f * 0.7)),
            I.fore && !V)
          ) {
            let bt = y[N],
              vt = I.s;
            if (bt < 0) (ho.set(e.x + h * 0.6 + f * vt * 2.6, 4.4, e.z + f * 0.6 - h * vt * 2.6), Rn.lerp(ho, -bt));
            else if (bt > 1) (ho.set(e.x + h * 4.1 + f * vt * 1.1, 0.3, e.z + f * 4.1 - h * vt * 1.1), Rn.copy(ho));
            else if (bt > 0) {
              let ot = e.dir + vt * (1.25 - 2.3 * smooth(this.claw[N])),
                Z = this.claw[N];
              (ho.set(e.x + sin(ot) * 4.7, 0.5 + 1.6 * (1 - Z) * (1 - Z), e.z + cos(ot) * 4.7), Rn.lerp(ho, bt));
            }
          }
          (I.t.lerp(Rn, this.first2 ? R(y[N % 2] > 0 ? 0.55 : 0.35) : 1), V && I.t.copy(Rn));
          let Y = (I.g = lerp(I.g || 0, I.fore && y[N] ? 1 : 0, R(0.22))),
            st = 1 + 1.15 * Y;
          (H5.set(-h * (1 - Y), 0.5 + Y, -f * (1 - Y)),
            Rn.copy(I.t),
            ik2(Xo, Rn, 1.1 * st, 1.1 * st, H5, f2),
            I.u.scale.set(1 + 0.45 * Y, st, 1 + 0.45 * Y),
            I.l.scale.copy(I.u.scale),
            I.h.scale.setScalar(1.12 + 0.75 * Y),
            fh.set(h, 0, f),
            aimBone(I.u, Xo, f2, fh),
            aimBone(I.l, f2, Rn, fh),
            I.h.position.copy(Rn),
            I.h.rotation.set(0, e.dir, 0),
            I.c.copy(Rn));
        }),
        (this.first2 = !0));
      for (let I of this.wh) {
        (Xo.set(I.s * 0.42, 0.06, 1.45).applyMatrix4(P.matrixWorld), fo.set(1, 0, 0).transformDirection(P.matrixWorld));
        let N = !I.w || A;
        I.w || (I.w = Array.from({ length: P0 + 1 }, () => Xo.clone()));
        let D = I.w;
        ((N || D[0].distanceTo(Xo) > 6) &&
          D.forEach((W, Q) => {
            let V = Q / P0,
              Y = Q * 0.2;
            (W.copy(Xo)
              .addScaledVector(fo, I.s * Y * (0.8 - 0.35 * V))
              .addScaledVector(this.hd, Y * (0.35 - 0.95 * V)),
              (W.y += -0.5 * sin(V * 3) + V * V * 1.5));
          }),
          D[0].copy(Xo));
        let B = N ? 1 / 60 : n;
        for (let W = N ? 90 : 1; W--;) {
          for (let Q = 1; Q <= P0; Q++) {
            let V = D[Q],
              Y = Q / P0;
            (V.addScaledVector(fo, I.s * B * (2.9 - Y * 2.2 + sin(this.t * 1.7 - Q * 0.34) * Y * 1.6)),
              V.addScaledVector(this.hd, B * (0.9 * max(0, 1 - Y * 5) - 2.3 * smooth(Y * 3))),
              (V.y += (sin(this.t * 2.1 - Q * 0.36 + I.s) * (1 + Y * 1.9) - 0.5 + Y * 0.4) * B),
              Di.subVectors(V, D[Q - 1]));
            let st = Di.length() || 1;
            V.copy(D[Q - 1]).addScaledVector(Di, 0.2 / st);
          }
          for (let Q = 1; Q < P0; Q++) {
            let V = D[Q - 1],
              Y = D[Q + 1],
              st = D[Q];
            ((st.x += ((V.x + Y.x) / 2 - st.x) * 0.3), (st.y += ((V.y + Y.y) / 2 - st.y) * 0.3), (st.z += ((V.z + Y.z) / 2 - st.z) * 0.3));
          }
        }
        for (let W = 0; W <= P0; W++) ((I.p[W][0] = D[W].x), (I.p[W][1] = D[W].y), (I.p[W][2] = D[W].z));
        let H = spline(I.p, 64);
        (frames(H, O5, I.F), I.tb.set(H, I.F));
      }
      ((this.S.uTm.value = this.t),
        Di.copy(P.position).sub(this.lh).divideScalar(max(n, 0.004)),
        this.lh.copy(P.position),
        Di.length() > 60 && Di.set(0, 0, 0),
        pp.copy(P.quaternion).invert(),
        Di.applyQuaternion(pp).multiplyScalar(-0.06),
        (Di.x = clamp(Di.x, -0.7, 0.7)),
        (Di.y = clamp(Di.y, -0.7, 0.7)),
        (Di.z = clamp(Di.z, -0.7, 0.5)),
        this.sw.lerp(Di, R(0.16)));
      for (let I of ["head", "jaw"])
        (this.M[I].gu.uSw.value.set(this.sw.x, this.sw.y, this.sw.z, 0.1 + this.jawK * 0.14), this.M[I].gu.uWv.value.set(0.09, 0.07));
      (this.M.tuft.gu.uWv.value.set(0.16, 0.05), (this.S.uDis.value = s === "dead" ? clamp((l - 56) / 104) : 0));
    }
    head3(t) {
      return t.copy(this.head.position);
    }
  };
