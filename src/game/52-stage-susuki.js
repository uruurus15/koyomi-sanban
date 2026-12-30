var jw = [-0.1, 0.3, 1],
  Rc = ARENA_R + 1.6,
  Cc = [0.75, -0.75, 2.4, -2.4].map((i) => [sin(i) * (ARENA_R + 1.5), cos(i) * (ARENA_R + 1.5), i]);
function Qw(i, t) {
  let [e, n] = canvas2(i),
    s = i / (Rc * 2),
    r = (h) => (h + Rc) * s,
    o = s / 135;
  ((n.fillStyle = "#4d5166"), n.fillRect(0, 0, i, i));
  let a = (h) => {
      let f = t() * TAU,
        p = t() ** h * Rc;
      return [cos(f) * p, sin(f) * p, p, f];
    },
    u = (h, f) => 0.5 + sin(h * 0.22 + 1) * 0.6 + cos(f * 0.27 - h * 0.1) * 0.7;
  for (let h = 0; h < 1500; h++) {
    let [f, p] = a(0.5),
      d = u(f, p),
      v = (0.5 + t() * 1.7) * s,
      m = (10 + t() * 60) * o;
    taper(
      n,
      wobbly(t, [r(f), r(p)], [r(f) + cos(d) * v, r(p) + sin(d) * v], 6, 20 * o),
      m,
      ["#5b5f76", "#434760", "#686b7e", "#50556c", "#5e5c70", "#3e4259"][(t() * 6) | 0] + "5c",
    );
  }
  for (let h = 0; h < 900; h++) {
    let [f, p] = a(0.5),
      d = u(f, p) + (t() - 0.5) * 0.3,
      v = (0.2 + t() * 0.6) * s;
    taper(
      n,
      wobbly(t, [r(f), r(p)], [r(f) + cos(d) * v, r(p) + sin(d) * v], 4, 8 * o),
      (2 + t() * 6) * o,
      (t() < 0.5 ? "#8b8fa4" : "#2f334c") + "66",
    );
  }
  for (let h = 0; h < 60; h++) {
    let [f, p] = a(0.5);
    cracks(n, t, r(f), r(p), t() * 6.28, (50 + t() * 110) * o, (1.6 + t() * 2.4) * o, "#2b2f48b0", "#8a90a870");
  }
  for (let h = 0; h < 340; h++) {
    let [f, p] = a(0.5),
      d = r(f),
      v = r(p),
      m = (3 + t() ** 3 * 19) * o,
      g = t() * 3;
    ((n.fillStyle = "#23263c9a"),
      n.beginPath(),
      n.ellipse(d, v - m * 0.5, m * 1.2, m * 0.85, g, 0, 7),
      n.fill(),
      (n.fillStyle = mixHex("#72778e", "#565a72", t())),
      n.beginPath(),
      n.ellipse(d, v, m, m * 0.76, g, 0, 7),
      n.fill(),
      line(n, "#262a42", 1.7 * o),
      (n.fillStyle = "#b4bcd4a8"),
      n.beginPath(),
      n.ellipse(d, v + m * 0.28, m * 0.6, m * 0.24, g, 0, 7),
      n.fill());
  }
  let l = (h, f, p, d) => {
    ((n.fillStyle = "#22263e66"), n.beginPath(), n.ellipse(h, f - p * 0.12, p * 0.62, p * 0.5, 0, 0, 7), n.fill());
    for (let v = 0; v < 3; v++)
      for (let m = 0; m < d; m++) {
        let g = t() * TAU,
          _ = p * (0.55 + t() * 0.6) * (1 - v * 0.2),
          b = g + (t() - 0.5) * 0.7;
        taper(
          n,
          [
            [h, f],
            [h + cos(g) * _ * 0.5, f + sin(g) * _ * 0.5],
            [h + cos(b) * _, f + sin(b) * _],
          ],
          (S) => (1 - S) * 6 * o + 1,
          [
            ["#2f3d4c", "#36464e"],
            ["#4c6062", "#566a64"],
            ["#8a9c8c", "#a5ae98"],
          ][v][m % 2] + "e0",
        );
      }
  };
  for (let h = 0; h < 420; h++) {
    let [f, p, d] = a(0.42),
      v = d / Rc;
    t() > 0.05 + v ** 5 * 1.3 || l(r(f), r(p), (26 + t() * 44) * o * (0.6 + v * 0.5), 9 + ((t() * 6) | 0));
  }
  for (let h = 0; h < 120; h++) {
    let [f, p] = a(0.5),
      d = r(f),
      v = r(p),
      m = t() * TAU,
      g = (18 + t() * 34) * o,
      _ = ["#b9b6cc", "#a09fbc", "#cfcad4"][h % 3];
    n.lineCap = "round";
    for (let b = 0; b < 22; b++) {
      let S = t(),
        M = d + cos(m + S * 0.5) * g * S,
        y = v + sin(m + S * 0.5) * g * S,
        x = m + (t() - 0.5) * 1.5,
        A = g * (0.14 + t() * 0.3) * (1 - S * 0.6);
      ((n.strokeStyle = _ + "88"), (n.lineWidth = 1.7 * o), n.beginPath(), n.moveTo(M, y), n.lineTo(M + cos(x) * A, y + sin(x) * A), n.stroke());
    }
  }
  for (let h = 0; h < 130; h++) {
    let [f, p] = a(0.5),
      d = r(f),
      v = r(p),
      m = t() * TAU,
      g = (9 + t() * 10) * o;
    ((n.fillStyle = "#1e223866"),
      n.beginPath(),
      n.ellipse(d, v - 3 * o, g, g * 0.4, m, 0, 7),
      n.fill(),
      (n.fillStyle = ["#8a5a52", "#93704e", "#6e4a58"][h % 3]),
      n.beginPath(),
      n.ellipse(d, v, g, g * 0.42, m, 0, 7),
      n.fill(),
      (n.strokeStyle = "#c09a7488"),
      (n.lineWidth = 1.4 * o),
      n.beginPath(),
      n.moveTo(d - cos(m) * g, v - sin(m) * g),
      n.lineTo(d + cos(m) * g, v + sin(m) * g),
      n.stroke());
  }
  let c = n.createRadialGradient(i / 2, i / 2, i * 0.4, i / 2, i / 2, i * 0.5);
  return (c.addColorStop(0, "#1a204000"), c.addColorStop(1, "#1a2040b0"), (n.fillStyle = c), n.fillRect(0, 0, i, i), canvasTex(e, { an: 16 }));
}
var tT = (i) =>
  tileTex(1024, i, (t, e) => {
    let n = (s, r) => {
      let o = Math.round(128 + s),
        a = (u) => clamp(Math.round(u), 0, 255).toString(16).padStart(2, "0");
      return "#" + a(o) + a(o) + a(o + (s < 0 ? 6 : 0)) + a(r * 255);
    };
    for (let s = 0; s < 520; s++) {
      let r = 30 + i() * 110,
        o = i() * 6.28,
        a = (i() < 0.5 ? -1 : 1) * (8 + i() * 24);
      t(i() * e, i() * e, r, (u) =>
        taper(
          u,
          [
            [0, 0],
            [cos(o) * r * 0.5 + 5, sin(o) * r * 0.5],
            [cos(o) * r, sin(o) * r],
          ],
          4 + (s % 13),
          n(a, 0.5),
        ),
      );
    }
    for (let s = 0; s < 1500; s++) {
      let r = 1.4 + i() * i() * 7;
      t(i() * e, i() * e, 14, (o) => {
        ((o.fillStyle = n(-52, 0.55)),
          o.beginPath(),
          o.ellipse(0, -r * 0.4, r, r * 0.8, s, 0, 7),
          o.fill(),
          (o.fillStyle = n(26 + (s % 5) * 9, 0.75)),
          o.beginPath(),
          o.ellipse(0, 0, r * 0.86, r * 0.62, s, 0, 7),
          o.fill());
      });
    }
  });
function eT(i, t, e, n) {
  panorama(
    i,
    t,
    -1.5,
    25,
    (s, r, o, a, u, l) => {
      let c = (m, g) => {
          for (let _ of [0, r, -r]) (s.save(), s.translate(_, 0), g(a(m)), s.restore());
        },
        f = (m) => {
          let g = ((m - -5.7 + 540) % 360) - 180;
          return [g > 0 ? -1 : 1, abs(g) / 180];
        };
      for (let [m, g, _, b] of [
        [34, 3.4, 40, 9],
        [84, 2.6, 52, 14],
        [140, 3, 42, 10],
        [196, 2.4, 60, 15],
        [250, 3, 46, 11],
        [306, 3.2, 40, 10],
        [336, 3, 24, 5],
      ]) {
        let [S, M] = f(m),
          y = [mixHex("#e6ecff", "#a9b9ec", M), mixHex("#8fa2dc", "#6678b8", M), mixHex("#36467f", "#26346a", M)];
        c(m, (x) => {
          let A = rng((m * 11) | 0);
          (cumulus(s, A, x - l * _ * 0.2, u(g), l * _ * 0.7, l * b * 0.55, y, S, 0.2 - M),
            cumulus(s, A, x, u(g - 0.4), l * _ * 0.62, l * b, y, S, 0.2 - M),
            cumulus(s, A, x + l * _ * 0.26, u(g - 0.5), l * _ * 0.55, l * b * 0.42, y, S, 0.2 - M));
        });
      }
      fadeDown(s, r, u(9), u(1), "#4c5c98", 0.9);
      let p = (m, g, _, b, S, M, y) => {
        let A = [];
        for (let E = 0; E <= 720; E++) {
          let w = (E / 720) * TAU,
            T = 0;
          for (let [R, C, P] of S) T += C * (0.5 + 0.5 * sin(w * R + P + M));
          ((T = b * T + (y ? 0.12 * abs(sin(E * 2.399 + M)) + 0.16 * abs(sin(E * 1.1)) : 0)), A.push([(E / 720) * r, u(T), T]));
        }
        ((s.fillStyle = lgrad(s, 0, u(b * 1.1), 0, u(-1), 0, m, 1, g)), s.beginPath(), s.moveTo(0, o));
        for (let E of A) s.lineTo(E[0], E[1]);
        return (
          s.lineTo(r, o),
          s.fill(),
          (s.strokeStyle = _),
          (s.lineWidth = l * 0.05),
          s.beginPath(),
          A.forEach((E, w) => (w && A[w][1] < A[w - 1][1] + l * 0.02 ? s.lineTo(E[0], E[1]) : s.moveTo(E[0], E[1]))),
          s.stroke(),
          A
        );
      };
      (c(152, (m) => {
        let g = u(1),
          _ = u(12),
          b = l * 26;
        ((s.fillStyle = lgrad(s, 0, _, 0, g, 0, "#5368a8", 1, "#4a5c98")),
          s.beginPath(),
          s.moveTo(m - b, g),
          s.quadraticCurveTo(m - b * 0.36, lerp(g, _, 0.42), m - l * 1.5, _),
          s.lineTo(m - l * 0.6, _ + l * 0.25),
          s.lineTo(m + l * 0.3, _ - l * 0.05),
          s.lineTo(m + l * 1.5, _ + l * 0.1),
          s.quadraticCurveTo(m + b * 0.36, lerp(g, _, 0.42), m + b, g),
          s.fill(),
          (s.fillStyle = "#c8d4fa"),
          s.beginPath(),
          s.moveTo(m - l * 1.5, _),
          s.lineTo(m - l * 0.6, _ + l * 0.25),
          s.lineTo(m + l * 0.3, _ - l * 0.05),
          s.lineTo(m + l * 1.5, _ + l * 0.1));
        let S = [
          [3.2, 2.6],
          [2.6, 3.6],
          [1.9, 2.4],
          [1.1, 3.9],
          [0.3, 2.3],
          [-0.6, 3.7],
          [-1.5, 2.2],
          [-2.3, 3.4],
          [-3.2, 2.5],
        ];
        for (let [M, y] of S) s.lineTo(m + M * l, _ + y * l);
        s.fill();
      }),
        p(
          "#46589a",
          "#5a6cac",
          "#8ba0e060",
          6.5,
          [
            [3, 0.42, 0],
            [7, 0.3, 1],
            [13, 0.16, 2],
            [29, 0.08, 0],
          ],
          0.6,
        ),
        fadeDown(s, r, u(5), u(0), "#6f82c0", 0.75),
        p(
          "#33447e",
          "#4c5e9c",
          "#7f96dc70",
          4.6,
          [
            [4, 0.4, 2],
            [9, 0.3, 0],
            [17, 0.18, 1],
            [41, 0.08, 3],
          ],
          2.2,
        ),
        fadeDown(s, r, u(3.2), u(-0.4), "#6679b8", 0.8));
      let d = (m, g, _, b, S) => {
          ((s.fillStyle = S),
            s.beginPath(),
            s.moveTo(m - _, g),
            s.quadraticCurveTo(m - _ * 0.62, g - b * 0.3, m - _ * 0.5, g - b),
            s.lineTo(m + _ * 0.5, g - b),
            s.quadraticCurveTo(m + _ * 0.62, g - b * 0.3, m + _, g),
            s.quadraticCurveTo(m, g - b * 0.22, m - _, g),
            s.fill());
        },
        v = (m, g, _) => {
          ((s.fillStyle = "#ffd890"), s.fillRect(m - _ / 2, g - _ * 0.7, _, _ * 1.4));
        };
      (c(-47, (m) => {
        let g = l * 0.62,
          _ = u(2.6);
        ((s.fillStyle = "#26346a"),
          s.beginPath(),
          s.moveTo(m - 13 * g, u(-1)),
          s.quadraticCurveTo(m - 6 * g, _ + g, m - 3.6 * g, _),
          s.lineTo(m + 3.8 * g, _),
          s.quadraticCurveTo(m + 7 * g, _ + g, m + 14 * g, u(-1)),
          s.fill());
        let b = _,
          S = 2.7 * g;
        for (let M = 0; M < 4; M++) {
          let y = 1.05 * g;
          ((s.fillStyle = "#3f528f"), s.fillRect(m - S * 0.72, b - y, S * 1.44, y));
          for (let x = -1; x <= 1; x++) (M + x) % 2 === 0 && v(m + x * S * 0.42, b - y * 0.45, g * 0.24);
          (d(m, b - y, S, 0.7 * g, "#1f2b5c"), (b -= y + 0.52 * g), (S *= 0.77));
        }
        ((s.strokeStyle = "#1f2b5c"),
          (s.lineWidth = g * 0.12),
          s.beginPath(),
          s.moveTo(m, b),
          s.lineTo(m, b - g * 0.6),
          s.stroke(),
          (s.fillStyle = "#3a4c88"),
          s.fillRect(m + 4.6 * g, _ - g * 0.2, 1.8 * g, g * 1.2),
          d(m + 5.5 * g, _ - g * 0.2, 1.5 * g, 0.6 * g, "#1f2b5c"),
          v(m + 5.5 * g, _ + g * 0.4, g * 0.24));
      }),
        c(66, (m) => {
          let g = l * 0.55,
            b = u(1.8),
            S = 2 * g;
          for (let M = 0; M < 5; M++)
            ((s.fillStyle = "#3a4a86"),
              s.fillRect(m - S * 0.5, b - 0.9 * g, S, 0.9 * g),
              M % 2 === 0 && v(m, b - 0.42 * g, g * 0.26),
              d(m, b - 0.8 * g, S * 1.15, 0.62 * g, "#1d2858"),
              (b -= 1.28 * g),
              (S *= 0.9));
          ((s.strokeStyle = "#1d2858"), (s.lineWidth = g * 0.13), s.beginPath(), s.moveTo(m, b + g * 0.3), s.lineTo(m, b - 1.9 * g), s.stroke());
          for (let M = 0; M < 5; M++)
            ((s.lineWidth = g * 0.1),
              s.beginPath(),
              s.moveTo(m - g * 0.26, b - M * 0.26 * g - g * 0.3),
              s.lineTo(m + g * 0.26, b - M * 0.26 * g - g * 0.3),
              s.stroke());
        }),
        p(
          "#222e60",
          "#34437c",
          "#6a82c880",
          2.4,
          [
            [5, 0.4, 1],
            [11, 0.3, 3],
            [23, 0.2, 0],
          ],
          4.1,
          1,
        ),
        fadeDown(s, r, u(1.6), u(-1.2), "#5668a8", 0.85));
    },
    { fl: n },
  );
}
function iT(i) {
  let [e, n] = canvas2(2048, 512);
  n.lineCap = "round";
  for (let r = 0; r < 4; r++) {
    (n.save(), n.beginPath(), n.rect(r * 512 + 3, 0, 506, 512), n.clip(), n.translate(r * 512, 0));
    let o = 512 / 2;
    for (let u = 0; u < 26; u++) {
      let l = (i() - 0.5) * 2,
        c = o + (i() - 0.5) * 40,
        h = 512 * (0.32 + i() * 0.34),
        f = [];
      for (let p = 0; p <= 8; p++) {
        let d = p / 8;
        f.push([c + l * 512 * 0.34 * d ** 1.7, 512 - h * (1.5 * d - 0.62 * d * d * (0.5 + abs(l)))]);
      }
      taper(n, f, (p) => 8.5 * (1 - p) ** 0.7 + 0.8, ["#3c4a58", "#4c5c66", "#61716f", "#7f8d80"][u % 4]);
    }
    let a = 4 + (r % 2) + ((i() * 2) | 0);
    for (let u = 0; u < a; u++) {
      let l = o + (i() - 0.5) * 26,
        c = u % 2 ? 1 : -1,
        h = o + c * 512 * (0.05 + i() * 0.3) + (i() - 0.5) * 30,
        f = 512 * (0.04 + i() * 0.3),
        p = (v) => [(1 - v) ** 2 * l + 2 * v * (1 - v) * l + v * v * h, (1 - v) ** 2 * 512 + 2 * v * (1 - v) * 512 * 0.45 + v * v * f],
        d = [];
      for (let v = 0; v <= 14; v++) d.push(p(v / 14));
      taper(n, d, (v) => 4.6 - v * 2.6, "#8d927e");
      for (let [v, m, g, _] of [
        ["#6a6896", 80, 3.6, 0],
        ["#aca6c4", 90, 2.8, 1],
        ["#e6dfd8", 70, 2.2, 2],
        ["#ffffff", 22, 1.7, 3],
      ])
        for (let b = 0; b < m; b++) {
          let S = 1 - i() ** 0.8 * 0.4,
            [M, y] = p(S),
            x = (1 - S) / 0.4,
            A = 512 * (0.018 + 0.058 * sin(PI * clamp(0.12 + x * 0.8))) * (0.7 + i() * 0.6),
            E = i() < 0.72 ? c : -c,
            w = M + E * A * (0.75 + i() * 0.5),
            T = y + A * (0.5 + i() * 0.75) - (E !== c ? A * 0.5 : 0);
          ((n.strokeStyle = v),
            (n.globalAlpha = _ === 3 ? 0.9 : 0.85),
            (n.lineWidth = g),
            n.beginPath(),
            n.moveTo(M, y),
            n.quadraticCurveTo(M + E * A * 0.62, y - A * 0.12, w - (_ ? 3 * E : 0), T - _ * 3),
            n.stroke());
        }
      n.globalAlpha = 1;
    }
    n.restore();
  }
  return canvasTex(e);
}
function stageSusuki(i, t) {
  let e = rng(77),
    n = inkUniforms({ sun: 1, rim: "#9fc0ff", rimK: 0.75, line: 0.018 }),
    s = uni(0),
    r = makeSky(i, {
      top: "#070b22",
      mid: "#1b2a5a",
      low: "#51619a",
      sun: jw,
      sunC: "#fff6da",
      sunR: 0.165,
      glow: "#7f9ae6",
      gk: 0.5,
      cloud: "#8291c4",
      cloud2: "#1c264f",
      ck: 0.62,
      star: 1,
      starR: 0.13,
      moon: 1,
      speed: 0.01,
    }),
    o = makeLights(i, { sunC: "#cfdcff", sunI: 2.5, pos: [-4, 15, 14], hs: "#7f92dc", hg: "#3a3a5a", hi: 1.45 }, t);
  eT(i, t > 1 ? 8192 : 4096, rng(5), r.uFl);
  let a = uni(Cc.map((I) => new Vector2(I[0], I[1]))),
    u =
      "vec3 lamps(vec2 p){ float s = 0.0; for (int i = 0; i < 4; i++) { float d = length(p - uL[i]); s += 1.0 / (1.0 + d * d * 0.55) * (0.88 + 0.12 * sin(uT * 7.0 + float(i) * 2.0) * sin(uT * 4.3 + float(i))); } return vec3(1.0, 0.52, 0.17) * s; }",
    l = {
      tile: tT(e),
      ts: 3.3,
      tk: 0.8,
      uni: { uT: s, uL: a },
      pars: `uniform float uT; uniform vec2 uL[4]; ${u}`,
      base: "diffuseColor.rgb *= 0.8 + 0.34 * smoothstep(0.34, 0.66, fbm(p * 0.075 + vec2(uT * 0.025, uT * 0.012)));",
      post: "gl_FragColor.rgb += diffuseColor.rgb * lamps(vWp.xz) * 1.5;",
    };
  makeGround(i, { r: Rc, map: Qw(t > 1 ? 4096 : 2048, e), ...l });
  let c = new Mesh(new RingGeometry(Rc - 0.1, 240, 64, 6), new LambertMaterial({ color: "#2c3458" }));
  ((c.rotation.x = -PI / 2), (c.position.y = -0.03), i.add(c));
  let h = t > 1 ? 2900 : t ? 2e3 : 1100,
    f = new InstancedGeometry(),
    p = [],
    d = [],
    v = [];
  for (let I of [0.4, 1.97]) {
    let N = p.length / 3;
    for (let D of [0, 0.35, 0.7, 1]) for (let B of [-0.5, 0.5]) (p.push(B * cos(I), D, B * sin(I)), d.push(B + 0.5, D));
    for (let D = 0; D < 3; D++) v.push(N + D * 2, N + D * 2 + 1, N + D * 2 + 2, N + D * 2 + 1, N + D * 2 + 3, N + D * 2 + 2);
  }
  (f.setAttribute("position", new Float32Attr(p, 3)), f.setAttribute("uv", new Float32Attr(d, 2)), f.setIndex(v));
  let m = new Float32Array(h * 4),
    g = new Float32Array(h),
    _ = 0,
    b = [];
  for (; b.length < h;) {
    let I = e() * TAU,
      N = ARENA_R + 1.3 + e() ** 2.1 * 62;
    Cc.some((D) => hypot(sin(I) * N - D[0], cos(I) * N - D[1]) < 1.1) || b.push([N, I]);
  }
  b.sort((I, N) => N[0] - I[0]);
  for (let [I, N] of b) {
    let D = (1.9 + e() * 1.5) * (I < ARENA_R + 3 ? 0.66 : 1) * (1 + (I - ARENA_R) * 0.011);
    (m.set([sin(N) * I, cos(N) * I, e() * 6.28, D], _ * 4), (g[_++] = (e() * 4) | 0));
  }
  (f.setAttribute("off", new InstancedAttr(m, 4)), f.setAttribute("pk", new InstancedAttr(g, 1)), (f.instanceCount = h));
  let S = { uT: s, uL: a, map: uni(iT(e)), uPush: uni(new Vector4(0, 0, 0, 0)), uFog: uni(col("#5164a4")), uMn: r.uSun },
    M = new Mesh(
      f,
      new ShaderMaterial({
        side: DoubleSide,
        alphaToCoverage: !0,
        uniforms: S,
        vertexShader: `attribute vec4 off; attribute float pk; uniform float uT; uniform vec4 uPush; varying vec2 vUv; varying vec3 vW; varying float vD, vG, vT; ${GLSL_NOISE} void main(){ vUv = vec2((uv.x + pk) * 0.25, uv.y); vT = 0.72 + 0.5 * fract(off.z * 7.3); float c = cos(off.z), s = sin(off.z), h = off.w; vec3 p = position; p.xz = vec2(p.x * c - p.z * s, p.x * s + p.z * c) * h * 0.92; p.y *= h; float g = smoothstep(0.25, 0.75, vn(off.xy * 0.09 - vec2(uT * 0.75, uT * 0.18))), k = uv.y * uv.y; float w = 0.16 + 0.75 * g + 0.09 * sin(uT * 3.1 + off.z * 4.0); p.x += w * k * h * 0.42; p.y -= w * w * k * 0.18 * h; vec2 d = off.xy - uPush.xy; float l = length(d); float q = uPush.w * smoothstep(3.5, 0.0, abs(l - uPush.z)); p.xz += d / max(l, 0.1) * q * k * 1.3; p.xz += off.xy; vG = g; vW = p; vec4 m = viewMatrix * vec4(p, 1.0); vD = -m.z; gl_Position = projectionMatrix * m; }`,
        fragmentShader: `uniform sampler2D map; uniform vec3 uFog, uMn; uniform float uT; uniform vec2 uL[4]; varying vec2 vUv; varying vec3 vW; varying float vD, vG, vT; ${u} void main(){ vec4 t = texture2D(map, vUv); float al = clamp((t.a - 0.4) / max(fwidth(t.a), 0.02) + 0.5, 0.0, 1.0); if (al < 0.1) discard; if (vD < 9.0) { vec2 q = floor(mod(gl_FragCoord.xy, 4.0)); float b = mod(q.x * 7.0 + q.y * 5.0 + q.x * q.y * 3.0, 16.0) / 16.0 + 0.03; if (b > smoothstep(5.0, 9.0, vD)) discard; } vec3 v = normalize(vW - cameraPosition); float lum = dot(t.rgb, vec3(0.33)), tip = smoothstep(0.16, 0.6, lum), back = pow(max(dot(v, uMn), 0.0), 5.0), y = vUv.y; vec3 c = t.rgb * mix(vec3(0.1, 0.13, 0.3), vec3(0.36, 0.44, 0.74), smoothstep(0.1, 0.95, y)) * (0.5 + 0.75 * vG) * vT; c += t.rgb * tip * tip * vec3(0.9, 0.9, 0.92) * (0.04 + 0.5 * back) * (0.35 + 0.9 * vG); c += t.rgb * lamps(vW.xz) * lamps(vW.xz) * 0.7 * (1.0 - y * 0.5); c = mix(c, uFog, smoothstep(20.0, 84.0, vD) * 0.82); gl_FragColor = vec4(c, al);${GLSL_CS}}`,
      }),
    );
  ((M.frustumCulled = !1), i.add(M));
  let y = new Atlas(2048),
    x = {
      st: stoneTex(y, e, { c: "#7f88a8", hi: "#c3cce6", dk: "#454c70", moss: "#56745f", w: 420, h: 420 }),
      glow: glowTex(y),
      wood: woodTex(y, e, "#5a4652", { hi: "#a08a92", dk: "#2a2036", h: 400 }),
      steel: woodTex(y, e, "#c3cee8", { hi: "#ffffff", dk: "#5d6b98" }),
      gold: goldTex(y),
      wrap: woodTex(y, e, "#43305c", { hi: "#8a72a8" }),
      bark: barkTex(y, e, { c: "#5a4c60", hi: "#a89cb8", dk: "#282238" }),
      pine: pineTex(y, e, { hi: "#7f9ab0", c: "#33566a", dk: "#141f3c" }),
      rope: ropeTex(y, e),
      red: woodTex(y, e, "#c23a48", { hi: "#ff8a86" }),
      F: [
        flagTex(y, e, "#a8323f", { crest: "moon" }),
        flagTex(y, e, "#d9d4e6", { band: "#4a3a70", crest: "tri" }),
        flagTex(y, e, "#3a4686", { crest: "ring" }),
      ],
    },
    A = inkMat(n, null),
    E = inkMat(n, null, { side: DoubleSide }),
    w = new Builder(),
    T = new Builder(),
    R = { ln: "#1c2038", st: [0.46, 0.46, 0.72] },
    C = { r: x.wood, ln: "#1c1428", st: [0.5, 0.44, 0.7] };
  for (let [I, N, D] of Cc) {
    let B = (H, W) => lathe(w, I, 0, N, H, { r: x.st, ...R, m: 6, a0: D + PI / 6, ...W });
    (B([
      [0.78, -0.1],
      [0.78, 0.16],
      [0.78, 0.16],
      [0.62, 0.2],
      [0.6, 0.34],
      [0.6, 0.34],
      [0.36, 0.46],
    ]),
      B(
        [
          [0.3, 0.44],
          [0.25, 0.6],
          [0.23, 1.02],
          [0.29, 1.06],
          [0.29, 1.14],
          [0.23, 1.18],
          [0.24, 1.42],
          [0.3, 1.52],
        ],
        { m: 14 },
      ),
      B([
        [0.3, 1.5],
        [0.6, 1.68],
        [0.64, 1.74],
        [0.64, 1.74],
        [0.64, 1.88],
        [0.64, 1.88],
        [0.44, 1.9],
      ]),
      lathe(
        w,
        I,
        0,
        N,
        [
          [0.36, 1.88],
          [0.36, 2.42],
        ],
        { r: x.glow, ln: "#6a3410", st: [1, 0.8, 0.5], m: 6, a0: D + PI / 6, b: 2.62 },
      ));
    for (let H = 0; H < 6; H++) {
      let W = D + PI / 6 + (H / 6) * TAU,
        Q = I + sin(W) * 0.38,
        V = N + cos(W) * 0.38;
      beam(
        w,
        [
          [Q, 1.88, V],
          [Q, 2.44, V],
        ],
        0.07,
        0.07,
        { r: x.st, ...R, up: [sin(W), 0, cos(W)], m: 8 },
      );
    }
    for (let H = 0; H < 6; H++) {
      let W = D + (H / 6) * TAU,
        Q = I + sin(W) * 0.33,
        V = N + cos(W) * 0.33;
      for (let Y of [1.98, 2.36])
        beam(
          w,
          [
            [Q - cos(W) * 0.2, Y, V + sin(W) * 0.2],
            [Q + cos(W) * 0.2, Y, V - sin(W) * 0.2],
          ],
          0.03,
          0.05,
          { r: x.st, ...R, m: 8 },
        );
    }
    (w.surf(
      24,
      6,
      (H, W) => {
        let Q = H * TAU + D + PI / 6,
          V = abs(((H * 6) % 1) - 0.5) * 2,
          Y = lerp(1, 0.16, W ** 0.8) * lerp(0.87, 1.04, V ** 3),
          st = 2.46 + 0.52 * W ** 1.5 + 0.2 * V ** 4 * (1 - W) ** 3;
        return [I + sin(Q) * Y, st, N + cos(Q) * Y];
      },
      { wrap: !0, r: x.st, ...R, uv: (H, W) => [abs(((H * 3) % 1) * 2 - 1), 1 - W * 0.7] },
    ),
      B(
        [
          [0.95, 2.47],
          [0.3, 2.42],
        ],
        { m: 24, flip: !0 },
      ),
      B(
        [
          [0.14, 2.94],
          [0.24, 3.02],
          [0.12, 3.08],
          [0.21, 3.2],
          [0.17, 3.34],
          [0, 3.52],
        ],
        { m: 12 },
      ));
  }
  for (let I = 0; I < 11; I++) {
    let N = (I / 11) * TAU + e() * 0.35,
      D = ARENA_R + 1.3 + e() * 2.2,
      B = sin(N) * D,
      H = cos(N) * D;
    if (Cc.some((bt) => hypot(B - bt[0], H - bt[1]) < 1.4)) continue;
    let W = 3.9 + e() * 1.7,
      Q = I % 4 === 3,
      V = e() * 0.9 - 0.45,
      Y = (e() - 0.5) * 0.34,
      st = (e() - 0.5) * 0.4;
    for (let bt of [w, T]) bt.at(B, 0, H, Y, V, st);
    if (
      (w.tube(
        [
          [0, -0.4, 0],
          [0, W * 0.5, 0],
          [0, Q ? W * 0.62 : W, 0],
        ],
        [
          [0.075, 0.075],
          [0.06, 0.06],
        ],
        { ...C, n: 6, m: 8 },
      ),
      Q)
    )
      w.tube(
        [
          [-0.06, W * 0.63, 0],
          [0.62, W * 0.4, 0.3],
          [1.3, W * 0.17, 0.6],
        ],
        [
          [0.055, 0.055],
          [0.05, 0.05],
        ],
        { ...C, n: 2, m: 7 },
      );
    else {
      (lathe(
        w,
        0,
        W,
        0,
        [
          [0.05, 0],
          [0.12, 0.08],
          [0.1, 0.18],
          [0, 0.26],
        ],
        { r: x.gold, ln: "#4a3018", st: [0.7, 0.5, 0.5], g: -0.8, m: 10 },
      ),
        w.tube(
          [
            [-0.12, W - 0.14, 0],
            [1.22, W - 0.1, 0],
          ],
          [
            [0.045, 0.045],
            [0.035, 0.035],
          ],
          { ...C, n: 3, m: 7 },
        ));
      let bt = Array.from({ length: 15 }, (Z, j) => 0.62 + 0.38 * e() - (j % 3 === 1 ? 0.18 : 0)),
        vt = W * 0.7,
        ot = e() * 6;
      T.surf(
        14,
        16,
        (Z, j) => {
          let lt = vt * lerp(1, bt[Math.round(Z * 14)], j ** 3);
          return [0.08 + Z * 1.08, W - 0.16 - j * lt, 0.1 * sin(j * 5 + Z * 3 + ot) * (0.3 + j)];
        },
        { r: x.F[I % 3], ln: "#14122a", st: [0.5, 0.48, 0.8], lw: 0, w: (Z, j) => 0.15 + Z * 0.55 + j * 0.4, uv: (Z, j) => [Z, j] },
      );
    }
    for (let bt of [w, T]) bt.off();
  }
  let P = { r: x.steel, ln: "#232c50", st: [0.5, 0.54, 0.82], g: -0.5 };
  for (let I = 0; I < 17; I++) {
    let N = e() * TAU,
      D = ARENA_R + 0.35 + e() * 1.6;
    Cc.some((B) => hypot(sin(N) * D - B[0], cos(N) * D - B[1]) < 1) ||
      (w.at(sin(N) * D, 0, cos(N) * D, (e() - 0.5) * 0.8, e() * 6, (e() - 0.5) * 0.8),
      I % 3 < 2
        ? (w.tube(
            [
              [0, -0.2, 0],
              [0.02, 0.5, 0],
              [0.1, 1.08, 0],
            ],
            [
              [0.055, 0.018],
              [0.055, 0.018],
              [0.05, 0.02],
            ],
            { ...P, n: 6, m: 8 },
          ),
          lathe(
            w,
            0.1,
            1.08,
            0,
            [
              [0, 0],
              [0.13, 0],
              [0.13, 0],
              [0.13, 0.035],
              [0.13, 0.035],
              [0, 0.04],
            ],
            { r: x.gold, ln: "#4a3018", st: [0.7, 0.5, 0.5], g: -0.8, m: 12 },
          ),
          w.tube(
            [
              [0.1, 1.1, 0],
              [0.14, 1.3, 0],
              [0.19, 1.52, 0],
            ],
            [
              [0.036, 0.045],
              [0.034, 0.042],
              [0.038, 0.046],
            ],
            { r: x.wrap, ln: "#140f26", st: [0.5, 0.45, 0.75], n: 5, m: 8 },
          ))
        : (w.tube(
            [
              [0, -0.3, 0],
              [0, 1.4, 0],
              [0.04, 2.9, 0],
            ],
            [
              [0.04, 0.04],
              [0.035, 0.035],
            ],
            { ...C, n: 4, m: 7 },
          ),
          w.tube(
            [
              [0.04, 2.86, 0],
              [0.045, 3.05, 0],
              [0.05, 3.42, 0],
            ],
            [
              [0.04, 0.03],
              [0.075, 0.02],
              [0, 0],
            ],
            { ...P, n: 6, m: 8 },
          ),
          lathe(
            w,
            0.04,
            2.76,
            0,
            [
              [0.045, 0],
              [0.06, 0.03],
              [0.06, 0.12],
              [0.04, 0.14],
            ],
            { r: x.red, ln: "#3a1020", st: [0.6, 0.4, 0.6], m: 9 },
          )),
      w.off());
  }
  for (let I = 0; I < 26; I++) {
    let N = e() * TAU + (I % 4) * 0.02,
      D = ARENA_R - 0.3 + e() * 2.2,
      B = 0.5 + e() * 0.3;
    (w.at(sin(N) * D, 0, cos(N) * D, B, 2.6 + e() * 0.6, 0),
      w.tube(
        [
          [0, -0.06, 0],
          [0, 0.82, 0],
        ],
        [
          [0.014, 0.014],
          [0.014, 0.014],
        ],
        { ...C, n: 2, m: 5, lw: 0.5 },
      ));
    for (let H of [0, PI / 2])
      w.surf(1, 1, (W, Q) => [cos(H) * (W - 0.5) * 0.11, 0.62 + Q * 0.18 + 0.03 * abs(W - 0.5), sin(H) * (W - 0.5) * 0.11], {
        r: x.F[1],
        ln: "#1c1428",
        st: [0.6, 0.6, 0.9],
        lw: 0,
        uv: (W, Q) => [0.2, 0.7 + Q * 0.1],
      });
    w.off();
  }
  w.at(sin(1.55) * (ARENA_R + 1.7), 0.72, cos(1.55) * (ARENA_R + 1.7), 0.3, 1.3, 0.12);
  {
    let I = [];
    for (let N = 0; N <= 20; N++) {
      let D = -0.4 + (N / 20) * 5.1;
      I.push([cos(D), sin(D), 0]);
    }
    beam(w, I, 0.1, 0.07, { ...C, up: [1, 0, 0], m: 10 });
    for (let N = 0; N < 8; N++) {
      let D = (N / 8) * TAU + 0.2;
      N !== 6 &&
        w.tube(
          [
            [cos(D) * 0.1, sin(D) * 0.1, 0],
            [cos(D) * 0.98, sin(D) * 0.98, 0],
          ],
          [
            [0.05, 0.05],
            [0.04, 0.04],
          ],
          { ...C, n: 2, m: 6 },
        );
    }
    w.surf(
      12,
      5,
      (N, D) => {
        let [B, H] = [
            [0, 0.16],
            [0.17, 0.16],
            [0.17, 0.16],
            [0.17, -0.16],
            [0.17, -0.16],
            [0, -0.16],
          ][Math.round(D * 5)],
          W = N * TAU;
        return [cos(W) * B, sin(W) * B, H];
      },
      { ...C, wrap: !0, flip: !0 },
    );
  }
  w.off();
  let z = (I, N, D, B, H) => {
    let W = [I],
      Q = I,
      V = N;
    for (let st = 0; st < 4; st++) {
      V = [V[0] + (e() - 0.5) * 0.55, V[1] + (e() - 0.42) * 0.4, V[2] + (e() - 0.5) * 0.4];
      let bt = hypot(...V);
      ((V = V.map((vt) => vt / bt)), (Q = Q.map((vt, ot) => vt + (V[ot] * D) / 4)), W.push(Q));
    }
    let Y = B * 0.62;
    if (
      (w.tube(
        W,
        [
          [B, B],
          [B * 0.8, B * 0.8],
          [Y, Y],
        ],
        { r: x.bark, ln: "#0e1026", st: [0.42, 0.42, 0.68], n: H ? 5 : 9, m: H > 1 ? 5 : 9, lw: H > 2 ? 0.5 : 1 },
      ),
      H < 4)
    )
      for (let st = 0; st < (H < 1 ? 4 : H < 3 ? 3 : 2); st++) {
        let bt = 2 + (st % 3),
          vt = e() * TAU;
        z(W[bt], [V[0] * 0.55 + cos(vt) * 0.75, V[1] * 0.5 + 0.18, V[2] * 0.5 + sin(vt) * 0.55], D * (0.6 + e() * 0.16), Y * 0.72, H + 1);
      }
  };
  z([-8.6, -0.3, 23], [0.22, 1, 0], 6.2, 0.62, 0);
  for (let I = 0; I < 5; I++) {
    let N = (I / 5) * TAU;
    w.tube(
      [
        [-8.6, 0.9, 23],
        [-8.6 + cos(N) * 0.7, 0.2, 23 + sin(N) * 0.7],
        [-8.6 + cos(N) * 1.7, -0.2, 23 + sin(N) * 1.7],
      ],
      [
        [0.36, 0.36],
        [0.24, 0.24],
        [0.06, 0.06],
      ],
      { r: x.bark, ln: "#0e1026", st: [0.42, 0.42, 0.68], n: 6, m: 7 },
    );
  }
  (pine(w, e, 21, -0.2, 14, 2.5, { ...x, pln: "#0b1230", pst: [0.4, 0.46, 0.76] }, 0.7),
    pine(w, e, -20, -0.2, -11, 2.2, { ...x, pln: "#0b1230", pst: [0.4, 0.46, 0.76] }, -0.6));
  for (let [I, N] of [
    [1.02, 1],
    [1.1, 0.78],
    [-2.02, 0.9],
  ]) {
    let D = ARENA_R + 1.15;
    (w.at(sin(I) * D, 0, cos(I) * D, 0, I + PI, 0, N),
      lathe(
        w,
        0,
        0,
        0,
        [
          [0.4, -0.05],
          [0.4, 0.12],
          [0.4, 0.12],
          [0.3, 0.16],
          [0.3, 0.16],
          [0.29, 0.5],
          [0.24, 0.78],
          [0.1, 0.9],
        ],
        { r: x.st, ...R, m: 16 },
      ),
      w.ball(0, 1.06, 0.01, 0.2, 0.22, 0.2, { r: x.st, ...R, n: 12, m: 16 }),
      w.surf(
        14,
        4,
        (B, H) => {
          let W = (B - 0.5) * 2.5,
            Q = lerp(0.13, 0.31, H ** 0.7);
          return [sin(W) * Q, 0.9 - H * 0.4 - 0.05 * sin(B * PI) * H, cos(W) * Q];
        },
        { r: x.red, ln: "#3a1020", st: [0.62, 0.42, 0.6], flip: !0 },
      ));
    for (let B of [-1, 1])
      w.tube(
        [
          [B * 0.045, 1.07, 0.198],
          [B * 0.08, 1.06, 0.192],
          [B * 0.115, 1.072, 0.176],
        ],
        [
          [0.005, 0.005],
          [0.008, 0.008],
          [0.004, 0.004],
        ],
        { r: x.wood, ln: "#1c2038", n: 4, m: 5, lw: 0 },
      );
    w.off();
  }
  let L = y.texture();
  ((A.t.map = E.t.map = L), addMesh(w, A, i), addMesh(T, E, i, { line: !1 }), E.gu.uWv.value.set(0.3, 0.42));
  for (let [I, N, D] of [
    [0.28, 0.5, 1],
    [0.95, 0.34, 1.6],
  ]) {
    let B = { uT: s, uA: uni(N), uS: uni(D), uC: uni(col("#8fa4e0")) },
      H = new Mesh(
        new RingGeometry(9, 70, 64, 8),
        new ShaderMaterial({
          transparent: !0,
          depthWrite: !1,
          uniforms: B,
          vertexShader:
            "varying vec3 vP; void main(){ vP = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }",
          fragmentShader: `uniform float uT, uA, uS; uniform vec3 uC; varying vec3 vP; ${GLSL_NOISE} void main(){ vec2 p = vP.xz * 0.1 * uS + vec2(uT * 0.05 * uS, uT * 0.013); float n = fbm(p + fbm(p * 2.0 + 3.0) * 0.7), d = length(vP.xz), e = length(vP - cameraPosition); float a = smoothstep(0.4, 0.78, n) * uA * smoothstep(9.5, 14.0, d) * smoothstep(3.0, 11.0, e) * smoothstep(70.0, 34.0, d); gl_FragColor = vec4(uC * a, a * 0.8);${GLSL_CS}}`,
          blending: CustomBlending,
          blendSrc: OneFactor,
          blendDst: OneMinusSrcAlpha,
        }),
      );
    ((H.rotation.x = -PI / 2), (H.position.y = I), (H.renderOrder = 2), i.add(H));
  }
  return {
    sky: r,
    ...o,
    fog: ["#3d4b84", 50, 240],
    S: n,
    dust: "#9aa3c4",
    ember: "#9fd0ff",
    lamps: Cc.map((I) => [I[0], 2.1, I[1]]),
    kick: (I, N = 0, D = 0) => {
      S.uPush.value.set(N, D, 2, I);
    },
    update(I, N) {
      ((s.value = N), (n.uTm.value = N));
      let D = S.uPush.value;
      ((D.z += I * 17), (D.w *= Math.exp(-I * 1.3)));
    },
  };
}
