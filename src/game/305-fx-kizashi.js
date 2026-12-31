/* 兆し — 予測線を出さない勝負で、相手の体から離れて起きる攻めの前ぶれ。
   床にかげが落ちる・ひびが光る・水が湧く・火花が走る・風がうずまく。どれも、その場で本当に起きていることとして描く。
   体から出る技(ふる・突く・とびつく)には何も出さない。それは、構えを見てよける。 */
var KZ = {
    // look: [種, 色, 芯の色, こさ]   種 1:かげ 2:地割れの光 3:水 4:火花 5:風 6:音
    red: [1],
    slam2: [1],
    stomp: [1],
    blade: [1],
    stab: [1],
    kamu: [1],
    koban: [1],
    stone: [1],
    hane: [1],
    doku: [1],
    drip: [1],
    sake: [1],
    grab: [2, "#5a2a8c", "#c8a0ff"],
    bone: [2, "#2c7a5c", "#d8ffd0"],
    crack: [2, "#8c5a30", "#ffe0a8"],
    fox: [2, "#8a34f0", "#ffd8ff"],
    hibashira: [2, "#e84a14", "#ffe890"],
    hoobi: [2, "#e84a14", "#ffd070"],
    hinoiki: [2, "#e0481c", "#ffd878"],
    gouen: [2, "#e84a14", "#fff0a0"],
    nichirin: [2, "#f08a1c", "#fff4c0"],
    maboroshi: [2, "#d86a28", "#ffe0a0", 0.7],
    hako: [2, "#a86a34", "#ffe4b0"],
    agaru: [2, "#a86a34", "#ffe4b0"],
    pillar: [3, "#2c78c4", "#eaf8ff"],
    funsui: [3, "#2a8c94", "#f0fff4"],
    oomizu: [3, "#2a8c94", "#f0fff4"],
    oyogi: [3, "#2a8c94", "#f0fff4"],
    nami: [3, "#2c78c4", "#eaf8ff"],
    mizu: [3, "#2c78c4", "#eaf8ff"],
    moon: [2, "#5a50e0", "#d8e4ff"],
    bolt: [4, "#3f7cff", "#e8f4ff"],
    storm: [4, "#3f7cff", "#e8f4ff", 0.6],
    raku: [4, "#f0a81c", "#fffbd0"],
    inazuma: [4, "#f0a81c", "#fffbd0"],
    oodaiko: [4, "#f0a81c", "#fffbd0"],
    kazekabe: [5, "#4cb0a0", "#f0fff4"],
    oroshi: [5, "#4cb0a0", "#f0fff4"],
    storm2: [5, "#5a9c70", "#f4ffe8"],
    toguro: [5, "#7a9c60", "#f4ffd8"],
    iki: [5, "#7a8c90", "#ffffff"],
    o: [5, "#b09468", "#fff0d0"],
    zen: [5, "#c0a070", "#fff4d8"],
    pon: [6, "#a86428", "#ffe6a8"],
    dive: [5, "#8aa0c0", "#ffffff"],
    dash: [5, "#8aa0c0", "#ffffff"],
    iai: [5, "#6c8cf0", "#f0f6ff"],
    silk: [5, "#c890a8", "#ffffff"],
    korogari: [5, "#b09468", "#fff0d0"],
    tobikakari: [1],
    breath: [2, "#2c9c6c", "#d8ffd0"],
    gust: [5, "#7a8c90", "#ffffff"],
    toppu: [5, "#4cb0a0", "#f0fff4"],
    hikaze: [5, "#d8641c", "#fff0a0"],
  },
  /** 体から出るが、床のほうで先に起きるもの */
  KZ_BODY = new Set(["mizu", "fox", "sake", "breath", "gust", "toppu", "hikaze"]),
  /** 体のまわりだけが安全な技。外側の砂がさわぐ */
  KZ_SOTO = [5, "#8aa0c0", "#ffffff"],
  /** 予測線を出すか。おまかせなら、練習と「やさしい」だけ */
  lineOn = () => (Save.opt.line === 1 ? !0 : Save.opt.line === 2 ? !1 : !!practice || !!view || (fight ? fight.ease : Save.opt.ease) === 0),
  Kizashi = class {
    constructor(root) {
      let g = new tr(2, 2);
      g.rotateX(-PI / 2);
      this.pool = Array.from({ length: 34 }, () => {
        let u = { uK: Ve(0), uM: Ve(1), uP: Ve(0), uT: Ve(0), uA: Ve(1), uR: Ve(new Vector4()), uS: Ve(new Vector2(1, 1)), uO: Ve(new Vector2()), uC: Ve(As("#fff")), uC2: Ve(As("#fff")), uHole: Ve([0, 1, 2].map(() => vec())) },
          m = new Mesh(
            g,
            new ShaderMaterial({
              ...Wo,
              side: DoubleSide,
              polygonOffset: !0,
              polygonOffsetFactor: -3,
              polygonOffsetUnits: -3,
              uniforms: u,
              vertexShader:
                "uniform vec2 uS; varying vec2 vP; void main(){ vP = position.xz * uS; gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x * uS.x, 0.0, position.z * uS.y, 1.0); }",
              fragmentShader: `uniform float uK, uM, uP, uT, uA; uniform vec4 uR; uniform vec2 uO; uniform vec3 uC, uC2, uHole[3]; varying vec2 vP; ${Ws}
vec2 cell(vec2 p){ vec2 i = floor(p), f = fract(p); float a = 9.0, b = 9.0; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = vec2(float(x), float(y)), q = g + vec2(h21(i + g), h21(i + g + 17.3)) - f; float d = dot(q, q); if (d < a) { b = a; a = d; } else if (d < b) b = d; } return vec2(sqrt(a), sqrt(b)); }
void main(){
  vec2 p = vP, q = p + uO; float d, f, l = length(p);
  if (uK < 0.5) { d = l - uR.x; f = l / uR.x; }
  else if (uK < 1.5) { float a = abs(atan(p.x, p.y)); d = max(max(l - uR.x, uR.y - l), uR.z > 3.1 ? -9.0 : (a - uR.z) * max(l, 0.3)); f = (l - uR.y) / (uR.x - uR.y); }
  else if (uK < 2.5) { p.y += uR.x * 0.5; d = max(abs(p.x) - uR.y * 0.5, max(-p.y, p.y - uR.x)); f = p.y / uR.x; }
  else if (uK < 3.5) { d = abs(l - uR.x) - uR.y * 0.5; f = 0.0; }
  else { d = l - uR.x; f = fract(l * 0.11); for (int i = 0; i < 3; i++) if (uHole[i].z > 0.0) d = max(d, uHole[i].z - length(p - uHole[i].xy)); }
  float n = vn(q * 1.3) * 0.6 + vn(q * 3.7) * 0.4, a = 0.0; vec3 c = vec3(0.0);
  if (uM < 1.5) { // かげ: ぼんやり広いかげが、せまく濃くなる
    float w = mix(1.5, 0.22, uP * uP); a = smoothstep(w * 0.55, -w, d) * (0.2 + 0.58 * uP * uP); c = vec3(0.02, 0.01, 0.05) * a;
    // ふきおろす風で、ふちの砂がうく。暗い床でも、落ちてくる所がわかる
    float rg = exp(-abs(d - 0.12) * mix(3.0, 7.0, uP)) * smoothstep(0.42, 0.7, vn(vec2(atan(p.x, p.y) * 7.0, l * 1.6 - uT * 5.0)) * 0.6 + n * 0.45) * (0.12 + 0.6 * uP); c = mix(c, vec3(0.96, 0.88, 0.76) * 0.8, rg * 0.7); a = max(a, rg * 0.8);
  } else if (uM < 2.5) { // 地割れの光: 中から外へ割れていき、下から照る
    float in0 = smoothstep(0.12, -0.3, d + (n - 0.5) * 0.7), rch = smoothstep(0.0, 0.16, uP * 1.35 + 0.12 - (uK > 1.5 && uK < 2.5 ? f : clamp(f, 0.0, 1.0)) - (n - 0.5) * 0.3);
    vec2 v = cell(q * 1.15 + (n - 0.5) * 0.5); float e = v.y - v.x, wd = (0.035 + 0.1 * uP) * (0.6 + 0.8 * n), aa = fwidth(e) + 0.005, k = smoothstep(wd + aa, wd - aa, e), hot = smoothstep(wd * 0.5 + aa, wd * 0.5 - aa, e), gl = exp(-e * 5.0);
    float on = in0 * rch, pu = 0.8 + 0.2 * sin(uT * 13.0 + n * 9.0); a = on * (k * 0.95 + gl * 0.32 * (0.4 + uP) * pu); c = mix(uC, uC2, hot) * a * (1.0 + 0.5 * uP * hot); a = on * max(k * 0.9, gl * 0.2);
  } else if (uM < 3.5) { // 水: ぬれた黒みと、あわと、波紋
    float in0 = smoothstep(0.15, -0.35, d + (n - 0.5) * 0.9), g = clamp(uP * 1.5, 0.0, 1.0); vec2 v = cell(q * 2.1 + vec2(sin(uT * 2.1 + q.y), cos(uT * 1.7 + q.x)) * 0.28);
    float fo = smoothstep(0.12 + 0.22 * uP, 0.08 + 0.22 * uP, abs(v.x - 0.33 - 0.12 * sin(uT * 8.0 + n * 12.0))), rp = smoothstep(0.82, 0.9, sin((uK > 1.5 && uK < 2.5 ? p.y : l) * 5.0 - uT * 9.0 + n * 3.0));
    float w = in0 * g; a = w * (0.42 + 0.2 * uP); c = uC * 0.55 * a; float t = w * max(fo * (0.25 + 0.6 * uP), rp * 0.5); c = mix(c, uC2 * 0.95, t); a = max(a, t * 0.9);
  } else if (uM < 4.5) { // 火花: 床を走る細い稲光
    float in0 = smoothstep(0.1, -0.25, d + (n - 0.5) * 0.6), s = floor(uT * 13.0); vec2 z = q * 0.9 + vec2(s * 3.1, s * 1.7); float r1 = abs(vn(z) * 0.62 + vn(z * 2.6) * 0.28 + vn(z * 6.0) * 0.1 - 0.5), r2 = abs(vn(z * 1.7 + 40.0) * 0.7 + vn(z * 5.0) * 0.3 - 0.5);
    float w = 0.008 + 0.018 * uP, aa = fwidth(r1) * 0.7 + 0.002, k = max(smoothstep(w + aa, w - aa * 0.4, r1), step(0.45, uP) * smoothstep(w + aa, w - aa, r2)), gl = exp(-min(r1, r2) * 24.0);
    a = in0 * (k + gl * (0.22 + 0.34 * uP) * (uK > 3.5 ? 0.45 : 1.0) + 0.1 * uP); c = mix(uC, uC2, k) * a * (1.0 + 0.4 * uP); a *= 0.62;
  } else if (uM > 5.5) { // 音: 太鼓の音が、床の砂を弧にそろえて押しだす
    float in0 = smoothstep(0.06, -0.12, d + (n - 0.5) * 0.12), rp = sin(l * 4.2 - uT * 11.0), aa = fwidth(rp) + 0.02, k = smoothstep(0.62 - 0.35 * uP - aa, 0.62 - 0.35 * uP + aa, rp + (n - 0.5) * 0.5), ed = smoothstep(-0.34, -0.08, d);
    a = in0 * (0.14 + 0.2 * uP + k * (0.22 + 0.42 * uP) + ed * (0.25 + 0.35 * uP)); c = mix(uC, uC2, max(k, ed)) * a;
  } else { // 風: 砂をまきあげるすじ
    float in0 = uK > 0.5 && uK < 1.5 ? smoothstep(0.06, -0.3, d + (n - 0.5) * 0.25) : smoothstep(0.1, -0.7, d + (n - 0.5) * 0.8); vec2 z = uK > 1.5 && uK < 2.5 ? vec2(p.x * 2.6, p.y * 0.32 - uT * 5.0) : vec2(l * 2.0, atan(p.x, p.y) * 2.2 + l * 0.35 - uT * 3.4);
    float s = vn(z) * 0.65 + vn(z * vec2(2.7, 1.6) + 9.0) * 0.35, k = smoothstep(0.62 - 0.16 * uP, 0.7 - 0.12 * uP, s); a = in0 * k * (0.2 + 0.5 * uP); c = mix(uC, uC2, smoothstep(0.62, 0.78, s)) * a;
  }
  a *= uA; if (a < 0.004) discard; gl_FragColor = vec4(c * uA, a);${Vo}`,
            }),
          );
        ((m.visible = !1), (m.frustumCulled = !1), (m.renderOrder = 3), root.add(m));
        return m;
      });
    }
    hide(n = 0) {
      for (; n < this.pool.length; n++) this.pool[n].visible = !1;
    }
    update(F, T, dt, dots) {
      let n = 0;
      for (let h of F.haz) {
        let soto = h.on === "b" && h.kind === "sector" && h.r0 > 3 && !KZ_BODY.has(h.look),
          K = soto ? KZ_SOTO : KZ[h.look];
        if (!K || F.over || h.hide || n >= this.pool.length || h.t >= 0) continue;
        // 体から出る技は、構えで読む
        if (h.on === "b" && !soto && !KZ_BODY.has(h.look)) continue;
        let m = this.pool[n++],
          u = m.material.uniforms,
          P = h.delay ? clamp(1 + h.t / h.delay) : 1,
          r = h.kind === "ring" ? max(h.r0 || 0, 1.2) : h.kind === "safe" ? 13.9 : h.r;
        u.uK.value = pw[h.kind];
        u.uM.value = K[0];
        u.uP.value = P;
        u.uT.value = T;
        u.uA.value = clamp((h.t + h.delay) / 6 + 0.2) * (K[3] || 1);
        K[1] && (u.uC.value.set(K[1]), u.uC2.value.set(K[2]));
        u.uO.value.set(h.x * 0.37 + 5, h.z * 0.37 + 9);
        m.position.y = 0.03 + n * 0.0012;
        if (h.kind === "line") {
          u.uR.value.set(h.len, h.w, 0, 0);
          u.uS.value.set(h.w / 2 + 1, h.len / 2 + 1);
          m.position.x = h.x + (sin(h.a) * h.len) / 2;
          m.position.z = h.z + (cos(h.a) * h.len) / 2;
          m.rotation.y = h.a;
        } else {
          u.uR.value.set(r, h.kind === "ring" ? h.w : h.r0 || 0, h.h || 0, 0);
          let q = r + (h.kind === "ring" ? h.w : 0) + 1.6;
          u.uS.value.set(q, q);
          m.position.x = h.x;
          m.position.z = h.z;
          m.rotation.y = h.kind === "sector" ? h.a : 0;
        }
        h.kind === "safe" && u.uHole.value.forEach((v, i) => (h.safe[i] ? v.set(...h.safe[i]) : v.set(0, 0, 0)));
        m.visible = !0;
        // 立ちのぼる粒
        if (dt > 0 && Rt() < dt * (h.kind === "safe" ? 60 : 14) * (0.4 + P)) {
          let x, z;
          if (h.kind === "line") {
            let a = Rt() * h.len,
              b = (Rt() - 0.5) * h.w * 0.9;
            ((x = h.x + sin(h.a) * a + cos(h.a) * b), (z = h.z + cos(h.a) * a - sin(h.a) * b));
          } else {
            let a = h.kind === "sector" ? h.a + (Rt() * 2 - 1) * min(PI, h.h) : Rt() * TAU,
              b = h.kind === "ring" ? r : lerp(h.r0 || 0, r, sqrt(Rt()) * 0.95);
            ((x = h.x + sin(a) * b), (z = h.z + cos(a) * b));
          }
          if (hypot(x, z) > 13.5 || (h.kind === "safe" && h.safe.some((s) => hypot(x - s[0], z - s[1]) < s[2]))) continue;
          dots.add(
            K[0] === 2
              ? { x, y: 0.1, z, vy: 1.2 + Rt() * 2.2, r0: 0.09 + 0.08 * P, r1: 0, life: 0.5, k: 1, c: K[2] }
              : K[0] === 1
                ? { x: h.x + ((x - h.x) / (hypot(x - h.x, z - h.z) || 1)) * r, y: 0.15, z: h.z + ((z - h.z) / (hypot(x - h.x, z - h.z) || 1)) * r, vx: (x - h.x) * 1.4, vy: 0.5, vz: (z - h.z) * 1.4, dr: 3, r0: 0.16, r1: 0.45, life: 0.45, k: 6, a: 0.45 * P, c: "#d8ccba" }
              : K[0] === 3
                ? { x, y: 0.1, z, vy: 1.6 + Rt() * 2.6 * P, g: 8, r0: 0.12 + 0.08 * P, r1: 0.05, life: 0.5, k: 9, c: K[2] }
                : K[0] === 4
                  ? { x, y: 0.1, z, vx: (Rt() - 0.5) * 3, vy: 2 + Rt() * 3, vz: (Rt() - 0.5) * 3, g: 6, r0: 0.13, r1: 0.02, life: 0.28, k: 1, c: K[2] }
                  : { x, y: 0.2, z, vx: (Rt() - 0.5) * 2, vy: 0.8 + Rt(), vz: (Rt() - 0.5) * 2, r0: 0.2, r1: 0.5, life: 0.5, k: 6, a: 0.6, c: K[2] },
          );
        }
      }
      this.hide(n);
    }
  };
