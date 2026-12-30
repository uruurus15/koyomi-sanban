/* 酒呑童子の舞台「夜桜の宴」: 大江山の満開の桜。ぼんぼりのあかり、金屏風、酒だるの山、赤い毛氈 */
var SK_R = ARENA_R + 1.4;
/** さくらの花を一輪 */
var sakuraHana = (g, x, y, r, a, c, k = "#e0709c") => {
  for (let j = 0; j < 5; j++) {
    let e = a + (j / 5) * TAU,
      p = (u, v) => [x + cos(e + v) * r * u, y + sin(e + v) * r * u];
    g.beginPath();
    g.moveTo(x, y);
    g.bezierCurveTo(...p(0.5, -0.75), ...p(1.0, -0.5), ...p(1.02, -0.16));
    g.lineTo(...p(0.86, 0));
    g.lineTo(...p(1.02, 0.16));
    g.bezierCurveTo(...p(1.0, 0.5), ...p(0.5, 0.75), x, y);
    g.fillStyle = c;
    g.fill();
  }
  g.beginPath();
  g.arc(x, y, r * 0.2, 0, 7);
  g.fillStyle = k;
  g.fill();
};
/** 花びらを一まい */
var hanabira = (g, x, y, r, a, c) => {
  g.save();
  g.translate(x, y);
  g.rotate(a);
  g.beginPath();
  g.moveTo(-r, 0);
  g.bezierCurveTo(-r * 0.4, -r * 0.8, r * 0.7, -r * 0.7, r, -r * 0.16);
  g.lineTo(r * 0.78, 0);
  g.lineTo(r, r * 0.16);
  g.bezierCurveTo(r * 0.7, r * 0.7, -r * 0.4, r * 0.8, -r, 0);
  g.fillStyle = c;
  g.fill();
  g.restore();
};
/** ふみかためた庭。大きな石だたみの輪と、ふきよせられた花びら */
function sakuraMap(S, R) {
  let [c, g] = canvas2(S),
    k = S / (SK_R * 2),
    X = (v) => (v + SK_R) * k,
    o = k / 135,
    at = (p) => {
      let a = R() * TAU,
        r = R() ** p * SK_R;
      return [cos(a) * r, sin(a) * r, r];
    };
  g.fillStyle = "#6e6a92";
  g.fillRect(0, 0, S, S);
  for (let i = 0; i < 900; i++) {
    let [x, y] = at(0.5),
      q = (30 + R() * 130) * o;
    g.fillStyle = ["#7a749c", "#605e88", "#847a9e", "#5a5a82", "#726c98"][(R() * 5) | 0] + "50";
    g.beginPath();
    g.ellipse(X(x), X(y), q, q * (0.4 + R() * 0.4), R() * 3, 0, 7);
    g.fill();
  }
  // 石だたみ: 同心の輪
  let ringStones = (r0, r1, n, off) => {
    for (let i = 0; i < n; i++) {
      let a0 = ((i + off) / n) * TAU,
        a1 = ((i + 1 + off) / n) * TAU,
        gp = 0.045 / r0,
        P = [],
        J = () => (R() - 0.5) * 0.07;
      let j = [J(), J(), J(), J()];
      for (let q = 0; q <= 8; q++) { let a = lerp(a0 + gp, a1 - gp, q / 8); P.push([X(cos(a) * (r1 - 0.045 + lerp(j[0], j[1], q / 8))), X(sin(a) * (r1 - 0.045 + lerp(j[0], j[1], q / 8)))]); }
      for (let q = 8; q >= 0; q--) { let a = lerp(a0 + gp, a1 - gp, q / 8); P.push([X(cos(a) * (r0 + 0.045 + lerp(j[2], j[3], q / 8))), X(sin(a) * (r0 + 0.045 + lerp(j[2], j[3], q / 8)))]); }
      let path = (d) => { g.beginPath(); P.forEach(([x, y], u) => (u ? g.lineTo(x + d, y + d) : g.moveTo(x + d, y + d))); g.closePath(); };
      g.lineJoin = "round";
      path(4 * o);
      g.fillStyle = "#2c2a4cc0";
      g.fill();
      line(g, "#2c2a4cc0", 12 * o);
      path(0);
      let am = (a0 + a1) / 2,
        rm = (r0 + r1) / 2,
        cx = X(cos(am) * rm),
        cy = X(sin(am) * rm),
        w = (r1 - r0) * k;
      g.fillStyle = lgrad(g, cx - w, cy - w, cx + w, cy + w, 0, ["#9a94bc", "#8e8ab4", "#a49cc0"][(R() * 3) | 0], 1, ["#6a688e", "#625f8a", "#74709a"][(R() * 3) | 0]);
      g.fill();
      line(g, g.fillStyle, 7 * o);
      g.save();
      g.clip();
      for (let q = 0; q < 5; q++) taper(g, wobbly(R, [cx + (R() - 0.5) * w, cy + (R() - 0.5) * w], [cx + (R() - 0.5) * w * 2, cy + (R() - 0.5) * w * 2], 4, 8 * o), (3 + R() * 9) * o, (q % 2 ? "#54527c" : "#b8b0d4") + "48");
      R() < 0.34 && cracks(g, R, cx, cy, R() * 6, (60 + R() * 90) * o, 2.6 * o, "#34325ab0", "#c4bce050");
      g.restore();
    }
  };
  ringStones(11.5, 12.7, 52, 0.2);
  ringStones(10.3, 11.5, 46, 0.7);
  ringStones(5.2, 6.2, 26, 0.1);
  // まん中: 五まいの花びらの石
  for (let j = 0; j < 5; j++) {
    let e = -PI / 2 + (j / 5) * TAU,
      p = (u, v) => [X(cos(e + v) * u), X(sin(e + v) * u)],
      path = (s, d) => {
        g.beginPath();
        g.moveTo(...p(0.35, 0).map((q) => q + d));
        g.bezierCurveTo(...p(1.6 * s, -0.8).map((q) => q + d), ...p(3.4 * s, -0.5).map((q) => q + d), ...p(3.5 * s, -0.17).map((q) => q + d));
        g.lineTo(...p(3.0 * s, 0).map((q) => q + d));
        g.lineTo(...p(3.5 * s, 0.17).map((q) => q + d));
        g.bezierCurveTo(...p(3.4 * s, 0.5).map((q) => q + d), ...p(1.6 * s, 0.8).map((q) => q + d), ...p(0.35, 0).map((q) => q + d));
      };
    path(1.03, 5 * o);
    g.fillStyle = "#2c2a4cb0";
    g.fill();
    path(1, 0);
    g.fillStyle = lgrad(g, ...p(0.4, 0), ...p(3.4, 0), 0, "#8a84ae", 1, "#a69cc2");
    g.fill();
    line(g, "#c4b8dc90", 5 * o);
    g.save();
    path(0.95, 0);
    g.clip();
    cracks(g, R, ...p(2.4, (R() - 0.5) * 0.4), R() * 6, 120 * o, 2.6 * o, "#34325ab0", "#c4bce050");
    g.restore();
  }
  // 花びら。ふちに多く、まん中はうすく
  for (let i = 0; i < 5200; i++) {
    let [x, y, r] = at(i % 4 ? 0.3 : 0.5),
      q = (7 + R() * 8) * o,
      a = R() * TAU;
    hanabira(g, X(x) + 3 * o, X(y) + 4 * o, q, a, "#28264a70");
    hanabira(g, X(x), X(y), q, a, ["#ffd0e0", "#ffb4d0", "#ffe4ee", "#f898bc", "#ffc4d8"][(R() * 5) | 0]);
  }
  // ふきよせ
  for (let i = 0; i < 26; i++) {
    let a = R() * TAU,
      r = SK_R - 0.4 - R() * 2,
      l = 0.16 + R() * 0.22;
    for (let j = 0; j < 190; j++) {
      let u = (R() + R() - 1) * l,
        v = (R() + R() - 1) * 0.5,
        q = (7 + R() * 8) * o;
      hanabira(g, X(cos(a + u) * (r + v + sin(u * 14) * 0.2)), X(sin(a + u) * (r + v + sin(u * 14) * 0.2)), q, R() * TAU, ["#ffd0e0", "#ffb4d0", "#ffe4ee", "#f490b8"][(R() * 4) | 0]);
    }
  }
  for (let i = 0; i < 60; i++) {
    let [x, y] = at(0.34);
    sakuraHana(g, X(x), X(y), (13 + R() * 7) * o, R() * 6, R() < 0.5 ? "#ffe0ea" : "#ffc0d6");
  }
  let v = g.createRadialGradient(S / 2, S / 2, S * 0.34, S / 2, S / 2, S * 0.5);
  v.addColorStop(0, "#1c164400");
  v.addColorStop(1, "#1c164458");
  g.fillStyle = v;
  g.fillRect(0, 0, S, S);
  return canvasTex(c, { an: 16 });
}
/** 遠景: 大江山の峰と、ふもとからはい上がる桜の雲。山の中ほどに鬼の館のあかり */
function sakuraPanorama(root, width, R, fl) {
  panorama(
    root,
    width,
    -7,
    34,
    (g, W, H, X, Y, D) => {
      let ridge = (y0, amp, f, col, top, seed) => {
        let h = (m) => y0 + amp * (0.5 + 0.5 * sin((m / 360) * TAU * f + seed)) + amp * 0.45 * sin((m / 360) * TAU * (f * 2 + 1) + seed * 2.3) + amp * 0.12 * sin((m / 360) * TAU * (f * 9 + 2) + seed) + amp * 0.05 * sin((m / 360) * TAU * (f * 23) + seed * 5);
        g.beginPath();
        g.moveTo(0, H);
        for (let m = 0; m <= 360; m += 0.5) g.lineTo((m / 360) * W, Y(h(m)));
        g.lineTo(W, H);
        g.closePath();
        g.fillStyle = lgrad(g, 0, Y(y0 + amp * 1.5), 0, Y(-2), 0, top, 1, col);
        g.fill();
        return h;
      };
      let h1 = ridge(9, 8, 3, "#6a5cb0", "#2c2a72", 0.7);
      fadeDown(g, W, Y(14), Y(0), "#9470bc", 0.55);
      let puffs = (n, y0, y1, s, C) => {
        let L = [];
        for (let i = 0; i < n; i++) L.push([((i + R()) / n) * 360, lerp(y0, y1, R() ** 1.4), s * (0.6 + R() * 0.8)]);
        L.sort((a, b) => b[1] - a[1]);
        for (let [m, y, q] of L) {
          for (let _ of [0, W, -W]) {
            let x = X(m) + _;
            if (x < -q * 3 * D || x > W + q * 3 * D) continue;
            for (let [cc, dy, sc] of [[C[0], 0, 1], [C[1], 0.16, 0.86], [C[2], 0.34, 0.6]]) {
              g.fillStyle = cc;
              g.beginPath();
              for (let j = 0; j < 9; j++) {
                let e = (j / 9) * TAU + m,
                  u = x + cos(e) * q * sc * D * 1.05,
                  v = Y(y + dy * q) + sin(e) * q * sc * D * 0.55,
                  rr = q * sc * D * (0.42 + 0.14 * sin(j * 2.7 + m));
                g.moveTo(u + rr, v);
                g.arc(u, v, rr, 0, 7);
              }
              g.fill();
              g.fillRect(x - q * sc * D, Y(y + dy * q) - q * sc * D * 0.4, q * sc * D * 2, q * sc * D * 0.8);
            }
            for (let j = 0; j < 7; j++) {
              g.fillStyle = C[3];
              g.beginPath();
              g.ellipse(x + (R() - 0.5) * q * 1.7 * D, Y(y + (R() * 0.8 - 0.05) * q), q * 0.13 * D, q * 0.07 * D, 0, 0, 7);
              g.fill();
            }
          }
        }
      };
      puffs(150, 1, 11, 1.7, ["#6c4c9c", "#8a5cae", "#a870bc", "#c088c8"]);
      let h2 = ridge(3.4, 5, 4, "#4a3c84", "#33296c", 2.1);
      // 鬼の館
      for (let [m, s, yy] of [[338, 1.25, 7.6], [22, 0.8, 7.0], [120, 0.8, 6.4], [232, 1, 6.6]]) {
        let x = X(m),
          u = s * D;
        g.save();
        g.translate(x, Y(yy));
        for (let k = 0; k < 4; k++) {
          let w = (5.2 - k) * u,
            y = -k * 1.9 * u;
          g.fillStyle = "#2a1c50";
          g.fillRect(-w * 0.72, y - 1.3 * u, w * 1.44, 1.6 * u);
          for (let j = -3; j <= 3; j++) {
            g.fillStyle = j % 2 ? "#ffb858" : "#ff8a3c";
            g.fillRect(j * w * 0.19 - 0.24 * u, y - 0.95 * u, 0.48 * u, 0.75 * u);
          }
          g.fillStyle = "#ff5a4a";
          g.fillRect(-w * 0.76, y - 0.06 * u, w * 1.52, 0.18 * u);
          g.beginPath();
          g.moveTo(-w * 1.05, y - 1.35 * u);
          g.quadraticCurveTo(-w * 0.6, y - 1.5 * u, -w * 0.46, y - 2.1 * u);
          g.lineTo(w * 0.46, y - 2.1 * u);
          g.quadraticCurveTo(w * 0.6, y - 1.5 * u, w * 1.05, y - 1.35 * u);
          g.lineTo(w * 0.95, y - 1.1 * u);
          g.lineTo(-w * 0.95, y - 1.1 * u);
          g.fillStyle = "#1c1440";
          g.fill();
          g.beginPath();
          g.moveTo(-w * 0.95, y - 1.1 * u);
          g.lineTo(w * 0.95, y - 1.1 * u);
          line(g, "#e06a5c", 0.12 * u);
        }
        let q = g.createRadialGradient(0, -3 * u, 0, 0, -3 * u, 11 * u);
        q.addColorStop(0, "#ff9a5a60");
        q.addColorStop(1, "#ff9a5a00");
        g.fillStyle = q;
        g.fillRect(-12 * u, -14 * u, 24 * u, 22 * u);
        g.restore();
      }
      fadeDown(g, W, Y(9), Y(-3), "#a474b8", 0.5);
      puffs(170, -2, 6.4, 1.9, ["#8c5498", "#b870b0", "#de8cc0", "#ffb4d4"]);
      puffs(130, -5, 2.6, 2.3, ["#a85c98", "#dc84b4", "#ffa8cc", "#ffd8e6"]);
      fadeDown(g, W, Y(2), Y(-6), "#d884b0", 0.7);
    },
    { fl },
  );
}
function stageSakura(root, qual) {
  let R = rng(77),
    ink = inkUniforms({ sun: 1, rim: "#ffc8e0", rimK: 0.7, line: 0.018 }),
    uT = uni(0),
    sky = makeSky(root, { top: "#141650", mid: "#4c3c94", low: "#e088b4", sun: [-0.27, 0.36, 0.95], sunC: "#fff6dc", sunR: 0.135, glow: "#ffd0e0", gk: 0.7, cloud: "#8c74c0", cloud2: "#4a3c88", ck: 0.42, speed: 0.012, star: 0.9 }),
    lights = makeLights(root, { sunC: "#ffe6dc", sunI: 2.5, pos: [-6, 15, 13], hs: "#a894ec", hg: "#6a4668", hi: 1.55 }, qual),
    lamp = [];
  for (let i = 0; i < 8; i++) { let a = ((i + 0.5) / 8) * TAU; lamp.push({ x: sin(a) * (SK_R + 0.7), y: cos(a) * (SK_R + 0.7) }); }
  sakuraPanorama(root, qual > 1 ? 8192 : 4096, rng(31), sky.uFl);
  makeGround(root, {
    r: SK_R,
    map: sakuraMap(qual > 1 ? 4096 : 2048, R),
    tile: yamaTile(R),
    ts: 3.4,
    tk: 0.5,
    uni: { uT, uL: uni(lamp.map((q) => vec(q.x, 0, q.y))) },
    pars: "uniform float uT; uniform vec3 uL[8]; vec3 bon(vec2 p){ float s = 0.0; for (int i = 0; i < 8; i++) { float d = length(p - uL[i].xz); s += 1.0 / (1.0 + d * d * 0.32) * (0.92 + 0.08 * sin(uT * 5.0 + float(i) * 2.1)); } return vec3(1.0, 0.56, 0.26) * s; }",
    base: "vec2 lq = p + vec2(sin(uT * 0.4 + p.y * 0.3), cos(uT * 0.3 + p.x * 0.3)) * 0.2; diffuseColor.rgb *= 0.84 + 0.26 * smoothstep(0.4, 0.6, fbm(lq * 0.36));",
    post: "gl_FragColor.rgb += diffuseColor.rgb * bon(vWp.xz) * 1.1;",
  });
  let at = new Atlas(2048),
    hana = (c, C, n) =>
      at.add(300, 300, (g, w, h) => {
        fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, C[0], 0.5, C[1], 1, C[2]));
        specks(g, R, w, h, 260, C[2] + "90", 8, 22);
        for (let i = 0; i < n; i++) {
          let y = R() * h,
            v = y / h;
          sakuraHana(g, R() * w, y, 9 + R() * 8, R() * 6, R() < 0.25 ? "#ffffff" : R() < 0.75 - v * 0.6 ? C[3] : mixHex(C[3], C[1], 0.55), c);
        }
      }),
    tx = {
      hana: [hana("#e0689c", ["#ffb8d2", "#d878ac", "#6c3c8c", "#ffdcea"], 300), hana("#c84c88", ["#f498c0", "#b85c9c", "#583080", "#ffc4dc"], 300)],
      hira: at.ramp(0, "#f08cb4", 0.45, "#ffc8dc", 1, "#fff4f8"),
      bark: barkTex(at, R, { c: "#5a4058", hi: "#a07c94", dk: "#241830" }),
      wood: woodTex(at, R, "#6c4450", { hi: "#b08478", dk: "#2c1828" }),
      red: at.ramp(0, "#7c1030", 0.5, "#d42c48", 1, "#ff7480"),
      lac: at.ramp(0, "#1c1028", 0.6, "#3c2444", 1, "#7c5c88"),
      gold: goldTex(at),
      st: stoneTex(at, R, { c: "#8c86ac", hi: "#ccc4e4", dk: "#464268", moss: "#7c5c8c" }),
      rock: rockTex(at, R, { top: "#a8a0c4", mid: "#7c769c", low: "#4c486e", dk: "#28244a", hi: "#d8d0ec", moss: "#c47ca4", my: 0.12 }, 300, 300),
      rope: ropeTex(at, R),
      grass: at.add(300, 180, (g, w, h) => {
        fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#2c3064", 1, "#3c3a74"));
        specks(g, R, w, h, 700, "#4c4c8880", 2, 7);
        specks(g, R, w, h, 300, "#20245090", 2, 7);
        for (let i = 0; i < 260; i++) hanabira(g, R() * w, R() * h, 4 + R() * 3, R() * 6, ["#d890b8", "#b06c9c", "#f0b0cc", "#9c5c94"][i % 4]);
      }),
      felt: at.add(120, 120, (g, w, h) => {
        fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#e8404c", 1, "#a81c3c"));
        specks(g, R, w, h, 400, "#ff8a8450", 1, 3);
        g.fillStyle = "#ffd070";
        g.fillRect(w * 0.06, 0, 4, h);
        g.fillRect(w * 0.9, 0, 4, h);
      }),
      // ぼんぼりの紙: 花の影絵
      bon: at.add(200, 220, (g, w, h) => {
        fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#ffd890", 0.55, "#fff6d8", 1, "#ffb868"));
        for (let [x, y, r] of [[0.3, 0.62, 22], [0.62, 0.4, 28], [0.76, 0.74, 17], [0.2, 0.26, 15]]) sakuraHana(g, w * x, h * y, r, x * 9, "#ff8aa8", "#ffe08a");
      }),
      // 提灯: 赤い紙に「酒」
      cho: at.add(260, 200, (g, w, h) => {
        fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#ff5a3c", 0.5, "#ff8450", 1, "#e83c34"));
        for (let i = 0; i < 9; i++) { g.fillStyle = "#b8203480"; g.fillRect(0, (i / 9) * h, w, 3); g.fillStyle = "#ffc07060"; g.fillRect(0, (i / 9) * h + 4, w, 4); }
        g.fillStyle = "#2c1020";
        g.font = "800 104px 'KB Mincho', serif";
        g.textAlign = "center";
        g.textBaseline = "middle";
        g.fillText("酒", w / 2, h / 2 + 3);
      }),
      // こもかぶりの酒だる
      taru: ["鬼", "桜", "酒"].map((ch, i) =>
        at.add(300, 200, (g, w, h) => {
          fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#fff4dc", 1, "#e4cca4"));
          streaksV(g, R, w, h, 70, "#c0a07050", 200, 2);
          g.fillStyle = ["#d42c48", "#e8709c", "#2c3c8c"][i];
          g.beginPath();
          g.arc(w / 2, h / 2, h * 0.36, 0, 7);
          g.fill();
          g.fillStyle = "#fffaf0";
          g.font = "800 92px 'KB Mincho', serif";
          g.textAlign = "center";
          g.textBaseline = "middle";
          g.fillText(ch, w / 2, h / 2 + 3);
          for (let u of [0.08, 0.92]) sakuraHana(g, w * u, h * 0.5, 24, 0.3, ["#e8709c", "#d42c48", "#f0a83c"][i]);
          for (let y of [0.07, 0.9]) { g.fillStyle = "#b8864c"; g.fillRect(0, h * y, w, 9); for (let q = 0; q < 26; q++) { g.fillStyle = "#7c5434"; g.fillRect((q / 26) * w, h * y, 3, 9); } }
        }),
      ),
      // 金屏風: 金の雲、月と桜の枝
      byo: at.add(720, 300, (g, w, h) => {
        fillAll(g, w, h, lgrad(g, 0, 0, w, h, 0, "#f8d884", 0.5, "#e8b04c", 1, "#fce49c"));
        for (let i = 0; i < 14; i++) for (let j = 0; j < 6; j++) { g.fillStyle = (i + j) % 2 ? "#fff0b830" : "#b0742c28"; g.fillRect((i / 14) * w, (j / 6) * h, w / 14, h / 6); }
        g.fillStyle = "#28306c";
        g.beginPath();
        g.moveTo(0, h * 0.8);
        g.bezierCurveTo(w * 0.3, h * 0.62, w * 0.6, h, w, h * 0.78);
        g.lineTo(w, h);
        g.lineTo(0, h);
        g.fill();
        for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(0, h * (0.86 + i * 0.03)); g.bezierCurveTo(w * 0.3, h * (0.72 + i * 0.03), w * 0.6, h * (1.04 + i * 0.03), w, h * (0.86 + i * 0.03)); line(g, "#8ca4e0", 2.5); }
        g.fillStyle = "#fffbe8";
        g.beginPath();
        g.arc(w * 0.74, h * 0.3, h * 0.19, 0, 7);
        g.fill();
        let br = (P, q) => taper(g, P, q, "#4c2c3c");
        br([[0, h * 0.5], [w * 0.14, h * 0.4], [w * 0.3, h * 0.42], [w * 0.46, h * 0.24], [w * 0.62, h * 0.22]], 26);
        br([[w * 0.26, h * 0.42], [w * 0.36, h * 0.56], [w * 0.5, h * 0.6]], 14);
        br([[w * 0.12, h * 0.4], [w * 0.2, h * 0.2], [w * 0.32, h * 0.1]], 14);
        for (let i = 0; i < 90; i++) {
          let [x, y] = [[0.16, 0.36], [0.32, 0.42], [0.46, 0.26], [0.6, 0.22], [0.48, 0.6], [0.3, 0.12], [0.22, 0.2], [0.38, 0.54]][i % 8];
          sakuraHana(g, w * x + (R() - 0.5) * 90, h * y + (R() - 0.5) * 56, 9 + R() * 8, R() * 6, ["#ffffff", "#ffd4e4", "#ffb0cc"][i % 3]);
        }
      }),
      cupi: at.ramp(0, "#fff4f0", 1, "#ffd8e4"),
    },
    mat = inkMat(ink, null),
    cloth = inkMat(ink, null, { side: DoubleSide }),
    b = new Builder(),
    f = new Builder(),
    WD = { r: tx.wood, ln: "#1c0c1c", st: [0.6, 0.48, 0.68] },
    BK = { r: tx.bark, ln: "#1c1028", st: [0.56, 0.48, 0.74] },
    ST = { r: tx.st, ln: "#28244a", st: [0.6, 0.56, 0.8] },
    LQ = { r: tx.lac, ln: "#120818", st: [0.55, 0.45, 0.7] },
    GD = { r: tx.gold, g: 0.8, ln: "#5a3010", st: [0.72, 0.5, 0.5] },
    RD = { r: tx.red, ln: "#4a0c20", st: [0.68, 0.5, 0.66] };
  // 丘の草地
  b.surf(64, 8, (u, v) => {
    let a = u * TAU,
      r = SK_R - 0.2 + v * 34;
    return [sin(a) * r, -0.03 + v ** 1.4 * 3.4 + (0.3 * sin(a * 7 + v * 9) + 0.24 * sin(a * 13 - v * 14)) * v, cos(a) * r];
  }, { r: tx.grass, ln: "#28244a", st: [0.66, 0.6, 0.8], lw: 0, wrap: !0, flip: !0, uv: (u, v) => [abs(((u * 16) % 1) * 2 - 1), abs(((v * 3) % 1) * 2 - 1)] });
  // 桜の木: 太い幹、横にはる枝、花の雲
  let hanaDisc = (x, y, z, nx, ny, nz, s) => {
      let l = hypot(nx, nz) || 1,
        ax = nz / l,
        az = -nx / l,
        bx = ny * az,
        by = nz * ax - nx * az,
        bz = -ny * ax,
        a0 = R() * 6;
      f.surf(15, 1, (u, v) => {
        let a = u * TAU + a0,
          r = v * s * (0.8 + 0.24 * cos(((u * 5) % 1) * TAU)),
          c = cos(a) * r,
          d = sin(a) * r;
        return [x + ax * c + bx * d + nx * v * s * 0.2, y + by * d + ny * v * s * 0.2, z + az * c + bz * d + nz * v * s * 0.2];
      }, { wrap: !0, r: tx.hira, ln: "#c4588c", st: [0.82, 0.64, 0.86], lw: 0, uv: (u, v) => [0.5, v], w: (u, v) => 0.5 });
    },
    cloud = (x, y, z, s, k, m) => {
      let q = R() * 9,
        l = hypot(x, z),
        near = m > 6;
      b.ball(x, y, z, s, s * 0.7, s, { r: tx.hana[k], ln: "#7c3470", st: [0.6, 0.46, 0.8], n: near ? 11 : 7, m: near ? 20 : 12, lw: 0.9, w: 0.05, f: (a, c) => 0.94 + 0.15 * abs(sin(a * 2.5 + q + c * 1.1)) * cos(c * 0.8) + 0.13 * abs(sin(c * 2.6 + q * 2)), uv: (u, v, p) => [clamp(0.5 + ((p[0] - x) * z - (p[2] - z) * x) / l / s * 0.42, 0.01, 0.99), clamp(0.5 - ((p[1] - y) / s) * 0.6, 0.01, 0.99)] });
      for (let i = 0; i < m; i++) {
        let a = R() * TAU,
          e = -0.5 + R() * 1.5,
          nx = sin(a) * cos(e),
          ny = sin(e),
          nz = cos(a) * cos(e);
        hanaDisc(x + nx * s * 1.04, y + ny * s * 0.74, z + nz * s * 1.04, nx, ny, nz, 0.2 + R() * 0.13);
      }
    },
    tree = (x, z, s, lean, fl) => {
      let y0 = 3.4 * clamp((hypot(x, z) - SK_R) / 34) ** 1.4 - 0.4,
        top = [x + sin(lean) * 1.5 * s, y0 + 4.6 * s, z + cos(lean) * 1.5 * s],
        mid = [x - sin(lean) * 0.5 * s + 0.3 * s, y0 + 2.2 * s, z - cos(lean) * 0.4 * s];
      b.tube([[x, y0, z], [x + 0.05, y0 + 0.7 * s, z], mid, top], [[1.05 * s, 0.95 * s], [0.62 * s, 0.58 * s], [0.5 * s, 0.46 * s], [0.34 * s, 0.32 * s]], { ...BK, n: 14, m: 14, shape: (a, v) => { let q = 1 + 0.12 * sin(a * 3 + v * 7) + 0.08 * sin(a * 5 - v * 4); return [cos(a) * q, sin(a) * q]; }, uv: (u, v) => [abs(u * 2 - 1), v] });
      for (let i = 0; i < 5; i++) { let a = (i / 5) * TAU + lean; b.tube([[x + sin(a) * 0.5 * s, y0 + 0.5 * s, z + cos(a) * 0.5 * s], [x + sin(a) * 1.1 * s, y0 + 0.2 * s, z + cos(a) * 1.1 * s], [x + sin(a) * 1.8 * s, y0 - 0.1, z + cos(a) * 1.8 * s]], [[0.3 * s, 0.24 * s], [0.2 * s, 0.17 * s], [0.06, 0.05]], { ...BK, n: 6, m: 8 }); }
      let N = 6;
      for (let i = 0; i < N; i++) {
        let a = lean + ((i + (R() - 0.5) * 0.5) / N) * TAU,
          l = (3.2 + R() * 1.6) * s,
          up = (1 + R() * 1.5) * s,
          fr = i % 2 ? mid : top,
          P = [fr, [fr[0] + sin(a) * l * 0.45, fr[1] + up * 0.75, fr[2] + cos(a) * l * 0.45], [fr[0] + sin(a + 0.16) * l * 0.8, fr[1] + up, fr[2] + cos(a + 0.16) * l * 0.8], [fr[0] + sin(a + 0.1) * l * 1.1, fr[1] + up * 0.85, fr[2] + cos(a + 0.1) * l * 1.1]];
        b.tube(P, [[0.3 * s, 0.23 * s], [0.18 * s, 0.17 * s], [0.12 * s, 0.11 * s], [0.04, 0.04]], { ...BK, n: 9, m: 8 });
        for (let j = 0; j < 3; j++) {
          let c = P[j + 1];
          cloud(c[0] + (R() - 0.5) * s, c[1] + (0.35 + R() * 0.5) * s, c[2] + (R() - 0.5) * s, (1.25 + R() * 0.55 - (j === 2 ? 0.25 : 0)) * s, (i + j) % 3 === 1 ? 1 : 0, fl);
        }
        // しだれる花の房
        if (fl > 6) for (let j = 0; j < 2; j++) {
          let c = P[2 + j],
            h = (1 + R() * 1.3) * s,
            ex = (R() - 0.5) * 0.8,
            ez = (R() - 0.5) * 0.8;
          f.tube([[c[0], c[1], c[2]], [c[0] + ex, c[1] - h * 0.5, c[2] + ez], [c[0] + ex * 1.2, c[1] - h, c[2] + ez * 1.2]], 0.02, { ...BK, r: tx.hira, n: 6, m: 4, lw: 0, w: (u, v) => v * 0.6 });
          for (let q = 0; q < 11; q++) { let v = 0.25 + (q / 11) * 0.75, an = R() * TAU; hanaDisc(c[0] + ex * v * 1.1 + sin(an) * 0.08, c[1] - h * v, c[2] + ez * v * 1.1 + cos(an) * 0.08, sin(an) * 0.9, 0.3, cos(an) * 0.9, 0.17 + R() * 0.08); }
        }
      }
      cloud(top[0], top[1] + 1.9 * s, top[2], 1.75 * s, 0, fl);
      cloud(top[0] + 0.9 * s, top[1] + 1.1 * s, top[2] - 0.7 * s, 1.4 * s, 1, fl);
    };
  for (let [a, D, s, l] of [[0.62, 21.5, 1.55, 3.4], [-0.86, 22, 1.7, 2.6], [1.3, 21, 1.35, 4.2], [-1.48, 21, 1.4, 1.7], [1.95, 22, 1.5, 5], [-2.1, 21.5, 1.4, 1], [2.72, 22, 1.5, 6], [-2.85, 23, 1.6, 0.3]]) tree(sin(a) * D, cos(a) * D, s, l, qual ? 13 : 7);
  for (let i = 0; i < (qual ? 13 : 8); i++) { let a = 0.42 + (i / 13) * (TAU - 1.2), D = 31 + R() * 8; tree(sin(a) * D, cos(a) * D, 1.5 + R() * 0.5, R() * 6, 3); }

  // ぼんぼり: 庭をかこむ八つのあかり
  for (let { x, y: z } of lamp) {
    let a = atan2(x, z);
    b.at(x, 0, z, 0, a + PI, 0);
    lathe(b, 0, 0, 0, [[0.42, -0.1], [0.42, 0.1], [0.3, 0.18], [0.1, 0.24], [0.075, 0.4], [0.075, 1.7], [0.13, 1.76], [0.3, 1.84]], { ...LQ, m: 14 });
    b.surf(6, 5, (u, v) => { let q = u * TAU, r = 0.3 + 0.17 * v ** 0.8; return [sin(q) * r, 1.84 + v * 0.86, cos(q) * r]; }, { wrap: !0, r: tx.bon, ln: "#6a3014", st: [1, 0.86, 0.72], b: 1.15, uv: (u, v) => [(u * 3) % 1, 1 - v] });
    for (let i = 0; i < 6; i++) { let q = (i / 6) * TAU; b.tube([[sin(q) * 0.3, 1.84, cos(q) * 0.3], [sin(q) * 0.415, 2.27, cos(q) * 0.415], [sin(q) * 0.475, 2.71, cos(q) * 0.475]], 0.025, { ...LQ, n: 4, m: 5, lw: 0.6 }); }
    lathe(b, 0, 2.68, 0, [[0.46, 0], [0.56, 0.0], [0.56, 0.07], [0.3, 0.15], [0.1, 0.2], [0.09, 0.28], [0, 0.34]], { ...RD, m: 6 });
    b.off();
  }
  // 提灯のつらなり: 柱から柱へ
  let NP = 16,
    pole = Array.from({ length: NP }, (_, i) => { let a = 0.4 + (i / (NP - 1)) * (TAU - 0.8), D = SK_R + 3.4; return [sin(a) * D, cos(a) * D, a]; });
  for (let i = 0; i < NP; i++) {
    let [x, z] = pole[i],
      q = pole[(i + 1) % NP];
    b.tube([[x, -0.3, z], [x, 5.3, z]], 0.09, { ...RD, n: 5, m: 9, uv: (u, v) => [0.5, (v * 3) % 1] });
    b.ball(x, 5.4, z, 0.16, 0.18, 0.16, { ...GD, n: 7, m: 10 });
    if (i === NP - 1) continue;
    let L = sag([x, 5.1, z], [q[0], 5.1, q[1]], 0.75, 12);
    f.tube(L, 0.028, { r: tx.rope, ln: "#2c1420", st: [0.6, 0.45, 0.6], n: 12, m: 5, lw: 0.6, w: (u, v) => 0.1 * sin(v * PI) });
    for (let j of [2, 5, 7, 10]) {
      let p = L[j],
        a = atan2(p[0], p[2]) + PI;
      f.at(p[0], p[1] - 0.52, p[2], 0, a, 0);
      f.surf(16, 9, (u, v) => { let e = u * TAU, r = 0.3 * (0.66 + 0.34 * sin(PI * v) ** 0.6) * (1 + 0.03 * cos(v * 9 * TAU)); return [sin(e) * r, (v - 0.5) * 0.74, cos(e) * r]; }, { wrap: !0, r: tx.cho, ln: "#5a1018", st: [1, 0.78, 0.72], b: 1.0, uv: (u, v) => [(u * 2 + 0.5) % 1, 1 - v], w: 0.12 });
      for (let s of [-1, 1]) f.ball(0, s * 0.39, 0, 0.21, 0.05, 0.21, { ...LQ, n: 4, m: 10, w: 0.12 });
      f.off();
    }
  }
  // 金屏風と、王の席
  let SZ = SK_R + 4.4;
  b.at(0, 0, SZ, 0, PI, 0);
  let FD = 6,
    fw = 1.75;
  for (let i = 0; i < FD; i++) {
    let x0 = (i - FD / 2) * fw * 0.94,
      z0 = i % 2 ? 0.55 : 0,
      z1 = i % 2 ? 0 : 0.55,
      P = (u, v, d) => [x0 + u * fw * 0.94, 0.5 + v * 3.3, -0.2 - lerp(z0, z1, u) + d];
    b.surf(1, 1, (u, v) => P(u, v, 0), { r: tx.byo, ln: "#5a3010", st: [0.78, 0.6, 0.62], b: 0.12, uv: (u, v) => [(i + u) / FD, 1 - v] });
    b.surf(1, 1, (u, v) => P(u, v, -0.05), { ...LQ, flip: !0 });
    for (let [p, q] of [[P(0, 0, 0), P(0, 1, 0)], [P(1, 0, 0), P(1, 1, 0)], [P(0, 0, 0), P(1, 0, 0)], [P(0, 1, 0), P(1, 1, 0)]]) beam(b, [p, q], 0.06, 0.06, { ...LQ, up: abs(p[1] - q[1]) > 1 ? [0, 0, 1] : [0, 1, 0], m: 8 });
  }
  beam(b, [[-5.4, 0.2, 1.1], [5.4, 0.2, 1.1]], 1.7, 0.3, { ...WD, up: [0, 1, 0] });
  b.surf(14, 6, (u, v) => { let x = (u - 0.5) * 8.4, q = (v - 0.5) * 2; return [x, 0.53 - max(0, abs(q) - 0.86) * 1.2, 1.1 + clamp(q * 1.16, -1, 1) * 1.72]; }, { ...RD, r: tx.felt, flip: !0, uv: (u, v) => [v, u] });
  // 大きな盃と、王の座ぶとん
  b.ball(0, 0.72, 0.7, 1.05, 0.2, 0.85, { r: tx.lac, ln: "#120818", st: [0.6, 0.5, 0.76], n: 8, m: 20, uv: (u, v) => [0.5, v] });
  for (let s of [-1, 1]) for (let e of [-1, 1]) tassel(b, s * 1.02, 0.7, 0.7 + e * 0.6, 0.6, { ...GD });
  b.off();
  // 酒だるの山
  let taru = (x, y, z, a, s, k, lie) => {
      b.at(x, y, z, lie ? PI / 2 : 0, a, 0, s);
      lathe(b, 0, 0, 0, [[0.0, 0.0], [0.62, 0.0], [0.72, 0.2], [0.75, 0.6], [0.72, 1.0], [0.63, 1.2], [0.56, 1.21], [0.54, 1.14], [0, 1.14]], { r: tx.taru[k], ln: "#4a2c20", st: [0.68, 0.56, 0.72], m: 20, uv: (u, v) => [(u * 2 + 0.5) % 1, 1 - clamp((v - 0.12) / 0.6, 0.01, 0.99)] });
      b.off();
    },
    stack = (a, D, r) => {
      let cx = sin(a) * D,
        cz = cos(a) * D,
        ux = cos(a),
        uz = -sin(a);
      for (let row = 0; row < 3; row++) for (let i = 0; i < 3 - row; i++) { let o = (i - (2 - row) / 2) * 1.56; taru(cx + ux * o, 0.02 + row * 1.2, cz + uz * o, a + PI + (R() - 0.5) * 0.2, 1, (i + row + r) % 3); }
    };
  stack(0.46, SK_R + 2.4, 0);
  stack(-0.46, SK_R + 2.4, 1);
  stack(2.0, SK_R + 2.3, 2);
  taru(sin(-1.95) * (SK_R + 2), 0.72, cos(-1.95) * (SK_R + 2), 0.6, 1, 1, 1);
  taru(sin(-2.07) * (SK_R + 2.4), 0, cos(-2.07) * (SK_R + 2.4), 1, 1, 0);
  // 宴の席: 毛氈の上に、徳利と盃、だんご
  let seat = (a, D) => {
    b.at(sin(a) * D, 0, cos(a) * D, 0, a + PI, 0);
    b.surf(10, 5, (u, v) => { let q = abs(v * 2 - 1); return [(u - 0.5) * 3.8, 0.09 - q ** 8 * 0.08 + 0.012 * sin(u * 31), (v - 0.5) * 2]; }, { ...RD, r: tx.felt, flip: !0, uv: (u, v) => [v, u] });
    beam(b, [[-0.75, 0.3, 0], [0.75, 0.3, 0]], 0.34, 0.05, { ...LQ, up: [0, 1, 0] });
    for (let x of [-0.6, 0.6]) beam(b, [[x, 0.05, 0], [x, 0.3, 0]], 0.05, 0.3, { ...LQ, up: [0, 0, 1], m: 8 });
    for (let [x, z, s] of [[-0.42, -0.06, 1], [-0.16, 0.1, 0.9], [-1.3, 0.3, 1.5]]) lathe(b, x, s > 1.2 ? 0.08 : 0.35, z, [[0, 0], [0.13 * s, 0], [0.17 * s, 0.12 * s], [0.13 * s, 0.26 * s], [0.055 * s, 0.36 * s], [0.055 * s, 0.42 * s], [0.085 * s, 0.47 * s], [0, 0.45 * s]], { r: tx.cupi, ln: "#5c4468", st: [0.68, 0.6, 0.84], m: 12, lw: 0.8 });
    for (let [x, z] of [[0.16, -0.12], [0.3, 0.14]]) lathe(b, x, 0.35, z, [[0.05, 0], [0.05, 0.03], [0.14, 0.09], [0.12, 0.09], [0, 0.05]], { ...RD, m: 12, lw: 0.7 });
    for (let k = 0; k < 6; k++) { let y = k < 3 ? 0.42 : k < 5 ? 0.54 : 0.66, n = k < 3 ? k : k < 5 ? k - 3 : 0, m = k < 3 ? 3 : k < 5 ? 2 : 1; b.ball(0.56 + (n - (m - 1) / 2) * 0.13, y, 0, 0.075, 0.07, 0.075, { r: k % 3 ? tx.cupi : tx.hira, ln: "#8c5470", st: [0.8, 0.68, 0.86], n: 6, m: 9, lw: 0.7 }); }
    for (let x of [-1.35, 1.35]) b.ball(x, 0.17, -0.5, 0.42, 0.1, 0.42, { r: tx.lac, ln: "#120818", st: [0.6, 0.5, 0.76], n: 6, m: 14 });
    b.off();
  };
  for (let a of [0.86, -0.86, 1.52, -1.5, 2.5, -2.45, PI + 0.02]) seat(a, SK_R + 2.0);
  for (let i = 0; i < 16; i++) {
    let a = R() * TAU,
      D = SK_R + 4.6 + R() * 4;
    abs(wrapAng(a)) < 0.36 || rock(b, R, sin(a) * D, 0.1, cos(a) * D, 0.4 + R() * 0.7, 0.7 + R() * 0.3, tx.rock, { f: { ln: "#28244a", st: [0.6, 0.54, 0.8] }, n: 9, m: 14 });
  }
  // 庭のふち石
  for (let i = 0; i < 44; i++) { let a = ((i + 0.5) / 44) * TAU, D = SK_R + 0.02; (b.at(sin(a) * D, 0, cos(a) * D, 0, a, 0), b.ball(0, 0.02, 0, 0.8 + R() * 0.2, 0.14 + R() * 0.07, 0.26 + R() * 0.07, { ...ST, n: 6, m: 12, f: (e, c) => 1 + 0.08 * sin(e * 3 + i * 4) }), b.off()); }
  let map = at.texture();
  mat.t.map = cloth.t.map = map;
  addMesh(b, mat, root);
  addMesh(f, cloth, root, { line: !1 });
  cloth.gu.uWv.value.set(0.16, 0.24);
  // あかりのにじみ
  let halo = shaderMat(
    "varying vec2 v; varying float k; void main(){ v = position.xy; vec4 c = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0); k = smoothstep(4.0, 10.0, -c.z); c.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * c; }",
    "uniform float uT; varying vec2 v; varying float k; void main(){ float r = length(v), a = pow(max(0.0, 1.0 - r), 2.2) * 0.42 * k; gl_FragColor = vec4(vec3(1.0, 0.62, 0.34) * a, 0.0); ",
    { uT },
    { transparent: !0, depthWrite: !1, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlpha },
  );
  for (let { x, y: z } of lamp) {
    let m = new Mesh(new CircleGeometry(1, 20), halo);
    m.position.set(x, 2.3, z);
    m.scale.setScalar(2.3);
    m.renderOrder = 4;
    m.frustumCulled = !1;
    root.add(m);
  }
  // 足もとを流れる花がすみ
  let mist = new Mesh(
    new RingGeometry(14.5, 60, 64, 6),
    shaderMat(
      "varying vec3 vP; void main(){ vP = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }",
      `uniform float uT; varying vec3 vP; ${GLSL_NOISE} void main(){ vec2 p = vP.xz; float d = length(p), n = fbm(p * 0.13 + vec2(uT * 0.03, 0.0) + fbm(p * 0.26) * 0.8); float a = smoothstep(0.42, 0.62, n) * smoothstep(17.5, 25.0, d) * 0.5 * smoothstep(5.0, 13.0, distance(cameraPosition, vP)); gl_FragColor = vec4(vec3(0.52, 0.34, 0.7) * a, a); `,
      { uT },
      { transparent: !0, depthWrite: !1, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlpha },
    ),
  );
  mist.rotation.x = -PI / 2;
  mist.position.y = 1.7;
  mist.renderOrder = 2;
  root.add(mist);
  return {
    sky,
    ...lights,
    fog: ["#6a4ca0", 34, 190],
    S: ink,
    dust: "#c8b0d0",
    ember: "#ffc0d8",
    kick() {},
    update(dt, t) {
      uT.value = t;
      ink.uTm.value = t;
    },
  };
}
