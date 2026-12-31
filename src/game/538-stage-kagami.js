/* 影こよみの舞台「水鏡」: 夜の湖の上。水は平らな鏡で、空も人もさかさまにうつす。
   まわりに六つの銅鏡。これまでの相手のしるしが、影うつしのときに光る。 */
var KG_SIGN = { ushi: "牛", musha: "朧", ryu: "雷", kyubi: "狐", tengu: "天", tanuki: "狸", kappa: "皿", gasha: "骸", jorou: "蛛", shuten: "酒", karakuri: "絡", orochi: "蛇", hoo: "鳳", fura: "風" },
  /** 題の木札の色 */
  CARD_C = { ushi: "#e0705a", musha: "#6a9cf0", ryu: "#5ad0e0", kyubi: "#b894f8", tengu: "#f09a3c", tanuki: "#d8a850", kappa: "#58c890", gasha: "#5ce0a4", jorou: "#f07898", shuten: "#f0542c", karakuri: "#f0a0b8", orochi: "#7cc06a", hoo: "#ffc848", fura: "#7ce0c0", kage: "#a8b4ff" },
  KG_ANG = { ushi: 0.224, musha: -0.224, ryu: 0.673, kyubi: -0.673, tengu: 1.122, tanuki: -1.122, kappa: 1.571, gasha: -1.571, jorou: 2.020, shuten: -2.020, karakuri: 2.468, orochi: -2.468, hoo: 2.917, fura: -2.917 };
function kagamiPanorama(root, width, R, fl) {
  panorama(
    root,
    width,
    -4,
    26,
    (g, W, H, X, Y, D) => {
      let near = (m, f) => {
        for (let _ of [0, W, -W]) (g.save(), g.translate(_, 0), f(X(m)), g.restore());
      };
      let range = (seed, base, amp, n, top, bot, rim, wd = 1) => {
        let A = rng(seed),
          P = [];
        for (let i = 0; i < n; i++) P.push([((i + (A() - 0.5) * 0.7) / n) * 360, base + amp * (0.25 + 0.75 * A()), (360 / n) * (1 + A() * 0.8) * wd]);
        P.sort((a, b) => b[1] - a[1]);
        for (let [m, h, w] of P)
          near(m, (x) => {
            let B = rng((m * 37 + seed) | 0),
              y0 = Y(h),
              y1 = Y(-0.2),
              L = [[x, y0]],
              Q = [];
            for (let s = 1; s <= 14; s++) {
              let f = s / 14;
              L.push([x + w * D * f ** 1.45 + (B() - 0.5) * D * 0.9, lerp(y0, y1, f) + (B() - 0.5) * D * 0.4]);
              Q.unshift([x - w * D * f ** 1.45 + (B() - 0.5) * D * 0.9, lerp(y0, y1, f) + (B() - 0.5) * D * 0.4]);
            }
            g.beginPath();
            for (let p of [...L, ...Q]) g.lineTo(...p);
            g.closePath();
            g.fillStyle = lgrad(g, 0, y0, 0, y1, 0, top, 1, bot);
            g.fill();
            g.lineWidth = D * 0.13;
            g.strokeStyle = rim;
            g.stroke();
            g.save();
            g.clip();
            for (let k = 0; k < 10; k++) {
              let f = 0.05 + B() * 0.6,
                s = B() < 0.5 ? 1 : -1,
                px = x + s * w * D * f * 0.45,
                py = lerp(y0, y1, f * 0.8);
              taper(g, [[px, py], [px + s * D * w * 0.06, py + D * 1.8], [px + s * D * w * 0.2, py + D * 4.6]], D * (0.4 + B()), (k % 3 ? top : "#8a86d8") + "80");
            }
            g.restore();
          });
      };
      range(11, 6, 11, 8, "#3a3a80", "#8a84d0", "#c8c0ff70");
      fadeDown(g, W, Y(7), Y(-0.2), "#c4b4f0", 0.7);
      range(23, 2.4, 6, 13, "#1c2058", "#5a58a8", "#a8a0f060");
      fadeDown(g, W, Y(3.4), Y(-0.2), "#b8a8ec", 0.6);
      // 岸の杉むら
      let B = rng(5);
      for (let i = 0; i < 520; i++)
        near(B() * 360, (x) => {
          let h = D * (0.7 + B() * 1.7) * (0.6 + 0.6 * abs(sin(x / D / 13))),
            y = Y(-0.1);
          g.fillStyle = B() < 0.5 ? "#12143c" : "#1b1d50";
          g.beginPath();
          g.moveTo(x, y - h);
          g.lineTo(x + h * 0.26, y);
          g.lineTo(x - h * 0.26, y);
          g.fill();
        });
      // 横にたなびく霞
      for (let i = 0; i < 34; i++) {
        let m = B() * 360,
          y = 0.2 + B() ** 2 * 9,
          w = (14 + B() * 34) * D,
          h = (0.25 + B() * 0.5) * D;
        near(m, (x) => {
          g.fillStyle = lgrad(g, x - w, 0, x + w, 0, 0, "#d8ccff00", 0.5, "#d8ccff70", 1, "#d8ccff00");
          g.beginPath();
          g.ellipse(x, Y(y), w, h, 0, 0, 7);
          g.fill();
        });
      }
    },
    { fl },
  );
}
function kgMirrorTex(sign) {
  let S = 256,
    [c, g] = canvas2(S);
  g.fillStyle = "#000";
  g.fillRect(0, 0, S, S);
  g.translate(S / 2, S / 2);
  g.strokeStyle = "#fff";
  for (let [r, w] of [[112, 5], [100, 2.4], [70, 3]]) (g.beginPath(), g.arc(0, 0, r, 0, 7), line(g, "#fff", w));
  for (let i = 0; i < 24; i++) {
    let a = (i / 24) * TAU;
    g.save();
    g.rotate(a);
    g.beginPath();
    i % 2 ? g.arc(0, -85, 4.6, 0, 7) : (g.moveTo(-6, -78), g.lineTo(0, -94), g.lineTo(6, -78));
    g.fillStyle = "#fff";
    g.fill();
    g.restore();
  }
  g.fillStyle = "#fff";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.font = "800 92px 'KB Mincho', serif";
  g.fillText(sign, 0, 4);
  return canvasTex(c, { srgb: !1 });
}
function stageKagami(root, qual) {
  let R = rng(312),
    ink = inkUniforms({ sun: 1, rim: "#c0b4ff", rimK: 0.95, line: 0.018 }),
    uT = uni(0),
    sky = makeSky(root, {
      top: "#080a2c",
      mid: "#2a2a78",
      low: "#c0a8f0",
      sun: [-0.1, 0.235, 1],
      sunC: "#fff8ea",
      sunR: 0.235,
      glow: "#a89cff",
      gk: 0.62,
      cloud: "#b0a4ec",
      cloud2: "#302c74",
      ck: 0.42,
      star: 1.5,
      starR: 0.15,
      moon: 1,
      speed: 0.007,
    }),
    lights = makeLights(root, { sunC: "#e4deff", sunI: 2.7, pos: [8, 16, -5], hs: "#a0a4f4", hg: "#484484", hi: 1.75 }, qual);
  kagamiPanorama(root, qual > 1 ? 8192 : 4096, rng(17), sky.uFl);
  /* 水面 */
  let rt = qual ? new sn(512, 512, { type: xn, samples: qual > 1 ? 4 : 0, stencilBuffer: !0 }) : null,
    vc = new Yn(50, 1, 0.1, 700),
    tm = new Matrix4(),
    uR = uni(Array.from({ length: 12 }, () => new Vector4(0, 0, 9, 0))),
    uA = uni([vec(0, 0, 0), vec(0, 0, 0)]),
    uMood = uni(0),
    water = new Mesh(
      new CircleGeometry(260, 96),
      new ShaderMaterial({
        uniforms: { uT, uTex: uni(rt ? rt.texture : null), uTM: uni(tm), uR, uA, uMood, uHas: uni(rt ? 1 : 0), uSun: sky.uSun, uTop: sky.uTop, uMid: sky.uMid, uLow: sky.uLow, uSunC: sky.uSunC },
        vertexShader:
          "uniform mat4 uTM; varying vec3 vP; varying vec4 vM; void main(){ vP = (modelMatrix * vec4(position, 1.0)).xyz; vM = uTM * vec4(vP, 1.0); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }",
        fragmentShader: `uniform sampler2D uTex; uniform float uT, uHas, uMood; uniform vec4 uR[12]; uniform vec3 uA[2]; uniform vec3 uSun, uTop, uMid, uLow, uSunC; varying vec3 vP; varying vec4 vM; ${GLSL_NOISE}
void main(){ vec2 p = vP.xz; float d = length(p), dv = length(vP - cameraPosition); vec3 v = (vP - cameraPosition) / dv;
  vec2 n = vec2(vn(p * 0.8 + vec2(uT * 0.22, uT * 0.1)) - vn(p * 0.8 + vec2(9.0 - uT * 0.17, uT * 0.2)), vn(p * 0.9 + vec2(4.0, uT * 0.24)) - vn(p * 0.9 + vec2(uT * 0.13, 7.0 - uT * 0.1))) * 0.35;
  float rl = 0.0;
  for (int i = 0; i < 12; i++) { vec4 r = uR[i]; if (r.w <= 0.0) continue; vec2 q = p - r.xy; float l = length(q), f = r.z * 3.4, e = l - f, k = r.w * exp(-r.z * 1.5) * smoothstep(1.3, 0.0, abs(e)); n += q / max(l, 0.05) * sin(e * 6.0) * k * 0.9; float ln = abs(e), l2 = abs(e + 0.62); rl += k * (smoothstep(0.05 + dv * 0.002, 0.02, ln) + 0.6 * smoothstep(0.04 + dv * 0.002, 0.015, l2)) * smoothstep(0.1, 0.4, l); }
  vec3 rv = reflect(v, normalize(vec3(n.x * 0.06, 1.0, n.y * 0.06))); vec3 c;
  if (uHas > 0.5) { vec2 u = vM.xy / vM.w + n * vec2(0.02, 0.034) * min(1.0, 9.0 / dv + 0.25); c = texture2D(uTex, u).rgb; }
  else { float y = max(rv.y, 0.0), a = acos(clamp(dot(rv, uSun), -1.0, 1.0)); c = mix(uLow, uMid, smoothstep(-0.02, 0.2, y)); c = mix(c, uTop, smoothstep(0.14, 0.72, y)); c = mix(c, uSunC, smoothstep(0.24, 0.23, a)); }
  float fr = 0.5 + 0.5 * pow(1.0 - max(-v.y, 0.0), 2.2);
  vec3 deep = mix(vec3(0.035, 0.05, 0.17), vec3(0.09, 0.1, 0.32), smoothstep(0.38, 0.62, fbm(p * 0.13 + uT * 0.012)));
  c = mix(deep, c * vec3(0.84, 0.86, 1.0), fr * (1.0 - 0.26 * smoothstep(16.0, 11.0, d)));
  float w = vn(p * vec2(0.55, 2.6) + vec2(uT * 0.3, 0.0)) * vn(p * vec2(1.3, 4.0) - vec2(uT * 0.2, 0.0));
  c += vec3(0.6, 0.6, 1.0) * smoothstep(0.52, 0.56, w) * 0.22 * smoothstep(60.0, 8.0, dv);
  for (int i = 0; i < 2; i++) { vec3 a = uA[i]; float l = length((p - a.xy) * vec2(1.0, 1.1)); c *= 1.0 - 0.62 * a.z * smoothstep(0.75, 0.2, l); }
  c += vec3(0.8, 0.8, 1.15) * rl * 0.75;
  c += vec3(0.5, 0.42, 1.0) * 0.22 * smoothstep(0.09, 0.03, abs(d - 13.7)) * (0.7 + 0.3 * sin(uT * 1.3));
  c = mix(c, mix(uLow, uMid, 0.35), smoothstep(90.0, 250.0, d) * 0.85);
  gl_FragColor = vec4(c, 1.0);${GLSL_CS}}`,
      }),
    );
  water.rotation.x = -PI / 2;
  water.frustumCulled = !1;
  root.add(water);
  /* もの */
  let at = new Atlas(2048),
    tx = {
      st: stoneTex(at, R, { c: "#7c80ac", hi: "#c8c8f0", dk: "#3c3c6c", moss: "#5a7c88" }),
      rock: rockTex(at, R, { top: "#9a9ccc", mid: "#5e6298", low: "#343868", dk: "#181a40", hi: "#d8d8ff", moss: "#4c7888", my: 0.05 }, 360, 360),
      red: vermilionTex(at, R),
      black: woodTex(at, R, "#282848", { hi: "#7878b8", dk: "#0e0e24" }),
      wood: woodTex(at, R, "#54486c", { hi: "#a498c0", dk: "#241e38" }),
      gold: goldTex(at),
      rope: ropeTex(at, R, { c: "#d0c4d8", hi: "#ffffff", dk: "#8478a0" }),
      paper: paperTex(at),
      glow: glowTex(at, "#fff8e0", "#ffc478"),
      bronze: at.add(260, 260, (g, w, h) => {
        fillAll(g, w, h, lgrad(g, 0, 0, w, h, 0, "#8cc0b8", 0.4, "#4c7c88", 1, "#2c4468"));
        streaksV(g, R, w, h, 90, "#c8f0e060", 60, 4);
        streaksV(g, R, w, h, 90, "#1c284890", 60, 4);
      }),
      pad: at.ramp(0, "#78b0a0", 0.6, "#3e7488", 1, "#24406c"),
      petal: at.ramp(0, "#ffffff", 0.55, "#f0d8ff", 1, "#c08ae8"),
      bark: barkTex(at, R, { c: "#4c446c", hi: "#9c94c4", dk: "#1c1834" }),
      pine: pineTex(at, R, { hi: "#7c9cc4", c: "#30528c", dk: "#121a48" }),
    },
    mat = inkMat(ink, null),
    cloth = inkMat(ink, null, { side: DoubleSide }),
    b = new Builder(),
    f = new Builder(),
    RK = { ln: "#14163a", st: [0.5, 0.52, 0.82] },
    ST = { r: tx.st, ln: "#14163a", st: [0.52, 0.54, 0.86] },
    WD = { r: tx.wood, ln: "#120e24", st: [0.52, 0.48, 0.74] },
    BZ = { r: tx.bronze, ln: "#101838", st: [0.52, 0.56, 0.8] },
    spot = (a, D) => [sin(a) * D, cos(a) * D];
  // 月の下の大鳥居。水の中に立つ
  b.at(-2.6, 0, 27, 0, 0.1, 0);
  torii(b, 13, 11.5, 0.72, tx, { lo: -0.12 });
  {
    let P = sag([-6.1, 8, 0.8], [6.1, 8, 0.8], 1.3);
    ropeTwist(b, P, (t) => 0.2 + 0.4 * sin(PI * t) ** 0.8, 8, { r: tx.rope, ln: "#3a3464", st: [0.62, 0.58, 0.86] });
    for (let t of [0.16, 0.38, 0.62, 0.84]) {
      let q = P[Math.round(t * 24)];
      shide(f, q[0] - 2.6 + 0.1 * q[2], q[1] - 0.3, 27 + q[2] - 0.35, 1.1, 0, { r: tx.paper, ln: "#6a64a4", st: [0.74, 0.72, 0.98], lw: 0, w: (u, v) => v * 0.25 });
    }
  }
  b.off();
  // 結界のくいと、しめなわ
  let RP = ARENA_R + 1.5,
    nP = 26,
    post = (i) => spot(((i + 0.5) / nP) * TAU, RP);
  for (let i = 0; i < nP; i++) {
    let [x, z] = post(i),
      [x2, z2] = post(i + 1);
    lathe(b, x, 0, z, [[0.13, -0.3], [0.12, 0.72], [0.12, 0.72], [0.15, 0.76], [0.05, 0.9], [0, 0.92]], { r: tx.red, ln: "#2a1030", st: [0.6, 0.4, 0.66], m: 10 });
    let P = sag([x, 0.62, z], [x2, 0.62, z2], 0.2, 8);
    ropeTwist(b, P, () => 0.052, 9, { r: tx.rope, ln: "#3a3464", st: [0.66, 0.62, 0.9], m: 5 });
    let m = P[4];
    shide(f, m[0], m[1] - 0.05, m[2], 0.3, ((i + 1) / nP) * TAU, { r: tx.paper, ln: "#6a64a4", st: [0.76, 0.74, 1], lw: 0, w: (u, v) => v * 0.2 });
  }
  // 六つの銅鏡
  let signs = {},
    disc = new CircleGeometry(1.12, 40);
  for (let id in KG_SIGN) {
    let a = KG_ANG[id],
      [x, z] = spot(a, RP + 2.7),
      Y0 = 2.35;
    b.at(x, 0, z, 0, a + PI, 0);
    rock(b, R, 0, -0.35, 0, 1.5, 0.45, tx.rock, { f: RK });
    for (let s of [-1, 1]) {
      b.tube([[s * 1.15, 0, 0], [s * 1.42, 1.2, 0], [s * 1.36, 2.5, 0], [s * 1.12, 3.5, 0], [s * 1.5, 3.95, 0]], [[0.12, 0.1], [0.11, 0.1], [0.08, 0.08], [0.03, 0.03]], { ...WD, n: 18, m: 8 });
      tassel(b, s * 1.36, 2.2, 0.12, 0.3, { r: tx.red, ln: "#2a1030", st: [0.6, 0.4, 0.66] });
    }
    beam(b, [[-1.3, 0.5, 0], [0, 0.42, 0], [1.3, 0.5, 0]], 0.2, 0.2, WD);
    b.surf(40, 10, (u, v) => {
      let q = u * TAU,
        w = v * TAU,
        r = 1.24 + 0.13 * cos(w);
      return [cos(q) * r, Y0 + sin(q) * r, 0.13 * sin(w)];
    }, { ...BZ, wrap: !0, flip: !0, uv: (u, v) => [abs(((u * 6) % 1) * 2 - 1), v] });
    b.ball(0, Y0, -0.06, 1.2, 1.2, 0.06, { ...BZ, n: 8, m: 28, lw: 0 });
    b.off();
    let u = { uK: uni(0.12), uT, map: uni(kgMirrorTex(KG_SIGN[id])), uC: uni(col(KG_COL[id])) },
      m = new Mesh(
        disc,
        new ShaderMaterial({
          uniforms: u,
          vertexShader: "varying vec2 v; varying vec3 w; void main(){ v = uv; vec4 q = modelMatrix * vec4(position, 1.0); w = q.xyz; gl_Position = projectionMatrix * viewMatrix * q; }",
          fragmentShader: `uniform sampler2D map; uniform float uK, uT; uniform vec3 uC; varying vec2 v; varying vec3 w; void main(){ float t = texture2D(map, v).r; vec2 p = v - 0.5; float s = dot(normalize(w - cameraPosition), vec3(0.3, 0.6, 0.2)) + p.x * 0.9 + p.y * 0.7; vec3 c = mix(vec3(0.07, 0.1, 0.27), vec3(0.24, 0.32, 0.56), smoothstep(-0.1, 0.5, p.y + 0.3 * p.x)); c = mix(c, vec3(0.62, 0.72, 0.98), smoothstep(0.02, 0.0, abs(fract(s * 1.6) - 0.5) - 0.07) * 0.45); c = mix(c, c * 0.6 + uC * 0.5, uK * smoothstep(0.55, 0.1, length(p))); c += t * mix(vec3(0.22, 0.3, 0.44), uC * 1.9, uK); gl_FragColor = vec4(c, 1.0);${GLSL_CS}}`,
        }),
      );
    m.position.set(x - sin(a) * 0.02, Y0, z - cos(a) * 0.02);
    m.rotation.y = a + PI;
    root.add(m);
    signs[id] = { u, k: 0 };
  }
  // 灯籠
  let toro = (x, z, s, yaw) => {
    b.at(x, -0.1, z, 0, yaw, 0, s);
    lathe(b, 0, 0, 0, [[0.72, -0.2], [0.74, 0.16], [0.5, 0.3], [0.24, 0.42], [0.21, 1.3], [0.36, 1.46], [0.62, 1.6], [0.62, 1.74], [0.4, 1.76]], { ...ST, m: 16 });
    b.surf(4, 2, (u, v) => { let q = u * TAU + PI / 4; return [sin(q) * 0.42, 1.76 + v * 0.62, cos(q) * 0.42]; }, { wrap: !0, r: tx.glow, ln: "#2a2450", st: [1, 0.88, 0.8], b: 1.5, uv: (u, v) => [0.5, 0.2 + v * 0.7] });
    for (let k = 0; k < 4; k++) { let q = (k / 4) * TAU + PI / 4; beam(b, [[sin(q) * 0.44, 1.74, cos(q) * 0.44], [sin(q) * 0.44, 2.4, cos(q) * 0.44]], 0.12, 0.12, { ...ST, up: [0, 0, 1] }); }
    b.surf(24, 5, (u, v) => { let q = u * TAU, r = (1 - v) ** 0.75 * (0.98 + 0.1 * cos(q * 6)) + 0.12; return [sin(q) * r, 2.36 + 0.55 * v ** 0.8 + 0.12 * (1 - v) * (0.5 + 0.5 * cos(q * 6)), cos(q) * r]; }, { ...ST, wrap: !0, uv: (u, v) => [(u * 6) % 1, v] });
    lathe(b, 0, 2.9, 0, [[0.16, 0], [0.12, 0.1], [0.17, 0.2], [0, 0.42]], { ...ST, m: 10 });
    b.off();
  };
  for (let a of [0.24, -0.3, 0.9, -0.92, 1.72, -1.74, 2.75, -2.75]) toro(...spot(a, RP + (abs(a) < 0.4 ? 6 : 3.6)), abs(a) < 0.4 ? 1.2 : 1, a + PI);
  // はすの葉と花
  let lotus = (x, z, s) => {
      b.at(x, 0.02, z, 0, R() * 6, 0, s);
      b.surf(26, 4, (u, v) => { let q = 0.16 + u * (TAU - 0.32), r = v * (1 + 0.04 * sin(q * 7)); return [sin(q) * r, 0.02 + 0.13 * v ** 3 * (1 + 0.5 * sin(q * 5)), cos(q) * r]; }, { r: tx.pad, ln: "#101c48", st: [0.5, 0.6, 0.84], flip: !0, lw: 0.6, uv: (u, v) => [0.5, 0.15 + 0.8 * abs(((u * 9) % 1) * 2 - 1) * v] });
      b.off();
    },
    flower = (x, z, s) => {
      f.at(x, 0.04, z, 0, R() * 6, 0, s);
      for (let k = 0; k < 3; k++)
        for (let j = 0; j < 8 - k; j++) {
          let q = ((j + k * 0.5) / (8 - k)) * TAU,
            o = [0.62, 0.42, 0.22][k],
            h = [0.26, 0.42, 0.52][k];
          f.surf(4, 6, (u, v) => { let w = (u - 0.5) * 0.34 * sin(PI * (0.1 + 0.88 * v)) ** 0.8, r = 0.08 + o * v ** 0.8; return [sin(q) * r + cos(q) * w, h * v ** 1.6 + 0.12 * (4 * (u - 0.5) ** 2) * v, cos(q) * r - sin(q) * w]; }, { r: tx.petal, ln: "#5a3a8c", st: [0.8, 0.74, 1], lw: 0, b: 0.25, uv: (u, v) => [0.5, v] });
        }
      f.off();
    };
  for (let i = 0; i < 26; i++) {
    let a = (i / 26) * TAU + R() * 0.16,
      D = RP + 1.2 + R() * 7,
      n = 2 + ((R() * 4) | 0);
    if (Object.values(KG_ANG).some((q) => abs(wrapAng(a - q)) < 0.12)) D += 3;
    let [x, z] = spot(a, D);
    for (let k = 0; k < n; k++) {
      let q = (k / n) * TAU + R(),
        r = k ? 1.1 + R() * 0.5 : 0;
      lotus(x + sin(q) * r, z + cos(q) * r, 0.55 + R() * 0.55);
    }
    i % 2 || flower(x + 0.35, z + 0.3, 1 + R() * 0.5);
  }
  // 小島の松
  for (let [a, D, s] of [[0.86, 31, 2.7], [-0.92, 29, 2.4], [2.4, 30, 2.5], [-2.55, 32, 2.8], [1.6, 34, 2.6]]) {
    if (!qual && abs(a) > 1) continue;
    let [x, z] = spot(a, D);
    for (let k = 0; k < 6; k++) rock(b, R, x + (R() - 0.5) * 5, -0.7, z + (R() - 0.5) * 4, 1.3 + R() * 1.4, 0.6, tx.rock, { f: RK });
    pine(b, R, x, 0.5, z, s, { ...tx, pln: "#0a0e30", pst: [0.42, 0.48, 0.8] }, sin(a) > 0 ? -0.6 : 0.6);
  }
  let map = at.texture();
  mat.t.map = cloth.t.map = map;
  addMesh(b, mat, root);
  addMesh(f, cloth, root, { line: !1 });
  cloth.gu.uWv.value.set(0.12, 0.2);
  let ri = 0,
    last = [vec(), vec()],
    acc = [0, 0],
    pl = new Vector4(),
    q4 = new Vector4(),
    tgt = vec(),
    dirv = vec(),
    rims = null,
    lit = "";
  return {
    sky,
    ...lights,
    fog: ["#b8a8ec", 60, 300],
    S: ink,
    dust: "#dcd8ff",
    ember: "#c8b0ff",
    ripple(x, z, k = 1) {
      uR.value[ri++ % 12].set(x, z, 0, k);
    },
    /** 影うつしの鏡をともす */
    light(id) {
      lit = id;
    },
    kick(v, x = 0, z = 0) {
      this.ripple(x, z, 1.6);
    },
    /** 歩いた所から波紋 */
    foot(i, p, on) {
      uA.value[i].set(p.x, p.z, on ? clamp(1 - p.y * 0.7) : 0);
      if (!on || p.y > 0.4) return;
      acc[i] += hypot(p.x - last[i].x, p.z - last[i].z);
      last[i].copy(p);
      acc[i] > 1.35 && ((acc[i] = 0), this.ripple(p.x, p.z, 0.42));
    },
    /** 水にうつる景色を、さかさのカメラでえがく */
    free() {
      rt && rt.dispose();
    },
    mirror(rd, scene, cam, w, h, hide) {
      if (!rt) return;
      let k = qual > 1 ? 0.6 : 0.42,
        W = max(64, Math.round(w * k)),
        H = max(64, Math.round(h * k));
      (rt.width !== W || rt.height !== H) && rt.setSize(W, H);
      cam.updateMatrixWorld();
      vc.position.copy(cam.position);
      vc.position.y *= -1;
      cam.getWorldDirection(dirv);
      tgt.copy(cam.position).add(dirv);
      tgt.y *= -1;
      vc.up.set(0, 1, 0).applyQuaternion(cam.quaternion);
      vc.up.y *= -1;
      vc.up.negate();
      vc.lookAt(tgt);
      vc.near = cam.near;
      vc.far = cam.far;
      vc.updateMatrixWorld();
      vc.projectionMatrix.copy(cam.projectionMatrix);
      vc.matrixWorldInverse.copy(vc.matrixWorld).invert();
      tm.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1);
      tm.multiply(vc.projectionMatrix).multiply(vc.matrixWorldInverse);
      // 水より下は切りすてる(ななめの手前の面)
      let e = vc.matrixWorldInverse.elements,
        y = 0.05;
      pl.set(e[4], e[5], e[6], 0);
      pl.w = -(e[4] * (e[4] * y + e[12]) + e[5] * (e[5] * y + e[13]) + e[6] * (e[6] * y + e[14]));
      let P = vc.projectionMatrix.elements;
      q4.set((Math.sign(pl.x) + P[8]) / P[0], (Math.sign(pl.y) + P[9]) / P[5], -1, (1 + P[10]) / P[14]);
      pl.multiplyScalar(2 / pl.dot(q4));
      P[2] = pl.x;
      P[6] = pl.y;
      P[10] = pl.z + 1;
      P[14] = pl.w;
      // 軽い画質では、うつる側の舞台のふち線をはぶく
      if (qual < 2) rims || ((rims = []), root.traverse((o) => o.userData.rim && rims.push(o))), (hide = hide.concat(rims));
      let vis = hide.map((o) => [o, o.visible]),
        sh = rd.shadowMap.autoUpdate,
        old = rd.getRenderTarget();
      for (let o of hide) o.visible = !1;
      water.visible = !1;
      rd.shadowMap.autoUpdate = !1;
      rd.setRenderTarget(rt);
      rd.clear();
      rd.render(scene, vc);
      rd.setRenderTarget(old);
      rd.shadowMap.autoUpdate = sh;
      water.visible = !0;
      for (let [o, v] of vis) o.visible = v;
    },
    update(dt, t) {
      uT.value = t;
      ink.uTm.value = t;
      for (let r of uR.value) (r.z += dt), r.z > 4 && (r.w = 0);
      for (let id in signs) {
        let s = signs[id];
        s.k = damp(s.k, lit === id ? 1 : 0, lit === id ? 10 : 2, dt);
        s.u.uK.value = 0.1 + 0.03 * sin(t * 1.3 + KG_ANG[id]) + s.k * (0.9 + 0.1 * sin(t * 17));
      }
      if (rnd() < dt * 0.9) {
        let a = rnd() * TAU,
          r = 4 + rnd() * 15;
        this.ripple(sin(a) * r, cos(a) * r, 0.3);
      }
      if (this.fx && rnd() < dt * 5) {
        // 水からのぼる光のつぶ
        let a = rnd() * TAU,
          r = 5 + rnd() * 17;
        this.fx.dot({ x: sin(a) * r, y: 0.05, z: cos(a) * r, vx: (rnd() - 0.5) * 0.2, vy: 0.35 + rnd() * 0.4, vz: (rnd() - 0.5) * 0.2, dr: 0, r0: 0.05 + rnd() * 0.05, r1: 0.01, life: 4.5, fl: 0.7, c: rnd() < 0.6 ? "#e8e0ff" : "#c0a0ff" });
      }
    },
  };
}
