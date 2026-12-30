var Z5 = ARENA_R + 0.9,
  nT = [0.4, 0.26, 1],
  J5 = 0.62,
  j5 = 0.78;
function sT(i, t) {
  let [e, n] = canvas2(i),
    s = i / (Z5 * 2),
    r = i / 2,
    o = s / 141;
  ((n.fillStyle = "#39406a"), n.fillRect(0, 0, i, i));
  let a = (p, d, v, m, g) => {
      let _ = [],
        S = p + 0.03,
        M = d - 0.03,
        y = max(4, Math.ceil((m - v) * d * 3)),
        x = 0.03 / S,
        A = 0.03 / M,
        E = () => (t() - 0.5) * 0.035;
      for (let P = 0; P <= y; P++) {
        let z = lerp(v + A, m - A, P / y),
          L = M - (P === 0 || P === y ? 0.05 : 0) + E();
        _.push([cos(z) * L, sin(z) * L]);
      }
      for (let P = 1; P < 4; P++) {
        let z = lerp(M, S, P / 4),
          L = m - 0.03 / z;
        _.push([cos(L) * z + E(), sin(L) * z + E()]);
      }
      for (let P = y; P >= 0; P--) {
        let z = lerp(v + x, m - x, P / y),
          L = S + (P === 0 || P === y ? 0.05 : 0) + E();
        _.push([cos(z) * L, sin(z) * L]);
      }
      for (let P = 1; P < 4; P++) {
        let z = lerp(S, M, P / 4),
          L = v + 0.03 / z;
        _.push([cos(L) * z + E(), sin(L) * z + E()]);
      }
      let w = _.map((P) => [r + P[0] * s, r + P[1] * s]),
        T = [((p + d) / 2) * cos((v + m) / 2) * s + r, ((p + d) / 2) * sin((v + m) / 2) * s + r],
        R = (P = 0, z = 0) => {
          (n.beginPath(), w.forEach((L) => n.lineTo(L[0] + P, L[1] + z)), n.closePath());
        };
      ((n.fillStyle = g), R(), n.fill(), n.save(), R(), n.clip());
      let C = (d - p) * s;
      for (let P = 0; P < 24; P++) {
        let z = T[0] + (t() - 0.5) * C * 1.7,
          L = T[1] + (t() - 0.5) * C * 1.7,
          I = 0.5 + (t() - 0.5) * 0.8,
          N = C * (0.14 + t() * 0.5);
        taper(
          n,
          wobbly(t, [z, L], [z + cos(I) * N, L + sin(I) * N], 5, 9 * o),
          (4 + t() * t() * 46) * o,
          [mixHex(g, "#c4d0f4", 0.34), mixHex(g, "#2c3360", 0.34), mixHex(g, "#8a84b4", 0.4)][P % 3] + "58",
        );
      }
      for (let P = 0; P < 16; P++) {
        let z = T[0] + (t() - 0.5) * C * 1.5,
          L = T[1] + (t() - 0.5) * C * 1.5,
          I = (1.5 + t() * 5) * o;
        ((n.fillStyle = "#343b6888"),
          n.beginPath(),
          n.ellipse(z, L, I, I * 0.7, t() * 3, 0, 7),
          n.fill(),
          (n.fillStyle = "#c8d4f666"),
          n.beginPath(),
          n.ellipse(z - I * 0.4, L - I * 0.7, I * 0.8, I * 0.3, 0.6, 0, 7),
          n.fill());
      }
      if (
        (t() < 0.42 &&
          cracks(
            n,
            t,
            T[0] + (t() - 0.5) * C * 0.8,
            T[1] + (t() - 0.5) * C * 0.8,
            t() * 6.28,
            C * (0.4 + t() * 0.5),
            (2 + t() * 2.6) * o,
            "#2c325cd8",
            "#c6d2f680",
          ),
        w.forEach((P, z) => {
          let L = w[(z + 1) % w.length],
            I = L[0] - P[0],
            N = L[1] - P[1],
            D = hypot(I, N) || 1,
            B = (N * J5 - I * j5) / D;
          n.lineCap = "round";
          for (let [H, W] of B > 0
            ? [
                [15, 0.2],
                [7, 0.5],
              ]
            : [
                [22, 0.2],
                [11, 0.32],
              ])
            ((n.strokeStyle = B > 0 ? `rgba(206,220,255,${(W * B).toFixed(2)})` : `rgba(26,30,66,${(-W * B).toFixed(2)})`),
              (n.lineWidth = H * o),
              n.beginPath(),
              n.moveTo(P[0], P[1]),
              n.lineTo(L[0], L[1]),
              n.stroke());
        }),
        n.restore(),
        t() < 0.2)
      ) {
        let P = w[(t() * w.length) | 0],
          z = (10 + t() * 20) * o;
        ((n.fillStyle = "#3a416c"), n.beginPath());
        for (let L = 0; L < 6; L++) {
          let I = (L / 6) * TAU,
            N = z * (0.6 + t() * 0.6);
          n.lineTo(P[0] + cos(I) * N, P[1] + sin(I) * N);
        }
        n.fill();
      }
    },
    u = () => mixHex(mixHex("#5f6892", "#939bbd", t()), t() < 0.5 ? "#84759c" : "#5f7f98", t() * 0.42);
  [
    [2.95, 5, 9],
    [5, 7.1, 14],
    [7.1, 9.3, 19],
    [9.3, 11.5, 25],
    [12.35, Z5 + 0.2, 34],
  ].forEach(([p, d, v], m) => {
    let g = (((m % 2) * 0.5) / v) * TAU,
      _ = [];
    for (let b = 0; b < v; b++) (_.push(g), (g += TAU / v));
    for (let b = 0; b < v; b++)
      a(
        p,
        d,
        _[b] + (b ? ((sin(b * 5.1 + m) * 0.12) / v) * TAU : 0),
        b < v - 1 ? _[b + 1] + ((sin((b + 1) * 5.1 + m) * 0.12) / v) * TAU : _[0] + TAU,
        m === 4 ? mixHex(u(), "#4c5484", 0.3) : u(),
      );
  });
  let l = (p, d, v) => {
    (n.beginPath(), n.arc(r, r, d * s, 0, 7), n.arc(r, r, p * s, 0, 7, !0), (n.fillStyle = v), n.fill());
  };
  l(11.53, 12.32, "#535c8c");
  let c = 62;
  for (let [p, d, v] of [
    [2.2, "#aebce8", 7],
    [0, "#2b3160", 8],
  ]) {
    ((n.strokeStyle = d), (n.lineWidth = v * o), (n.lineJoin = "miter"));
    for (let m = 0; m < c; m++) {
      let g = (m / c) * TAU,
        _ = TAU / c,
        b = (S, M) => {
          let y = g + S * _,
            x = lerp(11.6, 12.25, M);
          return [r + cos(y) * x * s - p * o, r + sin(y) * x * s - p * o];
        };
      (n.beginPath(),
        [
          [0, 0.05],
          [0.88, 0.05],
          [0.88, 0.95],
          [0.12, 0.95],
          [0.12, 0.34],
          [0.62, 0.34],
          [0.62, 0.68],
          [0.36, 0.68],
        ].forEach((S) => n.lineTo(...b(...S))),
        n.stroke());
    }
  }
  for (let p of [11.52, 12.33])
    ((n.strokeStyle = "#2b3160"),
      (n.lineWidth = 7 * o),
      n.beginPath(),
      n.arc(r, r, p * s, 0, 7),
      n.stroke(),
      (n.strokeStyle = "#b8c6f088"),
      (n.lineWidth = 3 * o),
      n.beginPath(),
      n.arc(r + 2 * o, r + 3 * o, p * s, 0, 7),
      n.stroke());
  l(0, 2.93, "#4a5386");
  for (let p = 0; p < 130; p++) {
    let d = t() * TAU,
      v = Math.sqrt(t()) * 2.8,
      m = d + 1.3,
      g = 0.5 * s;
    taper(
      n,
      wobbly(t, [r + cos(d) * v * s, r + sin(d) * v * s], [r + cos(d) * v * s + cos(m) * g, r + sin(d) * v * s + sin(m) * g], 5, 9 * o),
      (5 + t() * 26) * o,
      (p % 2 ? "#7d88bc" : "#363e70") + "44",
    );
  }
  let h = (p, d, v) => {
    ((n.strokeStyle = v), (n.lineWidth = d * o), n.beginPath(), n.arc(r, r, p * s, 0, 7), n.stroke());
  };
  (h(2.86, 13, "#2a3060"), h(2.72, 17, "#a8803e"), h(2.745, 5, "#ffe2a0"), h(2.68, 4, "#5e4422"), h(2.16, 12, "#a8803e"), h(2.18, 4, "#ffe2a0"));
  for (let p = 0; p < 24; p++) {
    let d = (p / 24) * TAU,
      v = r + cos(d) * 2.44 * s,
      m = r + sin(d) * 2.44 * s;
    for (let [g, _] of [
      [1, "#2c3264"],
      [0.62, "#c49a50"],
    ])
      ((n.fillStyle = _), n.beginPath(), n.arc(v, m, 21 * o * g, 0, 7), n.fill());
  }
  for (let [p, d] of [
    [7, "#252b58"],
    [0, "#c3d0f2"],
  ]) {
    (n.save(), n.translate(r - p * o * J5, r - p * o * j5), (n.fillStyle = d));
    let v = 2.02 * s;
    for (let m = 0; m < 3; m++) {
      (n.save(), n.rotate((m * TAU) / 3), n.beginPath());
      let g = [],
        _ = [];
      for (let b = 0; b <= 40; b++) {
        let S = b / 40,
          M = S * 2.65,
          y = lerp(0.5, 0.93, S ** 0.8) * v,
          x = 0.21 * v * (1 - S) ** 0.8;
        (g.push([cos(M) * (y + x), sin(M) * (y + x)]), _.push([cos(M) * (y - x), sin(M) * (y - x)]));
      }
      (g.forEach((b) => n.lineTo(...b)),
        _.reverse().forEach((b) => n.lineTo(...b)),
        n.closePath(),
        n.fill(),
        n.beginPath(),
        n.arc(0.5 * v, 0, 0.25 * v, 0, 7),
        n.fill(),
        n.restore());
    }
    n.restore();
  }
  for (let p = 0; p < 60; p++) {
    let d = t() * TAU,
      v = Math.sqrt(t()) * 2.6;
    ((n.fillStyle = (p % 2 ? "#4a5386" : "#8d9ac8") + "66"),
      n.beginPath(),
      n.ellipse(r + cos(d) * v * s, r + sin(d) * v * s, (4 + t() * 22) * o, (2 + t() * 7) * o, d, 0, 7),
      n.fill());
  }
  for (let p = 0; p < 900; p++) {
    let d = [2.95, 5, 7.1, 9.3, 11.5, 12.35][(t() * 6) | 0],
      v = t() * TAU,
      m = d + (t() - 0.5) * 0.09,
      g = r + cos(v) * m * s,
      _ = r + sin(v) * m * s;
    sin(v * 5 + d) < 0.1 ||
      ((n.fillStyle = ["#4f7472", "#5f8a78", "#3c5a66"][p % 3] + "c0"),
      n.beginPath(),
      n.ellipse(g, _, (4 + t() * 12) * o, (3 + t() * 6) * o, v + PI / 2, 0, 7),
      n.fill());
  }
  let f = n.createRadialGradient(r, r, i * 0.42, r, r, i * 0.5);
  return (f.addColorStop(0, "#1c224600"), f.addColorStop(1, "#1c2246b0"), (n.fillStyle = f), n.fillRect(0, 0, i, i), canvasTex(e, { an: 16 }));
}
var rT = (i) =>
  tileTex(1024, i, (t, e) => {
    let n = (s, r) => {
      let o = Math.round(128 + s),
        a = (u) => clamp(Math.round(u), 0, 255).toString(16).padStart(2, "0");
      return "#" + a(o) + a(o) + a(o) + a(r * 255);
    };
    for (let s = 0; s < 360; s++) {
      let r = 30 + i() * 120,
        o = 0.5 + (i() - 0.5) * 0.9;
      t(i() * e, i() * e, r, (a) =>
        taper(
          a,
          [
            [0, 0],
            [cos(o) * r * 0.5, sin(o) * r * 0.5 + 4],
            [cos(o) * r, sin(o) * r],
          ],
          3 + (s % 11),
          n((s % 2 ? 1 : -1) * (7 + i() * 18), 0.5),
        ),
      );
    }
    for (let s = 0; s < 1900; s++) {
      let r = 1 + i() * i() * 5,
        o = i() < 0.55 ? -44 : 40;
      t(i() * e, i() * e, 9, (a) => {
        ((a.fillStyle = n(o, 0.6)), a.beginPath(), a.ellipse(0, 0, r, r * 0.75, s, 0, 7), a.fill());
      });
    }
  });
function oT(i, t, e, n) {
  panorama(
    i,
    t,
    -9,
    34,
    (s, r, o, a, u, l) => {
      let c = (d, v) => {
          for (let m of [0, r, -r]) (s.save(), s.translate(m, 0), v(a(d)), s.restore());
        },
        h = (d) => {
          let v = ((d - 21.8 + 540) % 360) - 180;
          return [v > 0 ? -1 : 1, abs(v) / 180];
        },
        f = (d, v) => [
          mixHex(mixHex("#b4c6f6", "#7186c6", d), "#6c81ba", v),
          mixHex(mixHex("#7086c6", "#43579a", d), "#5b70ac", v),
          mixHex(mixHex("#364886", "#1e2a5c", d), "#4c60a0", v),
        ],
        p = (d, v, m, g, _, b = 1) => {
          let [S, M] = h(d),
            y = f(M, _);
          c(d, (x) => {
            let A = rng(((d * 13) | 0) + 3);
            (cumulus(s, A, x - l * m * 0.24, u(v - 1), l * m * 0.66, l * g * 0.52, y, S, -0.7, b),
              cumulus(s, A, x + l * m * 0.05, u(v - 1.4), l * m * 0.58, l * g, y, S, -0.7, b),
              cumulus(s, A, x + l * m * 0.3, u(v - 1.6), l * m * 0.56, l * g * 0.42, y, S, -0.7, b));
          });
        };
      for (let [d, v, m, g] of [
        [4, -1, 40, 9],
        [48, -1, 44, 14],
        [92, -1, 50, 22],
        [138, -1, 46, 16],
        [180, -1, 54, 25],
        [226, -1, 46, 15],
        [270, -1, 50, 21],
        [318, -1, 46, 13],
      ])
        p(d, v, m, g, 0.45);
      fadeDown(s, r, u(7), u(-3), "#7084ba", 0.7);
      for (let [d, v, m] of [
        [-32, 9, 11],
        [-24, 7, 7.5],
        [66, 10, 12],
        [74, 6, 8],
        [118, 8, 9],
        [205, 12, 13],
        [214, 7, 8.5],
        [250, 8, 10],
        [300, 9, 9],
      ])
        c(d, (g) => {
          let _ = rng(d + 400),
            b = [],
            S = [];
          for (let M = 0; M <= 14; M++) {
            let y = M / 14,
              x = lerp(-4, m, y),
              A = (v / 2) * (1 - y) ** 0.72 * (0.85 + 0.3 * _());
            (b.push([g - A * l, u(x)]), S.push([g + A * l * (0.8 + 0.3 * _()), u(x)]));
          }
          ((s.fillStyle = lgrad(s, 0, u(m), 0, u(-3), 0, "#3c4d8a", 1, "#7084ba")),
            s.beginPath(),
            b.forEach((M) => s.lineTo(...M)),
            S.reverse().forEach((M) => s.lineTo(...M)),
            s.fill(),
            s.save(),
            s.clip());
          for (let M = 0; M < 40; M++) {
            let y = _(),
              x = g + (_() - 0.5) * v * l,
              A = l * (1 + _() * 2.4);
            taper(
              s,
              [
                [x, u(lerp(-4, m, y))],
                [x + l * 0.12, u(lerp(-4, m, y)) + A * 0.5],
                [x + l * 0.3 * (_() - 0.5), u(lerp(-4, m, y)) + A],
              ],
              l * (0.1 + _() * 0.3),
              (x - g) * h(d)[0] > 0 ? "#8ba0dc38" : "#26346a48",
            );
          }
          (s.restore(), (s.strokeStyle = "#2c3a70"));
          for (let M = 0; M < 4; M++) {
            let y = b[14 - M * 2],
              x = l * 0.5;
            ((s.lineWidth = l * 0.06),
              s.beginPath(),
              s.moveTo(y[0], y[1]),
              s.lineTo(y[0] - x * 0.4, y[1] - x),
              s.stroke(),
              (s.fillStyle = "#2f4078"),
              s.beginPath(),
              s.ellipse(y[0] - x * 0.4, y[1] - x, x * 0.7, x * 0.24, 0, 0, 7),
              s.fill());
          }
        });
      fadeDown(s, r, u(4), u(-4), "#7f93c8", 0.95);
      for (let [d, v, m, g] of [
        [24, -3, 34, 6],
        [70, -3, 40, 8],
        [112, -3, 36, 10],
        [158, -3, 42, 8],
        [200, -3, 36, 11],
        [246, -3, 44, 8],
        [292, -3, 36, 10],
        [340, -3, 40, 6.5],
      ])
        p(d, v, m, g, 0.12);
      fadeDown(s, r, u(1.5), u(-9), "#6d82bc", 1);
    },
    { fl: n },
  );
}
var gh = (i, t, e, n, s, r, o, a, u = {}) => {
    let l = t() * 9,
      c = 26,
      h = (d) => 1 + 0.12 * sin(d * 3 + l) + 0.07 * sin(d * 7 + l * 2),
      f = (d) => abs((((d * 9) / TAU + l) % 1) - 0.5) * 2,
      p = { ln: "#141a38", st: [0.46, 0.46, 0.74] };
    (i.surf(
      c * 2,
      11,
      (d, v) => {
        let m = d * TAU,
          g = v,
          _ = lerp(0, 1, 1 - (1 - g) ** 1.35) ** 0.62,
          b = f(m),
          S = r * h(m) * (g < 0.98 ? _ * (0.82 + 0.2 * b) : 0.98);
        return [e + sin(m) * S, n - o * (1 - g) * (0.7 + 0.42 * b) - 0.02, s + cos(m) * S * (u.sz || 1)];
      },
      { wrap: !0, r: a.rock, ...p, lw: 1.2, uv: (d, v) => [abs(((d * 4) % 1) * 2 - 1), 1 - v * 0.94] },
    ),
      i.surf(
        c * 2,
        6,
        (d, v) => {
          let m = d * TAU,
            [g, _] = [
              [1, -0.34],
              [1.05, -0.16],
              [1.03, 0.02],
              [0.9, 0.14],
              [0.6, 0.2],
              [0.3, 0.24],
              [0, 0.26],
            ][Math.round(v * 6)],
            b = r * h(m) * g;
          return [
            e + sin(m) * b,
            n + _ * min(1.4, r * 0.3) - (v < 0.1 ? abs(sin(m * 17 + l)) * 0.3 * min(1.4, r * 0.3) : 0),
            s + cos(m) * b * (u.sz || 1),
          ];
        },
        { wrap: !0, r: a.grass, ...p, ln: "#12262e", uv: (d, v) => [abs(((d * 6) % 1) * 2 - 1), 1 - v] },
      ));
  },
  Q5 = (i, t, e, n, s, r, o, a, u, l = {}) => {
    let c = { r: u.roof, ln: "#0e1430", st: [0.46, 0.48, 0.78] };
    (i.surf(
      56,
      8,
      (h, f) => {
        let p = h * TAU,
          d = Cn(cos(p), 0.3),
          v = Cn(sin(p), 0.3),
          m = 1 - f,
          g = abs(d * v) ** 3;
        return [t + d * lerp(o, s, m ** 1.15), e + a * f ** 1.45 + g * m ** 3 * a * 0.2, n - v * lerp(0.16, r, m ** 0.95)];
      },
      { wrap: !0, ...c, uv: (h, f) => [abs(((h * 5) % 1) * 2 - 1), 1 - f] },
    ),
      i.surf(
        56,
        1,
        (h, f) => {
          let p = h * TAU,
            d = Cn(cos(p), 0.3),
            v = Cn(sin(p), 0.3),
            m = abs(d * v) ** 3,
            g = f ? 1 : 0.3;
          return [t + d * s * g, e + m * a * 0.2 * f - 0.06, n - v * r * g];
        },
        { wrap: !0, r: u.red, ln: "#0e1430", st: [0.4, 0.34, 0.6] },
      ),
      beam(
        i,
        [
          [t - o - 0.4, e + a + 0.34, n],
          [t - o * 0.5, e + a + 0.14, n],
          [t + o * 0.5, e + a + 0.14, n],
          [t + o + 0.4, e + a + 0.34, n],
        ],
        0.24,
        0.2,
        { ...c },
      ));
    for (let h of [-1, 1])
      for (let f of [-1, 1])
        beam(
          i,
          [
            [t + h * (o + 0.1), e + a - 0.2, n + f * 0.5],
            [t + h * (o + 0.1), e + a + 1.1, n - f * 0.42],
          ],
          0.09,
          0.07,
          { r: u.gold, ln: "#4a3018", st: [0.75, 0.55, 0.5], g: -0.8, up: [1, 0, 0], m: 8 },
        );
  };
function stageKumo(i, t) {
  let e = rng(19),
    n = inkUniforms({ sun: 1, rim: "#a8d4ff", rimK: 0.75, line: 0.02 }),
    s = uni(0),
    r = makeSky(i, {
      top: "#0c1230",
      mid: "#2a3a6c",
      low: "#7d8fc0",
      sun: nT,
      sunC: "#cfe4ff",
      sunR: 0.001,
      glow: "#8fb6ff",
      gk: 0.42,
      cloud: "#5f73ae",
      cloud2: "#0e1432",
      ck: 1.25,
      star: 0.3,
      starR: 0.1,
      speed: 0.045,
    }),
    o = makeLights(i, { sunC: "#dbe8ff", sunI: 2.4, pos: [8, 16, 10], hs: "#93a8f0", hg: "#4c4a74", hi: 1.4 }, t);
  (oT(i, t > 1 ? 8192 : 4096, rng(3), r.uFl),
    makeGround(i, {
      r: ARENA_R + 0.75,
      map: sT(t > 1 ? 4096 : 2048, e),
      tile: rT(e),
      ts: 2.9,
      tk: 0.75,
      uni: { uT: s, uTop: r.uTop, uMid: r.uMid, uLow: r.uLow, uFl: r.uFl },
      pars: "uniform float uT, uFl; uniform vec3 uTop, uMid, uLow; vec2 rip(vec2 p, float k){ vec2 i = floor(p), f = fract(p) - 0.5; float h = h21(i + k), t = fract(uT * 0.8 + h * 7.0); vec2 o = (h22(i + k) - 0.5) * 0.44, v = f - o; float d = length(v); return v / max(d, 0.001) * sin((d - t * 0.46) * 46.0) * smoothstep(0.075, 0.0, abs(d - t * 0.42)) * (1.0 - t); }",
      base: "diffuseColor.rgb *= 0.88 + 0.2 * fbm(p * 0.35);",
      post: `
    { vec2 p = vWp.xz; float pud = smoothstep(0.5, 0.66, fbm(p * 0.42 + 7.0) + 0.06 * vn(p * 4.0)), dist = length(vWp - cameraPosition); vec3 E = normalize(vWp - cameraPosition); vec2 w = (rip(p * 1.25, 0.0) + rip(p * 1.7 + 4.3, 5.0)) * smoothstep(24.0, 8.0, dist) * (0.35 + 0.65 * pud); vec3 N = normalize(vec3(w.x * 0.34, 1.0, w.y * 0.34)), Q = reflect(E, N); Q.y = abs(Q.y); vec3 s = mix(uLow, uMid, smoothstep(0.0, 0.34, Q.y)); s = mix(s, uTop, smoothstep(0.2, 0.8, Q.y)) + uFl * vec3(0.5, 0.6, 0.95); float fr = pow(1.0 - max(dot(-E, N), 0.0), 3.0);
      gl_FragColor.rgb = mix(gl_FragColor.rgb * (1.0 - 0.24 * pud), s * 1.15, fr * (0.16 + 0.5 * pud)); gl_FragColor.rgb += vec3(0.34, 0.42, 0.62) * max(0.0, w.x + w.y) * 0.5; }`,
    }));
  let a = new Atlas(2048),
    u = {
      rock: rockTex(a, e, { top: "#8c9cc8", mid: "#5d6a9a", low: "#3c4676", hi: "#c6d6fa", dk: "#1c2348", moss: "#4c7a78", my: 0 }, 480, 480),
      st: stoneTex(a, e, { c: "#7e88b0", hi: "#c8d4f4", dk: "#3e4676", moss: "#5a8480", w: 420, h: 300 }),
      red: vermilionTex(a, e, { c: "#cc3f3c", dk: "#6e2038", hi: "#ff8c78", wood: "#7a6474", stain: "#2a2648" }),
      black: woodTex(a, e, "#2c3058", { hi: "#7f8ec8", dk: "#141838" }),
      gold: goldTex(a),
      rope: ropeTex(a, e),
      paper: paperTex(a),
      pine: pineTex(a, e, { hi: "#86b0a8", c: "#3a6a76", dk: "#1a2c50" }),
      bark: barkTex(a, e, { c: "#625468", hi: "#a896b0", dk: "#2a2440" }),
      roof: roofTex(a, e, { c: "#465490", hi: "#9cb0ea", dk: "#1a2150" }),
      glow: glowTex(a),
      wall: woodTex(a, e, "#d8d4e4", { hi: "#ffffff", dk: "#8a88b0" }),
      grass: a.add(300, 160, (L, I, N) => {
        fillAll(L, I, N, lgrad(L, 0, 0, 0, N, 0, "#a4d0b0", 0.4, "#5e9488", 0.8, "#35606c", 1, "#223c58"));
        for (let D = 0; D < 3; D++)
          strokes(
            L,
            ["#2c5464", "#5e9a88", "#b0dcb8"][D] + "c8",
            Array.from({ length: 90 }, () => {
              let B = e() * I,
                H = N * (0.2 + e() * 0.8),
                W = 16 + e() * 26;
              return [B, H, B + 2, H + W * 0.5, B + (e() - 0.5) * 12, H + W, 3];
            }),
          );
      }),
      cherry: a.add(260, 200, (L, I, N) => {
        fillAll(L, I, N, lgrad(L, 0, 0, 0, N, 0, "#ffe6f2", 0.4, "#f0a8cc", 0.8, "#a8689c", 1, "#6a4480"));
        for (let D = 0; D < 620; D++) {
          let B = e() * I,
            H = e() * N,
            W = H / N,
            Q = 3 + e() * 5;
          ((L.fillStyle = mixHex(["#fff4fa", "#ffcfe2", "#e88cb8"][D % 3], "#6a4480", W * W * 0.6) + "d8"),
            L.beginPath(),
            L.ellipse(B, H, Q, Q * 0.7, e() * 3, 0, 7),
            L.fill());
        }
      }),
    },
    l = inkMat(n, null),
    c = { ln: "#161c3e", st: [0.46, 0.47, 0.76] },
    h = new Builder();
  (lathe(
    h,
    0,
    0,
    0,
    [
      [ARENA_R + 0.72, 0],
      [ARENA_R + 0.8, 0.14],
      [ARENA_R + 0.8, 0.14],
      [ARENA_R + 1.5, 0.14],
      [ARENA_R + 1.5, 0.14],
      [ARENA_R + 1.56, 0.04],
      [ARENA_R + 1.56, -0.5],
      [ARENA_R + 1.56, -0.5],
      [ARENA_R + 1.3, -0.62],
      [ARENA_R + 1.34, -1.3],
      [ARENA_R + 1.34, -1.3],
      [ARENA_R + 0.2, -1.6],
    ],
    { r: u.st, ...c, m: 96, flip: !0, kx: 14, uv: (L, I) => [abs(((L * 24) % 1) * 2 - 1), I * 0.9] },
  ),
    h.surf(
      90,
      12,
      (L, I) => {
        let N = L * TAU,
          D = abs(((L * 15) % 1) - 0.5) * 2,
          B = (1 - (1 - I) ** 1.6) ** 0.6,
          H = (ARENA_R + 0.9) * B * (0.86 + 0.14 * D) * (1 + 0.05 * sin(N * 4 + 1));
        return [sin(N) * H, -1.4 - 13 * (1 - I) * (0.7 + 0.4 * D), cos(N) * H];
      },
      { wrap: !0, r: u.rock, ...c, uv: (L, I) => [abs(((L * 9) % 1) * 2 - 1), 1 - I * 0.94] },
    ));
  let f = 10,
    p = [],
    d = { r: u.gold, ln: "#4a3018", st: [0.75, 0.55, 0.52], g: -1 },
    v = { r: u.red, ln: "#300c20", st: [0.52, 0.34, 0.6] },
    m = { r: u.black, ln: "#0a0c20", st: [0.5, 0.5, 0.8] };
  for (let L = 0; L < f; L++) {
    let I = ((L + 0.5) / f) * TAU,
      N = sin(I) * (ARENA_R + 1.08),
      D = cos(I) * (ARENA_R + 1.08),
      B = L % 5 === 1,
      H = B ? 2.7 + e() * 0.7 : 6.2;
    p.push([N, B ? 0 : H, D, I]);
    let W = (V, Y) => lathe(h, N, 0, D, V, { m: 22, ...Y });
    if (
      (W(
        [
          [0.8, 0.1],
          [0.82, 0.32],
          [0.82, 0.32],
          [0.66, 0.4],
          [0.6, 0.5],
          [0.6, 0.5],
          [0.5, 0.54],
        ],
        { r: u.st, ...c },
      ),
      W(
        [
          [0.47, 0.5],
          [0.48, 0.5],
          [0.48, 0.86],
          [0.48, 0.86],
          [0.44, 0.9],
        ],
        m,
      ),
      h.surf(
        22,
        12,
        (V, Y) => {
          let st = V * TAU,
            bt = lerp(0.88, H, Y),
            vt = B && Y === 1 ? sin(st * 3 + L) * 0.3 + sin(st * 7) * 0.16 : 0;
          return [N + sin(st) * 0.42, bt + vt, D + cos(st) * 0.42];
        },
        { wrap: !0, ...v, uv: (V, Y) => [0.5 + 0.5 * sin(V * TAU), 1 - Y] },
      ),
      B)
    ) {
      h.surf(
        22,
        1,
        (V, Y) => {
          let st = V * TAU;
          return [N + sin(st) * 0.42 * (1 - Y), H + (1 - Y) * (sin(st * 3 + L) * 0.3 + sin(st * 7) * 0.16) - Y * 0.3, D + cos(st) * 0.42 * (1 - Y)];
        },
        { wrap: !0, r: u.bark, ln: "#300c20", st: [0.6, 0.5, 0.7] },
      );
      continue;
    }
    for (let V of [1.3, H - 0.95])
      W(
        [
          [0.42, V],
          [0.47, V + 0.02],
          [0.47, V + 0.02],
          [0.47, V + 0.2],
          [0.47, V + 0.2],
          [0.42, V + 0.22],
        ],
        d,
      );
    (W(
      [
        [0.42, H - 0.12],
        [0.6, H - 0.04],
        [0.62, H + 0.14],
        [0.62, H + 0.14],
        [0.3, H + 0.22],
      ],
      m,
    ),
      W(
        [
          [0.26, H + 0.18],
          [0.35, H + 0.22],
          [0.35, H + 0.3],
          [0.24, H + 0.36],
          [0.19, H + 0.4],
          [0.28, H + 0.48],
          [0.36, H + 0.58],
          [0.385, H + 0.68],
          [0.36, H + 0.8],
          [0.28, H + 0.92],
          [0.17, H + 1.02],
          [0.08, H + 1.12],
          [0.03, H + 1.22],
          [0, H + 1.27],
        ],
        d,
      ));
    {
      let Y = N - sin(I) * 0.96,
        st = D - cos(I) * 0.96,
        bt = 3.5;
      (beam(
        h,
        [
          [N, bt + 0.86, D],
          [Y - sin(I) * 0.12, bt + 0.86, st - cos(I) * 0.12],
        ],
        0.05,
        0.06,
        { ...m, m: 8 },
      ),
        h.tube(
          [
            [Y, bt + 0.84, st],
            [Y, bt + 0.5, st],
          ],
          0.018,
          { ...m, n: 2, m: 5, lw: 0.5 },
        ));
      let vt = (ot, Z) => lathe(h, Y, bt, st, ot, { m: 6, a0: I, ...Z });
      (vt(
        [
          [0, 0.54],
          [0.1, 0.5],
          [0.4, 0.27],
          [0.42, 0.22],
          [0.42, 0.22],
          [0.2, 0.2],
        ],
        { ...m, flip: !0 },
      ),
        vt(
          [
            [0.2, -0.2],
            [0.21, 0.22],
          ],
          { r: u.glow, ln: "#6a3410", st: [1, 0.8, 0.5], b: 2.72 },
        ),
        vt(
          [
            [0.05, -0.34],
            [0.27, -0.27],
            [0.28, -0.2],
            [0.28, -0.2],
            [0.18, -0.19],
          ],
          m,
        ));
      for (let ot = 0; ot < 6; ot++) {
        let Z = I + (ot / 6) * TAU;
        h.tube(
          [
            [Y + sin(Z) * 0.22, bt - 0.2, st + cos(Z) * 0.22],
            [Y + sin(Z) * 0.22, bt + 0.23, st + cos(Z) * 0.22],
          ],
          0.022,
          { ...m, n: 1, m: 5, lw: 0.5 },
        );
      }
    }
  }
  let g = { r: u.rope, ln: "#4a2c1c", st: [0.56, 0.44, 0.62] };
  for (let L = 0; L < f; L++) {
    let I = p[L],
      N = p[(L + 1) % f];
    if (!I[1] || !N[1]) continue;
    let D = (W, Q) => [W[0], W[1] - 1.12, W[2]],
      B = sag(D(I), D(N), 1.35);
    ropeTwist(h, B, (W) => 0.13 + 0.13 * sin(PI * W), 9, g);
    let H = Math.atan2(N[0] - I[0], N[2] - I[2]) + PI / 2;
    for (let W of [4, 12, 20])
      shide(h, B[W][0], B[W][1] - 0.18, B[W][2], 0.56, H, { r: u.paper, ln: "#4a4470", st: [0.72, 0.72, 0.96], w: (Q, V) => V * 0.12 });
    for (let W of [8, 16]) tassel(h, B[W][0], B[W][1] - 0.2, B[W][2], 0.42, g);
  }
  for (let L of [1, 6]) {
    let I = ((L + 0.5) / f) * TAU,
      N = sin(I + 0.1) * (ARENA_R + 2.1),
      D = cos(I + 0.1) * (ARENA_R + 2.1);
    h.tube(
      [
        [N, 0.3, D],
        [N + cos(I) * 2.6, 0, D - sin(I) * 2.6],
      ],
      0.42,
      { ...v, n: 4, m: 18, uv: (B, H) => [0.5 + 0.5 * cos(B * TAU), H * 0.5] },
    );
  }
  gh(h, e, -1, -1.3, 28, 9.5, 11, u, { sz: 0.62 });
  let _ = new Builder();
  torii(_, 12, 11.5, 0.7, u);
  let b = sag([-5.6, 8.3, 0.8], [5.6, 8.3, 0.8], 1.3);
  ropeTwist(_, b, (L) => 0.2 + 0.34 * sin(PI * L) ** 0.8, 8, g);
  for (let L of [4, 12, 20]) tassel(_, b[L][0], b[L][1] - 0.36, b[L][2], 0.8, g);
  for (let L of [2, 8, 16, 22])
    shide(_, b[L][0], b[L][1] - 0.24, b[L][2] + 0.1, 0.95, 0, { r: u.paper, ln: "#4a4470", st: [0.72, 0.72, 0.96], w: (I, N) => N * 0.2 });
  let S = new Group();
  (S.position.set(-1, -1.1, 27), i.add(S));
  for (let L = 0; L < 6; L++)
    beam(
      h,
      [
        [-4.2, -1.12 + L * 0.05, 23.4 + L * 1.5],
        [2.2, -1.12 + L * 0.05, 23.4 + L * 1.5],
      ],
      0.62,
      0.16,
      { r: u.st, ...c, up: [0, 1, 0] },
    );
  for (let L of [-1, 1]) pine(h, e, -1 + L * 7.6, -1.1, 29, 1.5, { ...u, pln: "#101c38", pst: [0.42, 0.48, 0.78] }, -L * 0.5);
  for (let [L, I, N, D, B] of [
    [2.5, -0.4, 37.5, 2.1, 3.2],
    [-2.6, 0.7, 43.5, 1.8, 2.8],
    [1.4, 1.8, 49, 2, 3],
  ])
    (gh(h, e, L, I, N, D, B, u),
      lathe(
        h,
        L,
        I + 0.2,
        N,
        [
          [1.1, 0],
          [1.1, 0.16],
          [1.1, 0.16],
          [0, 0.17],
        ],
        { r: u.st, ...c, m: 14 },
      ));
  gh(h, e, 0, 3, 64, 15, 19, u, { sz: 0.72 });
  for (let L = 0; L < 7; L++)
    beam(
      h,
      [
        [-3 + L * 0.1, 3.3 + L * 0.32, 54.6 + L * 0.6],
        [3 - L * 0.1, 3.3 + L * 0.32, 54.6 + L * 0.6],
      ],
      0.42,
      0.2,
      { r: u.st, ...c },
    );
  {
    beam(
      h,
      [
        [-8.6, 5.2, 63],
        [8.6, 5.2, 63],
      ],
      5,
      0.35,
      { r: u.st, ...c },
    );
    let N = (D, B, H, W, Q) =>
      h.surf(
        32,
        1,
        (V, Y) => {
          let st = V * TAU;
          return [Cn(cos(st), 0.12) * D, lerp(H, W, Y), 63 - Cn(sin(st), 0.12) * B];
        },
        { wrap: !0, uv: (V, Y) => [abs(((V * 4) % 1) * 2 - 1), 1 - Y], ...Q },
      );
    N(6.1, 3.1, 5.2 + 0.3, 5.2 + 4.1, { r: u.wall, ln: "#1c1c3c", st: [0.5, 0.5, 0.8] });
    for (let D = 0; D < 6; D++) {
      let B = -6.6 + D * 2.64;
      for (let H of [-1, 1])
        lathe(
          h,
          B,
          5.2 + 0.3,
          63 + H * 3.7,
          [
            [0.3, 0],
            [0.3, 0.3],
            [0.24, 0.32],
            [0.24, 3.8],
          ],
          { ...v, m: 12 },
        );
    }
    for (let D = 0; D < 5; D++) {
      let B = -5.28 + D * 2.64,
        H = D === 2 ? 1 : 0.72;
      h.surf(1, 1, (W, Q) => [B + (0.5 - W) * H * 2, 5.2 + lerp(0.6, D === 2 ? 3.3 : 2.9, Q), 63 - 3.16], {
        r: u.glow,
        ln: "#6a3410",
        st: [1, 0.8, 0.5],
        b: 2.5,
        lw: 0,
      });
      for (let W = -2; W <= 2; W++)
        beam(
          h,
          [
            [B + W * H * 0.42, 5.2 + 0.6, 63 - 3.2],
            [B + W * H * 0.42, 5.2 + 3.1, 63 - 3.2],
          ],
          0.05,
          0.05,
          { ...m, m: 8, lw: 0.4 },
        );
      beam(
        h,
        [
          [B - H, 5.2 + 1.8, 63 - 3.2],
          [B + H, 5.2 + 1.8, 63 - 3.2],
        ],
        0.05,
        0.05,
        { ...m, m: 8, lw: 0.4 },
      );
    }
    (beam(
      h,
      [
        [-7.4, 5.2 + 3.9, 63 - 3.7],
        [7.4, 5.2 + 3.9, 63 - 3.7],
      ],
      0.2,
      0.26,
      v,
    ),
      beam(
        h,
        [
          [-7.4, 5.2 + 3.9, 63 + 3.7],
          [7.4, 5.2 + 3.9, 63 + 3.7],
        ],
        0.2,
        0.26,
        v,
      ),
      Q5(h, 0, 5.2 + 4.2, 63, 10, 6.4, 5.6, 2.5, u),
      N(3.9, 1.9, 5.2 + 6, 5.2 + 8.2, { r: u.wall, ln: "#1c1c3c", st: [0.5, 0.5, 0.8] }));
    for (let D = 0; D < 4; D++)
      lathe(
        h,
        -3.6 + D * 2.4,
        5.2 + 5.8,
        61,
        [
          [0.2, 0],
          [0.2, 2.4],
        ],
        { ...v, m: 10 },
      );
    for (let D of [-2.4, 0, 2.4])
      h.surf(1, 1, (B, H) => [D + (0.5 - B) * 1.2, 5.2 + lerp(6.5, 7.9, H), 63 - 1.96], {
        r: u.glow,
        ln: "#6a3410",
        st: [1, 0.8, 0.5],
        b: 2.4,
        lw: 0,
      });
    Q5(h, 0, 5.2 + 8.2, 63, 6.6, 4.3, 3.6, 2.7, u);
  }
  let M = (L, I, N, D) => {
    let B = [
      [L, I - 0.3, N],
      [L + 0.2 * D, I + 0.8 * D, N],
      [L - 0.1 * D, I + 1.6 * D, N + 0.1 * D],
      [L + 0.3 * D, I + 2.4 * D, N],
    ];
    h.tube(
      B,
      [
        [0.24 * D, 0.24 * D],
        [0.18 * D, 0.18 * D],
        [0.08 * D, 0.08 * D],
      ],
      { r: u.bark, ln: "#1a1430", st: [0.5, 0.42, 0.7], n: 8, m: 9 },
    );
    for (let H = 0; H < 9; H++) {
      let W = H * 2.4,
        Q = (H ? 0.95 : 0) * D * (0.7 + e() * 0.5),
        V = (2.1 + e() * 1.1 + (H ? 0 : 0.7)) * D,
        Y = (0.62 + e() * 0.3) * D,
        st = e() * 9;
      h.surf(
        22,
        12,
        (bt, vt) => {
          let ot = bt * TAU,
            Z = (1 - vt) * PI,
            j = sin(Z) * sin(ot),
            lt = cos(Z),
            Lt = sin(Z) * cos(ot),
            kt = 1 + 0.09 * sin(ot * 5 + st) * sin(Z) + 0.09 * sin(Z * 7 + ot * 3);
          return [L + cos(W) * Q + j * Y * kt * 1.15, I + V + lt * Y * 0.78 * kt, N + sin(W) * Q + Lt * Y * kt];
        },
        { wrap: !0, r: u.cherry, ln: "#4a2450", st: [0.6, 0.5, 0.84], uv: (bt, vt) => [abs(((bt * 2) % 1) * 2 - 1), 1 - vt] },
      );
    }
  };
  (M(-11.4, 3.3, 60, 2),
    M(11, 3.3, 61, 1.8),
    pine(h, e, 12.6, 3.3, 66, 2, { ...u, pln: "#101c38", pst: [0.42, 0.48, 0.78] }, 0.5),
    pine(h, e, -12.4, 3.3, 67, 2.2, { ...u, pln: "#101c38", pst: [0.42, 0.48, 0.78] }, -0.5));
  let y = new Builder();
  ([
    [-27, 0, 28, 4.2, 6, 1],
    [30, 4, 34, 5, 8, 2],
    [-38, 7, 6, 4.4, 7, 1],
    [40, -1, -6, 5.4, 8, 2],
    [19, -3, -34, 4.6, 7, 3],
    [-22, 2, -36, 3.8, 6, 1],
    [-46, 3, -20, 5.5, 8, 2],
  ].forEach(([L, I, N, D, B, H], W) => {
    gh(y, e, L, I, N, D, B, u);
    for (let Q = 0; Q < H; Q++)
      (W % 3 === 1 && Q === 0) ||
        pine(
          y,
          e,
          L + (Q - H / 2 + 0.5) * D * 0.5,
          I + 0.2,
          N + (e() - 0.5) * D * 0.5,
          1 + e() * 0.5,
          { ...u, pln: "#101c38", pst: [0.42, 0.48, 0.78] },
          0.5,
        );
    for (let Q = 0; Q < 3; Q++) {
      let V = e() * TAU;
      gh(y, e, L + cos(V) * D * 1.6, I - 1 - e() * 3, N + sin(V) * D * 1.6, 0.4 + e() * 0.7, 1 + e(), u);
    }
  }),
    (l.t.map = a.texture()),
    addMesh(h, l, i),
    addMesh(_, l, S, { shadow: !1 }));
  let x = new Group();
  (i.add(x), addMesh(y, l, x, { shadow: !1 }));
  let A = { uT: s, uFl: r.uFl },
    E = new ShaderMaterial({
      transparent: !0,
      depthWrite: !1,
      side: DoubleSide,
      uniforms: A,
      vertexShader:
        "varying vec2 v; void main(){ v = uv; vec3 p = position; p.x *= 1.0 + (1.0 - uv.y) * 0.5; p.z -= sin((1.0 - uv.y) * 1.57) * 0.9; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }",
      fragmentShader: `uniform float uT, uFl; varying vec2 v; ${GLSL_NOISE} void main(){ float n = vn(vec2(v.x * 11.0, v.y * 7.0 + uT * 2.6)) * 0.6 + vn(vec2(v.x * 26.0, v.y * 15.0 + uT * 4.6)) * 0.4, e = smoothstep(0.0, 0.16, v.x + n * 0.1 - 0.04) * smoothstep(1.0, 0.84, v.x - n * 0.1 + 0.04); float a = e * smoothstep(0.0, 0.5, v.y) * (0.5 + 0.5 * smoothstep(0.35, 0.6, n)); vec3 c = mix(vec3(0.2, 0.3, 0.6), vec3(0.8, 0.9, 1.05), smoothstep(0.38, 0.68, n)); gl_FragColor = vec4(c * (1.0 + uFl), a * 0.92);${GLSL_CS}}`,
    });
  for (let [L, I, N, D, B, H] of [
    [-8.6, 3.1, 54.4, 2.2, 24, -0.25],
    [9.4, 3.1, 55, 1.5, 24, 0.3],
    [-28.5, 0.1, 24.2, 1.1, 14, 0],
  ]) {
    let W = new Mesh(new tr(D, B, 1, 12), E);
    (W.position.set(L, I - B / 2, N), (W.rotation.y = H), (W.renderOrder = -2), i.add(W));
  }
  let w = [];
  for (let [L, I, N, D] of [
    [-7.5, 0.05, 1, 0.5],
    [-5, 0.075, 0.6, 0.9],
  ]) {
    let B = {
      uT: s,
      uFl: r.uFl,
      uWa: k0,
      uK: uni(I),
      uA: uni(N),
      uS: uni(D),
      uC1: uni(col("#8a9dd4")),
      uC2: uni(col("#2a3868")),
      uFar: uni(col("#7084ba")),
    };
    w.push(B);
    let H = new Mesh(
      new RingGeometry(3, 280, 64, 8),
      shaderMat(
        "varying vec3 vP; void main(){ vP = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }",
        `uniform float uT, uK, uA, uS, uFl; uniform vec3 uC1, uC2, uFar; varying vec3 vP; ${GLSL_NOISE} ${vp} void main(){ vec2 p = vP.xz * uK + vec2(uT * 0.06 * uS, uT * 0.025); float n = fbm(p + fbm(p * 1.7) * 0.9), d = length(vP - cameraPosition); float a = smoothstep(0.36, 0.62, n) * uA; if (uA > 0.95) a = 1.0; vec3 c = mix(uC2, uC1, smoothstep(0.34, 0.72, n)); c += uFl * vec3(0.5, 0.6, 0.95) * n; c = dawn(mix(c, uFar, smoothstep(60.0, 230.0, d) * 0.85)); a *= uA > 0.95 ? 1.0 : smoothstep(240.0, 120.0, d); gl_FragColor = vec4(c, a);`,
        B,
        { transparent: !0, depthWrite: L < -6 },
      ),
    );
    ((H.rotation.x = -PI / 2), (H.position.y = L), (H.renderOrder = L < -6 ? -5 : -4), i.add(H));
  }
  {
    let [N, D] = canvas2(2048, 1024);
    for (let V = 0; V < 4; V++) {
      (D.save(), D.translate((V % 2) * 1024, (V >> 1) * 512), D.beginPath(), D.rect(2, 2, 1020, 508), D.clip());
      let Y = rng(31 + V),
        st = ["#b2c4f4", "#6e84c4", "#364a8a"];
      (cumulus(D, Y, 1024 * 0.36, 512 * 0.88, 1024 * 0.56, 512 * (0.42 + Y() * 0.1), st, 0.5, -0.8),
        cumulus(D, Y, 1024 * 0.62, 512 * 0.88, 1024 * 0.62, 512 * (0.6 + Y() * 0.14), st, 0.5, -0.8),
        cumulus(D, Y, 1024 * 0.5, 512 * 0.92, 1024 * 0.9, 512 * 0.3, st, 0.5, -0.8),
        (D.globalCompositeOperation = "destination-out"));
      let bt = D.createLinearGradient(0, 512 * 0.56, 0, 512 * 0.96);
      (bt.addColorStop(0, "rgba(0,0,0,0)"), bt.addColorStop(1, "rgba(0,0,0,1)"), (D.fillStyle = bt), D.fillRect(0, 0, 1024, 512), D.restore());
    }
    let B = t ? 46 : 26,
      H = [];
    for (let V = 0; V < B; V++) {
      let Y = V * 2.39996,
        st = 19 + (V / B) ** 1.3 * 92,
        bt = cos(Y) > 0.72 && st < 74;
      H.push([Y, st, -10.4 - e() * 1.6 + (st > 50 ? 2 : 0) - (bt ? 2.4 : 0), 8 + e() * 5 + st * 0.13, V % 4, e()]);
    }
    H.sort((V, Y) => Y[1] - V[1]);
    let W = new InstancedGeometry();
    (W.setAttribute("position", new Float32Attr([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], 3)),
      W.setIndex([0, 1, 2, 0, 2, 3]),
      W.setAttribute("o", new InstancedAttr(new Float32Array(H.flatMap((V) => V.slice(0, 4))), 4)),
      W.setAttribute("k", new InstancedAttr(new Float32Array(H.flatMap((V) => [V[4], V[5]])), 2)),
      (W.instanceCount = B));
    let Q = new Mesh(
      W,
      new ShaderMaterial({
        transparent: !0,
        depthWrite: !1,
        uniforms: { uT: s, uFl: r.uFl, uWa: k0, map: uni(canvasTex(N)), uFar: uni(col("#7084ba")) },
        vertexShader:
          "attribute vec4 o; attribute vec2 k; uniform float uT; varying vec2 v; varying float d; void main(){ float a = o.x + uT * 0.004 * (1.0 + k.y), s = k.y > 0.5 ? 1.0 : -1.0; vec3 c = vec3(sin(a) * o.y, o.z + sin(uT * 0.3 + k.y * 9.0) * 0.3, cos(a) * o.y); vec2 r = normalize(vec2(c.z - cameraPosition.z, -(c.x - cameraPosition.x))); vec3 p = c + vec3(r.x, 0.0, r.y) * position.x * o.w * -1.0 + vec3(0.0, position.y * o.w * 1.0, 0.0); v = vec2((position.x * s * 0.5 + 0.5 + mod(k.x, 2.0)) * 0.5, (position.y + 1.0 - floor(k.x / 2.0)) * 0.5); d = length(c - cameraPosition); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }",
        fragmentShader: `uniform sampler2D map; uniform float uFl; uniform vec3 uFar; varying vec2 v; varying float d; ${vp} void main(){ vec4 t = texture2D(map, v); if (t.a < 0.01) discard; vec3 c = mix(t.rgb * vec3(0.72, 0.76, 0.9), uFar, smoothstep(30.0, 130.0, d) * 0.6) * (1.0 + uFl * 1.3); c = dawn(c); gl_FragColor = vec4(c, t.a * smoothstep(6.0, 13.0, d));${GLSL_CS}}`,
      }),
    );
    ((Q.frustumCulled = !1), (Q.renderOrder = -3), i.add(Q));
  }
  let T = [0, 1, 2].map((L) => {
      let I = rng(90 + L),
        N = [],
        D = [],
        B = (V, Y, st, bt, vt, ot) => {
          let Z = N.length / 3,
            j = V,
            lt = Y,
            Lt = Math.round(bt / 3.4);
          N.push(j - st, lt, 0, j + st, lt, 0);
          for (let kt = 1; kt <= Lt; kt++) {
            ((j += (I() - 0.5) * 6 + vt * 2), (lt -= bt / Lt));
            let Me = st * (1 - (kt / Lt) * 0.75);
            if ((N.push(j - Me, lt, 0, j + Me, lt, 0), D.push(Z, Z + 2, Z + 1, Z + 1, Z + 2, Z + 3), (Z += 2), ot < 2 && I() < 0.24)) {
              let we = Z;
              (B(j, lt, Me * 0.6, bt * 0.42, I() < 0.5 ? -1.6 : 1.6, ot + 1), (Z = Z));
            }
          }
        },
        H = (V, Y, st, bt, vt, ot) => {
          let Z = V,
            j = Y,
            lt = Math.round(bt / 3.2);
          for (let Lt = 1; Lt <= lt; Lt++) {
            let kt = Z + (I() - 0.5) * 7 + vt * 2,
              Me = j - bt / lt,
              we = N.length / 3,
              Ni = st * (1 - ((Lt - 1) / lt) * 0.8),
              ii = st * (1 - (Lt / lt) * 0.8);
            (N.push(Z - Ni, j, 0, Z + Ni, j, 0, kt - ii, Me, 0, kt + ii, Me, 0),
              D.push(we, we + 2, we + 1, we + 1, we + 2, we + 3),
              ot < 2 && I() < 0.26 && H(kt, Me, st * 0.5, bt * 0.4, I() < 0.5 ? -1.8 : 1.8, ot + 1),
              (Z = kt),
              (j = Me));
          }
        };
      H(0, 96, 0.7, 104, 0, 0);
      let W = new BufferGeometry();
      (W.setAttribute("position", new Float32Attr(N, 3)), W.setIndex(D));
      let Q = new Mesh(
        W,
        new aa({ color: new Color(2.2, 2.6, 3.4), transparent: !0, opacity: 0, side: DoubleSide, depthWrite: !1, fog: !1, blending: Lo }),
      );
      return ((Q.renderOrder = -8), (Q.visible = !1), (Q.frustumCulled = !1), i.add(Q), Q);
    }),
    R = 3,
    C = 0,
    P = null,
    z = 0;
  return {
    sky: r,
    ...o,
    fog: ["#5c6ea6", 60, 260],
    drift: x,
    S: n,
    dust: "#aab6dc",
    ember: "#bfe2ff",
    wind: 1,
    kick: (L) => {
      C = max(C, L);
    },
    update(L, I, N) {
      ((s.value = I), (n.uTm.value = I));
      let D = this.cu || 0;
      if (((R -= L), D > 0.05 && (R = 4), R < 0)) {
        ((R = 5 + Math.random() * 8), (C = 0.8), (z = 0.34), P && (P.visible = !1), (P = T[(Math.random() * 3) | 0]));
        let H = Math.random() * TAU;
        (P.position.set(sin(H) * 200, -8, cos(H) * 200), (P.rotation.y = H + PI), (P.visible = !0), N && N("far"));
      }
      (P && ((z -= L), (P.visible = z > 0), (P.material.opacity = max(0, z / 0.34) * (0.5 + 0.5 * abs(sin(I * 60))))), (C *= Math.exp(-L * 5)));
      let B = C * (0.6 + 0.4 * sin(I * 70));
      ((r.uFl.value = B), (o.H.intensity = 1.4 + D * 0.35 + B * 1.6), (x.position.y = sin(I * 0.4) * 0.4));
    },
  };
}
