/* 八岐大蛇の舞台「八つの谷」: 夜明けまえの谷川。切りたった崖、滝、むら雲。
   場は、水のうすく流れる川原。まわりに、大蛇をむかえた八つの門がのこっている */
var TN_R = ARENA_R + 1.5;
/** 川原: まるい敷石のあいだを、苔と水がうめている */
function taniMap(S, R) {
  let [c, g] = canvas2(S),
    k = S / (TN_R * 2),
    X = (v) => (v + TN_R) * k,
    o = k / 135;
  g.fillStyle = "#3f666c";
  g.fillRect(0, 0, S, S);
  for (let i = 0; i < 220; i++) {
    let x = R() * S,
      y = R() * S,
      r = (80 + R() * 260) * o,
      G = g.createRadialGradient(x, y, 4, x, y, r),
      q = ["#2c6468", "#44605c", "#284858", "#3c7470"][i % 4];
    G.addColorStop(0, q + "90");
    G.addColorStop(1, q + "00");
    g.fillStyle = G;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // 砂利
  for (let i = 0; i < 5200; i++) {
    let x = R() * S,
      y = R() * S,
      r = (4 + R() * 10) * o;
    g.fillStyle = "#16303cb0";
    g.beginPath();
    g.ellipse(x + 2 * o, y + 3 * o, r, r * 0.75, i, 0, 7);
    g.fill();
    g.fillStyle = ["#6c8c8c", "#8c9c90", "#50727c", "#a8a890", "#7c9088"][i % 5];
    g.beginPath();
    g.ellipse(x, y, r * 0.9, r * 0.66, i, 0, 7);
    g.fill();
  }
  // 大きな敷石。たがいに重ならないように置く
  let P = [];
  for (let t = 0; t < 5000 && P.length < 190; t++) {
    let a = R() * TAU,
      r = sqrt(R()) * (TN_R - 0.3),
      s = (0.42 + R() * R() * 1.25) * (P.length < 30 ? 1.2 : 1),
      x = cos(a) * r,
      y = sin(a) * r;
    P.every((q) => hypot(q[0] - x, q[1] - y) > (q[2] + s) * 0.86) && P.push([x, y, s]);
  }
  for (let [x, y, s] of P) {
    let n = 11,
      a0 = R() * 6,
      sq = 0.72 + R() * 0.25,
      r0 = R() * 6,
      Q = [];
    for (let i = 0; i < n; i++) {
      let a = (i / n) * TAU,
        q = s * (0.88 + R() * 0.16),
        u = cos(a) * q,
        v = sin(a) * q * sq;
      Q.push([X(x + u * cos(r0) - v * sin(r0)), X(y + u * sin(r0) + v * cos(r0))]);
    }
    let path = (m, dx, dy) => {
      let C = (i) => { let q = Q[(i + n) % n]; return [X(x) + (q[0] - X(x)) * m + dx, X(y) + (q[1] - X(y)) * m + dy]; },
        mid = (i) => { let A = C(i), B = C(i + 1); return [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]; };
      g.beginPath();
      g.moveTo(...mid(n - 1));
      for (let i = 0; i < n; i++) g.quadraticCurveTo(...C(i), ...mid(i));
      g.closePath();
    };
    // 水ぎわの白い輪と、かげ
    path(1.12, 0, 0);
    line(g, "#bfeadc70", 5 * o);
    path(1.03, 5 * o, 8 * o);
    g.fillStyle = "#0c2430c0";
    g.fill();
    let C = ["#7c9494", "#98a498", "#6c848c", "#a89c8c"][(R() * 4) | 0];
    path(1, 0, 0);
    g.fillStyle = lgrad(g, 0, X(y - s), 0, X(y + s), 0, mixHex(C, "#fff4d8", 0.28), 0.5, C, 1, mixHex(C, "#1c3444", 0.4));
    g.fill();
    line(g, "#142c38", 4 * o);
    g.save();
    path(0.97, 0, 0);
    g.clip();
    // 苔
    if (R() < 0.62) {
      let m = R() * 6;
      for (let j = 0; j < 26; j++) {
        let q = s * (0.45 + R() * 0.6),
          a = m + (R() - 0.5) * 2.2;
        g.fillStyle = ["#5c8c4c", "#7cac54", "#3c6c4c", "#a0c464"][j % 4] + "c0";
        g.beginPath();
        g.ellipse(X(x + cos(a) * q), X(y + sin(a) * q), (6 + R() * 15) * o, (5 + R() * 10) * o, R() * 3, 0, 7);
        g.fill();
      }
    }
    for (let j = 0; j < 7; j++) { let a = R() * 6, q = s * R() * 0.7, u = X(x + cos(a) * q), v = X(y + sin(a) * q), l = (20 + R() * 60) * o * s; taper(g, [[u, v], [u + l * 0.5, v + (R() - 0.5) * 9 * o], [u + l, v + (R() - 0.5) * 18 * o]], 4 * o, j % 2 ? "#ffffff28" : "#1c344440"); }
    s > 0.8 && R() < 0.6 && cracks(g, R, X(x + (R() - 0.5) * s), X(y + (R() - 0.5) * s), R() * 6, s * 90 * o, 3 * o, "#1c3440b0", "#dcece070");
    g.restore();
  }
  // まん中に、けずりのこされた渦の印
  for (let q = 0; q < 8; q++) {
    let a0 = (q / 8) * TAU;
    let L = [];
    for (let j = 0; j <= 14; j++) { let v = j / 14, r = 1.1 + v * 3.6, a = a0 + v * 1.7; L.push([X(cos(a) * r), X(sin(a) * r)]); }
    taper(g, L, (v) => (20 * (1 - v) + 5) * o * 1.2, "#d8b45c50");
  }
  let v = g.createRadialGradient(S / 2, S / 2, S * 0.3, S / 2, S / 2, S * 0.5);
  v.addColorStop(0, "#0c243400");
  v.addColorStop(1, "#0a203450");
  g.fillStyle = v;
  g.fillRect(0, 0, S, S);
  return canvasTex(c, { an: 16 });
}
/** 遠景: 切りたった峰と、朝の光、わきたつ雲 */
function taniPanorama(root, width, R, fl) {
  panorama(
    root,
    width,
    -8,
    46,
    (g, W, H, X, Y, D) => {
      let near = (m, f) => {
        for (let _ of [0, W, -W]) (g.save(), g.translate(_, 0), f(X(m)), g.restore());
      };
      // 切りたった峰。岩はだは縦にさけ、松が横へはえる
      let peak = (m, top, w, lit, sh, ed, sd) =>
        near(m, (x) => {
          let B = rng(sd),
            y0 = Y(top),
            y1 = Y(-7),
            L = [],
            Q = [],
            n = 14;
          for (let s = 0; s <= n; s++) {
            let f = s / n,
              q = 0.34 + 0.66 * f ** 0.7,
              st = s % 3 === 1 ? 0.12 : 0;
            L.push([x + w * D * (q + st + (B() - 0.5) * 0.1), lerp(y0, y1, f)]);
            Q.unshift([x - w * D * (q + (s % 3 === 2 ? 0.12 : 0) + (B() - 0.5) * 0.1), lerp(y0, y1, f)]);
          }
          g.beginPath();
          g.moveTo(x - w * D * 0.2, y0 - D * 0.9);
          g.lineTo(x + w * D * 0.16, y0 - D * 0.6);
          for (let p of [...L, ...Q]) g.lineTo(...p);
          g.closePath();
          g.fillStyle = lgrad(g, x - w * D, 0, x + w * D, 0, 0, lit, 0.45, lit, 0.62, sh, 1, sh);
          g.fill();
          line(g, ed, D * 0.14);
          g.save();
          g.clip();
          for (let k = 0; k < 22; k++) {
            let px = x + (B() - 0.5) * 1.9 * w * D,
              py = lerp(y0, y1, B() * 0.75),
              l = D * (2 + B() * 7);
            taper(g, [[px, py], [px + (B() - 0.5) * D, py + l * 0.5], [px + (B() - 0.5) * D * 1.5, py + l]], D * (0.25 + B() * 0.7), k % 3 ? sh + "b0" : mixHex(lit, "#fff0c8", 0.4) + "90");
          }
          g.restore();
          for (let k = 0; k < 12; k++) {
            let s = B() < 0.5 ? -1 : 1,
              f = B() * 0.55,
              px = x + s * w * D * (0.3 + 0.6 * f ** 0.7),
              py = lerp(y0, y1, f) - D * 0.2,
              z = D * (0.8 + B() * 1.1);
            for (let [dy, c] of [[0.2, mixHex(sh, "#06181c", 0.5)], [0, mixHex(sh, "#3c7c5c", 0.4)], [-0.22, mixHex(lit, "#7cb06c", 0.5)]]) {
              g.fillStyle = c;
              g.beginPath();
              for (let j = -1; j <= 1; j++) g.ellipse(px + (s * 0.4 + j * 0.9) * z, py + dy * z - (j ? 0 : 0.2 * z), z * 0.72, z * 0.3, 0, 0, 7);
              g.fill();
            }
          }
        });
      let row = (sd, n, y, amp, w, lit, sh, ed) => {
        let B = rng(sd);
        for (let i = 0; i < n; i++) {
          let m = ((i + (B() - 0.5) * 0.7) / n) * 360,
            c = 1 - Math.exp(-(((m > 180 ? m - 360 : m) / 24) ** 2)) * 0.62; // 日のさす谷間をあける
          peak(m, (y + amp * B()) * c, w * (0.7 + B() * 0.6), lit, sh, ed, sd * 100 + i);
        }
      };
      row(3, 17, 15, 15, 8, "#8cb4a8", "#5c94a0", "#fff0c060");
      fadeDown(g, W, Y(18), Y(-3), "#ffe2a4", 0.72);
      row(7, 15, 10, 15, 8, "#5c8c84", "#2c6474", "#ffe8b050");
      fadeDown(g, W, Y(12), Y(-4), "#f8d090", 0.62);
      row(11, 13, 5, 15, 9, "#3c6c68", "#17424f", "#ffd89850");
      fadeDown(g, W, Y(7), Y(-6), "#d8c494", 0.7);
      // 谷にたまる雲
      let B = rng(31);
      for (let i = 0; i < 74; i++)
        near(B() * 360, (x) => {
          let y = Y(-3 + B() * 5),
            s = D * (1.6 + B() * 3);
          for (let [d, c] of [[0.35, "#8cacA8"], [0, "#e8dcb8"], [-0.25, "#fff6dc"]]) {
            g.fillStyle = c + "d0";
            g.beginPath();
            for (let j = -3; j <= 3; j++) { let r = s * (0.95 - abs(j) * 0.2); g.moveTo(x + j * s * 0.85 + r, y); g.ellipse(x + j * s * 0.85, y + d * s * 0.6, r, r * 0.6, 0, 0, 7); }
            g.fill();
          }
        });
      fadeDown(g, W, Y(1), Y(-8), "#cfd8c0", 0.8);
    },
    { fl },
  );
}
function stageTani(root, qual) {
  let R = rng(107),
    ink = inkUniforms({ sun: 1, rim: "#ffe0a0", rimK: 0.75, line: 0.018 }),
    uT = uni(0),
    sky = makeSky(root, {
      top: "#0a2c44",
      mid: "#2c7c84",
      low: "#ffdc94",
      sun: [0.05, 0.13, 1],
      sunC: "#fff4c8",
      sunR: 0.1,
      glow: "#ffb84c",
      gk: 0.95,
      cloud: "#f0b878",
      cloud2: "#1c4c60",
      ck: 0.95,
      star: 0.5,
      starR: 0.1,
      speed: 0.02,
    }),
    lights = makeLights(root, { sunC: "#ffe8b8", sunI: 2.7, pos: [-10, 15, -5], hs: "#9ce0e0", hg: "#4c5c4c", hi: 1.65 }, qual);
  taniPanorama(root, qual > 1 ? 8192 : 4096, rng(29), sky.uFl);
  makeGround(root, {
    r: TN_R,
    map: taniMap(qual > 1 ? 4096 : 2048, R),
    tile: yamaTile(R),
    ts: 3.4,
    tk: 0.4,
    uni: { uT },
    pars: "uniform float uT;",
    base: "",
    // うすく流れる水: 石のあいだだけ、空の色と、ゆれる光の網
    post: `{ vec2 p = vWp.xz; float wet = 1.0 - smoothstep(0.3, 0.52, dot(diffuseColor.rgb, vec3(0.333)) + 0.05); vec2 q = p * 0.62 + vec2(0.0, -uT * 0.5);
      float n = vn(q + vn(q * 1.7 + uT * 0.2) * 0.9), m = vn(q * 1.9 - vec2(uT * 0.12, uT * 0.3)); float w = smoothstep(0.075, 0.0, abs(n - 0.5)) + smoothstep(0.05, 0.0, abs(m - 0.5)) * 0.6;
      gl_FragColor.rgb += wet * (vec3(0.1, 0.2, 0.2) * (0.5 + n * 0.6) + w * vec3(0.36, 0.5, 0.44)); gl_FragColor.rgb += w * 0.07 * vec3(1.0, 0.9, 0.7); }`,
  });
  let at = new Atlas(2048),
    tx = {
      rock: rockTex(at, R, { top: "#a8b4a4", mid: "#6c8484", low: "#3c5864", dk: "#142c38", hi: "#f0e8c8", moss: "#5c8c54", my: 0.18 }, 400, 400),
      cliff: at.add(500, 500, (g, w, h) => {
        fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#8ca49c", 0.5, "#547880", 1, "#2c4c5c"));
        for (let k = 0; k < 120; k++) { let x = R() * w, y = R() * h, l = 60 + R() * 200; taper(g, [[x, y], [x + (R() - 0.5) * 30, y + l * 0.5], [x + (R() - 0.5) * 46, y + l]], 5 + R() * 20, ["#1c3c4c80", "#c8d4b460", "#3c606c90", "#a8b8a460"][k % 4]); }
        for (let k = 0; k < 16; k++) cracks(g, R, R() * w, R() * h, 1.2 + R() * 0.7, 160, 5, "#0c2430", "#e0e4c480");
        for (let k = 0; k < 60; k++) { g.fillStyle = ["#5c8c4c90", "#7cac5470", "#3c6c4c90"][k % 3]; g.beginPath(); g.ellipse(R() * w, R() ** 2 * h, 12 + R() * 34, 6 + R() * 14, 0, 0, 7); g.fill(); }
      }),
      bark: barkTex(at, R, { c: "#6c5048", hi: "#b8907c", dk: "#2c1c28" }),
      sugi: at.add(200, 260, (g, w, h) => {
        fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#7cb060", 0.55, "#3c7c54", 1, "#144448"));
        for (let k = 0; k < 130; k++) { let x = R() * w, y = R() * h; taper(g, [[x, y], [x + (R() - 0.5) * 10, y + 30 + R() * 26]], (v) => 7 * (1 - v), k % 3 ? "#a8d06c80" : "#0c343890"); }
      }),
      pine: pineTex(at, R, { hi: "#a8d06c", c: "#4c8c5c", dk: "#14404c" }),
      wood: woodTex(at, R, "#8c4c3c", { hi: "#d88c60", dk: "#3c1820" }),
      old: woodTex(at, R, "#7c685c", { hi: "#bca48c", dk: "#342830" }),
      rope: ropeTex(at, R),
      paper: paperTex(at),
      gold: goldTex(at),
      fern: at.add(160, 160, (g, w, h) => { fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#a8d068", 1, "#2c6c50")); for (let k = 0; k < 9; k++) taper(g, [[w / 2, h], [w * (0.05 + k * 0.11), 0]], 5, k % 2 ? "#e0f0a070" : "#1c4c4070"); }),
    },
    mat = inkMat(ink, null),
    cloth = inkMat(ink, null, { side: DoubleSide }),
    b = new Builder(),
    f = new Builder(),
    RK = { ln: "#0c2430", st: [0.5, 0.58, 0.72] },
    OL = { r: tx.old, ln: "#1c1420", st: [0.56, 0.5, 0.68] },
    spot = (a, D) => [sin(a) * D, cos(a) * D],
    BACK = (a) => abs(wrapAng(a)) < 0.95; // 大蛇のうずくまる方角
  // 川原のふちの岩
  for (let i = 0; i < 64; i++) {
    let a = ((i + R() * 0.8) / 64) * TAU;
    if (BACK(a)) continue;
    let D = TN_R + 0.1 + R() * 1.4;
    rock(b, R, sin(a) * D, -0.25, cos(a) * D, 0.4 + R() * 0.9, 0.55 + R() * 0.4, tx.rock, { f: RK, n: 8, m: 12 });
  }
  for (let i = 0; i < 20; i++) {
    let a = 1.05 + (i / 19) * (TAU - 2.1) + (R() - 0.5) * 0.1,
      D = 19.5 + R() * 5;
    rock(b, R, sin(a) * D, -1.2, cos(a) * D, 1.3 + R() * 1.7, 0.7 + R() * 0.5, tx.rock, { f: RK });
  }
  // 崖: 谷の両わきと、うしろ
  let cliff = (a, D, s, h) => {
    let [x, z] = spot(a, D);
    rock(b, R, x, -3, z, s, h / s, tx.cliff, { f: RK, n: 16, m: 22, k: 15 });
  };
  for (let [a, D, s, h] of [
    [1.12, 34, 8, 25], [1.42, 33, 7, 18], [1.75, 35, 9, 27], [2.1, 36, 8, 20], [2.46, 37, 8.6, 15], [2.86, 39, 8, 12],
    [-1.1, 34, 8, 24], [-1.4, 33, 7.4, 19], [-1.72, 35, 9, 29], [-2.08, 36, 8, 18], [-2.44, 37, 8.6, 16], [-2.84, 39, 8, 11], [3.14, 41, 8, 9],
    [0.78, 40, 8, 27], [-0.76, 40, 8, 25],
  ]) (qual || abs(a) < 2.2) && cliff(a, D, s, h);
  // 杉: まっすぐに立つ
  let sugi = (x, y, z, s, n = 6) => {
    b.at(x, y, z, 0, R() * 6, (R() - 0.5) * 0.06, s);
    b.tube([[0, -1, 0], [0, 3, 0], [0, 9.4, 0]], [[0.42, 0.42], [0.28, 0.28], [0.06, 0.06]], { r: tx.bark, ln: "#1c1020", st: [0.52, 0.44, 0.66], n: 6, m: 9 });
    for (let k = 0; k < n; k++) {
      let q = k / (n - 1),
        w = lerp(2.15, 0.6, q),
        y0 = 2.2 + k * (7 / n);
      b.surf(20, 5, (u, v) => { let a = u * TAU, r = w * v * (1 + 0.13 * sin(a * 7 + k * 2) * v); return [sin(a) * r, y0 + 2.1 - v * 2.2 - 0.26 * abs(sin(a * 3.5 + k)) * v, cos(a) * r]; }, { r: tx.sugi, ln: "#062028", st: [0.46, 0.58, 0.68], wrap: !0, flip: !0, lw: 1.1, w: (u, v) => v * 0.4 });
    }
    b.off();
  };
  for (let i = 0; i < (qual ? 30 : 16); i++) {
    let a = 1.05 + (i / 29) * (TAU - 2.1) + (R() - 0.5) * 0.12,
      D = 21.5 + R() * 7;
    sugi(...((p) => [p[0], -0.9, p[1]])(spot(a, D)), 0.8 + R() * 0.55);
  }
  for (let [a, D, s] of [[1.18, 19, 1.5], [-1.2, 19.2, 1.6], [1.62, 19.4, 1.3], [-1.75, 19, 1.4], [2.6, 19.8, 1.4], [-2.7, 19.5, 1.3]]) pine(b, R, ...((p) => [p[0], -0.5, p[1]])(spot(a, D)), s, { bark: tx.bark, pine: tx.pine }, 0.5);
  // 八つの門: 大蛇をむかえた門。しめ縄が切れかけている
  let gate = (a, brk) => {
    let [x, z] = spot(a, TN_R + 1.15);
    b.at(x, -0.3, z, 0, a + PI, brk ? 0.05 : 0, 1);
    let W = { r: tx.wood, ln: "#1c0818", st: [0.66, 0.46, 0.6] };
    for (let s of [-1, 1]) {
      b.tube([[s * 1.35, -0.3, 0], [s * 1.3, 1.8, 0], [s * 1.25, brk && s > 0 ? 2.7 : 3.9, 0]], [[0.2, 0.2], [0.17, 0.17], [0.16, 0.16]], { ...W, n: 5, m: 12 });
      b.tube([[s * 1.35, -0.3, 0], [s * 1.35, 0.35, 0]], 0.27, { ...OL, n: 2, m: 12 });
    }
    if (!brk) {
      beam(b, [[-2, 3.95, 0], [0, 3.82, 0], [2, 3.95, 0]], 0.17, 0.2, { ...W, k: 0.05 });
      beam(b, [[-2.15, 4.2, 0], [0, 4.05, 0], [2.15, 4.24, 0]], 0.12, 0.28, { ...OL, k: 0.05 });
    }
    beam(b, brk ? [[-1.75, 3.2, 0], [0.4, 2.6, 0.2], [1.5, 1.2, 0.5]] : [[-1.6, 3.1, 0], [1.6, 3.1, 0]], 0.1, 0.16, { ...W });
    b.off();
    let y = brk ? 2.4 : 2.7,
      q = (u) => { let v = (u - 0.5) * 2.4; return [x + cos(a + PI) * v, y - 0.35 * (1 - (2 * u - 1) ** 2), z - sin(a + PI) * v]; };
    f.tube([q(0), q(0.25), q(0.5), q(0.75), q(1)], [[0.05, 0.05], [0.12, 0.12], [0.16, 0.16], [0.12, 0.12], [0.05, 0.05]], { r: tx.rope, ln: "#4a2c18", st: [0.7, 0.56, 0.62], n: 16, m: 9, uv: (u, v) => [u, (v * 4) % 1] });
    for (let u of [0.25, 0.5, 0.75]) { let [X, Y, Z] = q(u); shide(f, X, Y - 0.1, Z, 0.75, a + PI, { r: tx.paper }); }
  };
  [1.16, 1.62, 2.1, 2.62, -1.16, -1.62, -2.1, -2.62].forEach((a, i) => gate(a, i === 3 || i === 5));
  // こわれた桟敷と、しだ
  for (let [a, n] of [[2.92, 5], [-3.0, 4], [1.88, 4], [-1.4, 3]]) {
    let [x, z] = spot(a, TN_R + 1.6);
    b.at(x, -0.2, z, 0, a + 0.4, 0);
    for (let k = 0; k < n; k++) beam(b, [[-1.2 + R() * 0.4, 0.12 + k * 0.05, k * 0.42 - 0.8], [1.2 + R() * 0.5, 0.2 + R() * 0.34, k * 0.42 - 0.8 + (R() - 0.5) * 0.3]], 0.17, 0.05, { ...OL });
    b.off();
  }
  for (let i = 0; i < (qual ? 80 : 40); i++) {
    let a = 1.0 + R() * (TAU - 2),
      D = TN_R + 0.3 + R() * 3.4,
      [x, z] = spot(a, D),
      s = 0.5 + R() * 0.6;
    for (let k = 0; k < 7; k++) {
      let q = (k / 7) * TAU + R();
      f.surf(2, 6, (u, v) => { let w = (u - 0.5) * 0.26 * s * sin(PI * (0.1 + v * 0.88)), r = v * 0.95 * s; return [x + sin(q) * r + cos(q) * w, -0.15 + s * (1.5 * v - 1.15 * v * v), z + cos(q) * r - sin(q) * w]; }, { r: tx.fern, ln: "#0c3030", st: [0.48, 0.6, 0.66], lw: 0, uv: (u, v) => [u, 1 - v], w: (u, v) => v * v });
    }
  }
  let map = at.texture();
  mat.t.map = cloth.t.map = map;
  addMesh(b, mat, root);
  addMesh(f, cloth, root, { line: !1 });
  cloth.gu.uWv.value.set(0.14, 0.2);
  // 谷川
  let VS = "varying vec3 vP; varying vec2 v; void main(){ v = uv; vP = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }",
    river = new Mesh(
      new RingGeometry(14, 260, 96, 8),
      new ShaderMaterial({
        uniforms: { uT, uS: sky.uSun },
        vertexShader: VS,
        fragmentShader: `uniform float uT; uniform vec3 uS; varying vec3 vP; ${GLSL_NOISE} void main(){ vec2 p = vP.xz; float d = length(p); vec2 q = vec2(p.x * 0.34, p.y * 0.16 + uT * 0.75); float n = vn(q + vn(q * 2.1) * 0.8) * 0.65 + vn(q * 2.7) * 0.35;
          vec3 c = mix(vec3(0.05, 0.22, 0.28), vec3(0.12, 0.42, 0.45), smoothstep(0.36, 0.42, n)); c = mix(c, vec3(0.42, 0.72, 0.68), smoothstep(0.56, 0.59, n)); c = mix(c, vec3(0.94, 1.0, 0.94), smoothstep(0.68, 0.71, n));
          vec3 V = normalize(vP - cameraPosition); float g = pow(max(dot(normalize(V * vec3(1.0, -1.0, 1.0) + vec3((n - 0.5) * 0.3, 0.0, 0.0)), uS), 0.0), 26.0); c += vec3(1.0, 0.72, 0.34) * g * (0.5 + n * 0.8); c = mix(c, vec3(0.95, 0.88, 0.66), smoothstep(40.0, 200.0, d) * 0.85); gl_FragColor = vec4(c, 1.0); ${GLSL_CS}}`,
      }),
    );
  river.rotation.x = -PI / 2;
  river.position.y = -0.62;
  root.add(river);
  // 滝: 左右の崖から
  let fall = (a, D, w, h) => {
    let [x, z] = spot(a, D),
      m = new Mesh(
        new tr(w, h, 10, 24),
        new ShaderMaterial({
          transparent: !0,
          uniforms: { uT },
          vertexShader: "uniform float uT; varying vec2 v; void main(){ v = uv; vec3 p = position; p.z += (1.0 - uv.y) * 2.2 - pow(uv.y, 9.0) * 5.0 + sin(uv.x * 9.0 + uv.y * 5.0) * 0.16; p.x *= 1.0 + 0.3 * (1.0 - uv.y); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }",
          fragmentShader: `uniform float uT; varying vec2 v; ${GLSL_NOISE} void main(){ float y = v.y * 4.4 + uT * 1.7, n = vn(vec2(v.x * 15.0, y * 1.5)) * 0.6 + vn(vec2(v.x * 34.0, y * 2.6)) * 0.4, e = min(v.x, 1.0 - v.x); vec3 c = mix(vec3(0.2, 0.5, 0.58), vec3(0.56, 0.84, 0.84), smoothstep(0.34, 0.37, n)); c = mix(c, vec3(1.0, 1.0, 0.94), smoothstep(0.5, 0.53, n)); c = mix(c, vec3(1.0, 0.97, 0.86), smoothstep(0.24, 0.0, v.y + 0.1 * n)); float al = smoothstep(0.0, 0.1, e - 0.05 * n); gl_FragColor = vec4(c, al); ${GLSL_CS}}`,
        }),
      );
    m.position.set(x, h / 2 - 1, z);
    m.rotation.y = a + PI;
    root.add(m);
    return [x, z];
  };
  let FL = [fall(1.26, 26.5, 5, 17), fall(-1.56, 26, 5.6, 19), fall(2.3, 28, 3.6, 13), fall(-2.28, 28.5, 4, 12)];
  // 川ぎり
  let mist = new Mesh(
    new RingGeometry(13, 70, 64, 8),
    new ShaderMaterial({
      transparent: !0,
      depthWrite: !1,
      uniforms: { uT },
      vertexShader: VS,
      fragmentShader: `uniform float uT; varying vec3 vP; ${GLSL_NOISE} void main(){ vec2 p = vP.xz; float d = length(p), n = fbm(p * 0.08 + vec2(uT * 0.03, uT * 0.07) + fbm(p * 0.19) * 0.7), a = smoothstep(0.4, 0.66, n) * smoothstep(14.5, 21.0, d) * smoothstep(70.0, 40.0, d) * 0.72; gl_FragColor = vec4(vec3(0.98, 0.93, 0.78) * a, a); ${GLSL_CS}}`,
      blending: CustomBlending,
      blendSrc: OneFactor,
      blendDst: OneMinusSrcAlpha,
    }),
  );
  mist.rotation.x = -PI / 2;
  mist.position.y = 0.7;
  mist.renderOrder = 2;
  root.add(mist);
  return {
    sky,
    ...lights,
    fog: ["#d8cc9c", 46, 280],
    S: ink,
    dust: "#a8ccc4",
    ember: "#ffe08a",
    kick() {},
    update(dt, t) {
      uT.value = t;
      ink.uTm.value = t;
      if (this.fx && rnd() < dt * 7) {
        let [x, z] = FL[(rnd() * 4) | 0];
        this.fx.dot({ x: x * 0.93 + (rnd() - 0.5) * 5, y: 0.2, z: z * 0.93 + (rnd() - 0.5) * 3, vx: (rnd() - 0.5) * 1.2, vy: 1 + rnd() * 1.4, vz: (rnd() - 0.5) * 1.2, r0: 0.9, r1: 2.4, life: 2.6, k: 1, a: 0.34, c: "#f4f4dc" });
      }
    },
  };
}
