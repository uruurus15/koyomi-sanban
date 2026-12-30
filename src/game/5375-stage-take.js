/* 女郎蜘蛛の舞台「竹の里」: 朝もやの竹林。光のすじ、朝つゆの大きな巣、赤い糸、野点の傘 */
var TK_R = ARENA_R + 1.4;
/** 竹の葉をひとひら描く */
var takeLeaf = (g, x, y, l, a, c, w = 0.13) => {
  let dx = cos(a) * l,
    dy = sin(a) * l,
    nx = -dy * w,
    ny = dx * w;
  g.beginPath();
  g.moveTo(x, y);
  g.quadraticCurveTo(x + dx * 0.35 + nx, y + dy * 0.35 + ny, x + dx, y + dy);
  g.quadraticCurveTo(x + dx * 0.35 - nx, y + dy * 0.35 - ny, x, y);
  g.fillStyle = c;
  g.fill();
};
/** 苔の庭。ふみ石がうずを巻き、竹の葉が散る */
function takeMap(S, R) {
  let [c, g] = canvas2(S),
    k = S / (TK_R * 2),
    X = (v) => (v + TK_R) * k,
    o = k / 135,
    at = (p) => {
      let a = R() * TAU,
        r = R() ** p * TK_R;
      return [cos(a) * r, sin(a) * r, r];
    };
  g.fillStyle = "#7c9c58";
  g.fillRect(0, 0, S, S);
  // 苔のむら
  for (let i = 0; i < 1300; i++) {
    let [x, y] = at(0.5),
      q = (24 + R() * 110) * o;
    g.fillStyle = ["#8aac5c", "#6c9050", "#9cbc68", "#628654", "#80a468"][(R() * 5) | 0] + "50";
    g.beginPath();
    g.ellipse(X(x), X(y), q, q * (0.5 + R() * 0.4), R() * 3, 0, 7);
    g.fill();
  }
  for (let i = 0; i < 9000; i++) {
    let [x, y] = at(0.5),
      q = (3 + R() * 8) * o,
      l = R() < 0.5;
    g.fillStyle = (l ? "#c0d880" : "#50744a") + "70";
    g.beginPath();
    g.ellipse(X(x), X(y), q, q * 0.7, R() * 3, 0, 7);
    g.fill();
  }
  // ふみ石: うずまきにならぶ
  let stone = (x, y, q) => {
    let n = 9,
      e = R() * 6,
      P = Array.from({ length: n }, (_, i) => {
        let a = e + (i / n) * TAU,
          r = q * (0.84 + R() * 0.26);
        return [X(x + cos(a) * r), X(y + sin(a) * r * 0.86)];
      }),
      path = (s, ox = 0) => {
        let cx = X(x),
          cy = X(y);
        g.beginPath();
        for (let i = 0; i < n; i++) {
          let a = P[i],
            b = P[(i + 1) % n],
            mx = cx + ((a[0] + b[0]) / 2 - cx) * s + ox,
            my = cy + ((a[1] + b[1]) / 2 - cy) * s + ox;
          i ? g.quadraticCurveTo(cx + (a[0] - cx) * s + ox, cy + (a[1] - cy) * s + ox, mx, my) : g.moveTo(mx, my);
        }
        let a = P[0],
          b = P[1];
        g.quadraticCurveTo(cx + (a[0] - cx) * s + ox, cy + (a[1] - cy) * s + ox, cx + ((a[0] + b[0]) / 2 - cx) * s + ox, cy + ((a[1] + b[1]) / 2 - cy) * s + ox);
        g.closePath();
      };
    path(1.1, 4 * o);
    g.fillStyle = "#26382ec0";
    g.fill();
    g.save();
    path(1);
    let D = q * k;
    g.fillStyle = lgrad(g, X(x) - D, X(y) - D, X(x) + D, X(y) + D, 0, "#b8bca8", 0.5, "#8c948a", 1, "#626e6a");
    g.fill();
    g.clip();
    for (let i = 0; i < 14; i++) {
      let u = X(x) + (R() - 0.5) * D * 2,
        v = X(y) + (R() - 0.5) * D * 2,
        l = (30 + R() * 80) * o;
      taper(g, wobbly(R, [u, v], [u + l, v + l * 0.3], 4, 6 * o), (3 + R() * 10) * o, (i % 2 ? "#566460" : "#ccd0bc") + "50");
    }
    cracks(g, R, X(x) + (R() - 0.5) * D, X(y) + (R() - 0.5) * D, R() * 6, (50 + R() * 60) * o, 2.6 * o, "#38443eb0", "#d8dcc860");
    for (let i = 0; i < 7; i++) {
      let a = R() * TAU;
      g.fillStyle = (i % 2 ? "#6c8c4e" : "#547446") + "c0";
      g.beginPath();
      g.ellipse(X(x + cos(a) * q * 0.95), X(y + sin(a) * q * 0.84), (10 + R() * 26) * o, (8 + R() * 16) * o, a, 0, 7);
      g.fill();
    }
    g.restore();
  };
  for (let i = 0, a = 0.4; i < 74; i++) {
    let r = 0.5 + a * 0.66;
    if (r > 12.6) break;
    let q = 0.5 + R() * 0.16;
    stone(cos(a) * r, sin(a) * r, q);
    a += (q * 2 + 0.24) / r;
  }
  // 竹の葉
  for (let i = 0; i < 2300; i++) {
    let [x, y] = at(i % 3 ? 0.36 : 0.5),
      l = (26 + R() * 30) * o,
      a = R() * TAU,
      u = X(x),
      v = X(y);
    takeLeaf(g, u + 3 * o, v + 5 * o, l, a, "#22342a80");
    takeLeaf(g, u, v, l, a, ["#d8d07c", "#b8c860", "#e8dc9a", "#94b054", "#c8a860", "#7ea04c"][(R() * 6) | 0]);
  }
  // 椿の花
  for (let i = 0; i < 46; i++) {
    let [x, y] = at(0.34),
      q = (9 + R() * 7) * o,
      a = R() * 6;
    for (let j = 0; j < 5; j++) {
      let e = a + (j / 5) * TAU;
      g.fillStyle = j % 2 ? "#b82848" : "#dc4058";
      g.beginPath();
      g.ellipse(X(x) + cos(e) * q * 0.6, X(y) + sin(e) * q * 0.6, q * 0.72, q * 0.52, e, 0, 7);
      g.fill();
    }
    g.fillStyle = "#ffd868";
    g.beginPath();
    g.arc(X(x), X(y), q * 0.34, 0, 7);
    g.fill();
  }
  let v = g.createRadialGradient(S / 2, S / 2, S * 0.36, S / 2, S / 2, S * 0.5);
  v.addColorStop(0, "#1c342c00");
  v.addColorStop(1, "#1c342c48");
  g.fillStyle = v;
  g.fillRect(0, 0, S, S);
  return canvasTex(c, { an: 16 });
}
/** 遠景: もやにとけていく竹の列 */
function takePanorama(root, width, R, fl) {
  panorama(
    root,
    width,
    -7,
    46,
    (g, W, H, X, Y, D) => {
      g.fillStyle = lgrad(g, 0, Y(46), 0, Y(-7), 0, "#8cc89c", 0.3, "#b8e0b0", 0.62, "#e8f8d4", 0.8, "#f4fce4", 1, "#c8e4c0");
      g.fillRect(0, 0, W, H);
      let G = (m, y, r, c) => {
        for (let _ of [0, W, -W]) {
          let q = g.createRadialGradient(X(m) + _, Y(y), 2, X(m) + _, Y(y), r * D);
          q.addColorStop(0, c);
          q.addColorStop(1, c.slice(0, 7) + "00");
          g.fillStyle = q;
          g.fillRect(0, 0, W, H);
        }
      };
      G(322, 26, 60, "#fffff0f0");
      for (let [n, w0, col, lit, dk, leaf, base] of [
        [230, 0.32, "#b4dcb0", "#dcf4cc", "#9ccca4", "#a8d8a8", 0.7],
        [170, 0.5, "#8cc494", "#c8ecb4", "#6cac84", "#7cbc88", 0.75],
        [120, 0.8, "#62a474", "#b0dc94", "#448868", "#549868", 0.8],
      ]) {
        for (let i = 0; i < n; i++) {
          let m = ((i + R() * 0.9) / n) * 360,
            w = w0 * (0.7 + R() * 0.6) * D,
            t = (R() - 0.5) * 3 * D,
            x = X(m),
            y1 = Y(-7),
            y0 = Y(48),
            hi = Y(24);
          for (let _ of [0, W, -W]) {
            if (x + _ < -90 * D * 0.2 || x + _ > W + 90 * D * 0.2) continue;
            g.save();
            g.translate(x + _, 0);
            let px = (y) => t * ((y1 - y) / (y1 - y0)) ** 1.6,
              tube = (a, b, c) => {
                g.beginPath();
                g.moveTo(a, y1);
                g.quadraticCurveTo(a, hi, t + a * 0.6, y0);
                g.lineTo(t + b * 0.6, y0);
                g.quadraticCurveTo(b, hi, b, y1);
                g.fillStyle = c;
                g.fill();
              };
            tube(-w / 2, w / 2, col);
            tube(-w / 2, -w * 0.18, lit);
            tube(w * 0.26, w / 2, dk);
            let st = (2 + w0 * 2.4) * D;
            for (let y = y1 - R() * st; y > y0; y -= st) {
              g.fillStyle = dk;
              g.fillRect(px(y) - w * 0.56, y, w * 1.12, max(1.5, 0.14 * w0 * D * 2));
              g.fillStyle = lit;
              g.fillRect(px(y) - w * 0.56, y - max(1, 0.1 * w0 * D * 2), w * 1.12, max(1, 0.1 * w0 * D * 2));
            }
            // 葉のしげみ
            for (let q = 0; q < 34; q++) {
              let y = Y(20 + R() * 26),
                u = px(y) + (R() - 0.5) * 9 * D,
                e = PI * 0.5 + (R() - 0.5) * 1.7;
              for (let j = 0; j < 4; j++) takeLeaf(g, u, y, (1.6 + R() * 2.4) * w0 * 2.2 * D, e + (j - 1.5) * 0.34, j % 2 ? leaf : R() < 0.4 ? lit : col, 0.15);
            }
            g.restore();
          }
        }
        fadeDown(g, W, Y(14), Y(-4), "#eefadc", base);
        G(322, 24, 46, "#fffff050");
      }
    },
    { fl },
  );
}
function stageTake(root, qual) {
  let R = rng(91),
    ink = inkUniforms({ sun: 1, rim: "#f0ffc8", rimK: 0.6, line: 0.018 }),
    uT = uni(0),
    sky = makeSky(root, { top: "#7cc09a", mid: "#b4e0b4", low: "#f0fcdc", sun: [-0.55, 0.62, 0.7], sunC: "#fffff0", sunR: 0.05, glow: "#ffffd0", gk: 0.7, cloud: "#ffffff", cloud2: "#cce8cc", ck: 0.2, speed: 0.01 }),
    lights = makeLights(root, { sunC: "#fff6cc", sunI: 2.9, pos: [-9, 16, -7], hs: "#c0ecc8", hg: "#5c7a50", hi: 1.6 }, qual);
  takePanorama(root, qual > 1 ? 8192 : 4096, rng(29), sky.uFl);
  makeGround(root, {
    r: TK_R,
    map: takeMap(qual > 1 ? 4096 : 2048, R),
    tile: yamaTile(R),
    ts: 3.6,
    tk: 0.45,
    uni: { uT },
    pars: "uniform float uT;",
    // こもれ日がゆれる
    base: "vec2 lq = p + vec2(sin(uT * 0.5 + p.y * 0.4), cos(uT * 0.4 + p.x * 0.4)) * 0.22; diffuseColor.rgb *= 0.84 + 0.4 * smoothstep(0.42, 0.6, fbm(vec2(lq.x * 0.5 + lq.y * 0.28, lq.y * 0.24)));",
  });
  let at = new Atlas(2048),
    cane = (c, hi, dk) =>
      at.add(150, 300, (g, w, h) => {
        fillAll(g, w, h, lgrad(g, 0, 0, w, 0, 0, dk, 0.28, c, 0.54, c, 0.62, hi, 0.76, hi, 0.84, c, 1, dk));
        streaksV(g, R, w, h, 40, mixHex(c, dk, 0.6) + "50", 120, 3);
        streaksV(g, R, w, h, 20, "#f4ffd060", 120, 2);
        g.fillStyle = "#f0f4d0";
        g.fillRect(-6, h - 13, w + 12, 12);
        g.fillStyle = mixHex(dk, "#1c2c20", 0.4);
        g.fillRect(-6, h - 22, w + 12, 9);
        g.fillStyle = mixHex(dk, c, 0.4);
        g.fillRect(-6, 0, w + 12, 16);
      }),
    leaf = (a, b, c) => at.add(60, 160, (g, w, h) => { fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, a, 0.5, b, 1, c)); g.fillStyle = "#f4ffc870"; g.fillRect(w * 0.44, 0, w * 0.12, h); }),
    tx = {
      cane: [cane("#6cac54", "#c4e484", "#2c6448"), cane("#8ab85a", "#e4f098", "#44764a"), cane("#4c9060", "#a0d08c", "#205244")],
      dry: cane("#c8b070", "#f4e4ac", "#7c6438"),
      leaf: [leaf("#a4d460", "#74b04c", "#3c7c48"), leaf("#dcec84", "#a4cc58", "#5c9448"), leaf("#6cac58", "#448c54", "#1c5c48")],
      rock: rockTex(at, R, { top: "#b4bca4", mid: "#86928a", low: "#566664", dk: "#28383a", hi: "#e0e8cc", moss: "#74985a", my: 0.12 }, 360, 360),
      st: stoneTex(at, R, { c: "#98a296", hi: "#dce4d0", dk: "#4c5c58", moss: "#6c9450" }),
      wood: woodTex(at, R, "#7a5644", { hi: "#c09a78", dk: "#38242a" }),
      rope: ropeTex(at, R),
      glow: glowTex(at, "#fff6d0", "#ffb85a"),
      moss: at.add(300, 180, (g, w, h) => {
        fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#6c9450", 0.4, "#5a8450", 1, "#7ca878"));
        specks(g, R, w, h, 900, "#a8cc6c80", 2, 6);
        specks(g, R, w, h, 900, "#38604480", 2, 6);
        for (let i = 0; i < 260; i++) takeLeaf(g, R() * w, R() * h, 16 + R() * 12, R() * 6, ["#d8d07c", "#b8c860", "#e8dc9a"][i % 3]);
      }),
      felt: at.add(120, 120, (g, w, h) => {
        fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#e8404c", 1, "#b4203c"));
        specks(g, R, w, h, 400, "#ff8a8450", 1, 3);
      }),
      kasa: at.add(420, 300, (g, w, h) => {
        fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#ff6a60", 0.3, "#e23c48", 1, "#c02440"));
        g.fillStyle = "#fff4e0";
        g.fillRect(-6, h * 0.52, w + 12, h * 0.18);
        g.fillStyle = "#30203c";
        g.fillRect(-6, 0, w + 12, h * 0.1);
        g.fillStyle = "#8c1834";
        g.fillRect(-6, h * 0.95, w + 12, h * 0.06);
        for (let i = 0; i <= 8; i++) { g.fillStyle = "#7c143480"; g.fillRect((i / 8) * w - 2, 0, 4, h); }
      }),
      silk: at.add(160, 220, (g, w, h) => {
        fillAll(g, w, h, lgrad(g, 0, 0, w, 0, 0, "#b8b4cc", 0.5, "#fffaff", 0.7, "#ffffff", 1, "#c4c0d8"));
        for (let k = 0; k < 60; k++) {
          let y = R() * h;
          g.beginPath();
          g.moveTo(-6, y);
          g.quadraticCurveTo(w / 2, y + (R() - 0.5) * 80, w + 6, y + (R() - 0.5) * 60);
          line(g, k % 6 ? "#9c98b880" : "#e86a88a0", 2);
        }
      }),
      red: at.ramp(0, "#7c1030", 0.5, "#d42c48", 1, "#ff7480"),
    },
    tem = [["#2c3c8c", "#f4c04c", "#ffffff"], ["#c82848", "#ffe08a", "#ffffff"], ["#1c7c78", "#ff9aa8", "#fff4d0"], ["#7c3c9c", "#ffd060", "#c8f0e0"]].map(([c, a, d]) =>
      at.add(240, 130, (g, w, h) => {
        fillAll(g, w, h, c);
        for (let [y0, y1, q, l] of [[0.1, 0.44, a, 9], [0.0, 0.3, d, 6], [0.9, 0.56, a, 9], [1, 0.7, d, 6]]) {
          g.beginPath();
          for (let i = -1; i <= 13; i++) g.lineTo((i / 12) * w, (i & 1 ? y1 : y0) * h);
          line(g, q, l);
        }
        g.fillStyle = a;
        g.fillRect(-4, h * 0.47, w + 8, h * 0.06);
      }),
    ),
    mat = inkMat(ink, null),
    cloth = inkMat(ink, null, { side: DoubleSide }),
    b = new Builder(),
    f = new Builder(),
    RK = { ln: "#22302c", st: [0.58, 0.54, 0.74] },
    ST = { r: tx.st, ln: "#24322e", st: [0.6, 0.58, 0.76] },
    WD = { r: tx.wood, ln: "#22141a", st: [0.6, 0.48, 0.62] },
    CN = { ln: "#163428", st: [0.5, 0.62, 0.66] },
    LF = [1, 2, 0].map((i) => ({ r: tx.leaf[i], ln: "#163428", st: [0.56, 0.7, 0.62], lw: 0 }));
  // 林の床
  b.surf(64, 7, (u, v) => {
    let a = u * TAU,
      r = TK_R - 0.2 + v * 26;
    return [sin(a) * r, -0.03 + v * 0.9 + (0.22 * sin(a * 7 + v * 9) + 0.2 * sin(a * 13 - v * 14)) * v, cos(a) * r];
  }, { r: tx.moss, ln: "#22382c", st: [0.66, 0.7, 0.66], lw: 0, wrap: !0, flip: !0, uv: (u, v) => [abs(((u * 14) % 1) * 2 - 1), abs(((v * 2) % 1) * 2 - 1)] });

  // 竹
  let stems = [],
    sprig = (x, y, z, a, s, k) => {
      // 小枝のさきに、葉が五、六まい下がる
      for (let j = 0; j < 6; j++) {
        let e = a + (j - 2.5) * 0.5 + (R() - 0.5) * 0.3,
          l = s * (0.8 + R() * 0.5),
          w = l * 0.085,
          d = 0.5 + R() * 0.5,
          sx = sin(e),
          cz = cos(e);
        f.surf(2, 3, (u, v) => {
          let q = v * l,
            t = (u - 0.5) * 2 * w * sin(PI * min(0.999, 0.1 + v * 0.9)) ** 0.8;
          return [x + sx * q + cz * t, y - d * q * (0.35 + v * 0.75) + abs(u - 0.5) * w, z + cz * q - sx * t];
        }, { ...LF[k], uv: (u, v) => [u, v], w: (u, v) => 0.5 + v * 0.5 });
      }
    };
  for (let t = 0; t < 1500 && stems.length < (qual ? 104 : 70); t++) {
    let a = R() * TAU,
      D = TK_R + 1 + R() ** 1.25 * 17,
      x = sin(a) * D,
      z = cos(a) * D;
    // 手前(カメラの通り道)はすこしあける
    if (stems.some((q) => hypot(q[0] - x, q[1] - z) < 1.35)) continue;
    if (hypot(x + 9.6, z - 16.4) < 2.6) continue;
    stems.push([x, z, a, D]);
  }
  for (let [x, z, a, D] of stems) {
    let r = 0.15 + R() * 0.13,
      h = 19 + R() * 7,
      lx = (R() - 0.5) * 2.4,
      lz = (R() - 0.5) * 2.4,
      n = 13,
      k = (R() * 3) | 0,
      P = (v) => [x + lx * v ** 2, -0.3 + h * v, z + lz * v ** 2],
      N = n * 3;
    b.tube(
      Array.from({ length: 9 }, (_, i) => P(i / 8)),
      Array.from({ length: 9 }, (_, i) => { let q = r * (1 - 0.6 * (i / 8) ** 1.4); return [q, q]; }),
      { r: tx.cane[k], ...CN, n: N, m: 8, lw: 0.8, shape: (e, v) => { let u = (v * n) % 1, q = u < 0.06 || u > 0.94 ? 1.13 : 1; return [cos(e) * q, sin(e) * q]; }, uv: (u, v) => [u, clamp(1 - ((v * n) % 1 || (v > 0.99 ? 1 : 0)), 0.01, 0.99)] },
    );
    // 枝葉。目の高さより上に
    let far = D > 25,
      m = far ? 5 : 8;
    for (let i = 0; i < m; i++) {
      let v = 0.4 + (0.6 * (i + R())) / m,
        [px, py, pz] = P(v),
        e = R() * TAU,
        l = 0.8 + R() * 1.1,
        q = [px + sin(e) * l, py + 0.25, pz + cos(e) * l];
      far || b.tube([[px, py, pz], [px + sin(e) * l * 0.6, py + 0.35, pz + cos(e) * l * 0.6], q], 0.024, { r: tx.cane[k], ...CN, n: 3, m: 4, lw: 0 });
      sprig(...q, e, 1.7 + R() * 0.6, k);
      far || sprig(px + sin(e) * l * 0.5, py + 0.3, pz + cos(e) * l * 0.5, e + 1.9, 1.5, (k + 1) % 3);
    }
  }
  // たけのこ
  for (let i = 0; i < 12; i++) {
    let a = R() * TAU,
      D = TK_R + 0.9 + R() * 3;
    b.cap([[sin(a) * D, -0.1, cos(a) * D], [sin(a) * D, 0.3, cos(a) * D], [sin(a) * D + 0.05, 0.75 + R() * 0.7, cos(a) * D]], [0.24, 0.24], [0.02, 0.02], { r: tx.dry, ln: "#3c2c18", st: [0.62, 0.56, 0.6], n: 10, m: 10, uv: (u, v) => [u, (v * 4) % 1] });
  }
  // 四つ目垣: 低い竹垣が庭をかこむ
  for (let i = 0, n = 26; i < n; i++) {
    let a = ((i + 0.5) / n) * TAU,
      D = TK_R + 0.35;
    if (abs(wrapAng(a)) < 0.24 || i % 9 === 4) continue;
    b.at(sin(a) * D, 0, cos(a) * D, 0, a, 0);
    let w = 1.62,
      Q = { r: tx.dry, ln: "#3c2c18", st: [0.62, 0.56, 0.6], lw: 0.8 };
    for (let y of [0.34, 0.74]) b.tube([[-w, y, 0], [w, y, 0]], 0.042, { ...Q, n: 3, m: 7, up: [0, 1, 0], uv: (u, v) => [u, (v * 3) % 1] });
    for (let j = 0; j < 5; j++) {
      let x = (j / 4 - 0.5) * 2 * w * 0.94,
        h = j % 4 ? 0.95 : 1.16;
      b.tube([[x, -0.1, j % 2 ? 0.07 : -0.07], [x, h, j % 2 ? 0.07 : -0.07]], j % 4 ? 0.04 : 0.062, { ...Q, n: 3, m: 7, uv: (u, v) => [u, (v * 2.2) % 1] });
      for (let y of [0.34, 0.74]) b.ball(x, y, 0, 0.075, 0.065, 0.1, { r: tx.rope, ln: "#2c1c18", st: [0.5, 0.4, 0.5], n: 5, m: 7, lw: 0.6 });
    }
    b.off();
  }
  // 石灯籠と岩
  let toro = (a, D, s) => {
    b.at(sin(a) * D, 0, cos(a) * D, 0, a + PI + 0.2, 0, s);
    lathe(b, 0, 0, 0, [[0.52, -0.1], [0.52, 0.14], [0.42, 0.24], [0.2, 0.32], [0.17, 0.9], [0.2, 1.2], [0.44, 1.38], [0.46, 1.5], [0.3, 1.52]], { ...ST, m: 12 });
    b.surf(4, 1, (u, v) => { let q = u * TAU + PI / 4; return [sin(q) * 0.3, 1.52 + v * 0.44, cos(q) * 0.3]; }, { wrap: !0, r: tx.glow, ln: "#5a3414", st: [1, 0.85, 0.7], b: 1.3, uv: (u, v) => [(u * 4) % 1 || 0.5, 1 - v] });
    for (let i = 0; i < 4; i++) { let q = (i / 4) * TAU + PI / 4; beam(b, [[sin(q) * 0.31, 1.5, cos(q) * 0.31], [sin(q) * 0.31, 1.98, cos(q) * 0.31]], 0.07, 0.07, { ...ST, up: [0, 0, 1], m: 8 }); }
    lathe(b, 0, 1.96, 0, [[0.2, 0], [0.68, 0.0], [0.72, 0.12], [0.5, 0.22], [0.2, 0.42], [0.1, 0.46], [0.16, 0.56], [0.12, 0.68], [0, 0.78]], { ...ST, m: 12 });
    b.off();
  };
  for (let [a, D, s] of [[0.27, ARENA_R + 2.1, 1.3], [-0.27, ARENA_R + 2.1, 1.3], [1.7, ARENA_R + 2.8, 1.1], [-1.9, ARENA_R + 2.8, 1.1], [2.9, ARENA_R + 2.8, 1.1]]) toro(a, D, s);
  for (let i = 0; i < 20; i++) {
    let a = R() * TAU,
      D = TK_R + 1.1 + R() * 3.4;
    abs(wrapAng(a)) < 0.2 || rock(b, R, sin(a) * D, -0.05, cos(a) * D, 0.4 + R() * 0.7, 0.7 + R() * 0.3, tx.rock, { f: RK, n: 9, m: 14 });
  }
  // 野点の傘と縁台。その上に、てまり
  let KX = -9.6,
    KZ = 16.2;
  b.tube([[KX, -0.2, KZ + 0.9], [KX, 4.5, KZ + 0.9]], 0.075, { ...WD, n: 5, m: 9 });
  f.surf(48, 6, (u, v) => {
    let a = u * TAU,
      r = v * 3.1,
      sc = 1 + 0.045 * v * -abs(sin(a * 12));
    return [KX + sin(a) * r * sc, 4.72 - 1.02 * v ** 1.25 - 0.06 * v * abs(sin(a * 12)), KZ + 0.9 + cos(a) * r * sc];
  }, { wrap: !0, flip: !0, r: tx.kasa, ln: "#4a0c20", st: [0.7, 0.56, 0.66], lw: 1, uv: (u, v) => [(u * 3) % 1, v] });
  for (let i = 0; i < 12; i++) {
    let a = (i / 12) * TAU;
    b.tube([[KX, 4.1, KZ + 0.9], [KX + sin(a) * 1.7, 4.12, KZ + 0.9 + cos(a) * 1.7]], 0.022, { ...WD, n: 2, m: 5, lw: 0.5 });
  }
  b.ball(KX, 4.76, KZ + 0.9, 0.16, 0.14, 0.16, { r: tx.red, ln: "#3a0c1c", st: [0.6, 0.4, 0.6], n: 7, m: 12 });
  b.at(KX, 0, KZ, 0, PI - 0.5, 0);
  beam(b, [[-1.5, 0.72, 0], [1.5, 0.72, 0]], 0.62, 0.05, { ...WD, up: [0, 1, 0] });
  b.surf(12, 7, (u, v) => { let x = (u - 0.5) * 2.7, q = (v - 0.5) * 2, z = clamp(q * 1.35, -1, 1) * 0.68; return [x, 0.81 - max(0, abs(q) - 0.74) * 1.6, z]; }, { r: tx.felt, ln: "#4a0c20", st: [0.68, 0.5, 0.62], flip: !0 });
  for (let x of [-1.25, 1.25]) for (let z of [-0.48, 0.48]) beam(b, [[x, -0.1, z], [x, 0.7, z]], 0.07, 0.07, { ...WD, up: [0, 0, 1] });
  let mari = (x, y, z, r, k) => b.ball(x, y, z, r, r, r, { r: tem[k], ln: "#1c1430", st: [0.66, 0.54, 0.76], n: 12, m: 20, uv: (u, v) => [u, v] });
  mari(-0.5, 1.12, 0.1, 0.3, 1);
  mari(0.12, 1.06, 0.2, 0.24, 0);
  mari(-0.24, 1.05, 0.42, 0.22, 2);
  b.off();
  for (let [a, D, r, k] of [[0.5, 15.9, 0.36, 3], [0.55, 16.7, 0.28, 1], [-1.2, 16.2, 0.36, 0], [2.2, 16.1, 0.34, 2], [-2.5, 16.4, 0.34, 1], [1.24, 16.3, 0.3, 0]]) mari(sin(a) * D, r - 0.02, cos(a) * D, r, k);

  // 赤い糸が、竹から竹へ。まゆがいくつもぶらさがる
  let near = stems.filter((s) => s[3] < TK_R + 7).sort((p, q) => p[2] - q[2]),
    TH = { r: tx.red, ln: "#4a0c20", st: [0.8, 0.6, 0.7], lw: 0 },
    cocoon = (x, y, z, s) => {
      f.tube([[x, y, z], [x, y - 1.2 * s, z]], 0.014, { r: tx.silk, ...TH, n: 3, m: 4, w: 0.1 });
      f.ball(x, y - 2 * s, z, 0.4 * s, 0.84 * s, 0.4 * s, { r: tx.silk, ln: "#5c5474", st: [0.7, 0.7, 0.9], n: 12, m: 16, f: (a, c, e) => 1 + 0.05 * sin(c * 22 + a * 4), w: (u, v) => 0.1, uv: (u, v) => [u, v] });
      for (let k = 0; k < 3; k++) f.tube(Array.from({ length: 13 }, (_, j) => { let a = (j / 12) * TAU, c = -0.4 + k * 0.42 + 0.12 * sin(a + k), q = sqrt(max(0, 1 - c * c)) * 0.42 * s; return [x + sin(a) * q, y - 2 * s + c * 0.84 * s, z + cos(a) * q]; }), 0.018 * s, { ...TH, n: 14, m: 4, w: 0.1 });
    };
  near.forEach((s, i) => {
    for (let q of [1, 2 + (i % 3)]) {
      let t = near[(i + q) % near.length],
        d = hypot(s[0] - t[0], s[1] - t[1]);
      if (d < 1.5 || d > 9 || R() < 0.35) continue;
      let y0 = 2 + R() * 6,
        y1 = 2 + R() * 6;
      f.tube(sag([s[0], y0, s[1]], [t[0], y1, t[1]], 0.2 + R() * 0.7, 8), 0.018, { ...TH, n: 10, m: 4, w: (u, v) => 0.12 * sin(v * PI) });
    }
    i % 4 === 1 && cocoon(s[0] * 0.965, 7 + R() * 3, s[1] * 0.965, 0.75 + R() * 0.5);
  });
  let map = at.texture();
  mat.t.map = cloth.t.map = map;
  addMesh(b, mat, root);
  addMesh(f, cloth, root, { line: !1 });
  cloth.gu.uWv.value.set(0.16, 0.24);

  // 朝つゆの大きな巣
  let webMat = shaderMat(
    "varying vec2 v; void main(){ v = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    `uniform float uT; varying vec2 v; ${GLSL_NOISE}
    void main(){ float r = length(v), a = atan(v.x, v.y), N = 17.0, st = 6.28318 / N, f = fract(a / st), q = abs(f - 0.5) * st; float w = fwidth(r) * 1.2 + 0.001;
      float sp = smoothstep(0.004 + w, 0.004, (0.5 * st - q) * r), s = r * (1.0 + 0.1 * (1.0 - pow(abs(f * 2.0 - 1.0), 2.0))), g = s * 17.0, fw = fwidth(g), ri = smoothstep(0.44 - fw * 1.2, 0.48, abs(fract(g) - 0.5)) * step(s, 0.94) * step(0.05, r) * (1.0 - smoothstep(0.5, 1.0, fw));
      float t = max(sp, ri) * step(r, 1.0) * step(0.2, vn(vec2(a * 4.0 + 7.0, r * 3.0)) + step(r, 0.7)); float dew = smoothstep(0.86, 1.0, vn(v * 90.0)) * t; float tw = 0.6 + 0.4 * sin(uT * 2.0 + v.x * 14.0 + v.y * 9.0);
      float al = t * 0.72 + dew * tw; if (al < 0.02) discard; gl_FragColor = vec4(mix(vec3(0.92, 1.0, 0.94), vec3(1.0, 1.0, 0.86), dew) * (1.0 + dew * 0.6), min(1.0, al)); `,
    { uT },
    { transparent: !0, depthWrite: !1, side: DoubleSide },
  );
  for (let [a, D, y, r, tl] of [[0.05, 21.5, 7.6, 6, 0.1], [0.72, 19, 6, 3.6, -0.1], [-0.9, 19, 6.6, 4, 0.12], [1.9, 19, 6, 3.8, 0], [-2.1, 19, 6, 3.8, 0.1], [2.9, 20, 6.6, 4.4, 0]]) {
    let m = new Mesh(new CircleGeometry(1, 40), webMat);
    m.position.set(sin(a) * D, y, cos(a) * D);
    m.rotation.set(tl, a + PI, R() * 6, "YXZ");
    m.scale.setScalar(r);
    m.renderOrder = 3;
    root.add(m);
  }
  // 木の間から落ちる光のすじ
  let shaft = shaderMat(
    "varying vec2 v; varying vec3 vP; void main(){ v = uv; vP = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }",
    `uniform float uT; varying vec2 v; varying vec3 vP; ${GLSL_NOISE} void main(){ float e = smoothstep(0.0, 0.42, v.x) * smoothstep(1.0, 0.58, v.x), n = 0.55 + 0.45 * vn(vec2(v.x * 7.0 + vP.x, uT * 0.16)); float a = e * n * smoothstep(0.0, 0.3, v.y) * smoothstep(1.0, 0.75, v.y) * 0.3 * smoothstep(3.0, 12.0, distance(cameraPosition, vP)); gl_FragColor = vec4(vec3(1.0, 1.0, 0.78) * a, a * 0.35); `,
    { uT },
    { transparent: !0, depthWrite: !1, side: DoubleSide, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlpha },
  );
  let sd = vec(-9, 16, -7).normalize(),
    shafts = [];
  for (let i = 0; i < 11; i++) {
    let a = (i / 11) * TAU + 0.2,
      D = 15 + R() * 7,
      m = new Mesh(new tr(1.6 + R() * 2.6, 26, 1, 1), shaft);
    m.quaternion.setFromUnitVectors(vec(0, 1, 0), sd);
    m.position.set(sin(a) * D, 9, cos(a) * D);
    m.renderOrder = 4;
    m.userData.q = m.quaternion.clone();
    root.add(m);
    shafts.push(m);
  }
  // 足もとを流れるもや
  let mist = new Mesh(
    new RingGeometry(13.5, 60, 64, 6),
    shaderMat(
      "varying vec3 vP; void main(){ vP = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }",
      `uniform float uT; varying vec3 vP; ${GLSL_NOISE} void main(){ vec2 p = vP.xz; float d = length(p), n = fbm(p * 0.13 + vec2(uT * 0.03, 0.0) + fbm(p * 0.26) * 0.8); float a = smoothstep(0.42, 0.62, n) * smoothstep(14.5, 21.0, d) * 0.62 * smoothstep(5.0, 13.0, distance(cameraPosition, vP)); gl_FragColor = vec4(vec3(0.94, 1.0, 0.9) * a, a); `,
      { uT },
      { transparent: !0, depthWrite: !1, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlpha },
    ),
  );
  mist.rotation.x = -PI / 2;
  mist.position.y = 1.15;
  mist.renderOrder = 2;
  root.add(mist);
  return {
    sky,
    ...lights,
    fog: ["#dcf2d0", 24, 120],
    S: ink,
    dust: "#c8d4a8",
    ember: "#e8ff9a",
    kick() {},
    update(dt, t) {
      uT.value = t;
      ink.uTm.value = t;
      // 光のすじは、いつもカメラのほうを向く
      for (let m of shafts) {
        jrShaft.copy(camera.position).sub(m.position).applyQuaternion(jrShaftQ.copy(m.userData.q).invert());
        m.quaternion.copy(m.userData.q).multiply(jrShaftQ.setFromAxisAngle(jrUp, atan2(jrShaft.x, jrShaft.z)));
      }
    },
  };
}
var jrShaft = vec(),
  jrShaftQ = new Quaternion(),
  jrUp = vec(0, 1, 0);
