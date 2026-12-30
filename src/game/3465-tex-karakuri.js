/* からくり姫の紙(面・黒髪・赤い振袖・錦の帯・木の腕・真鍮・傘と扇) */
/** 歯車の形を、紙に一つ */
var hagurumaP = (g, x, y, r, n, c, k, a = 0, hole = 0.34) => {
  g.beginPath();
  for (let i = 0; i < n * 4; i++) {
    let q = a + ((i + 0.5) / (n * 4)) * TAU,
      R = i % 4 < 2 ? r : r * 0.8;
    g[i ? "lineTo" : "moveTo"](x + cos(q) * R, y + sin(q) * R);
  }
  g.closePath();
  g.moveTo(x + r * hole, y);
  g.arc(x, y, r * hole, 0, TAU, !0);
  g.fillStyle = c;
  g.fill();
  k && line(g, k, max(2, r * 0.07));
};
/** 折り鶴を一羽 */
var oriduru = (g, x, y, s, a, c, d) => {
  g.save();
  g.translate(x, y);
  g.rotate(a);
  let P = (q, f) => {
    g.beginPath();
    q.forEach((p, i) => g[i ? "lineTo" : "moveTo"](p[0] * s, p[1] * s));
    g.closePath();
    g.fillStyle = f;
    g.fill();
  };
  P([[0, 0.2], [-0.95, -0.6], [-0.2, -0.12]], d);
  P([[0, 0.25], [1.0, -0.62], [0.2, -0.12]], c);
  P([[-0.12, 0.2], [-0.78, 0.36], [-0.95, 0.18], [-0.72, 0.24], [-0.2, -0.06]], c);
  P([[0.12, 0.2], [0.82, 0.5], [0.2, -0.04]], d);
  P([[-0.24, 0.02], [0, 0.42], [0.24, 0.02], [0, -0.16]], c);
  g.restore();
};
function karakuriTex() {
  let t = new Atlas(2048),
    i = { T: t },
    e = rng(47);
  let glow = (g, w, h, x, y, r, c) => {
    let G = g.createRadialGradient(x, y, 1, x, y, r);
    G.addColorStop(0, c);
    G.addColorStop(1, c.slice(0, 7) + "00");
    g.fillStyle = G;
    g.fillRect(-6, -6, w + 12, h + 12);
  };
  // 面: 正面から貼る。胡粉の白に、口の両わきの割れ目
  let face = (oni) =>
    t.add(560, 560, (g, w, h) => {
      let X = (v) => (0.5 + v * 0.5) * w,
        Y = (v) => (0.5 - v * 0.5) * h;
      fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#f4e4dc", 0.4, "#fff8f0", 0.8, "#fdeee6", 1, "#e4c4c0"));
      for (let s of [-1, 1]) {
        glow(g, w, h, X(s * 0.5), Y(-0.2), w * 0.17, oni ? "#ff6a5ab0" : "#ff9aa4c0");
        // 目のふちの紅
        kuma(g, "#e03048", X(s * 0.12), Y(-0.02), X(s * 0.36), Y(-0.16), X(s * 0.72), Y(0.12), oni ? 26 : 15);
        if (oni) {
          kuma(g, "#c81c30", X(s * 0.1), Y(0.3), X(s * 0.3), Y(0.56), X(s * 0.76), Y(0.72), 24);
          kuma(g, "#c81c30", X(s * 0.34), Y(-0.26), X(s * 0.62), Y(-0.34), X(s * 0.7), Y(-0.66), 20);
          // 耳まで裂ける口の、紅
          kuma(g, "#c81c30", X(s * 0.12), Y(-0.46), X(s * 0.4), Y(-0.44), X(s * 0.66), Y(-0.16), 15);
          kuma(g, "#24101c", X(s * 0.1), Y(0.2), X(s * 0.36), Y(0.36), X(s * 0.76), Y(0.56), 17);
        } else {
          // まろ眉
          g.save();
          g.translate(X(s * 0.3), Y(0.47));
          g.rotate(-s * 0.18);
          g.scale(1, 0.62);
          glow(g, w, h, 0, 0, w * 0.066, "#5c3448ff");
          g.beginPath();
          g.arc(0, 0, w * 0.034, 0, 7);
          g.fillStyle = "#4c2c40";
          g.fill();
          g.restore();
        }
        // 仕掛けの割れ目
        g.beginPath();
        g.moveTo(X(s * (oni ? 0.17 : 0.2)), Y(oni ? -0.46 : -0.3));
        g.lineTo(X(s * (oni ? 0.2 : 0.22)), Y(-1.1));
        line(g, oni ? "#8c5c60" : "#b48484", oni ? 5 : 3.5);
      }
      // 額の花鈿
      for (let k = 0; k < 5; k++) {
        let q = (k / 5) * TAU;
        g.beginPath();
        g.ellipse(X(0) + sin(q) * 14, Y(0.62) - cos(q) * 14, 7, 11, q, 0, 7);
        g.fillStyle = "#e03048";
        g.fill();
      }
      g.beginPath();
      g.arc(X(0), Y(0.62), 5, 0, 7);
      g.fillStyle = "#ffd070";
      g.fill();
      // 鼻すじの影
      kuma(g, "#e8b8b0", X(0.05), Y(0.0), X(0.09), Y(-0.16), X(0.03), Y(-0.24), 8);
    });
  i.face = face(0);
  i.oni = face(1);
  // くちびると、下あご
  i.lip = t.ramp(0, "#7c1024", 0.4, "#d4203c", 0.75, "#ff5468", 1, "#ffa0a0");
  i.jaw = t.add(200, 160, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#fff8f0", 1, "#e8ccc4"));
    g.beginPath();
    g.moveTo(w * 0.36, h * 0.12);
    g.quadraticCurveTo(w * 0.5, h * 0.42, w * 0.64, h * 0.12);
    g.quadraticCurveTo(w * 0.5, h * 0.2, w * 0.36, h * 0.12);
    g.fillStyle = "#d4203c";
    g.fill();
  });
  // 目玉: 表は姫、裏は鬼
  i.eye = t.add(320, 160, (g, w, h) => {
    fillAll(g, w, h, "#fffaf4");
    let L = (cx, fl) => {
      let c = (rx, f, sy = 1.3) => ((g.fillStyle = f), g.beginPath(), g.ellipse(cx, h / 2, rx * h, rx * h * sy, 0, 0, 7), g.fill());
      if (fl) {
        g.fillStyle = "#ffd23c";
        g.fillRect(cx - w / 4 - 6, -6, w / 2 + 12, h + 12);
        c(0.36, "#ff9a1c", 1.2);
        c(0.27, "#ffe470", 1.2);
        c(0.13, "#c81c1c", 1.3);
        c(0.07, "#200408", 2.6);
      } else {
        c(0.36, "#2c1024", 1.18);
        c(0.31, "#8c1c40", 1.18);
        c(0.23, "#e0506c", 1.0);
        c(0.15, "#200814", 1.3);
        g.fillStyle = "#ffffff";
        g.beginPath();
        g.arc(cx - 16, h * 0.34, 13, 0, 7);
        g.arc(cx + 17, h * 0.66, 7, 0, 7);
        g.fill();
      }
    };
    L(w / 4, 0);
    L((w * 3) / 4, 1);
  });
  i.lens = t.add(140, 140, (g, w, h) => {
    fillAll(g, w, h, "#2c0c14");
    for (let [r, c] of [[0.46, "#8c1c1c"], [0.36, "#ff4a2c"], [0.25, "#ffb84a"], [0.13, "#fff4c0"]]) {
      g.beginPath();
      g.arc(w / 2, h / 2, w * r, 0, 7);
      g.fillStyle = c;
      g.fill();
    }
    for (let k = 0; k < 8; k++) {
      g.beginPath();
      g.moveTo(w / 2 + cos(k * 0.785) * w * 0.27, h / 2 + sin(k * 0.785) * h * 0.27);
      g.lineTo(w / 2 + cos(k * 0.785) * w * 0.45, h / 2 + sin(k * 0.785) * h * 0.45);
      line(g, "#5c1014", 4);
    }
  });
  i.hair = hairTex(t, [0, "#0c0818", 0.4, "#1c1430", 0.62, "#40346c", 0.72, "#1c1430", 1, "#0a0614"], "#05030c", "#8c84c8", 130, 420);
  i.wild = hairTex(t, [0, "#0c0818", 0.45, "#241438", 0.75, "#7c1c3c", 1, "#ff6a4a"], "#05030c", "#a8648c", 110, 380);
  // 振袖: 緋に、鶴と歯車と金の雲
  i.robe = t.add(1000, 640, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#b8142c", 0.35, "#d8243c", 0.7, "#c01c38", 1, "#7c1038"));
    for (let k = 0; k < 40; k++) {
      let x = e() * w,
        y = e() * h,
        l = h * (0.2 + e() * 0.4);
      taper(g, [[x, y], [x + 6, y + l * 0.5], [x - 4, y + l]], 4 + e() * 8, k % 2 ? "#6c082860" : "#ff5a6050");
    }
    // すそへむかう、青海波のぼかし
    for (let r = 0; r < 4; r++)
      for (let k = -1; k < 23; k++) {
        let x = (k + (r % 2) * 0.5) * (w / 21),
          y = h * (0.8 + r * 0.055);
        for (let [q, c] of [[27, "#f4c04c"], [22, "#2c3c94"], [15, "#f4c04c"], [11, "#5c7cd8"], [5, "#fff0c0"]]) {
          g.beginPath();
          g.arc(x, y + 14, q, PI, TAU);
          g.fillStyle = c;
          g.fill();
        }
      }
    for (let k = 0; k < 17; k++) {
      let x = ((k * 0.381 + 0.06) % 1) * w,
        y = h * (0.1 + ((k * 0.617) % 1) * 0.6),
        r = 26 + (k % 3) * 13;
      hagurumaP(g, x, y, r, 10, "#f4bc48", "#8c4a14", k);
      g.beginPath();
      g.arc(x, y, r * 0.58, 0, 7);
      line(g, "#b8741c", 3);
    }
    for (let k = 0; k < 13; k++) oriduru(g, ((k * 0.273 + 0.13) % 1) * w, h * (0.14 + ((k * 0.419) % 1) * 0.56), 40 + (k % 3) * 11, (k % 5) * 0.2 - 0.4, "#fffaf0", "#d8d0e8");
    for (let k = 0; k < 28; k++) sakuraHana(g, e() * w, e() * h * 0.78, 9 + e() * 9, e() * 6, k % 3 ? "#ffd4e0" : "#ffffff");
    g.fillStyle = "#f4c04c";
    g.fillRect(-6, h - 20, w + 12, 40);
  });
  i.lining = t.add(160, 160, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#2c1c5c", 0.6, "#4c3c94", 1, "#7c6cc8"));
    streaksV(g, e, w, h, 16, "#1c104060", 80, 6);
  });
  i.white = t.ramp(0, "#c8bcd8", 0.4, "#f8f0f4", 1, "#ffffff");
  // 帯: 紫紺に金の亀甲と菊
  i.obi = t.add(420, 300, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#f8d070", 0.5, "#e4a83c", 1, "#b87420"));
    let r = 27;
    for (let y = 0; y < 9; y++)
      for (let x = 0; x < 11; x++) {
        let cx = (x + (y % 2) * 0.5) * r * 1.74,
          cy = y * r * 1.5;
        g.beginPath();
        for (let k = 0; k < 6; k++) g[k ? "lineTo" : "moveTo"](cx + sin((k / 6) * TAU) * r, cy + cos((k / 6) * TAU) * r);
        g.closePath();
        g.fillStyle = (x + y) % 3 ? "#30206c" : "#4c2c8c";
        g.fill();
        line(g, "#f8d070", 5);
        for (let k = 0; k < 8; k++) {
          g.beginPath();
          g.ellipse(cx + sin((k / 8) * TAU) * 9, cy + cos((k / 8) * TAU) * 9, 3.4, 7, -(k / 8) * TAU, 0, 7);
          g.fillStyle = (x + y) % 3 ? "#f8d070" : "#ff9ab0";
          g.fill();
        }
      }
  });
  i.cord = t.ramp(0, "#0c6c6c", 0.5, "#3cd0b8", 1, "#c8fff0");
  // 木の腕: 木目と、節
  i.wood = t.add(200, 380, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, w, 0, 0, "#8c5430", 0.3, "#d09458", 0.55, "#f4c488", 0.72, "#d89c60", 1, "#8c5430"));
    for (let k = 0; k < 26; k++) {
      let x = e() * w;
      g.beginPath();
      g.moveTo(x, -6);
      g.bezierCurveTo(x + 16 * (e() - 0.5), h * 0.3, x + 30 * (e() - 0.5), h * 0.7, x + 10 * (e() - 0.5), h + 6);
      line(g, k % 3 ? "#7c442460" : "#ffe0b060", 2 + e() * 2);
    }
    for (let k = 0; k < 3; k++) {
      let x = w * (0.3 + e() * 0.4),
        y = h * (0.2 + k * 0.3);
      for (let r of [13, 8, 3]) (g.beginPath(), g.ellipse(x, y, r * 0.7, r, 0, 0, 7), line(g, "#7c4424b0", 2.4));
    }
  });
  i.dwood = t.add(160, 160, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#5c3428", 0.5, "#7c4a34", 1, "#40201c"));
    for (let k = 0; k < 10; k++) ((g.fillStyle = "#2c141480"), g.fillRect(-6, (k / 10) * h, w + 12, 3));
  });
  i.brass = t.ramp(0, "#6c3a10", 0.25, "#d8963a", 0.5, "#fff0a8", 0.7, "#e0a040", 1, "#6c3a10");
  i.lid = t.ramp(0, "#2c1020", 0.07, "#3c1828", 0.11, "#f0b8b8", 0.4, "#ffeee6", 1, "#fff6f0");
  i.dark = t.ramp(0, "#0c0814", 1, "#2c2038");
  // 割れた面の下: 歯車のつまった闇
  i.mech = t.add(300, 300, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#2c1424", 1, "#140814"));
    glow(g, w, h, w * 0.5, h * 0.5, w * 0.5, "#c83c1c90");
    for (let [x, y, r, n, c] of [[0.3, 0.3, 58, 12, "#b8742c"], [0.68, 0.42, 72, 14, "#d8963a"], [0.34, 0.72, 66, 12, "#8c5424"], [0.76, 0.82, 48, 10, "#e8b050"], [0.52, 0.12, 40, 9, "#e8b050"]]) hagurumaP(g, w * x, h * y, r, n, c, "#40180c", x * 9);
  });
  i.steel = t.add(90, 420, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, w, 0, 0, "#8c94b8", 0.4, "#e8f0ff", 0.55, "#ffffff", 0.62, "#a0a8d0", 1, "#5c6490"));
    g.beginPath();
    for (let k = 0; k <= 20; k++) g[k ? "lineTo" : "moveTo"](w * (0.68 + 0.08 * sin(k * 1.9)), (k / 20) * h);
    line(g, "#ffffff", 7);
  });
  i.red = t.ramp(0, "#6c0c20", 0.4, "#c8202c", 0.7, "#f05040", 0.85, "#ffa080", 1, "#a01828");
  i.nail = t.ramp(0, "#c8203c", 1, "#ff8a90");
  i.tooth = t.ramp(0, "#d8b078", 0.4, "#fff4d8", 1, "#ffffff");
  i.horn = t.ramp(0, "#5c2020", 0.4, "#d8a050", 0.8, "#fff0c0", 1, "#ffffff");
  // 傘: 緋と白の輪。u=まわり, v=先からふちへ
  i.kasa = t.add(640, 200, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#7c1030", 0.14, "#c01c38", 0.4, "#e03048", 0.42, "#fff4e4", 0.66, "#fffaf0", 0.68, "#e03048", 1, "#b01838"));
    for (let k = 0; k < 24; k++) {
      let x = (k / 24) * w;
      g.fillStyle = "#4c081c90";
      g.fillRect(x - 2, -6, 4, h + 12);
      g.fillStyle = k % 2 ? "#ffffff24" : "#5c002020";
      g.fillRect(x, -6, w / 24, h + 12);
    }
    for (let k = 0; k < 12; k++) oriduru(g, ((k + 0.5) / 12) * w, h * 0.54, 24, 0.1, "#d8243c", "#a01430");
    g.fillStyle = "#f4c04c";
    g.fillRect(-6, h - 12, w + 12, 20);
  });
  // 扇: 金地に日の丸と波
  i.ougi = t.add(420, 220, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#fff0b0", 0.5, "#f4c04c", 1, "#d8902c"));
    g.beginPath();
    g.arc(w * 0.5, h * 0.46, h * 0.3, 0, 7);
    g.fillStyle = "#e03048";
    g.fill();
    for (let k = 0; k < 5; k++) {
      g.beginPath();
      g.moveTo(0, h * (0.78 + k * 0.05));
      for (let q = 0; q <= 8; q++) g.quadraticCurveTo(((q - 0.5) / 8) * w, h * (0.68 + k * 0.05), (q / 8) * w, h * (0.78 + k * 0.05));
      line(g, k % 2 ? "#fffaf0" : "#2c4ca4", 6);
    }
    for (let k = 0; k < 13; k++) ((g.fillStyle = k % 2 ? "#ffffff30" : "#8c4a1430"), g.fillRect((k / 13) * w, -6, w / 13, h + 12));
  });
  i.koma = t.add(200, 200, (g, w, h) => {
    fillAll(g, w, h, "#e03048");
    for (let k = 0; k < 5; k++) ((g.fillStyle = ["#e03048", "#fff4e0", "#2c4ca4", "#f4c04c", "#3cb088"][k]), g.fillRect(-6, (k / 5) * h, w + 12, h / 5 + 6));
    for (let k = 1; k < 5; k++) ((g.fillStyle = "#3c1420"), g.fillRect(-6, (k / 5) * h - 2, w + 12, 5));
  });
  i.paper = [
    ["#ffffff", "#e8e0f8"],
    ["#ff8aa0", "#e0486c"],
    ["#ffe080", "#e8a83c"],
    ["#90d8f8", "#4c94d8"],
  ].map(([a, b], q) => t.ramp(0, b, 0.5, a, 1, q ? "#ffffff" : "#fff8ff"));
  i.silver = t.ramp(0, "#7c84a8", 0.5, "#f0f4ff", 1, "#a8b0d0");
  i.map = t.texture();
  return i;
}
