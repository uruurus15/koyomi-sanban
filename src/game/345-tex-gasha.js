/* がしゃどくろの紙(骨・目の火・衣・数珠・彼岸花) */
function gashaTex() {
  let t = new Atlas(2048),
    i = { T: t },
    e = rng(71);
  let bone = (c0, c1, c2, dk, n) => (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, c0, 0.45, c1, 1, c2));
    for (let k = 0; k < 16; k++) {
      let x = e() * w,
        y = e() * h,
        r = 16 + e() * 46,
        G = g.createRadialGradient(x, y, 2, x, y, r);
      G.addColorStop(0, (k % 3 ? dk : "#ffffff") + "38");
      G.addColorStop(1, (k % 3 ? dk : "#ffffff") + "00");
      g.fillStyle = G;
      g.fillRect(0, 0, w, h);
    }
    streaksV(g, e, w, h, 60, dk + "38", 60, 4);
    streaksV(g, e, w, h, 40, "#ffffff58", 50, 4);
    specks(g, e, w, h, 60, [dk + "60", "#ffffff80"], 1, 3);
    for (let k = 0; k < n; k++) cracks(g, e, e() * w, e() * h, e() * 6, 50 + e() * 90, 2.6, "#5c3c3cc0", "#fff8e070");
  };
  i.bone = t.add(360, 360, bone("#fff6dc", "#f0e0c0", "#cdb898", "#9a7c6c", 7));
  i.skull = t.add(520, 520, (g, w, h) => {
    bone("#fffaea", "#f6e8cc", "#c8ae92", "#a08474", 9)(g, w, h);
    // 縫い目: 頭のてっぺんの、ぎざぎざ
    g.beginPath();
    for (let k = 0; k <= 26; k++) g.lineTo((k / 26) * w, h * 0.13 + (k % 2 ? 7 : -7) + 9 * sin(k * 1.3));
    line(g, "#6a4848b0", 3);
    // 額の大きなひび
    cracks(g, e, w * 0.62, -4, 1.75, 170, 6, "#4a2c34", "#fff8e0a0");
    cracks(g, e, w * 0.36, h * 0.06, 1.4, 90, 4, "#4a2c34", "#fff8e0a0");
    for (let s of [-1, 1]) {
      let G = g.createRadialGradient(w * (0.5 + s * 0.2), h * 0.56, 20, w * (0.5 + s * 0.2), h * 0.56, 110);
      G.addColorStop(0, "#5a3a4ae0");
      G.addColorStop(0.6, "#8a6a6470");
      G.addColorStop(1, "#8a6a6400");
      g.fillStyle = G;
      g.fillRect(0, 0, w, h);
    }
  });
  i.old = t.add(240, 240, bone("#e4cfa8", "#c8ac84", "#94786a", "#6a4c4c", 6));
  i.dark = t.ramp(0, "#0c0610", 0.6, "#1c0e20", 1, "#38202c");
  i.fire = t.add(120, 120, (g, w, h) => {
    let G = g.createRadialGradient(w / 2, h / 2, 2, w / 2, h / 2, w * 0.52);
    G.addColorStop(0, "#fbffe0");
    G.addColorStop(0.35, "#d8ff8a");
    G.addColorStop(0.62, "#5ce08a");
    G.addColorStop(1, "#128a6c");
    fillAll(g, w, h, G);
  });
  i.tooth = t.ramp(0, "#a88c6c", 0.35, "#f0e2c0", 1, "#fffdf0");
  i.hair = hairTex(t, [0, "#140c20", 0.4, "#2a1c3c", 0.8, "#4a3560", 1, "#6c5080"], "#0a0612", "#8a70a8");
  i.white = t.add(200, 200, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#ffffff", 0.7, "#f0ecf4", 1, "#b8b0c8"));
    streaksV(g, e, w, h, 22, "#a8a0bc60", 70, 5);
    // 三つ巴のかわりの、彼岸花の紋
    g.save();
    g.translate(w / 2, h * 0.6);
    for (let k = 0; k < 8; k++) {
      g.rotate(TAU / 8);
      g.beginPath();
      g.moveTo(0, -5);
      g.quadraticCurveTo(12, -26, 3, -42);
      line(g, "#c02438", 6);
    }
    g.restore();
  });
  i.cloth = t.add(300, 360, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#8a2c4c", 0.5, "#6a1e44", 1, "#34102c"));
    streaksV(g, e, w, h, 34, "#2c0c28a0", 110, 9);
    streaksV(g, e, w, h, 22, "#d0607080", 90, 6);
    for (let k = 0; k < 7; k++)
      for (let j = 0; j < 5; j++) {
        let x = (j + (k % 2) * 0.5) * 66 + 10,
          y = k * 54 + 14;
        g.beginPath();
        g.arc(x, y, 15, 0, 7);
        line(g, "#e0a85890", 3);
        g.beginPath();
        g.arc(x, y, 6, 0, 7);
        g.fillStyle = "#e0a85870";
        g.fill();
      }
  });
  i.bead = t.ramp(0, "#2c0a24", 0.35, "#7a1c40", 0.62, "#c43c54", 0.76, "#ffb0a8", 0.84, "#b03048", 1, "#4c1030");
  i.gold = t.ramp(0, "#6a3c10", 0.28, "#d89a38", 0.5, "#ffe090", 0.72, "#cc8c30", 1, "#6a3c10");
  i.rope = ropeTex(t, e);
  i.wood = woodTex(t, e, "#7a5648", { hi: "#b08c74", dk: "#3c2430" });
  i.iron = t.ramp(0, "#3a4256", 0.5, "#8c98b0", 0.8, "#dce4f0", 1, "#6c7890");
  i.lily = t.add(80, 220, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#7c1028", 0.4, "#e02838", 0.8, "#ff5a48", 1, "#ff9a78"));
    g.beginPath();
    g.moveTo(w / 2, 0);
    g.lineTo(w / 2, h);
    line(g, "#ffb09090", 5);
    streaksV(g, e, w, h, 12, "#8a102c70", 80, 4);
  });
  i.stem = t.ramp(0, "#1c4438", 0.6, "#4c8a5c", 1, "#8cc078");
  i.dirt = t.add(320, 240, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#6c4c50", 0.5, "#4e3440", 1, "#2c1c2c"));
    for (let k = 0; k < 170; k++) {
      let x = e() * w,
        y = e() * h,
        r = 3 + e() * 12;
      g.fillStyle = ["#7c5c58", "#3c2834", "#8a6a60", "#5a3e46"][k % 4] + "c0";
      g.beginPath();
      g.ellipse(x, y, r, r * 0.6, e() * 3, 0, 7);
      g.fill();
    }
  });
  i.map = t.texture();
  return i;
}
/** 彼岸花を一輪。そりかえった花びらと、長いしべ */
function lilyAt(b, T, x, y, z, s, yaw, tilt, st) {
  let P = { r: T.lily, ln: "#4a0820", st: [0.72, 0.36, 0.5], lw: 0.6, ...st },
    L = (a, r, h) => {
      let q = [sin(a) * r, h, cos(a) * r],
        c = cos(tilt),
        n = sin(tilt),
        v = [q[0], q[1] * c - q[2] * n, q[1] * n + q[2] * c];
      return [x + (v[0] * cos(yaw) + v[2] * sin(yaw)) * s, y + v[1] * s, z + (-v[0] * sin(yaw) + v[2] * cos(yaw)) * s];
    };
  for (let k = 0; k < 7; k++) {
    let a = (k / 7) * TAU;
    b.tube([L(a, 0.04, 0), L(a, 0.3, 0.2), L(a, 0.56, 0.16), L(a, 0.6, -0.08), L(a, 0.46, -0.16)], [[0.03 * s, 0.03 * s], [0.085 * s, 0.03 * s], [0.08 * s, 0.026 * s], [0.045 * s, 0.02 * s], [0, 0]], { ...P, n: 9, m: 6, up: [0, 1, 0], w: (u, v) => v * 0.2 });
    b.tube([L(a + 0.4, 0.04, 0.02), L(a + 0.4, 0.42, 0.3), L(a + 0.4, 0.86, 0.5), L(a + 0.4, 1.0, 0.72)], 0.012 * s, { ...P, n: 7, m: 4, w: (u, v) => v * 0.3 });
  }
}
