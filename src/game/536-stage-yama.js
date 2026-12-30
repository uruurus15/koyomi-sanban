/* 大天狗の舞台「紅葉の行場」: 秋晴れの山の上、滝を背にした岩の広場。下は雲の海 */
var YM_R = ARENA_R + 1.4;
/** 岩だたみの広場。すきまに苔、上にもみじが散る */
function yamaMap(S, R) {
  let [c, g] = canvas2(S),
    k = S / (YM_R * 2),
    X = (v) => (v + YM_R) * k,
    o = k / 135,
    P = [];
  g.fillStyle = "#5d6a4a";
  g.fillRect(0, 0, S, S);
  for (let i = 0; i < 1600; i++) {
    let a = R() * TAU,
      r = sqrt(R()) * YM_R,
      x = X(cos(a) * r),
      y = X(sin(a) * r),
      q = (R() - 0.5) * 16 * o;
    taper(g, [[x, y], [x + q, y - 14 * o], [x + q * 1.6, y - 26 * o * (0.6 + R())]], 6 * o, ["#7c8a54", "#4a583c", "#94985a"][i % 3] + "a0");
  }
  // まん中ほど大きな岩
  for (let t = 0; t < 4000 && P.length < 230; t++) {
    let a = R() * TAU,
      r = sqrt(R()) * (YM_R + 1.4),
      p = [cos(a) * r, sin(a) * r],
      m = 1.25 + 0.75 * sin(p[0] * 0.5 + 1) * cos(p[1] * 0.42);
    P.every((q) => hypot(q[0] - p[0], q[1] - p[1]) > m) && P.push(p);
  }
  for (let v of voronoi(P, -18, -18, 18, 18)) {
    if (v.p.length < 3) continue;
    let [cx, cy] = v.c,
      base = mixHex(["#a4968c", "#988c8c", "#b0a08e", "#8e8a90"][(R() * 4) | 0], "#c4b29c", R() * 0.35),
      path = (s) => {
        // 角をまるめた岩の形
        let q = v.p.map(([x, y]) => [X(cx + (x - cx) * s), X(cy + (y - cy) * s)]),
          n = q.length;
        g.beginPath();
        for (let i = 0; i < n; i++) {
          let a = q[i],
            b = q[(i + 1) % n],
            z = q[(i + n - 1) % n],
            f = 0.24;
          i ? g.lineTo(lerp(a[0], z[0], f), lerp(a[1], z[1], f)) : g.moveTo(lerp(a[0], z[0], f), lerp(a[1], z[1], f));
          g.quadraticCurveTo(a[0], a[1], lerp(a[0], b[0], f), lerp(a[1], b[1], f));
        }
        g.closePath();
      };
    path(0.965);
    g.fillStyle = "#33333a";
    g.fill();
    g.save();
    path(0.925);
    g.fillStyle = base;
    g.fill();
    g.clip();
    // 光のあたるふちと、筆のはだ
    let D = 1.6 * k;
    g.fillStyle = lgrad(g, X(cx) - D, X(cy) - D, X(cx) + D, X(cy) + D, 0, "#e4d4b880", 0.4, "#ffffff00", 0.6, "#3c344600", 1, "#3c344690");
    g.fillRect(X(cx) - D * 2, X(cy) - D * 2, D * 4, D * 4);
    let d = R() * 6;
    for (let i = 0; i < 26; i++) {
      let x = X(cx) + (R() - 0.5) * D * 1.8,
        y = X(cy) + (R() - 0.5) * D * 1.8,
        l = (30 + R() * 110) * o,
        e = d + (R() - 0.5) * 0.5;
      taper(g, wobbly(R, [x, y], [x + cos(e) * l, y + sin(e) * l], 4, 7 * o), (4 + R() * 16) * o, (i % 2 ? "#6e646a" : "#d8c8b0") + "48");
    }
    for (let i = 0; i < 2; i++) cracks(g, R, X(cx) + (R() - 0.5) * D, X(cy) + (R() - 0.5) * D, R() * 6, (60 + R() * 130) * o, 3 * o, "#40383ec8", "#e8dcc470");
    g.restore();
    if (R() < 0.5) {
      let [x, y] = v.p[(R() * v.p.length) | 0];
      for (let i = 0; i < 9; i++) {
        g.fillStyle = ["#7e9050", "#5e7244", "#9aa45c"][i % 3] + "c0";
        g.beginPath();
        g.ellipse(X(x) + (R() - 0.5) * 60 * o, X(y) + (R() - 0.5) * 60 * o, (6 + R() * 18) * o, (5 + R() * 10) * o, R() * 3, 0, 7);
        g.fill();
      }
    }
  }
  // もみじ
  let momi = (x, y, q, a, c) => {
    g.save();
    g.translate(x, y);
    g.rotate(a);
    g.beginPath();
    for (let j = 0; j <= 14; j++) {
      let e = (j / 14 - 0.5) * 5.2,
        r = j % 2 ? q * (1 - 0.11 * abs(e)) : q * 0.36;
      g.lineTo(sin(e) * r, -cos(e) * r);
    }
    g.closePath();
    g.fillStyle = c;
    g.fill();
    g.restore();
  };
  for (let i = 0; i < 1000; i++) {
    let a = R() * TAU,
      r = YM_R * (i % 3 ? 0.55 + 0.45 * sqrt(R()) : sqrt(R())),
      q = (13 + R() * 13) * o,
      x = X(cos(a) * r),
      y = X(sin(a) * r),
      e = R() * 6;
    momi(x + 4 * o, y + 5 * o, q, e, "#2c202890");
    momi(x, y, q, e, ["#d8402c", "#f08a30", "#c42c34", "#f4b440", "#e86a2c"][(R() * 5) | 0]);
  }
  let v = g.createRadialGradient(S / 2, S / 2, S * 0.38, S / 2, S / 2, S * 0.5);
  v.addColorStop(0, "#3a3c4400");
  v.addColorStop(1, "#3a343c70");
  g.fillStyle = v;
  g.fillRect(0, 0, S, S);
  return canvasTex(c, { an: 16 });
}
var yamaTile = (R) =>
  tileTex(1024, R, (put, S) => {
    for (let i = 0; i < 420; i++) {
      let l = 20 + R() * 90,
        s = i % 2 ? "#6c6c6c" : "#949494",
        y = (R() - 0.5) * 30;
      put(R() * S, R() * S, l, (g) => taper(g, [[0, 0], [l * 0.5, y], [l, y * 0.5]], 3 + (i % 9), s + "60"));
    }
    for (let i = 0; i < 800; i++) {
      let q = 1 + R() * 3;
      put(R() * S, R() * S, 8, (g) => ((g.fillStyle = i % 2 ? "#5a5a5a90" : "#a8a8a890"), g.fillRect(0, 0, q, q)));
    }
  });
/** 遠景: 青い連山、錦の山はだ、雲の海 */
function yamaPanorama(root, width, R, fl) {
  panorama(
    root,
    width,
    -7,
    30,
    (g, W, H, X, Y, D) => {
      let near = (m, f) => {
        for (let _ of [0, W, -W]) (g.save(), g.translate(_, 0), f(X(m)), g.restore());
      };
      for (let [m, y, w, h] of [
        [30, 9, 40, 8],
        [78, 7, 50, 12],
        [140, 9, 40, 8],
        [205, 6, 56, 13],
        [262, 8, 42, 9],
        [320, 9, 36, 8],
      ])
        near(m, (x) => {
          let A = rng((m * 7) | 0);
          cumulus(g, A, x, Y(y), D * w * 0.6, D * h, ["#ffffff", "#e8f0fa", "#a4c0e0"], -1, 0.6);
        });
      fadeDown(g, W, Y(14), Y(0), "#cfe6f0", 0.9);
      let range = (seed, base, amp, n, lit, sh, tree) => {
        let A = rng(seed),
          P = [];
        for (let i = 0; i < n; i++) P.push([((i + (A() - 0.5) * 0.6) / n) * 360, base + amp * (0.3 + 0.7 * A()), (360 / n) * (0.95 + A() * 0.6)]);
        P.sort((a, b) => b[1] - a[1]);
        for (let [m, h, w] of P)
          near(m, (x) => {
            let B = rng((m * 31 + seed) | 0),
              top = Y(h),
              bot = Y(-7),
              L = [[x, top]],
              Q = [];
            for (let s = 1; s <= 10; s++) {
              let f = s / 10;
              L.push([x + w * D * f ** 1.15 + (B() - 0.5) * D, lerp(top, bot, f) + (B() - 0.5) * D * 0.4]);
              Q.unshift([x - w * D * f ** 1.15 + (B() - 0.5) * D, lerp(top, bot, f) + (B() - 0.5) * D * 0.4]);
            }
            g.beginPath();
            for (let p of [...L, ...Q]) g.lineTo(...p);
            g.closePath();
            g.fillStyle = lgrad(g, 0, top, 0, bot, 0, lit, 1, mixHex(lit, sh, 0.7));
            g.fill();
            g.save();
            g.clip();
            // 谷の影
            for (let k = 0; k < 9; k++) {
              let f = 0.1 + B() * 0.5,
                s = B() < 0.62 ? 1 : -1,
                px = x + s * w * D * f * 0.55,
                py = lerp(top, bot, f * 0.8);
              taper(g, [[px, py], [px + s * D * w * 0.1, py + D * 2.4], [px + s * D * w * 0.26, py + D * (5 + B() * 5)]], D * (0.8 + B() * 1.6), sh + "b0");
            }
            if (tree)
              for (let k = 0; k < 520; k++) {
                let f = B() ** 0.8,
                  px = x + (B() - 0.5) * 2 * w * D * f ** 1.15,
                  py = lerp(top, bot, f),
                  q = D * (0.16 + B() * 0.26) * tree.s,
                  c = tree.c[(B() * tree.c.length) | 0];
                g.fillStyle = mixHex(c, sh, 0.55);
                g.beginPath();
                g.arc(px + q * 0.25, py + q * 0.3, q, 0, 7);
                g.fill();
                g.fillStyle = c;
                g.beginPath();
                g.arc(px, py, q * 0.85, 0, 7);
                g.fill();
              }
            g.restore();
          });
      };
      range(4, 9, 8, 11, "#a8c8e4", "#7ea6d0", null);
      fadeDown(g, W, Y(11), Y(-1), "#c8e0ee", 0.75);
      range(9, 4.5, 6, 14, "#6f9cc4", "#4c78a8", null);
      fadeDown(g, W, Y(7), Y(-3), "#bcdcea", 0.8);
      range(14, 1, 5.5, 17, "#c08850", "#6a5a74", { s: 1, c: ["#e08a3c", "#d8602e", "#b8a04a", "#6c8a5c", "#e8b04c", "#4c7458"] });
      fadeDown(g, W, Y(3), Y(-5), "#d8ecf0", 0.9);
      // 雲の海
      for (let i = 0; i < 26; i++) {
        let m = (i / 26) * 360 + R() * 8;
        near(m, (x) => {
          let A = rng(i * 19 + 3);
          cumulus(g, A, x, Y(-4.6 - (i % 3) * 0.7), D * (22 + A() * 12), D * (2.6 + A() * 2.4), ["#ffffff", "#e4eef8", "#a8c4e0"], -1, 0.8);
        });
      }
    },
    { fl },
  );
}

function stageYama(root, qual) {
  let R = rng(57),
    ink = inkUniforms({ sun: 1, rim: "#ffe8b0", rimK: 0.6, line: 0.018 }),
    uT = uni(0),
    sky = makeSky(root, {
      top: "#1d5cae",
      mid: "#5fb0e0",
      low: "#e8f4e8",
      sun: [-0.55, 0.62, 0.7],
      sunC: "#fffbe8",
      sunR: 0.05,
      glow: "#ffe8b0",
      gk: 0.5,
      cloud: "#ffffff",
      cloud2: "#b8d4ec",
      ck: 0.7,
      speed: 0.012,
    }),
    lights = makeLights(root, { sunC: "#fff0d0", sunI: 2.9, pos: [-9, 16, -7], hs: "#a8ccec", hg: "#8a6a50", hi: 1.6 }, qual);
  yamaPanorama(root, qual > 1 ? 8192 : 4096, rng(23), sky.uFl);
  makeGround(root, {
    r: YM_R,
    map: yamaMap(qual > 1 ? 4096 : 2048, R),
    tile: yamaTile(R),
    ts: 3.6,
    tk: 0.55,
    uni: { uT },
    pars: "uniform float uT;",
    // 雲と木の葉の影がゆっくり流れる
    base: "diffuseColor.rgb *= 0.74 + 0.36 * smoothstep(0.36, 0.6, fbm(p * 0.1 + vec2(uT * 0.03, uT * 0.012)));",
  });
  let at = new Atlas(2048),
    tx = {
      rock: rockTex(at, R, { top: "#c8b8a0", mid: "#9a8c84", low: "#6c6470", dk: "#3a343e", hi: "#efe0c4", moss: "#7c8e4c", my: 0.05 }, 360, 360),
      cliff: rockTex(at, R, { top: "#a89a8e", mid: "#807880", low: "#565266", dk: "#2c2834", hi: "#dccfb8", moss: "#6c8050", my: 0.02 }, 420, 420),
      red: pineTex(at, R, { hi: "#ff9a50", c: "#dc3c2c", dk: "#7a1c34" }),
      org: pineTex(at, R, { hi: "#ffd468", c: "#ee7c28", dk: "#96341f" }),
      gold: pineTex(at, R, { hi: "#fff09a", c: "#e8ac30", dk: "#9c5a20" }),
      green: pineTex(at, R, { hi: "#9cc478", c: "#4a8660", dk: "#1c4448" }),
      bark: barkTex(at, R, { c: "#6c5048", hi: "#b08c74", dk: "#33222a" }),
      st: stoneTex(at, R, { c: "#9a9694", hi: "#dcd8cc", dk: "#54505e", moss: "#6e8450" }),
      wood: woodTex(at, R, "#7a5644", { hi: "#c09a78", dk: "#38242a" }),
      roof: roofTex(at, R, { c: "#5a5e6c", hi: "#a0a8b8", dk: "#282a38" }),
      rope: ropeTex(at, R),
      paper: paperTex(at),
      glow: glowTex(at, "#fff6d0", "#ffb85a"),
      F: [flagTex(at, R, "#1f7c78", { crest: "tri" }), flagTex(at, R, "#f4ecdc", { band: "#d8482c", crest: "tri", dk: "#b8a48c" })],
      heap: at.add(260, 200, (g, w, h) => {
        fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#ee8a34", 0.6, "#c8442c", 1, "#7c2830"));
        for (let i = 0; i < 420; i++) {
          let x = R() * w,
            y = R() * h,
            q = 5 + R() * 8;
          g.fillStyle = ["#f8b040", "#e0502c", "#ff8a34", "#b83030", "#ffd060"][i % 5];
          g.save();
          g.translate(x, y);
          g.rotate(R() * 6);
          g.beginPath();
          for (let j = 0; j <= 14; j++) {
            let e = (j / 14 - 0.5) * 5.2,
              r = j % 2 ? q : q * 0.36;
            g.lineTo(sin(e) * r, -cos(e) * r);
          }
          g.fill();
          g.restore();
        }
      }),
      grass: at.add(300, 160, (g, w, h) => {
        fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#a8984a", 0.4, "#8a8a4a", 1, "#56603c"));
        streaksV(g, R, w, h, 160, "#d8c06a80", 34, 4);
        streaksV(g, R, w, h, 160, "#4a5a3880", 34, 4);
      }),
    },
    mat = inkMat(ink, null),
    cloth = inkMat(ink, null, { side: DoubleSide }),
    b = new Builder(),
    f = new Builder(),
    RK = { ln: "#2a222c", st: [0.58, 0.52, 0.72] },
    ST = { r: tx.st, ln: "#2c2834", st: [0.6, 0.56, 0.74] },
    WD = { r: tx.wood, ln: "#22141a", st: [0.6, 0.48, 0.62] },
    RF = { r: tx.roof, ln: "#161622", st: [0.55, 0.55, 0.75] },
    leafT = (tex, ln, st) => ({ fat: 1.9, bark: tx.bark, pine: tex, pln: ln, pst: st }),
    MP = [leafT(tx.red, "#40101e", [0.72, 0.42, 0.52]), leafT(tx.org, "#4c1a14", [0.78, 0.52, 0.48]), leafT(tx.gold, "#54300e", [0.82, 0.62, 0.5])],
    heap = (x, z, w, h, d) => b.ball(x, 0, z, w, h, d, { r: tx.heap, ln: "#4a1a18", st: [0.7, 0.5, 0.55], lw: 0.7, n: 7, m: 16, f: (a, c, e) => 1 + 0.12 * sin(a * 6 + x) + 0.08 * cos(e * 7 + z) });

  // 山の肩。広場のまわりは草地で、その先は雲の海へ落ちる
  b.surf(72, 8, (u, v) => {
    let a = u * TAU,
      r = YM_R - 0.2 + v * 17,
      back = smooth((cos(a) - 0.55) / 0.3),
      y = -0.02 - (1 - back) * (v ** 1.6 * 9) + sin(a * 9 + v * 6) * 0.18 * v;
    return [sin(a) * r, y, cos(a) * r];
  }, { r: tx.grass, ln: "#3a3420", st: [0.62, 0.58, 0.6], lw: 0, wrap: !0, flip: !0, uv: (u, v) => [abs(((u * 12) % 1) * 2 - 1), v] });

  // 滝の岩壁
  let WX = 1.5,
    WZ = 25.5;
  for (let [x, y, z, r, h] of [
    [-6.4, 4, 28, 5.4, 1.5],
    [9.2, 4.4, 28, 5.2, 1.6],
    [-12.8, 2.6, 27.5, 4.8, 1.3],
    [15.6, 2.4, 27, 4.8, 1.2],
    [-8.4, 10.4, 31, 5, 1.2],
    [11.4, 11, 31, 5.2, 1.2],
    [WX, 6, 31.5, 6.4, 1.8],
    [WX, 9.4, 28.4, 4.4, 1.12],
    [WX - 3.7, 12.4, 26.6, 2, 1.1],
    [WX + 3.8, 12.6, 26.6, 2.1, 1.1],
    [-17.6, 0.4, 25, 3.6, 1.1],
    [20, 0.6, 24, 3.6, 1],
    [-3.4, 1.4, 24.6, 2.2, 1],
    [6.4, 1.3, 24.6, 2.3, 1],
  ])
    rock(b, R, x, y, z, r, h, tx.cliff, { f: RK, n: 14, m: 20 });
  for (let i = 0; i < 9; i++) {
    let a = (i / 9) * TAU;
    rock(b, R, WX + sin(a) * 3.6, 0, 21.6 + cos(a) * 1.7, 0.6 + R() * 0.55, 0.8, tx.rock, { f: RK });
  }
  // 紅葉。滝のわきと、広場のまわり
  for (let [x, z, s, y, k] of [
    [-7.6, 22.4, 2.4, 0.2, 0],
    [10.2, 22.2, 2.3, 0.2, 1],
    [-6, 29, 2.2, 12.6, 1],
    [9.6, 29.4, 2.2, 13, 0],
    [-13.6, 25.4, 2.4, 5.4, 2],
    [16, 25, 2.2, 5.2, 0],
    [-15.8, 14.6, 2.2, -0.6, 1],
    [16.4, 13.4, 2.4, -0.6, 0],
    [-18.4, 3, 2.3, -1.4, 0],
    [18.8, 0.6, 2.1, -1.4, 2],
    [-15.4, -10.6, 2.2, -1, 2],
    [14.6, -11.6, 2.3, -1, 1],
    [2.6, -19.6, 2.2, -1.6, 0],
    [-7.4, -18, 2, -1.2, 1],
    [21.6, 8, 2, -2.6, 1],
    [-21.8, 9, 2, -2.8, 2],
  ])
    qual || z > 0 ? pine(b, R, x, y, z, s, MP[k], (R() - 0.5) * 0.9) : 0;
  // しめ縄をまいた二本の大杉
  for (let s of [-1, 1]) {
    let x = s * 10.6 + 0.4,
      z = 17.6;
    b.tube([[x, -0.4, z], [x + s * 0.1, 1.4, z], [x, 6, z], [x, 15, z], [x, 24, z]], [[1.75, 1.75], [1.12, 1.12], [0.98, 0.98], [0.8, 0.8], [0.35, 0.35]], { r: tx.bark, ln: "#1c1218", st: [0.55, 0.46, 0.62], n: 22, m: 22, shape: (a, t) => { let k = 1 + (0.09 + 0.16 * (1 - t) ** 8) * sin(a * 6 + s) + 0.04 * sin(a * 11); return [cos(a) * k, sin(a) * k]; }, uv: (u, v) => [abs(((u * 2) % 1) * 2 - 1), (v * 3) % 1 > 0 ? abs(((v * 3) % 2) - 1) : 0] });
    ropeRing(b, (a, u, v) => [x + sin(a) * (1.13 + u), 3.4 + v + 0.05 * cos(a * 2), z + cos(a) * (1.13 + u)], 0.13, 14, { r: tx.rope, ln: "#5a3a20", st: [0.72, 0.56, 0.62] });
    for (let k = -1; k <= 1; k++) shide(f, x + sin(PI + k * 0.6) * 1.3, 3.2, z + cos(PI + k * 0.6) * 1.3, 0.62, k * 0.6, { r: tx.paper, ln: "#6a6480", st: [0.78, 0.76, 0.92], lw: 0 });
    for (let i = 0; i < 6; i++) {
      let J = 20,
        y = 9.4 + i * 2.4,
        r = 5 - i * 0.62,
        ph = R() * 9;
      b.surf(J * 2, 5, (u, v) => {
        let q = u * TAU + ph,
          k = Math.round(u * J * 2) % 2,
          m = Math.round(v * 5),
          [rr, yy] = [[0, 0.12], [0.62, 0], [k ? 1.06 : 0.8, k ? -0.12 : 0.02], [0.72, 0.3], [0.36, 0.66], [0, 1.06]][m],
          w = 1 + 0.12 * sin(q * 3 + ph * 2);
        return [x + sin(q) * r * rr * w, y + (yy - 0.16 * rr * rr * sin(q * 2 + i)) * 2.6, z + cos(q) * r * rr * w];
      }, { wrap: !0, r: tx.green, ln: "#122a2c", st: [0.46, 0.56, 0.7], lw: 0.8, uv: (u, v) => [abs(((u * 3) % 1) * 2 - 1), [1, 1, 0.98, 0.62, 0.24, 0][Math.round(v * 5)]], b: (u, v) => (v < 0.3 ? -0.7 : 0) });
    }
  }
  // ちいさな祠
  {
    let put = (y = 0) => b.at(-6.2, y, 17.4, 0, PI - 0.32, 0, 1.15);
    put();
    beam(b, [[0, -0.2, 0], [0, 0.55, 0]], 1.3, 1.1, { ...ST, up: [0, 0, 1], k: 0.12 });
    beam(b, [[0, 0.55, 0], [0, 0.72, 0]], 1.05, 0.9, { ...WD, up: [0, 0, 1], k: 0.12 });
    beam(b, [[0, 0.7, -0.1], [0, 1.95, -0.1]], 0.72, 0.6, { ...WD, up: [0, 0, 1], k: 0.12 });
    for (let s of [-1, 1]) {
      beam(b, [[s * 0.78, 0.7, 0.55], [s * 0.78, 2.05, 0.55]], 0.075, 0.075, { ...WD, up: [0, 0, 1] });
      beam(b, [[s * 0.19, 0.9, 0.51], [s * 0.19, 1.75, 0.51]], 0.17, 0.03, { ...WD, up: [0, 0, 1], m: 8, lw: 0.7 });
      // 屋根
      b.surf(10, 6, (u, v) => {
        let e = v ** 0.8;
        return [s * (0.04 + e * 1.35), 2.95 - e * 1.05 + 0.32 * e * e, (u - 0.5) * (2.2 + 0.3 * e)];
      }, { ...RF, flip: s < 0, uv: (u, v) => [u, v] });
      b.surf(10, 6, (u, v) => {
        let e = v ** 0.8;
        return [s * (0.04 + e * 1.32), 2.83 - e * 1.05 + 0.32 * e * e, (u - 0.5) * (2.16 + 0.3 * e)];
      }, { ...WD, flip: s > 0, uv: (u, v) => [u, v] });
    }
    b.tube([[0, 2.96, -1.2], [0, 2.98, 0], [0, 2.96, 1.2]], [[0.13, 0.12], [0.13, 0.12]], { ...RF, n: 6, m: 10, up: [0, 1, 0] });
    ropeTwist(b, [[-0.8, 1.95, 0.66], [-0.3, 1.82, 0.7], [0.3, 1.82, 0.7], [0.8, 1.95, 0.66]], () => 0.07, 6, { r: tx.rope, ln: "#5a3a20", st: [0.72, 0.56, 0.62] });
    b.off();
  }
  // 石灯籠
  let toro = (a, D, s) => {
    b.at(sin(a) * D, 0, cos(a) * D, 0, a + PI + 0.2, 0, s);
    lathe(b, 0, 0, 0, [[0.52, -0.1], [0.52, 0.14], [0.42, 0.24], [0.2, 0.32], [0.17, 0.9], [0.2, 1.2], [0.44, 1.38], [0.46, 1.5], [0.3, 1.52]], { ...ST, m: 12 });
    b.surf(4, 1, (u, v) => { let q = u * TAU + PI / 4; return [sin(q) * 0.3, 1.52 + v * 0.44, cos(q) * 0.3]; }, { wrap: !0, r: tx.glow, ln: "#5a3414", st: [1, 0.85, 0.7], b: 1.4, uv: (u, v) => [(u * 4) % 1 || 0.5, 1 - v] });
    for (let i = 0; i < 4; i++) { let q = (i / 4) * TAU + PI / 4; beam(b, [[sin(q) * 0.31, 1.5, cos(q) * 0.31], [sin(q) * 0.31, 1.98, cos(q) * 0.31]], 0.07, 0.07, { ...ST, up: [0, 0, 1], m: 8 }); }
    lathe(b, 0, 1.96, 0, [[0.2, 0], [0.68, 0.0], [0.72, 0.12], [0.5, 0.22], [0.2, 0.42], [0.1, 0.46], [0.16, 0.56], [0.12, 0.68], [0, 0.78]], { ...ST, m: 12 });
    b.off();
  };
  for (let [a, D, s] of [[0.32, ARENA_R + 2.2, 1.3], [-0.24, ARENA_R + 2.2, 1.3], [1.5, ARENA_R + 1.9, 1.1], [-1.62, ARENA_R + 1.9, 1.1], [2.7, ARENA_R + 2, 1.1], [-2.5, ARENA_R + 2, 1.1]]) toro(a, D, s);
  // のぼり旗
  for (let i = 0; i < 8; i++) {
    let a = [0.98, 1.2, 2.1, 2.36][i % 4] * (i < 4 ? 1 : -1),
      D = ARENA_R + 2,
      h = 4 + R() * 0.5,
      yaw = a + PI + (R() - 0.5) * 0.7;
    for (let q of [b, f]) q.at(sin(a) * D, 0, cos(a) * D, (R() - 0.5) * 0.1, yaw, (R() - 0.5) * 0.1);
    b.tube([[0, -0.3, 0], [0, h * 0.5, 0], [0, h, 0]], [[0.06, 0.06], [0.045, 0.045]], { ...WD, n: 5, m: 7 });
    b.tube([[-0.1, h - 0.12, 0], [1, h - 0.09, 0]], [[0.035, 0.035], [0.028, 0.028]], { ...WD, n: 3, m: 7 });
    let e = R() * 6;
    f.surf(10, 14, (u, v) => [0.07 + u * 0.9, h - 0.14 - v * h * 0.66, 0.09 * sin(v * 5 + u * 3 + e) * (0.3 + v)], { r: tx.F[i % 2], ln: "#2a1c20", st: [0.66, 0.6, 0.8], lw: 0, w: (u, v) => 0.15 + u * 0.45 + v * 0.4 });
    for (let q of [b, f]) q.off();
  }
  // ふちの岩と、落ち葉の山
  for (let i = 0; i < 40; i++) {
    let a = ((i + R() * 0.7) / 40) * TAU,
      D = ARENA_R + 1.5 + R() * 0.9;
    if (abs(((a + PI) % TAU) - PI) < 0.14) continue;
    rock(b, R, sin(a) * D, -0.05, cos(a) * D, 0.4 + R() * 0.75, 0.7 + R() * 0.3, tx.rock, { f: RK, n: 9, m: 14 });
    i % 2 && heap(sin(a + 0.09) * (D + 0.1), cos(a + 0.09) * (D + 0.1), 0.7 + R() * 0.7, 0.16 + R() * 0.16, 0.6 + R() * 0.5);
  }
  let map = at.texture();
  mat.t.map = cloth.t.map = map;
  addMesh(b, mat, root);
  addMesh(f, cloth, root, { line: !1 });
  cloth.gu.uWv.value.set(0.24, 0.36);

  // 滝と滝つぼ
  let fall = new Mesh(
    new tr(4.6, 15, 10, 24),
    new ShaderMaterial({
      transparent: !0,
      uniforms: { uT },
      vertexShader: "uniform float uT; varying vec2 v; void main(){ v = uv; vec3 p = position; p.z += (1.0 - uv.y) * 1.6 - pow(uv.y, 9.0) * 5.0 + sin(uv.x * 9.0 + uv.y * 5.0) * 0.12; p.x *= 1.0 + 0.28 * (1.0 - uv.y); p.x += sin(uv.y * 14.0 - uT * 9.0) * 0.04; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }",
      fragmentShader: `uniform float uT; varying vec2 v; ${GLSL_NOISE} void main(){ float y = v.y * 3.4 + uT * 1.9, n = vn(vec2(v.x * 15.0, y * 1.5)) * 0.6 + vn(vec2(v.x * 34.0, y * 2.6)) * 0.4, e = min(v.x, 1.0 - v.x); vec3 c = mix(vec3(0.24, 0.48, 0.68), vec3(0.56, 0.8, 0.92), smoothstep(0.34, 0.37, n)); c = mix(c, vec3(0.94, 0.99, 1.02), smoothstep(0.52, 0.55, n)); c = mix(c, vec3(0.94, 0.99, 1.02), smoothstep(0.12, 0.0, v.y - 0.06 * n)); float a = smoothstep(0.0, 0.05, e - 0.07 * vn(vec2(y * 2.0, v.x * 3.0))); if (a < 0.02) discard; gl_FragColor = vec4(c, a);${GLSL_CS}}`,
    }),
  );
  fall.position.set(WX, 7.2, WZ - 1.6);
  fall.rotation.y = PI;
  root.add(fall);
  let pool = new Mesh(
    new CircleGeometry(1, 40),
    new ShaderMaterial({
      uniforms: { uT },
      vertexShader: "varying vec2 v; void main(){ v = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader: `uniform float uT; varying vec2 v; ${GLSL_NOISE} void main(){ float d = length(v - vec2(0.0, -0.4)), r = sin(d * 26.0 - uT * 5.0 + vn(v * 6.0) * 3.0), n = vn(v * 7.0 + uT * 0.6); vec3 c = mix(vec3(0.16, 0.42, 0.5), vec3(0.36, 0.66, 0.72), smoothstep(0.4, 0.6, n)); c = mix(c, vec3(0.9, 0.98, 1.0), smoothstep(0.8, 0.86, r) * 0.7 + smoothstep(0.42, 0.3, d + 0.1 * n)); gl_FragColor = vec4(c, 1.0);${GLSL_CS}}`,
    }),
  );
  pool.rotation.x = -PI / 2;
  pool.scale.set(4, 2.6, 1);
  pool.position.set(WX, 0.06, 21.7);
  root.add(pool);
  // 雲の海と、滝のけむり
  let mist = (geo, y, vs, col, body) => {
    let m = new Mesh(
      geo,
      new ShaderMaterial({
        transparent: !0,
        depthWrite: !1,
        uniforms: { uT },
        vertexShader: "varying vec3 vP; void main(){ vP = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }",
        fragmentShader: `uniform float uT; varying vec3 vP; ${GLSL_NOISE} void main(){ vec2 p = vP.xz; float d = length(p); ${body} }`,
        blending: CustomBlending,
        blendSrc: OneFactor,
        blendDst: OneMinusSrcAlpha,
      }),
    );
    m.rotation.x = -PI / 2;
    m.position.y = y;
    m.renderOrder = 2;
    root.add(m);
  };
  let sea = (k, lo) => `float n = fbm(p * ${k} + vec2(uT * 0.02, 0.0) + fbm(p * ${k} * 2.0) * 0.8), s = fbm((p + vec2(1.6, 1.2)) * ${k} + vec2(uT * 0.02, 0.0) + fbm((p + vec2(1.6, 1.2)) * ${k} * 2.0) * 0.8); float a = smoothstep(${lo}, ${lo} + 0.14, n) * smoothstep(17.0, 25.0, d) * (1.0 - smoothstep(0.55, 0.8, p.y / d) * step(d, 40.0)); vec3 c = mix(vec3(0.62, 0.77, 0.9), vec3(0.98, 1.0, 1.0), smoothstep(-0.03, 0.05, n - s)); gl_FragColor = vec4(c * a, a);${GLSL_CS}`;
  mist(new RingGeometry(16, 280, 72, 10), -3.4, 0, 0, sea("0.045", "0.2"));
  mist(new RingGeometry(16, 200, 72, 10), -2.1, 0, 0, sea("0.07", "0.42"));
  return {
    sky,
    ...lights,
    fog: ["#c4e0ec", 40, 230],
    S: ink,
    dust: "#d8c4b0",
    ember: "#ffb060",
    kick() {},
    update(dt, t) {
      uT.value = t;
      ink.uTm.value = t;
      if (this.fx && rnd() < dt * 14) {
        let a = rnd() * TAU;
        this.fx.dot({ x: WX + (rnd() - 0.5) * 5, y: 0.5 + rnd(), z: 21.8 + sin(a), vx: (rnd() - 0.5) * 2, vy: 1 + rnd(), vz: -0.8, dr: 0.8, r0: 0.5, r1: 1.5, life: 1.4, k: 6, a: 0.5, c: "#eefaff" });
      }
    },
  };
}
