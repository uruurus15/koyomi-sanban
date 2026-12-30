/* 玉藻の舞台「雪の千本鳥居」: 日の落ちたばかりの紫の空、雪の境内、山の社へのぼる鳥居の列 */
var YK_R = ARENA_R + 1.4,
  YK_LAMPS = [0.62, -0.62, 1.75, -1.75, 2.75, -2.75].map((a) => [sin(a) * (ARENA_R + 1.7), cos(a) * (ARENA_R + 1.7), a]);

/** 雪の地面: 踏みかためた参道の石だたみが、まん中にのぞく */
function yukiMap(S, R) {
  let [c, g] = canvas2(S),
    k = S / (YK_R * 2),
    X = (v) => (v + YK_R) * k,
    o = k / 135,
    at = (p) => {
      let a = R() * TAU,
        r = R() ** p * YK_R;
      return [cos(a) * r, sin(a) * r, r];
    };
  g.fillStyle = "#868ab6";
  g.fillRect(0, 0, S, S);
  let flow = (x, y) => 0.35 + sin(x * 0.2 + 2) * 0.55 + cos(y * 0.23 - x * 0.12) * 0.6;
  for (let i = 0; i < 1500; i++) {
    let [x, y] = at(0.5),
      d = flow(x, y),
      l = (0.6 + R() * 2.2) * k;
    taper(g, wobbly(R, [X(x), X(y)], [X(x) + cos(d) * l, X(y) + sin(d) * l], 6, 20 * o), (12 + R() * 70) * o, ["#9296c2", "#7a7eaa", "#9ea2cc", "#8488b4", "#8c84b4", "#7478a4"][(R() * 6) | 0] + "58");
  }
  // まん中の石だたみ
  let slab = (x, y, w, h, a) => {
    g.save();
    g.translate(X(x), X(y));
    g.rotate(a);
    let q = 0.1 * k,
      W = (w * k) / 2,
      H = (h * k) / 2;
    g.beginPath();
    g.roundRect(-W, -H, W * 2, H * 2, q);
    g.fillStyle = mixHex("#72749a", "#8485a8", R());
    g.fill();
    line(g, "#4a4c78", 4 * o);
    g.clip();
    g.fillStyle = "#c0c4e480";
    g.fillRect(-W, -H, W * 2, 5 * o);
    streaksH(g, R, 0, 0, 3, "#40426a60", W, 4 * o);
    for (let i = 0; i < 4; i++) cracks(g, R, (R() - 0.5) * W * 2, (R() - 0.5) * H * 2, R() * 6, W * (0.3 + R() * 0.6), 2.2 * o, "#34365cb0", "#9a9cc060");
    g.restore();
  };
  for (let i = -9; i <= 9; i++)
    for (let j = -1; j <= 1; j++) {
      if (R() < 0.1 + abs(j) * 0.12) continue;
      slab(j * 1.5 + (i % 2 ? 0.16 : -0.16), i * 1.46, 1.42, 1.36, (R() - 0.5) * 0.04);
    }
  for (let r of [6.2, 7.5])
    for (let i = 0, n = Math.round(r * 4.4); i < n; i++) {
      let a = ((i + (r > 7 ? 0.5 : 0)) / n) * TAU;
      abs(sin(a) * r) < 2.4 || R() < 0.2 || slab(sin(a) * r, cos(a) * r, 1.32, 1.18, -a);
    }
  // 雪が石にかぶさる
  for (let i = 0; i < 900; i++) {
    let [x, y, r] = at(0.5),
      d = flow(x, y) + (R() - 0.5) * 0.4,
      l = (0.4 + R() * 1.5) * k;
    taper(g, wobbly(R, [X(x), X(y)], [X(x) + cos(d) * l, X(y) + sin(d) * l], 5, 14 * o), (6 + R() * 38) * o, ["#989cc8", "#8a8eba", "#a6aad4"][i % 3] + (r > 8 ? "88" : "60"));
  }
  for (let i = 0; i < 900; i++) {
    let [x, y] = at(0.5),
      d = flow(x, y) + (R() - 0.5) * 0.3,
      l = (0.2 + R() * 0.7) * k;
    taper(g, wobbly(R, [X(x), X(y)], [X(x) + cos(d) * l, X(y) + sin(d) * l], 4, 8 * o), (2 + R() * 5) * o, (R() < 0.6 ? "#b4b8e0" : "#565a8a") + "70");
  }
  // 狐の足あとが境内を横ぎる
  for (let t = 0; t < 5; t++) {
    let a = R() * TAU,
      [x, y] = [sin(a) * 13, cos(a) * 13],
      d = a + PI + (R() - 0.5) * 0.9;
    for (let i = 0; i < 46; i++) {
      d += (R() - 0.5) * 0.12;
      x += sin(d) * 0.5;
      y += cos(d) * 0.5;
      let s = (i % 2 ? 1 : -1) * 0.1,
        px = X(x + cos(d) * s),
        py = X(y - sin(d) * s),
        q = 9 * o;
      g.fillStyle = "#4a4d7ea8";
      g.beginPath();
      g.ellipse(px, py, q, q * 0.86, 0, 0, 7);
      for (let j = -1; j <= 1; j++) {
        let e = d + j * 0.55,
          u = px + sin(e) * q * 1.6,
          v = py + cos(e) * q * 1.6;
        g.moveTo(u + q * 0.4, v);
        g.arc(u, v, q * 0.42, 0, 7);
      }
      g.fill();
    }
  }
  // 小さな雪だまりと、散った紅のつばき
  for (let i = 0; i < 260; i++) {
    let [x, y] = at(0.42),
      q = (5 + R() ** 2 * 26) * o;
    g.fillStyle = "#54588a80";
    g.beginPath();
    g.ellipse(X(x), X(y) - q * 0.4, q * 1.25, q * 0.8, 0.2, 0, 7);
    g.fill();
    g.fillStyle = mixHex("#a4a8d0", "#c0c4e8", R());
    g.beginPath();
    g.ellipse(X(x), X(y), q * 1.15, q * 0.7, 0.2, 0, 7);
    g.fill();
  }
  for (let i = 0; i < 70; i++) {
    let [x, y] = at(0.45),
      q = (7 + R() * 7) * o,
      a = R() * 6;
    for (let j = 0; j < 5; j++) {
      let e = a + (j / 5) * TAU;
      g.fillStyle = j % 2 ? "#b02c48" : "#c83c54";
      g.beginPath();
      g.ellipse(X(x) + cos(e) * q * 0.6, X(y) + sin(e) * q * 0.6, q * 0.72, q * 0.52, e, 0, 7);
      g.fill();
    }
    g.fillStyle = "#f0c860";
    g.beginPath();
    g.arc(X(x), X(y), q * 0.34, 0, 7);
    g.fill();
  }
  let v = g.createRadialGradient(S / 2, S / 2, S * 0.36, S / 2, S / 2, S * 0.5);
  v.addColorStop(0, "#2a265000");
  v.addColorStop(1, "#2a265088");
  g.fillStyle = v;
  g.fillRect(0, 0, S, S);
  return canvasTex(c, { an: 16 });
}
/** 雪のこまかなむら */
var yukiTile = (R) =>
  tileTex(1024, R, (put, S) => {
    let gr = (s, a) => {
      let h = (v) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, "0");
      return "#" + h(128 + s) + h(128 + s) + h(130 + s * 0.8) + h(a * 255);
    };
    for (let i = 0; i < 300; i++) {
      let l = 50 + R() * 150,
        s = (i % 2 ? -1 : 1) * (6 + R() * 16),
        y = (R() - 0.5) * 30;
      put(R() * S, R() * S, l, (g) => taper(g, [[0, 0], [l * 0.5, y], [l, y * 0.5]], 8 + (i % 17) * 2, gr(s, 0.42)));
    }
    for (let i = 0; i < 700; i++) {
      let q = 1.5 + R() * 3.4;
      put(R() * S, R() * S, 8, (g) => {
        g.fillStyle = gr(i % 3 ? 30 : -30, 0.6);
        g.beginPath();
        g.ellipse(0, 0, q, q * 0.6, i, 0, 7);
        g.fill();
      });
    }
  });

/** 遠景: 夕映えの雲、雪の峰、杉の森、ふもとの灯 */
function yukiPanorama(root, width, R, fl) {
  panorama(
    root,
    width,
    -1.5,
    30,
    (g, W, H, X, Y, D) => {
      let near = (m, f) => {
        for (let _ of [0, W, -W]) (g.save(), g.translate(_, 0), f(X(m)), g.restore());
      };
      for (let [m, y, w, h] of [
        [22, 7, 44, 9],
        [70, 5, 54, 13],
        [128, 6, 46, 10],
        [186, 5, 60, 14],
        [246, 6, 46, 11],
        [300, 5, 52, 12],
        [338, 8, 34, 7],
      ]) {
        let q = ((m - -8 + 540) % 360) - 180,
          M = abs(q) / 180,
          C = [mixHex("#ffd8d8", "#c0a4dc", M), mixHex("#e28fb0", "#7f68b4", M), mixHex("#6a4a92", "#3e2f70", M)];
        near(m, (x) => {
          let A = rng((m * 13) | 0);
          cumulus(g, A, x - D * w * 0.2, Y(y), D * w * 0.7, D * h * 0.55, C, q > 0 ? -1 : 1, 0.25 - M);
          cumulus(g, A, x, Y(y - 0.4), D * w * 0.62, D * h, C, q > 0 ? -1 : 1, 0.25 - M);
        });
      }
      fadeDown(g, W, Y(13), Y(1), "#a87ab4", 0.85);
      // 雪の峰。光の側と影の側をくさび形の筆で分ける
      let range = (seed, base, amp, lit, sh, dk, n) => {
        let A = rng(seed),
          P = [];
        for (let i = 0; i < n; i++) P.push([((i + (A() - 0.5) * 0.5) / n) * 360, base + amp * (0.35 + 0.65 * A()), (360 / n) * (0.8 + A() * 0.5)]);
        P.sort((a, b) => b[1] - a[1]);
        for (let [m, h, w] of P)
          near(m, (x) => {
            let top = Y(h),
              bot = Y(-1),
              L = [],
              Q = [];
            for (let s = 1; s <= 9; s++) {
              let f = s / 9;
              L.push([x - w * D * f ** 1.2 + (A() - 0.5) * D * 0.9, lerp(top, bot, f) + (A() - 0.5) * D * 0.5]);
              Q.push([x + w * D * f ** 1.2 + (A() - 0.5) * D * 0.9, lerp(top, bot, f) + (A() - 0.5) * D * 0.5]);
            }
            let G = lgrad(g, 0, top, 0, bot, 0, lit, 0.7, mixHex(lit, sh, 0.6), 1, sh);
            g.fillStyle = G;
            g.beginPath();
            g.moveTo(x, top);
            for (let p of Q) g.lineTo(...p);
            for (let p of L.reverse()) g.lineTo(...p);
            g.fill();
            // 影の面
            g.fillStyle = lgrad(g, 0, top, 0, bot, 0, sh, 1, mixHex(sh, dk, 0.4));
            g.beginPath();
            g.moveTo(x, top);
            for (let p of Q) g.lineTo(...p);
            let z = x + w * D * 0.12;
            for (let s = 8; s >= 1; s--) {
              let f = s / 9;
              g.lineTo(x + w * D * 0.42 * f + (s % 2 ? 1 : -1) * D * w * 0.05 * (0.6 + A()), lerp(top, bot, f));
            }
            g.fill();
            // 岩はだ
            for (let i = 0; i < 16; i++) {
              let f = 0.12 + A() * 0.7,
                px = z + (A() - 0.5) * w * D * 1.3 * f,
                py = lerp(top, bot, f),
                l = D * (0.7 + A() * 1.6);
              taper(g, [[px, py], [px + (px > x ? 1 : -1) * l * 0.35, py + l * 0.6], [px + (px > x ? 1 : -1) * l * 0.9, py + l]], D * 0.24, dk + "90");
            }
          });
      };
      range(5, 9, 9, "#f4cfe0", "#9a7cc0", "#5f4a92", 13);
      fadeDown(g, W, Y(10), Y(0), "#a47cba", 0.7);
      range(8, 4, 5, "#d8b8dc", "#7e68b0", "#4c3c80", 19);
      fadeDown(g, W, Y(7), Y(-0.5), "#8466aa", 0.75);
      // 杉の森。奥から手前へ三重
      for (let [lay, h0, h1, body, snow] of [
        [0, 2.4, 2, "#5c4c90", "#a898d0"],
        [1, 1.8, 2.4, "#40356e", "#9c90cc"],
        [2, 0.8, 2.8, "#282250", "#8c86c0"],
      ]) {
        let n = 150 - lay * 30;
        for (let i = 0; i < n; i++) {
          let m = ((i + R() * 0.8) / n) * 360,
            q = abs(((m + 540) % 360) - 180);
          if (lay === 2 && q < 7) continue;
          let h = (h0 + h1 * R() + 1.4) * D,
            w = h * (0.17 + R() * 0.05),
            y = Y(-0.6);
          near(m, (x) => {
            for (let s = 0; s < 6; s++) {
              let f = s / 6,
                ty = y - h * (1 - f * 0.86),
                tw = w * (0.24 + f * 0.95),
                th = h * 0.24;
              g.fillStyle = body;
              g.beginPath();
              g.moveTo(x, ty - th * 0.35);
              g.quadraticCurveTo(x + tw * 0.4, ty + th * 0.4, x + tw, ty + th);
              g.lineTo(x + tw * 0.45, ty + th * 0.82);
              g.lineTo(x, ty + th * 1.02);
              g.lineTo(x - tw * 0.45, ty + th * 0.82);
              g.lineTo(x - tw, ty + th);
              g.quadraticCurveTo(x - tw * 0.4, ty + th * 0.4, x, ty - th * 0.35);
              g.fill();
              g.fillStyle = snow + "d8";
              g.beginPath();
              g.moveTo(x, ty - th * 0.35);
              g.quadraticCurveTo(x - tw * 0.4, ty + th * 0.4, x - tw * 0.92, ty + th * 0.92);
              g.quadraticCurveTo(x - tw * 0.3, ty + th * 0.6, x + tw * 0.14, ty + th * 0.34);
              g.fill();
            }
          });
        }
        lay < 2 && fadeDown(g, W, Y(3.4), Y(-0.6), ["#7a62a6", "#5a4a8c"][lay], 0.6);
      }
      // ふもとの灯
      for (let i = 0; i < 60; i++) {
        let c = [38, 96, 214, 268, 322][i % 5],
          m = c + (R() - 0.5) * 16;
        near(m, (x) => {
          let y = Y(0.35 + R() * 1.1),
            q = D * (0.09 + R() * 0.08);
          let G = g.createRadialGradient(x, y, 0, x, y, q * 5);
          G.addColorStop(0, "#ffc070b0");
          G.addColorStop(1, "#ffa05000");
          g.fillStyle = G;
          g.fillRect(x - q * 5, y - q * 5, q * 10, q * 10);
          g.fillStyle = "#fff0c0";
          g.fillRect(x - q * 0.6, y - q * 0.6, q * 1.2, q * 1.2);
        });
      }
    },
    { fl },
  );
}

function stageYuki(root, qual) {
  let R = rng(91),
    ink = inkUniforms({ sun: 1, rim: "#ffc4e4", rimK: 0.7, line: 0.018 }),
    uT = uni(0),
    sky = makeSky(root, {
      top: "#1a1446",
      mid: "#5a3a8c",
      low: "#e892ac",
      sun: [0.16, 0.42, 1],
      sunC: "#fff0ea",
      sunR: 0.1,
      glow: "#f0a0c8",
      gk: 0.42,
      cloud: "#d890b8",
      cloud2: "#4a3480",
      ck: 0.5,
      star: 1,
      starR: 0.12,
      moon: 1,
      speed: 0.008,
    }),
    lights = makeLights(root, { sunC: "#ffe4ee", sunI: 2.4, pos: [5, 15, 13], hs: "#a49ae0", hg: "#5a4a78", hi: 1.5 }, qual);
  yukiPanorama(root, qual > 1 ? 8192 : 4096, rng(15), sky.uFl);
  let uL = uni(YK_LAMPS.map((p) => new Vector2(p[0], p[1]))),
    lampFn =
      "vec3 lamps(vec2 p){ float s = 0.0; for (int i = 0; i < 6; i++) { float d = length(p - uL[i]); s += 1.0 / (1.0 + d * d * 0.5) * (0.9 + 0.1 * sin(uT * 6.0 + float(i) * 2.3) * sin(uT * 3.7 + float(i))); } return vec3(1.0, 0.48, 0.2) * s; }",
    ground = {
      tile: yukiTile(R),
      ts: 4.1,
      tk: 0.6,
      uni: { uT, uL },
      pars: `uniform float uT; uniform vec2 uL[6]; ${lampFn}`,
      base: "diffuseColor.rgb *= 0.84 + 0.28 * smoothstep(0.34, 0.66, fbm(p * 0.075 + vec2(uT * 0.02, uT * 0.01)));",
      post: "{ gl_FragColor.rgb += diffuseColor.rgb * lamps(vWp.xz) * 1.1; vec2 q = floor(vWp.xz * 26.0); float h = h21(q); vec3 v = normalize(vWp - cameraPosition); gl_FragColor.rgb += vec3(0.7, 0.72, 0.9) * step(0.986, h) * pow(0.5 + 0.5 * sin(h * 900.0 + v.x * 38.0 + v.z * 31.0), 14.0) * smoothstep(15.0, 5.0, length(vWp - cameraPosition)); }",
    };
  makeGround(root, { r: YK_R, map: yukiMap(qual > 1 ? 4096 : 2048, R), ...ground });
  let far = new Mesh(new RingGeometry(YK_R - 0.1, 240, 64, 6), new LambertMaterial({ color: "#7f7cb0" }));
  far.rotation.x = -PI / 2;
  far.position.y = -0.03;
  root.add(far);

  let at = new Atlas(2048),
    tx = {
      red: vermilionTex(at, R),
      black: woodTex(at, R, "#2c2638", { hi: "#6c6284", dk: "#120e1e" }),
      gold: goldTex(at),
      st: stoneTex(at, R, { c: "#8a88ac", hi: "#d4d2ee", dk: "#4c4a74", moss: null, w: 320, h: 320 }),
      glow: glowTex(at, "#fff0c0", "#ff9a4c"),
      wood: woodTex(at, R, "#5c4450", { hi: "#a4889a", dk: "#2a1c30" }),
      bark: barkTex(at, R, { c: "#5a4458", hi: "#a48ca4", dk: "#2a1c34" }),
      rope: ropeTex(at, R),
      paper: paperTex(at),
      bib: woodTex(at, R, "#d03a48", { hi: "#ff8c88", dk: "#701830" }),
      F: [flagTex(at, R, "#c23446", { crest: "tri" }), flagTex(at, R, "#ece4f0", { band: "#b02c44", crest: "moon", dk: "#a890c0" })],
      snow: at.add(300, 200, (g, w, h) => {
        fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#ffffff", 0.45, "#e6e4fa", 0.8, "#b4b0e0", 1, "#8c86c4"));
        streaksH(g, R, w, h, 26, "#ffffff80", 90, 5);
        streaksH(g, R, w, h, 26, "#a8a4dc40", 90, 6);
      }),
      // 雪をのせた杉の枝: 上が雪、下が葉
      sugi: at.add(420, 300, (g, w, h) => {
        fillAll(g, w, h, "#1c2444");
        let A = rng(6);
        for (let l = 4; l >= 0; l--) {
          let y = h * (0.2 + l * 0.2);
          strokes(g, mixHex("#3c5a78", "#243458", l / 5) + "ff", Array.from({ length: 60 }, () => {
            let x = A() * w,
              s = h * (0.12 + A() * 0.16),
              k = (A() - 0.5) * 20;
            return [x, y - s, x + k * 0.4, y - s * 0.4, x + k, y, 4.5];
          }));
          strokes(g, mixHex("#7c9cc0", "#445c84", l / 5) + "c0", Array.from({ length: 34 }, () => {
            let x = A() * w,
              s = h * (0.1 + A() * 0.12),
              k = (A() - 0.5) * 18;
            return [x, y - s, x + k * 0.4, y - s * 0.4, x + k, y, 2.6];
          }));
        }
        g.fillStyle = lgrad(g, 0, 0, 0, h * 0.62, 0, "#ffffff", 0.5, "#dcdaf6", 1, "#a8a6dc");
        g.beginPath();
        g.moveTo(-8, -8);
        g.lineTo(w + 8, -8);
        for (let i = 15; i >= 0; i--) {
          let x = (i / 15) * (w + 16) - 8,
            y = h * (i % 2 ? 0.36 + A() * 0.12 : 0.56 + A() * 0.2);
          g.quadraticCurveTo(x + w / 30, y + (i % 2 ? 16 : -10), x, y);
        }
        g.fill();
      }),
    },
    mat = inkMat(ink, null),
    cloth = inkMat(ink, null, { side: DoubleSide }),
    b = new Builder(),
    f = new Builder(),
    SN = { r: tx.snow, ln: "#6a64a4", st: [0.72, 0.68, 0.94], lw: 0.7 },
    ST = { r: tx.st, ln: "#2c2850", st: [0.56, 0.52, 0.8] },
    BK = { r: tx.black, ln: "#120c1c", st: [0.5, 0.45, 0.7] },
    RD = { r: tx.red, ln: "#3a1020", st: [0.62, 0.36, 0.5] },
    GD = { r: tx.gold, ln: "#5a3410", st: [0.8, 0.5, 0.4], g: -1 };
  /** 物の上に積もった雪のかたまり */
  let cap = (pts, w, h, o = {}) => b.tube(pts, (t) => [w * Math.sqrt(max(0, 1 - (2 * t - 1) ** 6)), h * Math.sqrt(max(0, 1 - (2 * t - 1) ** 6))], { ...SN, n: 14, m: 10, up: [0, 1, 0], shape: (a) => [sin(a), max(cos(a), -0.35)], uv: (u) => [u, 0.5 - 0.5 * cos(u * TAU)], ...o });
  let mound = (x, y, z, w, h, d, o) => b.ball(x, y, z, w, h, d, { ...SN, n: 8, m: 16, uv: (u, v) => [u, 1 - v * 0.95], f: (a, c, e) => 1 + 0.09 * sin(a * 5 + x) + 0.07 * cos(e * 6 + z), ...o });

  // 千本鳥居。山の社へのぼる石段の上に、奥へ小さく重なる
  let up = (z) => max(0, z - 17.5) * 0.36;
  for (let i = 0; i < 13; i++) {
    let z = 16.4 + i * 2.7 + i * i * 0.1,
      x = -0.0016 * (z - 16) ** 2.2,
      y = up(z),
      k = i ? 1 : 1.42;
    b.at(x, y, z, 0, 0.0035 * (z - 16), 0, k);
    torii(b, 4, 4.3, 0.25, tx, { foot: i < 5, lo: -0.5 });
    if (i < 8) {
      let W = 4 * 0.945;
      cap(
        Array.from({ length: 13 }, (_, j) => {
          let u = (j / 12) * 2 - 1;
          return [u * W * 0.98, 4.3 + 0.25 * 2.84 + 0.25 * 1.66 * abs(u) ** 2.6, 0];
        }),
        0.36,
        0.17 + 0.05 * sin(i * 3),
        { n: 24 },
      );
    }
    b.off();
  }
  for (let i = 0; i < 40; i++) {
    let z = 17.4 + i * 0.86,
      x = -0.0016 * max(0, z - 16) ** 2.2,
      y = up(z + 0.86) - 0.14;
    b.surf(1, 3, (u, v) => {
      let q = [[0, -0.4], [0, 0.14], [0, 0.14], [0.95, 0.14]][Math.round(v * 3)];
      return [x + (u - 0.5) * 4.3, y + q[1], z + q[0]];
    }, { ...ST, flip: !0, lw: 0.6, uv: (u, v) => [u, 0.2 + v * 0.4] });
    i % 3 === 0 && i < 24 && mound(x + (R() < 0.5 ? -1 : 1) * (1.2 + R() * 0.7), y + 0.13, z + 0.45, 0.8, 0.12, 0.36);
  }
  // 一の鳥居のしめ縄としで
  {
    let y = 4.3 * 1.42 * 0.66,
      z = 16.35;
    ropeTwist(b, sag([-2.75, y + 0.35, z], [2.75, y + 0.35, z], 0.5, 12), (t) => 0.12 + 0.13 * sin(t * PI), 10, { r: tx.rope, ln: "#5a3a20", st: [0.7, 0.55, 0.65] });
    for (let i = -1; i <= 1; i++) shide(f, i * 1.35, y - 0.25 + abs(i) * 0.22, z - 0.12, 0.62, 0, { r: tx.paper, ln: "#6a64a4", st: [0.74, 0.7, 0.95], lw: 0 });
  }

  // 朱ぬりの灯ろう
  for (let [x, z, a] of YK_LAMPS) {
    b.at(x, 0, z, 0, a + PI, 0, 1.12);
    lathe(b, 0, 0, 0, [[0.44, -0.1], [0.44, 0.16], [0.44, 0.16], [0.3, 0.26]], { ...ST, m: 6 });
    beam(b, [[0, 0.2, 0], [0, 1.5, 0]], 0.13, 0.13, { ...RD, up: [0, 0, 1], m: 8, uv: (u, v) => [abs(((u + 0.875) % 1) * 2 - 1), 1 - v] });
    beam(b, [[-0.42, 1.52, 0], [0.42, 1.52, 0]], 0.09, 0.34, { ...BK, m: 8 });
    b.surf(4, 1, (u, v) => {
      let q = u * TAU + PI / 4;
      return [sin(q) * 0.4, 1.6 + v * 0.62, cos(q) * 0.4];
    }, { wrap: !0, r: tx.glow, ln: "#7a3414", st: [1, 0.8, 0.6], b: 2.5, uv: (u, v) => [(u * 4) % 1 || 0.5, 1 - v] });
    for (let i = 0; i < 4; i++) {
      let q = (i / 4) * TAU + PI / 4,
        [X, Z] = [sin(q) * 0.41, cos(q) * 0.41];
      beam(b, [[X, 1.56, Z], [X, 2.28, Z]], 0.05, 0.05, { ...RD, m: 8, up: [0, 0, 1] });
      let r = q + PI / 4,
        c = [sin(r) * 0.29, cos(r) * 0.29];
      for (let h of [1.62, 1.91, 2.2]) beam(b, [[c[0] - cos(r) * 0.28, h, c[1] + sin(r) * 0.28], [c[0] + cos(r) * 0.28, h, c[1] - sin(r) * 0.28]], 0.022, 0.03, { ...RD, m: 6, lw: 0.6 });
      beam(b, [[c[0], 1.6, c[1]], [c[0], 2.24, c[1]]], 0.02, 0.02, { ...RD, m: 6, lw: 0.6, up: [0, 0, 1] });
    }
    // 屋根と雪
    let roof = (y0, h, w, o) =>
      b.surf(24, 5, (u, v) => {
        let q = u * TAU,
          e = abs(((u * 4 + 0.5) % 1) - 0.5) * 2,
          l = w * lerp(1, 0.14, v ** 0.75) * lerp(0.76, 1.03, e ** 2.4);
        return [sin(q) * l, y0 + h * v ** 1.5 + 0.1 * e ** 4 * (1 - v) ** 3, cos(q) * l];
      }, { wrap: !0, ...o });
    roof(2.28, 0.36, 0.74, BK);
    roof(2.33, 0.44, 0.7, { ...SN, uv: (u, v) => [u, 0.95 - v * 0.95] });
    lathe(b, 0, 2.26, 0, [[0.72, 0.02], [0.2, 0]], { ...BK, m: 24, flip: !0 });
    b.off();
  }

  // 狐の石像。赤い前かけ、口に玉か巻物
  let kitsune = (a, D, turn, s, ball) => {
    let x = sin(a) * D,
      z = cos(a) * D,
      put = (o = 0) => b.at(x, o, z, 0, turn, 0, s);
    put();
    beam(b, [[0, -0.2, 0], [0, 0.42, 0]], 1.05, 1.3, { ...ST, up: [0, 0, 1], k: 0.12, uv: (u, v) => [abs(((u + 0.875) % 1) * 2 - 1), 1 - v] });
    beam(b, [[0, 0.42, 0], [0, 1.05, 0]], 0.82, 1.05, { ...ST, up: [0, 0, 1], k: 0.12, uv: (u, v) => [abs(((u + 0.875) % 1) * 2 - 1), 0.9 - v * 0.8] });
    mound(0, 1.03, -0.05, 0.74, 0.13, 0.98);
    mound(0.8, 0.42, 0.5, 0.34, 0.12, 0.7);
    put(1.04 * s);
    let W = { ...ST, r: tx.snow, ln: "#3a3468", st: [0.62, 0.58, 0.86], lw: 1 },
      uv = (u, v) => [u, 0.72 - v * 0.5];
    b.tube([[0, 0.12, -0.42], [0, 0.55, -0.34], [0, 1.02, 0.02], [0, 1.42, 0.2]], [[0.36, 0.42], [0.36, 0.42], [0.25, 0.28], [0.17, 0.18]], { ...W, n: 12, m: 16, uv });
    b.ball(0, 0.12, -0.42, 0.42, 0.24, 0.44, { ...W, n: 8, m: 14, uv });
    for (let q of [-1, 1]) {
      b.tube([[q * 0.17, 0.95, 0.18], [q * 0.17, 0.5, 0.36], [q * 0.17, 0.02, 0.4]], [[0.13, 0.15], [0.085, 0.09], [0.08, 0.08]], { ...W, n: 8, m: 10, uv });
      b.ball(q * 0.17, 0.05, 0.47, 0.1, 0.07, 0.15, { ...W, n: 6, m: 10, uv });
      b.ball(q * 0.34, 0.24, -0.18, 0.18, 0.28, 0.36, { ...W, n: 8, m: 12, uv });
      b.tube([[q * 0.13, 1.68, 0.18], [q * 0.18, 1.88, 0.15], [q * 0.2, 2.1, 0.14]], [[0.09, 0.05], [0.07, 0.035], [0.008, 0.008]], { ...W, n: 8, m: 8, uv });
      b.tube([[q * 0.065, 1.61, 0.455], [q * 0.11, 1.635, 0.42], [q * 0.16, 1.675, 0.36]], [[0.006, 0.006], [0.02, 0.012], [0.006, 0.006]], { r: tx.bib, ln: "#701830", n: 5, m: 6, lw: 0 });
    }
    b.ball(0, 1.58, 0.24, 0.22, 0.2, 0.23, { ...W, n: 10, m: 14, uv });
    b.tube([[0, 1.55, 0.36], [0, 1.51, 0.56], [0, 1.49, 0.72]], [[0.13, 0.11], [0.075, 0.065], [0.025, 0.025]], { ...W, n: 8, m: 10, uv });
    b.ball(0, 1.5, 0.725, 0.035, 0.028, 0.03, { ...BK, n: 6, m: 8, lw: 0 });
    ball ? b.ball(0, 1.4, 0.58, 0.1, 0.1, 0.1, { ...GD, n: 8, m: 12 }) : lathe(b, 0, 0, 0, [[0, 0], [0, 0]], { ...GD, m: 3 });
    ball || b.tube([[-0.24, 1.42, 0.55], [0, 1.42, 0.55], [0.24, 1.42, 0.55]], [[0.055, 0.055], [0.055, 0.055]], { ...GD, n: 6, m: 10 });
    b.tube([[0, 0.2, -0.72], [0, 0.6, -1.02], [0, 1.2, -0.92], [0, 1.72, -0.62], [0, 1.95, -0.66]], [[0.1, 0.1], [0.2, 0.18], [0.25, 0.22], [0.15, 0.13], [0.01, 0.01]], { ...W, n: 16, m: 12, uv });
    // 前かけ
    b.surf(12, 5, (u, v) => {
      let q = (u - 0.5) * 2.7,
        r = lerp(0.225, 0.36, v ** 0.8);
      return [sin(q) * r, 1.32 - v * 0.44 - 0.07 * cos(q) * v, 0.15 + cos(q) * r * 0.95 + v * 0.06];
    }, { r: tx.bib, ln: "#3a1020", st: [0.62, 0.42, 0.6], flip: !0 });
    b.tube(Array.from({ length: 13 }, (_, i) => [sin((i / 12) * TAU) * 0.235, 1.33 + 0.03 * cos((i / 12) * TAU), 0.15 + cos((i / 12) * TAU) * 0.225]), [[0.035, 0.035], [0.035, 0.035]], { r: tx.bib, ln: "#3a1020", st: [0.62, 0.42, 0.6], n: 24, m: 6, lw: 0.6 });
    mound(0, 1.77, 0.2, 0.15, 0.05, 0.16);
    b.off();
  };
  kitsune(0.29, ARENA_R + 2, PI + 0.24, 1.25, !0);
  kitsune(-0.29, ARENA_R + 2, PI - 0.24, 1.25, !1);
  kitsune(2.2, ARENA_R + 1.7, 2.2 + PI, 1, !1);
  kitsune(-2.2, ARENA_R + 1.7, -2.2 + PI, 1, !0);

  // 奉納の旗
  for (let i = 0; i < 12; i++) {
    let a = [1.0, 1.26, 1.52, 2.0, 2.48, 2.98][i % 6] * (i < 6 ? 1 : -1) + (R() - 0.5) * 0.06,
      D = ARENA_R + 2 + R() * 0.7,
      h = 3.7 + R() * 0.5,
      yaw = a + PI + (R() - 0.5) * 0.7;
    for (let q of [b, f]) q.at(sin(a) * D, 0, cos(a) * D, (R() - 0.5) * 0.1, yaw, (R() - 0.5) * 0.1);
    b.tube([[0, -0.3, 0], [0, h * 0.5, 0], [0, h, 0]], [[0.06, 0.06], [0.045, 0.045]], { ...RD, n: 5, m: 7 });
    lathe(b, 0, h, 0, [[0.05, 0], [0.1, 0.07], [0.08, 0.16], [0, 0.23]], { ...GD, m: 10 });
    b.tube([[-0.1, h - 0.12, 0], [1, h - 0.09, 0]], [[0.035, 0.035], [0.028, 0.028]], { ...RD, n: 3, m: 7 });
    let e = R() * 6;
    f.surf(10, 14, (u, v) => [0.07 + u * 0.9, h - 0.14 - v * h * 0.66, 0.09 * sin(v * 5 + u * 3 + e) * (0.3 + v)], { r: tx.F[i % 2], ln: "#3a1828", st: [0.62, 0.54, 0.84], lw: 0, w: (u, v) => 0.12 + u * 0.4 + v * 0.35 });
    for (let q of [b, f]) q.off();
  }
  // 境内をかこむ雪の土手
  for (let i = 0; i < 46; i++) {
    let a = ((i + R() * 0.6) / 46) * TAU,
      D = ARENA_R + 2.6 + R() * 1.6;
    if (abs(((a + PI) % TAU) - PI) < 0.17) continue;
    mound(sin(a) * D, 0, cos(a) * D, 1.3 + R() * 1.3, 0.35 + R() * 0.55, 1 + R(), { n: 7, m: 14 });
  }
  for (let i = 0; i < 9; i++) {
    let a = 0.75 + (i / 9) * 5 + R() * 0.25,
      D = ARENA_R + 3.4 + R() * 2,
      r = 0.8 + R() * 0.9;
    rock(b, R, sin(a) * D, 0.2, cos(a) * D, r, 1, tx.st, { f: { ln: ST.ln, st: ST.st } });
    mound(sin(a) * D, 0.2 + r * 0.62, cos(a) * D, r * 0.72, r * 0.32, r * 0.7);
  }
  // 雪をかぶった杉
  let sugi = (x, z, h) => {
    let lean = (R() - 0.5) * 0.3,
      ph = R() * 9,
      n = qual ? 8 : 6;
    b.tube([[x, -0.4, z], [x + lean * 0.4, h * 0.5, z], [x + lean, h * 0.96, z]], [[h * 0.036, h * 0.036], [h * 0.022, h * 0.022], [h * 0.006, h * 0.006]], { r: tx.bark, ln: "#1c1430", st: [0.5, 0.44, 0.7], n: 8, m: 9 });
    for (let i = 0; i < n; i++) {
      let t = i / (n - 1),
        y = h * (0.2 + 0.74 * t),
        r = h * lerp(0.24, 0.05, t ** 0.85) * (0.92 + 0.16 * sin(i * 2.3 + ph)),
        H = h * lerp(0.17, 0.12, t),
        J = 18,
        cx = x + lean * (0.2 + 0.8 * t);
      b.surf(J * 2, 5, (u, v) => {
        let q = u * TAU + ph + i,
          k = Math.round(u * J * 2) % 2,
          m = Math.round(v * 5),
          [rr, yy] = [[0, 0.12], [0.62, 0], [k ? 1.06 : 0.8, k ? -0.12 : 0.02], [0.72, 0.3], [0.36, 0.66], [0, 1.06]][m],
          w = 1 + 0.12 * sin(q * 3 + ph * 2) + 0.06 * sin(q * 7 + i);
        return [cx + sin(q) * r * rr * w, y + (yy - 0.16 * rr * rr * sin(q * 2 + i)) * H, z + cos(q) * r * rr * w];
      }, { wrap: !0, r: tx.sugi, ln: "#171c3a", st: [0.55, 0.52, 0.84], lw: 0.8, uv: (u, v) => [abs(((u * 3 + i * 0.37) % 1) * 2 - 1), [1, 1, 0.98, 0.62, 0.24, 0][Math.round(v * 5)]], b: (u, v) => (v < 0.3 ? -0.7 : 0) });
    }
  };
  let spots = [];
  for (let tries = 0; spots.length < (qual ? 34 : 22) && tries < 900; tries++) {
    let a = R() * TAU,
      D = 20 + R() ** 1.4 * 26,
      x = sin(a) * D,
      z = cos(a) * D;
    if ((abs(x + 1.2) < 6.4 && z > 0) || spots.some((s) => hypot(s[0] - x, s[1] - z) < 4.2)) continue;
    spots.push([x, z]);
    sugi(x, z, 7.5 + R() * 5);
  }
  // 鳥居の列にそう杉並木
  for (let i = 0; i < 6; i++) for (let s of [-1, 1]) (R(), sugi(s * (7 + R() * 1.2 + i * 0.25) - 0.0016 * (i * 5) ** 2.2, 21 + i * 5.4 + R() * 1.5, 9 + i * 0.7 + R() * 2));
  // 石段の両わきの雪の斜面
  for (let s of [-1, 1])
    b.surf(6, 14, (u, v) => {
      let z = 17 + v * 38;
      return [-0.0016 * max(0, z - 16) ** 2.2 + s * (2.1 + u * 30), lerp(up(z) + 0.1, u < 0.2 ? up(z) * 0.94 : up(z) * (1 - u) ** 1.6, min(1, u * 6)) + 0.16 * sin(u * 20 + v * 13) * u - 0.05, z];
    }, { ...SN, lw: 0, flip: s < 0, uv: (u, v) => [u, 0.35 + 0.3 * u] });

  let map = at.texture();
  mat.t.map = cloth.t.map = map;
  addMesh(b, mat, root);
  addMesh(f, cloth, root, { line: !1 });
  cloth.gu.uWv.value.set(0.2, 0.3);
  // 地をはう雪けむり
  for (let [y, a, s] of [
    [0.22, 0.4, 1],
    [0.8, 0.26, 1.7],
  ]) {
    let m = new Mesh(
      new RingGeometry(9, 60, 64, 8),
      new ShaderMaterial({
        transparent: !0,
        depthWrite: !1,
        uniforms: { uT, uA: uni(a), uS: uni(s), uC: uni(col("#c8b4e8")) },
        vertexShader: "varying vec3 vP; void main(){ vP = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }",
        fragmentShader: `uniform float uT, uA, uS; uniform vec3 uC; varying vec3 vP; ${GLSL_NOISE} void main(){ vec2 p = vP.xz * vec2(0.08, 0.16) * uS + vec2(uT * 0.12 * uS, uT * 0.02); float n = fbm(p + fbm(p * 2.0 + 3.0) * 0.7), d = length(vP.xz), e = length(vP - cameraPosition); float a = smoothstep(0.42, 0.8, n) * uA * smoothstep(10.0, 14.0, d) * smoothstep(3.0, 11.0, e) * smoothstep(60.0, 30.0, d); gl_FragColor = vec4(uC * a, a * 0.8);${GLSL_CS}}`,
        blending: CustomBlending,
        blendSrc: OneFactor,
        blendDst: OneMinusSrcAlpha,
      }),
    );
    m.rotation.x = -PI / 2;
    m.position.y = y;
    m.renderOrder = 2;
    root.add(m);
  }
  return {
    sky,
    ...lights,
    fog: ["#9474b4", 34, 190],
    S: ink,
    dust: "#d4d4f0",
    ember: "#d8a0ff",
    lamps: YK_LAMPS.map((p) => [p[0], 2.1, p[1]]),
    kick() {},
    update(dt, t) {
      uT.value = t;
      ink.uTm.value = t;
    },
  };
}
