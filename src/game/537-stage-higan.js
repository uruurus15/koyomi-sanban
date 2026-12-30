/* がしゃどくろの舞台「彼岸の野」: 三途の川のほとり。大きな入り日と、いちめんの彼岸花、流れる灯籠 */
var HG_R = ARENA_R + 1.4,
  HG_GAP = (a) => GS_ANG.some((q) => abs(wrapAng(a - q)) < 0.34);
/** ふみかためられた土。枯れ草の筆あと、ちった花びら、うもれた骨 */
function higanMap(S, R) {
  let [c, g] = canvas2(S),
    k = S / (HG_R * 2),
    X = (v) => (v + HG_R) * k,
    o = k / 135;
  g.fillStyle = "#8a8884";
  g.fillRect(0, 0, S, S);
  for (let i = 0; i < 260; i++) {
    let x = R() * S,
      y = R() * S,
      r = (90 + R() * 330) * o,
      G = g.createRadialGradient(x, y, 4, x, y, r),
      q = ["#aea498", "#6c7880", "#988e8a", "#78868a"][i % 4];
    G.addColorStop(0, q + "70");
    G.addColorStop(1, q + "00");
    g.fillStyle = G;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // 土のひだ。まん中をとりまくように
  for (let i = 0; i < 2600; i++) {
    let a = R() * TAU,
      r = sqrt(R()) * HG_R,
      cx = 5 * sin(i * 0.37),
      cz = 5 * cos(i * 0.53),
      w = (0.04 + R() * 0.16) / max(0.4, r / 6),
      P = [];
    for (let j = 0; j <= 4; j++) P.push([X(cx + cos(a + w * j) * (r + 0.1 * sin(j + i))), X(cz + sin(a + w * j) * (r + 0.1 * sin(j + i)))]);
    taper(g, P, (3 + R() * 12) * o, ["#c4baa8", "#5c6872", "#a89c94", "#6c7a80"][i % 4] + "48");
  }
  for (let i = 0; i < 44; i++) cracks(g, R, X((R() - 0.5) * 26), X((R() - 0.5) * 26), R() * 6, (90 + R() * 240) * o, 3.4 * o, "#33363fb0", "#b8b0a470");
  // 枯れ草のかたまり
  for (let i = 0; i < 520; i++) {
    let a = R() * TAU,
      r = HG_R * (0.45 + 0.55 * sqrt(R())),
      x = X(cos(a) * r),
      y = X(sin(a) * r);
    for (let j = 0; j < 7; j++) {
      let q = (R() - 0.5) * 2.4,
        l = (16 + R() * 34) * o;
      taper(g, [[x, y], [x + sin(q) * l * 0.6, y - cos(q) * l * 0.6], [x + sin(q * 1.4) * l, y - cos(q * 1.4) * l]], 4.4 * o, ["#5c7468", "#83906c", "#3c5656", "#a39a72"][(i + j) % 4] + "d0");
    }
  }
  // 小石
  for (let i = 0; i < 700; i++) {
    let x = R() * S,
      y = R() * S,
      r = (3 + R() * 9) * o;
    g.fillStyle = "#30343ea0";
    g.beginPath();
    g.ellipse(x + 2 * o, y + 3 * o, r, r * 0.8, i, 0, 7);
    g.fill();
    g.fillStyle = ["#a8a29a", "#8c8c90", "#c0b8a8"][i % 3];
    g.beginPath();
    g.ellipse(x, y, r * 0.92, r * 0.72, i, 0, 7);
    g.fill();
  }
  // うもれた骨
  for (let i = 0; i < 26; i++) {
    let a = R() * TAU,
      r = HG_R * (0.3 + 0.65 * R()),
      l = (22 + R() * 26) * o;
    g.save();
    g.translate(X(cos(a) * r), X(sin(a) * r));
    g.rotate(R() * 6);
    for (let [m, w] of [["#3a3640", 5 * o], ["#e4d8bc", 0]]) {
      g.fillStyle = m;
      g.strokeStyle = m;
      g.lineWidth = 9 * o + w;
      g.beginPath();
      g.moveTo(-l, 0);
      g.lineTo(l, 0);
      g.stroke();
      for (let s of [-1, 1])
        for (let q of [-1, 1]) {
          g.beginPath();
          g.arc(s * l, q * 6 * o, 7 * o + w / 2, 0, 7);
          g.fill();
        }
    }
    g.restore();
  }
  // 花びら。ふちほど多い
  for (let i = 0; i < 1500; i++) {
    let a = R() * TAU,
      r = HG_R * (i % 4 ? 0.62 + 0.38 * sqrt(R()) : sqrt(R())),
      x = X(cos(a) * r),
      y = X(sin(a) * r),
      l = (12 + R() * 20) * o,
      e = R() * 6,
      b = (R() - 0.5) * 1.2,
      P = (d) => [[x + d, y + d], [x + d + cos(e) * l * 0.6, y + d + sin(e) * l * 0.6], [x + d + cos(e + b) * l, y + d + sin(e + b) * l]];
    taper(g, P(3 * o), 8 * o, "#2a2430a0");
    taper(g, P(0), 7 * o, ["#a83044", "#c8485a", "#8a2840", "#d8685c"][i % 4]);
  }
  let v = g.createRadialGradient(S / 2, S / 2, S * 0.3, S / 2, S / 2, S * 0.5);
  v.addColorStop(0, "#24344000");
  v.addColorStop(1, "#1c2c3c90");
  g.fillStyle = v;
  g.fillRect(0, 0, S, S);
  return canvasTex(c, { an: 16 });
}
/** 彼岸花の絵を四とおり */
function lilyTex(R) {
  let W = 256,
    H = 512,
    [c, g] = canvas2(W * 4, H);
  for (let v = 0; v < 4; v++) {
    g.save();
    g.beginPath();
    g.rect(v * W + 2, 0, W - 4, H);
    g.clip();
    let bx = v * W + W / 2,
      hx = bx + (v - 1.5) * 14,
      hy = 150;
    // 茎と、つぼみの節
    let St = [[bx, H], [bx + (v - 1.5) * 4, H * 0.7], [hx, hy + 60], [hx, hy + 6]];
    g.lineCap = "round";
    for (let [q, w] of [["#0c2a30", 15], ["#3c8064", 9], ["#86bc80", 3]]) {
      g.beginPath();
      g.moveTo(...St[0]);
      g.bezierCurveTo(...St[1], ...St[2], ...St[3]);
      line(g, q, w);
    }
    // しべ
    for (let k = 0; k < 13; k++) {
      let a = -PI / 2 + ((k / 12) - 0.5) * 3.7 + (R() - 0.5) * 0.1,
        r = 92 + R() * 22,
        ex = hx + cos(a) * r,
        ey = hy + sin(a) * r * 0.92 - 12;
      for (let [q, w] of [["#5c0c24", 5.5], ["#ff6a58", 2.6]]) {
        g.beginPath();
        g.moveTo(hx, hy);
        g.quadraticCurveTo(hx + cos(a) * r * 0.75, hy + sin(a) * r * 0.4 + 16, ex, ey);
        line(g, q, w);
      }
      g.fillStyle = "#ffd07a";
      g.beginPath();
      g.arc(ex, ey, 4.6, 0, 7);
      g.fill();
    }
    // そりかえる花びら
    for (let k = 0; k < 11; k++) {
      let a = -PI / 2 + ((((k * 5) % 11) / 10) - 0.5) * 4.3,
        r = 66 + R() * 20,
        s = cos(a) >= 0 ? 1 : -1,
        mx = hx + cos(a) * r * 0.86,
        my = hy + sin(a) * r * 0.8 - 8,
        ex = mx + s * (10 + R() * 14) * abs(cos(a) + 0.2 * s),
        ey = my + 26 + R() * 12,
        P = [[hx, hy], [lerp(hx, mx, 0.6), lerp(hy, my, 0.75) - 8], [mx, my], [ex, ey]];
      taper(g, P, 25, "#5c0820");
      taper(g, P, 17, ["#d8203a", "#f03c44", "#c01838"][k % 3]);
      taper(g, P.map(([x, y]) => [x - 1, y - 3]), 5, "#ff9a84");
    }
    g.restore();
  }
  let t = canvasTex(c, { an: 4 });
  t.premultiplyAlpha = !1;
  return t;
}
/** 遠景: 入り日をせおった山なみと、向こう岸 */
function higanPanorama(root, width, R, fl) {
  panorama(
    root,
    width,
    -7,
    30,
    (g, W, H, X, Y, D) => {
      let near = (m, f) => {
        for (let _ of [0, W, -W]) (g.save(), g.translate(_, 0), f(X(m)), g.restore());
      };
      // たなびく雲
      for (let i = 0; i < 26; i++) {
        let m = R() * 360,
          y = 7 + R() * 15,
          w = (22 + R() * 40) * D,
          h = (0.5 + R() * 1.1) * D;
        near(m, (x) => {
          for (let q = 0; q < 3; q++) {
            let yy = Y(y) + q * h * 0.7,
              ww = w * (1 - q * 0.22);
            g.fillStyle = ["#f6b48ab0", "#c8706890", "#4c5a7070"][q];
            g.beginPath();
            g.ellipse(x + q * D * 2, yy, ww, h * (1 - q * 0.2), 0, 0, 7);
            g.fill();
          }
        });
      }
      let range = (seed, base, amp, n, lit, sh) => {
        let A = rng(seed),
          P = [];
        for (let i = 0; i < n; i++) P.push([((i + (A() - 0.5) * 0.6) / n) * 360, base + amp * (0.3 + 0.7 * A()), (360 / n) * (1 + A() * 0.7)]);
        P.sort((a, b) => b[1] - a[1]);
        for (let [m, h, w] of P)
          near(m, (x) => {
            let B = rng((m * 31 + seed) | 0),
              top = Y(h),
              bot = Y(-6),
              L = [[x, top]],
              Q = [];
            for (let s = 1; s <= 12; s++) {
              let f = s / 12;
              L.push([x + w * D * f ** 1.3 + (B() - 0.5) * D * 1.4, lerp(top, bot, f) + (B() - 0.5) * D * 0.6]);
              Q.unshift([x - w * D * f ** 1.3 + (B() - 0.5) * D * 1.4, lerp(top, bot, f) + (B() - 0.5) * D * 0.6]);
            }
            g.beginPath();
            for (let p of [...L, ...Q]) g.lineTo(...p);
            g.closePath();
            g.fillStyle = lgrad(g, 0, top, 0, bot, 0, sh, 0.5, lit, 1, lit);
            g.fill();
            g.lineWidth = D * 0.12;
            g.strokeStyle = "#ffc89a50";
            g.stroke();
            g.save();
            g.clip();
            for (let k = 0; k < 8; k++) {
              let f = 0.08 + B() * 0.5,
                s = B() < 0.5 ? 1 : -1,
                px = x + s * w * D * f * 0.5,
                py = lerp(top, bot, f * 0.8);
              taper(g, [[px, py], [px + s * D * w * 0.08, py + D * 2.4], [px + s * D * w * 0.24, py + D * 6]], D * (0.6 + B() * 1.2), sh + "a0");
            }
            g.restore();
          });
      };
      range(3, 6, 9, 9, "#6c7c88", "#3a5868");
      fadeDown(g, W, Y(9), Y(-1), "#f0a88c", 0.55);
      range(8, 2.6, 5.5, 13, "#40606c", "#1c3c4c");
      fadeDown(g, W, Y(4), Y(-3), "#d88c84", 0.5);
      // 向こう岸: 柳と小さな鳥居、灯
      let B = rng(77);
      for (let i = 0; i < 70; i++)
        near(B() * 360, (x) => {
          let y = Y(-1.4),
            s = D * (0.7 + B() * 1.2);
          g.fillStyle = "#16303c";
          g.beginPath();
          g.ellipse(x, y - s * 0.7, s * 1.5, s, 0, 0, 7);
          g.fill();
          for (let k = -4; k <= 4; k++) taper(g, [[x + k * s * 0.3, y - s], [x + k * s * 0.42, y], [x + k * s * 0.44, y + s * 0.9]], s * 0.3, "#16303c");
        });
      g.fillStyle = "#132a36";
      g.fillRect(0, Y(-1.2), W, H);
      for (let i = 0; i < 90; i++)
        near(B() * 360, (x) => {
          let y = Y(-1.3 - B() * 0.5),
            G = g.createRadialGradient(x, y, 0, x, y, D * 0.8);
          G.addColorStop(0, "#fff0b0");
          G.addColorStop(0.25, "#ffb050c0");
          G.addColorStop(1, "#ff8a3000");
          g.fillStyle = G;
          g.fillRect(x - D, y - D, D * 2, D * 2);
        });
      fadeDown(g, W, Y(1), Y(-6), "#e89a80", 0.35);
    },
    { fl },
  );
}
function stageHigan(root, qual) {
  let R = rng(94),
    ink = inkUniforms({ sun: 1, rim: "#ffb088", rimK: 0.75, line: 0.018 }),
    uT = uni(0),
    uPush = uni(new Vector4(0, 0, 0, 0)),
    sky = makeSky(root, {
      top: "#0c2438",
      mid: "#2c7078",
      low: "#ffb890",
      sun: [0.12, 0.2, 1],
      sunC: "#ffa878",
      sunR: 0.24,
      glow: "#ff8a5c",
      gk: 0.75,
      cloud: "#e88c74",
      cloud2: "#2a5868",
      ck: 0.45,
      star: 0.7,
      starR: 0.1,
      speed: 0.008,
    }),
    lights = makeLights(root, { sunC: "#ffdcc0", sunI: 2.6, pos: [11, 15, -4], hs: "#8cc8d0", hg: "#6a4a58", hi: 1.7 }, qual);
  higanPanorama(root, qual > 1 ? 8192 : 4096, rng(29), sky.uFl);
  makeGround(root, {
    r: HG_R,
    map: higanMap(qual > 1 ? 4096 : 2048, R),
    tile: yamaTile(R),
    ts: 3.6,
    tk: 0.6,
    uni: { uT },
    pars: "uniform float uT;",
    base: "diffuseColor.rgb *= 0.78 + 0.32 * smoothstep(0.34, 0.62, fbm(p * 0.09 + vec2(uT * 0.02, uT * 0.014)));",
  });
  // 岸から川へ
  let at = new Atlas(2048),
    tx = {
      st: stoneTex(at, R, { c: "#808c94", hi: "#c8d0d0", dk: "#414c5c", moss: "#56785e" }),
      rock: rockTex(at, R, { top: "#a8a8a4", mid: "#747c86", low: "#4a5566", dk: "#242c3a", hi: "#dcd4c8", moss: "#4c7464", my: 0.05 }, 360, 360),
      wood: woodTex(at, R, "#6c5c5c", { hi: "#b8a498", dk: "#30282f" }),
      bark: barkTex(at, R, { c: "#5c5458", hi: "#a89a98", dk: "#26222c" }),
      soil: at.add(320, 200, (g, w, h) => {
        fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#4c6860", 0.5, "#3a4e54", 1, "#26343f"));
        streaksV(g, R, w, h, 170, "#7c9a7c70", 30, 4);
        streaksV(g, R, w, h, 170, "#1c3038a0", 34, 4);
        specks(g, R, w, h, 240, ["#c02c44", "#e85058", "#8a2038"], 2, 5);
      }),
      bone: at.add(220, 220, (g, w, h) => {
        fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#e8dcc4", 0.6, "#bcae9c", 1, "#80787c"));
        streaksV(g, R, w, h, 40, "#6c606860", 60, 4);
        for (let k = 0; k < 6; k++) cracks(g, R, R() * w, R() * h, R() * 6, 60, 2.4, "#4a404c", "#fff8e070");
      }),
      bib: at.add(120, 120, (g, w, h) => {
        fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#f04a4c", 1, "#a01c38"));
        streaksV(g, R, w, h, 14, "#7a102c70", 50, 5);
      }),
      rope: ropeTex(at, R),
      paper: paperTex(at),
      glow: glowTex(at, "#fff6cc", "#ff9c48"),
      leaf: at.ramp(0, "#5c8a68", 0.5, "#3a6858", 1, "#1c4048"),
      sotoba: at.add(90, 420, (g, w, h) => {
        fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#c8b498", 1, "#7c6a64"));
        streaksV(g, R, w, h, 40, "#5a484840", 160, 4);
        g.fillStyle = "#2c2430";
        for (let k = 0; k < 7; k++) {
          let y = 84 + k * 44;
          g.fillRect(28, y, 34, 5);
          g.fillRect(42, y - 10, 5, 30);
          k % 2 ? g.fillRect(30, y + 14, 28, 4) : (g.fillRect(28, y - 10, 5, 16), g.fillRect(56, y + 8, 5, 14));
        }
      }),
    },
    mat = inkMat(ink, null),
    cloth = inkMat(ink, null, { side: DoubleSide }),
    b = new Builder(),
    f = new Builder(),
    RK = { ln: "#1c2230", st: [0.5, 0.54, 0.72] },
    ST = { r: tx.st, ln: "#1c2232", st: [0.52, 0.56, 0.76] },
    WD = { r: tx.wood, ln: "#1c161f", st: [0.54, 0.48, 0.66] },
    BN = { r: tx.bone, ln: "#3a3040", st: [0.6, 0.56, 0.74] };
  b.surf(72, 6, (u, v) => {
    let a = u * TAU,
      r = HG_R - 0.2 + v * 15;
    return [sin(a) * r, -0.02 - 1.5 * v ** 2.4 + 0.24 * sin(a * 11 + v * 5) * v * (1 - v), cos(a) * r];
  }, { r: tx.soil, ln: "#1c2830", st: [0.5, 0.56, 0.7], lw: 0, wrap: !0, flip: !0, uv: (u, v) => [abs(((u * 12) % 1) * 2 - 1), v] });
  let spot = (a, D) => [sin(a) * D, cos(a) * D];
  // 五輪塔と墓石
  let gorin = (x, z, s, yaw, tilt) => {
    b.at(x, -0.05, z, tilt, yaw, tilt * 0.7, s);
    beam(b, [[0, -0.1, 0], [0, 0.62, 0]], 0.46, 0.46, { ...ST, up: [0, 0, 1], k: 0.1 });
    b.ball(0, 0.98, 0, 0.45, 0.4, 0.45, { ...ST, n: 9, m: 14 });
    b.surf(4, 3, (u, v) => { let q = u * TAU + PI / 4, r = [0.3, 0.72, 0.68, 0.16][Math.round(v * 3)]; return [sin(q) * r, 1.32 + [0, 0.05, 0.2, 0.52][Math.round(v * 3)], cos(q) * r]; }, { ...ST, wrap: !0, uv: (u, v) => [(u * 4) % 1, v] });
    b.ball(0, 1.92, 0, 0.23, 0.13, 0.23, { ...ST, n: 6, m: 10 });
    b.ball(0, 2.14, 0, 0.19, 0.24, 0.19, { ...ST, n: 7, m: 10, f: (p, q) => 1 - 0.25 * max(0, q) });
    b.off();
  };
  let haka = (x, z, s, yaw, tilt) => {
    b.at(x, -0.05, z, tilt, yaw, tilt * -0.8, s);
    beam(b, [[0, -0.1, 0], [0, 0.24, 0]], 0.62, 0.52, { ...ST, up: [0, 0, 1], k: 0.1 });
    beam(b, [[0, 0.24, 0], [0, 0.44, 0]], 0.46, 0.38, { ...ST, up: [0, 0, 1], k: 0.1 });
    beam(b, [[0, 0.44, 0], [0, 1.42, 0]], 0.3, 0.24, { ...ST, up: [0, 0, 1], k: 0.14 });
    b.ball(0, 1.42, 0, 0.29, 0.1, 0.23, { ...ST, n: 5, m: 10 });
    b.off();
  };
  let sotoba = (x, z, h, yaw, tilt) => {
    b.at(x, 0, z, tilt, yaw, tilt * 0.6);
    let w = 0.13;
    b.plate([-w, -0.3, w, -0.3, w, h * 0.7, w * 0.7, h * 0.74, w, h * 0.78, w * 0.7, h * 0.83, w, h * 0.88, 0, h, -w, h * 0.88, -w * 0.7, h * 0.83, -w, h * 0.78, -w * 0.7, h * 0.74, -w, h * 0.7], 0.04, { r: tx.sotoba, ln: "#241c26", st: [0.6, 0.52, 0.7], rings: 1, lw: 0.7 });
    b.off();
  };
  // 地蔵。赤いよだれかけ
  let jizo = (x, z, s, yaw) => {
    b.at(x, -0.05, z, 0, yaw, 0, s);
    lathe(b, 0, 0, 0, [[0.5, -0.1], [0.52, 0.12], [0.4, 0.22], [0.36, 0.3]], { ...ST, m: 12 });
    b.ball(0, 0.78, 0, 0.36, 0.56, 0.3, { ...ST, n: 10, m: 16 });
    b.ball(0, 1.42, 0.02, 0.27, 0.31, 0.27, { ...ST, n: 10, m: 16 });
    for (let q of [-1, 1]) {
      b.ball(q * 0.27, 1.38, 0, 0.05, 0.13, 0.07, { ...ST, n: 5, m: 7, lw: 0.6 });
      b.tube([[q * 0.17, 1.42, 0.26], [q * 0.11, 1.4, 0.285], [q * 0.05, 1.42, 0.29]], 0.013, { r: tx.rock, ln: "#1c2232", b: -0.8, n: 5, m: 4, lw: 0 });
    }
    b.surf(12, 5, (u, v) => { let q = (u - 0.5) * 2.7; return [sin(q) * (0.3 + v * 0.12), 1.16 - v * 0.46 * (1 - 0.3 * abs(u - 0.5) * 2), cos(q) * (0.27 + v * 0.11)]; }, { r: tx.bib, ln: "#3a0818", st: [0.7, 0.4, 0.55], lw: 0.8, uv: (u, v) => [u, v] });
    b.off();
  };
  // 大きなあばら骨が、野からつき出ている
  let ribs = (x, z, s, yaw, n) => {
    b.at(x, -0.3, z, 0, yaw, 0, s);
    for (let k = 0; k < n; k++)
      for (let q of [-1, 1]) {
        let h = 3.1 - abs(k - (n - 1) / 2) * 0.35,
          zz = (k - (n - 1) / 2) * 0.95,
          br = (k * 7 + (q > 0 ? 3 : 0)) % 5 === 0 ? 0.5 : 1;
        b.tube([[q * 1.5, -0.3, zz], [q * 1.75, h * 0.4 * br, zz + 0.06], [q * 1.25, h * 0.82 * br, zz + 0.14], [q * (br < 1 ? 1.1 : 0.4), h * br, zz + 0.22]], [[0.2, 0.17], [0.19, 0.16], [0.15, 0.13], [0.03, 0.03]], { ...BN, n: 14, m: 9 });
      }
    for (let k = 0; k < n + 2; k++) b.ball(0, 0.22, (k - (n + 1) / 2) * 0.82, 0.3, 0.26, 0.3, { ...BN, n: 6, m: 9 });
    b.off();
  };
  // 柳。たれる葉は布とおなじ仕組みでゆれる
  let willow = (x, z, s, yaw) => {
    let P = (a, h, r) => [x + sin(yaw + a) * r * s, h * s, z + cos(yaw + a) * r * s];
    b.tube([P(0, -0.3, 0), P(0, 1.6, 0.3), P(0.3, 3.4, 0.2), P(0.6, 5, 0.9)], [[0.7 * s, 0.62 * s], [0.42 * s, 0.4 * s], [0.34 * s, 0.32 * s], [0.16 * s, 0.16 * s]], { r: tx.bark, ln: "#140e18", st: [0.46, 0.44, 0.64], n: 20, m: 14, shape: (a) => { let k = 1 + 0.12 * sin(a * 5); return [cos(a) * k, sin(a) * k]; } });
    for (let k = 0; k < 7; k++) {
      let a = (k / 7) * TAU,
        r = 2 + R() * 1.3,
        h = 5.6 + R() * 1.3,
        T = [P(0.4, 3.2 + (k % 3) * 0.5, 0.4), P(a, h - 0.3, r * 0.5), P(a, h, r), P(a, h - 0.8, r * 1.25)];
      b.tube(T, [[0.17 * s, 0.17 * s], [0.12 * s, 0.12 * s], [0.07 * s, 0.07 * s], [0.02, 0.02]], { r: tx.bark, ln: "#140e18", st: [0.46, 0.44, 0.64], n: 12, m: 7 });
      for (let j = 0; j < 7; j++) {
        let q = 0.45 + (j / 7) * 0.62,
          [ax, ay, az] = sampleRow(T, q),
          L = (1.8 + R() * 2.2) * s,
          ya = R() * 6;
        ax += (R() - 0.5) * 0.7 * s;
        az += (R() - 0.5) * 0.7 * s;
        f.surf(2, 7, (u, v) => { let w = (u - 0.5) * 0.34 * s * sin(PI * (0.12 + v * 0.86)); return [ax + cos(ya) * w + 0.2 * sin(v * 3 + ya) * v, ay - v * L, az + sin(ya) * w + 0.2 * cos(v * 2 + ya) * v]; }, { r: tx.leaf, ln: "#0c2028", st: [0.44, 0.56, 0.66], lw: 0, w: (u, v) => v * 0.9, uv: (u, v) => [0.5, v] });
      }
    }
  };
  // 石灯籠のかわりに、竹ざおの提灯
  let lamp = (x, z, yaw) => {
    b.at(x, 0, z, 0, yaw, 0);
    b.tube([[0, -0.2, 0], [0.04, 1.6, 0], [0, 2.9, 0], [0.5, 3.4, 0], [0.86, 3.2, 0]], [[0.05, 0.05], [0.045, 0.045], [0.02, 0.02]], { ...WD, n: 14, m: 7 });
    b.tube([[0.86, 3.2, 0], [0.86, 2.92, 0]], 0.012, { ...WD, n: 2, m: 5 });
    b.ball(0.86, 2.52, 0, 0.29, 0.4, 0.29, { r: tx.glow, ln: "#5a2410", st: [1, 0.86, 0.72], b: 1.5, n: 10, m: 14, uv: (u, v) => [0.5, 0.2 + 0.7 * v] });
    for (let q of [2.14, 2.9]) lathe(b, 0.86, q, 0, [[0.14, -0.04], [0.15, 0.04], [0, 0.05]], { ...WD, m: 10 });
    b.off();
  };
  for (let [a, D, s, k] of [
    [0.56, 17, 1, 0], [0.72, 19.4, 1.2, 1], [0.92, 16.8, 0.9, 0], [1.06, 18.6, 1.1, 0], [-0.62, 17.2, 1.1, 1], [-0.8, 19, 1, 0], [-1.02, 17, 1, 0], [1.42, 17.8, 1.1, 1],
    [2.62, 17.2, 1, 0], [2.86, 19, 1.2, 1], [-2.7, 17, 1, 0], [-2.92, 18.8, 1.1, 0], [-1.46, 18.2, 1, 0], [-1.62, 16.8, 1.1, 1], [3.1, 17.4, 1, 0], [1.6, 20.4, 1, 0],
  ]) {
    let [x, z] = spot(a, D);
    (k ? gorin : haka)(x, z, s, a + PI + (R() - 0.5) * 0.7, (R() - 0.5) * 0.22);
    for (let i = 0; i < 2; i++) sotoba(x + (R() - 0.5) * 1.5 + sin(a) * 0.9, z + (R() - 0.5) * 1.5 + cos(a) * 0.9, 2.3 + R() * 1.1, a + PI + (R() - 0.5) * 0.5, (R() - 0.5) * 0.26);
  }
  for (let i = 0; i < 6; i++) {
    let a = 1.2 + i * 0.075;
    jizo(...spot(a, HG_R + 0.9), 0.85 + (i % 2) * 0.12, a + PI);
    a = -1.2 - i * 0.075;
    jizo(...spot(a, HG_R + 0.9), 0.88 + (i % 3) * 0.08, a + PI);
  }
  for (let [a, D, s, n, y] of [[0.42, 25.5, 1.25, 5, 0.5], [-0.46, 27, 1.5, 6, -0.7], [2.5, 24, 1.1, 4, 1.2], [-1.86, 25.5, 1.3, 5, 0.3], [1.74, 25, 1.4, 5, -0.4]]) (qual || abs(a) < 1) && ribs(...spot(a, D), s, a + y + 0.8, n);
  for (let [a, D, s] of [[0.78, 23.5, 1.25], [-0.86, 23, 1.35], [2.92, 24, 1.25], [-2.6, 25, 1.2], [1.38, 25, 1.1]]) (qual || abs(a) < 1) && willow(...spot(a, D), s, R() * 6);
  for (let a of [0.5, -0.5, 1.1, -1.08, 2.66, -2.62]) lamp(...spot(a, HG_R + 0.7), a + PI / 2 + (R() - 0.5) * 0.4);
  for (let i = 0; i < 44; i++) {
    let a = ((i + R() * 0.8) / 44) * TAU;
    if (HG_GAP(a)) continue;
    let D = HG_R + 0.1 + R() * 0.9;
    rock(b, R, sin(a) * D, -0.08, cos(a) * D, 0.26 + R() * 0.5, 0.62 + R() * 0.3, tx.rock, { f: RK, n: 8, m: 12 });
  }
  // 川べりの大岩
  for (let i = 0; i < 22; i++) {
    let a = (i / 22) * TAU + R() * 0.2,
      D = 29 + R() * 2.4;
    rock(b, R, sin(a) * D, -1.7, cos(a) * D, 0.9 + R() * 1.5, 0.6, tx.rock, { f: RK });
  }
  let map = at.texture();
  mat.t.map = cloth.t.map = map;
  addMesh(b, mat, root);
  addMesh(f, cloth, root, { line: !1 });
  cloth.gu.uWv.value.set(0.2, 0.2);
  // 流れる灯籠
  let boats = new Group(),
    lb = new Builder(),
    nB = qual ? 46 : 26;
  for (let i = 0; i < nB; i++) {
    let a = (i / nB) * TAU + (R() - 0.5) * 0.2,
      D = 33 + R() ** 1.4 * 30,
      s = 0.9 + R() * 0.3 + D * 0.006;
    lb.at(sin(a) * D, -1.32, cos(a) * D, 0, R() * 6, 0, s);
    beam(lb, [[0, -0.06, 0], [0, 0.08, 0]], 0.5, 0.5, { ...WD, up: [0, 0, 1], k: 0.1, m: 8 });
    lb.surf(4, 2, (u, v) => { let q = u * TAU + PI / 4; return [sin(q) * 0.46, 0.08 + v * 0.8, cos(q) * 0.46]; }, { wrap: !0, r: tx.glow, ln: "#6a2c10", st: [1, 0.86, 0.72], b: 1.6, uv: (u, v) => [0.5, 0.95 - v * 0.7], lw: 0.7 });
    lb.off();
  }
  lb.off();
  let lmat = inkMat(ink, map);
  addMesh(lb, lmat, boats, { shadow: !1 });
  root.add(boats);
  // 三途の川
  let river = new Mesh(
    new RingGeometry(26, 250, 96, 8),
    new ShaderMaterial({
      uniforms: { uT, uS: sky.uSun },
      vertexShader: "varying vec3 vP; void main(){ vP = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }",
      fragmentShader: `uniform float uT; uniform vec3 uS; varying vec3 vP; ${GLSL_NOISE} void main(){ vec2 p = vP.xz; float d = length(p), a = atan(p.x, p.y); vec2 q = vec2(a * 34.0 - uT * 0.16, d * 0.34); float n = vn(q * vec2(0.5, 1.6)) * 0.6 + vn(q * vec2(1.3, 4.0) + uT * 0.12) * 0.4; vec3 v = normalize(vP - cameraPosition); float su = pow(max(dot(normalize(v.xz), normalize(uS.xz)), 0.0), 26.0); vec3 c = mix(vec3(0.045, 0.17, 0.22), vec3(0.13, 0.36, 0.4), smoothstep(0.42, 0.46, n)); c = mix(c, vec3(0.5, 0.6, 0.58), smoothstep(0.72, 0.75, n) * 0.6); c += vec3(1.1, 0.42, 0.2) * su * smoothstep(0.36, 0.44, n) * smoothstep(26.0, 60.0, d); c = mix(c, vec3(0.86, 0.5, 0.42), smoothstep(50.0, 220.0, d) * 0.75); c = mix(vec3(0.7, 0.82, 0.8), c, smoothstep(0.0, 0.5, d - 28.6 - n * 1.2)); gl_FragColor = vec4(c, 1.0);${GLSL_CS}}`,
    }),
  );
  river.rotation.x = -PI / 2;
  river.position.y = -1.42;
  root.add(river);
  // 彼岸花の群れ
  let N = qual > 1 ? 3400 : qual ? 2400 : 1300,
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
      D = HG_R + 0.3 + R() ** 1.5 * 13.6,
      m = sin(a * 7 + D * 0.5) * 0.5 + sin(a * 13 - D * 0.9) * 0.5;
    if (m < -0.45 && R() < 0.8) continue;
    if (HG_GAP(a) && D < 18.4) continue;
    O.push([D, a]);
  }
  O.sort((x, y) => y[0] - x[0]);
  let of = new Float32Array(O.length * 4),
    pk = new Float32Array(O.length);
  O.forEach(([D, a], i) => {
    let v = clamp((D - HG_R + 0.2) / 15);
    of.set([sin(a) * D, cos(a) * D, R() * 6.28, (0.95 + R() * 0.55) * (D < HG_R + 1.4 ? 0.72 : 1)], i * 4);
    pk[i] = ((R() * 4) | 0) + (v ** 2.4 * 1.5 > 0 ? min(0.99, v ** 2.4 * 0.62) : 0);
  });
  G.setAttribute("off", new InstancedAttr(of, 4));
  G.setAttribute("pk", new InstancedAttr(pk, 1));
  G.instanceCount = O.length;
  let field = new Mesh(
    G,
    new ShaderMaterial({
      side: DoubleSide,
      alphaToCoverage: !0,
      uniforms: { uT, map: uni(lilyTex(R)), uPush, uFog: uni(col("#c88a84")), uMn: sky.uSun },
      vertexShader: `attribute vec4 off; attribute float pk; uniform float uT; uniform vec4 uPush; varying vec2 vUv; varying vec3 vW; varying float vD, vG, vT; ${GLSL_NOISE} void main(){ float id = floor(pk), dy = fract(pk) / 0.62 * 1.5; vUv = vec2((uv.x + id) * 0.25, uv.y); vT = 0.78 + 0.4 * fract(off.z * 7.3); float c = cos(off.z), s = sin(off.z), h = off.w; vec3 p = position; p.xz = vec2(p.x * c - p.z * s, p.x * s + p.z * c) * h * 0.56; p.y *= h * 1.12; float g = smoothstep(0.25, 0.75, vn(off.xy * 0.11 - vec2(uT * 0.6, uT * 0.2))), k = uv.y * uv.y; float w = 0.05 + 0.34 * g + 0.05 * sin(uT * 2.6 + off.z * 4.0); p.x += w * k * h * 0.5; vec2 d = off.xy - uPush.xy; float l = length(d), q = uPush.w * smoothstep(3.5, 0.0, abs(l - uPush.z)); p.xz += d / max(l, 0.1) * q * k; p.xz += off.xy; p.y -= dy; vG = g; vW = p; vec4 m = viewMatrix * vec4(p, 1.0); vD = -m.z; gl_Position = projectionMatrix * m; }`,
      fragmentShader: `uniform sampler2D map; uniform vec3 uFog, uMn; varying vec2 vUv; varying vec3 vW; varying float vD, vG, vT; void main(){ vec4 t = texture2D(map, vUv); float al = clamp((t.a - 0.42) / max(fwidth(t.a), 0.02) + 0.5, 0.0, 1.0); if (al < 0.1) discard; if (vD < 7.0) { vec2 q = floor(mod(gl_FragCoord.xy, 4.0)); float b = mod(q.x * 7.0 + q.y * 5.0 + q.x * q.y * 3.0, 16.0) / 16.0 + 0.03; if (b > smoothstep(4.0, 7.0, vD)) discard; } vec3 v = normalize(vW - cameraPosition); float back = pow(max(dot(v, uMn), 0.0), 4.0), y = vUv.y; vec3 c = pow(t.rgb, vec3(2.2)) * mix(vec3(0.4, 0.44, 0.62), vec3(1.1, 0.98, 0.96), smoothstep(0.3, 0.85, y)) * (0.8 + 0.4 * vG) * vT; c += pow(t.rgb, vec3(2.2)) * vec3(1.0, 0.6, 0.4) * back * 0.9; c = mix(c, uFog * 0.55, smoothstep(24.0, 80.0, vD) * 0.6); gl_FragColor = vec4(c, al);${GLSL_CS}}`,
    }),
  );
  field.frustumCulled = !1;
  root.add(field);
  // 野をはうもや
  let mist = new Mesh(
    new RingGeometry(12, 60, 64, 8),
    new ShaderMaterial({
      transparent: !0,
      depthWrite: !1,
      uniforms: { uT },
      vertexShader: "varying vec3 vP; void main(){ vP = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }",
      fragmentShader: `uniform float uT; varying vec3 vP; ${GLSL_NOISE} void main(){ vec2 p = vP.xz; float d = length(p), n = fbm(p * 0.09 + vec2(uT * 0.05, -uT * 0.02) + fbm(p * 0.2) * 0.7), a = smoothstep(0.42, 0.62, n) * smoothstep(14.0, 20.0, d) * smoothstep(58.0, 34.0, d) * 0.42; vec3 c = mix(vec3(0.42, 0.62, 0.64), vec3(0.95, 0.72, 0.62), smoothstep(0.5, 0.75, n)); gl_FragColor = vec4(c * a, a);${GLSL_CS}}`,
      blending: CustomBlending,
      blendSrc: OneFactor,
      blendDst: OneMinusSrcAlpha,
    }),
  );
  mist.rotation.x = -PI / 2;
  mist.position.y = 0.55;
  mist.renderOrder = 2;
  root.add(mist);
  let pt = 9;
  return {
    sky,
    ...lights,
    fog: ["#d89888", 44, 260],
    S: ink,
    dust: "#a89ca0",
    ember: "#ff6a58",
    kick(v, x = 0, z = 0) {
      pt = 0;
      uPush.value.set(x, z, 0, v || 0.6);
    },
    update(dt, t) {
      uT.value = t;
      ink.uTm.value = t;
      pt += dt;
      uPush.value.z = pt * 26;
      uPush.value.w *= Math.exp(-2.2 * dt);
      boats.rotation.y = t * 0.0035;
      boats.position.y = 0.05 * sin(t * 0.9);
      if (this.fx && rnd() < dt * 5) {
        // 草むらから立つ、たましいの灯
        let a = rnd() * TAU,
          r = HG_R + 1 + rnd() * 9;
        this.fx.dot({ x: sin(a) * r, y: 0.4, z: cos(a) * r, vx: (rnd() - 0.5) * 0.3, vy: 0.4 + rnd() * 0.3, vz: (rnd() - 0.5) * 0.3, dr: 0, r0: 0.16, r1: 0.05, life: 4, k: 4, fl: 0.7, c: rnd() < 0.7 ? "#7dffc0" : "#ffd08a" });
      }
    },
  };
}
