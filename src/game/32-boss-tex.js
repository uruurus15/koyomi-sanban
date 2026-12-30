var Ew = (i, t, e) => i + (t - i) * e,
  Aw = new Color(),
  Cw = new Color(),
  mixHex = (i, t, e) => "#" + Aw.set(i).lerp(Cw.set(t), e).getHexString(),
  Km = (i, t) => {
    let e = 0;
    for (; e < i.length - 2 && i[e + 1][0] < t;) e++;
    let [n, s] = i[e],
      [r, o] = i[e + 1];
    return mixHex(s, o, min(1, max(0, (t - n) / (r - n))));
  };
function Zm(i, t, e, n, s, r, { dk: o = "#0b1e40", hi: a = "rgba(200,244,255,0.75)", o: u = 2.6 } = {}) {
  (i.beginPath(),
    i.moveTo(t - n * 0.5, e),
    i.bezierCurveTo(t - n * 0.58, e + s * 0.55, t - n * 0.3, e + s * 0.86, t, e + s),
    i.bezierCurveTo(t + n * 0.3, e + s * 0.86, t + n * 0.58, e + s * 0.55, t + n * 0.5, e),
    i.closePath(),
    (i.fillStyle = lgrad(i, 0, e + s * 0.25, 0, e + s, 0, mixHex(r, o, 0.62), 0.5, r, 1, mixHex(r, "#c8f4ff", 0.3))),
    i.fill(),
    (i.strokeStyle = o),
    (i.lineWidth = u),
    i.stroke(),
    i.beginPath(),
    i.moveTo(t - n * 0.33, e + s * 0.55),
    i.quadraticCurveTo(t - n * 0.24, e + s * 0.8, t - n * 0.02, e + s * 0.88),
    line(i, a, u * 0.9));
}
var Rw = (i, t) => {
    let e = document.createElement("canvas");
    return ((e.width = i), (e.height = t), [e, e.getContext("2d")]);
  },
  Pw = (i) => {
    let t = new CanvasTexture(i);
    return ((t.colorSpace = qi), (t.wrapS = t.wrapT = Po), (t.anisotropy = 8), t);
  },
  hairTex = (i, t, e, n, s = 110, r = 420) =>
    i.add(s, r, (o) => {
      fillAll(o, s, r, lgrad(o, 0, 0, 0, r, ...t));
      let a = o.createLinearGradient(0, 0, s, 0);
      (a.addColorStop(0, n + "55"), a.addColorStop(0.3, n + "00"), a.addColorStop(0.62, e + "00"), a.addColorStop(1, e + "66"), fillAll(o, s, r, a));
      let u = (c, h) => (0.5 + (c - 0.5) * Ew(1, 0.3, h * h)) * s,
        l = (c) => c.map(([h, f, p, d]) => [u(h, f), f * r, u(h, 0.5), (r * (f + p)) / 2, u(h, p), p * r, d]);
      (strokes(
        o,
        e + "77",
        l([
          [0.28, 0.05, 0.8, 2.6],
          [0.52, 0.2, 0.95, 3.2],
          [0.76, 0, 0.7, 3],
        ]),
      ),
        strokes(
          o,
          n + "aa",
          l([
            [0.4, 0.1, 0.66, 2.2],
            [0.64, 0.3, 0.86, 1.8],
          ]),
        ));
    });
function C5() {
  let i = {},
    [t, e] = Rw(1024, 512),
    n = 1024,
    s = 512,
    r = [
      [0, "#14386c"],
      [0.22, "#1f5b98"],
      [0.46, "#3390c6"],
      [0.62, "#6cc6e2"],
      [0.74, "#a9e2ea"],
      [1, "#a9e2ea"],
    ];
  ((e.fillStyle = "#1f5b98"), e.fillRect(0, 0, n, s));
  let o = s / 8,
    a = n / 16;
  for (let l = 8; l >= -2; l--)
    for (let c = -1; c <= 16; c++) {
      let h = (c + (((l % 2) + 2) % 2 ? 0.5 : 0)) * a,
        f = abs(h / n - 0.5) * 2;
      f > 0.82 || Zm(e, h, l * o, a * 1.08, o * 1.95, mixHex(Km(r, f), "#0d2a58", ((((l * 7 + c * 5) % 5) + 5) % 5) * 0.035));
    }
  for (let l = 4; l >= -1; l--)
    for (let c of [0, n]) {
      let h = (l * s) / 4,
        f = (s / 4) * 1.12,
        p = n * 0.132;
      (e.beginPath(),
        e.moveTo(c - p * 1.02, h),
        e.quadraticCurveTo(c - p * 1.12, h + f * 0.7, c - p * 0.86, h + f * 0.92),
        e.quadraticCurveTo(c, h + f * 1.12, c + p * 0.86, h + f * 0.92),
        e.quadraticCurveTo(c + p * 1.12, h + f * 0.7, c + p * 1.02, h),
        e.closePath(),
        (e.fillStyle = lgrad(e, 0, h + f * 0.1, 0, h + f, 0, "#c9a266", 0.35, "#f0d9a4", 0.85, "#fff3d0", 1, "#fffbe8")),
        e.fill(),
        (e.strokeStyle = "#8a6432"),
        (e.lineWidth = 4),
        e.stroke());
    }
  i.body = Pw(t);
  let u = new Atlas(1536);
  return (
    (i.skull = u.add(520, 520, (l, c, h) => {
      fillAll(
        l,
        c,
        h,
        lgrad(
          l,
          0,
          0,
          c,
          0,
          0,
          "#7accdf",
          0.05,
          "#4ea6d0",
          0.14,
          "#2a72ae",
          0.25,
          "#184680",
          0.36,
          "#2a72ae",
          0.45,
          "#4ea6d0",
          0.5,
          "#7accdf",
          0.55,
          "#f7e8c0",
          0.655,
          "#f3dcaa",
          0.66,
          "#a8405a",
          0.7,
          "#7a2038",
          0.8,
          "#7a2038",
          0.84,
          "#a8405a",
          0.845,
          "#f3dcaa",
          0.95,
          "#f7e8c0",
          1,
          "#7accdf",
        ),
      );
      let f = h / 13,
        p = c / 15;
      (l.save(), (l.globalAlpha = 0.85));
      for (let d = 0; d < 6; d++) {
        let v = h * 0.44 - d * f * 0.62;
        for (let m = -1; m < 9; m++) {
          let g = (m + (d % 2) * 0.5) * p,
            _ = abs(g / c - 0.25) * 2;
          g / c > 0.51 ||
            Zm(
              l,
              g,
              v - f,
              p * 1.05,
              f * 1.5,
              Km(
                [
                  [0, "#1c4f8c"],
                  [0.3, "#2f7cb8"],
                  [0.5, "#66bada"],
                  [1, "#66bada"],
                ],
                _,
              ),
              { o: 1.8 },
            );
        }
      }
      l.restore();
      for (let d = 0; d < 5; d++) {
        let v = h * (0.6 + d * 0.055);
        (strokes(l, "rgba(8,26,60,0.55)", [[c * (0.08 + d * 0.012), v + 10, c * 0.25, v - 26, c * (0.42 - d * 0.012), v + 10, 4]]),
          strokes(l, "rgba(180,236,255,0.4)", [[c * (0.1 + d * 0.012), v + 17, c * 0.25, v - 17, c * (0.4 - d * 0.012), v + 17, 2.4]]));
      }
      ((l.fillStyle = lgrad(l, 0, h * 0.84, 0, h, 0, "rgba(140,214,240,0)", 1, "rgba(140,214,240,0.7)")), l.fillRect(0, h * 0.84, c * 0.52, h * 0.2));
    })),
    (i.jaw = u.add(260, 300, (l, c, h) => {
      fillAll(
        l,
        c,
        h,
        lgrad(
          l,
          0,
          0,
          c,
          0,
          0,
          "#f7e8c0",
          0.08,
          "#c25a70",
          0.16,
          "#8a2a42",
          0.34,
          "#8a2a42",
          0.42,
          "#c25a70",
          0.5,
          "#f7e8c0",
          0.62,
          "#f0d9a4",
          0.75,
          "#d9b878",
          0.9,
          "#f0d9a4",
          1,
          "#f7e8c0",
        ),
      );
      for (let f = 1; f < 8; f++) strokes(l, "rgba(138,100,50,0.5)", [[c * 0.54, (h * f) / 8, c * 0.75, (h * f) / 8 + 14, c * 0.97, (h * f) / 8, 3]]);
    })),
    (i.eye = u.add(140, 140, (l, c, h) => {
      fillAll(l, c, h, "#0a1226");
      let f = c * 0.4,
        p = l.createRadialGradient(c / 2, h * 0.56, 4, c / 2, h / 2, f);
      (p.addColorStop(0, "#fffbb0"),
        p.addColorStop(0.5, "#ffd83a"),
        p.addColorStop(1, "#e07a12"),
        (l.fillStyle = p),
        l.beginPath(),
        l.ellipse(c / 2, h / 2, f, f * 0.98, 0, 0, 7),
        l.fill());
      for (let d = 0; d < 18; d++) {
        let v = (d / 18) * PI * 2;
        (l.beginPath(),
          l.moveTo(c / 2 + cos(v) * f * 0.5, h / 2 + sin(v) * f * 0.5),
          l.lineTo(c / 2 + cos(v) * f * 0.94, h / 2 + sin(v) * f * 0.94),
          line(l, "rgba(190,84,10,0.5)", 2.4));
      }
      ((l.fillStyle = "#0a0a18"),
        l.beginPath(),
        l.ellipse(c / 2, h / 2, f * 0.19, f * 0.82, 0, 0, 7),
        l.fill(),
        (l.fillStyle = lgrad(l, 0, h * 0.08, 0, h * 0.42, 0, "rgba(60,20,0,0.85)", 1, "rgba(60,20,0,0)")),
        l.beginPath(),
        l.ellipse(c / 2, h / 2, f, f * 0.98, 0, 0, 7),
        l.fill(),
        (l.fillStyle = "#ffffff"),
        l.beginPath(),
        l.ellipse(c * 0.36, h * 0.36, 8, 10, 0.4, 0, 7),
        l.fill());
    })),
    (i.horn = u.add(70, 420, (l, c, h) => {
      fillAll(l, c, h, lgrad(l, 0, 0, 0, h, 0, "#5a3014", 0.12, "#9a642a", 0.4, "#d9a24c", 0.75, "#ffdf92", 1, "#fff8dc"));
      for (let f = 0; f < 11; f++) {
        let p = h * (0.03 + f * 0.05);
        (strokes(l, "rgba(70,34,10,0.6)", [[-4, p + 5, c * 0.5, p - 5, c + 4, p + 5, 3.4]]),
          strokes(l, "rgba(255,240,190,0.5)", [[-4, p + 11, c * 0.5, p + 1, c + 4, p + 11, 2]]));
      }
      strokes(l, "rgba(110,62,20,0.4)", [[c * 0.7, h * 0.3, c * 0.66, h * 0.6, c * 0.6, h * 0.95, 4]]);
    })),
    (i.mane = hairTex(u, [0, "#2d55a8", 0.22, "#6f97e0", 0.5, "#c4d8fa", 0.75, "#f2f7ff", 1, "#ffffff"], "#4a6cc0", "#ffffff")),
    (i.maneD = hairTex(u, [0, "#1c3c84", 0.3, "#4a72c8", 0.65, "#8fb0ee", 1, "#d8e6ff"], "#2a4a9c", "#e8f2ff")),
    (i.fin = u.add(150, 200, (l, c, h) => {
      (fillAll(l, c, h, lgrad(l, 0, 0, 0, h, 0, "#e6ffff", 0.25, "#8fe6fb", 0.62, "#3aa6d8", 1, "#154f8a")),
        strokes(l, "rgba(12,54,110,0.55)", [
          [c * 0.12, h * 0.06, c * 0.5, h * 0.34, c * 0.66, h, 4],
          [c * 0.2, h * 0.24, c * 0.44, h * 0.5, c * 0.5, h, 3.4],
          [c * 0.32, h * 0.12, c * 0.7, h * 0.4, c * 0.84, h, 3.4],
          [c * 0.26, h * 0.52, c * 0.34, h * 0.7, c * 0.36, h, 3],
        ]),
        strokes(l, "rgba(255,255,255,0.65)", [[c * 0.16, h * 0.04, c * 0.6, h * 0.3, c * 0.76, h * 0.9, 3]]));
    })),
    (i.leg = u.add(260, 320, (l, c, h) => {
      fillAll(l, c, h, "#1f5b98");
      let f = c / 7,
        p = h / 9;
      for (let d = 9; d >= -2; d--)
        for (let v = -1; v <= 7; v++) {
          let m = (v + (((d % 2) + 2) % 2 ? 0.5 : 0)) * f,
            g = abs(m / c - 0.5) * 2;
          Zm(
            l,
            m,
            d * p,
            f * 1.08,
            p * 1.95,
            Km(
              [
                [0, "#66bada"],
                [0.45, "#3390c6"],
                [1, "#18467f"],
              ],
              g,
            ),
            { o: 2.2 },
          );
        }
    })),
    (i.claw = u.ramp(0, "#a8743a", 0.25, "#e8c680", 0.7, "#fff2cc", 1, "#ffffff")),
    (i.tooth = u.ramp(0, "#e8d8b0", 0.4, "#ffffff", 1, "#ffffff")),
    (i.gold = u.ramp(0, "#c9852e", 0.4, "#ffd98a", 1, "#fff8dc")),
    (i.tongue = u.ramp(0, "#a8304a", 0.6, "#e8627c", 1, "#ff9aa8")),
    (i.dark = u.flat("#081226")),
    (i.brow = hairTex(u, [0, "#7fa4e8", 0.3, "#dbe8ff", 0.6, "#ffffff", 1, "#ffffff"], "#6a8ad0", "#ffffff", 100, 300)),
    (i.blue = u.ramp(0, "#2f7ab4", 0.6, "#1c4f8c", 1, "#14386c")),
    (i.pale = u.ramp(0, "#8fd8ea", 1, "#3a92c4")),
    (i.map = u.texture()),
    i
  );
}
var ps = (i, t, e, n, s, r, o, a, u = 0) =>
    strokes(
      i,
      r,
      Array.from({ length: s }, () => {
        let l = t() * (e + 20) - 10,
          c = t() * (n + o) - o,
          h = o * (0.6 + t() * 0.7),
          f = u * h;
        return [l, c, l + f * 0.3 + (t() - 0.5) * 8, c + h * 0.5, l + f, c + h, a * (0.6 + t() * 0.7)];
      }),
    ),
  T5 = (i, t, e, n, s, r, o = 2.1, a = 1, u = 0) => {
    let l = [],
      c = [];
    for (let h = 0; h <= 72; h++) {
      let f = h / 72,
        p = u + a * f * o * PI * 2,
        d = n * (0.06 + 0.94 * f),
        v = r * 0.5 * Math.sin(PI * min(1, 0.06 + f * 0.94)) ** 0.7;
      (l.push([t + cos(p) * (d + v), e + sin(p) * (d + v)]), c.unshift([t + cos(p) * (d - v), e + sin(p) * (d - v)]));
    }
    (i.beginPath(), l.concat(c).forEach(([h, f], p) => (p ? i.lineTo(h, f) : i.moveTo(h, f))), i.closePath(), (i.fillStyle = s), i.fill());
  },
  E5 = (i, t, e, n, s, r, o) => {
    (T5(i, t, e, n, "rgba(16,20,58,0.55)", n * 0.34, s, r, o), T5(i, t, e, n, "#8fdcdc", n * 0.2, s, r, o));
  };
function R5() {
  let i = {},
    t = new Atlas(2048),
    e = rng(5),
    n = "#1c2048",
    s = "#363d7c",
    r = "#4c56a0",
    o = "#6b78c6",
    a = "#b49cb6";
  ((i.trunk = t.add(460, 560, (l, c, h) => {
    (fillAll(l, c, h, lgrad(l, 0, 0, c, 0, 0, n, 0.22, s, 0.5, r, 0.7, o, 0.76, a, 1, "#d4bcc4")),
      ps(l, e, c * 0.72, h, 150, "rgba(18,20,56,0.4)", 60, 4),
      ps(l, e, c * 0.7, h, 90, "rgba(150,166,232,0.35)", 46, 3),
      strokes(
        l,
        o,
        Array.from({ length: 26 }, (f, p) => {
          let d = (p / 25) * h;
          return [c * 0.7, d - 8, c * 0.78, d + 2, c * (0.83 + 0.05 * (p % 2)), d + 14, 15];
        }),
      ));
    for (let f = 0; f < 6; f++) {
      let p = h * (0.26 + f * 0.075);
      (strokes(l, "rgba(14,16,48,0.6)", [[c * 0.36, p - 16, c * 0.54, p - 18, c * 0.72, p + 16, 7]]),
        strokes(l, "rgba(170,186,244,0.5)", [[c * 0.38, p - 4, c * 0.55, p - 6, c * 0.7, p + 24, 4]]));
    }
    strokes(
      l,
      "rgba(120,80,110,0.45)",
      Array.from({ length: 6 }, (f, p) => [c * 0.86, h * (0.3 + p * 0.1), c * 0.94, h * (0.32 + p * 0.1), c * 1.02, h * (0.31 + p * 0.1), 5]),
    );
  })),
    (i.delt = t.add(360, 360, (l, c, h) => {
      let f = l.createRadialGradient(c * 0.46, h * 0.36, 20, c / 2, h / 2, c * 0.62);
      (f.addColorStop(0, "#7785d2"),
        f.addColorStop(0.55, r),
        f.addColorStop(1, s),
        fillAll(l, c, h, f),
        ps(l, e, c, h, 70, "rgba(18,20,56,0.32)", 60, 4),
        ps(l, e, c, h, 40, "rgba(176,190,246,0.32)", 44, 3),
        E5(l, c * 0.5, h * 0.5, c * 0.27, 2.15, 1, 0.6));
      for (let [p, d, v, m, g, _] of [
        [0.78, 0.44, 0.9, 0.3, 0.86, 0.12],
        [0.74, 0.62, 0.92, 0.56, 1, 0.4],
        [0.22, 0.6, 0.1, 0.72, 0.14, 0.9],
        [0.3, 0.72, 0.24, 0.88, 0.34, 1],
      ])
        (strokes(l, "rgba(16,20,58,0.55)", [[p * c, d * h, v * c, m * h, g * c, _ * h, 20]]),
          strokes(l, "#8fdcdc", [[p * c, d * h, v * c, m * h, g * c, _ * h, 11]]));
    })),
    (i.pec = t.add(200, 200, (l, c, h) => {
      (fillAll(l, c, h, lgrad(l, 0, 0, 0, h, 0, r, 0.6, "#7c78b4", 1, "#8a74a4")), ps(l, e, c, h, 40, "rgba(18,20,56,0.35)", 50, 4));
    })));
  let u = (l, c, h, f, p) => {
    fillAll(l, c, h, lgrad(l, 0, 0, c, 0, 0, o, 0.3, r, 0.65, s, 0.85, "#6c6498", 1, "#8a7aa6"));
    let d = l.createLinearGradient(0, 0, 0, h);
    (d.addColorStop(0, "rgba(18,20,56,0)"),
      d.addColorStop(f, "rgba(18,20,56,0)"),
      d.addColorStop(1, "rgba(18,20,56," + p + ")"),
      fillAll(l, c, h, d),
      ps(l, e, c, h, 110, "rgba(18,20,56,0.26)", 34, 4, 0.16),
      ps(l, e, c * 0.7, h, 60, "rgba(176,190,246,0.28)", 28, 3, 0.16));
  };
  return (
    (i.arm = t.add(330, 340, (l, c, h) => {
      (u(l, c, h, 0.6, 0.4),
        strokes(l, "rgba(12,14,44,0.62)", [
          [c * 0.36, h * 0.12, c * 0.24, h * 0.5, c * 0.4, h * 0.94, 9],
          [c * 0.62, h * 0.2, c * 0.74, h * 0.55, c * 0.6, h * 0.9, 8],
        ]),
        strokes(l, "rgba(176,190,246,0.5)", [[c * 0.33, h * 0.16, c * 0.2, h * 0.5, c * 0.36, h * 0.88, 5]]));
    })),
    (i.fore = t.add(330, 360, (l, c, h) => {
      (u(l, c, h, 0.5, 0.55),
        strokes(l, "rgba(12,14,44,0.5)", [
          [c * 0.72, h * 0.3, c * 0.64, h * 0.6, c * 0.74, h * 0.9, 9],
          [c * 0.1, h * 0.36, c * 0.16, h * 0.62, c * 0.08, h * 0.9, 7],
        ]),
        E5(l, c * 0.41, h * 0.67, c * 0.155, 2.05, -1, 2.4));
      for (let [f, p, d, v, m, g] of [
        [0.6, 0.66, 0.68, 0.76, 0.66, 0.92],
        [0.57, 0.78, 0.59, 0.88, 0.52, 0.99],
        [0.23, 0.62, 0.14, 0.7, 0.13, 0.84],
        [0.26, 0.76, 0.21, 0.86, 0.26, 0.98],
      ])
        (strokes(l, "rgba(16,20,58,0.55)", [[f * c, p * h, d * c, v * h, m * c, g * h, 16]]),
          strokes(l, "#8fdcdc", [[f * c, p * h, d * c, v * h, m * c, g * h, 8]]));
      for (let [f, p] of [
        [0.31, 14],
        [0.39, 7],
      ])
        for (let [d, v] of [
          ["rgba(16,20,58,0.55)", 9],
          ["#8fdcdc", 0],
        ]) {
          l.beginPath();
          for (let m = 0; m <= 40; m++) {
            let g = (m / 40) * c,
              _ = h * f + sin((m / 40) * PI * 4) * 9;
            m ? l.lineTo(g, _) : l.moveTo(g, _);
          }
          line(l, d, p + v);
        }
    })),
    (i.leg = t.add(260, 260, (l, c, h) => u(l, c, h, 0.4, 0.6))),
    (i.face = t.add(520, 620, (l, c, h) => {
      let f = (m) => m * c,
        p = (m) => m * h,
        d = (m) => m.map(([g, _, b, S, M, y, x]) => [f(g), p(_), f(b), p(S), f(M), p(y), x]);
      (fillAll(
        l,
        c,
        h,
        lgrad(l, 0, 0, 0, h, 0, n, 0.1, s, 0.16, "#7c1a22", 0.3, "#c2352c", 0.55, "#d9493a", 0.76, "#b92f2c", 0.88, "#6a1626", 1, "#3a0c1c"),
      ),
        strokes(
          l,
          s,
          Array.from({ length: 22 }, (m, g) => {
            let _ = g / 21;
            return d([[_, 0.02, _ + 0.01, 0.1, _ + (g % 2 ? 0.02 : -0.015), 0.15 + (g % 3) * 0.028, 26]])[0];
          }),
        ),
        strokes(
          l,
          n,
          Array.from({ length: 16 }, (m, g) => {
            let _ = g / 15;
            return d([[_, -0.03, _, 0.05, _ + 0.012, 0.1 + (g % 2) * 0.03, 16]])[0];
          }),
        ),
        (l.fillStyle = lgrad(l, 0, 0, c * 0.3, 0, 0, "rgba(255,150,96,0.6)", 1, "rgba(255,150,96,0)")),
        l.fillRect(-8, p(0.3), c * 0.3 + 8, p(0.45)),
        (l.fillStyle = "rgba(58,8,24,0.75)"),
        l.beginPath(),
        l.ellipse(f(0.36), p(0.33), c * 0.15, h * 0.09, -0.35, 0, 7),
        l.fill(),
        strokes(
          l,
          "#3a0818",
          d([
            [0.3, 0.42, 0.17, 0.52, 0.22, 0.68, 20],
            [0.24, 0.27, 0.16, 0.2, 0.05, 0.22, 22],
            [0.48, 0.32, 0.56, 0.2, 0.52, 0.08, 24],
            [0.44, 0.41, 0.62, 0.36, 0.7, 0.18, 20],
            [0.38, 0.46, 0.52, 0.56, 0.68, 0.44, 16],
            [0.34, 0.74, 0.46, 0.66, 0.66, 0.68, 12],
          ]),
        ),
        strokes(
          l,
          "#ffd08a",
          d([
            [0.31, 0.47, 0.2, 0.55, 0.245, 0.67, 6],
            [0.24, 0.3, 0.16, 0.235, 0.07, 0.25, 6],
            [0.5, 0.345, 0.6, 0.23, 0.565, 0.11, 6.5],
            [0.46, 0.44, 0.64, 0.39, 0.73, 0.22, 6],
            [0.4, 0.49, 0.53, 0.595, 0.69, 0.48, 5],
          ]),
        ));
      for (let m = 0; m < 4; m++) {
        let g = 0.5 + m * 0.062;
        (strokes(l, "rgba(70,8,20,0.7)", d([[-0.05, g - 0.03, 0.08, g - 0.02, 0.17 - m * 0.012, g + 0.02, 9]])),
          strokes(l, "rgba(255,176,130,0.6)", d([[-0.05, g - 0.014, 0.08, g - 0.005, 0.15 - m * 0.012, g + 0.032, 4.5]])));
      }
      ((l.fillStyle = lgrad(l, f(0.66), 0, f(0.8), 0, 0, "rgba(58,8,24,0)", 0.5, "rgba(58,8,24,0.9)", 1, "rgba(58,8,24,1)")),
        l.fillRect(f(0.66), p(0.2), c, h));
    })),
    (i.jaw = t.add(260, 300, (l, c, h) => {
      (fillAll(
        l,
        c,
        h,
        lgrad(l, 0, 0, c, 0, 0, "#7a1a30", 0.3, "#5a1024", 0.42, "#3a0a18", 0.5, "#d04a3c", 0.62, "#b8322c", 0.85, "#8a1f26", 1, "#6a1622"),
      ),
        strokes(l, "rgba(58,8,24,0.6)", [
          [c * 0.6, h * 0.3, c * 0.8, h * 0.36, c, h * 0.3, 7],
          [c * 0.6, h * 0.55, c * 0.8, h * 0.6, c, h * 0.54, 7],
        ]));
    })),
    (i.nose = t.add(140, 140, (l, c, h) => {
      let f = l.createRadialGradient(c * 0.45, h * 0.36, 8, c / 2, h / 2, c * 0.6);
      (f.addColorStop(0, "#a8384a"), f.addColorStop(1, "#4a0e20"), fillAll(l, c, h, f));
    })),
    (i.eye = t.add(150, 150, (l, c, h) => {
      fillAll(l, c, h, "#16040c");
      let f = c * 0.42,
        p = l.createRadialGradient(c / 2, h / 2, 6, c / 2, h / 2, f);
      (p.addColorStop(0, "#fffde0"),
        p.addColorStop(0.45, "#ffe04a"),
        p.addColorStop(0.8, "#ff9a1e"),
        p.addColorStop(1, "#c23a10"),
        (l.fillStyle = p),
        l.beginPath(),
        l.arc(c / 2, h / 2, f, 0, 7),
        l.fill());
      for (let d = 0; d < 20; d++) {
        let v = (d / 20) * PI * 2;
        (l.beginPath(),
          l.moveTo(c / 2 + cos(v) * f * 0.45, h / 2 + sin(v) * f * 0.45),
          l.lineTo(c / 2 + cos(v) * f * 0.95, h / 2 + sin(v) * f * 0.95),
          line(l, "rgba(196,60,10,0.5)", 2.6));
      }
      ((l.fillStyle = "#200410"),
        l.beginPath(),
        l.ellipse(c / 2, h / 2, f * 0.3, f * 0.3, 0, 0, 7),
        l.fill(),
        (l.fillStyle = lgrad(l, 0, h * 0.06, 0, h * 0.4, 0, "rgba(60,4,10,0.9)", 1, "rgba(60,4,10,0)")),
        l.beginPath(),
        l.arc(c / 2, h / 2, f, 0, 7),
        l.fill(),
        (l.fillStyle = "#ffffff"),
        l.beginPath(),
        l.ellipse(c * 0.37, h * 0.38, 8, 9, 0, 0, 7),
        l.fill());
    })),
    (i.horn = t.add(110, 620, (l, c, h) => {
      fillAll(
        l,
        c,
        h,
        lgrad(
          l,
          0,
          0,
          0,
          h,
          0,
          "#2c1c26",
          0.07,
          "#5a4038",
          0.18,
          "#b89a70",
          0.34,
          "#efdcac",
          0.62,
          "#fbf0cc",
          0.8,
          "#c9a884",
          0.92,
          "#5a3f42",
          1,
          "#241822",
        ),
      );
      for (let f = 0; f < 17; f++) {
        let p = h * (0.03 + f * 0.034 + f * f * 6e-4);
        (strokes(l, "rgba(74,44,30,0.6)", [[-6, p + 8, c * 0.5, p - 9, c + 6, p + 8, 5.5 - f * 0.18]]),
          strokes(l, "rgba(255,250,224,0.6)", [[-6, p + 16, c * 0.5, p, c + 6, p + 16, 3]]));
      }
      strokes(l, "rgba(110,70,40,0.35)", [
        [c * 0.74, h * 0.2, c * 0.7, h * 0.5, c * 0.62, h * 0.9, 8],
        [c * 0.22, h * 0.5, c * 0.3, h * 0.7, c * 0.36, h * 0.92, 5],
      ]);
    })),
    (i.mane = hairTex(t, [0, "#0b2c3a", 0.28, "#155660", 0.55, "#2a9488", 0.8, "#76d8b0", 1, "#d8fadc"], "#0a2a34", "#c8f8dc")),
    (i.maneD = hairTex(t, [0, "#08202e", 0.35, "#103f4c", 0.7, "#1c6a6c", 1, "#54b89c"], "#061a26", "#8ae0c0")),
    (i.maneL = hairTex(t, [0, "#14505c", 0.3, "#2c9288", 0.62, "#80dcb4", 1, "#f0ffe8"], "#0e4048", "#f0ffe8")),
    (i.hair = hairTex(t, [0, r, 0.5, "#5a66b4", 1, "#8a98e0"], "#1c2048", "#c4d0ff", 90, 260)),
    (i.hairL = hairTex(t, [0, r, 0.5, "#7280cc", 1, "#b0bcf4"], "#262c60", "#e0e8ff", 90, 260)),
    (i.rope = t.add(90, 220, (l, c, h) => {
      (fillAll(l, c, h, lgrad(l, 0, 0, c, 0, 0, "#b98a44", 0.3, "#ecca84", 0.6, "#fbe6ae", 1, "#c9984e")),
        ps(l, e, c, h, 34, "rgba(120,76,24,0.55)", 80, 3.4, 0.2),
        ps(l, e, c, h, 16, "rgba(255,250,220,0.6)", 60, 2.4, 0.2));
    })),
    (i.claw = t.add(60, 200, (l, c, h) => {
      (fillAll(l, c, h, lgrad(l, 0, 0, 0, h, 0, "#cdb48a", 0.25, "#f7ecca", 0.55, "#e8cfa0", 0.8, "#7a5a50", 1, "#2a1a26")),
        strokes(l, "rgba(110,76,50,0.4)", [[c * 0.7, 0, c * 0.76, h * 0.4, c * 0.6, h * 0.9, 5]]));
    })),
    (i.gold = t.ramp(0, "#b8761e", 0.4, "#ffd668", 0.7, "#fff0ae", 1, "#d9962e")),
    (i.hoof = t.ramp(0, "#5a4048", 0.5, "#3a2834", 1, "#1c121c")),
    (i.tooth = t.ramp(0, "#e0cfa4", 0.4, "#fffbea", 1, "#ffffff")),
    (i.shell = t.ramp(0, "#7f8f98", 0.5, "#c9d6d4", 0.8, "#f4f2e2", 1, "#8a8a92")),
    (i.paper = t.ramp(0, "#ffffff", 0.7, "#f2f4ff", 1, "#d4daf6")),
    (i.dark = t.flat("#16040c")),
    (i.brow = hairTex(t, [0, "#1a0812", 0.4, "#4a0f1e", 0.75, "#8a2026", 1, "#e0563c"], "#12040c", "#ff9a68", 100, 300)),
    (i.flame = t.ramp(0, "#fff3a8", 0.4, "#ff9a34", 1, "#e8361e")),
    (i.ear = t.add(120, 200, (l, c, h) => {
      (fillAll(l, c, h, lgrad(l, 0, 0, 0, h, 0, s, 1, o)),
        (l.fillStyle = lgrad(l, 0, h * 0.2, 0, h * 0.9, 0, "#5a1a34", 1, "#c26a78")),
        l.beginPath(),
        l.ellipse(c / 2, h * 0.52, c * 0.26, h * 0.36, 0, 0, 7),
        l.fill(),
        ps(l, e, c, h, 16, "rgba(18,20,56,0.4)", 50, 4));
    })),
    (i.map = t.texture()),
    i
  );
}
