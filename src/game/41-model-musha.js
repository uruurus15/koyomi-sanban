var s2 = (i, t) => {
    (i.beginPath(), t.forEach(([e, n], s) => (s ? i.lineTo(e, n) : i.moveTo(e, n))), i.closePath());
  },
  uc = (i, t, e, n, s, r = 0.42, o = -0.5) => {
    let u = (1 + r * r - 0.6723999999999999) / (2 * r),
      l = Math.sqrt(max(0, 1 - u * u)),
      c = Math.atan2(l, u),
      h = Math.atan2(l, u - r);
    (i.save(),
      i.translate(t, e),
      i.rotate(o),
      i.beginPath(),
      i.arc(0, 0, n, c, PI * 2 - c),
      i.arc(n * r, 0, n * 0.82, PI * 2 - h, h, !0),
      i.closePath(),
      (i.fillStyle = s),
      i.fill(),
      i.restore());
  },
  hc = (i, t, e, n, s) => lgrad(i, t, e, n, s, 0, "#7a4612", 0.28, "#e8aa3e", 0.5, "#ffe89a", 0.72, "#dc9a34", 1, "#7a4612");
function D5() {
  let i = {},
    t = new Atlas(2048),
    e = rng(9),
    n = "#1a1636",
    s = "#3c3768",
    r = ["#f6f2ff", "#dcd0ff", "#b7a0f6", "#8d6ee4", "#6c49ca", "#4e2fa8"],
    o = (c) =>
      t.add(240, 84, (h, f, p) => {
        fillAll(h, f, p, "#100c26");
        let d = 14,
          v = f / d,
          m = mixHex(c, "#2a1670", 0.6),
          g = mixHex(c, "#ffffff", 0.5);
        for (let _ = 0; _ < d; _++) {
          let b = _ * v;
          ((h.fillStyle = lgrad(h, b, 0, b + v, 0, 0, m, 0.25, c, 0.5, g, 0.78, c, 1, m)), h.fillRect(b + v * 0.07, -6, v * 0.86, p * 0.8 + 6));
          for (let S = 0; S < 7; S++) {
            let M = S * p * 0.115;
            (h.beginPath(), h.moveTo(b + v * 0.12, M), h.lineTo(b + v * 0.5, M + p * 0.05), h.lineTo(b + v * 0.88, M), line(h, m + "aa", 1.6));
          }
        }
        ((h.fillStyle = lgrad(h, 0, 0, 0, p * 0.36, 0, "rgba(10,6,38,0.8)", 1, "rgba(10,6,38,0)")),
          h.fillRect(-6, -6, f + 12, p * 0.36 + 6),
          (h.fillStyle = "#0e0a22"),
          h.fillRect(-6, p * 0.78, f + 12, p * 0.1),
          (h.fillStyle = hc(h, 0, p * 0.85, 0, p)),
          h.fillRect(-6, p * 0.86, f + 12, p * 0.24));
      });
  ((i.row = r.map(o)),
    (i.rowX = t.add(240, 84, (c, h, f) => {
      fillAll(c, h, f, lgrad(c, 0, 0, 0, f, 0, "#0c0820", 0.4, "#241e48", 0.8, "#161230"));
      for (let p = 0; p < 9; p++) {
        let d = ((p + 0.5) * h) / 9,
          v = f * 0.48;
        for (let m of [-1, 1])
          (c.beginPath(),
            c.moveTo(d - m * 9, v - 12),
            c.lineTo(d + m * 9, v + 12),
            line(c, "#5a0c1c", 7.5),
            c.beginPath(),
            c.moveTo(d - m * 9, v - 12),
            c.lineTo(d + m * 9, v + 12),
            line(c, "#e2405a", 4.4));
      }
      ((c.fillStyle = lgrad(c, 0, 0, 0, f * 0.3, 0, "rgba(6,4,26,0.85)", 1, "rgba(6,4,26,0)")),
        c.fillRect(-6, -6, h + 12, f * 0.3 + 6),
        (c.fillStyle = hc(c, 0, f * 0.85, 0, f)),
        c.fillRect(-6, f * 0.86, h + 12, f * 0.24));
    })),
    (i.tsuru = t.add(340, 340, (c, h, f) => {
      fillAll(c, h, f, lgrad(c, 0, 0, 0, f, 0, "#2a2456", 0.6, "#1c1840", 1, "#141030"));
      let p = "#e8b24c";
      for (let v = 0; v < 46; v++) {
        let m = v * 2.4,
          g = 26 + v * 3.7,
          _ = h / 2 + cos(m) * g,
          b = f * 0.48 + sin(m) * g;
        (c.beginPath(), c.arc(_, b, 7 + (v % 3) * 2, m, m + 4.4), line(c, "rgba(232,178,76,0.42)", 2.4));
      }
      ((c.fillStyle = "rgba(20,16,48,0.85)"),
        c.beginPath(),
        c.arc(h / 2, f * 0.47, 84, 0, 7),
        c.fill(),
        uc(c, h / 2 - 4, f * 0.46, 62, "#ffdf86", 0.42, -0.7));
      for (let [v, m, g] of [
        [0.5, 0.6, 150],
        [0.44, 0.665, 120],
        [0.58, 0.725, 110],
      ])
        (c.beginPath(),
          c.moveTo(h * v - g / 2, f * m),
          c.bezierCurveTo(h * v - g / 4, f * m - 24, h * v, f * m - 20, h * v + 8, f * m - 6),
          c.bezierCurveTo(h * v + 24, f * m - 20, h * v + g / 3, f * m - 12, h * v + g / 2, f * m),
          c.closePath(),
          (c.fillStyle = p),
          c.fill(),
          line(c, "#2a1c14", 2));
      let d = 20;
      ((c.lineWidth = d),
        (c.strokeStyle = "#5a0f22"),
        c.strokeRect(d * 0.9, d * 0.9, h - d * 1.8, f - d * 1.8),
        (c.lineWidth = 6),
        (c.strokeStyle = "#f0c260"),
        c.strokeRect(5, 5, h - 10, f - 10),
        c.strokeRect(d * 1.55, d * 1.55, h - d * 3.1, f - d * 3.1));
    })),
    (i.iron = t.add(120, 240, (c, h, f) => {
      (fillAll(c, h, f, lgrad(c, 0, 0, 0, f, 0, "#48427c", 0.3, s, 0.7, n, 1, "#0e0a22")), ps(c, e, h, f, 14, "rgba(160,150,230,0.25)", 60, 3));
    })),
    (i.gilt = t.add(120, 160, (c, h, f) => {
      (fillAll(c, h, f, lgrad(c, 0, 0, 0, f, 0, s, 0.7, n, 0.78, "#0c0820")),
        (c.fillStyle = hc(c, 0, f * 0.8, 0, f)),
        c.fillRect(-6, f * 0.82, h + 12, f * 0.3));
      for (let p = 0; p < 3; p++) ((c.fillStyle = "#e8b24c"), c.beginPath(), c.arc(((p + 0.5) * h) / 3, f * 0.4, 6, 0, 7), c.fill());
    })),
    (i.bowl = t.add(70, 300, (c, h, f) => {
      fillAll(c, h, f, lgrad(c, 0, 0, h, 0, 0, "#fff0b0", 0.06, "#e2a640", 0.13, "#5e3710", 0.17, "#100c28", 0.4, "#2c2756", 1, "#48427e"));
      for (let p = 0; p < 7; p++) {
        let d = f * (0.2 + p * 0.115),
          v = 3.4 + p * 0.9;
        ((c.fillStyle = "#0c0820"),
          c.beginPath(),
          c.arc(h * 0.58, d + 2.5, v + 2, 0, 7),
          c.fill(),
          (c.fillStyle = "#d89c3a"),
          c.beginPath(),
          c.arc(h * 0.58, d, v, 0, 7),
          c.fill(),
          (c.fillStyle = "#fff0b8"),
          c.beginPath(),
          c.arc(h * 0.54, d - v * 0.35, v * 0.4, 0, 7),
          c.fill());
      }
      ((c.fillStyle = lgrad(c, 0, 0, 0, f * 0.16, 0, "#f0c05a", 1, "rgba(240,192,90,0)")), c.fillRect(-6, -6, h + 12, f * 0.16));
    })),
    (i.fuki = t.add(200, 200, (c, h, f) => {
      (fillAll(c, h, f, lgrad(c, 0, 0, 0, f, 0, "#d8415a", 0.6, "#a8203a", 1, "#6c1028")),
        (c.lineWidth = 14),
        (c.strokeStyle = "#e8b04a"),
        c.strokeRect(6, 6, h - 12, f - 12),
        (c.lineWidth = 4),
        (c.strokeStyle = "#4a0a1a"),
        c.strokeRect(16, 16, h - 32, f - 32),
        uc(c, h * 0.5, f * 0.5, 46, "#ffe08a", 0.42, -0.7));
    })),
    (i.men = t.add(420, 420, (c, h, f) => {
      let p = (v) => (0.5 + v * 0.5) * h,
        d = (v) => (0.5 - v * 0.5) * f;
      fillAll(c, h, f, lgrad(c, 0, d(1), 0, d(-1), 0, "#1a0c1c", 0.24, "#7a1426", 0.45, "#c82f3e", 0.62, "#b0243a", 0.85, "#6a1024", 1, "#3a0816"));
      for (let v of [-1, 1]) {
        let m = (g) => g.map(([_, b, S, M, y, x, A]) => [p(v * _), d(b), p(v * S), d(M), p(v * y), d(x), A]);
        ((c.fillStyle = "#14040e"),
          c.beginPath(),
          c.ellipse(p(v * 0.42), d(0.13), h * 0.155, f * 0.085, v * -0.42, 0, 7),
          c.fill(),
          strokes(
            c,
            "#2c0612",
            m([
              [0.08, 0.12, 0.3, 0.38, 0.72, 0.52, 22],
              [0.12, 0.3, 0.3, 0.52, 0.56, 0.72, 16],
              [0.2, -0.12, 0.44, -0.2, 0.6, -0.5, 13],
              [0.3, -0.02, 0.62, -0.06, 0.82, -0.36, 11],
            ]),
          ),
          strokes(
            c,
            "#ff8a72",
            m([
              [0.12, 0.2, 0.34, 0.45, 0.7, 0.6, 5],
              [0.24, -0.17, 0.46, -0.26, 0.6, -0.53, 5],
              [0.36, -0.07, 0.62, -0.12, 0.8, -0.4, 4.5],
            ]),
          ),
          strokes(c, "#e8b04a", m([[0.05, 0.42, 0.14, 0.6, 0.1, 0.82, 7]])));
      }
      ((c.fillStyle = "#1a0410"),
        c.beginPath(),
        c.moveTo(p(-0.46), d(-0.36)),
        c.quadraticCurveTo(p(0), d(-0.2), p(0.46), d(-0.36)),
        c.quadraticCurveTo(p(0.36), d(-0.74), p(0), d(-0.72)),
        c.quadraticCurveTo(p(-0.36), d(-0.74), p(-0.46), d(-0.36)),
        c.fill());
      for (let v = 0; v < 8; v++) {
        let m = -0.35 + v * 0.1,
          g = -0.29 - abs(m) * 0.14;
        (s2(c, [
          [p(m - 0.046), d(g)],
          [p(m + 0.046), d(g)],
          [p(m + 0.036), d(g - 0.13)],
          [p(m - 0.036), d(g - 0.13)],
        ]),
          (c.fillStyle = "#f0c868"),
          c.fill(),
          line(c, "#5a3210", 2),
          s2(c, [
            [p(m * 0.85 - 0.04), d(-0.66 + abs(m) * 0.12)],
            [p(m * 0.85 + 0.04), d(-0.66 + abs(m) * 0.12)],
            [p(m * 0.85 + 0.034), d(-0.55 + abs(m) * 0.1)],
            [p(m * 0.85 - 0.034), d(-0.55 + abs(m) * 0.1)],
          ]),
          (c.fillStyle = "#d8a44a"),
          c.fill(),
          line(c, "#5a3210", 2));
      }
    })));
  let a = (c, h, f, p) => {
    for (let d = -1; d < 7; d++)
      for (let v = -1; v < 6; v++) {
        let m = ((v + (d % 2 ? 0.5 : 0)) * h) / 5,
          g = (d * f) / 6 + 20;
        (c.beginPath(),
          c.arc(m, g, 13, 0.5, PI * 2 - 0.5),
          line(c, p, 3),
          c.beginPath(),
          c.moveTo(m - 22, g + 22),
          c.quadraticCurveTo(m, g + 12, m + 22, g + 22),
          line(c, p, 2.4));
      }
  };
  i.cloth = t.add(320, 320, (c, h, f) => {
    (fillAll(c, h, f, lgrad(c, 0, 0, 0, f, 0, "#4a4690", 0.6, "#38346f", 1, "#26224f")),
      a(c, h, f, "rgba(150,146,224,0.42)"),
      strokes(c, "rgba(16,12,46,0.5)", [
        [h * 0.12, 0, h * 0.2, f * 0.4, h * 0.1, f, 12],
        [h * 0.36, f * 0.1, h * 0.3, f * 0.5, h * 0.42, f, 14],
        [h * 0.64, 0, h * 0.7, f * 0.5, h * 0.6, f, 13],
        [h * 0.88, f * 0.1, h * 0.82, f * 0.5, h * 0.92, f, 12],
      ]),
      strokes(c, "rgba(170,166,240,0.35)", [
        [h * 0.24, 0, h * 0.28, f * 0.4, h * 0.22, f * 0.9, 7],
        [h * 0.52, f * 0.1, h * 0.48, f * 0.5, h * 0.52, f * 0.95, 8],
        [h * 0.78, 0, h * 0.8, f * 0.4, h * 0.76, f * 0.9, 7],
      ]));
  });
  let u = (c, h, f) => {
      fillAll(c, h, f, "#17132e");
      for (let p = 0; p < f / 11; p++)
        for (let d = 0; d < h / 13 + 1; d++) (c.beginPath(), c.arc((d + (p % 2) * 0.5) * 13, p * 11, 5, 0, 7), line(c, "rgba(142,138,190,0.6)", 2));
    },
    l = (c, h, f, p, d) => {
      let v = p * 0.36;
      (c.beginPath(),
        c.moveTo(h - p / 2, f + v),
        c.quadraticCurveTo(h, f - v, h + p / 2, f + v),
        c.lineTo(h + p / 2, f + d - v),
        c.quadraticCurveTo(h, f + d + v, h - p / 2, f + d - v),
        c.closePath(),
        (c.fillStyle = lgrad(c, h - p / 2, 0, h + p / 2, 0, 0, "#1c1840", 0.35, "#5a5496", 0.6, "#3a3570", 1, "#141030")),
        c.fill(),
        line(c, "#0c0820", 9),
        line(c, "#e6ac46", 5));
    };
  return (
    (i.kote = t.add(260, 300, (c, h, f) => {
      u(c, h, f);
      for (let p of [0.02, 0.24, 0.46]) l(c, h * p, f * 0.16, h * 0.16, f * 0.68);
      ((c.fillStyle = hc(c, 0, f * 0.02, 0, f * 0.1)),
        c.fillRect(-6, f * 0.03, h + 12, f * 0.07),
        (c.fillStyle = hc(c, 0, f * 0.9, 0, f)),
        c.fillRect(-6, f * 0.91, h + 12, f * 0.07));
      for (let p of [0.36, 0.62])
        ((c.fillStyle = "#6c49ca"), c.fillRect(-6, f * p, h + 12, f * 0.045), (c.fillStyle = "#b7a0f6"), c.fillRect(-6, f * p + 3, h + 12, 4));
    })),
    (i.sune = t.add(260, 340, (c, h, f) => {
      fillAll(c, h, f, "#26224f");
      for (let p of [0, 0.2, 0.4]) l(c, h * p, f * 0.06, h * 0.19, f * 0.86);
      for (let p of [0.3, 0.62])
        ((c.fillStyle = "#7a1830"), c.fillRect(-6, f * p, h + 12, f * 0.06), (c.fillStyle = "#e2506a"), c.fillRect(-6, f * p + 4, h + 12, 6));
      strokes(c, "rgba(12,8,34,0.5)", [
        [h * 0.7, 0, h * 0.76, f * 0.5, h * 0.7, f, 12],
        [h * 0.9, 0, h * 0.86, f * 0.5, h * 0.9, f, 12],
      ]);
    })),
    (i.knee = t.add(200, 200, (c, h, f) => {
      fillAll(c, h, f, lgrad(c, 0, 0, 0, f, 0, "#5a5496", 0.6, "#2c2756", 1, "#141030"));
      for (let [p, d, v] of [
        [0.42, "#e6ac46", 12],
        [0.27, "#7a1830", 10],
        [0.24, "#ffdc7a", 4],
      ])
        (s2(
          c,
          Array.from({ length: 6 }, (m, g) => [h / 2 + cos((g * PI) / 3) * h * p, f / 2 + sin((g * PI) / 3) * f * p]),
        ),
          c.closePath(),
          line(c, d, v));
      uc(c, h / 2, f / 2, 26, "#ffe08a", 0.42, -0.7);
    })),
    (i.blade = t.add(130, 700, (c, h, f) => {
      (fillAll(
        c,
        h,
        f,
        lgrad(
          c,
          0,
          0,
          h,
          0,
          0,
          "#ffffff",
          0.3,
          "#e6f2ff",
          0.42,
          "#a8bcdc",
          0.62,
          "#7f92bc",
          0.64,
          "#f0f8ff",
          0.67,
          "#6a7aa6",
          0.9,
          "#48527e",
          1,
          "#8a9ac4",
        ),
      ),
        c.beginPath(),
        c.moveTo(-8, -8));
      for (let p = 0; p <= 90; p++) {
        let d = (p / 90) * (f + 10),
          v = h * (0.31 + 0.055 * sin(p * 0.62) + 0.03 * sin(p * 1.7 + 1));
        c.lineTo(v, d);
      }
      (c.lineTo(-8, f + 10), c.closePath(), (c.fillStyle = "rgba(255,255,255,0.88)"), c.fill(), line(c, "rgba(190,220,255,0.9)", 4));
    })),
    (i.wrap = t.add(100, 320, (c, h, f) => {
      fillAll(c, h, f, "#efe6d2");
      let p = 9;
      for (let d = -1; d <= p; d++) {
        let v = (d * f) / p,
          m = f / p;
        for (let [g, _] of [
          [-6, h + 6],
          [h + 6, -6],
        ])
          (c.beginPath(),
            c.moveTo(g, v),
            c.lineTo(_, v + m),
            line(c, "#170f34", 21),
            c.beginPath(),
            c.moveTo(g, v),
            c.lineTo(_, v + m),
            line(c, "#5a3cb4", 14),
            c.beginPath(),
            c.moveTo(g, v - 3),
            c.lineTo(_, v + m - 3),
            line(c, "rgba(180,160,246,0.7)", 3));
      }
    })),
    (i.tsuba = t.add(220, 220, (c, h, f) => {
      let p = c.createRadialGradient(h / 2, f / 2, 10, h / 2, f / 2, h * 0.6);
      (p.addColorStop(0, "#4a4480"), p.addColorStop(0.6, "#262250"), p.addColorStop(1, "#100c28"), fillAll(c, h, f, p));
      for (let d of [-1, 1])
        (uc(c, h / 2 + d * 58, f / 2, 34, "#e8b04a", 0.42, d > 0 ? 0 : PI), uc(c, h / 2 + d * 58, f / 2, 27, "#080618", 0.42, d > 0 ? 0 : PI));
      for (let d = 0; d < 20; d++) {
        let v = (d / 20) * PI * 2;
        ((c.fillStyle = "#ffd884"), c.beginPath(), c.arc(h / 2 + cos(v) * h * 0.41, f / 2 + sin(v) * f * 0.41, 4.5, 0, 7), c.fill());
      }
    })),
    (i.saya = t.add(100, 500, (c, h, f) => {
      fillAll(c, h, f, lgrad(c, 0, 0, h, 0, 0, "#0c0820", 0.3, "#3a3468", 0.45, "#8078c0", 0.55, "#2a2450", 1, "#0c0820"));
      for (let [p, d] of [
        [0, 0.035],
        [0.16, 0.03],
        [0.34, 0.03],
        [0.965, 0.05],
      ])
        ((c.fillStyle = hc(c, 0, f * p, 0, f * (p + d))), c.fillRect(-6, f * p - (p ? 0 : 6), h + 12, f * d + 6));
      for (let p = 0; p < 9; p++)
        (c.beginPath(), c.moveTo(-6, f * (0.045 + p * 0.0125)), c.lineTo(h + 6, f * (0.05 + p * 0.0125)), line(c, p % 2 ? "#e2405a" : "#8a1a32", 6));
      uc(c, h * 0.5, f * 0.56, 24, "#e8b04a", 0.42, -0.7);
    })),
    (i.gold = t.ramp(0, "#a8661a", 0.35, "#f2b84c", 0.6, "#ffeaa0", 1, "#c98a2c")),
    (i.moon = t.ramp(0, "#fff9dc", 0.5, "#ffe9a0", 1, "#ffd05a")),
    (i.ghost = t.ramp(0, "#ffffff", 0.35, "#b8f2ff", 0.7, "#5ac8ff", 1, "#3a78ff")),
    (i.red = t.add(80, 160, (c, h, f) => {
      (fillAll(c, h, f, lgrad(c, 0, 0, 0, f, 0, "#e04a62", 0.5, "#b8243e", 1, "#741428")),
        ps(c, e, h, f, 14, "rgba(70,6,22,0.45)", 60, 4),
        ps(c, e, h, f, 8, "rgba(255,170,170,0.4)", 50, 3));
    })),
    (i.straw = t.add(120, 160, (c, h, f) => {
      fillAll(c, h, f, "#d8b06a");
      for (let p = 0; p < 12; p++) strokes(c, "rgba(110,70,24,0.6)", [[-6, (p * f) / 11, h / 2, (p * f) / 11 + 9, h + 6, (p * f) / 11, 5]]);
      ps(c, e, h, f, 14, "rgba(255,240,190,0.5)", 40, 3);
    })),
    (i.tabi = t.ramp(0, "#3a3668", 1, "#18142e")),
    (i.glove = t.ramp(0, "#3e3870", 0.6, "#262250", 1, "#141030")),
    (i.hair = hairTex(t, [0, "#a8b4e8", 0.3, "#e6ecff", 0.65, "#ffffff", 0.85, "#c8e6ff", 1, "#7fb8ff"], "#7a88cc", "#ffffff")),
    (i.hairD = hairTex(t, [0, "#7484c8", 0.4, "#b4c4f0", 0.75, "#d4e8ff", 1, "#6aa0ff"], "#5868b0", "#ffffff")),
    (i.cape = t.add(620, 700, (c, h, f) => {
      fillAll(c, h, f, lgrad(c, 0, 0, 0, f, 0, "#1a1640", 0.35, "#2b2566", 0.68, "#46409c", 0.86, "#5a78e0", 0.96, "#86d4ff", 1, "#e0fbff"));
      let p = c.createRadialGradient(h / 2, f * 0.52, 40, h / 2, f * 0.52, 210);
      (p.addColorStop(0, "rgba(255,244,200,0.55)"),
        p.addColorStop(1, "rgba(160,170,255,0)"),
        (c.fillStyle = p),
        c.fillRect(0, 0, h, f),
        (c.fillStyle = "#fff2c4"),
        c.beginPath(),
        c.arc(h / 2, f * 0.52, 112, 0, 7),
        c.fill(),
        (c.fillStyle = "rgba(240,206,130,0.55)"));
      for (let [d, v, m] of [
        [-36, -24, 20],
        [22, 30, 26],
        [44, -40, 13],
        [-20, 54, 12],
      ])
        (c.beginPath(), c.arc(h / 2 + d, f * 0.52 + v, m, 0, 7), c.fill());
      for (let [d, v, m, g] of [
        [0.36, 0.5, 250, "#3f3990"],
        [0.62, 0.56, 320, "#37317f"],
        [0.45, 0.62, 360, "#322b78"],
        [0.66, 0.44, 130, "#4a44a0"],
      ]) {
        let _ = h * d - m / 2,
          b = f * v,
          S = 15;
        (c.beginPath(),
          c.moveTo(_ + S, b - S),
          c.lineTo(_ + m - S, b - S),
          c.arc(_ + m - S, b, S, -PI / 2, PI / 2),
          c.lineTo(_ + S, b + S),
          c.arc(_ + S, b, S, PI / 2, PI * 1.5),
          c.closePath(),
          (c.fillStyle = g),
          c.fill(),
          line(c, "rgba(206,210,255,0.75)", 3.4));
      }
      (strokes(
        c,
        "rgba(12,8,40,0.45)",
        Array.from({ length: 12 }, (d, v) => {
          let m = ((v + 0.4) * h) / 12;
          return [m, 0, m + 12 * sin(v * 2), f * 0.5, m - 6, f, 12 + (v % 3) * 4];
        }),
      ),
        strokes(
          c,
          "rgba(210,240,255,0.7)",
          Array.from({ length: 24 }, (d, v) => {
            let m = ((v + e()) * h) / 24;
            return [m, f * (0.78 + e() * 0.12), m + 5, f * 0.92, m, f * 1.02, 7];
          }),
        ));
    })),
    (i.map = t.texture()),
    i
  );
}
var ka = {
    by: 0,
    bz: 0,
    hip: [0, 0, 0],
    chest: [0.08, -0.2, 0],
    head: [0, 0.15, 0],
    hr: [-0.78, 1.72, 0.72],
    sw: [-0.42, 0.86, 0.34],
    lh: 1,
    hl: [0.6, 1.6, 0.5],
    fr: [-0.42, 0, -0.35],
    fl: [0.42, 0, 0.35],
    spin: 0,
    saya: 0,
  },
  Un = (...i) => keys(ka, i),
  uo = { chest: [-0.15, -0.55, 0], hr: [-0.6, 3.25, 0.1], sw: [-0.35, 0.75, -0.6], hip: [0, -0.2, 0], fl: [0.45, 0, 0.6], fr: [-0.45, 0, -0.6] },
  Xs = {
    chest: [0.5, 0.6, 0],
    hr: [0.5, 1.25, 1.2],
    sw: [0.75, -0.42, 0.7],
    hip: [0.1, 0.3, 0],
    by: -0.22,
    bz: 0.35,
    fr: [-0.45, 0, 0.75],
    fl: [0.5, 0, -0.65],
  },
  ah = {
    by: -0.55,
    chest: [0.45, 0.65, 0],
    hip: [0.1, 0.35, 0],
    head: [-0.4, -0.75, 0],
    hr: [0.15, 1.35, 0.75],
    sw: [0.35, -0.1, -1],
    lh: 1,
    saya: 1,
    fr: [-0.4, 0, 0.75],
    fl: [0.65, 0, -0.75],
  },
  r2 = {
    by: -0.45,
    chest: [0.3, -0.75, 0],
    hip: [0.1, -0.4, 0],
    head: [-0.2, 0.7, 0],
    hr: [-1.45, 1.75, 0.85],
    sw: [-0.95, 0.12, 0.5],
    lh: 0,
    hl: [0.9, 1.5, -0.4],
    saya: 0,
    fr: [-0.45, 0, 1.1],
    fl: [0.5, 0, -1.1],
  },
  Vi = {
    kesa1: Un([0, {}], [24, uo, "o"], [30, { ...uo, chest: [-0.2, -0.7, 0] }], [36, Xs, "q"], [44, Xs]),
    kesa2: Un(
      [0, Xs],
      [16, { ...Xs, chest: [0.4, 0.95, 0], hr: [0.75, 1.1, 0.4], sw: [0.8, -0.45, -0.3] }, "o"],
      [21, {}],
      [
        27,
        {
          chest: [-0.05, -0.65, 0],
          hr: [-1, 2.75, 0.8],
          sw: [-0.75, 0.6, 0.45],
          by: 0,
          bz: 0.4,
          hip: [0, -0.3, 0],
          fr: [-0.45, 0, -0.5],
          fl: [0.45, 0, 0.7],
        },
        "q",
      ],
      [36, {}],
    ),
    tsuki: Un(
      [0, { chest: [-0.05, -0.65, 0], hr: [-1, 2.75, 0.8], sw: [-0.75, 0.6, 0.45] }],
      [
        18,
        {
          by: -0.3,
          chest: [0.15, -0.95, 0],
          hip: [0, -0.4, 0],
          head: [0, 0.8, 0],
          hr: [-0.75, 2, -0.55],
          sw: [0.05, 0.02, 1],
          fl: [0.4, 0, 0.7],
          fr: [-0.5, 0, -0.8],
        },
        "o",
      ],
      [30, { bz: -0.25 }],
      [
        35,
        {
          chest: [0.35, 0.35, 0],
          hip: [0.15, 0.2, 0],
          head: [-0.2, -0.3, 0],
          hr: [-0.1, 1.95, 1.75],
          sw: [0, 0, 1],
          bz: 0.7,
          fr: [-0.4, 0, 1],
          fl: [0.45, 0, -1.1],
        },
        "q",
      ],
      [54, {}],
      [80, REST],
    ),
    iaiUp: Un([0, {}], [30, ah, "o"], [60, { ...ah, by: -0.68 }]),
    iaiUp2: Un([0, r2], [14, ah, "o"], [40, { ...ah, by: -0.68 }]),
    iaiCut: Un([0, ah], [4, r2, "q"], [24, r2], [52, REST]),
    kabuto: Un(
      [0, {}],
      [15, { by: -0.6, chest: [0.4, 0, 0], hr: [-0.3, 1.4, 0.9], sw: [0, 0.8, 0.4] }, "o"],
      [24, { by: 0.1, chest: [-0.35, 0, 0], hr: [-0.1, 3.35, -0.15], sw: [0.05, 0.35, -0.95], fr: [-0.35, 0.7, -0.7], fl: [0.4, 1, 0.35] }, "o"],
      [46, { chest: [-0.45, 0, 0] }],
      [
        54,
        {
          by: -0.6,
          chest: [0.75, 0, 0],
          head: [-0.5, 0, 0],
          hr: [-0.05, 1.05, 1.5],
          sw: [0, -0.3, 1],
          fr: [-0.55, 0, -0.75],
          fl: [0.55, 0, 0.75],
          hip: [0.2, 0, 0],
        },
        "i",
      ],
      [80, {}],
      [106, REST],
    ),
    mawari: Un(
      [0, {}],
      [
        22,
        { by: -0.4, chest: [0.25, -1, 0], hip: [0, -0.5, 0], hr: [-1.2, 1.6, -0.2], sw: [-0.6, 0, -0.85], fr: [-0.65, 0, -0.5], fl: [0.6, 0, 0.5] },
        "o",
      ],
      [30, { spin: -0.4 }],
      [44, { spin: TAU, chest: [0.25, 0.3, 0], hr: [-1.05, 1.65, 0.8], sw: [-0.9, 0, 0.5] }, "o"],
      [62, { chest: [0.3, 0.6, 0], hr: [0.2, 1.6, 1.1], sw: [0.9, 0, 0.4] }],
      [66, {}],
      [86, { ...ka, spin: TAU }],
    ),
    mawari2: Un(
      [0, { spin: 0, hr: [-1.05, 1.65, 0.8], sw: [-0.9, 0, 0.5] }],
      [
        20,
        { by: -0.55, spin: -0.7, chest: [0.3, -1.1, 0], hr: [-1.2, 1.4, -0.3], sw: [-0.6, 0.1, -0.85], fr: [-0.7, 0, -0.5], fl: [0.7, 0, 0.5] },
        "o",
      ],
      [36, { spin: TAU, by: -0.3, chest: [0.25, 0.4, 0], hr: [-1.1, 1.65, 0.9], sw: [-0.95, 0, 0.35] }, "o"],
      [52, {}],
      [70, { ...ka, spin: TAU }],
    ),
    hiza: Un([0, {}], [10, { by: -0.3, chest: [0.3, 0, 0], hr: [0, 1.7, 0.8], sw: [0, 1, 0.1], head: [0.2, 0, 0] }]),
    arawa: Un([0, uo], [18, { ...uo, chest: [-0.25, -0.75, 0] }], [27, { ...uo, chest: [-0.28, -0.8, 0] }], [32, Xs, "q"], [48, Xs], [68, REST]),
    kamae: Un(
      [0, {}],
      [12, { by: -0.25, chest: [0.1, -0.35, 0], hr: [-0.75, 2.2, 0.9], sw: [1, 0.12, 0.12], lh: 0, hl: [0.95, 2.3, 1], head: [0, 0.3, 0] }, "o"],
      [96, {}],
      [104, uo],
      [112, Xs, "q"],
      [124, Xs],
      [138, REST],
    ),
    kaeshi: Un(
      [0, { by: -0.25, hr: [-0.75, 2.2, 0.9], sw: [1, 0.12, 0.12] }],
      [20, { ...uo, by: -0.35, chest: [-0.2, -1.1, 0] }, "o"],
      [33, { ...Xs, chest: [0.55, 0.95, 0] }, "q"],
      [48, {}],
      [62, REST],
    ),
    zan: (i) => Un([0, i ? Xs : uo], [2, i ? Xs : uo]),
    hoe: Un(
      [0, {}],
      [18, { by: -0.2, chest: [0.3, 0, 0], hr: [-0.4, 1.3, 0.8], sw: [0, -1, 0.3] }],
      [34, { by: 0.05, chest: [-0.3, 0, 0], head: [-0.35, 0, 0], hr: [-1.35, 3, 0.3], sw: [-0.35, 1, 0.1], lh: 0, hl: [1.3, 1.9, 0.4] }, "o"],
      [70, {}],
      [92, REST],
    ),
    down: Un(
      [0, { chest: [-0.4, 0, 0] }],
      [
        16,
        {
          by: -0.95,
          chest: [0.7, 0, 0.1],
          head: [0.4, 0, 0],
          hr: [-0.75, 1.2, 1.05],
          sw: [0.05, -1, 0.15],
          lh: 1,
          fr: [-0.4, 0, -0.95],
          fl: [0.45, 0, 0.5],
        },
        "i",
      ],
    ),
    broke: Un(
      [0, { chest: [-0.5, 0.3, 0], hr: [-1.3, 2.4, 0.2], lh: 0, hl: [1.3, 2.4, 0.2], head: [-0.4, 0, 0] }],
      [24, { by: -0.8, chest: [0.6, 0, 0], head: [0.3, 0, 0], hr: [-0.7, 1.2, 1], sw: [0, -1, 0.15], lh: 1 }],
      [58, {}],
      [72, { by: 0.1, chest: [-0.35, 0, 0], head: [-0.4, 0, 0], hr: [-1.35, 3.1, 0.3], sw: [-0.3, 1, 0], lh: 0, hl: [1.4, 2.6, 0.3] }, "q"],
      [108, {}],
      [128, REST],
    ),
  },
  IP = [Vi.zan(0), Vi.zan(1)],
  F5 = {
    iron: [0.5, 0.48, 0.8],
    lace: [0.56, 0.5, 0.82],
    gold: [0.72, 0.48, 0.46],
    red: [0.56, 0.36, 0.56],
    hair: [0.6, 0.68, 0.96],
    cloth: [0.5, 0.48, 0.8],
    straw: [0.7, 0.56, 0.6],
  },
  U5 = { iron: "#080618", lace: "#170e3a", gold: "#5a3208", red: "#2c050e", hair: "#34448c", cloth: "#0f0d2a", straw: "#4c2e10" },
  ae = (i, t, e) => ({ r: t, ln: U5[i], st: F5[i], ...e }),
  o2 = [0, 0, 1],
  u2 = [
    [-0.12, 0.5, 0.4],
    [0.05, 0.54, 0.43],
    [0.3, 0.6, 0.47],
    [0.6, 0.645, 0.5],
    [0.84, 0.6, 0.47],
    [1, 0.46, 0.37],
    [1.12, 0.26, 0.25],
    [1.32, 0.17, 0.17],
  ],
  cp = (i) => {
    let t = 0;
    for (; t < 1 && sampleRow(u2, t)[0] < i;) t += 0.01;
    return sampleRow(u2, t);
  },
  fc = (i) => {
    let t = Math.hypot(...i) || 1;
    return i.map((e) => e / t);
  },
  lh = (i, t) => Array.from({ length: i + 1 }, (e, n) => t((n / i) * TAU)),
  up = (i, t) => [abs(((i + 1.25) % 1) - 0.5) * 2, t],
  C0 = (i, t, e, n, { nu: s = 12, d0: r = 0.012, d1: o = 0.052, ends: a = 1, tile: u = 1, over: l = 0.2, ...c } = {}) => {
    let h = [
        [-0.012, -l],
        [r, -l * 0.5],
        [lerp(r, o, 0.72), 0.6],
        [o, 0.96],
        [o * 0.7, 1.03],
        [-0.014, 0.96],
      ],
      f = [0, 0.05, 0.6, 0.94, 1, 1];
    for (let p = 0; p < t; p++)
      i.surf(
        s,
        5,
        (d, v) => {
          let m = Math.round(v * 5),
            [g, _] = h[m],
            b = g - (a && (d < 1e-4 || d > 0.9999) ? 0.055 : 0),
            [S, M] = e(d, (p + _) / t);
          return [S[0] + M[0] * b, S[1] + M[1] * b, S[2] + M[2] * b];
        },
        { flip: !0, uv: (d, v) => [u === 1 ? d : abs(((d * u) % 2) - 1), f[Math.round(v * 5)]], ...ae("lace", n(p)), ...c },
      );
  },
  Nw = (i) => {
    let t = [];
    for (let e = i.length - 2; e >= 0; e -= 2) t.push(-i[e], i[e + 1]);
    return t;
  },
  z5 = [-0.06, -0.19, 0.17, -0.21, 0.25, 0.13, 0.14, 0.2, -0.06, 0.17],
  a2 = null;
function Fw() {
  if (a2) return a2;
  let i = D5(),
    t = { T: i },
    e = rng(3),
    n = (u) => i.row[clamp(u, 0, 5)],
    s = (u, l) => {
      let c = new Builder(ae("iron", i.iron));
      (l(c), (t[u] = c.build()));
    };
  ((a2 = t),
    s("dou", (u) => {
      (u.surf(
        36,
        18,
        (l, c) => {
          let h = l * TAU,
            [f, p, d] = sampleRow(u2, c);
          return [sin(h) * p, f, cos(h) * d];
        },
        { wrap: !0 },
      ),
        C0(
          u,
          5,
          (l, c) => {
            let h = l * TAU + PI,
              [f, p, d] = cp(lerp(0.86, 0, c));
            return [
              [sin(h) * p, f, cos(h) * d],
              [sin(h), 0, cos(h)],
            ];
          },
          (l) => n(l + 1),
          { nu: 40, ends: 0, tile: 6 },
        ),
        u.surf(
          20,
          10,
          (l, c) => {
            let h = (l - 0.5) * 1.9,
              f = l < 1e-4 || l > 0.9999 || c < 1e-4 || c > 0.9999 ? 0.02 : 0.085,
              [p, d, v] = cp(lerp(0.88, 0.17, c));
            return [sin(h) * (d + f), p, cos(h) * (v + f)];
          },
          { ...ae("iron", i.tsuru), flip: !0, g: -0.3 },
        ),
        u.surf(
          28,
          4,
          (l, c) => {
            let h = (l - 0.5) * 3.6,
              [f, p, d] = cp(lerp(1.06, 0.83, c)),
              v = [0, 0.075, 0.1, 0.095, 0.03][Math.round(c * 4)];
            return [sin(h) * (p + v), f, cos(h) * (d + v)];
          },
          { ...ae("iron", i.gilt), flip: !0, g: -0.3, uv: (l, c) => [abs(((l * 4) % 2) - 1), c] },
        ));
      for (let l of [-1, 1])
        (u.tube(
          [
            [l * 0.32, 0.86, -0.42],
            [l * 0.36, 1.1, -0.2],
            [l * 0.37, 1.16, 0.06],
            [l * 0.33, 1.02, 0.34],
            [l * 0.29, 0.88, 0.5],
          ],
          [
            [0.12, 0.04],
            [0.15, 0.05],
            [0.15, 0.05],
            [0.13, 0.045],
            [0.08, 0.04],
          ],
          ae("red", i.red, { up: [0, 1, 0.2], n: 14, m: 12, g: -0.25 }),
        ),
          u.tube(
            [
              [l * 0.29, 0.9, 0.53],
              [l * 0.29, 0.83, 0.57],
            ],
            0.055,
            ae("gold", i.gold, { n: 3, m: 12, g: -1 }),
          ));
      (C0(
        u,
        3,
        (l, c) => {
          let h = (l - 0.5) * 0.26;
          return [[-0.42 + h, 0.8 - c * 0.44, 0.53 - (h - 0.1) ** 2 * 0.8 - c * 0.02], fc([-0.35 + h, 0.1, 1])];
        },
        (l) => n(l * 2 + 1),
        { nu: 6 },
      ),
        u
          .at(0.43, 0.6, 0.545, -0.03, 0.42, 0)
          .plate([-0.12, -0.2, 0, -0.26, 0.12, -0.2, 0.13, 0.17, 0, 0.22, -0.13, 0.17], 0.06, ae("red", i.fuki, { bulge: 0.5 }))
          .off());
      for (let l of [-1, 1])
        (u.tube(
          [
            [0, 0.9, 0.6],
            [l * 0.1, 0.97, 0.62],
            [l * 0.17, 0.9, 0.6],
            [l * 0.1, 0.84, 0.62],
            [0, 0.89, 0.62],
          ],
          0.026,
          ae("red", i.red, { n: 16, m: 7, lw: 0.7 }),
        ),
          u.tube(
            [
              [0, 0.89, 0.61],
              [l * 0.05, 0.76, 0.64],
              [l * 0.07, 0.62, 0.62],
            ],
            [
              [0.024, 0.024],
              [0.026, 0.026],
              [0.04, 0.04],
            ],
            ae("red", i.red, { n: 8, m: 7, lw: 0.7 }),
          ));
      (u.ball(0, 0.9, 0.625, 0.045, 0.045, 0.035, ae("gold", i.gold, { n: 7, m: 10, g: -1 })),
        u.surf(
          36,
          5,
          (l, c) => {
            let h = l * TAU,
              f = [0, 0.05, 0.075, 0.07, 0.045, 0][Math.round(c * 5)] + 0.012 * sin(h * 9 + c * 3),
              [, p, d] = cp(0);
            return [sin(h) * (p + f), 0.12 - c * 0.24, cos(h) * (d + f)];
          },
          { ...ae("red", i.red), flip: !0, uv: (l, c) => [abs(((l * 6) % 2) - 1), c] },
        ),
        u.ball(0.3, 0, 0.46, 0.13, 0.1, 0.09, ae("red", i.red, { n: 9, m: 14 })));
      for (let [l, c] of [
        [0.24, -0.46],
        [0.42, -0.4],
      ])
        u.tube(
          [
            [0.3, -0.02, 0.48],
            [lerp(0.3, l, 0.6), c * 0.5, 0.58],
            [l, c, 0.6],
          ],
          [
            [0.06, 0.03],
            [0.085, 0.03],
            [0.1, 0.02],
          ],
          ae("red", i.red, { n: 8, m: 10 }),
        );
    }),
    s("kusa", (u) => {
      (u.tube(
        [
          [-0.19, 0.02, 0],
          [0, 0.03, 0.03],
          [0.19, 0.02, 0],
        ],
        [
          [0.045, 0.035],
          [0.05, 0.04],
          [0.045, 0.035],
        ],
        ae("gold", i.gold, { up: [0, 1, 0], n: 6, m: 10, g: -1 }),
      ),
        C0(
          u,
          5,
          (l, c) => {
            let h = lerp(0.2, 0.31, c),
              f = (l - 0.5) * 2 * h;
            return [[f, -0.02 - c * 0.8, 0.02 + c * 0.05 - f * f * 0.7], fc([f * 1.4, 0.06, 1])];
          },
          (l) => (l === 4 ? i.rowX : n(l + 1)),
          { nu: 8 },
        ));
    }),
    s("sode", (u) => {
      (C0(
        u,
        6,
        (l, c) => {
          let h = lerp(0.36, 0.45, c),
            f = (l - 0.5) * 2 * h;
          return [[f, -0.05 - c * 1.02, 0.07 + c * 0.09 - f * f * 0.75], fc([f * 1.5, 0.08, 1])];
        },
        (l) => (l === 5 ? i.rowX : n(l)),
        { nu: 12, tile: 1, d1: 0.06 },
      ),
        u.tube(
          [
            [-0.38, 0, -0.03],
            [-0.2, 0.035, 0.05],
            [0, 0.045, 0.085],
            [0.2, 0.035, 0.05],
            [0.38, 0, -0.03],
          ],
          [
            [0.07, 0.035],
            [0.1, 0.05],
            [0.105, 0.055],
            [0.1, 0.05],
            [0.07, 0.035],
          ],
          ae("iron", i.iron, { up: [0, 0, 1], n: 14, m: 14, g: -0.4 }),
        ),
        u.tube(
          [
            [-0.4, 0.07, -0.05],
            [-0.2, 0.12, 0.05],
            [0, 0.135, 0.085],
            [0.2, 0.12, 0.05],
            [0.4, 0.07, -0.05],
          ],
          0.026,
          ae("gold", i.gold, { n: 14, m: 8, g: -1, lw: 0.7 }),
        ));
      for (let l of [-1, 1])
        (u.tube(
          [
            [0, 0.03, 0.16],
            [l * 0.1, 0.09, 0.17],
            [l * 0.16, 0.02, 0.15],
            [l * 0.08, -0.03, 0.16],
            [0, 0.02, 0.17],
          ],
          0.024,
          ae("red", i.red, { n: 14, m: 7, lw: 0.7 }),
        ),
          u.tube(
            [
              [0, 0.02, 0.17],
              [l * 0.04, -0.1, 0.18],
              [l * 0.05, -0.22, 0.17],
            ],
            [
              [0.022, 0.022],
              [0.024, 0.024],
              [0.04, 0.04],
            ],
            ae("red", i.red, { n: 7, m: 7, lw: 0.7 }),
          ));
    }),
    s("kabuto", (u) => {
      (u.surf(
        96,
        14,
        (f, p) => {
          let d = f * TAU,
            v = 0.06 + p * (PI / 2 - 0.06),
            m = 1 + 0.03 * abs(cos(d * 8)) ** 5 * sin(v),
            g = 0.515 * sin(v) ** 0.88 * m;
          return [sin(d) * g, 0.55 * cos(v) * (1 + 0.02 * abs(cos(d * 8)) ** 5) + 0.02, cos(d) * g * 1.03];
        },
        { ...ae("iron", i.bowl), wrap: !0, flip: !0, g: -0.25, uv: (f, p) => [1 - abs(((f * 16) % 1) - 0.5) * 2, p] },
      ),
        u.tube(
          lh(32, (f) => [sin(f) * 0.525, 0.02, cos(f) * 0.54]),
          [
            [0.05, 0.03],
            [0.05, 0.03],
          ],
          ae("gold", i.gold, { up: [0, 1, 0], n: 40, m: 8, g: -1 }),
        ));
      for (let [f, p, d] of [
        [0.13, 0.555, 0.03],
        [0.07, 0.6, 0.03],
      ])
        u.tube(
          lh(12, (v) => [sin(v) * f, p, cos(v) * f]),
          d,
          ae("gold", i.gold, { n: 18, m: 8, g: -1 }),
        );
      u.ball(0, 0.6, 0, 0.055, 0.075, 0.055, ae("gold", i.gold, { n: 7, m: 10, g: -1 }));
      {
        let f = [],
          p = [];
        for (let d = 0; d <= 14; d++) {
          let v = (d / 14 - 0.5) * 2.1;
          (f.push([sin(v) * 0.6, 0.04 - 0.04 * cos(v), cos(v) * 0.62]), p.push([sin(v) * 0.7, 0.02 - 0.06 * cos(v), cos(v) * 0.72]));
        }
        (u.tube(
          f,
          [
            [0.03, 0.015],
            [0.1, 0.022],
            [0.11, 0.026],
            [0.1, 0.022],
            [0.03, 0.015],
          ],
          ae("iron", i.iron, { up: [0, 1, 0], n: 22, m: 12, g: -0.4 }),
        ),
          u.tube(
            p,
            [
              [0.008, 0.008],
              [0.024, 0.024],
              [0.026, 0.026],
              [0.024, 0.024],
              [0.008, 0.008],
            ],
            ae("gold", i.gold, { n: 22, m: 8, g: -1, lw: 0.7 }),
          ));
      }
      C0(
        u,
        4,
        (f, p) => {
          let d = 0.78 + f * (TAU - 1.56),
            v = 0.5 + 0.36 * max(0, p) ** 0.9;
          return [[sin(d) * v, 0.02 - 0.37 * p, cos(d) * v], fc([sin(d), 0.75, cos(d)])];
        },
        (f) => (f === 3 ? i.rowX : n(f * 2)),
        { nu: 44, tile: 6, d1: 0.05 },
      );
      for (let f of [-1, 1])
        u.at(f * 0.53, -0.03, 0.42, -0.1, f * 0.62, f * -0.08)
          .plate(f > 0 ? z5 : Nw(z5), 0.055, ae("red", i.fuki, { bulge: 0.4 }))
          .off();
      let l = (f, p, d, v = 0) =>
          Array.from({ length: 33 }, (m, g) => {
            let _ = PI - 0.3 + (g / 32) * (PI + 0.6);
            return [cos(_) * f, 1.06 + v + sin(_) * f * 0.97, d];
          }),
        c = (f, p) => (d) => {
          let v = max(0, sin(PI * d)) ** 0.75;
          return [f * v + 0.001, p * v + 0.001];
        },
        h = (f) => {
          let p = cos(f),
            d = sin(f);
          return [p, d * (1 - 0.35 * abs(p))];
        };
      u.at(0, 0.04, 0.6, -0.14)
        .tube(l(0.86, 0, 0), c(0.17, 0.05), ae("gold", i.gold, { up: o2, n: 44, m: 14, shape: h, g: -1 }))
        .tube(l(0.87, 0, 0.042, 0.005), c(0.095, 0.03), ae("gold", i.moon, { up: o2, n: 44, m: 10, b: 2.5, lw: 0.4 }))
        .off();
      for (let [f, p, d] of [
        [0, 0.2, 0.12],
        [-0.13, 0.15, 0.085],
        [0.13, 0.15, 0.085],
        [-0.23, 0.11, 0.06],
        [0.23, 0.11, 0.06],
      ])
        u.ball(f, p, 0.655 - abs(f) * 0.25, d, d * 0.9, 0.055, ae("gold", i.gold, { n: 8, m: 14, g: -1 }));
      (u.tube(
        Array.from({ length: 21 }, (f, p) => [cos((p / 20) * TAU) * 0.066, 0.2 + sin((p / 20) * TAU) * 0.066, 0.704]),
        0.014,
        ae("gold", i.gold, { n: 40, m: 7, g: -1, lw: 0.5 }),
      ),
        u.ball(0, 0.2, 0.7, 0.062, 0.062, 0.05, ae("red", i.red, { n: 14, m: 22, g: -0.6, lw: 0.4 })));
    }),
    s("men", (u) => {
      let l = (c, h, f, p, d, v) => Math.exp(-((c - f) ** 2) / d - (h - p) ** 2 / v);
      (u.ball(0, -0.06, 0, 0.37, 0.44, 0.38, ae("iron", i.glove, { n: 16, m: 20 })),
        u.ball(
          0,
          -0.1,
          0.03,
          0.36,
          0.42,
          0.38,
          ae("red", i.men, {
            n: 30,
            m: 40,
            g: -0.45,
            f: (c, h, f) =>
              f < 0
                ? 0.96
                : 1 +
                  f *
                    (0.26 * l(c, h, 0, -0.1, 0.018, 0.02) +
                      0.12 * l(c, h, 0, 0.12, 0.012, 0.06) +
                      0.13 * (l(c, h, 0.46, -0.18, 0.05, 0.05) + l(c, h, -0.46, -0.18, 0.05, 0.05)) +
                      0.13 * (l(c, h, 0.4, 0.36, 0.07, 0.018) + l(c, h, -0.4, 0.36, 0.07, 0.018)) -
                      0.1 * (l(c, h, 0.4, 0.13, 0.03, 0.014) + l(c, h, -0.4, 0.13, 0.03, 0.014)) +
                      0.1 * l(c, h, 0, -0.9, 0.05, 0.03) -
                      0.07 * l(c, h, 0, -0.5, 0.06, 0.03)),
          }),
        ));
      for (let c of [-1, 1]) {
        u.at(c * 0.145, -0.035, 0.345, -0.05, c * 0.42, c * 0.4)
          .ball(0, 0, 0, 0.095, 0.036, 0.04, ae("iron", i.ghost, { n: 10, m: 14, b: 2.62, lw: 0.5 }))
          .off();
        for (let [h, f, p] of [
          [0, 1, 0.036],
          [0.05, 0.7, 0.026],
        ])
          u.clump(
            [
              [c * 0.2, -0.02 + h, 0.36],
              [c * (0.2 + 0.17 * f), 0.07 + h, 0.33],
              [c * (0.2 + 0.36 * f), 0.24 + h, 0.2],
            ],
            [
              [0.03, 0.02],
              [p, 0.02],
              [0, 0],
            ],
            ae("iron", i.ghost, { out: () => [0, 0, 1], n: 8, m: 6, b: 2.4, lw: 0, w: (d, v) => v * v }),
          );
        (tooth(u, [c * 0.115, -0.24, 0.4], [c * 0.13, -0.4, 0.425], 0.024, ae("gold", i.gold, { lw: 0.6, g: -0.6 })),
          tooth(u, [c * 0.085, -0.37, 0.39], [c * 0.095, -0.24, 0.41], 0.022, ae("gold", i.gold, { lw: 0.6, g: -0.6 })));
        for (let [h, f, p, d, v, m, g] of [
          [0.05, -0.215, 0.44, 0.27, -0.3, 0.42, 0.055],
          [0.04, -0.2, 0.44, 0.24, -0.2, 0.46, 0.05],
        ])
          u.clump(
            [
              [c * h, f, p],
              [c * lerp(h, d, 0.45), f + 0.035, p + 0.04],
              [c * d, v + 0.03, m - 0.03],
              [c * (d + 0.15), v - 0.13, m - 0.12],
            ],
            [
              [0.03, 0.025],
              [g, 0.035],
              [g * 0.8, 0.03],
              [0, 0],
            ],
            ae("hair", i.hair, { out: () => [0, 0.5, 1], n: 11, m: 8, lw: -0.9, w: (_, b) => b * b * 0.35 }),
          );
        for (let [h, f, p, d] of [
          [0.06, 0.13, 0.3, 0.3],
          [0.13, 0.12, 0.4, 0.2],
        ])
          u.clump(
            [
              [c * h, f - 0.05, 0.39],
              [c * lerp(h, p, 0.5), f + 0.06, 0.37],
              [c * p, d, 0.24],
            ],
            [
              [0.03, 0.02],
              [0.045, 0.03],
              [0, 0],
            ],
            ae("hair", i.hair, { out: () => [0, 0.3, 1], n: 8, m: 8, lw: -0.9 }),
          );
      }
      for (let c = 0; c < 9; c++) {
        let h = (c - 4) / 4,
          f = 0.62 - abs(h) * 0.2;
        u.clump(
          [
            [h * 0.17, -0.4, 0.33 - abs(h) * 0.06],
            [h * 0.23, -0.44 - f * 0.28, 0.5 - abs(h) * 0.1],
            [h * 0.2, -0.44 - f * 0.66, 0.6 - abs(h) * 0.1],
            [h * 0.1, -0.44 - f, 0.58],
          ],
          [
            [0.045, 0.03],
            [0.068, 0.045],
            [0.05, 0.035],
            [0, 0],
          ],
          ae("hair", c % 3 === 1 ? i.hairD : i.hair, { out: (p) => [p[0], 0, 0.4], n: 10, m: 8, lw: -0.9, w: (p, d) => d * d * 0.7 }),
        );
      }
      C0(
        u,
        3,
        (c, h) => {
          let f = (c - 0.5) * 2.9,
            p = 0.33 + 0.1 * h;
          return [[sin(f) * p, -0.46 - h * 0.26, cos(f) * p - 0.02], fc([sin(f), 0.35, cos(f)])];
        },
        (c) => n(c * 2),
        { nu: 18, tile: 3 },
      );
      for (let [c, h, f, p, d] of [
        [9, 0.46, 1, 0.13, 0],
        [10, 0.56, 0.78, 0.12, 0.5],
        [9, 0.62, 0.52, 0.11, 0],
      ])
        for (let v = 0; v < c; v++) {
          let m = PI + ((v + d) / (c - 1 + d) - 0.5) * 2.3,
            g = sin(m),
            _ = cos(m),
            b = f * (0.85 + e() * 0.3);
          u.clump(
            [
              [g * 0.4, -0.08, _ * 0.4],
              [g * h, -0.28, _ * h],
              [g * (h + 0.1), -0.28 - b * 0.45, _ * (h + 0.16)],
              [g * (h + 0.02), -0.28 - b, _ * (h + 0.2)],
            ],
            [
              [0.07, 0.05],
              [p, 0.08],
              [p * 0.85, 0.07],
              [0, 0],
            ],
            ae("hair", v % 3 === 1 ? i.hairD : i.hair, { out: () => [g, 0.15, _], n: 11, m: 8, lw: -0.95, w: (S, M) => M * M }),
          );
        }
    }));
  let r = (u, l, c) => (h, f) => {
    let p = 1 + l * sin(h * u + f * c) + l * 0.6 * sin(f * 17 + h * 2);
    return [cos(h) * p, sin(h) * p];
  };
  (s("uarm", (u) => {
    u.tube(
      [
        [0, 0.16, 0],
        [0, -0.2, 0],
        [0, -0.5, 0],
        [0, -0.78, 0],
      ],
      [
        [0.2, 0.21],
        [0.27, 0.28],
        [0.29, 0.3],
        [0.17, 0.18],
      ],
      ae("cloth", i.cloth, { n: 14, m: 24, uv: up, shape: r(5, 0.045, 5) }),
    );
  }),
    s("farm", (u) => {
      (u.tube(
        [
          [0, 0.07, 0],
          [0, -0.22, 0],
          [0, -0.5, 0],
          [0, -0.69, 0],
        ],
        [
          [0.17, 0.18],
          [0.215, 0.225],
          [0.19, 0.2],
          [0.135, 0.14],
        ],
        ae("iron", i.kote, { n: 12, m: 24, uv: up, g: -0.3 }),
      ),
        u.tube(
          lh(16, (l) => [sin(l) * 0.185, 0.03, cos(l) * 0.195]),
          0.04,
          ae("red", i.red, { n: 20, m: 8 }),
        ));
    }),
    s("hand", (u) => {
      u.ball(0, 0, -0.1, 0.12, 0.155, 0.1, ae("iron", i.glove, { n: 10, m: 14 }));
      for (let l = 0; l < 4; l++) {
        let c = (l - 1.5) * 0.074;
        u.tube(
          [-2.5, -1.9, -1.1, -0.3, 0.5, 1.3, 2].map((h) => [sin(h) * 0.115, c, cos(h) * 0.115]),
          [
            [0.036, 0.036],
            [0.043, 0.043],
            [0.046, 0.046],
            [0.046, 0.046],
            [0.045, 0.045],
            [0.043, 0.043],
            [0.03, 0.03],
          ],
          ae("iron", i.glove, { up: [0, 1, 0], n: 12, m: 9 }),
        );
      }
      (u.tube(
        [
          [0.08, 0.1, -0.12],
          [0.15, 0.13, 0],
          [0.09, 0.15, 0.13],
        ],
        [
          [0.05, 0.05],
          [0.048, 0.048],
          [0.035, 0.035],
        ],
        ae("iron", i.glove, { n: 7, m: 9 }),
      ),
        u
          .at(-0.03, 0, -0.155, 0.1, PI + 0.1, 0)
          .plate([-0.13, -0.14, 0.13, -0.14, 0.15, 0.06, 0.08, 0.17, -0.08, 0.17, -0.15, 0.06], 0.05, ae("iron", i.knee, { bulge: 0.6, g: -0.4 }))
          .off());
    }),
    s("thigh", (u) => {
      (u.tube(
        [
          [0, 0.16, 0],
          [0, -0.2, 0],
          [0, -0.6, 0],
          [0, -0.92, 0],
        ],
        [
          [0.3, 0.32],
          [0.36, 0.38],
          [0.38, 0.4],
          [0.2, 0.22],
        ],
        ae("cloth", i.cloth, { n: 16, m: 28, uv: up, shape: r(6, 0.04, 4) }),
      ),
        C0(
          u,
          3,
          (l, c) => {
            let h = 0.29 - c * 0.02,
              f = (l - 0.5) * 2 * h;
            return [[f, -0.26 - c * 0.56, 0.41 + 0.02 * sin(c * 3) - f * f * 1.7], fc([f * 3, 0, 1])];
          },
          (l) => (l === 2 ? i.rowX : n(l + 2)),
          { nu: 8 },
        ));
    }),
    s("shin", (u) => {
      (u.tube(
        [
          [0, 0.08, 0],
          [0, -0.25, -0.03],
          [0, -0.55, -0.02],
          [0, -0.84, 0],
        ],
        [
          [0.2, 0.21],
          [0.225, 0.24],
          [0.185, 0.2],
          [0.13, 0.145],
        ],
        ae("iron", i.sune, { n: 14, m: 24, uv: up, g: -0.3 }),
      ),
        u
          .at(0, 0.03, 0.2, -0.12)
          .plate(
            [-0.2, -0.15, 0, -0.24, 0.2, -0.15, 0.24, 0.08, 0.12, 0.24, -0.12, 0.24, -0.24, 0.08],
            0.13,
            ae("iron", i.knee, { bulge: 0.75, g: -0.4 }),
          )
          .off(),
        u.tube(
          lh(16, (l) => [sin(l) * 0.15, -0.8, cos(l) * 0.165]),
          0.035,
          ae("gold", i.gold, { n: 20, m: 8, g: -1, lw: 0.7 }),
        ));
    }),
    s("foot", (u) => {
      (u.tube(
        [
          [0, 0.16, -0.19],
          [0, 0.15, 0],
          [0, 0.12, 0.22],
          [0, 0.08, 0.44],
        ],
        [
          [0.11, 0.12],
          [0.15, 0.13],
          [0.155, 0.1],
          [0.08, 0.05],
        ],
        ae("iron", i.tabi, { n: 12, m: 16, up: [0, 1, 0] }),
      ),
        u.ball(0, 0.03, 0.12, 0.185, 0.04, 0.38, ae("straw", i.straw, { n: 8, m: 20 })));
      for (let [l, c, h] of [
        [0.02, 0.29, 0.16],
        [0.2, 0.235, 0.165],
      ])
        u.tube(
          [
            [-h, 0.05, l - 0.02],
            [-h * 0.72, c * 0.75, l],
            [0, c, l + 0.02],
            [h * 0.72, c * 0.75, l],
            [h, 0.05, l - 0.02],
          ],
          0.025,
          ae("straw", i.straw, { n: 12, m: 7, lw: 0.7 }),
        );
      u.tube(
        [
          [0, 0.24, 0.2],
          [0, 0.2, 0.32],
          [0, 0.1, 0.44],
        ],
        0.022,
        ae("straw", i.straw, { n: 6, m: 7, lw: 0.7 }),
      );
    }));
  let o = (u) => [0, 0.2 + u * 3.07, -0.32 * u * u],
    a = [
      [0, 0.125, 0],
      [0.012, 0.06, 0.3],
      [0.03, -0.035, 0.64],
      [0.02, -0.1, 0.9],
      [0, -0.108, 1],
      [-0.02, -0.1, 0.9],
      [-0.03, -0.035, 0.64],
      [-0.012, 0.06, 0.3],
      [0, 0.125, 0],
    ];
  return (
    s("blade", (u) => {
      (u.surf(
        8,
        34,
        (l, c) => {
          let [h, f] = a[Math.round(l * 8)],
            p = c > 0.93 ? sqrt(max(0, (1 - c) / 0.07)) : 1,
            [, d, v] = o(c);
          return [h * p, d, v + (f > 0 ? f * p : f * (0.6 + 0.4 * p)) - 0.02];
        },
        {
          ...ae("iron", i.blade),
          ln: "#26345e",
          wrap: !0,
          uv: (l, c) => [a[Math.round(l * 8)][2], c],
          b: (l) => {
            let c = Math.round(l * 8);
            return c === 0 || c === 8 ? 3 : 0.1;
          },
          g: -0.5,
          lw: 0.8,
        },
      ),
        u.tube(
          [
            [0, 0.17, 0],
            [0, 0.33, 0],
          ],
          [
            [0.045, 0.135],
            [0.04, 0.128],
          ],
          ae("gold", i.gold, { n: 4, m: 12, g: -1 }),
        ),
        u
          .at(0, 0.15, 0, PI / 2)
          .plate(
            Array.from({ length: 24 }, (l, c) => {
              let h = (c / 24) * TAU,
                f = 0.225 * (1 + 0.1 * cos(h * 4));
              return [cos(h) * f, sin(h) * f];
            }).flat(),
            0.055,
            ae("iron", i.tsuba, { bulge: 0.2, g: -0.2 }),
          )
          .off(),
        u.tube(
          lh(24, (l) => {
            let c = 0.232 * (1 + 0.1 * cos(l * 4));
            return [cos(l) * c, 0.15, sin(l) * c];
          }),
          0.025,
          ae("gold", i.gold, { n: 36, m: 7, g: -1, lw: 0.7 }),
        ),
        u.tube(
          [
            [0, 0.12, 0],
            [0, -0.35, 0.02],
            [0, -0.78, 0.05],
          ],
          [
            [0.05, 0.072],
            [0.047, 0.066],
            [0.052, 0.074],
          ],
          ae("iron", i.wrap, { n: 14, m: 14 }),
        ),
        u.tube(
          [
            [0, -0.74, 0.048],
            [0, -0.86, 0.056],
          ],
          [
            [0.062, 0.086],
            [0.05, 0.07],
          ],
          ae("gold", i.gold, { n: 4, m: 12, g: -1 }),
        ),
        u.ball(0, -0.86, 0.056, 0.05, 0.03, 0.07, ae("gold", i.gold, { n: 6, m: 10, g: -1 })));
    }),
    s("tas", (u) => {
      (u.tube(
        [
          [0, 0.02, 0],
          [0, -0.14, 0],
        ],
        0.018,
        ae("red", i.red, { n: 3, m: 7, lw: 0.7 }),
      ),
        u.ball(0, -0.16, 0, 0.05, 0.045, 0.05, ae("gold", i.gold, { n: 7, m: 10, g: -1 })),
        u.tube(
          [
            [0, -0.17, 0],
            [0, -0.3, 0],
            [0, -0.52, 0],
          ],
          [
            [0.035, 0.035],
            [0.06, 0.06],
            [0.085, 0.085],
          ],
          ae("red", i.red, {
            n: 6,
            m: 12,
            shape: (l) => {
              let c = 1 + 0.14 * cos(l * 6);
              return [cos(l) * c, sin(l) * c];
            },
          }),
        ));
    }),
    s("saya", (u) => {
      u.tube(
        Array.from({ length: 13 }, (l, c) => {
          let h = o(c / 12);
          return [0, h[1] + 0.02 + c * 0.008, h[2]];
        }),
        (l) => (l > 0.985 ? [0.03, 0.08] : [0.068 - l * 0.01, 0.152 - l * 0.02]),
        ae("iron", i.saya, { n: 30, m: 16, g: -0.6, up: o2, uv: (l, c) => [0.5 + 0.5 * cos(l * TAU + PI / 2), c] }),
      );
      for (let l of [-1, 1])
        u.tube(
          [
            [l * 0.07, 0.62, 0.1],
            [l * 0.12, 0.7, 0.32],
            [l * 0.06, 0.98, 0.42],
            [l * 0.1, 1.3, 0.3],
            [l * 0.07, 1.36, 0.02],
          ],
          0.028,
          ae("red", i.red, { n: 16, m: 7, lw: 0.7 }),
        );
    }),
    t
  );
}
var MushaModel = class {
    constructor(t, e = !1) {
      let n = Fw(),
        s = n.T,
        r = (this.S = inkUniforms({
          key: [-0.42, 0.78, 0.46],
          rim: e ? "#a8e8ff" : "#9fb0ff",
          rimK: e ? 1.5 : 0.8,
          line: 0.0165,
          sun: 0.28,
          inner: [0.15, 0.2, 0.5],
        }));
      e && r.uTint.value.set("#3a6aff");
      let o = (this.M = { body: inkMat(r, s.map), head: inkMat(r, s.map), cape: inkMat(r, s.map, { side: DoubleSide }) }),
        a = (this.root = node(t)),
        u = (this.sc = node(a));
      (o.body.gu.uWv.value.set(0.03, 0.03),
        o.head.gu.uWv.value.set(0.05, 0.04),
        u.scale.setScalar(1.16),
        (this.ghost = e),
        (this.sway = new Sway()),
        (this.hip = node(u, 0, 1.62, 0)),
        (this.chest = node(this.hip, 0, 0.12, 0)),
        addMesh(n.dou, o.body, this.chest),
        (this.neck = node(this.chest, 0, 1.46, 0.05)),
        this.neck.scale.setScalar(1.12));
      {
        let l = node(this.neck, 0, 0.17, -0.03);
        addMesh(n.kabuto, o.body, l);
      }
      (addMesh(n.men, o.head, this.neck), (this.kusa = []));
      for (let l = 0; l < 7; l++) {
        let c = ((l + 0.5) / 7) * TAU,
          h = node(this.hip, sin(c) * 0.56, 0.06, cos(c) * 0.45);
        h.rotation.y = c;
        let f = node(h);
        (addMesh(n.kusa, o.body, f), this.kusa.push({ q: f, a: c }));
      }
      ((this.arms = [-1, 1].map((l) => {
        let c = node(u),
          h = node(u),
          f = node(u),
          p = node(this.chest, l * 0.6, 1.04, 0);
        p.rotation.set(0, (l * PI) / 2, 0);
        let d = node(p);
        return (
          addMesh(n.uarm, o.body, c),
          addMesh(n.farm, o.body, h),
          addMesh(n.hand, o.body, f),
          addMesh(n.sode, o.body, d),
          { s: l, u: c, l: h, h: f, e: d }
        );
      })),
        (this.legs = [-1, 1].map((l) => {
          let c = node(u),
            h = node(u),
            f = node(u);
          return (addMesh(n.thigh, o.body, c), addMesh(n.shin, o.body, h), addMesh(n.foot, o.body, f), { s: l, u: c, l: h, h: f });
        })),
        (this.sword = node(u)),
        addMesh(n.blade, o.body, this.sword),
        (this.saya = node(u)),
        addMesh(n.saya, o.body, this.saya),
        (this.tas = node(u)),
        addMesh(n.tas, o.body, this.tas),
        (this.tv = vec()),
        (this.sash = Array.from({ length: 5 }, (l, c) => ({ i: c, p: Array.from({ length: 11 }, () => [0, 1.5, 0]) }))),
        (this.cape = new DynSheet(28, 16, { uv: (l, c) => s.cape.at(l, c), ln: U5.cloth, st: F5.cloth, b: (l, c) => (c > 0.95 ? 3 : 0) })),
        addDyn(this.cape, o.cape, u, { line: !1 }),
        (this.P = setPose({}, ka)),
        (this.T = {}),
        (this.t = Math.random() * 9),
        (this.ph = 0),
        (this.last = vec()),
        (this.tip = vec()),
        (this.tip0 = vec()),
        (this.eye = vec()),
        (this.vis = 1),
        (this.cur = ""));
    }
    update(t, e, n, s = e.st, r = e.t) {
      this.t += n;
      let o = this.T,
        a = this.P,
        u = e.mv,
        l = s === "move" && u ? u.id : "",
        c = u ? u.d || {} : {},
        h = r,
        f = n * 60,
        p = 0.62,
        d = e.vis ?? 1,
        v = null;
      setPose(o, ka);
      let m = min(1.4, Math.hypot(e.x - this.last.x, e.z - this.last.z) / max(n, 0.004) / 3.4);
      if ((this.last.set(e.x, 0, e.z), s === "clone")) h < 0 ? sample(o, Vi.iaiUp, 60 + h) : sample(o, Vi.iaiCut, h);
      else if (s === "intro") sample(o, Vi.hoe, h);
      else if (s === "dead") (sample(o, Vi.down, h), (p = 0.25), (d = 1));
      else if (s === "down") (sample(o, Vi.down, h), (o.chest = [o.chest[0] + sin(this.t * 4) * 0.05, 0, 0.1]), e.downT - h < 22 && setPose(o, ka));
      else if (s === "break") sample(o, Vi.broke, h);
      else if (l === "kesa")
        h < 40
          ? sample(o, Vi.kesa1, h)
          : h < 68
            ? sample(o, Vi.kesa2, h - 36)
            : sample(o, Vi.tsuki, h < c.c - 32 ? min(h - 68, 18) * 1 : 18 + (h - (c.c - 18)) > 18 ? 34 + (h - c.c) : max(18, 34 + (h - c.c)));
      else if (l === "iai") {
        let w = c.T,
          T = 0;
        for (; T < c.n - 1 && h > w[T] + 7;) T++;
        (h < w[T] ? (T ? sample(o, Vi.iaiUp2, (h - w[T - 1] - 7) * 1.3) : sample(o, Vi.iaiUp, h * 1.05)) : sample(o, Vi.iaiCut, h - w[T]),
          (p = 0.75));
      } else if (l === "kabuto") sample(o, Vi.kabuto, h);
      else if (l === "mawari") (c.two && h > 48 ? sample(o, Vi.mawari2, h - 44) : sample(o, Vi.mawari, h), (v = o.spin));
      else if (l === "zanpa") {
        let w = c.T,
          T = 0;
        for (; T < w.length && h >= w[T];) T++;
        let R = T % 2;
        if (T < w.length) {
          let C = T ? w[T - 1] : 0;
          (h - C) / (w[T] - C) < 0.3 && T ? setPose(o, R ? l2 : N5) : setPose(o, R ? Uw : N5);
        } else setPose(o, h - w[w.length - 1] < 22 ? (w.length % 2 ? l2 : Ow) : ka);
      } else if (l === "kasumi") {
        let w = h % 78,
          T = h - (c.n - 1) * 78;
        (T > 36
          ? sample(o, Vi.arawa, T - 36)
          : w < 30
            ? (h > 78 && w < 6 ? setPose(o, l2) : sample(o, Vi.hiza, w), (d = clamp(1 - (w - 3) / 11)))
            : sample(o, Vi.arawa, w - 36),
          w > 34 && w < 44 && (d = clamp((w - 34) / 8)));
      } else if (l === "ikki") {
        // 納めた刀に手をかけて、にらみ合う。光る直前に、ぐっと沈む
        c.k >= 0 ? sample(o, Vi.iaiCut, h - c.k) : h < 24 ? sample(o, Vi.iaiUp, h * 1.2) : (sample(o, Vi.iaiUp, 58), (o.by += sin(this.t * 1.7) * 0.012), c.st && ((o.by -= 0.08), (o.chest = [o.chest[0] + 0.1, o.chest[1], o.chest[2]])));
        p = c.k >= 0 ? 0.75 : 0.3;
      } else if (l === "kamae") c.hit ? sample(o, Vi.kaeshi, h - c.hit) : sample(o, Vi.kamae, h);
      else if (l === "bunshin") {
        let w = c.c[4];
        w && h > w.hit ? sample(o, Vi.iaiCut, h - w.hit) : (sample(o, Vi.hiza, h), (d = clamp(1 - (h - 3) / 11)));
      } else {
        if (m > 0.1) {
          this.ph += f * (0.1 + m * 0.06);
          let w = this.ph,
            T = min(1, m),
            R = (z) => [max(0, sin(z)) * 0.32 * T, cos(z) * 0.62 * T],
            C = R(w),
            P = R(w + PI);
          ((o.fr = [-0.4, C[0], C[1]]), (o.fl = [0.4, P[0], P[1]]), (o.by = -0.1 + abs(sin(w)) * 0.07), (o.chest = [0.16, -0.25 + sin(w) * 0.08, 0]));
        } else o.by = sin(this.t * 2) * 0.03 - 0.03;
        p = 0.17;
      }
      l !== this.cur && ((this.cur = l), abs(a.spin) > 3 && (a.spin -= TAU));
      let g = o.spin;
      (mixPose(a, o, 1 - Math.pow(1 - p, f)), (a.spin = v === null ? 0 : g), (this.vis = d), (this.S.uFade.value = this.ghost ? d * 0.62 : d));
      let _ = (this.S.uDis.value = s === "dead" ? clamp((h - 56) / 104) : 0);
      ((this.root.visible = d > 0.02 && _ < 1),
        this.root.position.set(e.x, e.y || 0, e.z),
        (this.root.rotation.y = e.dir + a.spin),
        this.hip.position.set(0, 1.62 + a.by, a.bz * 0.5),
        this.hip.rotation.set(...a.hip),
        this.chest.rotation.set(...a.chest),
        this.neck.rotation.set(a.head[0], a.head[1], a.head[2]),
        this.root.updateMatrixWorld(!0),
        mc.copy(this.sc.matrixWorld).invert(),
        R0.set(...a.sw).normalize());
      let b = this.sword;
      (pc.set(a.hr[0], a.hr[1] + a.by * 0.5, a.hr[2] + a.bz * 0.6),
        this.arms.forEach((w, T) => {
          (On.set(w.s * 0.56, 0.95, 0)
            .applyMatrix4(this.chest.matrixWorld)
            .applyMatrix4(mc),
            T ? (a.lh > 0.5 ? Rs.copy(pc).addScaledVector(R0, -0.45) : Rs.set(...a.hl), Rs.lerp(zr.set(...a.hl), 1 - smooth(a.lh))) : Rs.copy(pc),
            hp.set(w.s * 0.8, -0.7, -0.4),
            ik2(On, Rs, 0.78, 0.76, hp, Ia),
            aimBone(w.u, On, Ia, fp),
            aimBone(w.l, Ia, Rs, fp),
            w.h.position.copy(Rs));
          {
            let R = !T || a.lh > 0.5;
            (ts.subVectors(Rs, Ia).normalize(),
              fn.copy(R ? R0 : c2),
              R || (fn.addScaledVector(ts, -fn.dot(ts)), fn.lengthSq() < 0.02 && fn.set(0, 0, 1).addScaledVector(ts, -ts.z), fn.normalize()),
              ts.addScaledVector(fn, -ts.dot(fn)),
              ts.lengthSq() < 0.001 && ts.set(0, 0, 1).addScaledVector(fn, -fn.z),
              ts.normalize(),
              Nr.crossVectors(fn, ts),
              gc.makeBasis(Nr, fn, ts),
              dc.setFromRotationMatrix(gc),
              w.h.quaternion.slerp(dc, 1 - Math.pow(0.45, f)));
          }
          (T || pc.copy(Rs), w.e.rotation.set(-0.16 - clamp((Ia.y - On.y + 0.55) * 0.9, 0, 1.25), 0, 0));
        }),
        b.position.copy(pc),
        Nr.crossVectors(R0, c2),
        Nr.lengthSq() < 0.01 && Nr.set(1, 0, 0),
        Nr.normalize(),
        ts.crossVectors(Nr, R0),
        gc.makeBasis(Nr, R0, ts.negate().negate()),
        b.quaternion.setFromRotationMatrix(gc));
      {
        let w = this.tas;
        (zr.copy(pc).addScaledVector(R0, -0.87),
          On.subVectors(w.position, zr).multiplyScalar(0.9 / max(n * 60, 0.2)),
          On.length() > 3 && On.set(0, 0, 0),
          this.tv.lerp(On, 0.25),
          w.position.copy(zr),
          fn.set(-this.tv.x * 2.4, 0.45 - this.tv.y * 1.4, -this.tv.z * 2.4).normalize(),
          fn.lengthSq() < 0.5 && fn.set(0, 1, 0),
          dc.setFromUnitVectors(Gw, fn),
          w.quaternion.slerp(dc, 0.35));
      }
      {
        let w = clamp(a.saya),
          T = this.saya;
        (On.set(0.56, 0.02, 0.42).applyMatrix4(this.hip.matrixWorld).applyMatrix4(mc),
          Rs.set(0.74, -0.24, -0.6).applyMatrix4(this.hip.matrixWorld).applyMatrix4(mc),
          fn.subVectors(Rs, On).normalize(),
          Nr.crossVectors(fn, c2).normalize(),
          ts.crossVectors(Nr, fn),
          gc.makeBasis(Nr, fn, ts),
          dc.setFromRotationMatrix(gc),
          T.position.lerpVectors(On, b.position, w),
          T.quaternion.slerpQuaternions(dc, b.quaternion, w));
      }
      (this.legs.forEach((w, T) => {
        let R = T ? a.fl : a.fr;
        (On.set(w.s * 0.26, -0.05, 0)
          .applyMatrix4(this.hip.matrixWorld)
          .applyMatrix4(mc),
          Rs.set(R[0], R[1] + 0.14, R[2]),
          hp.set(w.s * 0.3, 0, 1),
          ik2(On, Rs, 0.84, 0.82, hp, Ia),
          aimBone(w.u, On, Ia, fp),
          aimBone(w.l, Ia, Rs, fp),
          w.h.position.set(R[0], R[1], R[2]),
          w.h.rotation.set(R[1] * 0.8, w.s * 0.25, 0));
      }),
        this.kusa.forEach(({ q: w, a: T }) => {
          let R = max(0, cos(T)),
            C = max(0, -cos(T));
          w.rotation.x = -0.2 - R * max(a.fr[2], a.fl[2], 0) * 0.55 - C * max(-a.fr[2], -a.fl[2], 0) * 0.45 + sin(this.t * 3 + T) * 0.03;
        }));
      let S = this.root.rotation.y,
        M = -sin(S),
        y = -cos(S);
      for (let w of this.sash) {
        let T = w.i - 2;
        On.set(T * 0.19, 1 - abs(T) * 0.03, -0.44 + abs(T) * 0.05).applyMatrix4(this.chest.matrixWorld);
        let R = w.w || (w.w = Array.from({ length: 11 }, () => On.clone()));
        R[0].copy(On);
        for (let C = 1; C < 11; C++) {
          let P = R[C],
            z = T * (0.16 + 0.05 * sin(this.t * 1.3));
          ((P.x += (M * 0.62 - y * z + sin(this.t * 2.3 + w.i * 0.7 + C * 0.5) * 0.26) * n * 2.6),
            (P.z += (y * 0.62 + M * z + cos(this.t * 2 + w.i * 0.9 + C * 0.4) * 0.26) * n * 2.6),
            (P.y -= n * 1.9),
            P.y < 0.06 && (P.y = 0.06),
            zr.subVectors(P, R[C - 1]));
          let L = zr.length() || 1;
          L > 3 ? P.copy(R[C - 1]) : P.copy(R[C - 1]).addScaledVector(zr, 0.215 / L);
        }
        for (let C = 0; C < 11; C++) (zr.copy(R[C]).applyMatrix4(mc), (w.p[C][0] = zr.x), (w.p[C][1] = zr.y), (w.p[C][2] = zr.z));
      }
      let x = this.sash,
        A = (w, T, R, C, P) => 0.5 * (2 * T + (R - w) * P + (2 * w - 5 * T + 4 * R - C) * P * P + (3 * T - w - 3 * R + C) * P * P * P),
        E = (w, T, R) => {
          let C = min(9, T | 0),
            P = T - C,
            z = x[w].p;
          return A(z[max(0, C - 1)][R], z[C][R], z[C + 1][R], z[min(10, C + 2)][R], P);
        };
      (this.cape.set((w, T) => {
        let R = w * 4,
          C = min(3, R | 0),
          P = R - C,
          z = T * 10 * (1 - 0.15 * T * abs(sin(w * PI * 6.5)) ** 1.4 - 0.05 * T * sin(w * 23)),
          L = Bw;
        for (let I = 0; I < 3; I++) L[I] = A(E(max(0, C - 1), z, I), E(C, z, I), E(C + 1, z, I), E(min(4, C + 2), z, I), P);
        return ((L[2] -= (0.5 + 0.5 * sin(w * TAU * 3.5 + this.t * 0.8)) * 0.1 * smooth(T * 2)), L);
      }),
        (this.S.uTm.value = this.t));
      {
        let w = this.sway.step(this.neck, n, 0.06, 0.7);
        this.M.head.gu.uSw.value.set(w.x, w.y, w.z, 0.03);
      }
      (b.updateMatrixWorld(!0),
        this.tip.set(0, 3.2, -0.3).applyMatrix4(b.matrixWorld),
        this.tip0.set(0, 0.9, 0).applyMatrix4(b.matrixWorld),
        this.eye.set(0, 0.04, 0.4).applyMatrix4(this.neck.matrixWorld));
    }
    head3(t) {
      return t.set(0, 0.3, 0).applyMatrix4(this.neck.matrixWorld);
    }
  },
  dp = (i) => {
    let t = setPose({}, ka);
    return setPose(t, i);
  },
  N5 = dp(uo),
  l2 = dp(Xs),
  Uw = dp({ ...Xs, chest: [0.4, 0.95, 0], hr: [0.75, 1.1, 0.4], sw: [0.8, -0.45, -0.3] }),
  Ow = dp({ chest: [-0.05, -0.65, 0], hr: [-1, 2.75, 0.8], sw: [-0.75, 0.6, 0.45] }),
  Bw = [0, 0, 0],
  Gw = vec(0, 1, 0),
  fn = vec(),
  dc = new Quaternion(),
  On = vec(),
  Rs = vec(),
  zr = vec(),
  Ia = vec(),
  hp = vec(),
  pc = vec(),
  R0 = vec(),
  Nr = vec(),
  ts = vec(),
  fp = vec(0, 0, 1),
  c2 = vec(0, 1, 0.001),
  mc = new Matrix4(),
  gc = new Matrix4();
