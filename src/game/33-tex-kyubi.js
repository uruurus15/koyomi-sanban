/* 玉藻の紙(毛・顔・目・飾り) */
var KY = { gold: "#f2bc55", pale: "#fbe2a4", white: "#fffaf0", red: "#cf2038", deep: "#7c1030", plum: "#3a1230" };
/** 毛なみの筋を散らす。dir: 筋の長さ(縦) */
var furLines = (g, w, h, n, seed, dark, light, len = 0.14, lw = 3) => {
  let r = rng(seed),
    a = [],
    b = [];
  for (let i = 0; i < n; i++) {
    let x = r() * w,
      y = r() * h,
      l = h * len * (0.5 + r()),
      c = (r() - 0.5) * w * 0.06;
    (i % 3 ? a : b).push([x, y, x + c, y + l * 0.5, x + c * 0.4, y + l, lw * (0.6 + r() * 0.9)]);
  }
  strokes(g, dark, a);
  strokes(g, light, b);
};
/** 先の細くとがった隈取りの線 */
var kuma = (g, color, x0, y0, cx, cy, x1, y1, w) => {
  g.fillStyle = color;
  g.beginPath();
  let nx = -(y1 - y0),
    ny = x1 - x0,
    d = Math.hypot(nx, ny) || 1;
  nx = (nx / d) * w;
  ny = (ny / d) * w;
  g.moveTo(x0, y0);
  g.quadraticCurveTo(cx + nx, cy + ny, x1, y1);
  g.quadraticCurveTo(cx - nx, cy - ny, x0, y0);
  g.fill();
};
function kyubiTex() {
  let t = new Atlas(2048),
    i = { T: t };
  // 胴: 背の金 → 腹の白
  i.trunk = t.add(420, 720, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, w, 0, 0, "#e6a53c", 0.2, "#f3c05c", 0.46, "#fad98f", 0.62, "#fff2d4", 0.75, "#fffaf0", 1, "#fffdf6"));
    furLines(g, w * 0.62, h, 150, 3, "#b86c2466", "#fff0bcaa", 0.09, 3.4);
    furLines(g, w, h, 60, 5, "#d8a87a40", "#ffffffaa", 0.1, 3);
    // 肩と腰の、火の隈取り
    for (let [y, s] of [
      [h * 0.56, 0.95],
      [h * 0.44, 0.8],
    ]) {
      let x = w * 0.36;
      kuma(g, KY.red, x + 56 * s, y + 46 * s, x - 6, y + 62 * s, x - 48 * s, y - 60 * s, 17 * s);
      kuma(g, KY.red, x + 66 * s, y + 16 * s, x + 20, y + 20 * s, x - 6 * s, y - 72 * s, 13 * s);
      kuma(g, KY.red, x + 70 * s, y - 14 * s, x + 44, y - 12 * s, x + 28 * s, y - 62 * s, 9 * s);
    }
  });
  i.haunch = t.add(300, 300, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, h, 0, 0, 0, "#e9ab44", 0.5, "#f4c464", 1, "#fbdf9c"));
    furLines(g, w, h, 90, 9, "#b86c2466", "#fff0bcaa", 0.16, 3.4);
    let x = w * 0.5,
      y = h * 0.36;
    // 三つ巴のような渦
    for (let k = 0; k < 3; k++) {
      g.save();
      g.translate(x, y);
      g.rotate((k * TAU) / 3);
      kuma(g, KY.red, 8, -12, 74, -34, 46, 62, 19);
      g.restore();
    }
  });
  // 頭。横: 額の中心 → のど / 縦: うしろ → 鼻
  i.skull = t.add(520, 520, (g, w, h) => {
    fillAll(g, w, h, "#fffaf1");
    let b = g.createRadialGradient(0, h * 0.02, 10, 0, h * 0.05, h * 0.5);
    b.addColorStop(0, "#efb650");
    b.addColorStop(0.55, "#f6cf80");
    b.addColorStop(1, "#fffaf100");
    fillAll(g, w, h, b);
    furLines(g, w * 0.5, h * 0.36, 40, 11, "#c07a3040", "#fff6d8aa", 0.1, 3);
    furLines(g, w, h * 0.5, 30, 12, "#d8b0a030", "#ffffff", 0.1, 3);
    let R = KY.red;
    // 額の火
    kuma(g, R, 0, h * 0.5, 24, h * 0.41, 0, h * 0.24, 20);
    kuma(g, R, 26, h * 0.43, 48, h * 0.37, 36, h * 0.26, 8);
    // 置き眉
    g.fillStyle = KY.plum;
    g.beginPath();
    g.ellipse(w * 0.135, h * 0.395, 23, 12, 1.15, 0, TAU);
    g.fill();
    // 目じりへはね上がる紅
    kuma(g, R, w * 0.31, h * 0.58, w * 0.235, h * 0.47, w * 0.17, h * 0.2, 19);
    kuma(g, R, w * 0.35, h * 0.56, w * 0.37, h * 0.47, w * 0.27, h * 0.25, 9);
    // 頬のひげ紋
    kuma(g, R, w * 0.47, h * 0.5, w * 0.48, h * 0.38, w * 0.4, h * 0.2, 11);
    kuma(g, R, w * 0.57, h * 0.47, w * 0.6, h * 0.37, w * 0.53, h * 0.21, 10);
    // 鼻すじの影
    g.fillStyle = lgrad(g, 0, h * 0.6, 0, h, 0, "#ffe2d000", 1, "#f3b8a8aa");
    g.fillRect(-6, h * 0.6, w + 12, h * 0.4 + 6);
  });
  i.jaw = t.ramp(0, "#fffaf1", 0.8, "#fff2e8", 1, "#f2c4b4");
  i.mouth = t.ramp(0, "#4a0a1c", 0.5, "#b02a40", 1, "#e8687a");
  i.eye = t.add(160, 160, (g, w, h) => {
    fillAll(g, w, h, KY.deep);
    let c = g.createRadialGradient(w / 2, h * 0.55, 4, w / 2, h / 2, w * 0.36);
    c.addColorStop(0, "#fff6a8");
    c.addColorStop(0.45, "#ffc830");
    c.addColorStop(1, "#f07818");
    g.fillStyle = c;
    g.beginPath();
    g.ellipse(w / 2, h / 2, w * 0.38, h * 0.37, 0, 0, TAU);
    g.fill();
    g.fillStyle = "#2a0618";
    g.beginPath();
    g.ellipse(w / 2, h / 2, w * 0.062, h * 0.34, 0, 0, TAU);
    g.fill();
    g.fillStyle = "#fffef0";
    g.beginPath();
    g.ellipse(w * 0.36, h * 0.34, w * 0.07, h * 0.06, 0, 0, TAU);
    g.fill();
  });
  // 毛束: 金・淡い金・白・尾
  i.gold = hairTex(t, [0, "#d8912e", 0.35, "#efb650", 0.7, "#fad88c", 1, "#fff2cc"], "#a85c1c", "#fff4cc");
  i.goldD = hairTex(t, [0, "#b8701f", 0.4, "#dc9c3a", 0.8, "#f2c468", 1, "#fce0a0"], "#8a4614", "#ffe6a8");
  i.white = hairTex(t, [0, "#f2d6a4", 0.22, "#fff2da", 0.6, "#fffdf8", 1, "#ffffff"], "#d8a888", "#ffffff");
  i.whiteD = hairTex(t, [0, "#e6bc84", 0.3, "#f8dfb6", 0.7, "#fff6e6", 1, "#ffffff"], "#c08c6a", "#ffffff");
  i.tail = t.add(260, 900, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#d8912e", 0.18, "#eaae48", 0.45, "#f6ca70", 0.62, "#fde4a8", 0.72, "#fffaf0", 1, "#ffffff"));
    furLines(g, w, h * 0.7, 120, 21, "#a85c1c55", "#fff2c4aa", 0.1, 4);
    furLines(g, w, h, 40, 22, "#e0b89040", "#ffffff", 0.1, 4);
    // 白い毛先との境を、ぎざぎざの火の形に
    g.fillStyle = "#fffcf4";
    for (let k = 0; k < 9; k++) kuma(g, "#fffcf4", (k + 0.5) * (w / 9), h * (0.6 - (k % 2) * 0.06), (k + 0.5) * (w / 9), h * 0.7, (k + 0.5) * (w / 9), h * 0.82, 22);
  });
  i.leg = t.ramp(0, "#efb650", 0.4, "#f6cc78", 0.62, "#fdeac0", 0.74, "#fffaf0", 1, "#ffffff");
  i.paw = t.flat("#fffaf0");
  i.pad = t.flat("#e08a90");
  i.nail = t.ramp(0, "#7c1030", 0.5, "#cf2038", 1, "#ff9a86");
  i.nose = t.flat("#33101e");
  i.earIn = t.ramp(0, "#f2b0a8", 0.5, "#d8506a", 1, "#8c1c40");
  i.ear = t.ramp(0, "#efb650", 0.6, "#e09a38", 0.82, "#7a3a24", 1, "#3a1620");
  i.tooth = t.ramp(0, "#f0dcc0", 0.6, "#fffdf6", 1, "#ffffff");
  i.red = t.flat(KY.red);
  i.redD = t.flat("#a01530");
  i.goldM = t.ramp(0, "#a8681c", 0.35, "#f0be4c", 0.6, "#fff2b0", 1, "#d89a30");
  i.mirror = t.add(200, 200, (g, w, h) => {
    fillAll(g, w, h, "#c88a28");
    let c = w / 2;
    for (let [r, col] of [
      [96, "#f4cc60"],
      [86, "#a8681c"],
      [80, "#e9b544"],
      [58, "#8a4a18"],
      [53, "#c4e4f4"],
    ]) {
      g.fillStyle = col;
      g.beginPath();
      g.arc(c, c, r, 0, TAU);
      g.fill();
    }
    g.fillStyle = "#8a4a18";
    for (let k = 0; k < 16; k++) {
      let a = (k / 16) * TAU;
      g.beginPath();
      g.arc(c + cos(a) * 69, c + sin(a) * 69, 5, 0, TAU);
      g.fill();
    }
    g.fillStyle = lgrad(g, c - 40, c - 40, c + 40, c + 40, 0, "#f6ffff", 0.45, "#9cc8ee", 0.55, "#e6f8ff", 1, "#7a9ad8");
    g.beginPath();
    g.arc(c, c, 49, 0, TAU);
    g.fill();
  });
  i.map = t.texture();
  return i;
}
