/* 九千坊の舞台「蓮池の土俵」: 夏の朝。蓮の咲く大池のまんなかに、土の土俵が浮かぶ。
   柳、太鼓橋、相撲やぐら、四すみの大ふさ。水の中から、子河童たちがのぞいている */
var HS_R = ARENA_R + 0.9,
  HS_POST = [0.785, 2.356, -2.356, -0.785];
/** 土俵の土。すり足のあと、仕切り線、塩 */
function hasuikeMap(S, R) {
  let [c, g] = canvas2(S),
    k = S / (HS_R * 2),
    X = (v) => (v + HS_R) * k,
    o = k / 135;
  g.fillStyle = "#dcb888";
  g.fillRect(0, 0, S, S);
  for (let i = 0; i < 230; i++) {
    let x = R() * S,
      y = R() * S,
      r = (100 + R() * 340) * o,
      G = g.createRadialGradient(x, y, 4, x, y, r),
      q = ["#ecd0a0", "#c09c7c", "#e4c094", "#c8a884"][i % 4];
    G.addColorStop(0, q + "90");
    G.addColorStop(1, q + "00");
    g.fillStyle = G;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // 掃いたあと: まんなかをめぐる、輪のすじ
  for (let i = 0; i < 300; i++) {
    let r = 1.4 + sqrt(R()) * 12.2,
      a = R() * TAU,
      L = 0.3 + R() * 0.8,
      P = [];
    for (let q = 0; q <= 8; q++) { let e = a + (L * q) / 8; P.push([X(cos(e) * (r + 0.08 * sin(q))), X(sin(e) * (r + 0.08 * sin(q)))]); }
    taper(g, P, (5 + R() * 9) * o, i % 2 ? "#e8d0a860" : "#8c706060");
  }
  // すり足のあと
  for (let i = 0; i < 40; i++) {
    let a = R() * TAU,
      r = R() * 9,
      e = R() * TAU,
      x = cos(a) * r,
      z = sin(a) * r,
      b = (R() - 0.5) * 1.6,
      l = 1.2 + R() * 1.8;
    for (let s of [-1, 1]) {
      let P = [];
      for (let q = 0; q <= 6; q++) { let v = q / 6; P.push([X(x + cos(e + b * v) * l * v - sin(e) * s * 0.32), X(z + sin(e + b * v) * l * v + cos(e) * s * 0.32)]); }
      taper(g, P, 26 * o, "#8c706068");
      taper(g, P.map(([u, v]) => [u + 5 * o, v + 5 * o]), 9 * o, "#ecd8b490");
    }
  }
  for (let i = 0; i < 12; i++) cracks(g, R, X((R() - 0.5) * 24), X((R() - 0.5) * 24), R() * 6, (70 + R() * 150) * o, 2.6 * o, "#7c605470", "#e8d0a850");
  // 仕切り線
  for (let s of [-1, 1]) {
    g.fillStyle = "#7c605880";
    g.fillRect(X(-1.1) + 4 * o, X(s * 1.0 - 0.09) + 5 * o, 2.2 * k, 0.18 * k);
    g.fillStyle = "#f4ead8";
    g.fillRect(X(-1.1), X(s * 1.0 - 0.09), 2.2 * k, 0.18 * k);
    for (let i = 0; i < 30; i++) (g.fillStyle = "#c8a88090"), g.beginPath(), g.ellipse(X((R() - 0.5) * 2.2), X(s + (R() - 0.5) * 0.16), (3 + R() * 7) * o, 2.4 * o, 0, 0, 7), g.fill();
  }
  // 清めの塩
  for (let j = 0; j < 4; j++) {
    let a = HS_POST[j],
      cx = sin(a) * 9.6,
      cz = cos(a) * 9.6;
    for (let i = 0; i < 120; i++) {
      let q = R() * TAU,
        r = R() * 2.6;
      g.fillStyle = i % 3 ? "#f0e4d4c0" : "#e4d8ccb0";
      g.beginPath();
      g.arc(X(cx + cos(q) * r), X(cz + sin(q) * r), (1.4 + R() * 3) * o, 0, 7);
      g.fill();
    }
  }
  // 蓮の花びら
  for (let i = 0; i < 120; i++) {
    let a = R() * TAU,
      r = HS_R * (0.5 + 0.48 * sqrt(R())),
      s = (13 + R() * 9) * o;
    for (let [d, q] of [[4 * o, "#7c5c5470"], [0, ["#ffb8d0", "#ffd8e4", "#ff94b8"][i % 3]]]) {
      g.save();
      g.translate(X(cos(a) * r) + d, X(sin(a) * r) + d);
      g.rotate(i * 2.3);
      g.beginPath();
      g.moveTo(0, -s);
      g.quadraticCurveTo(s * 0.8, -s * 0.1, 0, s);
      g.quadraticCurveTo(-s * 0.8, -s * 0.1, 0, -s);
      g.fillStyle = q;
      g.fill();
      g.restore();
    }
  }
  // 水ぎわの、ぬれた土
  let v = g.createRadialGradient(S / 2, S / 2, S * 0.4, S / 2, S / 2, S * 0.5);
  v.addColorStop(0, "#5c4c4c00");
  v.addColorStop(1, "#54484c90");
  g.fillStyle = v;
  g.fillRect(0, 0, S, S);
  return canvasTex(c, { an: 16 });
}
/** 遠景: 朝もやの山々、水ぎわの柳、茶店 */
function hasuikePanorama(root, width, R, fl) {
  panorama(
    root,
    width,
    -7,
    30,
    (g, W, H, X, Y, D) => {
      let near = (m, f) => {
          for (let _ of [0, W, -W]) (g.save(), g.translate(_, 0), f(X(m)), g.restore());
        },
        ridge = (y0, amp, f, col, top, seed, rim) => {
          let h = (m) => { let q = (m / 360) * TAU; return y0 + amp * (0.5 + 0.5 * sin(q * f + seed)) + amp * 0.4 * sin(q * (f * 2 + 1) + seed * 2.3) + amp * 0.05 * abs(sin(q * (f * 29 + 2) + seed)); };
          for (let [d, cc] of [[0.3, rim], [0, 0]]) {
            g.beginPath();
            g.moveTo(0, H);
            for (let m = 0; m <= 360; m += 0.25) g.lineTo((m / 360) * W, Y(h(m) + d));
            g.lineTo(W, H);
            g.closePath();
            g.fillStyle = cc || lgrad(g, 0, Y(y0 + amp * 1.5), 0, Y(-3), 0, top, 1, col);
            g.fill();
          }
        };
      // 入道雲
      for (let i = 0; i < 9; i++) {
        let m = i * 40 + R() * 24,
          s = (2.2 + R() * 1.8) * D,
          y = 4 + R() * 2;
        near(m, (x) => {
          for (let [dy, q, c] of [[0.35, 1, "#a8d0ec"], [0, 0.96, "#ffffff"]])
            for (let j = 0; j < 9; j++) {
              let e = (j / 8 - 0.5) * 2;
              g.fillStyle = c;
              g.beginPath();
              g.arc(x + e * 2.3 * s, Y(y) - (1.7 * (1 - e * e) + 0.2 + 0.24 * sin(j * 2.4 + i)) * s + dy * s, (0.85 + 0.2 * sin(j * 1.7 + i)) * s * q, 0, 7);
              g.fill();
            }
        });
      }
      fadeDown(g, W, Y(8), Y(1), "#d8f0f8", 0.8);
      ridge(5, 4.2, 3, "#b8e0e8", "#6cb0d0", 1.1, "#d0f0f4");
      fadeDown(g, W, Y(9), Y(1), "#e8f8f4", 0.72);
      ridge(3, 2.8, 4, "#a8dcc8", "#4c9ca0", 3.7, "#b8ecd8");
      fadeDown(g, W, Y(5.5), Y(0), "#f0fce8", 0.75);
      ridge(1.5, 1.4, 6, "#8cc890", "#3c8c74", 5.2, "#a8e0a0");
      // 水ぎわの木立と柳
      for (let i = 0; i < 120; i++) {
        let m = R() * 360,
          y = R() * 1.4,
          s = (0.6 + R() * 0.8) * D;
        near(m, (x) => {
          for (let [d, q] of [[0, "#2c7464"], [-0.22, "#54a878"], [-0.4, "#8cd090"]]) {
            g.fillStyle = q;
            g.beginPath();
            for (let j = 0; j < 5; j++) (g.moveTo(x + (j - 2) * 0.42 * s + 0.5 * s, Y(y)), g.arc(x + (j - 2) * 0.42 * s, Y(y) - (0.7 + 0.4 * sin(j * 1.6)) * s + d * s, 0.52 * s * (1 + d * 1.2), 0, 7));
            g.fill();
          }
        });
      }
      for (let i = 0; i < 22; i++) {
        let m = R() * 360;
        near(m, (x) => {
          let s = (1.2 + R() * 0.6) * D,
            y = Y(0.1);
          taper(g, [[x, y], [x + 0.1 * s, y - 1.2 * s], [x + 0.3 * s, y - 2.2 * s]], 0.2 * s, "#5c4c48");
          for (let j = 0; j < 22; j++) {
            let e = (j / 21 - 0.5) * 2,
              x0 = x + 0.25 * s + e * 0.9 * s,
              y0 = y - (2.5 - 0.5 * e * e) * s;
            taper(g, [[x0, y0], [x0 + e * 0.35 * s, y0 + 0.7 * s], [x0 + e * 0.4 * s, y0 + (1.5 + 0.4 * sin(j * 2)) * s]], 0.12 * s, j % 3 ? "#5cb468" : "#a8e080");
          }
        });
      }
      // 茶店
      for (let i = 0; i < 7; i++)
        near(i * 52 + 20 + R() * 10, (x) => {
          let u = (0.9 + R() * 0.3) * D,
            y = Y(0.4);
          g.fillStyle = "#f4e4c4";
          g.fillRect(x - 1.2 * u, y - 0.9 * u, 2.4 * u, 1.1 * u);
          g.fillStyle = "#8c5c44";
          for (let j = -1; j <= 1; j++) g.fillRect(x + j * 1.1 * u - 0.06 * u, y - 0.9 * u, 0.12 * u, 1.1 * u);
          g.fillStyle = "#e85c48";
          g.fillRect(x - 0.9 * u, y - 0.75 * u, 0.75 * u, 0.42 * u);
          g.beginPath();
          g.moveTo(x - 1.8 * u, y - 0.8 * u);
          g.quadraticCurveTo(x - 0.8 * u, y - 1.2 * u, x - 0.7 * u, y - 1.8 * u);
          g.lineTo(x + 0.7 * u, y - 1.8 * u);
          g.quadraticCurveTo(x + 0.8 * u, y - 1.2 * u, x + 1.8 * u, y - 0.8 * u);
          g.closePath();
          g.fillStyle = "#5c7c9c";
          g.fill();
          line(g, "#d8ecf4", 0.07 * u);
        });
      fadeDown(g, W, Y(0.6), Y(-6), "#a8e0e0", 0.95);
    },
    { fl },
  );
}
/** 子河童。水から頭と肩を出して、はやす */
function koKappa(b, tx, x, z, yaw, s, k) {
  let SK = { r: k % 3 === 1 ? tx.skin2 : tx.skin, ln: "#0c3830", st: [0.5, 0.66, 0.68] };
  b.at(x, 0, z, 0, yaw, 0, s);
  b.ball(0, 0.1, 0, 0.42, 0.44, 0.36, { ...SK, n: 9, m: 14 });
  b.ball(0, 0.74, 0.02, 0.44, 0.37, 0.4, { ...SK, n: 11, m: 18 });
  b.ball(0, 0.64, 0.4, 0.17, 0.09, 0.14, { r: tx.beak, ln: "#6c2c10", st: [0.84, 0.58, 0.48], n: 7, m: 12, lw: 0.8 });
  for (let j = 0; j < 14; j++) { let a = (j / 14) * TAU, f = cos(a) > 0.3 ? 0.55 : 1; b.clump([[sin(a) * 0.28, 1.06, cos(a) * 0.26], [sin(a) * 0.45, 0.98, cos(a) * 0.42], [sin(a) * 0.51, 0.98 - 0.36 * f, cos(a) * 0.47]], [[0.09, 0.04], [0.12, 0.05], [0, 0]], { r: tx.hair, ln: "#0a0818", st: [0.5, 0.5, 0.76], n: 5, m: 6, out: (p) => [p[0], 0.2, p[2]] }); }
  lathe(b, 0, 1.04, 0, [[0.2, -0.02], [0.34, 0.05], [0.33, 0.07], [0, 0.03]], { r: tx.white, ln: "#2c3868", st: [0.7, 0.76, 0.92], m: 18, lw: 0.8 });
  b.ball(0, 1.075, 0, 0.27, 0.02, 0.27, { r: tx.water, ln: "#0c4c90", st: [0.9, 0.96, 1], n: 4, m: 14, lw: 0, b: 0.6 });
  for (let q of [-1, 1]) {
    b.ball(q * 0.16, 0.8, 0.36, 0.09, 0.1, 0.06, { r: tx.white, ln: "#1c0a0c", st: [1, 1, 1], b: 1, n: 7, m: 11, lw: 0.6 });
    b.ball(q * 0.155, 0.8, 0.415, 0.045, 0.055, 0.025, { r: tx.dark, ln: "#1c0a0c", st: [1, 1, 1], n: 5, m: 8, lw: 0 });
    let up = k % 2;
    b.tube([[q * 0.34, 0.36, 0.02], [q * 0.58, up ? 0.62 : 0.3, 0.16], [q * (up ? 0.66 : 0.4), up ? 1.12 : 0.34, 0.42]], [[0.1, 0.1], [0.085, 0.085], [0.07, 0.07]], { ...SK, n: 8, m: 9 });
    b.ball(q * (up ? 0.67 : 0.38), up ? 1.2 : 0.35, 0.46, 0.12, 0.12, 0.08, { ...SK, n: 7, m: 10 });
  }
  b.off();
}
function stageHasuike(root, qual) {
  let R = rng(904),
    ink = inkUniforms({ sun: 1, rim: "#fff8e0", rimK: 0.7, line: 0.018 }),
    uT = uni(0),
    uRain = uni(0),
    uBow = uni(0.22),
    sky = makeSky(root, { top: "#2c84d8", mid: "#8cd0f0", low: "#fff4dc", sun: [0.42, 0.42, 0.8], sunC: "#fffbe0", sunR: 0.05, glow: "#fff0c0", gk: 0.55, cloud: "#ffffff", cloud2: "#a8d0f0", ck: 0.7, star: 0, speed: 0.012 }),
    lights = makeLights(root, { sunC: "#fff4d8", sunI: 3.1, pos: [8, 16, 11], hs: "#b8e4ff", hg: "#8c9c7c", hi: 1.95 }, qual),
    spot = (a, D) => [sin(a) * D, cos(a) * D];
  hasuikePanorama(root, qual > 1 ? 8192 : 4096, rng(29), sky.uFl);
  makeGround(root, { r: HS_R, map: hasuikeMap(qual > 1 ? 4096 : 2048, R), tile: yamaTile(R), ts: 3.2, tk: 0.42, uni: { uT, uRain }, pars: "uniform float uT, uRain;", base: "diffuseColor.rgb *= (0.92 + 0.14 * smoothstep(0.36, 0.62, fbm(p * 0.08 + vec2(uT * 0.03, uT * 0.02)))) * (1.0 - 0.2 * uRain);" });
  // 池: 空をうつす水面。さざ波のすじと、日のきらめき
  let water = new Mesh(
    new RingGeometry(HS_R - 0.6, 150, 96, 10),
    shaderMat(
      "varying vec3 vP; void main(){ vP = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }",
      `uniform float uT, uRain; uniform vec3 uTop, uMid, uLow, uSun; varying vec3 vP; ${GLSL_NOISE}
      float rip(vec2 p, float s){ vec2 i = floor(p), f = fract(p) - 0.5; float h = h21(i + s), t = fract(uT * (0.7 + h * 0.6) + h * 7.0), d = length(f - (vec2(h21(i + s + 3.0), h21(i + s + 8.0)) - 0.5) * 0.5); return smoothstep(0.045, 0.0, abs(d - t * 0.42)) * (1.0 - t); }
      void main(){ vec2 p = vP.xz; float d = length(p); vec3 E = normalize(vP - cameraPosition);
        float n = fbm(p * 0.22 + vec2(uT * 0.05, uT * 0.03)), w = vn(p * vec2(1.1, 2.3) + vec2(uT * 0.35, -uT * 0.2) + n * 2.0), w2 = vn(p * vec2(2.7, 4.6) - vec2(uT * 0.3, uT * 0.5));
        vec3 r = reflect(E, normalize(vec3((w - 0.5) * 0.16, 1.0, (w2 - 0.5) * 0.16))); float y = abs(r.y);
        vec3 sk = mix(uLow, uMid, smoothstep(0.0, 0.3, y)); sk = mix(sk, uTop, smoothstep(0.24, 0.9, y));
        vec3 deep = mix(vec3(0.03, 0.22, 0.26), vec3(0.08, 0.42, 0.42), smoothstep(0.35, 0.65, n));
        float fr = 0.34 + 0.5 * pow(1.0 - clamp(-E.y, 0.0, 1.0), 2.0); vec3 c = mix(deep, sk, fr);
        float aa = fwidth(w) + 0.01, l = smoothstep(0.62 - aa, 0.62 + aa, w * 0.7 + w2 * 0.36) * smoothstep(90.0, 20.0, d); c = mix(c, sk * 1.08 + 0.05, l * 0.42);
        float k = smoothstep(0.75, 0.9, vn(p * 0.9 + uT * 0.12)) * step(0.86, vn(p * 5.0 + vec2(uT * 1.6, uT))); float sp = pow(max(dot(r, uSun), 0.0), 60.0); c += vec3(1.0, 0.96, 0.8) * (sp * smoothstep(0.45, 0.6, w2) * 1.4 + k * 0.4 * smoothstep(60.0, 20.0, d));
        float e = d - ${(HS_R + 0.75).toFixed(2)}, f = sin(e * 9.0 - uT * 1.6 + vn(p * 1.4) * 3.0); c = mix(c, vec3(0.92, 1.0, 0.98), smoothstep(0.55, 0.75, f) * smoothstep(1.5, 0.1, e) * 0.75);
        c = mix(c, vec3(0.95, 1.0, 1.0), uRain * (rip(p * 1.1, 0.0) + rip(p * 1.7 + 4.0, 5.0)) * smoothstep(46.0, 10.0, d));
        c = mix(c, uLow * vec3(0.84, 0.95, 0.96), smoothstep(40.0, 130.0, d)); gl_FragColor = vec4(c, 1.0); `,
      { uT, uRain, uTop: sky.uTop, uMid: sky.uMid, uLow: sky.uLow, uSun: sky.uSun },
    ),
  );
  water.rotation.x = -PI / 2;
  water.position.y = -0.62;
  root.add(water);
  // 虹
  let bow = new Mesh(
    new tr(300, 150),
    shaderMat(
      "varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      "uniform float uA; varying vec2 v; void main(){ vec2 p = vec2((v.x - 0.5) * 2.0, v.y); float d = (length(p) - 0.82) / 0.12; if (d < 0.0 || d > 1.0) discard; vec3 c = clamp(abs(fract(d * 0.8 + vec3(0.72, 0.38, 0.05)) * 6.0 - 3.0) - 1.0, 0.0, 1.0); gl_FragColor = vec4(mix(vec3(1.0), c, 0.62), uA * smoothstep(0.0, 0.18, d) * smoothstep(1.0, 0.82, d) * smoothstep(0.0, 0.35, v.y)); ",
      { uA: uBow },
      { transparent: !0, depthWrite: !1, fog: !1 },
    ),
  );
  bow.position.set(-70, 44, 215);
  bow.lookAt(0, 30, 0);
  bow.renderOrder = -8;
  root.add(bow);
  let at = new Atlas(2048),
    tx = {
      F: [flagTex(at, R, "#2c5cb0", { crest: "tri" }), flagTex(at, R, "#fff4e0", { band: "#d8403c", crest: "moon", dk: "#c8b090" }), flagTex(at, R, "#d8403c", { crest: "tri" })],
      soil: at.add(320, 200, (g, w, h) => {
        fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#d0b088", 0.4, "#b08c6c", 1, "#6c5850"));
        streaksV(g, R, w, h, 120, "#8c6c5490", 40, 6);
        specks(g, R, w, h, 180, "#e8d0a870", 2, 7);
      }),
      straw: at.add(260, 160, (g, w, h) => {
        fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#fff0b0", 0.4, "#ecc878", 1, "#a87c40"));
        streaksH(g, R, w, h, 90, "#a8743c90", 60, 4);
        streaksH(g, R, w, h, 50, "#fffbd0a0", 46, 3);
      }),
      // 蓮の葉: まんなかから、すじがひろがる
      leaf: at.add(420, 420, (g, w, h) => {
        fillAll(g, w, h, "#3c9c74");
        let G = g.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w / 2);
        G.addColorStop(0, "#c8f0a0");
        G.addColorStop(0.25, "#74cc84");
        G.addColorStop(0.75, "#3ca078");
        G.addColorStop(1, "#24806c");
        g.fillStyle = G;
        g.fillRect(-6, -6, w + 12, h + 12);
        for (let k = 0; k < 22; k++) {
          let a = (k / 22) * TAU,
            P = (r, d = 0) => [w / 2 + sin(a + d) * r * w * 0.5, h / 2 - cos(a + d) * r * h * 0.5];
          taper(g, [P(0.03), P(0.5, 0.02), P(0.98)], 7, "#d8f8b8");
          for (let s of [-1, 1]) taper(g, [P(0.55), P(0.78, s * 0.05), P(0.98, s * 0.1)], 4, "#b0e8a0");
        }
        g.beginPath();
        g.arc(w / 2, h / 2, w * 0.492, 0, 7);
        line(g, "#1c6458", 7);
        for (let k = 0; k < 7; k++) { let a = R() * TAU, r = w * (0.1 + R() * 0.3), q = 6 + R() * 9; g.fillStyle = "#ffffffd0"; g.beginPath(); g.ellipse(w / 2 + cos(a) * r, h / 2 + sin(a) * r, q, q * 0.8, 0, 0, 7); g.fill(); g.fillStyle = "#74cc8490"; g.beginPath(); g.ellipse(w / 2 + cos(a) * r + 2, h / 2 + sin(a) * r + 2, q * 0.6, q * 0.45, 0, 0, 7); g.fill(); }
      }),
      stem: at.ramp(0, "#24705c", 0.5, "#54b070", 1, "#b0e890"),
      petal: at.add(110, 240, (g, w, h) => {
        fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#ff5c94", 0.3, "#ff94b8", 0.7, "#ffd4e4", 1, "#fffaf0"));
        streaksV(g, R, w, h, 14, "#ff5c9450", 100, 4);
      }),
      pod: at.ramp(0, "#c8a030", 0.5, "#ffe070", 1, "#fffbc0"),
      wood: woodTex(at, R, "#8c6850", { hi: "#d8b088", dk: "#4c3430" }),
      red: vermilionTex(at, R),
      bark: barkTex(at, R, { c: "#7c6c60", hi: "#c8b8a0", dk: "#3c3034" }),
      willow: at.ramp(0, "#2c8054", 0.5, "#74c864", 1, "#d8f890"),
      rock: rockTex(at, R, { top: "#c8d0cc", mid: "#90a0a4", low: "#546c7c", dk: "#2c3c4c", hi: "#f0f4e8", moss: "#7cb45c", my: 0.2 }, 320, 320),
      rope: ropeTex(at, R, { c: "#e8d8b8", hi: "#fffbe8", dk: "#a88c60" }),
      gold: goldTex(at),
      roof: roofTex(at, R, { c: "#4c7494", hi: "#a0c8dc", dk: "#1c3850" }),
      skin: at.ramp(0, "#228468", 0.5, "#4cc088", 1, "#a8f0a0"),
      skin2: at.ramp(0, "#6c9430", 0.5, "#a8cc4c", 1, "#e8f8a0"),
      beak: at.ramp(0, "#d87c24", 0.5, "#ffcc48", 1, "#fff0a0"),
      hair: at.ramp(0, "#181430", 0.6, "#3c3460", 1, "#8c84c0"),
      white: at.ramp(0, "#c8d4e8", 0.5, "#f8fbff", 1, "#ffffff"),
      dark: at.ramp(0, "#100c18", 1, "#2c2438"),
      water: at.ramp(0, "#3c9ce0", 0.6, "#a0e4ff", 1, "#ffffff"),
      T: ["#2c64c0", "#d8383c", "#f4f4ff", "#2c2440"].map((c) => at.ramp(0, mixHex(c, "#100c28", 0.45), 0.5, c, 1, mixHex(c, "#ffffff", 0.5))),
      drum: at.add(160, 160, (g, w, h) => {
        fillAll(g, w, h, "#f4e4c4");
        g.fillStyle = "#c8403c";
        g.beginPath();
        g.arc(w / 2, h / 2, w * 0.24, 0, 7);
        g.fill();
        for (let k = 0; k < 3; k++) (g.beginPath(), g.arc(w / 2 + sin((k / 3) * TAU) * 16, h / 2 - cos((k / 3) * TAU) * 16, 13, 0, 7), (g.fillStyle = "#f4e4c4"), g.fill());
      }),
    },
    mat = inkMat(ink, null),
    cloth = inkMat(ink, null, { side: DoubleSide }),
    b = new Builder(),
    f = new Builder(),
    WD = { r: tx.wood, ln: "#2c1a18", st: [0.62, 0.54, 0.62] },
    RD = { r: tx.red, ln: "#4a0c18", st: [0.66, 0.46, 0.6] },
    SW = { r: tx.straw, ln: "#5c3818", st: [0.74, 0.6, 0.6] },
    RP = { r: tx.rope, ln: "#5c4430", st: [0.74, 0.64, 0.66] },
    GD = { r: tx.gold, ln: "#5a3208", st: [0.76, 0.5, 0.42], g: -1 },
    BK = { r: tx.bark, ln: "#2c2024", st: [0.58, 0.56, 0.68] },
    LF = { r: tx.leaf, ln: "#0c4440", st: [0.56, 0.72, 0.68] };
  // 土俵のふちと、池におちる斜面
  b.surf(96, 5, (u, v) => { let a = u * TAU, r = HS_R - 0.05 + 1.0 * v + 0.12 * v * sin(a * 13) * (1 - v * 0.4); return [sin(a) * r, 0.02 - 0.9 * v ** 1.6, cos(a) * r]; }, { r: tx.soil, ln: "#4c3c38", st: [0.66, 0.6, 0.66], lw: 0, wrap: !0, flip: !0, uv: (u, v) => [abs(((u * 16) % 1) * 2 - 1), v] });
  // 俵。四方のひとつは、外へずらした徳俵
  let NB = 40;
  for (let k = 0; k < NB; k++) {
    let a = ((k + 0.5) / NB) * TAU,
      toku = k % 10 === 0 || k % 10 === 9 ? 0 : 0,
      D = 13.95 + toku,
      w = (TAU / NB) * 0.47,
      P = [-1, -0.55, 0, 0.55, 1].map((q) => [sin(a + q * w) * D, 0.12, cos(a + q * w) * D]);
    b.tube(P, [[0.17, 0.15], [0.24, 0.2], [0.25, 0.21], [0.24, 0.2], [0.17, 0.15]], { ...SW, n: 12, m: 12, up: [0, 1, 0], uv: (u, v) => [v, abs(((u * 2) % 1) * 2 - 1)] });
    for (let q of [-0.62, 0, 0.62]) b.tube(Array.from({ length: 11 }, (_, j) => { let e = (j / 10) * TAU, r = 0.225, c = [sin(a + q * w) * (D + cos(e) * r * 1.12), 0.12 + sin(e) * r, cos(a + q * w) * (D + cos(e) * r * 1.12)]; return c; }), 0.032, { ...RP, n: 14, m: 6, lw: 0.6 });
  }
  // 四すみの柱と、大ふさ
  HS_POST.forEach((a, i) => {
    let [x, z] = spot(a, 18.4),
      T = { r: tx.T[i], ln: i === 2 ? "#5c6488" : "#140c24", st: [0.6, 0.6, 0.74] };
    b.at(x, -0.8, z, 0, a + PI, 0);
    b.tube([[0, 0, 0], [0, 4, 0], [0, 8.2, 0]], [[0.24, 0.24], [0.2, 0.2], [0.17, 0.17]], { ...RD, n: 6, m: 14 });
    for (let y of [0.9, 7.7]) lathe(b, 0, y, 0, [[0.26, -0.16], [0.31, -0.1], [0.31, 0.1], [0.26, 0.16]], { ...GD, m: 16 });
    b.ball(0, 8.42, 0, 0.27, 0.3, 0.27, { ...GD, n: 9, m: 14 });
    beam(b, [[0, 7.2, -0.3], [0, 7.35, 1.7]], 0.17, 0.2, { ...RD, up: [1, 0, 0], m: 10 });
    b.off();
    f.at(x, -0.8, z, 0, a + PI, 0);
    // ふさ: 太いひもの下に、ほうきのように広がる
    f.tube([[0, 7.2, 1.5], [0, 6.6, 1.5]], 0.09, { ...RP, n: 4, m: 8 });
    f.ball(0, 6.45, 1.5, 0.34, 0.3, 0.34, { ...GD, n: 9, m: 16 });
    lathe(f, 0, 6.3, 1.5, [[0.24, 0.05], [0.38, -0.25], [0.42, -1.2], [0.5, -2.5], [0.46, -2.62], [0, -2.6]], { ...T, m: 26, w: (u, v) => v * v * 0.7 });
    for (let k = 0; k < 18; k++) { let e = (k / 18) * TAU; f.clump([[sin(e) * 0.36, 6.0, 1.5 + cos(e) * 0.36], [sin(e) * 0.44, 5, 1.5 + cos(e) * 0.44], [sin(e) * 0.55, 3.55, 1.5 + cos(e) * 0.55]], [[0.08, 0.05], [0.1, 0.06], [0.05, 0.03]], { ...T, n: 6, m: 6, out: () => [sin(e), 0, cos(e)], w: (u, v) => 0.05 + v * v * 0.75, lw: 0.7 }); }
    f.off();
  });
  // のぼり
  let nobori = (a, D, k, h = 7) => {
    let [x, z] = spot(a, D);
    b.at(x, -0.9, z, 0, a + PI, (R() - 0.5) * 0.06);
    b.tube([[0, 0, 0], [0, h, 0]], [[0.09, 0.09], [0.06, 0.06]], { ...WD, n: 5, m: 9 });
    b.tube([[-0.1, h - 0.22, 0.04], [1.25, h - 0.2, 0.04]], 0.045, { ...WD, n: 3, m: 7 });
    b.ball(0, h + 0.1, 0, 0.13, 0.15, 0.13, { ...GD, n: 7, m: 10 });
    b.off();
    f.at(x, -0.9, z, 0, a + PI, 0);
    for (let q of [0, 1]) f.surf(4, 16, (u, v) => [0.08 + u * 1.14, h - 0.26 - v * (h - 2.3), 0.05 + 0.14 * sin(v * 5 + u * 1.4) * u - q * 0.012], { r: tx.F[k % 3], ln: "#2c1c30", st: [0.7, 0.66, 0.76], flip: !q, lw: q ? 0 : 0.8, uv: (u, v) => [q ? 1 - u : u, v], w: (u, v) => 0.1 + u * 0.75 });
    f.off();
  };
  [0.32, 0.5, 1.12, 1.98, 2.72, -2.74, -1.96, -1.14, -0.5, -0.32].forEach((a, i) => nobori(a, 19.5 + (i % 2) * 1.6, i, 6.4 + (i % 3) * 0.5));
  // 柳
  let yanagi = (a, D, s) => {
    let [x, z] = spot(a, D),
      P = (e, h, r) => [x + sin(e) * r * s, h * s - 0.9, z + cos(e) * r * s];
    b.surf(24, 4, (u, v) => { let e = u * TAU, r = (1 - v) * 3.2 * (1 + 0.1 * sin(e * 5)); return [x + sin(e) * r * s, -0.95 + 0.75 * sin(v * PI * 0.5) * s, z + cos(e) * r * s]; }, { r: tx.willow, ln: "#1c4c38", st: [0.56, 0.68, 0.62], wrap: !0, uv: (u, v) => [0.5, 0.25 + v * 0.4] });
    b.tube([P(0, 0.2, 0), P(1, 1.8, 0.24), P(2.4, 3.4, 0.2), P(3, 5, 0.5)], [[0.62 * s, 0.58 * s], [0.42 * s, 0.4 * s], [0.34 * s, 0.32 * s], [0.18 * s, 0.18 * s]], { ...BK, n: 16, m: 14, shape: (q) => { let k = 1 + 0.1 * sin(q * 5); return [cos(q) * k, sin(q) * k]; } });
    for (let k = 0; k < 8; k++) {
      let e = (k / 8) * TAU + R() * 0.5,
        T = [P(3, 4.4 - (k % 3) * 0.5, 0.3), P(e, 5.8 + R(), 1.1), P(e, 6.2 + R() * 0.6, 2.2), P(e, 5.7, 3.1)];
      b.tube(T, [[0.17 * s, 0.17 * s], [0.12 * s, 0.12 * s], [0.07 * s, 0.07 * s], [0.02, 0.02]], { ...BK, n: 10, m: 7 });
      for (let j = 0; j < (qual ? 11 : 7); j++) {
        let q = 0.25 + (j / 11) * 0.75,
          p = sampleRow(T, q),
          e2 = e + (R() - 0.5) * 1.6,
          L = (2.6 + R() * 2.2) * s,
          o1 = 0.55 * s;
        f.clump([[p[0], p[1], p[2]], [p[0] + sin(e2) * o1, p[1] - L * 0.2, p[2] + cos(e2) * o1], [p[0] + sin(e2) * o1 * 1.3, p[1] - L * 0.62, p[2] + cos(e2) * o1 * 1.3], [p[0] + sin(e2) * o1 * 1.25, p[1] - L, p[2] + cos(e2) * o1 * 1.25]], [[0.1 * s, 0.05], [0.24 * s, 0.09], [0.17 * s, 0.07], [0, 0]], { r: tx.willow, ln: "#1c4c38", st: [0.56, 0.68, 0.62], n: 9, m: 6, out: () => [sin(e2), 0.2, cos(e2)], w: (u, v) => v * v * 1.1, lw: 0.8 });
      }
    }
  };
  yanagi(0.98, 25, 1.25);
  yanagi(-1.5, 24.5, 1.3);
  yanagi(2.98, 26, 1.2);
  qual && yanagi(-0.62, 29, 1.35);
  // 太鼓橋(正面の奥)
  {
    let [x, z] = spot(0.12, 34);
    b.at(x, -0.6, z, 0, 0.2, 0);
    let arch = (u) => 3.6 * sin(PI * clamp(u)) ** 0.8;
    for (let s of [-1, 1]) {
      b.tube(Array.from({ length: 21 }, (_, k) => [(k / 20 - 0.5) * 15, arch(k / 20) + 0.2, s * 1.3]), 0.22, { ...RD, n: 30, m: 8 });
      b.tube(Array.from({ length: 21 }, (_, k) => [(k / 20 - 0.5) * 15, arch(k / 20) + 1.5, s * 1.3]), 0.14, { ...RD, n: 30, m: 8 });
      for (let k = 1; k < 10; k++) { let u = k / 10; b.tube([[(u - 0.5) * 15, arch(u), s * 1.3], [(u - 0.5) * 15, arch(u) + 1.75, s * 1.3]], 0.13, { ...RD, n: 3, m: 8 }); b.ball((u - 0.5) * 15, arch(u) + 1.9, s * 1.3, 0.17, 0.2, 0.17, { ...GD, n: 7, m: 10 }); }
      for (let u of [0.3, 0.5, 0.7]) b.tube([[(u - 0.5) * 15, -1, s * 1.1], [(u - 0.5) * 15, arch(u), s * 1.1]], 0.2, { ...RD, n: 3, m: 9 });
    }
    b.surf(30, 1, (u, v) => [(u - 0.5) * 15, arch(u) + 0.3, (v - 0.5) * 2.6], { ...WD, flip: !0, uv: (u, v) => [v, (u * 6) % 1] });
    b.off();
  }
  // 相撲やぐら: 高い所に太鼓
  let yagura = (a, D, s) => {
    let [x, z] = spot(a, D);
    b.at(x, -0.9, z, 0, a + PI, 0, s);
    for (let i of [-1, 1]) for (let j of [-1, 1]) b.tube([[i * 1.6, 0, j * 1.6], [i * 1.05, 7.2, j * 1.05]], 0.13, { ...WD, n: 4, m: 8 });
    for (let k = 0; k < 4; k++) { let y = 1.4 + k * 1.7, r = 1.6 - (y / 7.2) * 0.55; for (let i of [-1, 1]) { b.tube([[-r, y, i * r], [r, y, i * r]], 0.08, { ...WD, n: 3, m: 7 }); b.tube([[i * r, y, -r], [i * r, y, r]], 0.08, { ...WD, n: 3, m: 7 }); k < 3 && b.tube([[-r, y, i * r], [r * 0.9, y + 1.7, i * r * 0.9]], 0.06, { ...WD, n: 3, m: 6 }); } }
    beam(b, [[-1.5, 7.2, 0], [1.5, 7.2, 0]], 3, 0.18, { ...WD, up: [0, 0, 1] });
    for (let i of [-1, 1]) (beam(b, [[-1.5, 7.75, i * 1.45], [1.5, 7.75, i * 1.45]], 0.08, 0.5, { ...RD, up: [0, 0, 1], m: 10 }), beam(b, [[i * 1.45, 7.75, -1.5], [i * 1.45, 7.75, 1.5]], 0.08, 0.5, { ...RD, up: [1, 0, 0], m: 10 }));
    for (let i of [-1, 1]) for (let j of [-1, 1]) b.tube([[i * 1.3, 7.2, j * 1.3], [i * 1.3, 9.6, j * 1.3]], 0.09, { ...WD, n: 3, m: 8 });
    for (let q of [0, 1]) b.surf(28, 7, (u, v) => { let e = u * TAU, c = cos(e), i = sin(e), m = 1 / max(abs(c), abs(i)) ** 0.8, r = lerp(2.3, 0.1, v) * 0.9; return [i * m * r, 9.5 + 1.5 * v ** 0.8 - 0.22 * sin(PI * v) - q * 0.14, c * m * r]; }, { r: q ? tx.wood : tx.roof, ln: "#142c40", st: [0.6, 0.62, 0.74], wrap: !0, flip: !!q, lw: q ? 0 : 1, uv: (u, v) => [abs(((u * 4) % 1) * 2 - 1), 1 - v] });
    b.ball(0, 11.1, 0, 0.2, 0.26, 0.2, { ...GD, n: 7, m: 10 });
    // 太鼓
    b.at(x, -0.9 + 8.5 * s, z, 0, a + PI, 0, s);
    b.tube([[0, 0, -0.7], [0, 0, 0], [0, 0, 0.7]], [[0.5, 0.5], [0.66, 0.66], [0.5, 0.5]], { ...RD, n: 8, m: 18 });
    b.surf(18, 1, (u, v) => { let e = u * TAU; return [sin(e) * 0.5 * v, cos(e) * 0.5 * v, 0.71]; }, { r: tx.drum, ln: "#5c3c28", st: [0.8, 0.7, 0.7], wrap: !0, uv: (u, v) => { let e = u * TAU; return [0.5 + sin(e) * 0.5 * v, 0.5 - cos(e) * 0.5 * v]; } });
    b.off();
  };
  yagura(-0.24, 27, 1.15);
  yagura(1.7, 29, 1.2);
  // 水からのぞく岩
  for (let i = 0; i < 26; i++) {
    let a = ((i + R() * 0.8) / 26) * TAU,
      D = 16.6 + R() * 8;
    if (HS_POST.some((q) => abs(wrapAng(a - q)) < 0.12)) continue;
    rock(b, R, sin(a) * D, -0.75, cos(a) * D, 0.35 + R() * 0.7, 0.55 + R() * 0.35, tx.rock, { f: { ln: "#1c2830", st: [0.56, 0.64, 0.74] }, n: 8, m: 12 });
  }
  let map = at.texture();
  mat.t.map = cloth.t.map = map;
  addMesh(b, mat, root);
  addMesh(f, cloth, root);
  cloth.gu.uWv.value.set(0.13, 0.1);
  // 蓮: 葉と花は、同じ形をならべて描く
  let leafGeo = (lift, dip) => {
      let q = new Builder(LF);
      for (let o of [0, 1])
        q.surf(18, 3, (u, v) => { let a = u * TAU, r = v * (1 + 0.035 * sin(a * 6) + 0.03 * sin(a * 5 + 1)); return [sin(a) * r, dip * (r - 1) * (1 - r * 0.3) + 0.05 * sin(a * 7) * v * v - o * 0.012, cos(a) * r]; }, { ...LF, wrap: !0, flip: !o, lw: o ? 0 : 0.8, uv: (u, v) => { let a = u * TAU; return [0.5 + 0.49 * sin(a) * v, 0.5 - 0.49 * cos(a) * v]; }, w: 0.12 });
      lift && q.tube([[0, -dip * 1.0, 0], [0.05, -dip - 1.2, 0.02], [0, -dip - 2.8, 0]], [[0.03, 0.03], [0.04, 0.04], [0.045, 0.045]], { r: tx.stem, ln: "#0c4440", st: [0.56, 0.72, 0.68], n: 3, m: 5, lw: 0.7 });
      return q.build();
    },
    flower = (open) => {
      let q = new Builder({ r: tx.petal, ln: "#a02c5c", st: [0.92, 0.7, 0.82] });
      for (let row = 0; row < 3; row++)
        for (let k = 0; k < 7 - row; k++) {
          let a = ((k + row * 0.5) / (7 - row)) * TAU,
            o = open * [1, 0.7, 0.42][row] + 0.1,
            L = 0.62 - row * 0.05;
          q.surf(3, 4, (u, v) => {
            let w = (u - 0.5) * 0.36 * sin(PI * clamp(0.1 + v * 0.88)) ** 0.7,
              r = 0.07 + sin(v * 1.3) * o * L,
              y = v * L * (1.15 - o * 0.55) + 0.02 * row;
            return [sin(a) * r + cos(a) * w, y - 0.5 * abs(u - 0.5) * 0.1, cos(a) * r - sin(a) * w];
          }, { uv: (u, v) => [u, 1 - v], lw: 0.7, w: 0.1 });
          q.surf(3, 4, (u, v) => {
            let w = (u - 0.5) * 0.36 * sin(PI * clamp(0.1 + v * 0.88)) ** 0.7,
              r = 0.07 + sin(v * 1.3) * o * L - 0.014,
              y = v * L * (1.15 - o * 0.55) + 0.02 * row;
            return [sin(a) * r + cos(a) * w, y - 0.5 * abs(u - 0.5) * 0.1, cos(a) * r - sin(a) * w];
          }, { uv: (u, v) => [u, 1 - v], flip: !0, lw: 0, w: 0.1 });
        }
      lathe(q, 0, 0.05, 0, [[0.05, 0], [0.13, 0.17], [0.12, 0.2], [0, 0.19]], { r: tx.pod, ln: "#8c5c18", st: [0.9, 0.76, 0.6], m: 12, lw: 0.6 });
      q.tube([[0, 0.05, 0], [0.04, -1.2, 0.02], [0, -2.8, 0]], [[0.035, 0.035], [0.04, 0.04], [0.045, 0.045]], { r: tx.stem, ln: "#0c4440", st: [0.56, 0.72, 0.68], n: 3, m: 5, lw: 0.7 });
      return q.build();
    },
    sets = [
      [leafGeo(0, 0.05), 0, qual ? 170 : 90],
      [leafGeo(1, 0.34), 1, qual ? 200 : 100],
      [flower(0.95), 2, qual ? 54 : 30],
      [flower(0.3), 3, qual ? 34 : 18],
    ],
    M4 = new Matrix4(),
    qt = new Quaternion(),
    eu = new Euler(),
    leafT = [];
  for (let [geo, kind, N] of sets) {
    let ms = [new Tl(geo, cloth.t, N), new Tl(geo, cloth.l, N)],
      n = 0;
    for (let t = 0; n < N && t < N * 20; t++) {
      // かたまって生える
      let c = (R() * 13) | 0,
        a = c * 0.483 + 0.24 + (R() + R() - 1) * 0.3,
        D = (kind ? 17 : 16) + R() ** 1.4 * (kind ? 17 : 24),
        s = kind < 2 ? 0.6 + R() * 0.75 : 0.95 + R() * 0.5,
        [x, z] = spot(a, D);
      if (HS_POST.some((q) => hypot(x - sin(q) * 18.4, z - cos(q) * 18.4) < 1.2)) continue;
      if (!kind && leafT.some(([u, v, r]) => hypot(u - x, v - z) < (r + s) * 0.82)) continue;
      kind || leafT.push([x, z, s]);
      let y = kind === 0 ? -0.57 : kind === 1 ? -0.1 + R() * (D > 19 ? 1.25 : 0.4) : (D > 19 ? 0.7 : 0.1) + R() * 1.0;
      eu.set(kind === 0 ? 0 : (R() - 0.5) * 0.5, R() * TAU, kind === 0 ? 0 : (R() - 0.5) * 0.5);
      M4.compose(vec(x, y, z), qt.setFromEuler(eu), vec(s, s, s));
      for (let m of ms) m.setMatrixAt(n, M4);
      n++;
    }
    for (let m of ms) ((m.count = n), (m.frustumCulled = !1), root.add(m));
    ms[0].receiveShadow = !0;
  }
  // 子河童: 三組にわけて、かわるがわる浮き沈み
  let kk = [0, 1, 2].map((k) => {
    let q = new Builder();
    for (let i = k; i < 27; i += 3) {
      let a = 0.2 + (i / 27) * (TAU - 0.4) + (R() - 0.5) * 0.1,
        D = 16.4 + (i % 2) * 1.3 + R() * 0.5;
      if (HS_POST.some((p) => abs(wrapAng(a - p)) < 0.09)) a += 0.16;
      koKappa(q, tx, sin(a) * D, cos(a) * D, a + PI + (R() - 0.5) * 0.3, 0.85 + R() * 0.25, i);
    }
    let g = node(root);
    addMesh(q, mat, g, { shadow: !1 });
    return g;
  });
  // 天気雨: 三の段で降る
  let NR = qual ? 520 : 260,
    rg = new InstancedGeometry();
  rg.setAttribute("position", new Float32Attr([-0.5, 0, 0, 0.5, 0, 0, -0.5, 1, 0, 0.5, 1, 0], 3));
  rg.setIndex([0, 1, 2, 1, 3, 2]);
  rg.setAttribute("o", new InstancedAttr(new Float32Array(Array.from({ length: NR * 4 }, () => R())), 4));
  rg.instanceCount = NR;
  let rain = new Mesh(
    rg,
    shaderMat(
      "attribute vec4 o; uniform float uT; varying float vA; void main(){ vec3 c = cameraPosition; float y = 13.0 - fract(o.z + uT * (1.5 + o.w * 0.5)) * 15.0; vec3 p = vec3(floor(c.x / 34.0 + 0.5 - o.x) * 34.0 + o.x * 34.0, y, floor(c.z / 34.0 + 0.5 - o.y) * 34.0 + o.y * 34.0); vec3 r = normalize(cross(vec3(0.0, 1.0, 0.0), p - c)); p += r * position.x * 0.022 + vec3(0.06, 1.0, 0.03) * position.y * 0.95; vA = position.y; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }",
      "uniform float uRain; varying float vA; void main(){ gl_FragColor = vec4(0.9, 0.98, 1.0, uRain * 0.5 * vA); ",
      { uT, uRain },
      { transparent: !0, depthWrite: !1, side: DoubleSide },
    ),
  );
  rain.frustumCulled = !1;
  rain.renderOrder = 4;
  root.add(rain);
  let hop = [0, 0, 0],
    n = 0;
  return {
    sky,
    ...lights,
    fog: ["#d0ecec", 50, 240],
    S: ink,
    dust: "#d8c09c",
    ember: "#ffd0e0",
    kick() {},
    /** 子河童の、合いの手 */
    pon(v = 1) {
      hop[n++ % 3] = v;
    },
    update(dt, t) {
      uT.value = t;
      ink.uTm.value = t;
      let on = this.fx && fight && cur && cur.id === "kappa" && mode !== "title",
        wet = on && fight.b.phase > 2 && !fight.over ? 1 : 0;
      uRain.value += (wet - uRain.value) * min(1, dt * 0.9);
      rain.visible = uRain.value > 0.01;
      uBow.value += ((on && fight.over === "win" ? 0.85 : 0.22 + 0.3 * uRain.value) - uBow.value) * min(1, dt * 0.6);
      kk.forEach((g, i) => {
        hop[i] = max(0, hop[i] - dt * 2.2);
        let h = hop[i] ? 0.55 * sin(PI * (1 - hop[i])) : 0;
        g.position.y = -0.72 + 0.16 * sin(t * 1.9 + i * 2.1) + h;
      });
      if (this.fx && rnd() < dt * 2.4) {
        let a = rnd() * TAU,
          r = 5 + rnd() * 14;
        this.fx.dot({ x: sin(a) * r, y: 4 + rnd() * 3, z: cos(a) * r, vx: 0.4 + rnd(), vy: -0.6 - rnd() * 0.4, vz: rnd() - 0.5, dr: 0, r0: 0.13 + rnd() * 0.05, r1: 0.1, life: 7, k: 3, vr: 2.2, c: ["#ffb8d0", "#ffe0ea", "#ff94b8"][(rnd() * 3) | 0] });
      }
    },
  };
}
