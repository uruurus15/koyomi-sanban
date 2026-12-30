var Xw = { top: "#2b2352", mid: "#c4546a", low: "#ffb163" },
  Yw = [0.2, 0.115, 1],
  $o = ARENA_R + 0.9,
  Y5 = [
    [-7.6, 3.4, 1.5, 0.9, 1],
    [6.3, 7.2, 1.7, 1, 2.2],
    [9.4, -3.2, 1.1, 1.5, 3.1],
    [-4.2, -9.2, 1.7, 0.8, 4.4],
    [3.4, -10.6, 1.1, 0.7, 5.2],
    [-10.6, -3.6, 0.9, 1.2, 0.4],
    [-2.6, 10.9, 1.5, 0.7, 1.7],
    [11.2, 3.2, 0.7, 0.9, 2.9],
  ],
  g2 = (i, t, e, n, s) => {
    i.beginPath();
    for (let r = 0; r <= 40; r++) {
      let o = (r / 40) * TAU,
        a = e * (0.84 + 0.17 * sin(o * 3 + t[4] * 3) + 0.1 * sin(o * 5 + t[4] * 7) + 0.05 * sin(o * 9 + t[4]));
      i.lineTo(n(t[0]) + cos(o) * a * t[2] * s, n(t[1]) + sin(o) * a * t[3] * s);
    }
    i.closePath();
  };
function $w(i, t) {
  let [e, n] = canvas2(i),
    s = i / ($o * 2),
    r = (x) => (x + $o) * s,
    o = s / 141;
  ((n.fillStyle = "#64566a"), n.fillRect(0, 0, i, i));
  let a = 0.42,
    u = cos(a),
    l = sin(a),
    c = 1.75,
    h = (x, A) => [(x * u + A * l) / c, -x * l + A * u],
    f = (x) => {
      let A = x[0] * c,
        E = x[1];
      return [r(A * u - E * l), r(A * l + E * u)];
    },
    p = [],
    d = 2.15;
  for (let x = -9; x <= 9; x++)
    for (let A = -9; A <= 9; A++) {
      let E = (x + (A % 2) * 0.5 + (t() - 0.5) * 0.85) * d,
        w = (A + (t() - 0.5) * 0.85) * d;
      if (hypot(E, w) < 19) {
        let T = h(E, w);
        p.push([T[0] * 1, T[1]]);
      }
    }
  let v = voronoi(p, -20, -20, 20, 20),
    m = p.map((x, A) => A),
    g = (x) => {
      for (; m[x] !== x;) x = m[x];
      return x;
    },
    _ = new Map();
  for (let x of v)
    x.near.forEach((A, E) => {
      if (A < 0) return;
      let w = min(A, x.id) + "_" + max(A, x.id);
      _.has(w) || _.set(w, { a: x.p[E], b: x.p[(E + 1) % x.p.length], i: x.id, n: A, w: t() });
    });
  for (let x of _.values()) x.w < 0.4 && (m[g(x.i)] = g(x.n));
  let b = p.map(() => t()),
    S = (x) => mixHex("#5a4e66", "#85727e", b[g(x)]);
  for (let x of v) {
    let A = x.p.map(f),
      E = f(x.c);
    ((n.fillStyle = S(x.id)),
      (n.strokeStyle = n.fillStyle),
      (n.lineWidth = 3),
      n.beginPath(),
      A.forEach((w) => n.lineTo(w[0], w[1])),
      n.closePath(),
      n.fill(),
      n.stroke(),
      n.save(),
      n.clip());
    for (let w = 0; w < 40; w++) {
      let T = E[0] + (t() - 0.5) * d * s * 2.1,
        R = E[1] + (t() - 0.5) * d * s * 1.4,
        C = (0.2 + t() * 0.9) * s;
      taper(
        n,
        wobbly(t, [T, R], [T + C * u, R + C * l], 6, 9 * o),
        (3 + t() * t() * 40) * o,
        [mixHex(S(x.id), "#d8a494", 0.42), mixHex(S(x.id), "#30244a", 0.38), mixHex(S(x.id), "#a08aa0", 0.4), mixHex(S(x.id), "#8a6070", 0.5)][
          (t() * 4) | 0
        ] + "70",
      );
    }
    n.restore();
  }
  for (let x of _.values()) {
    if (x.w < 0.4) continue;
    let A = f(x.a),
      E = f(x.b),
      w = hypot(E[0] - A[0], E[1] - A[1]);
    if (w < 12) continue;
    let T = wobbly(t, A, E, max(4, (w / (22 * o)) | 0), 9 * o),
      R = (5 + x.w * 13) * o,
      C = (z, L) => T.map((I) => [I[0] + L * 0.3 * R, I[1] + z * R]),
      P = abs(E[0] - A[0]) / w;
    taper(n, C(-1, 1), R * 1.9, "#e8aa92" + (P > 0.4 ? "58" : "28"));
    for (let [z, L] of [
      [1.2, 2.2],
      [2, 4.4],
      [3, 7.4],
    ])
      taper(n, C(z, 1), R * L, "#241a3a" + (P > 0.4 ? "2a" : "18"));
    (taper(n, T, (z) => R * (0.5 + 0.7 * abs(sin(z * 9 + x.w * 40))) * sin(PI * (0.08 + 0.84 * z)) ** 0.4, "#291d38"),
      taper(n, C(-0.75, 0), R * 0.34, "#ffc8a4" + (P > 0.4 ? "a0" : "50")));
  }
  for (let x = 0; x < 90; x++) {
    let A = t() * TAU,
      E = Math.sqrt(t()) * $o;
    cracks(
      n,
      t,
      r(cos(A) * E),
      r(sin(A) * E),
      a + (t() < 0.5 ? 0 : 1.4) + (t() - 0.5) * 0.7,
      (40 + t() * 130) * o,
      (1.6 + t() * 2.8) * o,
      "#2e213ecc",
      "#d79c8a70",
    );
  }
  let M = (x) => {
    let A = t() * TAU,
      E = Math.sqrt(t()) * ($o - 0.6);
    return x(r(cos(A) * E), r(sin(A) * E));
  };
  for (let x = 0; x < 260; x++)
    M((A, E) => {
      let w = (3 + t() * t() * 13) * o,
        T = t() * 3;
      ((n.fillStyle = "#2418309a"),
        n.beginPath(),
        n.ellipse(A - w * 0.2, E - w * 0.55, w * 1.15, w * 0.8, T, 0, 7),
        n.fill(),
        (n.fillStyle = mixHex("#7a6876", "#4c4058", t())),
        n.beginPath(),
        n.ellipse(A, E, w, w * 0.75, T, 0, 7),
        n.fill(),
        line(n, "#2a1f38", 1.6 * o),
        (n.fillStyle = "#dca494b0"),
        n.beginPath(),
        n.ellipse(A + w * 0.1, E + w * 0.26, w * 0.55, w * 0.26, T, 0, 7),
        n.fill());
    });
  for (let x = 0; x < 26; x++)
    M((A, E) => {
      for (let w = 0; w < 9 + t() * 12; w++) {
        let T = t() * TAU,
          R = t() * 34 * o,
          C = (2.6 + t() * 4.6) * o;
        ((n.fillStyle = "#b9a9a8"),
          n.beginPath(),
          n.arc(A + cos(T) * R, E + sin(T) * R, C, 0, 7),
          n.fill(),
          line(n, "#4a3a4e", 1.2 * o),
          (n.fillStyle = "#3d2f46"),
          n.beginPath(),
          n.arc(A + cos(T) * R, E + sin(T) * R, C * 0.36, 0, 7),
          n.fill());
      }
    });
  for (let x = 0; x < 30; x++) {
    let A = t() * TAU,
      E = $o * (0.72 + t() * 0.26),
      w = r(cos(A) * E),
      T = r(sin(A) * E);
    for (let R = 0; R < 7; R++) {
      let C = A + (t() - 0.5) * 1.6,
        P = (30 + t() * 70) * o;
      taper(n, wobbly(t, [w, T], [w + cos(C) * P, T + sin(C) * P], 6, 16 * o), (4 + t() * 5) * o, ["#3c5a4ecc", "#54704ccc", "#2c4448cc"][R % 3]);
    }
  }
  for (let [x, A, E, w] of [
    [-6.1, 5, 17, 0],
    [7.9, 5.6, 14, 1],
    [8.1, -4.6, 15, 0],
    [-2.8, -10.2, 16, 1],
    [-9.6, -5, 12, 0],
  ]) {
    let T = r(x),
      R = r(A),
      C = E * o;
    for (let [P, z, L, I] of [
      [-2, -5, "#22172eaa", 1.08],
      [0, 0, w ? "#9a4a6e" : "#c8643e", 1],
      [0, 1, w ? "#d08aa0" : "#f0a266", 0.5],
    ]) {
      ((n.fillStyle = L), n.beginPath());
      for (let N = 0; N <= 50; N++) {
        let D = (N / 50) * TAU + x,
          B = C * I * (0.62 + 0.46 * cos(D * 5 - x * 5) ** 3 + 0.1);
        n.lineTo(T + P * o + cos(D) * B, R + z * o + sin(D) * B);
      }
      n.fill();
    }
  }
  for (let x of Y5) {
    for (let [A, E] of [
      [1.5, "24"],
      [1.34, "30"],
      [1.2, "40"],
      [1.08, "70"],
    ])
      (g2(n, x, A, r, s), (n.fillStyle = "#2a2040" + E), n.fill());
    (g2(n, x, 1, r, s), (n.fillStyle = "#2b2a4c"), n.fill(), n.save(), n.clip());
    for (let A = 0; A < 24; A++) {
      let E = r(x[0]) + (t() - 0.5) * x[2] * 2 * s,
        w = r(x[1]) + (t() - 0.5) * x[3] * 2 * s,
        T = (6 + t() * 26) * o;
      ((n.fillStyle = ["#3a3a5e", "#24223f", "#44466a"][A % 3]), n.beginPath(), n.ellipse(E, w, T, T * 0.7, t() * 3, 0, 7), n.fill());
    }
    n.restore();
  }
  let y = n.createRadialGradient(i / 2, i / 2, i * 0.41, i / 2, i / 2, i * 0.5);
  return (
    y.addColorStop(0, "#1e163200"),
    y.addColorStop(0.7, "#1e163280"),
    y.addColorStop(1, "#1e1632d8"),
    (n.fillStyle = y),
    n.fillRect(0, 0, i, i),
    canvasTex(e, { an: 16 })
  );
}
var Kw = () => {
    let [t, e] = canvas2(1024),
      n = 1024 / ($o * 2);
    ((e.fillStyle = "#000"), e.fillRect(0, 0, 1024, 1024));
    for (let s = 0; s < 60; s++) {
      let r = Math.round(((s + 1) / 61) * 255);
      e.fillStyle = `rgb(${r},${r},${r})`;
      for (let o of Y5) (g2(e, o, lerp(1.4, 0.6, (s + 0.5) / 60), (a) => (a + $o) * n, n), e.fill());
    }
    return canvasTex(t, { srgb: !1 });
  },
  Zw = (i) =>
    tileTex(1024, i, (t, e) => {
      let n = (r) => r.toString(16).padStart(2, "0"),
        s = (r, o) => {
          let a = Math.round(128 + r);
          return "#" + n(Math.min(255, a + (r > 0 ? 6 : 0))) + n(a) + n(Math.min(255, a + (r < 0 ? 8 : 0))) + n(Math.round(o * 255));
        };
      for (let r = 0; r < 420; r++) {
        let o = 40 + i() * 150,
          a = 0.42 + (i() - 0.5) * 0.5,
          u = 3 + i() * 13,
          l = (i() < 0.5 ? -1 : 1) * (8 + i() * 22);
        t(i() * e, i() * e, o, (c) =>
          taper(
            c,
            [
              [0, 0],
              [cos(a) * o * 0.5, sin(a) * o * 0.5 + (r % 5) - 2],
              [cos(a) * o, sin(a) * o],
            ],
            u,
            s(l, 0.5),
          ),
        );
      }
      for (let r = 0; r < 900; r++) {
        let o = 1.5 + i() * i() * 7,
          a = i() < 0.6 ? -46 : 36;
        t(i() * e, i() * e, 12, (u) => {
          ((u.fillStyle = s(a, 0.55)),
            u.beginPath(),
            u.ellipse(0, 0, o, o * 0.7, r, 0, 7),
            u.fill(),
            a < 0 && o > 2.6 && ((u.fillStyle = s(52, 0.6)), u.beginPath(), u.ellipse(0, -o * 0.85, o * 0.8, o * 0.28, 0, 0, 7), u.fill()));
        });
      }
      for (let r = 0; r < 46; r++) {
        let o = i() * 6.28,
          a = 40 + i() * 120;
        t(i() * e, i() * e, a, (u) => cracks(u, rng(r + 5), 0, 0, o, a, 3.2, s(-70, 0.8), s(60, 0.5)));
      }
    });
function Jw(i, t, e, n) {
  panorama(
    i,
    t,
    -1.2,
    27,
    (s, r, o, a, u, l) => {
      let c = (p, d) => {
          for (let v of [0, r, -r]) (s.save(), s.translate(v, 0), d(a(p)), s.restore());
        },
        f = (p) => {
          let d = ((p - 11.3 + 540) % 360) - 180;
          return [d > 0 ? -1 : 1, abs(d) / 180];
        };
      for (let p = 0; p < 46; p++) {
        let d = (p / 46) * 360 + e() * 5,
          [v, m] = f(d);
        m < 0.07 ||
          c(d, (g) =>
            cumulus(
              s,
              e,
              g,
              u(0.4 + e() * 0.8),
              l * (9 + e() * 10),
              l * (1.6 + e() * 2.2),
              [mixHex("#ffc890", "#f0a08c", m), mixHex("#ee8a76", "#c0668a", m), mixHex("#b85a72", "#7a4078", m)],
              v,
              0.4 - m,
            ),
          );
      }
      fadeDown(s, r, u(5), u(0), "#f08a62", 0.62);
      for (let [p, d, v, m] of [
        [58, 1.6, 34, 12],
        [104, 1.2, 46, 16],
        [160, 1.4, 40, 11],
        [208, 1, 52, 17],
        [262, 1.4, 40, 12],
        [312, 1.8, 32, 9.5],
      ]) {
        let [g, _] = f(p),
          b = [mixHex("#ffdcaa", "#ffb49a", _), mixHex("#f59a7c", "#c8688c", _), mixHex("#a8506e", "#5c3474", _)];
        c(p, (S) => {
          let M = rng((p * 7) | 0);
          (cumulus(s, M, S - g * l * v * 0.2, u(d), l * v * 0.8, l * m * 0.62, b, g, 0.1 - _),
            cumulus(s, M, S, u(d - 0.2), l * v * 0.62, l * m, b, g, 0.1 - _),
            cumulus(s, M, S + g * l * v * 0.26, u(d - 0.3), l * v * 0.6, l * m * 0.46, b, g, 0.1 - _));
        });
      }
      fadeDown(s, r, u(6.5), u(0.2), "#e87a5e", 0.85);
      for (let p = 0; p < 34; p++) {
        let d = e() * 360,
          v = 3 + e() * 13,
          [, m] = f(d),
          g = l * (6 + e() * 20),
          _ = mixHex("#ffd9a0", "#d87a92", min(1, m * 1.6));
        c(d, (b) => strokes(s, _ + "8c", [[b - g / 2, u(v), b, u(v) - 3, b + g / 2, u(v + 0.3), l * (0.12 + e() * 0.3)]]));
      }
      for (let [p, d, v, m, g] of [
        [-24, 13, 2.4, "#a85a72", 5],
        [-40, 20, 3.6, "#8c4868", 8],
        [38, 15, 2.2, "#a85a72", 5],
        [64, 24, 4, "#7e4066", 10],
        [118, 30, 3, "#8c4a72", 9],
        [186, 34, 3.4, "#7a4274", 11],
        [240, 26, 2.6, "#8a4a74", 8],
        [290, 18, 3.2, "#864872", 6],
      ])
        c(p, (_) => {
          let b = rng((p + 90) * 3),
            S = [],
            M = 40;
          for (let x = 0; x <= M; x++) {
            let A = (x / M) * 2 - 1;
            S.push([_ + (A * d * l) / 2, u(v * max(0, 1 - abs(A) ** 2.2) * (0.62 + 0.24 * sin(A * 6 + p) + 0.12 * sin(A * 17 + p)))]);
          }
          ((s.fillStyle = lgrad(s, 0, u(v), 0, u(-0.4), 0, m, 0.6, mixHex(m, "#f08a62", 0.25), 1, mixHex(m, "#f0a070", 0.6))),
            s.beginPath(),
            s.moveTo(S[0][0], u(-1)),
            S.forEach((x) => s.lineTo(x[0], x[1])),
            s.lineTo(S[M][0], u(-1)),
            s.fill());
          let y = f(p)[0];
          ((s.strokeStyle = "#ffc08c80"),
            (s.lineWidth = l * 0.07),
            s.beginPath(),
            S.forEach((x, A) => {
              A < M && y * (S[A + 1][1] - x[1]) > -2 ? s.lineTo(x[0], x[1]) : s.moveTo(x[0], x[1]);
            }),
            s.stroke());
          for (let x = 0; x < g; x++) {
            let A = S[4 + ((b() * (M - 8)) | 0)],
              E = l * (0.35 + b() * 0.4),
              w = b() < 0.5 ? 1 : -1;
            ((s.strokeStyle = mixHex(m, "#3a1c44", 0.5)),
              (s.lineWidth = E * 0.13),
              s.beginPath(),
              s.moveTo(A[0], A[1] + 2),
              s.quadraticCurveTo(A[0], A[1] - E, A[0] + w * E * 0.4, A[1] - E * 1.8),
              s.stroke(),
              (s.fillStyle = mixHex(m, "#3a1c44", 0.5)));
            for (let [T, R, C] of [
              [0.4, 1.95, 0.75],
              [-0.15, 1.45, 0.6],
              [0.7, 1.35, 0.55],
            ])
              (s.beginPath(), s.ellipse(A[0] + w * T * E, A[1] - R * E, E * C, E * 0.2, 0, 0, 7), s.fill());
          }
        });
    },
    { fl: n },
  );
}
var X5 = [
  [-13, 36, 4.4, 1.55, 1],
  [-20.5, 33.5, 2.2, 1.3, 0],
  [23, 40, 5, 1.1, 2],
  [33, 26, 4.2, 1.5, 1],
  [-34, 14, 5.2, 1, 2],
  [-27, -14, 3.6, 1.3, 1],
  [-10, -34, 5.4, 0.9, 2],
  [17, -31, 3.8, 1.5, 1],
  [34, -8, 4.6, 0.95, 1],
  [44, 48, 7, 1.2, 2],
];
function stageIso(i, t) {
  let e = rng(41),
    n = inkUniforms({ sun: 1, rim: "#ff9a5a", rimK: 0.55, line: 0.02 }),
    s = uni(0),
    r = makeSky(i, {
      ...Xw,
      sun: Yw,
      sunC: "#fff0c4",
      sunR: 0.075,
      glow: "#ff8a3c",
      gk: 0.75,
      cloud: "#ff9d6e",
      cloud2: "#5a2f62",
      ck: 0.75,
      star: 0.3,
      starR: 0.09,
      speed: 0.008,
    }),
    o = makeLights(i, { sunC: "#ffc890", sunI: 2.5, pos: [7, 13, 15], hs: "#b79ae8", hg: "#6a4a58", hi: 1.35 }, t);
  Jw(i, t > 1 ? 8192 : 4096, rng(7), r.uFl);
  let a = { uTop: r.uTop, uMid: r.uMid, uLow: r.uLow, uSun: r.uSun, uSunC: r.uSunC, uT: s };
  makeGround(i, {
    r: $o,
    map: $w(t > 1 ? 4096 : 2048, e),
    tile: Zw(e),
    ts: 3.6,
    tk: 0.85,
    uni: { ...a, uMask: uni(Kw()) },
    pars: "uniform sampler2D uMask; uniform float uT; uniform vec3 uTop, uMid, uLow, uSun, uSunC;",
    post: `
    { vec2 p = vWp.xz; float mk = texture2D(uMask, vec2(p.x, -p.y) / ${($o * 2).toFixed(2)} + 0.5).r, fw = 0.03 + fwidth(mk), wet = smoothstep(0.5 - fw, 0.5 + fw, mk); if (wet > 0.0) { vec3 E = normalize(vWp - cameraPosition); vec2 w = vec2(vn(p * 3.0 + vec2(uT * 0.5, 0.0)) - vn(p * 3.0 + vec2(9.0, uT * 0.6)), vn(p * 3.3 + vec2(4.0, -uT * 0.5)) - vn(p * 2.7 + vec2(uT * 0.4, 7.0)));
      vec3 N = normalize(vec3(w.x * 0.12, 1.0, w.y * 0.12)), Q = reflect(E, N); Q.y = abs(Q.y); vec3 s = mix(uLow, uMid, smoothstep(0.0, 0.2, Q.y)); s = mix(s, uTop, smoothstep(0.1, 0.42, Q.y)); vec3 c = mix(gl_FragColor.rgb * 0.8 + vec3(0.01, 0.018, 0.055), s * vec3(0.72, 0.78, 1.0), 0.12 + 0.42 * pow(1.0 - max(dot(-E, N), 0.0), 2.4)); c += uSunC * smoothstep(0.985, 0.997, dot(Q, uSun)) * 1.2; c *= 0.72 + 0.28 * smoothstep(0.5, 0.62, mk); c += s * smoothstep(0.62, 0.68, vn(p * vec2(1.6, 3.4) + w * 0.3 + uT * 0.12)) * 0.12; gl_FragColor.rgb = mix(gl_FragColor.rgb, c, wet); } }`,
  });
  let u = [...X5.map((P) => [P[0], P[1], P[2] * 0.9]), [-4.6, 34.7, 1.3], [9.6, 33.3, 1.3]].slice(0, 12),
    l = { ...a, uKick: uni(0), uRk: uni(u.map((P) => vec(P[0], P[1], P[2]))) },
    c = new Mesh(
      new RingGeometry(ARENA_R + 0.1, 300, 128, 40),
      shaderMat(
        "varying vec3 vP; void main(){ vP = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }",
        `uniform float uT, uKick; uniform vec3 uTop, uMid, uLow, uSun, uSunC, uRk[12]; varying vec3 vP; ${GLSL_NOISE}
    float foam(float e, vec2 p, float n){ float a = smoothstep(0.0, 0.1, 0.36 - e * 0.95 + (n - 0.5) * 1.5), k = fract(e * 0.42 - uT * 0.13 + n * 0.5), b = smoothstep(0.075, 0.03, abs(k - 0.5)) * smoothstep(3.4, 0.6, e) * smoothstep(0.36, 0.46, n); return clamp(max(a, b), 0.0, 1.0); }
    void main(){ vec2 p = vP.xz; vec3 E = vP - cameraPosition; float dist = length(E), d = length(p); vec3 v = E / dist; float f = smoothstep(16.0, 150.0, dist); vec2 q = p * vec2(0.17, 0.36);
      float n1 = mix(vn(q + vec2(uT * 0.1, -uT * 0.34)), 0.5, smoothstep(90.0, 260.0, dist)), n2 = mix(vn(q * 2.7 + vec2(-uT * 0.24, -uT * 0.5)), 0.5, smoothstep(30.0, 95.0, dist)), n3 = mix(vn(q * 7.3 + vec2(uT * 0.3, -uT * 0.9)), 0.5, smoothstep(12.0, 36.0, dist)); vec3 N = normalize(vec3(((n2 - 0.5) * 0.6 + (n3 - 0.5) * 0.4) * (1.0 - f * 0.6), 1.0, ((n1 - 0.5) * 0.4 + (n3 - 0.5) * 0.5) * (1.0 - f * 0.6)));
      vec3 Q = reflect(v, N); Q.y = abs(Q.y) + 0.01; vec3 s = mix(uLow, uMid, smoothstep(-0.02, 0.2, Q.y)); s = mix(s, uTop, smoothstep(0.12, 0.5, Q.y)); float az = max(0.0, dot(normalize(vec2(Q.x, Q.z)), normalize(uSun.xz))); s += vec3(0.9, 0.36, 0.1) * pow(az, 14.0) * 0.5 * smoothstep(0.5, 0.0, Q.y);
      float fr = 0.12 + 0.88 * pow(1.0 - max(dot(-v, N), 0.0), 2.6), w = n1 * 0.55 + n2 * 0.45; vec3 deep = mix(vec3(0.03, 0.035, 0.13), vec3(0.02, 0.12, 0.2), smoothstep(20.0, 14.0, d) * 0.8); vec3 c = mix(deep, s * 0.92, fr); c = mix(c, c * 0.62, smoothstep(0.5, 0.47, w) * 0.5 * (1.0 - f)); c += s * smoothstep(0.62, 0.66, w) * 0.16;
      vec2 gq = vec2(atan(p.x, p.y) * 190.0, log(dist) * 34.0); float gn = vn(gq + vec2(0.0, uT * 1.1)) * 0.55 + vn(gq * 2.1 - vec2(uT * 0.7, uT * 1.6)) * 0.45; float gl = smoothstep(0.93, 1.0, az) * smoothstep(0.6, 0.68, gn + 0.16 * smoothstep(0.97, 1.0, az)); c += uSunC * gl * (0.42 + 0.6 * f) * smoothstep(5.0, 14.0, d); c += vec3(1.0, 0.5, 0.24) * smoothstep(0.9, 1.0, az) * 0.22 * smoothstep(0.35, 0.6, w);
      float n = vn(p * 1.5 + vec2(uT * 0.16, 0.0)) * 0.6 + vn(p * 4.1 - vec2(0.0, uT * 0.22)) * 0.4, a = atan(p.x, p.y), e = d - 14.25 - 0.35 * sin(uT * 0.8 + a * 3.0) - uKick * 1.8; float o = foam(e, p, n); for (int i = 0; i < 12; i++) { float g = length(p - uRk[i].xy) - uRk[i].z; if (g < 3.4) o = max(o, foam(g, p, n)); }
      o = max(o, smoothstep(0.7, 0.73, w + n3 * 0.1) * smoothstep(60.0, 20.0, dist) * 0.5); c = mix(c, mix(vec3(0.98, 0.72, 0.62), vec3(1.0, 0.9, 0.82), n), o * 0.88); gl_FragColor = vec4(c, 1.0);`,
        l,
        { transparent: !0, depthWrite: !1 },
      ),
    );
  ((c.rotation.x = -PI / 2), (c.position.y = -0.4), (c.renderOrder = -5), i.add(c));
  let h = new Atlas(2048),
    f = { top: "#b98a80", mid: "#7f6678", low: "#54435f", wet: "#30263f", hi: "#f0b498", dk: "#2a1c36" },
    p = {
      rock: rockTex(h, e, { ...f, moss: "#4a6450", foam: "#e8d0cc" }, 560, 560),
      rock2: rockTex(h, e, { ...f, top: "#a88088", mid: "#6e5a76", moss: "#566a4c", my: 0.7 }, 560, 560),
      red: vermilionTex(h, e, { weed: "#44604c" }),
      black: woodTex(h, e, "#3a3050", { hi: "#c78a90", dk: "#1c1630" }),
      gold: goldTex(h),
      rope: ropeTex(h, e),
      paper: paperTex(h),
      pine: pineTex(h, e, { hi: "#a8a468", c: "#4a7058", dk: "#22364a" }),
      bark: barkTex(h, e),
    },
    d = inkMat(n, null),
    v = { ln: "#24172e", st: [0.52, 0.42, 0.7], lw: 1 },
    m = new Builder();
  for (let P = 0; P < 44; P++) {
    let z = (P / 44) * TAU + e() * 0.1,
      L = ARENA_R + 0.95 + e() * 1.2,
      I = cos(z) > 0.5 ? 1.2 : 0.85,
      N = (0.45 + e() ** 1.6 * 1) * I;
    (rock(m, e, sin(z) * L, -0.32, cos(z) * L, N, 0.7 + e() * 0.5, P % 2 ? p.rock : p.rock2, { n: 10, m: 15, f: v }),
      P % 3 === 0 && rock(m, e, sin(z + 0.07) * (L + 0.7), -0.4, cos(z + 0.07) * (L + 0.7), N * 0.6, 0.7, p.rock, { n: 8, m: 12, f: v }));
  }
  for (let [P, z, L] of [
    [0.86, 2.1, 1.25],
    [1.02, 1.5, 0.9],
    [-0.98, 1.9, 1.5],
    [-1.16, 1.4, 0.8],
    [2.5, 1.8, 0.9],
    [-2.3, 2, 1.1],
    [1.9, 1.6, 0.8],
  ])
    rock(m, e, sin(P) * (ARENA_R + 3), -0.5, cos(P) * (ARENA_R + 3), z, L, P > 0 ? p.rock : p.rock2, { n: 14, m: 22, k: 14, f: v });
  for (let [P, z, L, I, N] of X5) {
    let D = { n: 18, m: 26, k: 16, uv: (B) => 1 - (0.05 + B * 0.93), f: { ...v, lw: 1.3 } };
    (rock(m, e, P, -0.9, z, L, I, p.rock, D),
      rock(m, e, P + L * 0.8, -0.9, z + L * 0.3, L * 0.5, I * 0.7, p.rock2, D),
      rock(m, e, P - L * 0.75, -0.9, z - L * 0.4, L * 0.42, I * 0.5, p.rock2, D));
    for (let B = 0; B < N; B++)
      pine(m, e, P + (B - N * 0.5 + 0.3) * L * 0.55, -0.9 + L * I * 0.78, z + (e() - 0.5) * L * 0.3, L * (0.34 + e() * 0.1), p, 0.5);
  }
  let g = [-15.4, 3.6, 34.6],
    _ = [-19.6, 1.35, 33.2];
  ropeTwist(m, sag(g, _, 0.9), (P) => 0.2 + 0.07 * sin(PI * P), 9, { r: p.rope, ln: "#5a3418", st: [0.62, 0.42, 0.5] });
  for (let P of [0.3, 0.55, 0.8]) {
    let z = sag(g, _, 0.9)[Math.round(P * 24)];
    tassel(m, z[0], z[1] - 0.15, z[2], 0.5, { r: p.rope, ln: "#5a3418", st: [0.62, 0.42, 0.5] });
  }
  let b = new Builder(),
    S = new Group();
  torii(b, 13, 13, 0.85, p, { foot: !1 });
  let M = sag([-6.1, 9.3, 0.95], [6.1, 9.3, 0.95], 1.5);
  ropeTwist(b, M, (P) => 0.24 + 0.42 * sin(PI * P) ** 0.8, 8, { r: p.rope, ln: "#5a3418", st: [0.62, 0.42, 0.5] });
  let y = { r: p.rope, ln: "#5a3418", st: [0.62, 0.42, 0.5] };
  for (let P of [4, 12, 20]) tassel(b, M[P][0], M[P][1] - 0.45, M[P][2], P === 12 ? 1.05 : 0.85, y);
  for (let P of [2, 8, 16, 22])
    shide(b, M[P][0], M[P][1] - 0.3, M[P][2] + 0.12, 1.15, 0, { r: p.paper, ln: "#6a4a60", st: [0.95, 0.74, 0.74], w: (z, L) => L * 0.2 });
  let x = h.texture();
  ((d.t.map = x), addMesh(m, d, i), S.position.set(2.5, -2.4, 34), S.rotation.set(-0.03, 0.1, 0.05), i.add(S));
  let A = addMesh(b, d, S, { shadow: !1 });
  (S.updateMatrixWorld(), q5(A.geometry, x, S, -0.4, s));
  let E = 9,
    w = new InstancedGeometry();
  (w.setAttribute(
    "position",
    new Float32Attr(
      [0, 0, 0.34, 0, 0, -0.3, 0.62, 0, 0.1, 0.62, 0, -0.16, 1.45, 0, -0.26, 0, 0, 0.34, 0, 0, -0.3, -0.62, 0, 0.1, -0.62, 0, -0.16, -1.45, 0, -0.26],
      3,
    ),
  ),
    w.setIndex([0, 2, 1, 1, 2, 3, 2, 4, 3, 5, 6, 7, 6, 8, 7, 7, 8, 9]));
  let T = new Float32Array(E * 4);
  for (let P = 0; P < E; P++) T.set([9 + e() * 16, 9 + e() * 7, e() * 6.28, e() * 9], P * 4);
  (w.setAttribute("o", new InstancedAttr(T, 4)), (w.instanceCount = E));
  let R = new Mesh(
    w,
    new ShaderMaterial({
      side: DoubleSide,
      uniforms: { uT: s },
      vertexShader:
        "attribute vec4 o; uniform float uT; varying float k; void main(){ float s = o.x > 16.0 ? -1.0 : 1.0, a = o.z + uT * 0.24 * s, g = mix(0.2, 1.0, smoothstep(-0.2, 0.3, sin(uT * 0.5 + o.w))), f = sin(uT * 8.0 + o.w * 3.0) * g, x = abs(position.x), c = cos(a), n = sin(a); vec3 p = position; p.y = x * (0.2 + f * 0.42) - x * x * 0.15 * (1.0 + f) + p.x * -0.3 * s; vec2 h = vec2(c, -n) * s; vec3 q = vec3(h.y, 0.0, -h.x) * p.x + vec3(h.x, 0.0, h.y) * p.z + vec3(0.0, p.y, 0.0); k = x * 0.6 + 0.2 * f; gl_Position = projectionMatrix * viewMatrix * vec4(q * 0.55 + vec3(4.0 + n * o.x, o.y + sin(uT * 0.7 + o.w), 42.0 + c * o.x * 0.7), 1.0); }",
      fragmentShader: `varying float k; void main(){ gl_FragColor = vec4(mix(vec3(0.86, 0.5, 0.46), vec3(0.1, 0.03, 0.09), smoothstep(0.2, 0.7, k)), 1.0);
#include <colorspace_fragment>
}`,
    }),
  );
  ((R.frustumCulled = !1), i.add(R));
  let C = 0;
  return {
    sky: r,
    ...o,
    fog: ["#d06a6c", 60, 260],
    S: n,
    dust: "#c9a9a4",
    ember: "#ffcf9a",
    kick: (P) => {
      l.uKick.value = max(l.uKick.value, P);
    },
    update(P, z) {
      if (((s.value = z), (n.uTm.value = z), (l.uKick.value *= Math.exp(-P * 1.6)), (C -= P), C < 0 && this.fx)) {
        C = 0.5 + Math.random() * 1.2;
        let L = Math.random() * TAU,
          I = ARENA_R + 1.5;
        this.fx.splash(sin(L) * I, -0.2, cos(L) * I, 1 + Math.random() * 0.6, sin(L), cos(L));
      }
    },
  };
}
