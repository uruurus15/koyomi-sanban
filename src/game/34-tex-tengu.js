/* 大天狗の紙(肌・顔・翼・装束) */
function tenguTex() {
  let t = new Atlas(2048),
    i = { T: t },
    e = rng(27);
  // 赤い肌
  i.skin = t.add(180, 260, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, w, 0, 0, "#a8262a", 0.3, "#d8433a", 0.62, "#ec6a50", 0.85, "#d8433a", 1, "#b02c2c"));
    streaksV(g, e, w, h, 30, "#ffb08a40", 60, 5);
    streaksV(g, e, w, h, 24, "#7a142040", 70, 5);
  });
  i.nose = t.add(90, 200, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#cc3a34", 0.5, "#e25244", 0.8, "#f2765c", 1, "#ff9474"));
    g.fillStyle = "#ffd0b0a0";
    g.beginPath();
    g.ellipse(w * 0.5, h * 0.62, w * 0.09, h * 0.3, 0, 0, 7);
    g.fill();
  });
  // 顔: 正面から貼る。しわと隈、口もと
  i.face = t.add(420, 460, (g, w, h) => {
    let X = (v) => (0.5 + v * 0.5) * w,
      Y = (v) => (0.5 - v * 0.5) * h;
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#b83030", 0.35, "#e04a3c", 0.6, "#e6563f", 1, "#a8262c"));
    for (let s of [-1, 1]) {
      // 頬のてり
      let G = g.createRadialGradient(X(s * 0.46), Y(-0.1), 4, X(s * 0.46), Y(-0.1), w * 0.17);
      G.addColorStop(0, "#ff9468c0");
      G.addColorStop(1, "#ff946800");
      g.fillStyle = G;
      g.fillRect(0, 0, w, h);
      // 目のまわりの影と、眉間のしわ
      kuma(g, "#7c1420", X(s * 0.1), Y(0.02), X(s * 0.34), Y(-0.06), X(s * 0.74), Y(0.26), 26);
      kuma(g, "#8c1a24", X(s * 0.08), Y(0.16), X(s * 0.12), Y(0.36), X(s * 0.3), Y(0.5), 10);
      kuma(g, "#8c1a24", X(s * 0.02), Y(0.22), X(s * 0.04), Y(0.4), X(s * 0.1), Y(0.56), 8);
      kuma(g, "#8c1a24", X(s * 0.2), Y(-0.1), X(s * 0.5), Y(-0.24), X(s * 0.56), Y(-0.52), 11);
      kuma(g, "#8c1a24", X(s * 0.52), Y(-0.02), X(s * 0.74), Y(-0.06), X(s * 0.86), Y(-0.24), 8);
      for (let k = 0; k < 3; k++) {
        g.beginPath();
        g.moveTo(X(s * 0.06), Y(0.62 + k * 0.1));
        g.quadraticCurveTo(X(s * 0.3), Y(0.68 + k * 0.1), X(s * 0.56), Y(0.58 + k * 0.1));
        line(g, "#9c2028b0", 5 - k);
      }
    }
  });
  i.eye = t.add(180, 120, (g, w, h) => {
    fillAll(g, w, h, "#14060c");
    let c = (x, y, a, b, f) => ((g.fillStyle = f), g.beginPath(), g.ellipse(x, y, a, b, 0, 0, 7), g.fill());
    c(w / 2, h / 2, w * 0.37, h * 0.35, "#fff6d8");
    c(w / 2, h / 2, w * 0.21, h * 0.32, "#d87812");
    c(w / 2, h * 0.52, w * 0.175, h * 0.27, "#ffc02c");
    c(w / 2, h * 0.58, w * 0.12, h * 0.16, "#ffee92");
    c(w / 2, h / 2, w * 0.066, h * 0.12, "#1c0608");
    c(w * 0.44, h * 0.38, w * 0.035, h * 0.05, "#ffffff");
  });
  i.hair = hairTex(t, [0, "#a8a0c4", 0.3, "#e6e0f0", 0.65, "#ffffff", 0.9, "#fff8ec", 1, "#f0dcc4"], "#8a80b0", "#ffffff");
  i.hairD = hairTex(t, [0, "#7c749c", 0.4, "#bcb4d2", 0.8, "#ece6f4", 1, "#fff4e4"], "#665c90", "#ffffff");
  // 黒い羽根: 青みの照り、白い軸
  let quill = (c0, c1, c2, sh, bands) => (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, w, 0, 0, c0, 0.3, c1, 0.49, c2, 0.51, c0, 0.72, c1, 1, c0));
    if (bands) bands(g, w, h);
    let A = [],
      B = [];
    for (let k = 0; k < 44; k++) {
      let y = (k / 44) * h * 1.06 - 6;
      for (let s of [-1, 1]) (k % 3 ? A : B).push([w / 2, y, w / 2 + s * w * 0.28, y + 9, w / 2 + s * w * 0.56, y + 26 + (k % 5) * 2, 2.6]);
    }
    strokes(g, "#00000038", A);
    strokes(g, sh, B);
    for (let k = 0; k < 4; k++) {
      let y = h * (0.35 + e() * 0.55),
        s = k % 2 ? 1 : -1;
      g.fillStyle = "#06081880";
      g.beginPath();
      g.moveTo(w / 2 + s * w * 0.56, y);
      g.lineTo(w / 2 + s * w * 0.16, y - 16);
      g.lineTo(w / 2 + s * w * 0.56, y + 11);
      g.fill();
    }
    g.beginPath();
    g.moveTo(w / 2, -4);
    g.lineTo(w / 2, h * 0.95);
    line(g, "#0a0c1c", 7);
    g.beginPath();
    g.moveTo(w / 2, -4);
    g.lineTo(w / 2, h * 0.9);
    line(g, "#a8b4d8", 3);
  };
  i.pri = t.add(110, 480, quill("#161c42", "#28346c", "#3e5492", "#6c93cc70"));
  i.sec = t.add(110, 380, quill("#1a2350", "#2e4080", "#4468a8", "#74a8dc70"));
  i.cov = t.add(100, 220, quill("#213468", "#355a98", "#5290c0", "#a8dcf080"));
  i.cov2 = t.add(90, 160, quill("#386a92", "#5a9cba", "#8acbd8", "#d0f4f080"));
  // 羽うちわの羽根: 白地に黒いふ、先は朱
  i.fan = t.add(
    120,
    380,
    quill("#e4d4bc", "#fff6e2", "#ffffff", "#ffffff90", (g, w, h) => {
      for (let k = 0; k < 4; k++) {
        let y = h * (0.2 + k * 0.13);
        g.beginPath();
        g.moveTo(-6, y + 20);
        g.quadraticCurveTo(w / 2, y - 18, w + 6, y + 20);
        line(g, "#4a2c38", 15 - k);
      }
      g.fillStyle = lgrad(g, 0, h * 0.68, 0, h, 0, "#e0452e", 0.5, "#c42a30", 1, "#8a1428");
      g.beginPath();
      g.moveTo(-6, h * 0.76);
      g.quadraticCurveTo(w / 2, h * 0.62, w + 6, h * 0.76);
      g.lineTo(w + 6, h + 6);
      g.lineTo(-6, h + 6);
      g.fill();
    }),
  );
  // 鈴懸(白茶の衣)
  let cloth = (c, hi, dk, n) => (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, hi, 0.5, c, 1, dk));
    for (let k = 0; k < n; k++) {
      let x = e() * w,
        y = e() * h,
        l = h * (0.2 + e() * 0.4),
        q = (e() - 0.5) * 30;
      taper(g, [[x, y], [x + q, y + l * 0.5], [x + q * 0.4, y + l]], 4 + e() * 9, (k % 3 ? dk : hi) + "66");
    }
  };
  i.robe = t.add(260, 260, cloth("#efe0c2", "#fff6e0", "#bfa283", 30));
  i.haka = t.add(260, 300, cloth("#2f8078", "#52aa98", "#174850", 34));
  i.black = t.add(120, 160, cloth("#322c48", "#544c74", "#181428", 16));
  // 胸: 前あわせ
  i.chest = t.add(420, 420, (g, w, h) => {
    cloth("#efe0c2", "#fff6e0", "#c8aa88", 40)(g, w, h);
    g.fillStyle = lgrad(g, 0, 0, 0, h * 0.5, 0, "#b83030", 1, "#e2523e");
    g.beginPath();
    g.moveTo(w * 0.28, -6);
    g.lineTo(w * 0.72, -6);
    g.lineTo(w * 0.51, h * 0.5);
    g.fill();
    for (let k = 0; k < 2; k++) {
      g.beginPath();
      g.arc(w * (0.4 + k * 0.2), h * 0.1, w * 0.13, 0.5, 2.7);
      line(g, "#8c1c26", 5);
    }
    g.beginPath();
    g.moveTo(w * 0.5, h * 0.06);
    g.lineTo(w * 0.5, h * 0.36);
    line(g, "#8c1c26", 5);
    for (let [x0, x1, y1] of [
      [0.73, 0.4, 0.92],
      [0.27, 0.62, 0.98],
    ]) {
      for (let [c, l] of [
        ["#4a2434", 46],
        ["#264a78", 38],
        ["#e8b44c", 7],
      ]) {
        g.beginPath();
        g.moveTo(w * x0, -8);
        g.quadraticCurveTo(w * 0.53, h * 0.42, w * x1, h * y1);
        line(g, c, l);
      }
    }
  });
  i.gold = t.ramp(0, "#7a4612", 0.28, "#e8aa3e", 0.5, "#ffe89a", 0.72, "#dc9a34", 1, "#7a4612");
  i.red = t.ramp(0, "#7a1020", 0.4, "#d63838", 0.75, "#f06448", 1, "#a01c28");
  i.pom = t.add(120, 120, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#ffb45a", 0.45, "#f07a2c", 1, "#b03a1c"));
    furLines(g, w, h, 90, 5, "#a8341c70", "#ffe0a0a0", 0.2, 3);
  });
  i.wood = t.add(90, 240, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, w, 0, 0, "#3c1c24", 0.45, "#8a4632", 0.6, "#a85c3c", 1, "#4a2228"));
    streaksV(g, e, w, h, 16, "#2a1018a0", 100, 4);
  });
  i.geta = t.ramp(0, "#4c1c1c", 0.4, "#a83c2c", 0.7, "#c8543a", 1, "#5c2020");
  i.tooth = t.ramp(0, "#e8d8b0", 0.4, "#ffffff", 1, "#ffffff");
  i.mouth = t.ramp(0, "#1c040c", 0.6, "#5c1020", 1, "#8c1c28");
  i.fur = t.add(200, 200, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#d89a4a", 0.6, "#c07c34", 1, "#f8ecd0"));
    for (let k = 0; k < 5; k++) kuma(g, "#3c2030", w * (k % 2), h * (0.12 + k * 0.17), w * 0.5, h * (0.2 + k * 0.17), w * (k % 2 ? 0.3 : 0.7), h * (0.14 + k * 0.17), 16);
    furLines(g, w, h, 90, 8, "#8a4c2460", "#ffe8b890", 0.16, 3);
  });
  i.map = t.texture();
  return i;
}
