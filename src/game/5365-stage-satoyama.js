/* 隠神刑部の舞台「十五夜の里山」: 刈り入れどきの庭先。大きな月、黄金の稲、稲架とわらぼっち、
   柿の木とかやぶきの家。まわりでは、小狸たちが腹つづみを打つ */
var SY_R = ARENA_R + 1.4,
  SY_ANG = [0.62, 1.24, 1.86, 2.5, -2.94, -2.36, -1.72, -1.1, -0.52],
  SY_GAP = (a) => SY_ANG.some((q) => abs(wrapAng(a - q)) < 0.13);
/** 庭の土。ほうきのあと、わらくず、落ち葉、狸の足あと */
function satoyamaMap(S, R) {
  let [c, g] = canvas2(S),
    k = S / (SY_R * 2),
    X = (v) => (v + SY_R) * k,
    o = k / 135;
  g.fillStyle = "#9c7a58";
  g.fillRect(0, 0, S, S);
  for (let i = 0; i < 260; i++) {
    let x = R() * S,
      y = R() * S,
      r = (90 + R() * 330) * o,
      G = g.createRadialGradient(x, y, 4, x, y, r),
      q = ["#b8946c", "#7c6458", "#a88460", "#806c64"][i % 4];
    G.addColorStop(0, q + "80");
    G.addColorStop(1, q + "00");
    g.fillStyle = G;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // ほうきのあと: ひと掃きごとの、扇
  for (let i = 0; i < 170; i++) {
    let a = R() * TAU,
      r = sqrt(R()) * SY_R * 0.96,
      cx = cos(a) * r,
      cz = sin(a) * r,
      b = a + PI / 2 + (R() - 0.5) * 0.9,
      L = 1.5 + R() * 1.6,
      bend = (R() - 0.5) * 1.1;
    for (let j = -7; j <= 7; j++) {
      let P = [];
      for (let q = 0; q <= 5; q++) {
        let v = q / 5,
          e = b + bend * v;
        P.push([X(cx + cos(e) * L * v - sin(e) * j * 0.075 * (0.7 + v * 0.5)), X(cz + sin(e) * L * v + cos(e) * j * 0.075 * (0.7 + v * 0.5))]);
      }
      taper(g, P, (3.5 + R() * 5) * o, j % 2 ? "#cca87c50" : "#5c484450");
    }
  }
  for (let i = 0; i < 26; i++) cracks(g, R, X((R() - 0.5) * 26), X((R() - 0.5) * 26), R() * 6, (80 + R() * 180) * o, 3 * o, "#4c3c3c90", "#d0b08c60");
  // 小石
  for (let i = 0; i < 620; i++) {
    let x = R() * S,
      y = R() * S,
      r = (3 + R() * 8) * o;
    g.fillStyle = "#44343890";
    g.beginPath();
    g.ellipse(x + 2 * o, y + 3 * o, r, r * 0.8, i, 0, 7);
    g.fill();
    g.fillStyle = ["#bcac98", "#988c8c", "#d0c0a4"][i % 3];
    g.beginPath();
    g.ellipse(x, y, r * 0.92, r * 0.72, i, 0, 7);
    g.fill();
  }
  // 狸の足あと。ふらふらと、三すじ
  for (let q = 0; q < 3; q++) {
    let x = (R() - 0.5) * 8,
      z = (R() - 0.5) * 8,
      a = q * 2.1 + 0.4;
    for (let i = 0; i < 26; i++) {
      a += 0.3 * sin(i * 0.5 + q * 2);
      x += cos(a) * 0.62;
      z += sin(a) * 0.62;
      if (hypot(x, z) > SY_R - 0.8) break;
      let s = i % 2 ? 1 : -1,
        px = X(x - sin(a) * 0.17 * s),
        pz = X(z + cos(a) * 0.17 * s);
      g.save();
      g.translate(px, pz);
      g.rotate(a + PI / 2);
      g.fillStyle = "#4c3a3a80";
      g.beginPath();
      g.ellipse(0, 6 * o, 13 * o, 11 * o, 0, 0, 7);
      g.fill();
      for (let j = 0; j < 4; j++) (g.beginPath(), g.ellipse((j - 1.5) * 9 * o, (-10 - (j % 3 ? 5 : 0)) * o, 4.4 * o, 6 * o, 0, 0, 7), g.fill());
      g.restore();
    }
  }
  // わらくず。ふちほど多い
  for (let i = 0; i < 2300; i++) {
    let a = R() * TAU,
      r = SY_R * (i % 4 ? 0.66 + 0.34 * sqrt(R()) : sqrt(R())),
      x = X(cos(a) * r),
      y = X(sin(a) * r),
      e = R() * 6,
      l = (18 + R() * 46) * o,
      P = (d) => [[x + d, y + d], [x + d + cos(e) * l * 0.5, y + d + sin(e) * l * 0.5 + 2 * o], [x + d + cos(e) * l, y + d + sin(e) * l]];
    taper(g, P(3 * o), 5.5 * o, "#44303470");
    taper(g, P(0), 4.6 * o, ["#e8c070", "#c89c50", "#fce098", "#a87c40"][i % 4]);
  }
  // 落ち葉: 柿、いちょう
  for (let i = 0; i < 300; i++) {
    let a = R() * TAU,
      r = SY_R * (i % 3 ? 0.55 + 0.45 * sqrt(R()) : sqrt(R())),
      s = (12 + R() * 12) * o;
    for (let [d, q] of [[3.4 * o, "#3c2c3090"], [0, ["#e87038", "#f4b43c", "#c84430", "#fcd05c", "#a8582c"][i % 5]]]) {
      g.save();
      g.translate(X(cos(a) * r) + d, X(sin(a) * r) + d);
      g.rotate(i * 1.7);
      tnLeafPath(g, 0, 0, s);
      g.fillStyle = q;
      g.fill();
      if (!d) (g.beginPath(), g.moveTo(0, -s), g.lineTo(0, s * 1.3), line(g, "#5c301c90", 2 * o));
      g.restore();
    }
  }
  let v = g.createRadialGradient(S / 2, S / 2, S * 0.3, S / 2, S / 2, S * 0.5);
  v.addColorStop(0, "#2c3c5c00");
  v.addColorStop(1, "#20304c88");
  g.fillStyle = v;
  g.fillRect(0, 0, S, S);
  return canvasTex(c, { an: 16 });
}
/** 稲の絵を四とおり。穂がたれる */
function inahoTex(R) {
  let W = 256,
    H = 512,
    [c, g] = canvas2(W * 4, H);
  for (let v = 0; v < 4; v++) {
    g.save();
    g.beginPath();
    g.rect(v * W + 2, 0, W - 4, H);
    g.clip();
    let bx = v * W + W / 2;
    // 葉
    for (let k = 0; k < 7; k++) {
      let s = k % 2 ? 1 : -1,
        x = bx + (k - 3) * 9,
        w = s * (34 + R() * 62),
        h = 190 + R() * 190,
        P = [[x, H], [x + w * 0.2, H - h * 0.6], [x + w * 0.6, H - h], [x + w, H - h * 0.82]];
      taper(g, P, (u) => 24 * (1 - u) + 4, "#5c4420");
      taper(g, P, (u) => 15 * (1 - u) + 2, ["#d8b04c", "#b8a048", "#94944c"][k % 3]);
    }
    // 穂
    for (let k = 0; k < 4; k++) {
      let s = (k + v) % 2 ? 1 : -1,
        x = bx + (k - 1.5) * 16,
        T = [[x, H], [x + s * 6, H * 0.42], [x + s * (20 + k * 5), 74 + k * 20], [x + s * (62 + k * 9), 78 + k * 24], [x + s * (84 + k * 6), 178 + k * 22]],
        C = spline(T.map(([a, b]) => [a, b, 0]), 40);
      g.beginPath();
      C.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])));
      line(g, "#5c4420", 8);
      g.beginPath();
      C.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])));
      line(g, "#d0b858", 4);
      for (let i = 20; i <= 40; i++)
        for (let q of [-1, 1]) {
          let p = C[i],
            o = C[i - 1],
            a = atan2(p[1] - o[1], p[0] - o[0]) + q * 0.6;
          for (let [m, rx, ry] of [["#6c4418", 13, 8.6], [["#ffd868", "#f4bc48", "#ffeca0"][(i + k) % 3], 10, 5.8]]) {
            g.fillStyle = m;
            g.beginPath();
            g.ellipse(p[0] + cos(a) * 9, p[1] + sin(a) * 9, rx, ry, a, 0, 7);
            g.fill();
          }
        }
    }
    g.restore();
  }
  let t = canvasTex(c, { an: 4 });
  t.premultiplyAlpha = !1;
  return t;
}
/** 遠景: 里の山々、だんだんの田、家のあかり */
function satoyamaPanorama(root, width, R, fl) {
  panorama(
    root,
    width,
    -7,
    30,
    (g, W, H, X, Y, D) => {
      let ridge = (y0, amp, f, col, top, seed, rim) => {
        let h = (m) => { let q = (m / 360) * TAU; return y0 + amp * (0.5 + 0.5 * sin(q * f + seed)) + amp * 0.42 * sin(q * (f * 2 + 1) + seed * 2.3) + amp * 0.05 * abs(sin(q * (f * 31 + 2) + seed)) + amp * 0.04 * abs(sin(q * (f * 53) + seed * 3)); };
        for (let [d, cc] of [[0.32, rim], [0, 0]]) {
          g.beginPath();
          g.moveTo(0, H);
          for (let m = 0; m <= 360; m += 0.25) g.lineTo((m / 360) * W, Y(h(m) + d));
          g.lineTo(W, H);
          g.closePath();
          g.fillStyle = cc || lgrad(g, 0, Y(y0 + amp * 1.5), 0, Y(-3), 0, top, 1, col);
          g.fill();
        }
        return h;
      };
      let near = (m, f) => {
        for (let _ of [0, W, -W]) (g.save(), g.translate(_, 0), f(X(m)), g.restore());
      };
      // たなびく雲
      for (let i = 0; i < 22; i++) {
        let m = R() * 360,
          y = 8 + R() * 14,
          w = (20 + R() * 36) * D,
          h = (0.5 + R() * 0.9) * D;
        near(m, (x) => {
          for (let q = 0; q < 3; q++) {
            g.fillStyle = ["#4c8c98a0", "#a8b89080", "#ffe0a050"][q];
            g.beginPath();
            g.ellipse(x + q * D * 2, Y(y) - q * h * 0.5, w * (1 - q * 0.24), h * (1 - q * 0.24), 0, 0, 7);
            g.fill();
          }
        });
      }
      ridge(5.2, 4.4, 3, "#4c8c94", "#1c4c68", 1.3, "#5c9ca0");
      fadeDown(g, W, Y(13), Y(1), "#7cb8a8", 0.5);
      ridge(3.4, 3.2, 4, "#3c7478", "#143c54", 4.2, "#4c8c8c");
      fadeDown(g, W, Y(8), Y(0), "#c8b888", 0.42);
      // だんだんの田
      for (let i = 0; i < 9; i++) {
        let y = 3.4 - i * 0.85;
        g.beginPath();
        g.moveTo(0, H);
        for (let m = 0; m <= 360; m += 0.5) g.lineTo((m / 360) * W, Y(y + 0.34 * sin((m / 360) * TAU * (5 + i) + i * 2) + 0.2 * sin((m / 360) * TAU * (11 + i) + i)));
        g.lineTo(W, H);
        g.closePath();
        g.fillStyle = mixHex("#4c6c5c", "#e8b454", 0.25 + i * 0.085);
        g.fill();
        line(g, i % 2 ? "#1c3c4490" : "#ffe08c90", 0.14 * D);
      }
      // 家々と、木立
      let house = (m, y, s) =>
        near(m, (x) => {
          let u = s * D,
            yy = Y(y);
          let G = g.createRadialGradient(x, yy, 0, x, yy, 4 * u);
          G.addColorStop(0, "#ffb85c90");
          G.addColorStop(1, "#ffb85c00");
          g.fillStyle = G;
          g.fillRect(x - 4 * u, yy - 4 * u, 8 * u, 8 * u);
          g.fillStyle = "#2c2c40";
          g.fillRect(x - 1.1 * u, yy - 0.7 * u, 2.2 * u, 0.9 * u);
          g.fillStyle = "#ffd070";
          for (let j = -1; j <= 1; j++) g.fillRect(x + (j * 0.62 - 0.2) * u, yy - 0.56 * u, 0.4 * u, 0.5 * u);
          g.beginPath();
          g.moveTo(x - 1.6 * u, yy - 0.6 * u);
          g.quadraticCurveTo(x - 0.9 * u, yy - 1.1 * u, x - 0.6 * u, yy - 2 * u);
          g.lineTo(x + 0.6 * u, yy - 2 * u);
          g.quadraticCurveTo(x + 0.9 * u, yy - 1.1 * u, x + 1.6 * u, yy - 0.6 * u);
          g.closePath();
          g.fillStyle = "#5c4c4c";
          g.fill();
          line(g, "#e8c08c", 0.08 * u);
        });
      for (let i = 0; i < 130; i++) {
        let m = R() * 360,
          y = R() ** 1.5 * 2.9,
          s = (0.5 + R() * 0.8) * D;
        near(m, (x) => {
          for (let [d, q] of [[0, "#143440"], [-0.2, "#2c5c54"]]) {
            g.fillStyle = q;
            g.beginPath();
            for (let j = 0; j < 5; j++) (g.moveTo(x + (j - 2) * 0.42 * s + 0.5 * s, Y(y)), g.arc(x + (j - 2) * 0.42 * s, Y(y) - (0.7 + 0.4 * sin(j * 1.6)) * s + d * s, 0.52 * s * (d ? 0.7 : 1), 0, 7));
            g.fill();
          }
        });
      }
      for (let i = 0; i < 17; i++) house(i * 21.2 + R() * 8, 0.4 + R() * 2.2, 0.75 + R() * 0.4);
      fadeDown(g, W, Y(2), Y(-6), "#c89c60", 0.75);
    },
    { fl },
  );
}
/** 小狸。腹をたたいて、はやす */
function koTanuki(b, tx, x, z, yaw, s, R) {
  let FU = { r: tx.fur, ln: "#3c1c14", st: [0.66, 0.48, 0.56] },
    DK = { r: tx.dfur, ln: "#1c0e10", st: [0.56, 0.44, 0.6] },
    WH = { r: tx.belly, ln: "#6c3c28", st: [0.8, 0.64, 0.66] };
  b.at(x, 0, z, 0, yaw, 0, s);
  b.ball(0, 0.62, 0, 0.56, 0.6, 0.52, { ...FU, n: 12, m: 18 });
  b.ball(0, 0.58, 0.17, 0.43, 0.46, 0.41, { ...WH, n: 11, m: 16, uv: (u, v, p) => [0.5, 0.5] });
  b.ball(0, 1.42, 0.04, 0.45, 0.37, 0.38, { ...FU, n: 12, m: 18 });
  b.ball(0, 1.3, 0.34, 0.18, 0.13, 0.16, { ...WH, n: 8, m: 12, lw: 0.7 });
  b.ball(0, 1.38, 0.49, 0.07, 0.05, 0.05, { ...DK, n: 6, m: 9, lw: 0.6 });
  for (let q of [-1, 1]) {
    b.at(x, 0, z, 0, yaw, 0, s);
    b.ball(q * 0.2, 1.46, 0.29, 0.15, 0.11, 0.1, { ...DK, n: 7, m: 11, lw: 0.4 });
    b.ball(q * 0.18, 1.48, 0.37, 0.045, 0.055, 0.03, { r: tx.glowE, ln: "#1c0a0c", st: [1, 1, 1], b: 1.6, n: 5, m: 8, lw: 0 });
    b.ball(q * 0.33, 1.76, 0, 0.13, 0.15, 0.07, { ...DK, n: 7, m: 11 });
    b.tube([[q * 0.42, 0.98, 0.04], [q * 0.66, 0.84, 0.2], [q * 0.34, 0.72, 0.55]], [[0.14, 0.14], [0.13, 0.13], [0.12, 0.12]], { ...DK, n: 8, m: 10 });
    b.ball(q * 0.36, 0.12, 0.42, 0.17, 0.13, 0.28, { ...DK, n: 8, m: 12 });
  }
  b.tube([[0, 0.3, -0.4], [0.05, 0.28, -0.78], [0.12, 0.6, -1.02], [0.1, 1.0, -0.96]], [[0.13, 0.13], [0.26, 0.24], [0.27, 0.25], [0, 0]], { ...FU, r: tx.tail, n: 12, m: 12, uv: (u, v) => [abs(u * 2 - 1), v] });
  // 頭の葉
  b.tube([[0, 1.78, 0.12], [0.02, 1.92, 0.12], [0.03, 2.14, 0.02]], [[0.015, 0.012], [0.13, 0.018], [0, 0]], { r: tx.leaf, ln: "#0c3820", st: [0.5, 0.66, 0.56], n: 8, m: 8, lw: 0.7 });
  b.off();
}
function stageSatoyama(root, qual) {
  let R = rng(815),
    ink = inkUniforms({ sun: 1, rim: "#ffe0a0", rimK: 0.75, line: 0.018 }),
    uT = uni(0),
    uPush = uni(new Vector4(0, 0, 0, 0)),
    sky = makeSky(root, { top: "#062438", mid: "#1c6470", low: "#e8c888", sun: [0.13, 0.215, 0.95], sunC: "#fff0a8", sunR: 0.2, glow: "#ffe0a0", gk: 0.36, cloud: "#a8c4a0", cloud2: "#1c5464", ck: 0.45, star: 1, starR: 0.12, speed: 0.01, moon: 0.7 }),
    lights = makeLights(root, { sunC: "#ffecc0", sunI: 2.6, pos: [5, 15, 13], hs: "#7cc0c4", hg: "#6c5040", hi: 1.6 }, qual),
    lamp = SY_ANG.slice(0, 8).map((a) => [sin(a) * (SY_R + 0.7), cos(a) * (SY_R + 0.7)]);
  satoyamaPanorama(root, qual > 1 ? 8192 : 4096, rng(63), sky.uFl);
  makeGround(root, {
    r: SY_R,
    map: satoyamaMap(qual > 1 ? 4096 : 2048, R),
    tile: yamaTile(R),
    ts: 3.5,
    tk: 0.55,
    uni: { uT, uL: uni(lamp.map((q) => vec(q[0], 0, q[1]))) },
    pars: "uniform float uT; uniform vec3 uL[8]; vec3 bon(vec2 p){ float s = 0.0; for (int i = 0; i < 8; i++) { float d = length(p - uL[i].xz); s += 1.0 / (1.0 + d * d * 0.36) * (0.9 + 0.1 * sin(uT * 6.0 + float(i) * 2.1)); } return vec3(1.0, 0.52, 0.2) * s; }",
    base: "diffuseColor.rgb *= 0.82 + 0.28 * smoothstep(0.34, 0.62, fbm(p * 0.09 + vec2(uT * 0.02, uT * 0.014)));",
    post: "gl_FragColor.rgb += diffuseColor.rgb * bon(vWp.xz) * 1.1;",
  });
  let at = new Atlas(2048),
    tx = {
      soil: at.add(320, 200, (g, w, h) => {
        fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#7c7048", 0.4, "#8c7444", 1, "#6c5438"));
        streaksV(g, R, w, h, 200, "#c8b06070", 26, 4);
        streaksV(g, R, w, h, 160, "#3c4438a0", 30, 4);
      }),
      thatch: at.add(420, 420, (g, w, h) => {
        fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#8c7058", 0.6, "#a88460", 1, "#c89c64"));
        streaksV(g, R, w, h, 420, "#5c4840a0", 60, 5);
        streaksV(g, R, w, h, 260, "#d8b480a0", 46, 4);
        for (let i = 1; i < 7; i++) (g.fillStyle = "#4c3c3c60"), g.fillRect(0, (i / 7) * h, w, 5);
        for (let i = 0; i < 22; i++) (g.fillStyle = "#5c8c5c70"), g.beginPath(), g.ellipse(R() * w, R() * h * 0.5, 12 + R() * 26, 6 + R() * 8, 0, 0, 7), g.fill();
      }),
      straw: at.add(260, 300, (g, w, h) => {
        fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#f4d07c", 0.5, "#dcac54", 1, "#a87c3c"));
        streaksV(g, R, w, h, 170, "#8c6030a0", 90, 4);
        streaksV(g, R, w, h, 120, "#fff0b0a0", 70, 3);
      }),
      wood: woodTex(at, R, "#7c6050", { hi: "#c8a484", dk: "#3c2c2c" }),
      bark: barkTex(at, R, { c: "#6c5c54", hi: "#b8a890", dk: "#2c2428" }),
      rock: rockTex(at, R, { top: "#b0b4a8", mid: "#7c8888", low: "#4c5c68", dk: "#24303c", hi: "#e0dcc8", moss: "#6c9458", my: 0.12 }, 320, 320),
      st: stoneTex(at, R, { c: "#8c9898", hi: "#d0d8d0", dk: "#44525c", moss: "#6c9458" }),
      wall: at.add(200, 200, (g, w, h) => {
        fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#c8b494", 1, "#94806c"));
        specks(g, R, w, h, 260, "#7c685c70", 2, 6);
      }),
      shoji: at.add(240, 200, (g, w, h) => {
        fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#ffc870", 0.6, "#fff0b8", 1, "#ffd080"));
        g.fillStyle = "#5c3828";
        for (let i = 0; i <= 6; i++) g.fillRect((i / 6) * w - 3, 0, 6, h);
        for (let i = 0; i <= 5; i++) g.fillRect(0, (i / 5) * h - 3, w, 6);
        // 影絵の狸
        g.fillStyle = "#6c4030";
        g.beginPath();
        g.ellipse(w * 0.5, h * 0.8, 34, 42, 0, 0, 7);
        g.ellipse(w * 0.5, h * 0.46, 22, 19, 0, 0, 7);
        g.ellipse(w * 0.42, h * 0.35, 8, 9, 0, 0, 7);
        g.ellipse(w * 0.58, h * 0.35, 8, 9, 0, 0, 7);
        g.fill();
      }),
      kaki: at.ramp(0, "#b83c18", 0.4, "#f07828", 0.72, "#ffa848", 1, "#ffe0a0"),
      heta: at.ramp(0, "#3c6c3c", 1, "#94b860"),
      kleaf: at.ramp(0, "#a83c24", 0.5, "#e87838", 1, "#ffc864"),
      green: at.ramp(0, "#2c5c4c", 0.5, "#5c8c50", 1, "#c8c874"),
      ho: at.ramp(0, "#a88c6c", 0.5, "#f0dcb0", 1, "#fffbe8"),
      fur: at.ramp(0, "#6c3c24", 0.5, "#a86c38", 1, "#d89c5c"),
      dfur: at.ramp(0, "#38201e", 0.6, "#4c2a22", 1, "#6c4028"),
      belly: at.ramp(0, "#f4c890", 0.5, "#ffe8bc", 1, "#fff6dc"),
      tail: at.add(60, 200, (g, w, h) => {
        fillAll(g, w, h, "#a86c38");
        g.fillStyle = "#3c2220";
        for (let y of [0.3, 0.52, 0.74]) g.fillRect(-6, y * h, w + 12, h * (y > 0.7 ? 0.3 : 0.1));
      }),
      leaf: at.ramp(0, "#2c8c3c", 0.5, "#74c83c", 1, "#d8f070"),
      glowE: at.ramp(0, "#ffd860", 1, "#fff8c0"),
      cho: at.add(260, 200, (g, w, h) => {
        fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#ffb048", 0.5, "#ffe09c", 1, "#ff9c3c"));
        for (let i = 0; i < 9; i++) (g.fillStyle = "#c8602c70"), g.fillRect(0, (i / 9) * h, w, 3);
        g.fillStyle = "#5c1c18";
        g.font = "800 112px 'KB Mincho', serif";
        g.textAlign = "center";
        g.textBaseline = "middle";
        g.fillText("八", w / 2, h / 2 + 3);
      }),
      cloth: at.add(140, 160, (g, w, h) => {
        fillAll(g, w, h, "#4c6ca8");
        g.fillStyle = "#e8e0c8";
        for (let x = 0; x < 5; x++) for (let y = 0; y < 6; y++) (x + y) % 2 && g.fillRect((x / 5) * w + 6, (y / 6) * h + 6, 9, 9);
      }),
      face: at.add(160, 160, (g, w, h) => {
        fillAll(g, w, h, "#f0dcb8");
        g.strokeStyle = "#2c1c24";
        g.lineCap = "round";
        g.lineWidth = 9;
        for (let s of [-1, 1]) {
          g.beginPath();
          g.moveTo(w * (0.5 + s * 0.34), h * 0.3);
          g.lineTo(w * (0.5 + s * 0.14), h * 0.33);
          g.stroke();
          g.beginPath();
          g.arc(w * (0.5 + s * 0.23), h * 0.46, 12, 0, 7);
          g.stroke();
        }
        g.beginPath();
        g.moveTo(w * 0.52, h * 0.44);
        g.lineTo(w * 0.46, h * 0.62);
        g.lineTo(w * 0.56, h * 0.63);
        g.stroke();
        g.beginPath();
        g.moveTo(w * 0.38, h * 0.78);
        g.quadraticCurveTo(w * 0.5, h * 0.72, w * 0.64, h * 0.79);
        g.stroke();
      }),
      rope: ropeTex(at, R),
      dango: at.ramp(0, "#d8c8b8", 0.4, "#fff8ec", 1, "#ffffff"),
      red: at.ramp(0, "#7c1828", 0.5, "#d43c34", 1, "#ff8464"),
    },
    mat = inkMat(ink, null),
    cloth = inkMat(ink, null, { side: DoubleSide }),
    b = new Builder(),
    f = new Builder(),
    RK = { ln: "#1c2830", st: [0.52, 0.6, 0.74] },
    WD = { r: tx.wood, ln: "#241614", st: [0.58, 0.5, 0.62] },
    BK = { r: tx.bark, ln: "#1c1418", st: [0.54, 0.52, 0.68] },
    SW = { r: tx.straw, ln: "#5c3818", st: [0.7, 0.56, 0.58] },
    spot = (a, D) => [sin(a) * D, cos(a) * D];
  // 庭のまわりの地
  b.surf(72, 6, (u, v) => {
    let a = u * TAU,
      r = SY_R - 0.2 + v * 34;
    return [sin(a) * r, -0.03 + 1.1 * v * v + (0.14 * sin(a * 9 + v * 7) + 0.1 * sin(a * 17 - v * 12)) * v, cos(a) * r];
  }, { r: tx.soil, ln: "#2c3028", st: [0.56, 0.58, 0.68], lw: 0, wrap: !0, flip: !0, uv: (u, v) => [abs(((u * 14) % 1) * 2 - 1), abs(((v * 3) % 1) * 2 - 1)] });
  // 稲架: 横木に、刈った稲の束をかける
  let hasa = (a, D, n, w) => {
    let [x, z] = spot(a, D),
      ry = 0;
    b.at(x, 0, z, 0, a + PI, 0);
    f.at(x, 0, z, 0, a + PI, 0);
    for (let q = 0; q <= 1; q++) for (let s of [-1, 1]) b.tube([[(q - 0.5) * w * 0.9 + s * 0.1, -0.2, s * 0.6], [(q - 0.5) * w * 0.9, 1.3 * n + 0.3, -s * 0.12]], [[0.07, 0.07], [0.06, 0.06]], { ...WD, n: 3, m: 8 });
    for (let k = 0; k < n; k++) {
      let y = 1.35 + k * 1.24;
      b.tube([[-w / 2 - 0.3, y, 0], [w / 2 + 0.3, y + 0.03, 0]], 0.07, { ...WD, n: 4, m: 8 });
      let m = Math.round(w / 0.36);
      for (let i = 0; i < m; i++) {
        let q = ((i + 0.5) / m - 0.5) * w,
          L = 1.0 + R() * 0.16,
          j = (R() - 0.5) * 0.08;
        for (let s of [-1, 1]) f.tube([[q, y + 0.1, 0], [q + j, y - 0.1, s * 0.13], [q + j, y - L * 0.6, s * 0.2], [q + j * 2, y - L, s * 0.24]], [[0.1, 0.08], [0.13, 0.09], [0.17, 0.1], [0.2, 0.05]], { ...SW, n: 6, m: 8, uv: (u, v) => [(u * 0.5 + i * 0.13) % 1, 1 - v], w: (u, v) => v * 0.4 });
      }
    }
    b.off();
    f.off();
  };
  // わらぼっち
  let boti = (a, D, s) => {
    let [x, z] = spot(a, D);
    b.at(x, 0, z, 0, R() * 6, (R() - 0.5) * 0.08, s);
    lathe(b, 0, 0, 0, [[1.05, 0], [1.0, 0.5], [0.82, 1.1], [0.52, 1.6], [0.24, 1.92], [0.13, 2.05]], { ...SW, m: 22, kx: 3 });
    for (let k = 0; k < 22; k++) { let q = (k / 22) * TAU; b.clump([[sin(q) * 0.95, 0.42, cos(q) * 0.95], [sin(q) * 1.08, 0.18, cos(q) * 1.08], [sin(q + 0.05) * 1.2, -0.04, cos(q + 0.05) * 1.2]], [[0.15, 0.06], [0.15, 0.06], [0.03, 0.02]], { ...SW, n: 4, m: 6, out: () => [sin(q), 0, cos(q)] }); }
    for (let k = 0; k < 9; k++) { let q = (k / 9) * TAU; b.clump([[sin(q) * 0.06, 2.0, cos(q) * 0.06], [sin(q) * 0.2, 2.34, cos(q) * 0.2], [sin(q) * 0.42, 2.5, cos(q) * 0.42]], [[0.07, 0.05], [0.08, 0.05], [0.01, 0.01]], { ...SW, n: 5, m: 6, out: () => [sin(q), 0.2, cos(q)] }); }
    b.tube(Array.from({ length: 17 }, (_, j) => [sin((j / 16) * TAU) * 0.19, 1.98, cos((j / 16) * TAU) * 0.19]), 0.06, { r: tx.rope, ln: "#5c3818", st: [0.7, 0.5, 0.6], n: 22, m: 7 });
    b.off();
  };
  // かかし
  let kakashi = (a, D, s) => {
    let [x, z] = spot(a, D);
    b.at(x, 0, z, 0, a + PI + 0.2, 0.06, s);
    b.tube([[0, -0.2, 0], [0, 3.0, 0]], 0.07, { ...WD, n: 4, m: 8 });
    b.tube([[-1.15, 2.05, 0], [1.15, 2.1, 0]], 0.06, { ...WD, n: 4, m: 8 });
    b.ball(0, 2.66, 0, 0.34, 0.37, 0.33, { r: tx.face, ln: "#4c2c20", st: [0.76, 0.64, 0.7], n: 12, m: 18, uv: (u, v) => { let a = u * TAU, q = (1 - v) * PI; return cos(a) > 0 ? [0.5 + 0.48 * sin(q) * sin(a), 0.5 - 0.48 * cos(q)] : [0.02, 0.02]; } });
    lathe(b, 0, 2.86, 0, [[0.78, 0], [0.4, 0.24], [0, 0.44]], { ...SW, m: 26, kx: 4 });
    lathe(b, 0, 2.86, 0, [[0, 0.4], [0.4, 0.2], [0.76, -0.03]], { ...SW, m: 26, lw: 0 });
    for (let q of [0, 1]) b.surf(20, 5, (u, v) => { let e = u * TAU, r = lerp(0.2, 0.52, v) - q * 0.02; return [sin(e) * r, 2.28 - v * 1.3 - 0.06 * sin(u * 40) * v, cos(e) * r * 0.6]; }, { r: tx.cloth, ln: "#14203c", st: [0.55, 0.55, 0.78], wrap: !0, flip: !q, lw: q ? 0 : 1 });
    for (let e of [-1, 1]) b.surf(10, 4, (u, v) => { let q = u * TAU, r = 0.16 + 0.1 * v; return [e * (0.15 + v * 0.85), 2.08 + cos(q) * r - v * 0.12, sin(q) * r * 0.7]; }, { r: tx.cloth, ln: "#14203c", st: [0.55, 0.55, 0.78], wrap: !0, flip: e > 0, uv: (u, v) => [v, u] });
    for (let e of [-1, 1]) for (let k = 0; k < 5; k++) b.clump([[e * 1.0, 2.05, 0], [e * 1.2, 2.0 + (k - 2) * 0.06, 0], [e * 1.36, 1.94 + (k - 2) * 0.13, 0.02]], [[0.04, 0.03], [0.04, 0.03], [0.008, 0.008]], { ...SW, n: 4, m: 6, out: () => [0, 0, 1] });
    b.off();
  };
  // 柿の木
  let kakiTree = (a, D, s) => {
    let [x, z] = spot(a, D),
      P = (e, h, r) => [x + sin(e) * r * s, h * s, z + cos(e) * r * s];
    b.tube([P(0, -0.3, 0), P(1, 1.4, 0.2), P(2, 2.8, 0.1), P(3, 4.2, 0.4)], [[0.6 * s, 0.55 * s], [0.36 * s, 0.34 * s], [0.3 * s, 0.28 * s], [0.16 * s, 0.16 * s]], { ...BK, n: 18, m: 14, shape: (q) => { let k = 1 + 0.1 * sin(q * 5); return [cos(q) * k, sin(q) * k]; } });
    for (let k = 0; k < 9; k++) {
      let e = (k / 9) * TAU + R() * 0.4,
        h = 3.6 + R() * 1.9,
        r = 1.7 + R() * 1.2,
        T = [P(k, 2.4 + (k % 4) * 0.45, 0.14), P(e, h - 0.7, r * 0.45), P(e + 0.2, h, r * 0.8), P(e + 0.1, h + 0.24, r * 1.15)];
      b.tube(T, [[0.16 * s, 0.16 * s], [0.1 * s, 0.1 * s], [0.06 * s, 0.06 * s], [0.015, 0.015]], { ...BK, n: 12, m: 7 });
      for (let j = 0; j < 5; j++) {
        let q = 0.4 + (j / 5) * 0.62,
          [px, py, pz] = sampleRow(T, q),
          dx = (R() - 0.5) * 0.34 * s,
          dz = (R() - 0.5) * 0.34 * s,
          rr = (0.17 + R() * 0.05) * s;
        b.tube([[px, py, pz], [px + dx, py - 0.2 * s, pz + dz]], 0.018, { ...BK, n: 2, m: 5, lw: 0.5 });
        b.ball(px + dx, py - 0.2 * s - rr * 0.8, pz + dz, rr, rr * 0.84, rr, { r: tx.kaki, ln: "#5c1c10", st: [0.76, 0.5, 0.56], b: 0.2, n: 7, m: 11 });
        b.ball(px + dx, py - 0.2 * s - rr * 0.08, pz + dz, rr * 0.55, rr * 0.16, rr * 0.55, { r: tx.heta, ln: "#1c3820", st: [0.6, 0.66, 0.66], n: 4, m: 8, lw: 0.5 });
        if (j % 2) {
          let ya = R() * 6;
          f.surf(2, 5, (u, v) => { let w = (u - 0.5) * 0.36 * s * sin(PI * (0.08 + v * 0.9)); return [px + cos(ya) * w + sin(ya) * v * 0.3 * s, py - v * 0.42 * s, pz + sin(ya) * w - cos(ya) * v * 0.3 * s]; }, { r: tx.kleaf, ln: "#5c1c10", st: [0.7, 0.52, 0.6], lw: 0, uv: (u, v) => [0.5, v], w: (u, v) => v * 0.7 });
        }
      }
    }
  };
  // かやぶきの家
  let house = (a, D, s) => {
    let [x, z] = spot(a, D),
      e = a + PI;
    b.at(x, -0.2, z, 0, e, 0, s);
    beam(b, [[-4, 0.3, 0], [4, 0.3, 0]], 2.7, 0.36, { ...WD, up: [0, 0, 1] });
    beam(b, [[-3.6, 1.7, -0.3], [3.6, 1.7, -0.3]], 1.6, 2.0, { r: tx.wall, ln: "#3c2820", st: [0.62, 0.56, 0.66], up: [0, 0, 1], k: 0.1, uv: (u, v) => [u, v] });
    for (let i = 0; i < 4; i++) b.surf(1, 1, (u, v) => [(i - 2 + u * 0.92 + 0.04) * 1.6, 0.66 + v * 1.9, 1.33], { r: tx.shoji, ln: "#3c2018", st: [1, 0.86, 0.72], b: 1.35, uv: (u, v) => [u, 1 - v], lw: 0 });
    for (let i = 0; i <= 4; i++) beam(b, [[(i - 2) * 1.6, 0.4, 1.36], [(i - 2) * 1.6, 2.8, 1.36]], 0.09, 0.09, { ...WD, up: [0, 0, 1], m: 8 });
    for (let q of [-1, 1]) b.tube([[q * 3.9, 0.2, 2.3], [q * 3.9, 2.8, 2.3]], 0.1, { ...WD, n: 3, m: 8 });
    // 大屋根
    let roof = (u, v, d) => {
      let q = u * TAU,
        c = cos(q),
        i = sin(q),
        m = 1 / max(abs(c), abs(i)) ** 0.82,
        t = v ** 0.86;
      return [i * m * lerp(5.3, 2.4, t) * 0.92, 2.5 + 3.9 * t - 0.36 * sin(PI * v) + d, c * m * lerp(3.7, 0.24, t) * 0.92];
    };
    b.surf(44, 12, (u, v) => roof(u, v, 0), { r: tx.thatch, ln: "#3c2420", st: [0.62, 0.54, 0.64], wrap: !0, uv: (u, v) => [abs(((u * 4) % 1) * 2 - 1), 1 - v] });
    b.surf(44, 2, (u, v) => { let p = roof(u, 0, 0); return [p[0] * (1 - v * 0.14), 2.5 - 0.34 * sin(v * PI * 0.5) + v * 0.1, p[2] * (1 - v * 0.14)]; }, { r: tx.straw, ln: "#3c2420", st: [0.62, 0.5, 0.6], wrap: !0, flip: !0, uv: (u, v) => [(u * 6) % 1, v] });
    // 棟
    beam(b, [[-2.6, 6.4, 0], [2.6, 6.4, 0]], 0.42, 0.26, { ...SW, up: [0, 0, 1] });
    for (let i = 0; i < 6; i++) for (let q of [-1, 1]) b.tube([[(i - 2.5) * 0.9, 6.9, q * 0.3], [(i - 2.5) * 0.9, 6.3, -q * 0.3], [(i - 2.5) * 0.9, 5.8, -q * 0.62]], 0.075, { ...WD, n: 5, m: 7 });
    b.off();
  };
  // ちょうちんの柱
  let post = (a) => {
    let [x, z] = spot(a, SY_R + 0.7);
    b.at(x, 0, z, 0, a + PI, 0);
    b.tube([[0, -0.2, 0], [0, 2.75, 0]], [[0.075, 0.075], [0.06, 0.06]], { ...WD, n: 4, m: 8 });
    b.tube([[-0.42, 2.62, 0.1], [0, 2.68, 0.12], [0.42, 2.62, 0.1]], 0.045, { ...WD, n: 5, m: 7 });
    lathe(b, 0, 2.78, 0.1, [[0.46, 0], [0.24, 0.16], [0, 0.28]], { ...SW, m: 18, kx: 2 });
    b.off();
    f.at(x - sin(a) * 0.1, 2.12, z - cos(a) * 0.1, 0, a + PI, 0);
    f.surf(18, 10, (u, v) => { let e = u * TAU, r = 0.31 * (0.62 + 0.38 * sin(PI * v) ** 0.6) * (1 + 0.03 * cos(v * 9 * TAU)); return [sin(e) * r, (v - 0.5) * 0.78, cos(e) * r]; }, { wrap: !0, r: tx.cho, ln: "#5c2410", st: [1, 0.8, 0.68], b: 1.25, uv: (u, v) => [(u * 2 + 0.5) % 1, 1 - v], w: 0.06 });
    for (let s of [-1, 1]) f.ball(0, s * 0.41, 0, 0.2, 0.05, 0.2, { ...WD, n: 4, m: 10, w: 0.06 });
    f.off();
  };
  SY_ANG.slice(0, 8).forEach(post);
  // 月見のだんごと、すすき(正面)
  let [ox, oz] = [0, SY_R + 1.5];
  b.at(ox, 0, oz, 0, PI, 0);
  beam(b, [[-1.5, 0.62, 0], [1.5, 0.62, 0]], 0.62, 0.09, { ...WD, up: [0, 0, 1] });
  for (let q of [-1, 1]) beam(b, [[q * 1.15, -0.1, 0], [q * 1.15, 0.56, 0]], 0.09, 0.42, { ...WD, up: [0, 0, 1], m: 10 });
  beam(b, [[-0.45, 0.8, 0.02], [0.45, 0.8, 0.02]], 0.4, 0.12, { r: tx.ho, ln: "#5c3c28", st: [0.76, 0.62, 0.7], up: [0, 0, 1], k: 0.1 });
  for (let [n, y] of [[3, 1.02], [2, 1.23], [1, 1.43]]) for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) b.ball((i - (n - 1) / 2) * 0.25, y, (j - (n - 1) / 2) * 0.25, 0.135, 0.125, 0.135, { r: tx.dango, ln: "#7c5c50", st: [0.8, 0.74, 0.86], n: 8, m: 12, lw: 0.8 });
  lathe(b, -1.05, 0.7, 0, [[0.14, 0], [0.24, 0.14], [0.24, 0.3], [0.13, 0.48], [0.1, 0.56], [0.15, 0.62]], { r: tx.red, ln: "#4a0c18", st: [0.66, 0.46, 0.6], m: 16 });
  for (let k = 0; k < 3; k++) b.ball(0.95 + (k - 1) * 0.2, 0.84 + (k === 1 ? 0 : 0.0), (k % 2) * 0.16, 0.15, 0.13, 0.15, { r: tx.kaki, ln: "#5c1c10", st: [0.76, 0.5, 0.56], n: 8, m: 12 });
  b.off();
  // すすきの株
  let susuki = (x, z, s, n) => {
    for (let k = 0; k < n; k++) {
      let a = R() * TAU,
        l = (1.5 + R() * 1.1) * s,
        q = 0.3 + R() * 0.4,
        T = [[x, 0, z], [x + sin(a) * q * 0.3, l * 0.55, z + cos(a) * q * 0.3], [x + sin(a) * q, l, z + cos(a) * q]];
      f.tube(T, [[0.022, 0.022], [0.018, 0.018], [0.012, 0.012]], { r: tx.green, ln: "#1c3830", st: [0.6, 0.62, 0.66], n: 6, m: 5, lw: 0, w: (u, v) => v * v * 0.8 });
      let h = T[2],
        e = [sin(a + 0.4), cos(a + 0.4)];
      f.clump([[h[0], h[1] - 0.05, h[2]], [h[0] + e[0] * 0.16, h[1] + 0.26, h[2] + e[1] * 0.16], [h[0] + e[0] * 0.44, h[1] + 0.34, h[2] + e[1] * 0.44], [h[0] + e[0] * 0.66, h[1] + 0.12, h[2] + e[1] * 0.66]], [[0.03, 0.02], [0.1 * s, 0.05], [0.11 * s, 0.05], [0.01, 0.01]], { r: tx.ho, ln: "#8c6c50", st: [0.8, 0.7, 0.76], n: 8, m: 6, out: () => [0, 1, 0], lw: 0.5, w: 0.85 });
      f.surf(2, 6, (u, v) => { let w = (u - 0.5) * 0.07 * (1 - v), t = 1.1 * v; return [x + sin(a + 1) * t * 0.9 * s + cos(a + 1) * w, l * 0.62 * sin(v * 2.3), z + cos(a + 1) * t * 0.9 * s - sin(a + 1) * w]; }, { r: tx.green, ln: "#1c3830", st: [0.6, 0.62, 0.66], lw: 0, uv: (u, v) => [0.5, v], w: (u, v) => v * 0.6 });
    }
  };
  susuki(-1.05, oz, 0.8, 0);
  f.at(1.05, 0.95, oz, 0, 0, 0);
  f.off();
  for (let k = 0; k < 6; k++) {
    let a = (k / 6) * TAU,
      X0 = 1.05,
      T = [[X0, 1.2, oz], [X0 + sin(a) * 0.1, 1.9, oz + cos(a) * 0.1], [X0 + sin(a) * 0.4, 2.5 + (k % 2) * 0.2, oz + cos(a) * 0.4]];
    f.tube(T, 0.016, { r: tx.green, ln: "#1c3830", st: [0.6, 0.62, 0.66], n: 6, m: 5, lw: 0, w: (u, v) => v * 0.6 });
    f.clump([T[2], [T[2][0] + sin(a) * 0.12, T[2][1] + 0.2, T[2][2] + cos(a) * 0.12], [T[2][0] + sin(a) * 0.4, T[2][1] + 0.14, T[2][2] + cos(a) * 0.4]], [[0.03, 0.02], [0.09, 0.05], [0.01, 0.01]], { r: tx.ho, ln: "#8c6c50", st: [0.8, 0.7, 0.76], n: 6, m: 6, out: () => [0, 1, 0], lw: 0.5, w: 0.7 });
  }
  for (let i = 0; i < (qual ? 34 : 18); i++) {
    let a = ((i + R() * 0.7) / 34) * TAU;
    if (abs(wrapAng(a)) < 0.24 || SY_GAP(a)) continue;
    susuki(...spot(a, SY_R + 0.7 + R() * 1.3), 0.9 + R() * 0.3, 5);
  }
  // おきかた
  for (let [a, D, n, w] of [[0.95, 18.8, 2, 5], [-0.9, 19.2, 2, 5.4], [2.2, 18.8, 2, 5], [-2.05, 19, 2, 5], [2.86, 19.6, 1, 5.5]]) hasa(a, D, n, w);
  for (let [a, D, s] of [[0.38, 18.6, 1.2], [0.5, 20.6, 1.1], [-0.34, 19.2, 1.25], [1.5, 18.4, 1.1], [1.64, 20.2, 1.2], [-1.42, 18.6, 1.15], [-1.58, 20.4, 1.1], [-2.66, 19, 1.2], [2.56, 21, 1.1], [-0.2, 23.5, 1.2]]) boti(a, D, s);
  kakashi(0.24, 21.5, 1.15);
  kakashi(-1.24, 21, 1.1);
  kakashi(3.1, 20.5, 1.1);
  kakiTree(-0.6, 21.6, 1.3);
  kakiTree(1.96, 22.4, 1.2);
  (qual || 0) && kakiTree(-2.36, 22.6, 1.25);
  house(0.72, 29, 1.15);
  house(-1.78, 30, 1.2);
  house(2.92, 31, 1.1);
  for (let i = 0; i < 40; i++) {
    let a = ((i + R() * 0.8) / 40) * TAU,
      D = SY_R + 0.1 + R() * 0.6;
    if (abs(wrapAng(a)) < 0.15) continue;
    rock(b, R, sin(a) * D, -0.08, cos(a) * D, 0.2 + R() * 0.32, 0.62 + R() * 0.3, tx.rock, { f: RK, n: 8, m: 12 });
  }
  let map = at.texture();
  mat.t.map = cloth.t.map = map;
  addMesh(b, mat, root);
  addMesh(f, cloth, root);
  cloth.gu.uWv.value.set(0.09, 0.09);
  // 小狸の囃子方: 三組にわけて、かわるがわる跳ねる
  let hay = [0, 1, 2].map((k) => {
    let q = new Builder(),
      n = 0;
    for (let i = 0; i < 24; i++) {
      if (i % 3 !== k) continue;
      let a = 0.36 + (i / 24) * (TAU - 0.72) + (R() - 0.5) * 0.08;
      if (SY_GAP(a)) a += 0.14;
      let D = SY_R + 1.5 + (i % 2) * 0.7;
      koTanuki(q, tx, sin(a) * D, cos(a) * D, a + PI + (R() - 0.5) * 0.4, 0.62 + R() * 0.2, R);
      n++;
    }
    let g = node(root);
    addMesh(q, mat, g, { shadow: !1 });
    return g;
  });
  // 黄金の稲
  let N = qual > 1 ? 3600 : qual ? 2500 : 1300,
    G = new InstancedGeometry(),
    P = [],
    U = [],
    I = [];
  for (let q of [0.3, 1.9]) {
    let n = P.length / 3;
    for (let y of [0, 0.5, 1]) for (let x of [-0.5, 0.5]) (P.push(x * cos(q), y, x * sin(q)), U.push(x + 0.5, y));
    for (let y = 0; y < 2; y++) I.push(n + y * 2, n + y * 2 + 1, n + y * 2 + 2, n + y * 2 + 1, n + y * 2 + 3, n + y * 2 + 2);
  }
  G.setAttribute("position", new Float32Attr(P, 3));
  G.setAttribute("uv", new Float32Attr(U, 2));
  G.setIndex(I);
  let O = [];
  for (let t = 0; O.length < N && t < N * 8; t++) {
    let a = R() * TAU,
      D = 20.5 + R() ** 1.3 * 22;
    // 田のあぜ道
    if (abs(((a * 3.2) % 1) - 0.5) < 0.05 || abs((D % 6.4) - 3.2) < 0.45) continue;
    if ([0.72, -1.78, 2.92].some((q) => abs(wrapAng(a - q)) < 0.3 && D > 22)) continue;
    O.push([D, a]);
  }
  O.sort((x, y) => y[0] - x[0]);
  let of = new Float32Array(O.length * 4),
    pk = new Float32Array(O.length);
  O.forEach(([D, a], i) => {
    let v = (D - SY_R) / 34;
    of.set([sin(a) * D, cos(a) * D, R() * 6.28, 1.15 + R() * 0.45], i * 4);
    pk[i] = ((R() * 4) | 0) + 0;
  });
  G.setAttribute("off", new InstancedAttr(of, 4));
  G.setAttribute("pk", new InstancedAttr(pk, 1));
  G.instanceCount = O.length;
  let field = new Mesh(
    G,
    new ShaderMaterial({
      side: DoubleSide,
      alphaToCoverage: !0,
      uniforms: { uT, map: uni(inahoTex(R)), uFog: uni(col("#e8c888")), uMn: sky.uSun },
      vertexShader: `attribute vec4 off; attribute float pk; uniform float uT; varying vec2 vUv; varying vec3 vW; varying float vD, vG, vT; ${GLSL_NOISE} void main(){ vUv = vec2((uv.x + floor(pk)) * 0.25, uv.y); vT = 0.8 + 0.34 * fract(off.z * 7.3); float c = cos(off.z), s = sin(off.z), h = off.w, r = length(off.xy); vec3 p = position; p.xz = vec2(p.x * c - p.z * s, p.x * s + p.z * c) * h * 0.95; p.y *= h * 1.1; float g = smoothstep(0.25, 0.75, vn(off.xy * 0.1 - vec2(uT * 0.8, uT * 0.3))), k = uv.y * uv.y; p.x += (0.05 + 0.4 * g + 0.05 * sin(uT * 2.6 + off.z * 4.0)) * k * h * 0.5; p.xz += off.xy; float v = (r - ${(SY_R - 0.2).toFixed(2)}) / 34.0; p.y += 1.1 * v * v - 0.05; vG = g; vW = p; vec4 m = viewMatrix * vec4(p, 1.0); vD = -m.z; gl_Position = projectionMatrix * m; }`,
      fragmentShader: `uniform sampler2D map; uniform vec3 uFog, uMn; varying vec2 vUv; varying vec3 vW; varying float vD, vG, vT; void main(){ vec4 t = texture2D(map, vUv); float al = clamp((t.a - 0.42) / max(fwidth(t.a), 0.02) + 0.5, 0.0, 1.0); if (al < 0.1) discard; if (vD < 7.0) { vec2 q = floor(mod(gl_FragCoord.xy, 4.0)); float b = mod(q.x * 7.0 + q.y * 5.0 + q.x * q.y * 3.0, 16.0) / 16.0 + 0.03; if (b > smoothstep(4.0, 7.0, vD)) discard; } vec3 v = normalize(vW - cameraPosition), a = pow(t.rgb, vec3(2.2)); float back = pow(max(dot(v, uMn), 0.0), 4.0), y = vUv.y; vec3 c = a * mix(vec3(0.72, 0.78, 0.74), vec3(1.5, 1.4, 1.2), smoothstep(0.2, 0.8, y)) * (0.74 + 0.5 * vG) * vT; c += a * vec3(1.0, 0.8, 0.4) * back * 0.8; c = mix(c, uFog * 0.6, smoothstep(26.0, 80.0, vD) * 0.6); gl_FragColor = vec4(c, al);${GLSL_CS}}`,
    }),
  );
  field.frustumCulled = !1;
  root.add(field);
  // 野をはうもや
  let mist = new Mesh(
    new RingGeometry(16, 70, 64, 6),
    shaderMat(
      "varying vec3 vP; void main(){ vP = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }",
      `uniform float uT; varying vec3 vP; ${GLSL_NOISE} void main(){ vec2 p = vP.xz; float d = length(p), n = fbm(p * 0.1 + vec2(uT * 0.04, 0.0) + fbm(p * 0.22) * 0.8); float a = smoothstep(0.44, 0.64, n) * smoothstep(19.0, 27.0, d) * smoothstep(68.0, 40.0, d) * 0.4 * smoothstep(5.0, 13.0, distance(cameraPosition, vP)); gl_FragColor = vec4(mix(vec3(0.42, 0.66, 0.6), vec3(0.96, 0.82, 0.54), smoothstep(0.5, 0.72, n)) * a, a); `,
      { uT },
      { transparent: !0, depthWrite: !1, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlpha },
    ),
  );
  mist.rotation.x = -PI / 2;
  mist.position.y = 1.5;
  mist.renderOrder = 2;
  root.add(mist);
  let hop = [0, 0, 0],
    kk = 0;
  return {
    sky,
    ...lights,
    fog: ["#a8b888", 44, 230],
    S: ink,
    dust: "#d0b48c",
    ember: "#ffc860",
    kick() {},
    /** 腹つづみに、合いの手 */
    pon(v = 1) {
      hop[kk++ % 3] = v;
    },
    update(dt, t) {
      uT.value = t;
      ink.uTm.value = t;
      hay.forEach((g, i) => {
        hop[i] = max(0, hop[i] - dt * 2.6);
        let h = hop[i] ? 0.5 * sin(PI * (1 - hop[i])) : 0,
          q = abs(sin(t * 2.5 + i * 2.1));
        g.position.y = h + 0.1 * q * q;
        g.scale.y = 1 - 0.07 * (1 - q) + 0.05 * h;
      });
      if (this.fx && rnd() < dt * 3) {
        // 柿の葉
        let a = rnd() * TAU,
          r = 5 + rnd() * 14;
        this.fx.dot({ x: sin(a) * r, y: 5 + rnd() * 3, z: cos(a) * r, vx: 0.5 + rnd(), vy: -0.7 - rnd() * 0.4, vz: (rnd() - 0.5), dr: 0, r0: 0.13 + rnd() * 0.06, r1: 0.1, life: 7, k: 6, vr: 2.5, c: ["#ff8a3c", "#ffc04a", "#e85a34"][(rnd() * 3) | 0] });
      }
    },
  };
}
