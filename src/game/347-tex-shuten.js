/* 酒呑童子の紙(赤い肌・顔・虎の皮・羽織・金棒・朱盃) */
function shutenTex() {
  let t = new Atlas(2048),
    i = { T: t },
    e = rng(91);
  let S0 = "#7c1524",
    S1 = "#c03230",
    S2 = "#e25540",
    S3 = "#ff8a62";
  let glow = (g, w, h, x, y, r, c) => {
    let G = g.createRadialGradient(x, y, 2, x, y, r);
    G.addColorStop(0, c);
    G.addColorStop(1, c.slice(0, 7) + "00");
    g.fillStyle = G;
    g.fillRect(-6, -6, w + 12, h + 12);
  };
  i.skin = t.add(220, 260, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, w, 0, 0, "#9c2428", 0.28, S1, 0.55, S2, 0.78, S2, 1, "#a82a2c"));
    streaksV(g, e, w, h, 24, "#ffa07838", 70, 5);
    streaksV(g, e, w, h, 22, "#6c102038", 80, 5);
  });
  // 胴: 胸、みぞおち、大きな腹
  i.torso = t.add(700, 760, (g, w, h) => {
    let X = (v) => (0.5 + v * 0.5) * w,
      Y = (v) => (1 - v) * h;
    fillAll(g, w, h, lgrad(g, 0, 0, w, 0, 0, S0, 0.2, "#b42c2e", 0.36, S2, 0.5, "#ea6048", 0.64, S2, 0.8, "#b42c2e", 1, S0));
    glow(g, w, h, X(0), Y(0.36), w * 0.3, "#ff9068c0");
    for (let s of [-1, 1]) {
      glow(g, w, h, X(s * 0.24), Y(0.76), w * 0.17, "#ff8a62b0");
      // 胸の下の影
      kuma(g, "#8c1826", X(s * 0.02), Y(0.63), X(s * 0.3), Y(0.53), X(s * 0.56), Y(0.74), 15);
      kuma(g, "#8c1826", X(s * 0.05), Y(0.92), X(s * 0.24), Y(0.96), X(s * 0.5), Y(0.93), 9);
      // わき腹のしわ
      for (let k = 0; k < 3; k++) kuma(g, "#8c1826", X(s * 0.6), Y(0.52 - k * 0.07), X(s * 0.46), Y(0.49 - k * 0.075), X(s * 0.38), Y(0.5 - k * 0.07), 8 - k);
      // 腹のふくらみ
      kuma(g, "#a82630", X(s * 0.52), Y(0.4), X(s * 0.56), Y(0.16), X(s * 0.26), Y(0.06), 9);
      g.beginPath();
      g.arc(X(s * 0.3), Y(0.72), 11, 0, 7);
      g.fillStyle = "#8c1a28";
      g.fill();
    }
    kuma(g, "#8c1826", X(0), Y(0.9), X(0.012), Y(0.76), X(0), Y(0.6), 11);
    // へそ
    g.beginPath();
    g.ellipse(X(0), Y(0.27), 13, 17, 0, 0, 7);
    g.fillStyle = "#6c1020";
    g.fill();
    kuma(g, "#8c1826", X(-0.06), Y(0.3), X(0), Y(0.335), X(0.06), Y(0.3), 8);
    // 金の入れ墨: 雲と巴
    for (let s of [-1, 1])
      for (let k = 0; k < 3; k++) {
        g.beginPath();
        g.arc(X(s * (0.5 - k * 0.08)), Y(0.86 - k * 0.045), 26 - k * 5, 0, 7);
        line(g, "#ffcf5c", 5.5);
        g.beginPath();
        g.arc(X(s * (0.5 - k * 0.08)), Y(0.86 - k * 0.045), 11 - k * 2, 0, 7);
        line(g, "#ffcf5c", 4);
      }
    streaksV(g, e, w, h, 40, "#ffb08a26", 90, 6);
  });
  // 顔: 正面から貼る
  i.face = t.add(620, 620, (g, w, h) => {
    let X = (v) => (0.5 + v * 0.5) * w,
      Y = (v) => (0.5 - v * 0.5) * h;
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#a82a2c", 0.3, "#d8463a", 0.6, "#e4583f", 1, "#a42628"));
    for (let s of [-1, 1]) {
      // 酔ったほお
      glow(g, w, h, X(s * 0.5), Y(-0.12), w * 0.19, "#ff5a78e0");
      glow(g, w, h, X(s * 0.46), Y(-0.06), w * 0.1, "#ffa090c0");
      for (let k = 0; k < 3; k++) {
        g.beginPath();
        g.moveTo(X(s * (0.4 + k * 0.08)), Y(-0.06));
        g.lineTo(X(s * (0.36 + k * 0.08)), Y(-0.17));
        line(g, "#c02848", 6);
      }
      kuma(g, "#6c1020", X(s * 0.08), Y(0.06), X(s * 0.34), Y(-0.04), X(s * 0.8), Y(0.36), 26);
      kuma(g, "#8c1a24", X(s * 0.05), Y(0.22), X(s * 0.1), Y(0.42), X(s * 0.3), Y(0.56), 13);
      kuma(g, "#8c1a24", X(s * 0.17), Y(-0.12), X(s * 0.5), Y(-0.3), X(s * 0.5), Y(-0.62), 14);
      // 額の金のしるし
      kuma(g, "#ffcf5c", X(s * 0.09), Y(0.62), X(s * 0.2), Y(0.76), X(s * 0.44), Y(0.7), 9);
      kuma(g, "#ffcf5c", X(s * 0.54), Y(0.3), X(s * 0.72), Y(0.22), X(s * 0.8), Y(0.0), 9);
    }
    g.save();
    g.translate(X(0), Y(0.6));
    g.rotate(PI / 4);
    g.fillStyle = "#ffcf5c";
    g.fillRect(-13, -13, 26, 26);
    g.restore();
  });
  i.eye = t.add(200, 160, (g, w, h) => {
    fillAll(g, w, h, "#fff4d0");
    let c = (r, f) => ((g.fillStyle = f), g.beginPath(), g.ellipse(w / 2, h / 2, r * w, r * h * 1.25, 0, 0, 7), g.fill());
    c(0.27, "#8c2010");
    c(0.245, "#e87a10");
    c(0.19, "#ffc42c");
    c(0.12, "#ffee90");
    g.fillStyle = "#1c0608";
    g.beginPath();
    g.ellipse(w / 2, h / 2, w * 0.045, h * 0.2, 0, 0, 7);
    g.fill();
    g.fillStyle = "#ffffff";
    g.beginPath();
    g.arc(w * 0.43, h * 0.4, 8, 0, 7);
    g.fill();
  });
  // 蓬髪: 黒から、毛先は紅蓮
  i.hair = hairTex(t, [0, "#160a18", 0.3, "#3a142a", 0.52, "#8c1a2c", 0.76, "#e8452c", 1, "#ffb84e"], "#0a0410", "#ff8a6a", 120, 440);
  i.hairD = hairTex(t, [0, "#120814", 0.4, "#2c1024", 0.7, "#701828", 1, "#d8402c"], "#080310", "#a8486a", 120, 440);
  i.beard = hairTex(t, [0, "#140a16", 0.7, "#2c1426", 1, "#6c2030"], "#080310", "#a85a78", 90, 260);
  i.horn = t.add(120, 300, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#2c1420", 0.2, "#6c3828", 0.45, "#c88a3c", 0.72, "#ffe09a", 1, "#ffffff"));
    for (let k = 0; k < 9; k++) {
      let y = h * (0.04 + k * 0.075);
      g.beginPath();
      g.moveTo(-6, y);
      g.quadraticCurveTo(w / 2, y + 12, w + 6, y);
      line(g, "#3c1820a0", 6 - k * 0.45);
    }
  });
  i.nail = t.ramp(0, "#5a2820", 0.35, "#d8a050", 0.8, "#fff0c0", 1, "#ffffff");
  i.tooth = t.ramp(0, "#d8b078", 0.4, "#fff4d8", 1, "#ffffff");
  i.mouth = t.ramp(0, "#14040a", 0.6, "#5c0c1c", 1, "#a82434");
  i.tongue = t.ramp(0, "#a02840", 0.5, "#e85a6c", 1, "#ff98a0");
  // 虎の皮
  i.tiger = t.add(640, 280, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#e88a1c", 0.45, "#ffb52c", 0.85, "#ffd05c", 1, "#fff0c0"));
    furLines(g, w, h, 260, 12, "#b8601850", "#ffe8a080", 0.09, 3);
    for (let k = 0; k < 13; k++) {
      let x = ((k + 0.5) / 13) * w,
        q = (e() - 0.5) * 20;
      kuma(g, "#24121c", x + q, -4, x + (k % 2 ? 24 : -24), h * 0.28, x + q * 0.6, h * (0.5 + e() * 0.2), 24);
      kuma(g, "#24121c", x + 24, h * 1.02, x + (k % 2 ? 4 : 42), h * 0.78, x + 24 - q, h * 0.56, 19);
    }
  });
  // 羽織: 夜の紫に、金の雲と桜
  i.haori = t.add(900, 620, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#4a2c86", 0.4, "#38206c", 0.78, "#5a2a80", 1, "#c04a8c"));
    for (let k = 0; k < 26; k++) {
      let x = e() * w,
        y = e() * h,
        l = h * (0.2 + e() * 0.4);
      taper(g, [[x, y], [x + 8, y + l * 0.5], [x - 4, y + l]], 5 + e() * 9, k % 2 ? "#1c0e4470" : "#7c58c460");
    }
    let cloud = (x, y, s) => {
      for (let [c, d] of [
        ["#7a4a14", 6],
        ["#f4bc48", 0],
      ]) {
        g.fillStyle = c;
        for (let [a, b, r] of [
          [-70, 4, 24],
          [-34, -12, 34],
          [8, -20, 40],
          [48, -6, 30],
          [80, 6, 20],
        ]) {
          g.beginPath();
          g.arc(x + a * s, y + b * s, r * s + d, 0, 7);
          g.fill();
        }
        g.beginPath();
        g.roundRect(x - 104 * s - d, y + 4 * s - d, 218 * s + d * 2, 24 * s + d * 2, 12 * s);
        g.fill();
      }
      for (let [a, b, r] of [
        [-34, -12, 20],
        [8, -20, 25],
        [48, -6, 17],
      ]) {
        g.beginPath();
        g.arc(x + a * s, y + b * s, r * s, 2.6, 6.6);
        line(g, "#fff0b0", 5 * s);
      }
    };
    for (let [x, y, s] of [
      [0.17, 0.3, 1.15],
      [0.62, 0.2, 1.25],
      [0.86, 0.5, 1.05],
      [0.38, 0.55, 1.3],
      [0.1, 0.74, 1],
      [0.68, 0.76, 1.2],
    ])
      cloud(x * w, y * h, s);
    let sak = (x, y, r, c, a) => {
      for (let k = 0; k < 5; k++) {
        let q = a + (k / 5) * TAU;
        g.save();
        g.translate(x + sin(q) * r * 0.55, y - cos(q) * r * 0.55);
        g.rotate(q);
        g.beginPath();
        g.moveTo(0, r * 0.5);
        g.bezierCurveTo(-r * 0.62, 0, -r * 0.42, -r * 0.6, 0, -r * 0.36);
        g.bezierCurveTo(r * 0.42, -r * 0.6, r * 0.62, 0, 0, r * 0.5);
        g.fillStyle = c;
        g.fill();
        line(g, "#8c2858", 2.6);
        g.restore();
      }
      g.beginPath();
      g.arc(x, y, r * 0.16, 0, 7);
      g.fillStyle = "#e0386c";
      g.fill();
    };
    for (let k = 0; k < 30; k++) sak(((k * 0.381 + 0.05) % 1) * w, ((k * 0.617 + 0.12) % 1) * h * 0.92, 24 + (k % 4) * 8, k % 3 ? "#ffd8e8" : "#ff9cc0", k);
    g.fillStyle = "#f4bc48";
    g.fillRect(-6, h - 26, w + 12, 40);
    g.fillStyle = "#c02848";
    g.fillRect(-6, h - 40, w + 12, 12);
  });
  i.lining = t.add(200, 200, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#8c1434", 0.6, "#c42848", 1, "#e84a5c"));
    streaksV(g, e, w, h, 18, "#5c0c2860", 90, 6);
  });
  i.collar = t.add(120, 420, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, w, 0, 0, "#1c1028", 0.5, "#3c2454", 1, "#1c1028"));
    for (let k = 0; k < 14; k++) {
      g.save();
      g.translate(w / 2, ((k + 0.5) / 14) * h);
      g.rotate(PI / 4);
      g.fillStyle = "#f4bc48";
      g.fillRect(-9, -9, 18, 18);
      g.fillStyle = "#c02848";
      g.fillRect(-4, -4, 8, 8);
      g.restore();
    }
  });
  // 金棒: 黒鉄
  i.iron = t.add(260, 420, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, w, 0, 0, "#1c1a2c", 0.3, "#3c3c58", 0.55, "#74789c", 0.66, "#a8b0d0", 0.74, "#4c4c6c", 1, "#1c1a2c"));
    streaksV(g, e, w, h, 26, "#0c0a1890", 120, 4);
    streaksV(g, e, w, h, 14, "#c8d0f050", 70, 3);
  });
  i.wrap = t.add(140, 240, (g, w, h) => {
    fillAll(g, w, h, "#3c1420");
    for (let k = -4; k < 14; k++) {
      g.beginPath();
      g.moveTo(-10, k * 24);
      g.lineTo(w + 10, k * 24 + 44);
      line(g, "#8c2430", 15);
      g.beginPath();
      g.moveTo(-10, k * 24 - 4);
      g.lineTo(w + 10, k * 24 + 40);
      line(g, "#d0503c", 4);
    }
  });
  i.gold = t.ramp(0, "#7a4612", 0.28, "#e8aa3e", 0.5, "#fff0a4", 0.72, "#dc9a34", 1, "#7a4612");
  i.red = t.ramp(0, "#6c0c20", 0.4, "#c8202c", 0.7, "#f05040", 0.85, "#ffa080", 1, "#a01828");
  i.jade = t.ramp(0, "#0c4c44", 0.4, "#28a888", 0.7, "#8cf0c0", 1, "#1c6c60");
  i.dark = t.ramp(0, "#140a1c", 1, "#38203c");
  // 朱盃: ふちに金、底に月
  i.cup = t.add(420, 420, (g, w, h) => {
    fillAll(g, w, h, "#b41c28");
    let c = w / 2,
      R = (r, f) => ((g.fillStyle = f), g.beginPath(), g.arc(c, c, r * c, 0, 7), g.fill());
    R(1.1, "#f4c04c");
    R(0.92, "#8c1020");
    R(0.89, "#d02c30");
    glow(g, w, h, c * 0.8, c * 0.75, c * 0.8, "#ff7a5ca0");
    for (let k = 0; k < 5; k++) {
      let q = (k / 5) * TAU;
      g.beginPath();
      g.arc(c + sin(q) * c * 0.62, c + cos(q) * c * 0.62, 19, 0, 7);
      line(g, "#f4c04c", 5);
    }
  });
  i.sake = t.add(200, 200, (g, w, h) => {
    fillAll(g, w, h, "#ffe4dc");
    glow(g, w, h, w * 0.6, h * 0.62, w * 0.42, "#ffffff");
    g.beginPath();
    g.arc(w * 0.5, h * 0.5, w * 0.44, 0, 7);
    line(g, "#ffb8b8", 7);
    for (let [x, y, a] of [[0.36, 0.4, 0.5], [0.66, 0.34, 2]]) {
      g.beginPath();
      g.ellipse(w * x, h * y, 15, 9, a, 0, 7);
      g.fillStyle = "#ff8ab4";
      g.fill();
      line(g, "#c04878", 2.5);
    }
  });
  // ひょうたん
  i.gourd = t.add(160, 260, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, w, 0, 0, "#7c3c18", 0.35, "#d8883c", 0.62, "#ffc87a", 0.76, "#e09a48", 1, "#8c4820"));
    for (let k = 0; k < 24; k++) {
      g.fillStyle = "#8c482840";
      g.beginPath();
      g.arc(e() * w, e() * h, 3 + e() * 8, 0, 7);
      g.fill();
    }
  });
  i.jar = t.add(260, 260, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#4c2c34", 0.35, "#8c5a4c", 0.7, "#b8806a", 1, "#5c3438"));
    g.fillStyle = "#fff0d8";
    g.fillRect(w * 0.32, h * 0.3, w * 0.36, h * 0.44);
    g.fillStyle = "#c02838";
    g.font = `900 ${Math.round(h * 0.34)}px "KB Mincho",serif`;
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText("酒", w / 2, h * 0.53);
  });
  i.rope = t.add(120, 160, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, w, 0, 0, "#5c2c8c", 0.45, "#a86ce0", 0.65, "#e0b8ff", 1, "#5c2c8c"));
    streaksV(g, e, w, h, 14, "#3c186c80", 60, 4);
  });
  i.wool = t.add(120, 200, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#3c3050", 0.5, "#241c38", 1, "#141024"));
    for (let k = 0; k < 9; k++) {
      g.beginPath();
      g.moveTo(-6, (k / 9) * h);
      g.lineTo(w + 6, (k / 9) * h + 16);
      line(g, k % 2 ? "#5c4c78" : "#100a1c", 5);
    }
  });
  i.map = t.texture();
  return i;
}
