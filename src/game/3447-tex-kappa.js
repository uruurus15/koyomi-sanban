/* 九千坊の紙(肌・腹・顔・甲羅・皿・化粧まわし・横綱) */
function kappaTex() {
  let t = new LazyAtlas(2048),
    i = { T: t },
    e = rng(331);
  let glow = (g, w, h, x, y, r, c) => {
    let G = g.createRadialGradient(x, y, 2, x, y, r);
    G.addColorStop(0, c);
    G.addColorStop(1, c.slice(0, 7) + "00");
    g.fillStyle = G;
    g.fillRect(-6, -6, w + 12, h + 12);
  };
  /** 肌のまだら: 輪のある斑と、てらてらした光 */
  let mottle = (g, w, h, n, R, c = ["#20806a", "#a0ec80"]) => {
    for (let k = 0; k < n; k++) {
      let x = e() * w,
        y = e() * h,
        r = R * (0.5 + e() * 0.9);
      g.beginPath();
      for (let q = 0; q <= 16; q++) {
        let a = (q / 16) * TAU,
          z = r * (0.86 + 0.2 * sin(a * 3 + k) + 0.08 * sin(a * 5 + k * 2));
        g.lineTo(x + cos(a) * z, y + sin(a) * z * 0.8);
      }
      g.fillStyle = c[0] + "70";
      g.fill();
      g.beginPath();
      g.ellipse(x - r * 0.1, y - r * 0.12, r * 0.5, r * 0.36, 0, 0, 7);
      g.fillStyle = c[1] + "80";
      g.fill();
    }
  };
  i.skin = t.add(460, 460, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#8ce88c", 0.45, "#48c484", 1, "#2a9474"));
    mottle(g, w, h, 34, 30);
    specks(g, e, w, h, 160, "#b0f0a060", 2, 5);
  });
  i.skinD = t.add(220, 220, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#2c9470", 1, "#176050"));
    mottle(g, w, h, 12, 26, ["#0f4840", "#4cb888"]);
  });
  // 胴: まえは甲羅の腹板のような、うすい色の腹
  i.body = t.add(760, 640, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#74dc8c", 0.5, "#40b880", 1, "#248870"));
    mottle(g, w, h, 40, 34);
    let cx = w / 2,
      shape = (k, f) => {
        g.beginPath();
        for (let q = 0; q <= 60; q++) {
          let a = (q / 60) * TAU;
          g.lineTo(cx + sin(a) * w * 0.205 * k * (1 - 0.14 * cos(a)), h * 0.52 - cos(a) * h * 0.4 * k);
        }
        g.closePath();
        g.fillStyle = f;
        g.fill();
      };
    shape(1.05, "#17604c");
    shape(1, lgrad(g, 0, h * 0.1, 0, h * 0.92, 0, "#fff8d0", 0.5, "#ffeca8", 0.85, "#f0cc7c", 1, "#d8a85c"));
    g.save();
    shape(0.985, "#00000000");
    g.clip();
    // 腹板のすじ
    for (let k = 0; k < 6; k++) {
      let y = h * (0.22 + k * 0.125);
      kuma(g, "#c8904ca0", cx - w * 0.24, y - 8, cx, y + 26, cx + w * 0.24, y - 8, 8);
      kuma(g, "#fffdecc0", cx - w * 0.2, y + 6, cx - 20, y + 38, cx + w * 0.16, y + 6, 6);
    }
    glow(g, w, h, cx - w * 0.07, h * 0.36, w * 0.16, "#fffff0b0");
    g.restore();
    // 胸のすじ肉
    for (let s of [-1, 1]) kuma(g, "#b87c3c90", cx + s * w * 0.02, h * 0.31, cx + s * w * 0.08, h * 0.36, cx + s * w * 0.17, h * 0.28, 8);
  });
  // 顔: 正面から貼る。隈取のような赤いすじ
  i.face = t.add(640, 640, (g, w, h) => {
    let X = (v) => (0.5 + v * 0.5) * w,
      Y = (v) => (0.5 - v * 0.5) * h;
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#54c484", 0.5, "#74dc8c", 1, "#3ca47c"));
    mottle(g, w, h, 16, 26);
    for (let s of [-1, 1]) {
      // ほおの明るみと、赤い丸
      glow(g, w, h, X(s * 0.5), Y(-0.3), w * 0.17, "#c8f0a0c0");
      g.beginPath();
      g.ellipse(X(s * 0.6), Y(-0.26), w * 0.062, h * 0.05, 0, 0, 7);
      g.fillStyle = "#f0604c";
      g.fill();
      // 隈
      kuma(g, "#d8302c", X(s * 0.14), Y(0.2), X(s * 0.36), Y(0.5), X(s * 0.76), Y(0.44), 26);
      kuma(g, "#d8302c", X(s * 0.2), Y(-0.1), X(s * 0.5), Y(-0.16), X(s * 0.8), Y(0.06), 17);
      // 目のくま
      g.beginPath();
      g.ellipse(X(s * 0.4), Y(0.13), w * 0.135, h * 0.125, s * 0.2, 0, 7);
      g.fillStyle = "#14544c";
      g.fill();
    }
    // 額の皺
    for (let k = 0; k < 2; k++) kuma(g, "#176050", X(-0.16), Y(0.44 + k * 0.1), X(0), Y(0.36 + k * 0.1), X(0.16), Y(0.44 + k * 0.1), 7);
  });
  i.beak = t.add(200, 160, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#fff0a0", 0.35, "#ffcc48", 0.75, "#f0982c", 1, "#b85c20"));
    for (let s of [-1, 1]) (g.beginPath(), g.ellipse(w * (0.5 + s * 0.1), h * 0.3, 7, 4, s * 0.5, 0, 7), (g.fillStyle = "#7c3818"), g.fill());
    kuma(g, "#ffffe8c0", w * 0.3, h * 0.2, w * 0.5, h * 0.12, w * 0.68, h * 0.2, 9);
  });
  i.eye = t.add(200, 160, (g, w, h) => {
    fillAll(g, w, h, "#fffbe0");
    let c = (r, f) => ((g.fillStyle = f), g.beginPath(), g.ellipse(w / 2, h / 2, r * w, r * h * 1.25, 0, 0, 7), g.fill());
    c(0.27, "#6c3408");
    c(0.24, "#f09c1c");
    c(0.18, "#ffd048");
    c(0.105, "#180c10");
    g.fillStyle = "#ffffff";
    g.beginPath();
    g.arc(w * 0.43, h * 0.37, 11, 0, 7);
    g.fill();
  });
  i.lid = t.ramp(0, "#2c8c6c", 0.5, "#1c7058", 1, "#0f4840");
  i.hair = t.add(180, 260, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#4c4470", 0.35, "#2c2648", 1, "#181430"));
    streaksV(g, e, w, h, 26, "#0c0a1c90", 150, 4);
    streaksV(g, e, w, h, 10, "#8c84c080", 90, 4);
  });
  i.mouth = t.ramp(0, "#2c0810", 0.6, "#7c1c28", 1, "#b83c40");
  i.tongue = t.ramp(0, "#b83848", 0.5, "#f47888", 1, "#ffb0b4");
  i.claw = t.ramp(0, "#7c6838", 0.5, "#f0e0a0", 1, "#fffce8");
  i.web = t.ramp(0, "#1c7860", 0.5, "#7cd890", 1, "#e0f8b0");
  // 甲羅: 六角の板
  i.shell = t.add(620, 620, (g, w, h) => {
    fillAll(g, w, h, "#2c1c20");
    let P = [[0.5, 0.5, 0.17], [0.5, 0.19, 0.155], [0.5, 0.81, 0.155]];
    for (let s of [-1, 1]) for (let y of [0.345, 0.655]) P.push([0.5 + s * 0.27, y, 0.165]);
    for (let k = 0; k < 14; k++) { let a = ((k + 0.5) / 14) * TAU; P.push([0.5 + sin(a) * 0.45, 0.5 - cos(a) * 0.45, 0.105]); }
    for (let [x, y, r] of P)
      for (let j = 0; j < 5; j++) {
        let q = r * (0.97 - j * 0.19);
        g.beginPath();
        for (let k = 0; k <= 6; k++) { let a = (k / 6) * TAU + PI / 6; g.lineTo((x + sin(a) * q) * w, (y + cos(a) * q) * h - j * 2.2); }
        g.closePath();
        g.fillStyle = ["#6c4424", "#94602c", "#b8843c", "#d4a850", "#f0d074"][j];
        g.lineJoin = "round";
        g.fill();
        line(g, "#4c2c1ca0", 4);
      }
    for (let k = 0; k < 40; k++) (g.beginPath(), g.ellipse(e() * w, e() * h, 6 + e() * 16, 4 + e() * 9, e() * 3, 0, 7), (g.fillStyle = "#5cac6c58"), g.fill());
  });
  i.rim = t.add(260, 90, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#ffe89c", 0.45, "#dcac4c", 1, "#8c5828"));
    for (let k = 0; k < 7; k++) (g.beginPath(), g.moveTo(((k + 0.5) / 7) * w, 0), g.quadraticCurveTo(((k + 0.7) / 7) * w, h / 2, ((k + 0.5) / 7) * w, h), line(g, "#6c401c", 6));
  });
  // 皿: 藍の染付
  i.sara = t.add(340, 340, (g, w, h) => {
    fillAll(g, w, h, "#f4fbff");
    let c = w / 2,
      R = (r, col, lw) => (g.beginPath(), g.arc(c, c, r * c, 0, 7), line(g, col, lw));
    R(0.95, "#2c4ca8", 15);
    R(0.82, "#2c4ca8", 4);
    R(0.6, "#2c4ca8", 4);
    for (let k = 0; k < 14; k++) {
      let a = (k / 14) * TAU,
        x = c + sin(a) * c * 0.71,
        y = c - cos(a) * c * 0.71;
      for (let j = 0; j < 3; j++) (g.beginPath(), g.arc(x, y, 15 - j * 5, a + PI, a + TAU), line(g, "#3c64c8", 3.4));
    }
    glow(g, w, h, c, c, c * 0.6, "#a8d8f0c0");
  });
  i.white = t.ramp(0, "#b8c4e0", 0.4, "#f4f8ff", 1, "#ffffff");
  // 化粧まわし: 紺に金の波、九千の字、金のふさ
  i.mawa = t.add(420, 520, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#2c3c98", 0.6, "#1c2870", 1, "#141c50"));
    for (let r = 0; r < 5; r++)
      for (let k = -1; k < 7; k++) {
        let x = ((k + (r % 2) * 0.5) / 6) * w,
          y = h * (0.62 + r * 0.062);
        for (let j = 0; j < 3; j++) (g.beginPath(), g.arc(x, y + 14, 38 - j * 12, PI, TAU), (g.fillStyle = ["#f4c850", "#1c2870", "#7cb8f0"][j]), g.fill());
      }
    g.fillStyle = "#ffe08c";
    g.fillRect(-6, h * 0.045, w + 12, 13);
    g.fillRect(-6, h * 0.89, w + 12, 10);
    g.lineWidth = 10;
    g.strokeStyle = "#ffe08c";
    g.strokeRect(9, -20, w - 18, h * 0.94);
    g.fillStyle = "#ffe08c";
    g.strokeStyle = "#8c1c24";
    g.lineWidth = 20;
    g.lineJoin = "round";
    g.font = `800 ${w * 0.42}px 'KB Mincho', serif`;
    g.textAlign = "center";
    g.textBaseline = "middle";
    ["九", "千"].forEach((c, k) => (g.strokeText(c, w / 2, h * (0.2 + k * 0.27)), g.fillText(c, w / 2, h * (0.2 + k * 0.27))));
    // ふさ
    let y = h * 0.905;
    g.fillStyle = "#a8641c";
    g.fillRect(-6, y, w + 12, h);
    for (let k = 0; k < 60; k++) (g.beginPath(), g.moveTo(((k + 0.5) / 60) * w, y), g.lineTo(((k + 0.5 + (e() - 0.5)) / 60) * w, h + 6), line(g, k % 2 ? "#ffe49c" : "#e8b040", 4));
  });
  i.obi = t.add(260, 100, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#e84c40", 0.5, "#c02c30", 1, "#7c1828"));
    for (let k = 1; k < 4; k++) (g.beginPath(), g.moveTo(-6, (k / 4) * h), g.lineTo(w + 6, (k / 4) * h + 3), line(g, "#7c182890", 4));
  });
  i.rope = t.add(100, 160, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, w, 0, 0, "#a8b0d0", 0.4, "#ffffff", 0.75, "#f4f4ff", 1, "#a0a8cc"));
    streaksV(g, e, w, h, 10, "#9ca4c890", 60, 3);
  });
  i.gold = t.ramp(0, "#7a4612", 0.28, "#e8aa3e", 0.5, "#fff0a4", 0.72, "#dc9a34", 1, "#7a4612");
  i.red = t.ramp(0, "#6c0c20", 0.4, "#c8202c", 0.7, "#f05040", 0.85, "#ffa080", 1, "#a01828");
  i.water = t.ramp(0, "#1c7cc8", 0.45, "#5cc8f0", 0.75, "#b0f0ff", 1, "#ffffff");
  // 浮き葉
  i.leafU = t.add(420, 420, (g, w, h) => {
    let G = g.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w / 2);
    G.addColorStop(0, "#c8f088");
    G.addColorStop(0.3, "#94dc64");
    G.addColorStop(0.8, "#54bc5c");
    G.addColorStop(1, "#2c8c54");
    fillAll(g, w, h, G);
    for (let k = 0; k < 24; k++) {
      let a = (k / 24) * TAU,
        P = (r, d = 0) => [w / 2 + sin(a + d) * r * w * 0.5, h / 2 - cos(a + d) * r * h * 0.5];
      taper(g, [P(0.04), P(0.5, 0.02), P(0.97)], 8, "#d8f8a0");
      for (let s of [-1, 1]) taper(g, [P(0.5), P(0.76, s * 0.05), P(0.97, s * 0.1)], 5, "#d0f8a0");
    }
    g.beginPath();
    g.arc(w / 2, h / 2, w * 0.485, 0, 7);
    line(g, "#fffbd8", 10);
  });
  i.map = t.texture();
  return i;
}
