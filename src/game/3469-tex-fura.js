/* 風神雷神の紙(ふたりの肌・顔・髪・皮の腰巻・風袋・太鼓・雲・天衣) */
function furaTex() {
  let t = new LazyAtlas(2048),
    i = { T: t, k: [{}, {}] },
    e = rng(417);
  let glow = (g, w, h, x, y, r, c) => {
    let G = g.createRadialGradient(x, y, 2, x, y, r);
    G.addColorStop(0, c);
    G.addColorStop(1, c.slice(0, 7) + "00");
    g.fillStyle = G;
    g.fillRect(-6, -6, w + 12, h + 12);
  };
  // 色: 風神は青みどり、雷神は胡粉の白に朱
  let C = [
    { a: "#1c6c74", b: "#2ca49c", c: "#56d4bc", d: "#a4f4d8", ink: "#0c4450", ink2: "#17626c", cheek: "#ffb070", mark: "#fff0b0" },
    { a: "#c88a8c", b: "#f0c4b4", c: "#fff0e0", d: "#ffffff", ink: "#a0303c", ink2: "#c85c58", cheek: "#ff7a70", mark: "#e0342c" },
  ];
  C.forEach((c, n) => {
    let o = i.k[n];
    o.skin = t.add(240, 260, (g, w, h) => {
      fillAll(g, w, h, lgrad(g, 0, 0, w, 0, 0, c.a, 0.26, c.b, 0.55, c.c, 0.76, c.c, 1, c.b));
      streaksV(g, e, w, h, 20, c.d + "40", 70, 5);
      streaksV(g, e, w, h, 16, c.ink2 + "30", 80, 5);
    });
    // 胴: 胸、みぞおち、割れた腹
    o.torso = t.add(640, 640, (g, w, h) => {
      let X = (v) => (0.5 + v * 0.5) * w,
        Y = (v) => (1 - v) * h;
      fillAll(g, w, h, lgrad(g, 0, 0, w, 0, 0, c.a, 0.18, c.b, 0.36, c.c, 0.5, c.c, 0.64, c.c, 0.82, c.b, 1, c.a));
      glow(g, w, h, X(0), Y(0.4), w * 0.26, c.d + "b0");
      for (let s of [-1, 1]) {
        glow(g, w, h, X(s * 0.27), Y(0.76), w * 0.17, c.d + "c0");
        kuma(g, c.ink2, X(s * 0.02), Y(0.62), X(s * 0.3), Y(0.52), X(s * 0.62), Y(0.74), 15);
        kuma(g, c.ink2, X(s * 0.06), Y(0.93), X(s * 0.24), Y(0.97), X(s * 0.5), Y(0.93), 8);
        for (let k = 0; k < 3; k++) {
          kuma(g, c.ink2, X(s * 0.52), Y(0.5 - k * 0.09), X(s * 0.42), Y(0.47 - k * 0.09), X(s * 0.34), Y(0.5 - k * 0.09), 8);
          kuma(g, c.ink2 + "c0", X(s * 0.03), Y(0.485 - k * 0.1), X(s * 0.14), Y(0.46 - k * 0.1), X(s * 0.24), Y(0.49 - k * 0.1), 8);
        }
        g.beginPath();
        g.arc(X(s * 0.34), Y(0.71), 10, 0, 7);
        g.fillStyle = c.ink;
        g.fill();
        // 肩の渦もん
        for (let [r, l] of [[34, 6], [20, 5], [8, 5]]) {
          g.beginPath();
          g.arc(X(s * 0.66), Y(0.86), r, s > 0 ? 0.6 : -2.6, s > 0 ? 5.4 : 2.2);
          line(g, c.mark, l);
        }
      }
      kuma(g, c.ink2, X(0), Y(0.9), X(0.01), Y(0.76), X(0), Y(0.6), 10);
      kuma(g, c.ink2 + "c0", X(0), Y(0.52), X(-0.01), Y(0.36), X(0), Y(0.24), 8);
      g.beginPath();
      g.ellipse(X(0), Y(0.17), 10, 15, 0, 0, 7);
      g.fillStyle = c.ink;
      g.fill();
    });
    // 顔: 正面から貼る
    o.face = t.add(620, 620, (g, w, h) => {
      let X = (v) => (0.5 + v * 0.5) * w,
        Y = (v) => (0.5 - v * 0.5) * h;
      fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, c.b, 0.3, c.c, 0.62, c.c, 1, c.b));
      glow(g, w, h, X(0), Y(0.5), w * 0.24, c.d + "c0");
      for (let s of [-1, 1]) {
        glow(g, w, h, X(s * 0.52), Y(-0.16), w * 0.17, c.cheek + "d8");
        // 目のまわりの隈
        kuma(g, c.ink, X(s * 0.06), Y(0.05), X(s * 0.36), Y(-0.06), X(s * 0.86), Y(0.34), 24);
        kuma(g, c.ink, X(s * 0.1), Y(0.44), X(s * 0.4), Y(0.66), X(s * 0.86), Y(0.62), 20);
        kuma(g, c.ink2, X(s * 0.05), Y(0.26), X(s * 0.1), Y(0.46), X(s * 0.05), Y(0.66), 12);
        kuma(g, c.ink2, X(s * 0.18), Y(-0.12), X(s * 0.52), Y(-0.3), X(s * 0.5), Y(-0.62), 13);
        if (n) {
          kuma(g, c.mark, X(s * 0.62), Y(0.02), X(s * 0.8), Y(-0.12), X(s * 0.78), Y(-0.4), 22);
          kuma(g, c.mark, X(s * 0.12), Y(0.7), X(s * 0.24), Y(0.9), X(s * 0.44), Y(0.88), 20);
        } else
          for (let k = 0; k < 3; k++) {
            g.beginPath();
            g.arc(X(s * (0.62 + k * 0.03)), Y(-0.06 - k * 0.01), 26 - k * 9, 0, 7);
            line(g, c.mark, 5);
          }
      }
      // 額のしるし: 風は渦、雷は稲妻
      if (n) {
        g.beginPath();
        for (let [x, y] of [[0.05, 0.92], [-0.07, 0.74], [0.0, 0.74], [-0.05, 0.56], [0.09, 0.78], [0.02, 0.78]]) g.lineTo(X(x), Y(y));
        g.closePath();
        g.fillStyle = "#ffcf3c";
        g.fill();
        line(g, "#a83018", 5);
      } else {
        g.beginPath();
        for (let q = 0; q < 34; q++) g.lineTo(X(cos(q * 0.36) * (0.13 - q * 0.0036)), Y(0.74 + sin(q * 0.36) * (0.13 - q * 0.0036)));
        line(g, c.mark, 7);
      }
    });
    o.eye = t.add(200, 160, (g, w, h) => {
      fillAll(g, w, h, "#fffbe4");
      let O = (r, f) => ((g.fillStyle = f), g.beginPath(), g.ellipse(w / 2, h / 2, r * w, r * h * 1.25, 0, 0, 7), g.fill());
      O(0.235, n ? "#a03410" : "#8c1c14");
      O(0.21, n ? "#ffb01c" : "#ff6a2c");
      O(0.15, n ? "#ffe670" : "#ffb85c");
      O(0.09, "#1c0810");
      g.fillStyle = "#ffffff";
      g.beginPath();
      g.arc(w * 0.44, h * 0.4, 9, 0, 7);
      g.fill();
    });
  });
  i.k[0].hair = hairTex(t, [0, "#8c1c1c", 0.35, "#d83c24", 0.65, "#ff7430", 0.88, "#ffb04c", 1, "#ffe08c"], "#5c0c14", "#ffd8a0", 120, 420);
  i.k[0].hairD = hairTex(t, [0, "#6c1018", 0.4, "#a82420", 0.75, "#e8542c", 1, "#ff9a44"], "#480810", "#ffb080", 120, 420);
  i.k[1].hair = hairTex(t, [0, "#c87814", 0.35, "#ffb41c", 0.65, "#ffe04c", 0.88, "#fff8a8", 1, "#ffffff"], "#8c4408", "#ffffff", 120, 420);
  i.k[1].hairD = hairTex(t, [0, "#a0580c", 0.4, "#e89414", 0.75, "#ffc82c", 1, "#fff08c"], "#703404", "#fff4c0", 120, 420);
  // 腰巻: 風神は豹、雷神は虎
  i.k[0].kawa = t.add(560, 240, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#4c6cc8", 0.5, "#6c94e8", 0.86, "#a4c8ff", 1, "#ffffff"));
    furLines(g, w, h, 220, 12, "#28408c50", "#d0e4ff80", 0.09, 3);
    for (let k = 0; k < 46; k++) {
      let x = ((k * 0.618) % 1) * w,
        y = ((k * 0.367 + 0.08) % 1) * h * 0.92,
        r = 11 + (k % 3) * 4;
      g.beginPath();
      g.ellipse(x, y, r, r * 0.8, k, 0.5, 5.6);
      line(g, "#1c2454", 7.5);
      g.beginPath();
      g.arc(x, y, r * 0.34, 0, 7);
      g.fillStyle = "#c8e0ff";
      g.fill();
    }
  });
  i.k[1].kawa = t.add(560, 240, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#d8481c", 0.45, "#ff7a28", 0.85, "#ffa850", 1, "#fff0c0"));
    furLines(g, w, h, 220, 12, "#9c301450", "#ffd0a080", 0.09, 3);
    for (let k = 0; k < 12; k++) {
      let x = ((k + 0.5) / 12) * w,
        q = (e() - 0.5) * 20;
      kuma(g, "#2c0c1c", x + q, -4, x + (k % 2 ? 22 : -22), h * 0.28, x + q * 0.6, h * (0.5 + e() * 0.2), 22);
      kuma(g, "#2c0c1c", x + 22, h * 1.02, x + (k % 2 ? 4 : 40), h * 0.78, x + 22 - q, h * 0.56, 18);
    }
  });
  // 天衣
  let ribbon = (a, b, c, d, m) =>
    t.add(160, 640, (g, w, h) => {
      fillAll(g, w, h, lgrad(g, 0, 0, w, 0, 0, a, 0.45, b, 0.6, c, 1, a));
      streaksV(g, e, w, h, 14, d + "50", 160, 6);
      for (let k = 0; k < 9; k++) m(g, w / 2, ((k + 0.5) / 9) * h);
      g.fillStyle = "#ffd460";
      g.fillRect(-6, -6, 18, h + 12);
      g.fillRect(w - 12, -6, 18, h + 12);
    });
  i.k[0].ten = ribbon("#e8f0e0", "#ffffff", "#ffffff", "#78c8b0", (g, x, y) => {
    for (let r of [26, 15, 5]) (g.beginPath(), g.arc(x, y, r, 0.4, 5.6), line(g, "#3cb49c", 5));
  });
  i.k[1].ten = ribbon("#4c2c94", "#7c4cc8", "#a878f0", "#2c1464", (g, x, y) => {
    g.beginPath();
    for (let [a, b] of [[6, -30], [-20, 2], [-2, 2], [-10, 30], [20, -6], [2, -6]]) g.lineTo(x + a, y + b);
    g.closePath();
    g.fillStyle = "#ffd84c";
    g.fill();
  });
  i.horn = t.add(110, 260, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#7c3c1c", 0.25, "#d88a34", 0.6, "#ffd470", 1, "#fffbe0"));
    for (let k = 0; k < 7; k++) {
      let y = h * (0.05 + k * 0.09);
      g.beginPath();
      g.moveTo(-6, y);
      g.quadraticCurveTo(w / 2, y + 12, w + 6, y);
      line(g, "#6c2c1490", 6 - k * 0.5);
    }
  });
  // 風袋: 白い布に、ふくらみのしわと、青い渦
  i.bag = t.add(350, 760, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, w, 0, 0, "#c4d4e0", 0.28, "#f0f4f0", 0.55, "#ffffff", 0.75, "#f4f8f4", 1, "#b8cce0"));
    for (let k = 0; k < 30; k++) {
      let x = e() * w,
        y = e() < 0.5 ? e() * h * 0.2 : h * (1 - e() * 0.2),
        l = 60 + e() * 130;
      taper(g, [[x, y - l / 2], [x + 8, y], [x - 4, y + l / 2]], 5 + e() * 6, k % 3 ? "#8ca8c4a0" : "#ffffffc0");
    }
    for (let k = 0; k < 7; k++) {
      let y = h * (0.2 + k * 0.1),
        x = w * (k % 2 ? 0.3 : 0.7);
      for (let [r, l] of [[46, 9], [29, 8], [12, 7]]) {
        g.beginPath();
        g.arc(x, y, r, k, k + 5);
        line(g, "#4c9cc8", l);
      }
      g.beginPath();
      g.moveTo(x + 46, y + 20);
      g.quadraticCurveTo(x + 90, y + 40, x + 130, y + 6);
      line(g, "#4c9cc8", 8);
    }
    for (let y of [0.045, 0.955]) {
      g.fillStyle = "#e0342c";
      g.fillRect(-6, h * y - 14, w + 12, 28);
      g.fillStyle = "#ffd460";
      g.fillRect(-6, h * y - 3, w + 12, 7);
    }
  });
  // 太鼓の皮: 三つ巴
  i.taiko = t.add(300, 300, (g, w, h) => {
    fillAll(g, w, h, "#fff4d8");
    let c = w / 2;
    glow(g, w, h, c, c, c * 0.8, "#ffffff");
    g.beginPath();
    g.arc(c, c, c * 0.86, 0, 7);
    line(g, "#2c1030", 13);
    for (let k = 0; k < 3; k++) {
      let a = (k / 3) * TAU;
      g.save();
      g.translate(c, c);
      g.rotate(a);
      g.beginPath();
      g.arc(0, -c * 0.32, c * 0.22, 0, 7);
      g.fillStyle = "#e0342c";
      g.fill();
      g.beginPath();
      g.moveTo(c * 0.2, -c * 0.36);
      g.quadraticCurveTo(c * 0.68, c * 0.02, c * 0.3, c * 0.52);
      g.quadraticCurveTo(c * 0.44, c * 0.02, -c * 0.02, -c * 0.12);
      g.closePath();
      g.fill();
      g.restore();
    }
  });
  i.drum = t.ramp(0, "#7c1420", 0.4, "#d8302c", 0.7, "#ff6a4c", 1, "#a01c24");
  i.gold = t.ramp(0, "#8c5014", 0.28, "#f0b03e", 0.5, "#fff4b0", 0.72, "#e8a434", 1, "#8c5014");
  i.wood = t.ramp(0, "#4c2010", 0.5, "#a0582c", 1, "#e0a060");
  i.nail = t.ramp(0, "#a06838", 0.5, "#ffe4a0", 1, "#ffffff");
  i.tooth = t.ramp(0, "#e0c090", 0.4, "#fffbe8", 1, "#ffffff");
  i.mouth = t.ramp(0, "#1c0410", 0.6, "#6c1028", 1, "#b83040");
  i.tongue = t.ramp(0, "#b03048", 0.5, "#f06a7c", 1, "#ffa8b0");
  i.dark = t.ramp(0, "#1c1028", 1, "#443058");
  // 雲: うずをまく
  i.k[0].kumo = t.add(360, 360, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#ffffff", 0.5, "#f0fcf8", 0.8, "#b4e4dc", 1, "#7cc4c4"));
    for (let [x, y, r] of [[0.3, 0.36, 50], [0.72, 0.5, 40]])
      for (let q = 0; q < 3; q++) (g.beginPath(), g.arc(w * x, h * y, r - q * 17, 0.6 + q, 5 + q), line(g, "#8cd0c8", 9 - q * 2));
  });
  i.k[1].kumo = t.add(360, 360, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#8c84b8", 0.4, "#5c5490", 0.8, "#342c68", 1, "#241c50"));
    for (let [x, y, r] of [[0.3, 0.36, 50], [0.72, 0.5, 40]])
      for (let q = 0; q < 3; q++) (g.beginPath(), g.arc(w * x, h * y, r - q * 17, 0.6 + q, 5 + q), line(g, "#ffd060", 8 - q * 2));
  });
  i.map = t.texture();
  return i;
}
