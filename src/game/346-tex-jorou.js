/* 女郎蜘蛛の紙(てまり・面・漆の脚・帯) */
function jorouTex() {
  let t = new Atlas(2048),
    i = { T: t },
    e = rng(83);
  // てまり: 横が角度、縦が極から極。ぎざぎざの糸の束が、極のまわりで菊の花になる
  let zig = (g, w, h, N, ph, v0, v1, cols, tw, k = 1) => {
    cols.forEach((c, j) => {
      let P = [];
      for (let q = -1; q <= N * 2 + 1; q++) P.push([((q + ph) / (N * 2)) * w, (q & 1 ? v1 : v0) * h + (v1 > v0 ? 1 : -1) * (j - cols.length / 2) * tw * 1.12]);
      g.beginPath();
      for (let p of P) g.lineTo(...p);
      line(g, "#140a24b0", tw * 1.35);
      g.beginPath();
      for (let p of P) g.lineTo(...p);
      line(g, c, tw * k);
    });
  };
  let temari = (W, H, N) => (g, w, h) => {
    let u = h / 620;
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#2a1c5c", 0.5, "#3a2272", 1, "#241650"));
    streaksH(g, e, w, h, 260, "#6a4cb440", 160, 2.4 * u, 0.02);
    streaksH(g, e, w, h, 160, "#120a3060", 160, 2.4 * u, 0.02);
    let red = ["#7c1030", "#c02040", "#e83a50", "#ff7a7c", "#ffd0c4"],
      gold = ["#9c5a18", "#dc9a30", "#ffd060", "#fff2b8"],
      teal = ["#125a6c", "#22a09c", "#7ce0c8", "#e4fff0"];
    for (let s of [0, 1]) {
      let V = (v) => (s ? 1 - v : v);
      zig(g, w, h, N, 0, V(0.045), V(0.43), teal, 9 * u);
      zig(g, w, h, N, 1, V(0.02), V(0.4), red, 10 * u);
      zig(g, w, h, N, 0, V(0.0), V(0.27), gold, 9 * u);
      zig(g, w, h, N, 1, V(0.0), V(0.16), ["#ffffff", "#ffd0dc", "#f07a98"], 8 * u);
      g.fillStyle = "#ffd460";
      g.fillRect(-6, V(0) * h - 9 * u, w + 12, 18 * u);
    }
    // 胴の帯
    let y = h * 0.5;
    g.fillStyle = "#140a24";
    g.fillRect(-6, y - 34 * u, w + 12, 68 * u);
    g.fillStyle = "#e8b040";
    g.fillRect(-6, y - 29 * u, w + 12, 58 * u);
    g.fillStyle = "#b41c3a";
    g.fillRect(-6, y - 22 * u, w + 12, 44 * u);
    for (let q = 0; q < N * 4; q++) {
      let x = ((q + 0.5) / (N * 4)) * w;
      g.fillStyle = q & 1 ? "#ffe08a" : "#ffffff";
      g.beginPath();
      g.moveTo(x, y - 17 * u);
      g.lineTo(x + 11 * u, y);
      g.lineTo(x, y + 17 * u);
      g.lineTo(x - 11 * u, y);
      g.fill();
    }
  };
  i.temari = t.add(1240, 640, temari(1240, 640, 8));
  i.mini = t.add(420, 220, temari(420, 220, 5));
  // 面: 白い肌に、紅と墨
  i.face = t.add(600, 600, (g, w, h) => {
    let X = (x) => (0.5 + x * 0.36) * w,
      Y = (y) => (0.5 - y * 0.36) * h;
    fillAll(g, w, h, lgrad(g, 0, Y(1), 0, Y(-1), 0, "#f4e6de", 0.35, "#fffaf4", 0.7, "#fff4ec", 1, "#e4c4c0"));
    let sp = (x, y, r, c) => {
      let G = g.createRadialGradient(X(x), Y(y), 2, X(x), Y(y), r * w * 0.36);
      G.addColorStop(0, c);
      G.addColorStop(1, c.slice(0, 7) + "00");
      g.fillStyle = G;
      g.fillRect(0, 0, w, h);
    };
    for (let s of [-1, 1]) {
      sp(s * 0.42, 0.14, 0.42, "#c8304cd0");
      sp(s * 0.62, -0.24, 0.34, "#ff9c9ca0");
      // 目尻の紅
      kuma(g, "#c0183a", X(s * 0.14), Y(0.02), X(s * 0.44), Y(-0.08), X(s * 0.94), Y(0.42), 15);
      kuma(g, "#7c1030", X(s * 0.12), Y(0.12), X(s * 0.34), Y(0.36), X(s * 0.78), Y(0.52), 9);
      // 殿上眉
      g.save();
      g.translate(X(s * 0.36), Y(0.78));
      g.rotate(-s * 0.35);
      let G = g.createRadialGradient(0, 0, 2, 0, 0, 34);
      G.addColorStop(0, "#241430");
      G.addColorStop(0.55, "#241430d0");
      G.addColorStop(1, "#24143000");
      g.fillStyle = G;
      g.scale(1.25, 0.72);
      g.fillRect(-60, -60, 120, 120);
      g.restore();
      // ほうの筋
      kuma(g, "#c87c84", X(s * 0.18), Y(-0.1), X(s * 0.36), Y(-0.24), X(s * 0.5), Y(-0.44), 5);
      kuma(g, "#d89498", X(s * 0.5), Y(-0.04), X(s * 0.74), Y(-0.12), X(s * 0.8), Y(-0.42), 5);
    }
    kuma(g, "#d08890", X(0.05), Y(0.34), X(0.03), Y(0.44), X(0.08), Y(0.56), 4);
    kuma(g, "#d08890", X(-0.05), Y(0.34), X(-0.03), Y(0.44), X(-0.08), Y(0.56), 4);
    // 額のしるし: 蜘蛛の巣
    g.save();
    g.translate(X(0), Y(0.6));
    for (let k = 0; k < 3; k++) {
      g.beginPath();
      for (let q = 0; q <= 8; q++) g.lineTo(cos((q / 8) * TAU + PI / 8) * (7 + k * 8), sin((q / 8) * TAU + PI / 8) * (7 + k * 8) * 1.25);
      line(g, "#c0183a", 2.6);
    }
    for (let q = 0; q < 8; q++) {
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(cos((q / 8) * TAU + PI / 8) * 28, sin((q / 8) * TAU + PI / 8) * 34);
      line(g, "#c0183a", 2.2);
    }
    g.restore();
  });
  // 漆の脚: 黒に、金と朱の帯
  let leg = (bands) => (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, w, 0, 0, "#120a1c", 0.3, "#2c1838", 0.56, "#4c2c58", 0.66, "#8a5c98", 0.74, "#3c2048", 1, "#120a1c"));
    for (let [v, q, c] of bands) {
      let y = v * h,
        d = q * h;
      g.fillStyle = "#0c0614";
      g.fillRect(-6, y - 5, w + 12, d + 10);
      g.fillStyle = lgrad(g, 0, 0, w, 0, 0, mixHex(c, "#1c0a14", 0.55), 0.35, c, 0.62, mixHex(c, "#ffffff", 0.62), 0.76, c, 1, mixHex(c, "#1c0a14", 0.5));
      g.fillRect(-6, y, w + 12, d);
    }
    streaksV(g, e, w, h, 16, "#00000050", 60, 3);
  };
  i.femur = t.add(150, 420, leg([[0.12, 0.05, "#d8982c"], [0.42, 0.1, "#c0243c"], [0.54, 0.025, "#f0c050"], [0.8, 0.06, "#d8982c"]]));
  i.tibia = t.add(130, 420, leg([[0.1, 0.09, "#e8ac34"], [0.36, 0.09, "#e8ac34"], [0.47, 0.03, "#c0243c"], [0.64, 0.08, "#e8ac34"], [0.86, 0.05, "#c0243c"]]));
  i.claw = t.ramp(0, "#1c1024", 0.24, "#3c2048", 0.3, "#c0243c", 0.42, "#e84a50", 0.6, "#ffc890", 0.85, "#fff4dc", 1, "#ffffff");
  i.lac = t.add(420, 420, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#4a2a5c", 0.4, "#2a1638", 1, "#120a1c"));
    furLines(g, w, h, 260, 9, "#0c0614a0", "#7a4c8c90", 0.09, 3);
    // 背の金の紋
    g.save();
    g.translate(w * 0.5, h * 0.18);
    for (let k = 0; k < 8; k++) {
      g.rotate(TAU / 8);
      g.beginPath();
      g.ellipse(0, -26, 9, 20, 0, 0, 7);
      g.fillStyle = "#f0b840";
      g.fill();
      line(g, "#5a2c10", 2.4);
    }
    g.restore();
  });
  i.fur = hairTex(t, [0, "#1c1028", 0.45, "#3c2050", 0.75, "#a02848", 1, "#ff9a80"], "#0c0614", "#c87ca0", 110, 260);
  i.hair = hairTex(t, [0, "#100a1c", 0.4, "#1e1430", 0.8, "#382450", 1, "#5c3c78"], "#06040c", "#8a6cb8");
  i.horn = t.ramp(0, "#5a2030", 0.14, "#b0603c", 0.4, "#f0c880", 0.75, "#fff0cc", 1, "#ffffff");
  i.red = t.ramp(0, "#6c0c28", 0.4, "#c81c3c", 0.75, "#f04a54", 1, "#ff9488");
  i.dark = t.ramp(0, "#0c0610", 1, "#30142c");
  i.tooth = t.ramp(0, "#c8a070", 0.4, "#fff0d0", 1, "#ffffff");
  i.eye = t.add(120, 80, (g, w, h) => {
    let G = g.createRadialGradient(w / 2, h / 2, 2, w / 2, h / 2, w * 0.5);
    G.addColorStop(0, "#fffce0");
    G.addColorStop(0.4, "#ffe05a");
    G.addColorStop(0.75, "#f0901c");
    G.addColorStop(1, "#8c2c10");
    fillAll(g, w, h, G);
    g.fillStyle = "#1c0610";
    g.beginPath();
    g.ellipse(w / 2, h / 2, w * 0.07, h * 0.42, 0, 0, 7);
    g.fill();
  });
  i.ruby = t.ramp(0, "#7c0820", 0.4, "#ff2c48", 0.7, "#ff8a80", 1, "#fff0e0");
  i.gold = t.ramp(0, "#6a3c10", 0.28, "#d89a38", 0.5, "#ffe090", 0.72, "#cc8c30", 1, "#6a3c10");
  i.coral = t.ramp(0, "#7c1420", 0.35, "#e8443c", 0.62, "#ff8a6c", 0.76, "#ffe8d8", 0.84, "#f05a48", 1, "#a02428");
  // 帯: 朱に、金の麻の葉
  i.obi = t.add(420, 260, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#e84050", 0.5, "#cc2440", 1, "#94143a"));
    let s = 42;
    for (let y = 0, r = 0; y < h + s; y += s * 0.866, r++)
      for (let x = (r & 1) * s * 0.5; x < w + s; x += s)
        for (let k = 0; k < 6; k++) {
          let a = (k / 6) * TAU,
            b = a + TAU / 12;
          g.beginPath();
          g.moveTo(x, y);
          g.lineTo(x + cos(a) * s * 0.5, y + sin(a) * s * 0.5);
          g.moveTo(x, y);
          g.lineTo(x + cos(b) * s * 0.577, y + sin(b) * s * 0.577);
          line(g, "#ffd070d0", 2.6);
        }
    for (let y of [0, h]) {
      g.fillStyle = "#f4c454";
      g.fillRect(-6, y - 16, w + 12, 32);
    }
  });
  i.silk = t.add(220, 160, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#ffffff", 0.6, "#f4eef8", 1, "#c8bcd8"));
    for (let k = 0; k < 46; k++) {
      let y = e() * h,
        d = (e() - 0.5) * 90;
      g.beginPath();
      g.moveTo(-6, y);
      g.quadraticCurveTo(w / 2, y + d, w + 6, y + (e() - 0.5) * 60);
      line(g, k % 3 ? "#b8a8cc90" : k % 2 ? "#ffffff" : "#f0a0b880", 2.4);
    }
  });
  i.camel = t.add(80, 120, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#8c1030", 0.5, "#e02c44", 1, "#ff7a78"));
    streaksV(g, e, w, h, 10, "#7c102860", 60, 3);
  });
  i.map = t.texture();
  return i;
}
