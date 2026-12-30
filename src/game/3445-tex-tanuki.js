/* 隠神刑部の紙(毛皮・顔・腹・法被・菅笠・煙管・茶釜・石地蔵・木の葉) */
function tanukiTex() {
  let t = new LazyAtlas(2048),
    i = { T: t },
    e = rng(219);
  let glow = (g, w, h, x, y, r, c) => {
    let G = g.createRadialGradient(x, y, 2, x, y, r);
    G.addColorStop(0, c);
    G.addColorStop(1, c.slice(0, 7) + "00");
    g.fillStyle = G;
    g.fillRect(-6, -6, w + 12, h + 12);
  };
  /** 毛のかたまりを、鱗のように重ねる。y が下へ流れる */
  let tufts = (g, w, h, nx, ny, dark, light, a = 1) => {
    for (let r = 0; r < ny; r++)
      for (let k = -1; k <= nx; k++) {
        let x = ((k + (r % 2) * 0.5 + (e() - 0.5) * 0.4) / nx) * w,
          y = ((r + (e() - 0.5) * 0.4) / ny) * h,
          l = (h / ny) * (0.8 + e() * 0.6),
          q = (w / nx) * 0.42;
        g.globalAlpha = a;
        g.beginPath();
        g.moveTo(x - q, y);
        g.quadraticCurveTo(x - q * 0.5, y + l * 0.7, x + q * 0.1, y + l);
        g.quadraticCurveTo(x + q * 0.3, y + l * 0.5, x + q, y + l * 0.1);
        line(g, dark, 4);
        g.beginPath();
        g.moveTo(x - q * 0.5, y + l * 0.1);
        g.quadraticCurveTo(x - q * 0.1, y + l * 0.5, x + q * 0.1, y + l * 0.72);
        line(g, light, 3.4);
      }
    g.globalAlpha = 1;
  };
  i.fur = t.add(420, 420, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#a86c38", 0.5, "#94582c", 1, "#784224"));
    tufts(g, w, h, 6, 8, "#5c301c90", "#d89c5c90");
    furLines(g, w, h, 160, 31, "#5c301c60", "#e0b07860", 0.08, 3);
  });
  i.dfur = t.add(260, 320, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#6c4028", 0.35, "#4c2a22", 1, "#38201e"));
    tufts(g, w, h, 5, 7, "#26141490", "#8c5c4470");
  });
  // 胴: 前は大きな腹
  i.body = t.add(760, 640, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#a86c38", 0.5, "#96592e", 1, "#6c3c24"));
    tufts(g, w, h, 11, 11, "#5c301c80", "#d89c5c80");
    let cx = w / 2,
      cy = h * 0.56,
      R = w * 0.215,
      blob = (r, f) => {
        g.beginPath();
        for (let k = 0; k <= 132; k++) {
          let a = (k / 132) * TAU,
            z = k % 6 < 3 ? (k % 6) / 3 : 2 - (k % 6) / 3,
            q = r * (1 + 0.055 * z);
          g.lineTo(cx + sin(a) * q * 0.98, cy - cos(a) * q * 1.16);
        }
        g.closePath();
        g.fillStyle = f;
        g.fill();
      };
    blob(R * 1.045, "#5c301c");
    blob(R, lgrad(g, 0, cy - R * 1.2, 0, cy + R * 1.2, 0, "#fff2d4", 0.55, "#ffe6b8", 0.85, "#f4c890", 1, "#dca068"));
    glow(g, w, h, cx - R * 0.2, cy - R * 0.4, R * 0.9, "#fffcec90");
    // 腹のしわと、へそ
    kuma(g, "#d89c64", cx - R * 0.62, cy + R * 0.72, cx, cy + R * 1.0, cx + R * 0.62, cy + R * 0.72, 9);
    kuma(g, "#e0ac74", cx - R * 0.4, cy - R * 0.72, cx - R * 0.1, cy - R * 0.62, cx + R * 0.06, cy - R * 0.76, 7);
    for (let s of [-1, 1]) (g.beginPath(), g.moveTo(cx - 13, cy + R * 0.34 - 13 * s), g.lineTo(cx + 13, cy + R * 0.34 + 13 * s), line(g, "#a8643c", 8));
    // 薄い、渦の模様
    g.beginPath();
    for (let k = 0; k <= 60; k++) {
      let a = (k / 60) * TAU * 1.6 - 1.2,
        r = R * (0.3 + 0.5 * (k / 60));
      g.lineTo(cx + sin(a) * r, cy + R * 0.3 - cos(a) * r);
    }
    line(g, "#f0c08870", 9);
  });
  // 顔: 正面から貼る。目のまわりの黒いふち
  i.face = t.add(640, 640, (g, w, h) => {
    let X = (v) => (0.5 + v * 0.5) * w,
      Y = (v) => (0.5 - v * 0.5) * h;
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#8c5028", 0.35, "#b0713c", 0.7, "#c48a50", 1, "#8c5430"));
    tufts(g, w, h, 11, 11, "#6c381c70", "#e0ac6c70");
    // 額の白いすじ
    kuma(g, "#ffe4b4", X(-0.02), Y(0.95), X(0), Y(0.6), X(0), Y(0.22), 34);
    for (let s of [-1, 1]) {
      // 白い眉
      g.beginPath();
      g.ellipse(X(s * 0.36), Y(0.47), w * 0.115, h * 0.05, -s * 0.34, 0, 7);
      g.fillStyle = "#ffe8bc";
      g.fill();
      // 黒いふち: 目から頬へ、ななめに下がる
      g.save();
      g.translate(X(s * 0.4), Y(0.08));
      g.rotate(s * 0.52);
      g.beginPath();
      for (let k = 0; k <= 60; k++) {
        let a = (k / 60) * TAU,
          z = 1 + 0.05 * sin(a * 13);
        g.lineTo(cos(a) * w * 0.185 * z, sin(a) * h * 0.125 * z + 6);
      }
      g.fillStyle = "#2c181c";
      g.fill();
      g.restore();
      kuma(g, "#2c181c", X(s * 0.5), Y(-0.02), X(s * 0.72), Y(-0.1), X(s * 0.86), Y(-0.34), 44);
      // ほおの赤み
      glow(g, w, h, X(s * 0.56), Y(-0.36), w * 0.1, "#ff7a5ca0");
    }
    // 口のまわり: 白い
    g.beginPath();
    for (let k = 0; k <= 96; k++) {
      let a = (k / 96) * TAU,
        z = 1 + 0.035 * abs(((k % 6) / 3) - 1);
      g.lineTo(X(0) + sin(a) * w * 0.215 * z, Y(-0.46) - cos(a) * h * 0.175 * z);
    }
    g.fillStyle = "#fff0d0";
    g.fill();
    for (let s of [-1, 1]) for (let k = 0; k < 3; k++) (g.beginPath(), g.arc(X(s * (0.15 + k * 0.07)), Y(-0.4 - (k % 2) * 0.05), 5, 0, 7), (g.fillStyle = "#b07850"), g.fill());
  });
  i.muzzle = t.ramp(0, "#ffd8a0", 0.4, "#fff0d0", 1, "#fffaf0");
  i.ear = t.ramp(0, "#f0a878", 0.5, "#c87858", 1, "#7c3c34");
  i.nose = t.add(90, 70, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#4c3a50", 0.35, "#241420", 1, "#140810"));
    g.beginPath();
    g.ellipse(w * 0.42, h * 0.24, 13, 7, -0.2, 0, 7);
    g.fillStyle = "#d8d0f0";
    g.fill();
  });
  i.eye = t.add(200, 160, (g, w, h) => {
    fillAll(g, w, h, "#fff8dc");
    let c = (r, f) => ((g.fillStyle = f), g.beginPath(), g.ellipse(w / 2, h / 2, r * w, r * h * 1.25, 0, 0, 7), g.fill());
    c(0.28, "#5c2c10");
    c(0.25, "#c87818");
    c(0.2, "#f4b430");
    c(0.12, "#24100c");
    g.fillStyle = "#ffffff";
    g.beginPath();
    g.arc(w * 0.42, h * 0.37, 10, 0, 7);
    g.fill();
    g.beginPath();
    g.arc(w * 0.58, h * 0.62, 5, 0, 7);
    g.fill();
  });
  i.lid = t.ramp(0, "#4c2c28", 0.5, "#38201e", 1, "#241416");
  i.mouth = t.ramp(0, "#2c0810", 0.6, "#7c1c28", 1, "#b83c40");
  i.tongue = t.ramp(0, "#b83848", 0.5, "#f47888", 1, "#ffb0b4");
  i.tooth = t.ramp(0, "#e0c090", 0.4, "#fff8e4", 1, "#ffffff");
  i.claw = t.ramp(0, "#2c1c20", 0.5, "#6c5450", 1, "#c8b8a8");
  i.pad = t.ramp(0, "#7c4048", 0.6, "#c87878", 1, "#e8a098");
  // しっぽ: 太い縞
  i.tail = t.add(300, 520, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#94582c", 0.6, "#a86c38", 1, "#8c5030"));
    tufts(g, w, h, 5, 11, "#5c301c80", "#e0ac6c80");
    for (let [y, b] of [[0.3, 0.1], [0.53, 0.1], [0.76, 0.24]]) {
      g.beginPath();
      let n = 9;
      g.moveTo(-8, y * h);
      for (let k = 0; k <= n; k++) (g.lineTo(((k + 0.25) / n) * w, y * h + 14 * (k % 2)), g.lineTo(((k + 0.5) / n) * w, y * h - 8));
      for (let k = n; k >= -1; k--) (g.lineTo(((k + 0.5) / n) * w, (y + b) * h + 20), g.lineTo(((k + 0.1) / n) * w, (y + b) * h - 4));
      g.closePath();
      g.fillStyle = "#3c2220";
      g.fill();
    }
  });
  // 法被: 青緑に、白の波と、背に葉の紋
  i.happi = t.add(820, 460, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#1c5a6c", 0.55, "#14485c", 1, "#0e3448"));
    for (let k = 0; k < 40; k++) {
      let x = e() * w,
        y = e() * h * 0.8,
        l = h * (0.15 + e() * 0.3);
      taper(g, [[x, y], [x + 6, y + l * 0.5], [x - 3, y + l]], 4 + e() * 7, k % 2 ? "#0a2c4080" : "#3c8c9850");
    }
    // すその、のこぎり波
    for (let r = 0; r < 2; r++) {
      g.beginPath();
      let n = 26,
        y = h * (0.8 + r * 0.1);
      g.moveTo(-8, h + 8);
      for (let k = 0; k <= n; k++) (g.lineTo((k / n) * w, y + 26), g.lineTo(((k + 0.5) / n) * w, y - 12));
      g.lineTo(w + 8, h + 8);
      g.closePath();
      g.fillStyle = r ? "#d84830" : "#fff0d0";
      g.fill();
    }
    // 背の紋
    g.save();
    g.translate(w / 2, h * 0.42);
    g.beginPath();
    g.arc(0, 0, 118, 0, 7);
    g.fillStyle = "#fff0d0";
    g.fill();
    g.beginPath();
    g.arc(0, 0, 100, 0, 7);
    line(g, "#14485c", 9);
    for (let k = 0; k < 3; k++) {
      g.save();
      g.rotate((k / 3) * TAU);
      tnLeafPath(g, 0, -46, 48);
      g.fillStyle = "#14485c";
      g.fill();
      g.beginPath();
      g.moveTo(0, -4);
      g.lineTo(0, -78);
      line(g, "#fff0d0", 5);
      g.restore();
    }
    g.restore();
  });
  i.lining = t.ramp(0, "#a83420", 0.5, "#d85838", 1, "#a83420");
  // えり: 黒地に白ぬきの字
  i.collar = t.add(110, 520, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, w, 0, 0, "#14101c", 0.5, "#2c2438", 1, "#14101c"));
    g.fillStyle = "#fff4dc";
    g.font = `800 ${w * 0.74}px 'KB Mincho', serif`;
    g.textAlign = "center";
    g.textBaseline = "middle";
    [..."八百八狸"].forEach((c, k) => g.fillText(c, w / 2, h * (0.24 + k * 0.17)));
  });
  // 菅笠
  i.kasa = t.add(300, 220, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#ffe8a8", 0.5, "#e8bc68", 1, "#b87c38"));
    streaksV(g, e, w, h, 46, "#94602c80", 120, 4);
    for (let k = 1; k < 7; k++) (g.beginPath(), g.moveTo(-6, (k / 7) * h), g.lineTo(w + 6, (k / 7) * h + 3), line(g, "#8c5828a0", 4));
  });
  i.straw = t.add(100, 160, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, w, 0, 0, "#8c5c24", 0.45, "#e0b45c", 0.65, "#fff0b0", 1, "#94602c"));
    streaksV(g, e, w, h, 14, "#7c4c1c90", 60, 4);
  });
  // 煙管: 羅宇は朱、雁首は真鍮
  i.rao = t.add(120, 420, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, w, 0, 0, "#5c1018", 0.3, "#b02824", 0.58, "#f06044", 0.7, "#ffb48c", 0.8, "#c03428", 1, "#5c1018"));
    for (let k = 0; k < 8; k++) {
      let y = ((k + 0.5) / 8) * h;
      g.fillStyle = "#e8b048";
      g.fillRect(-6, y - 3, w + 12, 6);
      g.beginPath();
      g.arc(w * 0.4, y + 24, 9, 0, 7);
      line(g, "#e8b048", 4);
    }
  });
  i.gold = t.ramp(0, "#7a4612", 0.28, "#e8aa3e", 0.5, "#fff0a4", 0.72, "#dc9a34", 1, "#7a4612");
  i.ember = t.ramp(0, "#6c1408", 0.4, "#f05018", 0.7, "#ffb83c", 1, "#fff4b0");
  i.red = t.ramp(0, "#6c0c20", 0.4, "#c8202c", 0.7, "#f05040", 0.85, "#ffa080", 1, "#a01828");
  // 茶釜: 霰の釜
  i.kama = t.add(620, 400, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#54505c", 0.3, "#3c3848", 0.62, "#2c2838", 1, "#1c1828"));
    for (let r = 0; r < 7; r++)
      for (let k = 0; k < 20; k++) {
        let x = ((k + (r % 2) * 0.5) / 20) * w,
          y = h * (0.1 + r * 0.062);
        g.beginPath();
        g.arc(x, y, 10.5, 0, 7);
        g.fillStyle = "#1c1828";
        g.fill();
        g.beginPath();
        g.arc(x - 2.4, y - 3, 6, 0, 7);
        g.fillStyle = "#9c98b0";
        g.fill();
      }
    for (let k = 0; k < 24; k++) {
      let x = e() * w;
      taper(g, [[x, h * 0.6], [x + 5, h * 0.78], [x - 4, h * 0.98]], 5 + e() * 8, k % 2 ? "#8c4c3060" : "#14101c80");
    }
  });
  i.iron = t.ramp(0, "#1c1828", 0.35, "#3c3848", 0.6, "#8c88a4", 0.72, "#54505c", 1, "#1c1828");
  // 石
  i.stone = t.add(360, 360, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#c4c8c8", 0.5, "#a0a8a8", 1, "#788488"));
    for (let k = 0; k < 150; k++) {
      g.fillStyle = ["#68747880", "#dce0dca0", "#5c8c5c60"][k % 3];
      g.beginPath();
      g.ellipse(e() * w, e() * h, 3 + e() * 9, 2 + e() * 5, e() * 3, 0, 7);
      g.fill();
    }
    for (let k = 0; k < 6; k++) {
      let x = e() * w,
        y = e() * h;
      taper(g, [[x, y], [x + 26, y + 22], [x + 18, y + 54], [x + 40, y + 80]], 6, "#58646870");
    }
  });
  i.stoneD = t.ramp(0, "#40484c", 1, "#586468");
  i.moss = t.ramp(0, "#4c7840", 0.6, "#7cac58", 1, "#b0d880");
  i.bib = t.add(200, 160, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#e84838", 0.6, "#c42c2c", 1, "#94202c"));
    for (let x = 0; x < 6; x++) for (let y = 0; y < 5; y++) (g.beginPath(), g.arc(((x + (y % 2) * 0.5 + 0.3) / 6) * w, ((y + 0.5) / 5) * h, 6, 0, 7), (g.fillStyle = "#ffe0c8"), g.fill());
  });
  // 木の葉: 青いのが本物
  let leaf = (a, b, c, d) =>
    t.add(150, 170, (g, w, h) => {
      fillAll(g, w, h, lgrad(g, 0, 0, w, h, 0, a, 0.5, b, 1, c));
      g.beginPath();
      g.moveTo(w / 2, 4);
      g.lineTo(w / 2, h);
      line(g, d, 7);
      for (let k = 0; k < 5; k++) for (let s of [-1, 1]) (g.beginPath(), g.moveTo(w / 2, h * (0.24 + k * 0.15)), g.quadraticCurveTo(w / 2 + s * w * 0.2, h * (0.2 + k * 0.15), w / 2 + s * w * 0.44, h * (0.08 + k * 0.15)), line(g, d, 4));
    });
  i.leaf = leaf("#d8f070", "#74c83c", "#2c8c3c", "#1c6430");
  i.leafB = leaf("#f0b860", "#c87430", "#8c4424", "#5c2818");
  i.koban = t.add(110, 170, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, w, h, 0, "#fff4a8", 0.4, "#f4c43c", 1, "#c8841c"));
    for (let k = 0; k < 9; k++) (g.beginPath(), g.moveTo(w * 0.16, h * (0.1 + k * 0.1)), g.lineTo(w * 0.84, h * (0.1 + k * 0.1)), line(g, "#c88c2870", 3));
    g.beginPath();
    g.arc(w / 2, h * 0.24, 13, 0, 7);
    line(g, "#a8641c", 5);
    g.beginPath();
    g.arc(w / 2, h * 0.76, 13, 0, 7);
    line(g, "#a8641c", 5);
    g.fillStyle = "#a8641c";
    g.font = `800 ${w * 0.42}px 'KB Mincho', serif`;
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText("両", w / 2, h * 0.5);
  });
  // 大福帳と、とっくり
  i.cho = t.add(120, 200, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, w, h, 0, "#fff8e4", 1, "#e8d4a8"));
    g.fillStyle = "#2c1c24";
    g.font = `800 ${w * 0.5}px 'KB Mincho', serif`;
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText("大", w / 2, h * 0.22);
    g.fillText("福", w / 2, h * 0.5);
    g.fillText("帳", w / 2, h * 0.78);
  });
  i.tokkuri = t.add(260, 260, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#5c3428", 0.34, "#7c4830", 0.42, "#f0dcb8", 0.8, "#e0c498", 1, "#a88058"));
    g.fillStyle = "#3c1c1c";
    g.font = `800 ${w * 0.32}px 'KB Mincho', serif`;
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText("八", w * 0.5, h * 0.64);
  });
  i.smoke = t.ramp(0, "#b8a8d0", 0.45, "#e8dcf4", 0.75, "#ffffff", 1, "#e0d0f0");
  i.map = t.texture();
  return i;
}
/** 葉のかたち(絵の上) */
function tnLeafPath(g, x, y, r) {
  g.beginPath();
  g.moveTo(x, y - r);
  g.bezierCurveTo(x + r * 0.9, y - r * 0.7, x + r * 0.8, y + r * 0.6, x, y + r);
  g.bezierCurveTo(x - r * 0.8, y + r * 0.6, x - r * 0.9, y - r * 0.7, x, y - r);
}
