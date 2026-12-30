/* 鳳凰の舞台「火の山」: 溶岩の海にうかぶ、六角の柱の岩場。夜の火口に、月がのぼる */
var KZ_R = ARENA_R + 1.5,
  KZ_H = 0.86, // 六角の大きさ
  kzHex = (R, f) => {
    // 六角の目。f(x, z, i, j)
    let w = KZ_H * sqrt(3),
      n = Math.ceil(R / w) + 2;
    for (let j = -n * 2; j <= n * 2; j++) for (let i = -n; i <= n; i++) f((i + (j & 1) * 0.5) * w, j * KZ_H * 1.5, i, j);
  };
/** 岩場: 六角の柱の頭がならぶ。ふちに近いほど、目地に火がのぞく */
function kazanMap(S, R) {
  let [c, g] = canvas2(S),
    k = S / (KZ_R * 2),
    X = (v) => (v + KZ_R) * k,
    o = k / 135;
  g.fillStyle = "#1c1a34";
  g.fillRect(0, 0, S, S);
  let hex = (x, y, r) => {
    g.beginPath();
    for (let q = 0; q < 6; q++) { let a = (q / 6) * TAU + PI / 6; g.lineTo(X(x + cos(a) * r), X(y + sin(a) * r)); }
    g.closePath();
  };
  kzHex(KZ_R, (x, y) => {
    let d = hypot(x, y);
    if (d > KZ_R + 1.2) return;
    let e = smooth((d - 8.5) / 6),
      hot = R() < e * 0.62;
    // 目地
    hex(x, y, KZ_H * 1.02);
    line(g, hot ? "#ff7a24" : "#14122a", (hot ? 9 : 10) * o);
    if (hot) { hex(x, y, KZ_H * 1.0); line(g, "#ffd870", 3 * o); }
    let C = ["#5e678c", "#6a7294", "#535c82", "#767c98", "#5a5f86"][(R() * 5) | 0],
      s = R() * 6;
    hex(x, y, KZ_H * 0.93);
    g.fillStyle = lgrad(g, X(x - sin(s) * KZ_H), X(y - cos(s) * KZ_H), X(x + sin(s) * KZ_H), X(y + cos(s) * KZ_H), 0, mixHex(C, "#c8d0f0", 0.24), 0.5, C, 1, mixHex(C, "#1c1c3c", 0.36));
    g.fill();
    g.save();
    g.clip();
    for (let i = 0; i < 9; i++) { let a = R() * 6, q = R() * KZ_H * 0.7, u = X(x + cos(a) * q), v = X(y + sin(a) * q); g.fillStyle = ["#343a5c60", "#a0a8c840", "#2c2c4c50"][i % 3]; g.beginPath(); g.ellipse(u, v, (5 + R() * 20) * o, (4 + R() * 12) * o, R() * 3, 0, 7); g.fill(); }
    for (let i = 0; i < 3; i++) { let a = R() * 6, u = X(x + (R() - 0.5) * KZ_H), v = X(y + (R() - 0.5) * KZ_H), l = (30 + R() * 50) * o; taper(g, [[u, v], [u + cos(a) * l * 0.5, v + sin(a) * l * 0.5], [u + cos(a + 0.3) * l, v + sin(a + 0.3) * l]], 5 * o, i % 2 ? "#b8c0e050" : "#262a4a70"); }
    g.restore();
    // 上がわのふちに、月の光
    hex(x, y, KZ_H * 0.9);
    line(g, hot ? "#ff9c5c50" : "#a8b4e438", 3 * o);
    R() < 0.16 && cracks(g, R, X(x), X(y), R() * 6, 60 * o, 3 * o, hot ? "#ff8a34" : "#1c1c38", hot ? "#ff5a1450" : "#a8b0d850");
  });
  // 灰のたまり
  for (let i = 0; i < 90; i++) {
    let a = R() * TAU,
      d = sqrt(R()) * KZ_R,
      x = X(cos(a) * d),
      y = X(sin(a) * d),
      r = (30 + R() * 120) * o,
      G = g.createRadialGradient(x, y, 2, x, y, r);
    G.addColorStop(0, ["#a49cb0", "#2c2848"][i % 2] + "50");
    G.addColorStop(1, ["#a49cb0", "#2c2848"][i % 2] + "00");
    g.fillStyle = G;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // まん中に、つばさをひろげた鳥の紋。古い火で焼きつけられている
  let ink = "#e8a04c70",
    P = (x, y) => [X(x), X(y)];
  for (let s of [-1, 1]) {
    for (let q = 0; q < 7; q++) { let a = 0.25 + q * 0.2, r = 4.3 - q * 0.28; taper(g, [P(s * 0.25, -0.2 + q * 0.1), P(s * sin(a) * r * 0.55, -0.4 - cos(a) * r * 0.62 + q * 0.12), P(s * sin(a) * r, 0.2 - cos(a) * r)], (v) => 26 * o * (1 - v * 0.8), ink); }
    for (let q = 0; q < 3; q++) taper(g, [P(s * 0.08 * q, 0.7), P(s * (0.35 + q * 0.4), 2.2), P(s * (0.2 + q * 0.8), 3.6 - q * 0.4), P(s * (0.7 + q * 0.8), 4.1 - q * 0.5)], (v) => 22 * o * (1 - v * 0.7), ink);
  }
  taper(g, [P(0, 1), P(0.1, 0), P(-0.1, -1), P(0.25, -1.7), P(0.6, -1.6)], (v) => 60 * o * (1 - v * 0.8), ink);
  g.beginPath();
  g.arc(X(0), X(0), 5 * k, 0, 7);
  line(g, "#e8a04c50", 11 * o);
  g.beginPath();
  g.arc(X(0), X(0), 5.25 * k, 0, 7);
  line(g, "#e8a04c40", 4 * o);
  let v = g.createRadialGradient(S / 2, S / 2, S * 0.3, S / 2, S / 2, S * 0.5);
  v.addColorStop(0, "#ff5a2000");
  v.addColorStop(1, "#ff4a1440");
  g.fillStyle = v;
  g.fillRect(0, 0, S, S);
  return canvasTex(c, { an: 16 });
}
/** 遠景: 火口のふちと、火をふく峰、けむり */
function kazanPanorama(root, width, fl) {
  panorama(
    root,
    width,
    -9,
    48,
    (g, W, H, X, Y, D) => {
      let near = (m, f) => { for (let _ of [0, W, -W]) (g.save(), g.translate(_, 0), f(X(m)), g.restore()); },
        // ぎざぎざの稜線。火のあかりが下からさす
        ridge = (sd, y, amp, lit, sh, glow) => {
          let B = rng(sd),
            ph = [B() * 6, B() * 6, B() * 6],
            f = (d) => { let q = (d / 360) * TAU; return y + amp * (0.5 * sin(q * 3 + ph[0]) + 0.3 * sin(q * 7 + ph[1]) + 0.18 * abs(sin(q * 17 + ph[2])) + 0.14 * abs(sin(q * 41 + ph[0]))); };
          g.beginPath();
          g.moveTo(0, H);
          for (let d = 0; d <= 360; d += 0.5) g.lineTo(d * D, Y(f(d)));
          g.lineTo(W, H);
          g.closePath();
          g.fillStyle = lgrad(g, 0, Y(y + amp), 0, Y(-5), 0, lit, 0.5, sh, 1, glow);
          g.fill();
          g.save();
          g.clip();
          for (let i = 0; i < 330; i++) { let d = B() * 360, x = d * D, y0 = Y(f(d)), l = D * (2 + B() * 9), s = (B() - 0.4) * 5 * D; taper(g, [[x, y0], [x + s * 0.4, y0 + l * 0.5], [x + s, y0 + l]], D * (0.3 + B() * 1.1), i % 3 ? "#120c2470" : mixHex(lit, "#a8a0e8", 0.4) + "60"); }
          g.restore();
        },
        // 火をふく峰
        peak = (m, top, w, lit, sh, sd, on) =>
          near(m, (x) => {
            let B = rng(sd),
              y0 = Y(top),
              y1 = Y(-7),
              cw = w * 0.13 * D,
              E = (s, f) => [x + s * (cw + (w * D - cw) * f ** 1.55), lerp(y0, y1, f)];
            // けむり
            if (on) {
              for (let i = 0; i < 26; i++) {
                let f = i / 25,
                  px = x + D * (f * 22 + sin(f * 9) * 1.6),
                  py = y0 - D * (1 + f * 17),
                  r = D * (1.6 + f * 6);
                for (let [dx, dy, c] of [[0, 0, "#1c1634"], [-0.2, 0.2, mixHex("#7c3448", "#2c2048", f)], [-0.34, 0.42, mixHex("#ff8a4c", "#4c3058", min(1, f * 1.5))]]) {
                  g.fillStyle = c + (dx ? "78" : "c8");
                  g.beginPath();
                  g.ellipse(px + dx * r, py + dy * r, r * (dx ? 0.72 : 1), r * (dx ? 0.62 : 0.86), 0, 0, 7);
                  g.fill();
                }
              }
              let G = g.createRadialGradient(x, y0, 1, x, y0, D * 11);
              G.addColorStop(0, "#ffc060d0");
              G.addColorStop(0.3, "#ff6a2460");
              G.addColorStop(1, "#ff3a1400");
              g.fillStyle = G;
              g.fillRect(x - D * 11, y0 - D * 11, D * 22, D * 22);
            }
            g.beginPath();
            for (let f = 0; f <= 1.001; f += 0.05) g.lineTo(...E(-1, f));
            for (let f = 1; f >= -0.001; f -= 0.05) g.lineTo(...E(1, max(0, f)));
            g.quadraticCurveTo(x, y0 + D * 0.8, x - cw, y0);
            g.closePath();
            g.fillStyle = lgrad(g, x - w * D * 0.6, 0, x + w * D * 0.6, 0, 0, lit, 0.45, sh, 1, mixHex(sh, "#0c0820", 0.4));
            g.fill();
            g.save();
            g.clip();
            for (let i = 0; i < 60; i++) { let s = (B() - 0.5) * 1.8, f = B() * 0.5, p = E(s, f), q = E(s * 1.08, f + 0.1 + B() * 0.22); taper(g, [p, [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2 + D * 0.3], q], D * (0.3 + B() * 1), i % 3 ? "#100a2060" : mixHex(lit, "#a8a0f0", 0.4) + "50"); }
            // 溶岩のすじ
            if (on) for (let i = 0; i < 6; i++) {
              let s = (i - 2.5) / 3.4 + (B() - 0.5) * 0.2,
                L = [],
                e = 0.35 + B() * 0.55;
              for (let j = 0; j <= 9; j++) { let f = (j / 9) * e, p = E(s * (1 + 0.1 * sin(j * 1.7 + i)), f); L.push(p); }
              for (let [ww, c] of [[2.4, "#ff3c1450"], [1.1, "#ff6a1c"], [0.5, "#ffd060"]]) taper(g, L, (v) => D * ww * (1 - v * 0.75), c);
            }
            g.restore();
          });
      peak(38, 21, 24, "#4c4484", "#241c4c", 5, 1);
      ridge(3, 7, 7, "#54488c", "#2c2458", "#b8485c");
      fadeDown(g, W, Y(9), Y(-3), "#e8603c", 0.5);
      peak(-62, 15, 16, "#3c3470", "#1c1640", 7, 1);
      peak(142, 17, 19, "#3c3470", "#1c1640", 9, 1);
      ridge(9, 3.5, 6, "#342c64", "#1a143c", "#a03848");
      fadeDown(g, W, Y(4), Y(-5), "#ff6a34", 0.62);
      ridge(15, 0.5, 4.4, "#1e183c", "#140e2a", "#7c2434");
      fadeDown(g, W, Y(0), Y(-8), "#ff8a3c", 0.7);
    },
    { fl },
  );
}
function stageKazan(root, qual) {
  let R = rng(211),
    ink = inkUniforms({ sun: 1, rim: "#ff9a50", rimK: 0.95, line: 0.018 }),
    uT = uni(0),
    uK = uni(0),
    sky = makeSky(root, {
      top: "#0a1040",
      mid: "#33307c",
      low: "#f0784c",
      sun: [-0.42, 0.42, 1],
      sunC: "#f4f8ff",
      sunR: 0.085,
      moon: 1,
      glow: "#5c7ce8",
      gk: 0.6,
      cloud: "#a85c84",
      cloud2: "#241c54",
      ck: 0.75,
      star: 1,
      starR: 0.17,
      speed: 0.016,
    }),
    lights = makeLights(root, { sunC: "#dfe4ff", sunI: 2.35, pos: [-9, 15, 6], hs: "#8c9cf0", hg: "#e0603c", hi: 1.75 }, qual);
  kazanPanorama(root, qual > 1 ? 8192 : 4096, sky.uFl);
  makeGround(root, {
    r: KZ_R,
    map: kazanMap(qual > 1 ? 4096 : 2048, R),
    tile: yamaTile(R),
    ts: 3,
    tk: 0.3,
    uni: { uT, uK },
    pars: "uniform float uT, uK;",
    // 目地の火は、息をするように明るむ
    post: `{ vec3 d = diffuseColor.rgb; float h = smoothstep(0.12, 0.42, d.r - d.b), n = vn(vWp.xz * 0.35 + vec2(uT * 0.12, -uT * 0.16)); gl_FragColor.rgb += h * d * (0.35 + 1.5 * smoothstep(0.35, 0.8, n) + uK * 1.2); }`,
  });
  let at = new Atlas(2048),
    tx = {
      rock: rockTex(at, R, { top: "#8088b4", mid: "#4c5080", low: "#5c2c40", dk: "#14122c", hi: "#c8d0f8" }, 400, 400),
      // 柱: 上は月あかり、下は溶岩の照りかえし
      col: at.add(300, 500, (g, w, h) => {
        fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#8890bc", 0.1, "#5c628c", 0.5, "#403c64", 0.8, "#7c3444", 1, "#ff7a34"));
        for (let k = 0; k < 90; k++) { let x = R() * w, y = R() * h, l = 40 + R() * 160; taper(g, [[x, y], [x + (R() - 0.5) * 9, y + l * 0.5], [x + (R() - 0.5) * 14, y + l]], 3 + R() * 9, ["#14122c60", "#a8b0e040", "#2c285060"][k % 3]); }
        for (let k = 0; k < 9; k++) { let y = h * (0.12 + R() * 0.8); taper(g, [[0, y], [w / 2, y + (R() - 0.5) * 16], [w, y + (R() - 0.5) * 12]], 4, "#14122c90"); }
      }),
      top: at.add(200, 200, (g, w, h) => {
        fillAll(g, w, h, lgrad(g, 0, 0, w, h, 0, "#a0a8d4", 0.5, "#747cac", 1, "#565c8c"));
        specks(g, R, w, h, 160, "#3c406c60", 3, 14);
        specks(g, R, w, h, 90, "#d0d8f850", 2, 8);
        for (let k = 0; k < 3; k++) cracks(g, R, R() * w, R() * h, R() * 6, 90, 4, "#24244890", "#d0d8f860");
      }),
      cliff: at.add(500, 500, (g, w, h) => {
        fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#6068a0", 0.45, "#342e60", 0.8, "#74304c", 1, "#ff7434"));
        for (let k = 0; k < 130; k++) { let x = R() * w, y = R() * h, l = 60 + R() * 200; taper(g, [[x, y], [x + (R() - 0.5) * 30, y + l * 0.5], [x + (R() - 0.5) * 46, y + l]], 5 + R() * 20, ["#120e2870", "#98a0dc48", "#241c4870"][k % 3]); }
        for (let k = 0; k < 14; k++) cracks(g, R, R() * w, R() * h, 1.2 + R() * 0.7, 160, 5, "#100c24", "#98a0dc60");
        for (let k = 0; k < 6; k++) cracks(g, R, R() * w, h * (0.5 + R() * 0.4), 1.4 + R() * 0.5, 110, 6, "#ffb040", "#ff5a1c90");
      }),
      red: woodTex(at, R, "#a8302c", { hi: "#ec6c4c", dk: "#48101c" }),
      old: woodTex(at, R, "#4c3c4c", { hi: "#8c7484", dk: "#1c1424" }),
      stone: rockTex(at, R, { top: "#a8a8bc", mid: "#74748c", low: "#544464", dk: "#24203c", hi: "#e0e0f0" }, 260, 260),
      rope: ropeTex(at, R),
      paper: paperTex(at),
      gold: goldTex(at),
      bark: barkTex(at, R, { c: "#342838", hi: "#6c5868", dk: "#120c18" }),
      hot: at.ramp(0, "#ff5a14", 0.5, "#ffb038", 1, "#fff4b0"),
    },
    mat = inkMat(ink, null),
    cloth = inkMat(ink, null, { side: DoubleSide }),
    b = new Builder(),
    f = new Builder(),
    RK = { ln: "#0c0a20", st: [0.56, 0.5, 0.76] },
    spot = (a, D) => [sin(a) * D, cos(a) * D],
    hexCol = (x, y0, y1, z, r, tw = 0, lean = 0) => {
      let ring = (y, q) => (u) => { let a = u * TAU + tw, c = cos(PI / 6) / cos((((u * 6) % 1) - 0.5) * (PI / 3)); return [x + cos(a) * r * c * q + lean * (y - y0), y, z + sin(a) * r * c * q]; },
        A = ring(y0, 1.02),
        B = ring(y1 - 0.06, 1),
        C = ring(y1, 0.93);
      b.surf(24, 3, (u, v) => (v < 0.5 ? A(u).map((p, i) => lerp(p, B(u)[i], v * 3)) : v < 0.8 ? B(u) : C(u)), { r: tx.col, ...RK, wrap: !0, flip: !0, uv: (u, v) => [abs(((u * 2) % 2) - 1), v < 0.5 ? 1 - v * 3 : v < 0.8 ? 0.04 : 0] });
      b.surf(24, 1, (u, v) => { let p = C(u); return [lerp(x + lean * (y1 - y0), p[0], v), y1, lerp(z, p[2], v)]; }, { r: tx.top, ...RK, wrap: !0, lw: 0, uv: (u, v) => [0.5 + 0.5 * v * cos(u * TAU), 0.5 + 0.5 * v * sin(u * TAU)] });
    };
  // 岩場のふち: 高さのちがう六角の柱
  let RR = KZ_R + 5.4;
  kzHex(RR, (x, z) => {
    let d = hypot(x, z),
      a = Math.atan2(x, z);
    if (d < KZ_R - 0.5 || d > RR) return;
    let q = (d - KZ_R) / 5.4,
      back = abs(wrapAng(a)) < 0.5, // 正面は、火口が見えるようにあける
      h = (0.12 + 0.7 * q + 1.5 * q * (0.5 + 0.5 * sin(a * 5.3 + 2) * cos(a * 3.1)) + R() * 0.7) * (back ? 0.45 : 1),
      sink = R() < q * 0.75;
    if (sink && d > KZ_R + 0.9) return;
    (qual || q < 0.5) && hexCol(x, -2.4, d < KZ_R + 0.5 ? 0.08 + R() * 0.22 : h, z, KZ_H * 0.98, PI / 6);
  });
  // 高い柱のむれ
  for (let [a, D, n, h] of [[0.86, 20, 9, 7], [-0.92, 20.5, 10, 8.4], [1.5, 21, 9, 6], [-1.62, 21, 8, 5.4], [2.2, 21, 9, 7.6], [-2.3, 21.4, 9, 6.6], [2.95, 22, 8, 5], [-2.9, 23, 6, 4]]) {
    let [x, z] = spot(a, D);
    for (let k = 0; k < (qual ? n : 5); k++) {
      let q = k * 2.4,
        r = 1.15 * sqrt(k);
      hexCol(x + cos(q) * r, -2.4, h * (1 - 0.075 * k) * (0.8 + R() * 0.3), z + sin(q) * r, 0.92, R(), (R() - 0.5) * 0.05);
    }
  }
  for (let [a, D, s, h] of [[1.15, 40, 9, 17], [1.9, 42, 10, 21], [2.6, 44, 9, 14], [-1.2, 41, 9, 19], [-1.95, 42, 10, 16], [-2.7, 44, 9, 20], [3.1, 46, 8, 11]]) {
    let [x, z] = spot(a, D);
    rock(b, R, x, -3, z, s, h / s, tx.cliff, { f: RK, n: 16, m: 22, k: 15 });
  }
  // 溶岩の中の岩
  for (let i = 0; i < (qual ? 26 : 12); i++) { let a = R() * TAU, D = 23 + R() * 13; rock(b, R, sin(a) * D, -1.5, cos(a) * D, 0.8 + R() * 1.9, 0.6 + R() * 0.8, tx.rock, { f: RK, n: 9, m: 13 }); }
  // 火の鳥居: 岩場のむこう、正面
  let W = { r: tx.red, ln: "#24081c", st: [0.7, 0.42, 0.58] },
    O = { r: tx.old, ln: "#100818", st: [0.56, 0.5, 0.68] },
    G = { r: tx.gold, ln: "#4c2410", st: [0.8, 0.6, 0.5], g: -1 },
    torii = (a, D, s, y = -1.6) => {
      let [x, z] = spot(a, D);
      b.at(x, y, z, 0, a + PI, 0, s);
      for (let k of [-1, 1]) {
        b.tube([[k * 2.3, -0.4, 0], [k * 2.2, 2.4, 0], [k * 2.08, 5.1, 0]], [[0.3, 0.3], [0.27, 0.27], [0.24, 0.24]], { ...W, n: 6, m: 14 });
        b.tube([[k * 2.3, -0.5, 0], [k * 2.28, 0.5, 0]], 0.38, { ...O, n: 2, m: 14 });
      }
      beam(b, [[-3.4, 5.5, 0], [0, 5.12, 0], [3.4, 5.5, 0]], 0.28, 0.3, { ...W, k: 0.05 });
      beam(b, [[-3.65, 5.92, 0], [0, 5.48, 0], [3.65, 5.92, 0]], 0.34, 0.17, { ...O, k: 0.05 });
      beam(b, [[-2.9, 4.05, 0], [2.9, 4.05, 0]], 0.17, 0.24, { ...W });
      b.plate([-0.42, 4.25, 0.42, 4.25, 0.46, 5.1, -0.46, 5.1], 0.14, { ...G, bulge: 0.2 });
      b.off();
      let q = (u) => { let v = (u - 0.5) * 4.1 * s; return [x + cos(a + PI) * v, y + (3.6 - 0.62 * (1 - (2 * u - 1) ** 2)) * s, z - sin(a + PI) * v]; };
      f.tube([q(0), q(0.25), q(0.5), q(0.75), q(1)], [[0.07, 0.07], [0.17, 0.17], [0.23, 0.23], [0.17, 0.17], [0.07, 0.07]].map((r) => r.map((v) => v * s)), { r: tx.rope, ln: "#4a2c18", st: [0.7, 0.56, 0.62], n: 18, m: 9, uv: (u, v) => [u, (v * 4) % 1] });
      for (let u of [0.2, 0.4, 0.6, 0.8]) { let [X, Y, Z] = q(u); shide(f, X, Y - 0.14 * s, Z, 0.95 * s, a + PI, { r: tx.paper }); }
    };
  torii(0, 23, 1.7, -1.9);
  torii(2.56, 19.6, 0.9, -0.6);
  // 石の火皿
  let FP = [0.62, -0.62, 1.24, -1.24, 1.86, -1.86, 2.9, -2.45].map((a) => {
    let [x, z] = spot(a, KZ_R + 0.75),
      S = { r: tx.stone, ln: "#14102c", st: [0.58, 0.52, 0.72] };
    b.at(x, 0, z, 0, a, 0, 1);
    lathe(b, 0, 0, 0, [[0.5, -0.4], [0.52, 0.2], [0.42, 0.34], [0.22, 0.5], [0.18, 1.1], [0.26, 1.3], [0.56, 1.5], [0.66, 1.74], [0.58, 1.8], [0.5, 1.66], [0.02, 1.6]], { ...S, m: 18 });
    b.ball(0, 1.62, 0, 0.46, 0.14, 0.46, { r: tx.hot, ln: "#ff7a24", lw: 0, n: 6, m: 14, b: 1 });
    b.off();
    return [x, z];
  });
  // 焼けた木
  for (let [a, D, s] of [[1.52, 17.3, 1.2], [-1.5, 17.6, 1.35], [2.2, 17.4, 1.05], [-2.1, 17.5, 1.1]]) {
    let [x, z] = spot(a, D),
      T = { r: tx.bark, ln: "#08040c", st: [0.5, 0.44, 0.66] },
      br = (p, d, L, r, n) => {
        let q = [p[0] + d[0] * L, p[1] + d[1] * L, p[2] + d[2] * L],
          m = [(p[0] + q[0]) / 2 + (R() - 0.5) * L * 0.25, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2 + (R() - 0.5) * L * 0.25];
        b.tube([p, m, q], [[r, r], [r * 0.78, r * 0.78], [n ? r * 0.55 : 0.01, n ? r * 0.55 : 0.01]], { ...T, n: 5, m: 8 });
        if (n) for (let k = 0; k < 2 + (R() < 0.4); k++) { let a = R() * TAU, e = [d[0] * 0.7 + cos(a) * 0.65, d[1] * 0.7 + 0.25 + R() * 0.2, d[2] * 0.7 + sin(a) * 0.65], l = hypot(...e); br(q, e.map((v) => v / l), L * (0.62 + R() * 0.16), r * 0.55, n - 1); }
      };
    br([x, -0.6, z], [(R() - 0.5) * 0.3, 0.98, (R() - 0.5) * 0.3], 1.7 * s, 0.24 * s, qual ? 3 : 2);
  }
  let map = at.texture();
  mat.t.map = cloth.t.map = map;
  addMesh(b, mat, root);
  addMesh(f, cloth, root, { line: !1 });
  cloth.gu.uWv.value.set(0.16, 0.24);
  // 溶岩の海
  let VS = "varying vec3 vP; varying vec2 v; void main(){ v = uv; vP = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }",
    LAVA = `vec3 lava(vec2 p, float t){ vec2 q = p * 0.2 + vec2(t * 0.05, -t * 0.035); q += (vec2(vn(q * 1.7 + 3.0), vn(q * 1.7 + 9.0)) - 0.5) * 1.1; float n = vn(q * 1.4) * 0.6 + vn(q * 3.1 - t * 0.04) * 0.4, m = vn(q * 6.0 + t * 0.1), e = abs(n - 0.5), aa = fwidth(e) + 0.004;
      vec3 c = mix(vec3(0.16, 0.05, 0.12), vec3(0.3, 0.09, 0.13), smoothstep(0.5, 0.56, m)); c = mix(c, vec3(0.82, 0.16, 0.05), smoothstep(0.11 + aa, 0.11, e + (m - 0.5) * 0.05)); c = mix(c, vec3(1.0, 0.42, 0.07), smoothstep(0.075 + aa, 0.075, e + (m - 0.5) * 0.04)); c = mix(c, vec3(1.0, 0.76, 0.24), smoothstep(0.04 + aa, 0.04, e)); return mix(c, vec3(1.0, 0.95, 0.66), smoothstep(0.014 + aa, 0.014, e)); }`,
    sea = new Mesh(
      new RingGeometry(12, 280, 96, 8),
      new ShaderMaterial({
        uniforms: { uT, uK },
        vertexShader: VS,
        fragmentShader: `uniform float uT, uK; varying vec3 vP; ${GLSL_NOISE} ${LAVA} void main(){ vec2 p = vP.xz; float d = length(p); vec3 c = lava(p, uT); c = mix(c, vec3(0.98, 0.42, 0.18), smoothstep(34.0, 170.0, d) * 0.9); c *= 1.0 + uK * 0.4; gl_FragColor = vec4(c, 1.0);${GLSL_CS}}`,
      }),
    );
  sea.rotation.x = -PI / 2;
  sea.position.y = -1.25;
  root.add(sea);
  // 溶岩の滝
  for (let [a, D, w, h] of [[1.34, 31, 4.6, 14], [-1.42, 31.5, 5.4, 16], [2.3, 34, 4, 12], [-2.26, 33, 4.4, 13]]) {
    let [x, z] = spot(a, D),
      m = new Mesh(
        new tr(w, h, 10, 24),
        new ShaderMaterial({
          transparent: !0,
          uniforms: { uT },
          vertexShader: "uniform float uT; varying vec2 v; void main(){ v = uv; vec3 p = position; p.z += (1.0 - uv.y) * 2.4 - pow(uv.y, 9.0) * 4.0 + sin(uv.x * 9.0 + uv.y * 5.0) * 0.2; p.x *= 1.0 + 0.35 * (1.0 - uv.y); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }",
          fragmentShader: `uniform float uT; varying vec2 v; ${GLSL_NOISE} void main(){ float y = v.y * 3.0 + uT * 0.42, n = vn(vec2(v.x * 8.0, y * 1.5)) * 0.6 + vn(vec2(v.x * 19.0, y * 3.0)) * 0.4, e = min(v.x, 1.0 - v.x) + (n - 0.5) * 0.16; if (e < 0.03) discard; vec3 c = mix(vec3(0.62, 0.1, 0.06), vec3(1.0, 0.36, 0.07), smoothstep(0.36, 0.4, n)); c = mix(c, vec3(1.0, 0.72, 0.2), smoothstep(0.52, 0.55, n)); c = mix(c, vec3(1.0, 0.95, 0.62), smoothstep(0.66, 0.69, n)); c = mix(vec3(0.34, 0.05, 0.08), c, smoothstep(0.03, 0.07, e)); gl_FragColor = vec4(c, 1.0);${GLSL_CS}}`,
        }),
      );
    m.position.set(x, h / 2 - 1.6, z);
    m.rotation.y = a + PI;
    root.add(m);
  }
  // かげろう: 溶岩の上の、赤い気
  let haze = new Mesh(
    new RingGeometry(13.6, 80, 64, 8),
    new ShaderMaterial({
      transparent: !0,
      depthWrite: !1,
      uniforms: { uT },
      vertexShader: VS,
      fragmentShader: `uniform float uT; varying vec3 vP; ${GLSL_NOISE} void main(){ vec2 p = vP.xz; float d = length(p), n = fbm(p * 0.09 + vec2(uT * 0.04, uT * 0.03) + fbm(p * 0.2) * 0.7), a = smoothstep(0.42, 0.7, n) * smoothstep(15.0, 22.0, d) * smoothstep(80.0, 50.0, d) * 0.5; vec3 c = mix(vec3(0.75, 0.2, 0.16), vec3(1.0, 0.55, 0.25), n); gl_FragColor = vec4(c * a, a);${GLSL_CS}}`,
      blending: CustomBlending,
      blendSrc: OneFactor,
      blendDst: OneMinusSrcAlpha,
    }),
  );
  haze.rotation.x = -PI / 2;
  haze.position.y = 0.4;
  haze.renderOrder = 2;
  root.add(haze);
  let K = 0;
  return {
    sky,
    ...lights,
    fog: ["#c85a50", 48, 270],
    S: ink,
    dust: "#8c84a8",
    ember: "#ffb04a",
    kick(v = 0.5) {
      K = max(K, v);
    },
    update(dt, t) {
      uT.value = t;
      ink.uTm.value = t;
      K = damp(K, 0, 2.2, dt);
      uK.value = K;
      if (!this.fx) return;
      for (let [x, z] of FP)
        if (rnd() < dt * 15) this.fx.dot({ x: x + (rnd() - 0.5) * 0.5, y: 1.75, z: z + (rnd() - 0.5) * 0.5, vy: 1.5 + rnd() * 1.3, r0: 0.34 + rnd() * 0.12, r1: 0.05, life: 0.5, k: 4, c: ["#ff5a1c", "#ffa030", "#ffe08a"][(rnd() * 3) | 0] });
      // 舞いあがる火の粉
      if (rnd() < dt * 11) { let a = rnd() * TAU, D = 15 + rnd() * 12; this.fx.dot({ x: sin(a) * D, y: -0.8, z: cos(a) * D, vx: (rnd() - 0.5) * 1.6, vy: 1.8 + rnd() * 2.6, vz: (rnd() - 0.5) * 1.6, r0: 0.09 + rnd() * 0.1, r1: 0.03, life: 3.4, k: 4, c: ["#ff7a24", "#ffc050"][(rnd() * 2) | 0] }); }
      // 溶岩の泡がはじける
      if (rnd() < dt * 0.9 + K * dt * 5) { let a = rnd() * TAU, D = 20 + rnd() * 7, x = sin(a) * D, z = cos(a) * D; for (let k = 0; k < 9; k++) this.fx.dot({ x, y: -0.9, z, vx: (rnd() - 0.5) * 3, vy: 4 + rnd() * 5, vz: (rnd() - 0.5) * 3, g: 10, r0: 0.3 + rnd() * 0.25, r1: 0.08, life: 1.1, k: 4, c: ["#ff4a14", "#ff8a24", "#ffd060"][k % 3] }); }
    },
  };
}
