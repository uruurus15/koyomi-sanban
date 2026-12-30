/* からくり姫の舞台「まよなかの芝居小屋」: 廻り舞台、松羽目、定式幕、桟敷の提灯、こけしとだるまの客 */
var SB_R = ARENA_R + 1.4,
  /** 廻り舞台のへり */
  SB_M = 10.2;
/** 檜の板。まん中は廻り舞台で、板の向きがかわる。金と墨で、歯車の紋 */
function shibaiMap(S, R) {
  let [c, g] = canvas2(S),
    k = S / (SB_R * 2),
    X = (v) => (v + SB_R) * k,
    o = k / 135,
    plank = (w, l, cols) => {
      // 0 を中心に、x 方向へながい板をならべる
      for (let y = -SB_R; y < SB_R; y += w) {
        let x = -SB_R - R() * l;
        while (x < SB_R) {
          let L = l * (0.7 + R() * 0.6),
            x0 = X(x),
            y0 = X(y),
            W = L * k,
            H = w * k,
            C = cols[(R() * cols.length) | 0];
          g.fillStyle = lgrad(g, 0, y0, 0, y0 + H, 0, mixHex(C, "#ffe4b8", 0.16), 0.2, C, 0.85, C, 1, mixHex(C, "#3c1824", 0.35));
          g.fillRect(x0, y0, W, H);
          g.save();
          g.beginPath();
          g.rect(x0, y0, W, H);
          g.clip();
          for (let q = 0; q < 9; q++) {
            let yy = y0 + R() * H,
              am = (R() - 0.5) * H * 0.4;
            g.beginPath();
            g.moveTo(x0, yy);
            g.bezierCurveTo(x0 + W * 0.3, yy + am, x0 + W * 0.6, yy - am, x0 + W, yy + am * 0.4);
            line(g, q % 3 ? mixHex(C, "#4c2020", 0.5) + "70" : "#ffe8c050", (1.5 + R() * 3) * o);
          }
          if (R() < 0.3) { let kx = x0 + W * (0.15 + R() * 0.7), ky = y0 + H * (0.3 + R() * 0.4); for (let r of [15, 9, 4]) (g.beginPath(), g.ellipse(kx, ky, r * 1.8 * o, r * o, 0, 0, 7), line(g, mixHex(C, "#4c2020", 0.6) + "a0", 2.5 * o)); }
          g.restore();
          g.fillStyle = "#2c1220";
          g.fillRect(x0, y0 - 2 * o, W, 5 * o);
          g.fillRect(x0 - 2 * o, y0, 5 * o, H);
          for (let [a, b] of [[14, 0.25], [14, 0.75]]) (g.beginPath(), g.arc(x0 + a * o, y0 + H * b, 3.4 * o, 0, 7), (g.fillStyle = "#3c1c24"), g.fill());
          x += L;
        }
      }
    },
    disc = (r) => (g.beginPath(), g.arc(S / 2, S / 2, r * k, 0, TAU)),
    ringL = (r, w, col) => (disc(r), line(g, col, w * k));
  plank(0.82, 6, ["#9c5c40", "#94563c", "#a46448", "#8c5038"]);
  g.save();
  disc(SB_M);
  g.clip();
  g.translate(S / 2, S / 2);
  g.rotate(PI / 2);
  g.translate(-S / 2, -S / 2);
  plank(0.7, 5, ["#c08458", "#b87c52", "#c88e62", "#b0744c"]);
  g.restore();
  // 廻り舞台の継ぎ目: 墨の溝、真鍮の輪
  ringL(SB_M, 0.34, "#2c1220");
  ringL(SB_M, 0.17, "#d8a048");
  ringL(SB_M + 0.05, 0.03, "#fff0b0");
  for (let i = 0; i < 72; i++) { let a = (i / 72) * TAU; g.beginPath(); g.arc(X(sin(a) * SB_M), X(cos(a) * SB_M), 0.045 * k, 0, 7); g.fillStyle = "#5c3410"; g.fill(); }
  // 紋: 大きな歯車のなかに、折り鶴
  let G = (r, n, w, col) => {
    g.beginPath();
    for (let i = 0; i <= n * 4; i++) { let a = ((i + 0.5) / (n * 4)) * TAU, q = (i % 4 < 2 ? r : r * 0.9) * k; g[i ? "lineTo" : "moveTo"](S / 2 + sin(a) * q, S / 2 + cos(a) * q); }
    g.closePath();
    line(g, col, w * k);
  };
  G(6.6, 24, 0.26, "#7c2838c0");
  ringL(5.2, 0.12, "#7c2838c0");
  ringL(4.95, 0.05, "#e0b060b0");
  for (let i = 0; i < 12; i++) { let a = (i / 12) * TAU; sakuraHana(g, X(sin(a) * 5.55), X(cos(a) * 5.55), 0.2 * k, a, "#e0b060c0", "#7c2838"); }
  oriduru(g, S / 2, S / 2 - 0.1 * k, 3.5 * k, PI, "#7c2838b8", "#5c1c34b8");
  // 奈落へのせり穴の、四角い切り目
  for (let i = 0; i < 6; i++) {
    let a = (i / 6) * TAU + 0.52,
      x = X(sin(a) * 8),
      y = X(cos(a) * 8),
      q = 1.05 * k;
    g.save();
    g.translate(x, y);
    g.rotate(-a);
    g.strokeStyle = "#2c1220";
    g.lineWidth = 0.09 * k;
    g.strokeRect(-q, -q, q * 2, q * 2);
    g.strokeStyle = "#d8a048b0";
    g.lineWidth = 0.03 * k;
    g.strokeRect(-q * 0.93, -q * 0.93, q * 1.86, q * 1.86);
    g.beginPath();
    g.moveTo(0, -q);
    g.lineTo(0, q);
    line(g, "#2c1220", 0.05 * k);
    for (let [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) ((g.fillStyle = "#d8a048"), g.fillRect(u * q * 0.9 - 0.12 * k, v * q * 0.9 - 0.12 * k, 0.24 * k, 0.24 * k));
    g.restore();
  }
  // すりきれと、すり傷
  for (let i = 0; i < 170; i++) { let a = R() * TAU, r = sqrt(R()) * SB_R, x = X(cos(a) * r), y = X(sin(a) * r), b = R() * 6, l = (30 + R() * 120) * o; taper(g, [[x, y], [x + cos(b) * l * 0.5, y + sin(b) * l * 0.5], [x + cos(b + 0.3) * l, y + sin(b + 0.3) * l]], (2 + R() * 5) * o, i % 3 ? "#ffe8c838" : "#3c182440"); }
  // 紙ふぶきの、のこり
  for (let i = 0; i < 520; i++) { let a = R() * TAU, r = R() ** 0.32 * SB_R, q = (6 + R() * 6) * o; g.save(); g.translate(X(cos(a) * r), X(sin(a) * r)); g.rotate(R() * 6); g.fillStyle = "#2c122050"; g.fillRect(-q + 3 * o, -q * 0.6 + 4 * o, q * 2, q * 1.2); g.fillStyle = ["#ff8a9c", "#fff4e4", "#ffd878", "#9cd4f0"][(R() * 4) | 0]; g.fillRect(-q, -q * 0.6, q * 2, q * 1.2); g.restore(); }
  let v = g.createRadialGradient(S / 2, S / 2, S * 0.3, S / 2, S / 2, S * 0.5);
  v.addColorStop(0, "#1c082800");
  v.addColorStop(1, "#1c08286c");
  g.fillStyle = v;
  g.fillRect(0, 0, S, S);
  return canvasTex(c, { an: 16 });
}
/** 松羽目: 金の地に、大きな老い松 */
function matsuhame(g, w, h, R) {
  fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#e8b45c", 0.45, "#f8dc98", 0.8, "#f0c470", 1, "#a87840"));
  for (let i = 0; i < 26; i++) for (let j = 0; j < 8; j++) { g.fillStyle = (i + j) % 2 ? "#fff0b828" : "#a8682424"; g.fillRect((i / 26) * w, (j / 8) * h, w / 26, h / 8); }
  // 金の雲
  let kumo = (x, y, s, c, e) => { g.fillStyle = c; for (let q = 0; q < 5; q++) { let W = s * (2.4 - abs(q - 2) * 0.5), yy = y + (q - 2) * s * 0.2; g.beginPath(); g.roundRect(x - W + (q % 2) * s * 0.5, yy, W * 2, s * 0.26, s * 0.13); g.fill(); } e && ((g.strokeStyle = e), 0); };
  for (let [x, y, s] of [[0.12, 0.2, 70], [0.86, 0.16, 80], [0.3, 0.08, 56], [0.68, 0.1, 50], [0.05, 0.5, 60], [0.95, 0.46, 60]]) kumo(w * x, h * y, s, "#fff4c8b0");
  g.fillStyle = lgrad(g, 0, h * 0.86, 0, h, 0, "#4c7c5c", 1, "#2c4c48");
  g.beginPath();
  g.moveTo(-6, h);
  for (let q = 0; q <= 40; q++) g.lineTo((q / 40) * w, h * (0.9 + 0.025 * sin(q * 0.7)));
  g.lineTo(w + 6, h);
  g.fill();
  let br = (Q, W) => { let P = spline(Q.map(([x, y]) => [x, y, 0]), 22); taper(g, P, (v) => W * (1.05 - 0.75 * v) + 9, "#3c1c24"); taper(g, P, (v) => W * (1.05 - 0.75 * v), "#8c5440"); taper(g, P.map(([x, y]) => [x - W * 0.14, y - W * 0.05]), (v) => W * 0.34 * (1 - 0.7 * v), "#c08058"); };
  br([[w * 0.5, h * 0.96], [w * 0.485, h * 0.8], [w * 0.52, h * 0.64], [w * 0.47, h * 0.48], [w * 0.5, h * 0.3], [w * 0.47, h * 0.16]], 74);
  br([[w * 0.515, h * 0.66], [w * 0.6, h * 0.58], [w * 0.68, h * 0.62], [w * 0.78, h * 0.55]], 40);
  br([[w * 0.475, h * 0.5], [w * 0.38, h * 0.46], [w * 0.31, h * 0.52], [w * 0.2, h * 0.47]], 42);
  br([[w * 0.49, h * 0.34], [w * 0.57, h * 0.26], [w * 0.64, h * 0.28]], 26);
  br([[w * 0.48, h * 0.28], [w * 0.4, h * 0.22], [w * 0.34, h * 0.26]], 24);
  let ha = (x, y, s) => {
    for (let [d, c] of [[8, "#1c3440"], [0, "#2c6c58"], [-9, "#4c9c6c"], [-19, "#94cc84"]]) {
      g.fillStyle = c;
      g.beginPath();
      for (let j = 0; j < 7; j++) { let u = (j - 3) / 3, r = s * 0.42 * (1 - u * u * 0.42) * (d < -8 ? 0.64 : d < 0 ? 0.86 : 1); g.moveTo(x + u * s * 0.95 + r, y + d * s * 0.011); g.ellipse(x + u * s * 0.95, y + d * s * 0.011, r, r * 0.95, 0, PI, TAU); g.ellipse(x + u * s * 0.95, y + d * s * 0.011, r, r * 0.34, 0, 0, PI); }
      g.fill();
    }
    for (let j = 0; j < 26; j++) { let u = R() * 2 - 1, px = x + u * s * 1.1, py = y - R() * s * 0.34; g.beginPath(); for (let q = -2; q <= 2; q++) (g.moveTo(px, py), g.lineTo(px + sin(q * 0.42) * s * 0.17, py - cos(q * 0.42) * s * 0.17)); line(g, j % 2 ? "#d0f0a8a0" : "#1c4c48a0", 2.4); }
  };
  for (let [x, y, s] of [[0.47, 0.17, 92], [0.36, 0.25, 70], [0.63, 0.27, 74], [0.2, 0.47, 92], [0.31, 0.5, 70], [0.41, 0.44, 56], [0.78, 0.55, 96], [0.67, 0.6, 66], [0.58, 0.55, 54], [0.54, 0.36, 46], [0.12, 0.54, 50], [0.87, 0.62, 50]]) ha(w * x, h * y, s * (w / 1500));
}
function stageShibai(root, qual) {
  let R = rng(59),
    ink = inkUniforms({ sun: 1, rim: "#ffd098", rimK: 0.62, line: 0.018 }),
    uT = uni(0),
    sky = makeSky(root, { top: "#0c0618", mid: "#241030", low: "#54203c", sun: [-0.2, 0.9, 0.4], sunC: "#241030", sunR: 0.001, glow: "#7c3c30", gk: 0.35, cloud: "#38183c", cloud2: "#1c0c28", ck: 0.4, speed: 0.01 }),
    lights = makeLights(root, { sunC: "#ffe8c4", sunI: 2.7, pos: [-7, 17, -9], hs: "#c89ce0", hg: "#8c4c3c", hi: 1.55 }, qual),
    lamp = [];
  for (let i = 0; i < 8; i++) { let a = ((i + 0.5) / 8) * TAU; lamp.push({ x: sin(a) * (SB_R + 0.5), z: cos(a) * (SB_R + 0.5), a }); }
  makeGround(root, {
    r: SB_R,
    map: shibaiMap(qual > 1 ? 4096 : 2048, R),
    tile: yamaTile(R),
    ts: 3.4,
    tk: 0.14,
    uni: { uT, uL: uni(lamp.map((q) => vec(q.x, 0, q.z))) },
    pars: "uniform float uT; uniform vec3 uL[8]; vec3 bon(vec2 p){ float s = 0.0; for (int i = 0; i < 8; i++) { float d = length(p - uL[i].xz); s += 1.0 / (1.0 + d * d * 0.3) * (0.92 + 0.08 * sin(uT * 7.0 + float(i) * 2.1)); } return vec3(1.0, 0.62, 0.3) * s; }",
    base: "",
    post: "gl_FragColor.rgb += diffuseColor.rgb * bon(vWp.xz) * 0.9; { float q = smoothstep(9.0, 2.0, length(vWp.xz)); gl_FragColor.rgb += diffuseColor.rgb * vec3(0.5, 0.42, 0.32) * q * 0.45; }",
  });
  let at = new Atlas(2048),
    tx = {
      matsu: at.add(1500, 520, (g, w, h) => matsuhame(g, w, h, R)),
      // 定式幕: 黒、柿、萌黄
      maku: at.add(360, 300, (g, w, h) => {
        ["#241c30", "#d8602c", "#2c7c54"].forEach((c, i) => {
          g.fillStyle = lgrad(g, 0, 0, 0, h, 0, mixHex(c, "#100818", 0.45), 0.3, c, 1, c);
          g.fillRect((i / 3) * w - (i ? 0 : 6), -6, w / 3 + 8, h + 12);
        });
        streaksV(g, R, w, h, 60, "#00000030", 200, 4);
        streaksV(g, R, w, h, 40, "#ffffff18", 200, 3);
      }),
      // 水引幕: 緋に、歯車と鶴の紋
      hiki: at.add(400, 160, (g, w, h) => {
        fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#6c0c28", 0.5, "#c01c38", 1, "#d8304c"));
        hagurumaP(g, w * 0.25, h * 0.52, 46, 12, "#f4c04c", "#7c3c10", 0.2, 0.7);
        oriduru(g, w * 0.25, h * 0.52, 26, 0, "#f4c04c", "#d8963a");
        for (let k = 0; k < 5; k++) hanabira(g, w * (0.5 + k * 0.1), h * (0.3 + (k % 2) * 0.3), 9, k, "#ff8a9c80");
        oriduru(g, w * 0.75, h * 0.5, 44, 0, "#fff4e0", "#f0c8b0");
        g.fillStyle = "#f4c04c";
        g.fillRect(-6, h - 16, w + 12, 24);
      }),
      wood: woodTex(at, R, "#8c5040", { hi: "#c88c60", dk: "#341420" }),
      dk: woodTex(at, R, "#5c3038", { hi: "#8c5448", dk: "#200c1c" }),
      floor: at.add(400, 200, (g, w, h) => {
        for (let k = 0; k < 6; k++) { let C = ["#94563c", "#a46448", "#8c5038"][k % 3]; g.fillStyle = C; g.fillRect(-6, (k / 6) * h - 1, w + 12, h / 6 + 8); for (let q = 0; q < 8; q++) { let y = ((k + R()) / 6) * h; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(w * 0.3, y + 8, w * 0.6, y - 8, w, y); line(g, q % 3 ? "#5c2c2c70" : "#ffe0b050", 2); } g.fillStyle = "#2c1220"; g.fillRect(-6, (k / 6) * h - 2, w + 12, 4); }
      }),
      tatami: at.add(200, 200, (g, w, h) => { fillAll(g, w, h, "#5c5444"); streaksV(g, R, w, h, 90, "#847850", 120, 2); g.fillStyle = "#2c1830"; g.fillRect(0, 0, w, 14); g.fillRect(0, h - 14, w, 14); }),
      shoji: at.add(260, 260, (g, w, h) => {
        fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#f0a050", 0.55, "#ffd890", 1, "#f8b868"));
        for (let k = 0; k <= 4; k++) ((g.fillStyle = "#40182c"), g.fillRect((k / 4) * w - 4, 0, 8, h), g.fillRect(0, (k / 4) * h - 4, w, 8));
      }),
      red: at.ramp(0, "#7c1030", 0.5, "#d42c48", 1, "#ff7480"),
      felt: at.add(120, 120, (g, w, h) => { fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#e8404c", 1, "#a81c3c")); specks(g, R, w, h, 300, "#ff8a8450", 1, 3); g.fillStyle = "#ffd070"; g.fillRect(0, h * 0.86, w, 7); }),
      lac: at.ramp(0, "#1c1028", 0.6, "#3c2444", 1, "#7c5c88"),
      gold: goldTex(at),
      brass: at.ramp(0, "#5c3010", 0.3, "#b8742c", 0.55, "#f0c060", 0.7, "#c88434", 1, "#5c3010"),
      rope: ropeTex(at, R),
      cho: ["芝", "居", "絡", "繰"].map((ch, i) =>
        at.add(230, 180, (g, w, h) => {
          fillAll(g, w, h, i % 2 ? lgrad(g, 0, 0, 0, h, 0, "#ff5a3c", 0.5, "#ff8450", 1, "#e83c34") : lgrad(g, 0, 0, 0, h, 0, "#ffd890", 0.5, "#fff2d0", 1, "#ffb868"));
          for (let q = 0; q < 9; q++) { g.fillStyle = i % 2 ? "#b8203480" : "#c0803c70"; g.fillRect(0, (q / 9) * h, w, 3); }
          g.fillStyle = "#2c1020";
          g.font = "800 96px 'KB Mincho', serif";
          g.textAlign = "center";
          g.textBaseline = "middle";
          g.fillText(ch, w / 2, h / 2 + 3);
        }),
      ),
      fire: at.ramp(0, "#ffd890", 0.55, "#fff6d8", 1, "#ffb868"),
      moon: at.add(300, 300, (g, w, h) => {
        fillAll(g, w, h, "#fff0b8");
        for (let k = 0; k < 90; k++) { g.fillStyle = k % 2 ? "#ffd87850" : "#ffffff60"; g.beginPath(); g.ellipse(R() * w, R() * h, 14 + R() * 36, 8 + R() * 18, R() * 3, 0, 7); g.fill(); }
        // 兎の影
        g.fillStyle = "#f0c068";
        for (let [x, y, a, b, r] of [[0.52, 0.6, 46, 34, 0], [0.4, 0.44, 24, 22, 0], [0.36, 0.28, 9, 30, -0.2], [0.44, 0.27, 9, 30, 0.2], [0.68, 0.7, 14, 12, 0]]) (g.beginPath(), g.ellipse(w * x, h * y, a, b, r, 0, 7), g.fill());
      }),
      nami: at.add(300, 200, (g, w, h) => {
        fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#f4f8ff", 0.16, "#8cc4f0", 0.4, "#3c74c8", 1, "#1c2c74"));
        for (let k = 0; k < 9; k++) { g.beginPath(); for (let q = 0; q <= 12; q++) g[q ? "lineTo" : "moveTo"]((q / 12) * w, h * (0.26 + k * 0.085) + 9 * sin(q * 1.1 + k)); line(g, k % 2 ? "#cce8ffb0" : "#1c388c90", 5); }
      }),
      kumo: at.ramp(0, "#f0a8c0", 0.4, "#fff0f0", 1, "#ffffff"),
      dark: at.ramp(0, "#0c0614", 1, "#241028"),
      face: at.add(200, 120, (g, w, h) => {
        fillAll(g, w, h, "#ffecd4");
        for (let s of [-1, 1]) { g.beginPath(); g.arc(w / 2 + s * 22, h * 0.5, 9, PI * 1.1, PI * 1.9); line(g, "#2c1020", 4.5); g.beginPath(); g.arc(w / 2 + s * 24, h * 0.35, 11, PI * 1.2, PI * 1.8); line(g, "#2c1020", 3); g.fillStyle = "#ff9a9470"; g.beginPath(); g.ellipse(w / 2 + s * 34, h * 0.66, 10, 7, 0, 0, 7); g.fill(); }
        g.fillStyle = "#e02c44";
        g.beginPath();
        g.ellipse(w / 2, h * 0.74, 6, 4.5, 0, 0, 7);
        g.fill();
        g.fillStyle = "#201028";
        g.fillRect(-6, -6, w + 12, h * 0.24);
        g.fillRect(-6, 0, w * 0.22, h + 6);
        g.fillRect(w * 0.78, 0, w * 0.3, h + 6);
        g.beginPath();
        g.ellipse(w / 2, h * 0.2, 26, 15, 0, 0, 7);
        g.fill();
      }),
      body: [["#d42c48", "#ffd070"], ["#2c5ca4", "#fff0e0"], ["#2c8c64", "#ffd070"], ["#8c4ca4", "#ffd4e4"]].map(([a, c], i) =>
        at.add(120, 130, (g, w, h) => {
          fillAll(g, w, h, "#ffe4c0");
          g.fillStyle = a;
          g.fillRect(-6, h * 0.12, w + 12, h * 0.12);
          g.fillRect(-6, h * 0.8, w + 12, h * 0.26);
          for (let q = 0; q < 3; q++) sakuraHana(g, w * (0.2 + q * 0.3), h * (0.42 + (q % 2) * 0.2), 17, q, a, c);
        }),
      ),
    },
    mat = inkMat(ink, null),
    cloth = inkMat(ink, null, { side: DoubleSide }),
    b = new Builder(),
    f = new Builder(),
    st = (k) => ({ st: k || [0.6, 0.46, 0.66] }),
    WD = { r: tx.wood, ln: "#1c0818", ...st([0.62, 0.46, 0.62]) },
    DK = { r: tx.dk, ln: "#140614", ...st([0.6, 0.46, 0.66]) },
    LQ = { r: tx.lac, ln: "#0c0414", ...st([0.55, 0.45, 0.7]) },
    GD = { r: tx.gold, g: 0.8, ln: "#5a3010", ...st([0.72, 0.5, 0.5]) },
    RD = { r: tx.red, ln: "#40081c", ...st([0.66, 0.46, 0.62]) },
    BR = { r: tx.brass, g: -1, ln: "#3c1c08", ...st([0.7, 0.46, 0.46]) },
    P = (a, D, y) => [sin(a) * D, y, cos(a) * D],
    H = 11.5,
    AW = 1.36; // 舞台がわと客席がわの境
  // 舞台の奥の床
  b.surf(40, 4, (u, v) => P(lerp(-AW, AW, u), lerp(SB_R - 0.1, SB_R + 9, v), -0.03), { r: tx.floor, ln: "#1c0818", st: [0.62, 0.46, 0.62], lw: 0, flip: !0, uv: (u, v) => [(u * 9) % 1, (v * 3.99) % 1] });
  // 松羽目
  b.surf(40, 6, (u, v) => P(lerp(-0.86, 0.86, u), SB_R + 7.4, v * 10.4), { r: tx.matsu, ln: "#5a3010", st: [0.72, 0.52, 0.62], lw: 0, flip: !0, uv: (u, v) => [1 - u, 1 - v] });
  for (let i = 0; i <= 8; i++) { let a = lerp(-0.86, 0.86, i / 8); beam(b, [P(a, SB_R + 7.3, -0.1), P(a, SB_R + 7.3, H)], 0.16, 0.2, { ...LQ, up: P(a, 1, 0), m: 8 }); }
  // うしろの闇をふさぐ壁
  b.surf(60, 2, (u, v) => P(u * TAU, SB_R + 17, -2 + v * 24), { r: tx.dark, ln: "#0c0614", st: [0.8, 0.8, 0.9], lw: 0, wrap: !0, flip: !0, uv: (u, v) => [0.5, 0.1 + 0.5 * (1 - v)] });
  // 定式幕: 左右にひらいて、たばねてある
  for (let s of [-1, 1]) {
    f.surf(90, 14, (u, v) => {
      let y = v * (H - 0.5),
        tie = Math.exp(-(((y - 3.4) / 3) ** 2)) * 0.8,
        a = s * lerp(lerp(0.66, 0.98, tie), 1.34, u),
        D = SB_R + 4.6 + 0.24 * sin(u * 62) * (1 - tie * 0.6) + 0.06 * sin(u * 23 + v * 3);
      return P(a, D, y + 0.05);
    }, { r: tx.maku, ln: "#100818", st: [0.62, 0.5, 0.72], lw: 0.8, flip: s > 0, uv: (u, v) => [clamp(((u * 3) % 1), 0.01, 0.99), 1 - v], w: (u, v) => (1 - v) * 0.5 });
    let k = s * 1.12;
    f.tube([P(s * 0.99, SB_R + 4.0, 3.5), P(s * 1.15, SB_R + 3.9, 3.15), P(s * 1.34, SB_R + 4.2, 3.6)], 0.11, { r: tx.rope, ln: "#4a2010", st: [0.72, 0.5, 0.6], n: 12, m: 8 });
    tassel(b, ...P(s * 1.02, SB_R + 3.9, 3.4), 0.9, { ...GD });
  }
  // 額縁の柱と、上の梁
  for (let s of [-1, 1]) {
    let [x, , z] = P(s * AW, SB_R + 4.4, 0);
    b.tube([[x, -1.3, z], [x, H + 1, z]], 0.5, { ...LQ, n: 8, m: 18, uv: (u, v) => [0.5, 0.4 + 0.5 * abs(sin(u * PI))] });
    for (let y of [0.2, 3.2, 8.2, 10.8]) b.tube([[x, y - 0.17, z], [x, y + 0.17, z]], 0.57, { ...GD, n: 3, m: 18 });
  }
  // 水引幕
  f.surf(120, 7, (u, v) => {
    let a = lerp(-AW, AW, u),
      sc = abs(sin(u * PI * 9)) ** 0.7;
    return P(a, SB_R + 4.1 + 0.16 * sin(u * 110) * v, H - 0.1 - v * (1.7 + 0.75 * sc));
  }, { r: tx.hiki, ln: "#30081c", st: [0.62, 0.42, 0.62], lw: 0.9, flip: !0, uv: (u, v) => [(u * 9) % 1, v], w: (u, v) => v * 0.3 });
  for (let i = 0; i <= 9; i++) { let a = lerp(-AW, AW, i / 9); tassel(b, ...P(a, SB_R + 3.95, H - 1.7), 1, { ...GD }); }
  beam(b, Array.from({ length: 25 }, (_, i) => P(lerp(-AW, AW, i / 24), SB_R + 4.3, H + 0.2)), 0.7, 0.8, { ...LQ });
  beam(b, Array.from({ length: 25 }, (_, i) => P(lerp(-AW, AW, i / 24), SB_R + 3.95, H + 0.55)), 0.12, 0.14, { ...GD });
  // 客席がわ: 舞台のはな(前の縁)
  b.surf(70, 1, (u, v) => P(lerp(AW, TAU - AW, u), SB_R + 0.02, -1.4 * (1 - v)), { ...WD, lw: 0.6, flip: !1, uv: (u, v) => [(u * 24) % 1, 1 - v] });
  beam(b, Array.from({ length: 61 }, (_, i) => P(lerp(AW - 0.02, TAU - AW + 0.02, i / 60), SB_R + 0.05, -0.05)), 0.4, 0.22, { ...LQ });
  // 平土間: 枡席と、ざぶとんの客
  b.surf(56, 3, (u, v) => P(lerp(AW, TAU - AW, u), lerp(SB_R, SB_R + 6.2, v), -1.4), { r: tx.tatami, ln: "#1c0818", st: [0.6, 0.48, 0.68], lw: 0, flip: !0, uv: (u, v) => [(u * 28) % 1, (v * 3) % 1] });
  let hana = 2.62, // 花道の方角
    offH = (a) => abs(wrapAng(a - hana)) > 0.13,
    kokeshi = (x, y, z, a, s, k) => {
      b.at(x, y, z, 0, a, 0, s);
      lathe(b, 0, 0, 0, [[0, 0], [0.27, 0], [0.3, 0.1], [0.24, 0.42], [0.27, 0.68], [0.2, 0.78], [0, 0.8]], { r: tx.body[k % 4], ln: "#3c1820", st: [0.7, 0.52, 0.66], m: 12, lw: 0.8, uv: (u, v) => [u, 1 - v] });
      b.ball(0, 1.02, 0, 0.32, 0.29, 0.31, { r: tx.face, ln: "#3c1820", st: [0.72, 0.54, 0.66], n: 9, m: 16, lw: 0.8, uv: (u, v) => [(u + 0.5) % 1, 1 - v] });
      b.off();
    },
    daruma = (x, y, z, a, s) => {
      b.at(x, y, z, 0, a, 0, s);
      b.ball(0, 0.4, 0, 0.46, 0.44, 0.43, { ...RD, n: 9, m: 16 });
      b.ball(0, 0.5, 0.13, 0.32, 0.25, 0.33, { r: tx.kumo, ln: "#5c2030", st: [0.7, 0.55, 0.7], n: 7, m: 12, lw: 0.6, uv: () => [0.5, 0.6] });
      for (let q of [-1, 1]) b.ball(q * 0.12, 0.54, 0.42, 0.05, 0.06, 0.03, { ...LQ, n: 5, m: 7, lw: 0 });
      b.off();
    },
    neko = (x, y, z, a, s) => {
      b.at(x, y, z, 0, a, 0, s);
      let W = { r: tx.kumo, ln: "#5c2c40", st: [0.7, 0.58, 0.74], uv: () => [0.5, 0.75] };
      b.ball(0, 0.36, 0, 0.32, 0.38, 0.29, { ...W, n: 8, m: 13 });
      b.ball(0, 0.88, 0.02, 0.32, 0.27, 0.28, { ...W, n: 8, m: 13 });
      for (let q of [-1, 1]) { b.tube([[q * 0.17, 1.06, 0], [q * 0.23, 1.28, 0]], [[0.09, 0.07], [0, 0]], { ...W, n: 2, m: 6 }); b.ball(q * 0.11, 0.9, 0.28, 0.035, 0.05, 0.02, { ...LQ, n: 4, m: 6, lw: 0 }); }
      b.tube([[0.26, 0.5, 0.1], [0.42, 0.8, 0.14], [0.36, 1.12, 0.16]], [[0.09, 0.09], [0.08, 0.08], [0.09, 0.09]], { ...W, n: 6, m: 8 });
      b.tube(Array.from({ length: 13 }, (_, i) => [sin((i / 12) * TAU) * 0.25, 0.66, cos((i / 12) * TAU) * 0.24]), 0.045, { ...RD, n: 16, m: 6 });
      b.ball(0, 0.6, 0.26, 0.07, 0.07, 0.05, { ...GD, n: 5, m: 8 });
      b.off();
    },
    guest = (x, y, z, a, s) => { let q = R(); q < 0.66 ? kokeshi(x, y, z, a, s * (0.95 + R() * 0.3), (R() * 4) | 0) : q < 0.86 ? daruma(x, y, z, a, s * (0.9 + R() * 0.4)) : neko(x, y, z, a, s * (0.95 + R() * 0.25)); };
  for (let row = 0; row < 3; row++) {
    let D = SB_R + 1.5 + row * 1.85,
      n = 26 + row * 4;
    for (let i = 0; i < n; i++) {
      let a = lerp(AW + 0.1, TAU - AW - 0.1, (i + 0.5) / n);
      if (!offH(a)) continue;
      let [x, , z] = P(a, D, 0);
      if (R() < 0.62) {
        b.at(x, -1.36, z, 0, a + PI, 0).ball(0, 0.04, 0, 0.5, 0.09, 0.46, { ...(i % 2 ? RD : { ...LQ }), n: 5, m: 12 }).off();
        guest(x, -1.28, z, a + PI + (R() - 0.5) * 0.4, 1);
      }
    }
    row < 2 && [0, 1].forEach((h) => { let A0 = h ? hana + 0.12 : AW, A1 = h ? TAU - AW : hana - 0.12; beam(b, Array.from({ length: 31 }, (_, i) => P(lerp(A0, A1, i / 30), D + 0.92, -1.3)), 0.12, 0.2, { ...WD, m: 8 }); });
  }
  // 桟敷: 二階づくり。柱ごとに提灯
  let NB = 17,
    D0 = SB_R + 6.4,
    ang = (i) => lerp(AW + 0.05, TAU - AW - 0.05, i / NB);
  for (let i = 0; i <= NB; i++) {
    let a = ang(i),
      p = P(a, D0, 0);
    b.tube([[p[0], -1.5, p[2]], [p[0], 9.6, p[2]]], 0.19, { ...RD, n: 6, m: 10, uv: (u, v) => [0.5, 0.25 + 0.5 * abs(sin(u * PI))] });
    for (let y of [0.7, 4.9, 9.2]) b.tube([[p[0], y - 0.09, p[2]], [p[0], y + 0.09, p[2]]], 0.24, { ...GD, n: 3, m: 10 });
    if (i === NB) break;
    let a1 = ang(i + 1),
      am = (a + a1) / 2;
    for (let [y, fl] of [[0.45, 0], [4.65, 1]]) {
      let gate = !offH(am) && !fl;
      if (gate) continue;
      // 床、手すり、毛氈、奥のしょうじ
      b.surf(3, 1, (u, v) => P(lerp(a, a1, u), lerp(D0 - 0.1, D0 + 3.2, v), y), { ...DK, lw: 0, uv: (u, v) => [u, v] });
      beam(b, [P(a, D0, y), P(a1, D0, y)], 0.3, 0.42, { ...DK, m: 10 });
      beam(b, [P(a, D0 - 0.12, y + 0.95), P(a1, D0 - 0.12, y + 0.95)], 0.16, 0.13, { ...LQ, m: 8 });
      f.surf(8, 5, (u, v) => { let q = v < 0.3 ? 0 : (v - 0.3) / 0.7; return P(lerp(a + 0.03, a1 - 0.03, u), D0 + 0.04 - min(1, v / 0.3) * 0.28 - 0.03 * sin(u * 25) * q, y + 1.04 - q * (0.95 + 0.07 * sin(u * PI))); }, { r: tx.felt, ln: "#40081c", st: [0.66, 0.44, 0.62], flip: !0, lw: 0.8, uv: (u, v) => [u, v], w: (u, v) => v * 0.2 });
      b.surf(2, 1, (u, v) => P(lerp(a, a1, u), D0 + 3.1, y + v * 3.9), { r: tx.shoji, ln: "#30101c", st: [1, 0.8, 0.7], b: 0.42, lw: 0, flip: !0, uv: (u, v) => [u, 1 - v] });
      for (let q = 0; q < 2; q++) R() < 0.74 && guest(...P(lerp(a, a1, 0.28 + q * 0.44), D0 + 0.95 + R() * 0.3, y + 0.05), am + PI, 1.12);
      // 提灯
      for (let q of [0.25, 0.75]) {
        let [x, , z] = P(lerp(a, a1, q), D0 - 0.35, 0),
          yy = y + 3.15;
        f.at(x, yy, z, 0, am + PI, 0);
        let T = tx.cho[(i * 2 + (q > 0.5 ? 1 : 0)) % 4];
        f.surf(16, 9, (u, v) => { let e = u * TAU, r = 0.33 * (0.66 + 0.34 * sin(PI * v) ** 0.6) * (1 + 0.03 * cos(v * 9 * TAU)); return [sin(e) * r, (v - 0.5) * 0.8, cos(e) * r]; }, { wrap: !0, r: T, ln: "#5a1018", st: [1, 0.8, 0.72], b: 0.95, uv: (u, v) => [(u * 2 + 0.5) % 1, 1 - v], w: 0.1 });
        for (let s of [-1, 1]) f.ball(0, s * 0.42, 0, 0.23, 0.055, 0.23, { ...LQ, n: 4, m: 10, w: 0.1 });
        f.tube([[0, 0.42, 0], [0, 0.95, 0]], 0.018, { ...LQ, n: 2, m: 4, lw: 0.4 });
        f.off();
      }
    }
    // のき
    b.surf(3, 2, (u, v) => P(lerp(a, a1, u), lerp(D0 + 3.4, D0 - 1.0, v), lerp(10.6, 9.0, v ** 0.8)), { ...DK, lw: 0.6, flip: !0, uv: (u, v) => [u, v] });
    b.surf(3, 2, (u, v) => P(lerp(a, a1, u), lerp(D0 + 3.4, D0 - 1.0, v), lerp(10.5, 8.9, v ** 0.8)), { ...DK, lw: 0, uv: (u, v) => [u, v] });
    beam(b, [P(a, D0 - 1.0, 8.95), P(a1, D0 - 1.0, 8.95)], 0.2, 0.24, { ...RD, m: 8 });
  }
  // 花道
  {
    let [ux, , uz] = P(hana, 1, 0),
      px = uz,
      pz = -ux,
      Q = (d, w, y) => [ux * d + px * w, y, uz * d + pz * w];
    b.surf(2, 8, (u, v) => Q(lerp(SB_R - 0.2, SB_R + 12, v), (0.5 - u) * 2.3, -0.02), { r: tx.floor, ln: "#1c0818", st: [0.62, 0.46, 0.62], lw: 0, flip: !1, uv: (u, v) => [(v * 4) % 1, u] });
    b.surf(2, 8, (u, v) => Q(lerp(SB_R - 0.2, SB_R + 12, v), (u - 0.5) * 2.3, -0.021), { r: tx.floor, ln: "#1c0818", st: [0.62, 0.46, 0.62], lw: 0, uv: (u, v) => [(v * 4) % 1, u] });
    for (let s of [-1, 1]) {
      b.surf(8, 1, (u, v) => Q(lerp(SB_R, SB_R + 12, u), s * 1.16, -1.4 * v), { ...WD, flip: s < 0, uv: (u, v) => [(u * 6) % 1, v] });
      b.surf(8, 1, (u, v) => Q(lerp(SB_R, SB_R + 12, u), s * 1.14, -1.4 * v), { ...WD, lw: 0, flip: s > 0, uv: (u, v) => [(u * 6) % 1, v] });
      for (let i = 0; i < 6; i++) { let q = Q(SB_R + 1.4 + i * 1.5, s * 1.0, 0); b.tube([[q[0], -0.02, q[2]], [q[0], 0.16, q[2]]], [[0.12, 0.12], [0.1, 0.1]], { ...BR, n: 2, m: 9 }); b.ball(q[0], 0.3, q[2], 0.07, 0.15, 0.07, { r: tx.fire, ln: "#d8602c", st: [1, 0.85, 0.7], b: 1.3, n: 6, m: 8, lw: 0.5 }); }
    }
    // 揚幕
    f.surf(26, 5, (u, v) => { let q = Q(SB_R + 9.4 + 0.1 * sin(u * 36), (u - 0.5) * 2.9, v * 3.4 - 0.02); return q; }, { r: tx.maku, ln: "#100818", st: [0.62, 0.5, 0.72], uv: (u, v) => [clamp((u * 2) % 1, 0.01, 0.99), 1 - v], w: (u, v) => (1 - v) * 0.6 });
    beam(b, [Q(SB_R + 9.4, -1.7, 3.5), Q(SB_R + 9.4, 1.7, 3.5)], 0.22, 0.24, { ...GD, m: 8 });
  }
  // 面明り: 舞台のへりの、八つの燭台
  for (let { x, z, a } of lamp) {
    b.at(x, 0, z, 0, a + PI, 0);
    lathe(b, 0, 0, 0, [[0.36, -0.1], [0.36, 0.06], [0.2, 0.12], [0.07, 0.2], [0.06, 1.15], [0.12, 1.2], [0.3, 1.26], [0.3, 1.32], [0, 1.32]], { ...BR, m: 14 });
    b.tube([[0, 1.3, 0], [0, 1.62, 0]], 0.09, { r: tx.kumo, ln: "#5c2c30", st: [0.8, 0.66, 0.7], n: 3, m: 9, uv: () => [0.5, 0.7] });
    b.ball(0, 1.86, 0, 0.1, 0.2, 0.1, { r: tx.fire, ln: "#ff8a2c", st: [1, 0.9, 0.75], b: 1.5, n: 8, m: 10, lw: 0.6, f: (x, y) => (y > 0 ? 1 - 0.45 * y : 1) });
    // うしろの反し板
    b.surf(8, 3, (u, v) => { let q = (u - 0.5) * 1.7; return [sin(q) * 0.34, 1.34 + v * 0.8, -cos(q) * 0.3]; }, { ...GD, lw: 0.7, uv: (u, v) => [u, v] });
    b.surf(8, 3, (u, v) => { let q = (0.5 - u) * 1.7; return [sin(q) * 0.36, 1.33 + v * 0.82, -cos(q) * 0.32]; }, { ...BR, lw: 0.7, uv: (u, v) => [u, v] });
    b.off();
  }
  // 天井: 井桁に組んだ丸太(ぶどう棚)と、つり糸
  for (let i = -5; i <= 5; i++) {
    let q = i * 4.1,
      l = sqrt(max(0, 25 ** 2 - q * q));
    b.tube([[q, 14.6, -l], [q, 14.6, l]], 0.16, { ...DK, n: 6, m: 6, up: [0, 1, 0], uv: (u, v) => [u, (v * 4) % 1] });
    b.tube([[-l, 14.95, q], [l, 14.95, q]], 0.16, { ...DK, n: 6, m: 6, up: [0, 1, 0], uv: (u, v) => [u, (v * 4) % 1] });
  }
  // つりものの、紙の雲
  let cloudP = (s) => { let L = []; for (let i = 0; i < 22; i++) { let a = (i / 22) * TAU, r = s * (0.8 + 0.2 * abs(cos(a * 2.5))); L.push(cos(a) * r * 1.9, max(-0.34 * s, sin(a) * r * 0.75)); } return L; };
  for (let [a, D, y, s] of [[-0.62, 4.4, 7.4, 0.9], [-0.36, 6.2, 8.8, 0.8], [0.02, 5.6, 9.2, 0.62], [0.66, 4.6, 7.9, 0.86], [0.4, 6.4, 6.5, 0.6]]) {
    let [x, , z] = P(a, SB_R + D, 0);
    b.at(x, y, z, 0, a + PI, 0).plate(cloudP(s), 0.09, { r: tx.kumo, ln: "#7c3c64", st: [0.76, 0.6, 0.8], bulge: 0.1, uv: (d, v, p) => [0.5, clamp(0.5 - p[1] * 0.5)] });
    for (let q of [-1, 1]) b.tube([[q * s, 0.3 * s, 0], [q * s, 14.6 - y, 0]], 0.014, { ...LQ, n: 1, m: 4, lw: 0.4 });
    b.off();
  }
  // 小道具: つづら、つみあげた箱、立てかけた傘
  for (let s of [-1, 1]) for (let [a, D, w, y] of [[1.1, 1.5, 1.3, 0], [1.2, 2.4, 1.0, 0], [1.12, 1.55, 0.9, 1.0]]) {
    b.at(...P(s * a, SB_R + D, y), 0, s * a + PI + 0.2 * s, 0);
    beam(b, [[-w / 2, 0.45, 0], [w / 2, 0.45, 0]], 0.9, 0.9, { ...(y ? RD : LQ), up: [0, 1, 0], k: 0.12 });
    for (let q of [-0.3, 0.3]) beam(b, [[q * w, 0.45, 0], [q * w + 0.08, 0.45, 0]], 0.96, 0.96, { ...GD, up: [0, 1, 0], k: 0.12 });
    b.off();
  }
  // のこりの大歯車(回るものは別に)
  let map = at.texture();
  mat.t.map = cloth.t.map = map;
  addMesh(b, mat, root);
  addMesh(f, cloth, root, { line: !1 });
  cloth.gu.uWv.value.set(0.05, 0.06);
  // 回る歯車
  let gears = [],
    gear = (x, y, z, ry, r, n, v, a0 = 0) => {
      let g = new Builder(BR),
        h = 0.32;
      g.surf(n * 4, 5, (u, w) => {
        let k = Math.round(u * n * 4) % (n * 4),
          t = k % 4 < 2 ? 1 : 0.87,
          q = u * TAU,
          [R0, Z] = [[0.66, -1], [t, -1], [t, 1], [0.66, 1], [0.62, 0.7], [0.66, -1]][Math.round(w * 5)];
        return [sin(q) * R0 * r, cos(q) * R0 * r, (Z * h) / 2];
      }, { ...BR, wrap: !0, flip: !0, uv: (u, w) => [0.5, [0.2, 0.55, 0.62, 0.3, 0.1, 0.2][Math.round(w * 5)]] });
      for (let k = 0; k < 6; k++) { let q = (k / 6) * TAU; beam(g, [[sin(q) * 0.1 * r, cos(q) * 0.1 * r, 0], [sin(q) * 0.7 * r, cos(q) * 0.7 * r, 0]], 0.13 * r, 0.2, { ...WD, g: 0, up: [0, 0, 1], m: 8 }); }
      g.ball(0, 0, 0, 0.17 * r, 0.17 * r, 0.3, { ...GD, n: 7, m: 14 });
      let o = node(root, x, y, z),
        i = node(o);
      o.rotation.y = ry;
      addMesh(g, mat, i);
      i.rotation.z = a0;
      gears.push([i, v]);
    };
  for (let s of [-1, 1]) {
    let q = (a, D, y, r, n, v, a0) => { let [x, , z] = P(s * a, SB_R + D, 0); gear(x, y, z, s * a + PI, r, n, v * s, a0); };
    q(0.63, 6.75, 1.5, 2.9, 18, 0.16, 0);
    q(0.475, 6.75, 0.9, 1.5, 10, -0.29, 0.1);
    q(0.74, 6.7, 5.0, 1.7, 12, -0.24, 0.2);
  }
  gear(-6.5, 13.4, 6, 0, 3.2, 18, 0.12);
  gears[gears.length - 1][0].parent.rotation.set(PI / 2, 0, 0);
  gear(-1.7, 13.6, 7.6, 0, 1.9, 12, -0.2);
  gears[gears.length - 1][0].parent.rotation.set(PI / 2, 0, 0);
  let NAMI = [-1.15, -0.1, 1.15, -0.1];
  // 波がしら: まるく巻く
  for (let [x, y] of spline([[1.15, 0.42, 0], [0.75, 0.5, 0], [0.5, 0.74, 0], [0.44, 1.0, 0], [0.56, 1.16, 0], [0.74, 1.12, 0], [0.78, 0.98, 0], [0.92, 1.16, 0], [0.8, 1.4, 0], [0.44, 1.52, 0], [0.02, 1.36, 0], [-0.34, 1.0, 0], [-0.7, 0.62, 0], [-1.15, 0.42, 0]], 30)) NAMI.push(x, y);
  // 波の切り出し: 二まいが、左右にゆれる
  let waves = [0, 1].map((k) => {
    let g = new Builder({ r: tx.nami, ln: "#141c54", st: [0.62, 0.58, 0.86] }),
      n = 13;
    for (let i = 0; i < n; i++) {
      let a = lerp(-0.66, 0.66, (i + (k ? 0.5 : 0)) / (n - 1)),
        [x, , z] = P(a, SB_R + 5.9 - k * 0.8, 0),
        s = 1.12 - k * 0.12;
      g.at(x, 0, z, 0, a + PI, 0, s).plate(NAMI, 0.12, { bulge: 0.12, uv: (d, v, p) => [clamp(0.5 + p[0] * 0.42), clamp(1 - p[1] / 1.6)] }).off();
    }
    let o = node(root);
    addMesh(g, mat, o);
    return o;
  });
  // 紙の月
  let mo = node(root, ...P(0.3, SB_R + 5.4, 8.1)),
    mg = new Builder({ r: tx.moon, ln: "#a8602c", st: [0.92, 0.76, 0.6], b: 0.7 });
  mg.surf(36, 6, (u, v) => { let a = u * TAU, r = 1.5 * v; return [sin(a) * r, cos(a) * r, 0.16 * (1 - v * v)]; }, { wrap: !0, uv: (u, v, p) => [0.5 + p[0] / 3.1, 0.5 - p[1] / 3.1] });
  mg.surf(36, 2, (u, v) => { let a = u * TAU, r = 1.5 * v; return [sin(a) * r, cos(a) * r, -0.05]; }, { wrap: !0, flip: !0, uv: (u, v, p) => [0.5 + p[0] / 3.1, 0.5 - p[1] / 3.1] });
  mg.tube(Array.from({ length: 31 }, (_, i) => [sin((i / 30) * TAU) * 1.52, cos((i / 30) * TAU) * 1.52, 0]), 0.055, { ...GD, n: 40, m: 7 });
  for (let q of [-1, 1]) mg.tube([[q * 0.6, 1.35, 0], [q * 0.6, 6.4, 0]], 0.016, { ...LQ, n: 1, m: 4, lw: 0.4 });
  addMesh(mg, mat, mo);
  mo.rotation.y = 0.3 + PI;
  // 灯のにじみと、上からの光の筋
  let halo = shaderMat(
    "varying vec2 v; varying float k; void main(){ v = position.xy; vec4 c = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0); k = smoothstep(4.0, 10.0, -c.z); c.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * c; }",
    "uniform float uT; varying vec2 v; varying float k; void main(){ float r = length(v), a = pow(max(0.0, 1.0 - r), 2.2) * 0.5 * k * (0.94 + 0.06 * sin(uT * 9.0)); gl_FragColor = vec4(vec3(1.0, 0.62, 0.3) * a, 0.0); ",
    { uT },
    { transparent: !0, depthWrite: !1, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlpha },
  );
  let hal = (x, y, z, s) => { let m = new Mesh(new CircleGeometry(1, 20), halo); m.position.set(x, y, z); m.scale.setScalar(s); m.renderOrder = 4; m.frustumCulled = !1; root.add(m); };
  for (let { x, z } of lamp) hal(x, 1.86, z, 1.8);
  hal(...P(0.3, SB_R + 5.1, 8.1), 3.6);
  let ray = shaderMat(
    "varying vec2 q; varying vec3 vP; void main(){ q = uv; vP = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }",
    `uniform float uT; varying vec2 q; varying vec3 vP; ${GLSL_NOISE} void main(){ float n = fbm(vec2(q.x * 26.0, uT * 0.05)); float a = pow(q.y, 1.5) * (0.35 + 0.65 * smoothstep(0.35, 0.7, n)) * 0.12 * smoothstep(3.0, 9.0, distance(cameraPosition, vP)); gl_FragColor = vec4(vec3(1.0, 0.84, 0.58) * a, 0.0); `,
    { uT },
    { transparent: !0, depthWrite: !1, side: DoubleSide, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlpha },
  );
  for (let [x, z, r] of [[-5, -4, 3.2], [5.5, 1, 2.8], [0, 5, 3.4]]) {
    let cg = new CylinderGeometry(0.5, r, 14, 40, 1, !0),
      m = new Mesh(cg, ray);
    m.position.set(x, 7, z);
    m.renderOrder = 5;
    m.frustumCulled = !1;
    root.add(m);
  }
  let kk = 0;
  return {
    sky,
    ...lights,
    fog: ["#38183c", 30, 90],
    S: ink,
    dust: "#d8b894",
    ember: "#ffd890",
    kick(k) {
      kk = min(1, kk + k * 0.6);
    },
    update(dt, t) {
      uT.value = t;
      ink.uTm.value = t;
      kk *= Math.exp(-dt * 1.6);
      for (let [g, v] of gears) g.rotation.z += v * dt * (1 + kk * 7);
      waves.forEach((w, i) => (w.rotation.y = (i ? -1 : 1) * 0.022 * sin(t * 1.1 + i)));
      mo.rotation.z = 0.05 * sin(t * 0.7) + kk * 0.1 * sin(t * 9);
    },
  };
}
