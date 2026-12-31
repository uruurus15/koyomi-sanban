/* 風神雷神の舞台「金雲の間」: 金箔の空。紺地に金泥の、雲の座敷 */
var KU_R = ARENA_R + 1.3;
/** 紺地に金泥でえがいた、雲と風と雷の床 */
function kinunMap(S, R) {
  let [c, g] = canvas2(S),
    k = S / (KU_R * 2),
    o = k / 135,
    X = (v) => (v + KU_R) * k,
    P = (x, y) => [X(x), X(y)],
    G = lgrad(g, 0, 0, S, S, 0, "#c89038", 0.35, "#f0c868", 0.6, "#b87c30", 1, "#e8b850");
  let bg = g.createRadialGradient(S / 2, S / 2, S * 0.05, S / 2, S / 2, S * 0.5);
  bg.addColorStop(0, "#3c5494");
  bg.addColorStop(0.55, "#2c3c7c");
  bg.addColorStop(1, "#22285c");
  g.fillStyle = bg;
  g.fillRect(0, 0, S, S);
  // 紙の目
  for (let i = 0; i < 1500; i++) {
    let x = R() * S,
      y = R() * S,
      a = R() * 6,
      l = (30 + R() * 90) * o;
    g.strokeStyle = i % 3 ? "#101a4c40" : "#6c84c840";
    g.lineWidth = (1 + R() * 3) * o;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + cos(a) * l, y + sin(a) * l);
    g.stroke();
  }
  // 源氏雲: 角のまるい帯をかさねる
  let kumo = (a, r, w, n) => {
    g.save();
    g.translate(X(sin(a) * r), X(cos(a) * r));
    g.rotate(-a);
    for (let q = 0; q < n; q++) {
      let W = w * (1 - q * 0.17) * k,
        H = 0.5 * k,
        x = (R() - 0.5) * k * 1.3 - W / 2,
        y = -q * H * 0.92;
      g.beginPath();
      g.roundRect(x, y - H, W, H, H / 2);
      g.fillStyle = q % 2 ? "#d8a448d0" : "#ecc468d0";
      g.fill();
      line(g, "#7c4c1c", 4.5 * o);
      g.beginPath();
      g.roundRect(x + H * 0.3, y - H * 0.84, W - H * 0.6, H * 0.36, H * 0.18);
      g.fillStyle = "#fff0b060";
      g.fill();
    }
    g.restore();
  };
  for (let i = 0; i < 11; i++) kumo((i / 11) * TAU + 0.2, 12.4 + (i % 2) * 0.7, 5.4 + R() * 1.6, 3 + (i % 3));
  // 風のすじと、かみなり紋で、ふたつ巴
  let swirl = (cx, cy, r, s, n, a0) => {
    for (let q = 0; q < n; q++) {
      let L = [];
      for (let j = 0; j <= 40; j++) {
        let v = j / 40,
          a = a0 + s * v * 5.2 + q * 0.12,
          d = r * (1 - v * 0.86) * (1 - q * 0.1);
        L.push(P(cx + sin(a) * d, cy + cos(a) * d));
      }
      taper(g, L, (v) => (30 - q * 5) * o * sin(PI * min(1, 0.12 + v * 0.95)), q % 2 ? "#a8742c" : G);
    }
  };
  for (let i = 0; i < 6; i++) swirl(sin(i * 1.047) * 8.1, cos(i * 1.047) * 8.1, 1.35, i % 2 ? 1 : -1, 3, i * 2.1);
  // まんなか: 三つ巴と雷文の輪
  for (let q = 0; q < 3; q++) {
    let a = (q / 3) * TAU,
      L = [];
    for (let j = 0; j <= 30; j++) {
      let v = j / 30,
        e = a + v * 2.9,
        d = lerp(1.5, 3.05, smooth(v));
      L.push(P(sin(e) * d, cos(e) * d));
    }
    g.beginPath();
    g.arc(X(sin(a) * 1.36), X(cos(a) * 1.36), 0.96 * k, 0, 7);
    g.fillStyle = G;
    g.fill();
    taper(g, L, (v) => 1.7 * k * (1 - v) ** 0.9 + 3 * o, G);
  }
  for (let [r, w] of [[3.65, 13], [3.86, 5], [5.2, 5], [5.42, 13]]) {
    g.beginPath();
    g.arc(X(0), X(0), r * k, 0, 7);
    line(g, "#d8a448", w * o);
  }
  for (let i = 0; i < 26; i++) {
    g.save();
    g.translate(X(0), X(0));
    g.rotate((i / 26) * TAU);
    g.translate(0, -4.53 * k);
    let u = 0.115 * k;
    g.beginPath();
    for (let [x, y] of [[-3.6, 4], [-3.6, -4], [3.4, -4], [3.4, 2.6], [-1.6, 2.6], [-1.6, -1.8], [1.4, -1.8], [1.4, 0.8]]) g.lineTo(x * u, y * u);
    line(g, "#e4b458", 8 * o);
    g.restore();
  }
  // 金の砂子
  for (let i = 0; i < 2600; i++) {
    let a = R() * TAU,
      r = sqrt(R()) * KU_R,
      s = (1.5 + R() * 6) * o;
    g.fillStyle = ["#f4d078", "#c08c3c", "#fff0b0"][i % 3] + "a0";
    g.save();
    g.translate(X(sin(a) * r), X(cos(a) * r));
    g.rotate(R() * 6);
    g.fillRect(-s, -s, s * 2, s * 2 * (0.4 + R() * 0.6));
    g.restore();
  }
  for (let [r, w, C] of [[KU_R - 0.5, 60, "#3c1410"], [KU_R - 0.5, 44, "#b8322c"], [KU_R - 0.9, 12, "#ecc060"], [KU_R - 0.13, 12, "#ecc060"]]) {
    g.beginPath();
    g.arc(X(0), X(0), r * k, 0, 7);
    line(g, C, w * o);
  }
  return canvasTex(c, { an: 16 });
}
/** 金箔の空: 箔の継ぎ目と、墨をたらした雲 */
function kinunPanorama(root, width, fl) {
  panorama(
    root,
    width,
    -12,
    66,
    (g, W, H, X, Y0, D) => {
      // 筒に貼った絵は、高さが角度のタンジェントになる。見たとおりの角度でえがけるよう、割りつけなおす
      let B = rng(77),
        tn = (v) => Math.tan((v * PI) / 180),
        T = H / (tn(66) - tn(-12)),
        Y = (v) => (tn(66) - tn(v)) * T,
        /** その高さでの、1度のたての長さ(横の1度を1として) */
        sq = (v) => (T * PI) / 180 / cos((v * PI) / 180) ** 2 / D;
      fillAll(g, W, H, lgrad(g, 0, 0, 0, H, 0, "#c88a2c00", 0.16, "#cc9034", 0.5, "#e0ac48", 0.8, "#f4d484", 1, "#fff0c0"));
      // 箔足: 四角い箔のかさなり
      let s = D * 9;
      for (let y = 0; y < 10; y++)
        for (let x = 0; x < round(W / s); x++) {
          let w = W / round(W / s),
            y0 = Y(66 - y * 8),
            hh = Y(58 - y * 8) - y0,
            q = B(),
            al = clamp(y * 0.6);
          g.fillStyle = (q < 0.33 ? "#a8691c" : q < 0.66 ? "#fff0b0" : "#d89c38") + ["18", "24", "30"][(B() * 3) | 0];
          al > 0.4 && g.fillRect(x * w, y0, w, hh);
          g.fillStyle = "#8c5414" + (al > 0.4 ? "50" : "00");
          g.fillRect(x * w, y0, w, D * 0.1);
          g.fillRect(x * w, y0, D * 0.12, hh);
          g.fillStyle = "#fff4c8" + (al > 0.4 ? "60" : "00");
          g.fillRect(x * w + D * 0.14, y0 + D * 0.12, w, D * 0.08);
        }
      // たらしこみの雲
      let near = (m, f) => { for (let _ of [0, W, -W]) (g.save(), g.translate(_, 0), f(X(m)), g.restore()); },
        // 高いところほど、筒の絵はたてに伸びて見える。そのぶん、つぶしてえがく
        moku = (m, y, w, h, C, sd) =>
          near(m, (x) => {
            g.save();
            g.translate(0, Y(y));
            g.scale(1, sq(y + h / 2));
            cumulus(g, rng(sd), x, 0, w * D, h * D, C, -0.5, -0.8, 1);
            g.restore();
          });
      // 湧く雲: うろこのような丸をかさね、下へぼかす。絵屏風の雲
      let waku = (m, y, w, h, [a, b, c, ln], sd) =>
        near(m, (x) => {
          let r = rng(sd),
            W2 = (w * D) / 2,
            H2 = h * D;
          g.save();
          g.translate(x, Y(y));
          g.scale(1, sq(y + h / 2));
          for (let q = 0; q < 4; q++) {
            let n = 5 + q * 2,
              C = [];
            for (let i = 0; i < n; i++) {
              let u = (i / (n - 1)) * 2 - 1,
                R = H2 * (0.34 + 0.16 * r()) * (1 - 0.45 * abs(u) ** 3);
              C.push([u * W2 * (0.5 + q * 0.16) + (r() - 0.5) * R, -H2 * (1 - q * 0.27) * (1 - 0.6 * u * u) + (r() - 0.5) * R * 0.5, R]);
            }
            for (let [X0, Y0, R] of C) { g.beginPath(); g.arc(X0, Y0, R + D * 0.13, 0, 7); g.fillStyle = ln; g.fill(); }
            for (let [X0, Y0, R] of C) {
              g.beginPath();
              g.arc(X0, Y0, R, 0, 7);
              g.fillStyle = lgrad(g, 0, Y0 - R, 0, Y0 + R, 0, a, 0.55, b, 1, c);
              g.fill();
              // うずのひとすじ
              g.beginPath();
              g.arc(X0 - R * 0.06, Y0 + R * 0.1, R * 0.62, 3.5, 5.9);
              line(g, "#ffffff70", D * 0.16);
            }
          }
          g.restore();
          // すその霞
          for (let q = 0; q < 5; q++) {
            g.beginPath();
            g.roundRect(x - W2 * (1.15 - q * 0.12) + (r() - 0.5) * W2 * 0.4, Y(y + 1.6 - q * 1.15), W2 * (2.1 - q * 0.3), Y(y) - Y(y + 1.5), (Y(y) - Y(y + 1.5)) / 2);
            g.fillStyle = lgrad(g, 0, Y(y + 1.6 - q * 1.15), 0, Y(y + 0.1 - q * 1.15), 0, "#fff2bc", 1, "#ecc066");
            g.fill();
          }
        }),
        INK = ["#a898b8", "#6c6090", "#483e6c", "#241c40"],
        WHT = ["#ffffff", "#f4e8e0", "#d0bcc8", "#8c6c84"],
        TEA = ["#d8f6ea", "#8cc8c0", "#4c9098", "#1c4c5c"];
      waku(64, 20, 34, 13, INK, 5);
      waku(-62, 19, 34, 12, TEA, 11);
      waku(-98, 24, 26, 10, WHT, 13);
      waku(112, 23, 30, 11, WHT, 17);
      waku(168, 19, 34, 12, TEA, 19);
      waku(-148, 20, 34, 13, INK, 23);
      waku(16, 27, 22, 8, WHT, 29);
      waku(-24, 26, 20, 7, INK, 37);
      // 金の源氏雲
      let genji = (m, y, w, n, sd) =>
        near(m, (x) => {
          // 帯をひとつながりのすがたにして、ふちどりは外がわだけ。切れこみのある源氏雲
          let b = rng(sd),
            HH = Y(y) - Y(y + 2.1),
            L = [];
          for (let q = 0; q < n; q++) {
            let WW = w * D * (0.6 + b() * 0.5);
            L.push([x - WW / 2 + (b() - 0.5) * w * D * 0.5, Y(y) - q * HH * 0.92 - HH, WW]);
          }
          let all = (e) => {
            g.beginPath();
            for (let [a, c, WW] of L) g.roundRect(a - e, c - e, WW + e * 2, HH + e * 2, HH / 2 + e);
          };
          all(D * 0.16);
          g.fillStyle = "#b87830";
          g.fill();
          all(0);
          g.fillStyle = lgrad(g, 0, Y(y) - n * HH * 0.95, 0, Y(y), 0, "#fff2c4", 0.6, "#f8dc94", 1, "#eabc64");
          g.fill();
        });
      genji(4, 13, 34, 3, 31);
      genji(-34, 9, 30, 4, 33);
      genji(38, 8, 32, 4, 35);
      genji(108, 11, 40, 4, 37);
      genji(-108, 12, 40, 4, 39);
      genji(174, 9, 44, 4, 41);
      // すそは、まっ白な雲海へ
      for (let i = 0; i < 26; i++) moku(i * 13.9, -0.5 + (i % 3) * 1.2, 24, 6 + (i % 4), i % 2 ? ["#fffdf4", "#f0dcc4", "#c89c9c"] : ["#ffffff", "#e8dce4", "#a894b4"], 50 + i);
      fadeDown(g, W, Y(2), Y(-5), "#fff4dc", 0.92);
    },
    { fl },
  );
}
function stageKinun(root, qual) {
  let R = rng(733),
    ink = inkUniforms({ sun: 1, rim: "#fff0b8", rimK: 0.9, line: 0.018 }),
    uT = uni(0),
    uK = uni(0),
    sky = makeSky(root, {
      top: "#7c4c1c",
      mid: "#c4862c",
      low: "#ecb850",
      sun: [-0.42, 0.62, 1],
      sunC: "#fff4d0",
      sunR: 0.0,
      glow: "#ffd880",
      gk: 0.42,
      cloud: "#f0c068",
      cloud2: "#5c3c4c",
      ck: 0.7,
      speed: 0.02,
    }),
    lights = makeLights(root, { sunC: "#fff0cc", sunI: 2.5, pos: [-9, 15, 6], hs: "#ffe8b8", hg: "#a87c9c", hi: 1.85 }, qual);
  kinunPanorama(root, qual > 1 ? 8192 : 4096, sky.uFl);
  makeGround(root, {
    r: KU_R,
    map: kinunMap(qual > 1 ? 4096 : 2048, R),
    tile: yamaTile(R),
    ts: 3,
    tk: 0.16,
    uni: { uT, uK },
    pars: "uniform float uT, uK;",
    // 金泥は、見る向きで光がはしる
    post: `{ vec3 d = diffuseColor.rgb; float h = smoothstep(0.02, 0.26, d.r - d.b), n = vn(vWp.xz * 0.5 + 3.0), b = 0.5 + 0.5 * sin(dot(vWp.xz, vec2(0.5, 0.7)) - uT * 0.9 + n * 3.0); gl_FragColor.rgb += h * d * (0.12 + 0.75 * b * b * b * b + uK * 1.4); }`,
  });
  let at = new Atlas(2048),
    gold = (g, w, h) => {
      fillAll(g, w, h, lgrad(g, 0, 0, w, h, 0, "#e8b850", 0.4, "#f8dc88", 0.7, "#dca444", 1, "#c88c34"));
      let s = w / 5;
      for (let y = 0; y < h / s; y++) for (let x = 0; x < 6; x++) { g.fillStyle = ["#a8681c", "#fff4b8", "#e0a840"][(R() * 3) | 0] + "28"; g.fillRect(x * s, y * s, s, s); g.fillStyle = "#94581c50"; g.fillRect(x * s, y * s, s, 2); g.fillRect(x * s, y * s, 2, s); }
    },
    // 屏風の絵。日(朱)と月(銀)、下は青い波
    byobu = (moon) =>
      at.add(780, 480, (g, w, h) => {
        gold(g, w, h);
        let x = w * (moon ? 0.34 : 0.66),
          y = h * 0.32,
          r = h * 0.17;
        g.beginPath();
        g.arc(x, y, r, 0, 7);
        g.fillStyle = moon ? lgrad(g, x - r, y - r, x + r, y + r, 0, "#ffffff", 0.6, "#ccd4e4", 1, "#8c98b8") : lgrad(g, x - r, y - r, x + r, y + r, 0, "#ff7a4c", 0.5, "#e83c2c", 1, "#b01c28");
        g.fill();
        line(g, moon ? "#4c5878" : "#6c1018", 5);
        // 松の枝ぶりと、なみ
        for (let q = 0; q < 5; q++) {
          let y0 = h * (0.62 + q * 0.085),
            C = ["#2c5ca0", "#2474a8", "#1c4c90", "#3488b8", "#183c78"][q];
          g.beginPath();
          g.moveTo(0, h);
          for (let i = 0; i <= 60; i++) { let u = i / 60; g.lineTo(u * w, y0 + sin(u * 11 + q * 1.9) * h * 0.045 + sin(u * 23 + q) * h * 0.012); }
          g.lineTo(w, h);
          g.closePath();
          g.fillStyle = C;
          g.fill();
          line(g, "#0c1c4c", 4);
          for (let z = 1; z < 4; z++) { g.beginPath(); for (let i = 0; i <= 60; i++) { let u = i / 60, yy = y0 + z * 9 + sin(u * 11 + q * 1.9) * h * 0.045 + sin(u * 23 + q) * h * 0.012; i ? g.lineTo(u * w, yy) : g.moveTo(0, yy); } line(g, "#d8f0ff90", 2.4); }
          for (let i = 0; i < 7; i++) { let u = (i + R()) / 7, yy = y0 + sin(u * 11 + q * 1.9) * h * 0.045; g.fillStyle = "#ffffff"; for (let e = 0; e < 5; e++) { g.beginPath(); g.arc(u * w + (e - 2) * 9, yy - 4 - 6 * sin((e / 4) * PI), 5 + 3 * R(), 0, 7); g.fill(); } }
        }
        for (let q = 0; q < 6; q++) { let X0 = w * (moon ? 0.62 + 0.07 * q : 0.02 + 0.07 * q), yy = h * (0.1 + 0.045 * (q % 3)); g.beginPath(); g.roundRect(X0, yy, w * 0.2, h * 0.045, h * 0.022); g.fillStyle = "#fff0b8"; g.fill(); line(g, "#a8681c", 3); }
        for (let q = 0; q <= 6; q++) { g.fillStyle = "#7c1c24"; g.fillRect((q / 6) * w - 9, 0, 18, h); }
        g.fillRect(0, 0, w, 14);
        g.fillRect(0, h - 14, w, 14);
      }),
    tx = {
      sun: byobu(0),
      moon: byobu(1),
      back: at.add(200, 200, (g, w, h) => { fillAll(g, w, h, "#4c2434"); for (let q = 0; q < 25; q++) { g.beginPath(); g.arc((q % 5) * 40 + 20, floor(q / 5) * 40 + 20, 13, 0, 7); line(g, "#a8705080", 4); } }),
      red: woodTex(at, R, "#c03a2c", { hi: "#ff8058", dk: "#58121c" }),
      black: woodTex(at, R, "#342438", { hi: "#8c7088", dk: "#120a18" }),
      gold: goldTex(at),
      // 雲: 上は白、下は藤
      cw: at.add(160, 260, (g, w, h) => { fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#ffffff", 0.4, "#fffaf0", 0.62, "#f0dce0", 1, "#a88cb8")); streaksV(g, R, w, h, 16, "#ffffff80", 60, 12); }),
      cg: at.add(160, 260, (g, w, h) => { fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#fff8d0", 0.35, "#fce0a0", 0.65, "#ecb468", 1, "#a8684c")); streaksV(g, R, w, h, 14, "#fff8e080", 60, 12); }),
      ci: at.add(160, 260, (g, w, h) => { fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#b8a8cc", 0.4, "#7c6ca0", 0.7, "#4c4478", 1, "#282450")); streaksV(g, R, w, h, 16, "#e0d0f060", 60, 10); }),
      ct: at.add(160, 260, (g, w, h) => { fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#ecfff8", 0.4, "#a8e8d8", 0.7, "#58b0ac", 1, "#286c80")); streaksV(g, R, w, h, 16, "#ffffff70", 60, 10); }),
      skin: at.add(320, 320, (g, w, h) => {
        fillAll(g, w, h, "#f8e8c8");
        let G = g.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w * 0.5);
        G.addColorStop(0, "#fffaf000");
        G.addColorStop(1, "#c88c5ca0");
        g.fillStyle = G;
        g.fillRect(0, 0, w, h);
        for (let q = 0; q < 3; q++) { g.save(); g.translate(w / 2, h / 2); g.rotate((q / 3) * TAU); g.beginPath(); g.arc(0, -46, 32, 0, 7); g.fillStyle = "#28203c"; g.fill(); g.beginPath(); g.moveTo(-32, -46); g.bezierCurveTo(-32, -110, 60, -118, 88, -44); g.bezierCurveTo(60, -84, 30, -80, 32, -46); g.fill(); g.restore(); }
        g.beginPath();
        g.arc(w / 2, h / 2, w * 0.43, 0, 7);
        line(g, "#28203c", 9);
      }),
      drum: at.add(200, 160, (g, w, h) => { fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#7c141c", 0.3, "#d83c2c", 0.6, "#c02c28", 1, "#6c101c")); for (let q = 0; q < 4; q++) { g.save(); g.translate((q + 0.5) * 50, h / 2); g.beginPath(); g.moveTo(0, 24); g.bezierCurveTo(-24, 2, -10, -26, 0, -30); g.bezierCurveTo(10, -26, 24, 2, 0, 24); g.fillStyle = "#f4c858"; g.fill(); line(g, "#6c2c10", 3); g.restore(); } }),
      f1: at.add(120, 460, (g, w, h) => { ["#f8f0e0", "#d83c34", "#f4c04c", "#2c8c70", "#2c4c94"].forEach((c, q) => { g.fillStyle = c; g.fillRect((q * w) / 5, 0, w / 5 + 1, h); }); for (let q = 0; q < 9; q++) { g.fillStyle = "#00000018"; g.fillRect(0, (q / 9) * h, w, 6); } }),
    },
    mat = inkMat(ink, null),
    cloth = inkMat(ink, null, { side: DoubleSide }),
    b = new Builder(),
    f = new Builder(),
    Q = {
      red: { r: tx.red, ln: "#3c0c18", st: [0.74, 0.46, 0.56] },
      blk: { r: tx.black, ln: "#0c0614", st: [0.6, 0.52, 0.72] },
      au: { r: tx.gold, ln: "#5c300c", st: [0.82, 0.6, 0.48], g: -1 },
    },
    CL = [
      { r: tx.cw, ln: "#6c5078", st: [0.86, 0.8, 0.94] },
      { r: tx.cg, ln: "#8c4c28", st: [0.9, 0.76, 0.72] },
      { r: tx.ci, ln: "#1c1838", st: [0.62, 0.56, 0.84] },
      { r: tx.ct, ln: "#1c4c5c", st: [0.66, 0.84, 0.92] },
    ],
    spot = (a, D) => [sin(a) * D, cos(a) * D],
    /** もくもくの雲。球を寄せる */
    puff = (x, y, z, s, k, n = 6) => {
      for (let q = 0; q < n; q++) {
        let a = q * 2.4 + s,
          d = q ? s * (0.55 + 0.2 * sin(q * 3)) : 0,
          r = s * (q ? 0.42 + 0.2 * R() : 0.72);
        b.at(x + sin(a) * d * 1.35, y + (q ? -0.12 * s + 0.2 * s * R() : 0.12 * s), z + cos(a) * d, 0, R() * 6, 0).ball(0, 0, 0, r * 1.18, r * 0.78, r * 1.05, { ...CL[k], n: qual ? 11 : 8, m: qual ? 17 : 12, uv: (u, v, p) => [u, clamp(0.5 - p[1] / (r * 1.7))] }).off();
      }
    };
  // ふちの、うずまく雲
  for (let i = 0; i < 40; i++) {
    let a = (i / 40) * TAU + (R() - 0.5) * 0.08,
      front = abs(wrapAng(a)) < 0.42,
      [x, z] = spot(a, KU_R + 0.95 + R() * 0.5);
    puff(x, front ? -0.5 : -0.24 + R() * 0.2, z, 0.95 + R() * 0.35, [0, 0, 1, 0, 3, 0, 1, 2][i % 8], qual ? 5 : 3);
  }
  for (let i = 0; i < (qual ? 34 : 18); i++) {
    let a = R() * TAU,
      D = 20 + R() * 9,
      [x, z] = spot(a, D);
    puff(x, -1.4 + R() * 0.8, z, 1.8 + R() * 1.5, (R() * 4) | 0, qual ? 7 : 4);
  }
  // 朱の欄干: 正面と、両わきはあける
  for (let i = 0; i < 48; i++) {
    let a = (i / 48) * TAU;
    if (abs(wrapAng(a)) < 0.34) continue;
    let [x, z] = spot(a, KU_R + 0.05),
      big = i % 4 === 0;
    b.at(x, 0, z, 0, a, 0);
    b.tube([[0, -0.3, 0], [0, big ? 1.12 : 0.62, 0]], big ? 0.13 : 0.065, { ...Q.red, n: 2, m: big ? 12 : 8 });
    if (big) {
      lathe(b, 0, 1.1, 0, [[0.15, 0], [0.19, 0.05], [0.12, 0.1], [0.17, 0.2], [0.19, 0.3], [0.1, 0.42], [0, 0.56]], { ...Q.au, m: 14 });
      b.tube([[0, 0.0, 0], [0, 0.12, 0]], 0.17, { ...Q.au, n: 1, m: 12 });
    }
    b.off();
    let a2 = ((i + 1) / 48) * TAU;
    if (abs(wrapAng(a2)) < 0.34) continue;
    let [x2, z2] = spot(a2, KU_R + 0.05);
    for (let [y, r] of [[0.86, 0.075], [0.56, 0.05], [0.2, 0.05]]) b.tube([[x, y, z], [(x + x2) / 2 * 1.002, y, (z + z2) / 2 * 1.002], [x2, y, z2]], r, { ...Q.red, n: 2, m: 8 });
  }
  // 日の屏風、月の屏風。むこうの両わきに
  let screens = (a, D, s, r) => {
    let [x, z] = spot(a, D);
    b.at(x, -0.7, z, 0, a + PI, 0, s);
    for (let q = 0; q < 6; q++) {
      let x0 = (q - 3) * 1.62,
        z0 = q % 2 ? 0.5 : 0,
        z1 = q % 2 ? 0 : 0.5,
        P = (u, v, d) => [x0 + 1.62 * u, 5.9 * (1 - v), lerp(z0, z1, u) + d];
      b.surf(6, 4, (u, v) => P(u, v, 0.06), { r, ln: "#4c1c18", st: [0.84, 0.66, 0.62], uv: (u, v) => [(q + u) / 6, v], flip: !0 });
      b.surf(6, 4, (u, v) => P(u, v, -0.06), { r: tx.back, ln: "#1c0c18", st: [0.6, 0.5, 0.7], uv: (u, v) => [u, v] });
      for (let u of [0, 1]) b.tube([P(u, 1.01, 0), P(u, -0.01, 0)], [[0.07, 0.09], [0.07, 0.09]], { ...Q.blk, n: 1, m: 6 });
      for (let v of [0, 1]) b.tube([P(0, v, 0), P(1, v, 0)], [[0.09, 0.07], [0.09, 0.07]], { ...Q.blk, n: 1, m: 6 });
      for (let v of [0.02, 0.98]) for (let u of [0.04, 0.96]) b.ball(...P(u, v, 0.1), 0.11, 0.11, 0.04, { ...Q.au, n: 5, m: 8 });
    }
    b.off();
    for (let k = -4; k <= 4; k++) puff(x + cos(a) * k * 1.3 * s, -0.7, z - sin(a) * k * 1.3 * s, 1.1 * s * (0.8 + 0.3 * R()), k % 2 ? 1 : 0, 4);
  };
  screens(0.56, 22.5, 1.25, tx.sun);
  screens(-0.56, 22.5, 1.25, tx.moon);
  screens(2.42, 22.5, 1.1, tx.moon);
  screens(-2.42, 22.5, 1.1, tx.sun);
  // 大太鼓。やぐらにのせる
  let taiko = (a, D, s) => {
    let [x, z] = spot(a, D);
    b.at(x, -0.5, z, 0, a + PI, 0, s);
    for (let e of [-1, 1])
      for (let d of [-1, 1]) {
        b.tube([[e * 1.5, 0, d * 0.75], [e * 1.1, 1.5, d * 0.55]], 0.15, { ...Q.red, n: 2, m: 10 });
        b.tube([[e * 1.52, -0.1, d * 0.76], [e * 1.46, 0.2, d * 0.73]], 0.19, { ...Q.au, n: 1, m: 10 });
      }
    for (let d of [-0.6, 0.6]) beam(b, [[-1.5, 1.35, d], [1.5, 1.35, d]], 0.13, 0.13, Q.red);
    for (let e of [-1, 1]) beam(b, [[e * 1.2, 0.75, -0.7], [e * 1.2, 0.75, 0.7]], 0.1, 0.1, Q.red);
    b.tube([[0, 2.75, -1.15], [0, 2.75, -0.7], [0, 2.75, 0], [0, 2.75, 0.7], [0, 2.75, 1.15]], [[1.3, 1.3], [1.56, 1.56], [1.68, 1.68], [1.56, 1.56], [1.3, 1.3]], { r: tx.drum, ln: "#2c0814", st: [0.68, 0.4, 0.52], n: 10, m: 30, up: [0, 1, 0], uv: (u, v) => [(u * 3) % 1, v] });
    for (let e of [-1, 1]) {
      b.surf(26, 4, (u, v) => [sin(u * TAU) * 1.3 * v * e, 2.75 + cos(u * TAU) * 1.3 * v, e * (1.19 - 0.03 * v)], { r: tx.skin, ln: "#5c3018", st: [0.86, 0.74, 0.74], wrap: !0, uv: (u, v) => [0.5 + 0.49 * v * sin(u * TAU), 0.5 - 0.49 * v * cos(u * TAU)] });
      for (let q = 0; q < 22; q++) b.ball(sin((q / 22) * TAU) * 1.42, 2.75 + cos((q / 22) * TAU) * 1.42, e * 0.98, 0.075, 0.075, 0.07, { ...Q.au, n: 4, m: 7, lw: 0.6 });
    }
    // 火焔のかざり
    for (let q = -5; q <= 5; q++) {
      let t = q * 0.24,
        L = 1.35 - abs(q) * 0.1;
      b.clump([[sin(t) * 1.7, 2.75 + cos(t) * 1.7, 0], [sin(t) * 2.1 + 0.12, 2.75 + cos(t) * 2.15, 0], [sin(t) * (1.9 + L * 0.7) - 0.1, 2.75 + cos(t) * (1.9 + L * 0.8), 0], [sin(t) * (1.9 + L), 2.75 + cos(t) * (1.9 + L * 1.15), 0]], [[0.18, 0.07], [0.27, 0.09], [0.17, 0.07], [0, 0]], { ...(q % 2 ? Q.red : Q.au), n: 9, m: 8, out: () => [0, 0, 1] });
    }
    b.off();
    for (let k = -2; k <= 2; k++) puff(x + cos(a) * k * 1.1, -0.6, z - sin(a) * k * 1.1, 1.1, 0, 4);
  };
  taiko(1.22, 18.6, 1.15);
  taiko(-1.22, 18.6, 1.15);
  taiko(PI, 20.5, 1.3);
  // 五色の吹きながし
  let FL = [0.16, -0.16, 0.92, -0.92, 1.72, -1.72, 2.05, -2.05, 2.78, -2.78].map((a, i) => {
    let [x, z] = spot(a, i < 2 ? 21 : 17.6),
      H = i < 2 ? 9 : 7.4;
    b.tube([[x, -1.4, z], [x, H, z]], [[0.12, 0.12], [0.08, 0.08]], { ...Q.red, n: 6, m: 10 });
    b.ball(x, H + 0.18, z, 0.2, 0.24, 0.2, { ...Q.au, n: 8, m: 12 });
    let dx = cos(a) * (a > 0 ? 1 : -1),
      dz = -sin(a) * (a > 0 ? 1 : -1);
    f.surf(9, 22, (u, v) => [x + dx * (0.1 + v * 2.2), H - 0.1 - (u - 0.5) * 1.15 - v * v * 2.4 - v * 0.5, z + dz * (0.1 + v * 2.2) + sin(v * 7 + i) * 0.22 * v], { r: tx.f1, ln: "#4c2c28", st: [0.78, 0.68, 0.76], uv: (u, v) => [u, v], w: (u, v) => v * 1.6, lw: 0.7 });
    f.surf(9, 22, (u, v) => [x + dx * (0.1 + v * 2.2), H - 0.1 - (u - 0.5) * 1.15 - v * v * 2.4 - v * 0.5, z + dz * (0.1 + v * 2.2) + sin(v * 7 + i) * 0.22 * v], { r: tx.f1, ln: "#4c2c28", st: [0.78, 0.68, 0.76], uv: (u, v) => [u, v], w: (u, v) => v * 1.6, lw: 0, flip: !0 });
    return [x, H, z];
  });
  let map = at.texture();
  mat.t.map = cloth.t.map = map;
  addMesh(b, mat, root);
  addMesh(f, cloth, root, { line: !1 });
  cloth.gu.uWv.value.set(0.34, 0.5);
  // 雲海
  let sea = new Mesh(
    new RingGeometry(12, 285, 96, 10),
    new ShaderMaterial({
      uniforms: { uT, uK },
      vertexShader: "varying vec3 vP; void main(){ vP = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }",
      fragmentShader: `uniform float uT, uK; varying vec3 vP; ${GLSL_NOISE} void main(){ vec2 p = vP.xz; float d = length(p); vec2 q = p * 0.1 + vec2(uT * 0.03, uT * 0.018); q += (vec2(fbm(q * 1.6), fbm(q * 1.6 + 7.0)) - 0.5) * 1.5; float n = fbm(q * 1.5), m = fbm(q * 3.4 - uT * 0.02), h = n * 0.7 + m * 0.3, aa = fwidth(h) + 0.003;
        vec3 c = mix(vec3(0.5, 0.36, 0.6), vec3(0.8, 0.62, 0.72), smoothstep(0.33, 0.33 + aa, h)); c = mix(c, vec3(1.0, 0.84, 0.66), smoothstep(0.42, 0.42 + aa, h)); c = mix(c, vec3(1.0, 0.96, 0.87), smoothstep(0.5, 0.5 + aa, h)); c = mix(c, vec3(1.0, 0.93, 0.78), smoothstep(26.0, 130.0, d)); c *= 1.0 + uK * 0.25; gl_FragColor = vec4(c, 1.0);${GLSL_CS}}`,
    }),
  );
  sea.rotation.x = -PI / 2;
  sea.position.y = -1.7;
  root.add(sea);
  let K = 0;
  return {
    sky,
    ...lights,
    fog: ["#f4d8a0", 50, 290],
    S: ink,
    dust: "#fff4e4",
    ember: "#ffd860",
    kick(v = 0.5) {
      K = max(K, v);
    },
    update(dt, t) {
      uT.value = t;
      ink.uTm.value = t;
      K = damp(K, 0, 2.4, dt);
      uK.value = K;
      if (!this.fx) return;
      // 金の箔が、ちらちらと舞う
      if (rnd() < dt * 12) { let a = rnd() * TAU, D = sqrt(rnd()) * 16; this.fx.dot({ x: sin(a) * D, y: 1 + rnd() * 5, z: cos(a) * D, vx: 0.8 + rnd(), vy: -0.3 - rnd() * 0.4, vz: (rnd() - 0.5) * 0.8, r0: 0.07 + rnd() * 0.08, r1: 0.05, life: 3, k: 8, vr: 5, c: ["#ffe08a", "#fff6cc", "#e8a83c"][(rnd() * 3) | 0] }); }
      // 雲のきれはし
      if (rnd() < dt * 1.6) { let a = rnd() * TAU; this.fx.dot({ x: sin(a) * 15, y: 0.1, z: cos(a) * 15, vx: 0.7, vy: 0.15, r0: 0.5, r1: 1.4, life: 3, k: 6, a: 0.5, c: "#ffffff" }); }
    },
  };
}
