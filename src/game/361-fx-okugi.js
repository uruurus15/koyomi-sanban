/* 奥義の絵: 月の刃(三日月おとし)、時の文字盤(時の鈴)、火の分け身。九尾の火は 30-fx の sp。 */
var OK_COL = { kyubi: "#5ab4ff", tsuki: "#ffe08a", toki: "#8fe6ff", wake: "#6aa8ff" };
/** 十二支の文字盤。R: 外の輪と字 / G: 針 / B: 内の歯車 */
function okDial() {
  let S = 1024,
    [c, g] = canvas2(S),
    put = (col, f) => {
      g.save();
      g.globalCompositeOperation = "lighter";
      g.translate(S / 2, S / 2);
      g.strokeStyle = g.fillStyle = col;
      f();
      g.restore();
    },
    arc = (r, w) => (g.beginPath(), g.arc(0, 0, r, 0, TAU), (g.lineWidth = w), g.stroke());
  g.fillStyle = "#000";
  g.fillRect(0, 0, S, S);
  put("#f00", () => {
    for (let [r, w] of [[498, 10], [480, 3], [366, 6], [352, 2]]) arc(r, w);
    g.font = "800 88px 'KB Mincho', serif";
    g.textAlign = "center";
    g.textBaseline = "middle";
    [..."子丑寅卯辰巳午未申酉戌亥"].forEach((s, i) => {
      g.save();
      g.rotate((i / 12) * TAU);
      g.fillText(s, 0, -420);
      g.restore();
    });
    for (let i = 0; i < 60; i++) {
      g.save();
      g.rotate(((i + 0.5) / 60) * TAU);
      let q = (i - 2 + 60) % 5 === 0;
      q ? (g.beginPath(), g.moveTo(-7, -423), g.lineTo(0, -440), g.lineTo(7, -423), g.lineTo(0, -406), g.fill()) : 0;
      g.fillRect(-1.5, -345, 3, i % 5 ? 12 : 26);
      g.restore();
    }
  });
  put("#0f0", () => {
    for (let [L, w, a] of [[318, 15, 0], [205, 22, 2.2]]) {
      g.save();
      g.rotate(a);
      g.beginPath();
      g.moveTo(-w * 0.35, 46);
      g.lineTo(-w * 0.4, -L * 0.55);
      g.quadraticCurveTo(-w * 1.7, -L * 0.72, 0, -L);
      g.quadraticCurveTo(w * 1.7, -L * 0.72, w * 0.4, -L * 0.55);
      g.lineTo(w * 0.35, 46);
      g.fill();
      g.restore();
    }
    g.beginPath();
    g.arc(0, 0, 25, 0, TAU);
    g.fill();
  });
  put("#00f", () => {
    g.beginPath();
    for (let i = 0; i <= 192; i++) {
      let r = 246 + 16 * clamp(3 * Math.sin((i / 192) * TAU * 16), -1, 1),
        a = (i / 192) * TAU;
      g.lineTo(sin(a) * r, cos(a) * r);
    }
    g.lineWidth = 6;
    g.stroke();
    arc(218, 3);
    arc(96, 5);
    for (let i = 0; i < 8; i++) {
      let a = (i / 8) * TAU;
      g.beginPath();
      g.moveTo(sin(a) * 98, cos(a) * 98);
      g.quadraticCurveTo(sin(a + 0.5) * 160, cos(a + 0.5) * 160, sin(a + 0.35) * 216, cos(a + 0.35) * 216);
      g.lineWidth = 5;
      g.stroke();
    }
  });
  let t = new CanvasTexture(c);
  t.anisotropy = 8;
  return t;
}
var OK_VS = "varying vec2 v; void main(){ v = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
  OkugiFx = class {
    constructor(root, scene, meshes) {
      this.root = new Group();
      root.add(this.root);
      this.uT = Ve(0);
      let mesh = (g, u, fs, ord = 4, vs = OK_VS) => {
          let n = new Mesh(g, new ShaderMaterial({ ...Wo, side: DoubleSide, uniforms: { uT: this.uT, ...u }, vertexShader: vs, fragmentShader: fs }));
          n.frustumCulled = !1;
          n.renderOrder = ord;
          n.visible = !1;
          n.u = n.material.uniforms;
          this.root.add(n);
          return n;
        },
        q = new tr(2, 2);
      // 背の月
      this.moon = mesh(
        q,
        { uK: Ve(0), uE: Ve(0) },
        `uniform float uT, uK, uE; varying vec2 v; ${Ws}
void main(){ vec2 p = v * 1.5; float r = length(p), aa = fwidth(r) + 1e-4, k = uK;
  vec2 o = vec2(0.46, 0.2) * (1.0 + uE * 2.4);
  float d = max(r - 0.84, 0.8 - length(p - o)), m = smoothstep(aa, -aa, d);
  float g = exp(-3.2 * max(d, 0.0)) * smoothstep(1.5, 0.9, r), n = vn(p * 3.2 + 4.0) * 0.6 + vn(p * 8.0) * 0.4;
  vec3 c = mix(vec3(1.0, 0.8, 0.36), vec3(1.0, 0.97, 0.8), smoothstep(-0.02, -0.02 - aa, d + 0.04 * n)); c = mix(c, vec3(0.98, 0.74, 0.3), 0.5 * smoothstep(0.62, 0.62 + 0.04, n));
  float rg = smoothstep(aa * 2.0, 0.0, abs(r - 1.12) - 0.006) + smoothstep(aa * 2.0, 0.0, abs(r - 1.2) - 0.002);
  float a = atan(p.y, p.x), tk = step(0.86, fract((a + uT * 0.12) * 28.0 / 6.2832)) * smoothstep(aa * 2.0, 0.0, abs(r - 1.16) - 0.03);
  vec3 h = vec3(0.98, 0.72, 0.26) * (0.42 * g + 0.75 * rg + 0.6 * tk);
  gl_FragColor = vec4(mix(h, c, m), max(m, 0.18 * g)) * k; ${Vo}`,
        3,
      );
      // ふりおろす刃: 縦の弧。角は、後ろ上から足もとへ
      {
        let P = [],
          I = [],
          N = 48,
          M = 6;
        for (let i = 0; i <= N; i++) for (let j = 0; j <= M; j++) P.push(i / N, j / M, 0);
        for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { let k = i * (M + 1) + j; I.push(k, k + 1, k + M + 1, k + 1, k + M + 2, k + M + 1); }
        let g = new BufferGeometry();
        g.setAttribute("position", new Float32Attr(P, 3));
        g.setIndex(I);
        this.arc = mesh(
          g,
          { uA: Ve(0), uB: Ve(0), uK: Ve(0), uR: Ve(4.6) },
          `uniform float uT, uK, uA, uB; varying vec3 v; ${Ws}
void main(){ float s = v.x, w = v.y, n = vn(vec2(s * 26.0, w * 3.0 - uT * 7.0));
  float d = 1.0 - pow(abs(w * 2.0 - 1.0), 2.4) - 0.16 * n; if (d < 0.0) discard;
  float tail = smoothstep(0.0, 0.9, s); if (n * 0.55 + tail < 0.42 + 0.7 * (1.0 - uK)) discard;
  float e = smoothstep(0.52, 0.55, w + 0.1 * n);
  vec3 c = mix(vec3(0.98, 0.56, 0.12), vec3(1.0, 0.83, 0.36), smoothstep(0.24, 0.27, w + 0.08 * n)); c = mix(c, vec3(1.0, 0.98, 0.86), e);
  gl_FragColor = vec4(c, 1.0); gl_FragColor *= smoothstep(0.02, 0.5, tail + 0.2); ${Vo}`,
          6,
          `uniform float uA, uB, uR; varying vec3 v; void main(){ float s = position.x, w = position.y, a = mix(uB, uA, s), th = sin(3.1416 * clamp(s * 0.93 + 0.02, 0.0, 1.0));
  float r = uR - (1.0 - w) * 1.9 * pow(max(th, 0.0), 0.8); v = vec3(s, w, a); vec3 p = vec3((0.5 - w) * 0.1, cos(a) * r, sin(a) * r); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }`,
        );
      }
      // 地に残る月の跡
      this.scar = mesh(
        q,
        { uK: Ve(0), uW: Ve(0) },
        `uniform float uT, uK, uW; varying vec2 v; ${Ws}
void main(){ float r = length(v), aa = fwidth(r) + 1e-4, a = atan(v.x, v.y); if (r > 1.0) discard;
  float n = vn(vec2(a * 9.0, r * 7.0)), d = max(r - 0.78 - 0.03 * n, 0.74 - length(v - vec2(0.0, -0.36)));
  float m = smoothstep(aa, -aa, d + 0.9 * (1.0 - uK) * (0.2 + 0.3 * n)), in2 = smoothstep(aa, -aa, d + 0.045 + 0.05 * n);
  float w = uW, rg = smoothstep(0.1 * (1.0 - w) + aa, 0.0, abs(r - w)) * (1.0 - w) * step(w, 0.999);
  float cr = smoothstep(0.05, 0.0, abs(fract(a * 2.2 + 0.3 * n) - 0.5) * r - 0.004) * smoothstep(0.95, 0.4, r) * smoothstep(0.1, 0.3, r) * uK;
  vec3 c = mix(vec3(0.98, 0.58, 0.14), vec3(1.0, 0.95, 0.72), in2);
  gl_FragColor = vec4(c, 0.85) * m * uK + vec4(1.0, 0.86, 0.5, 0.4) * rg + vec4(1.0, 0.66, 0.24, 0.3) * cr * 0.7; ${Vo}`,
        2,
      );
      this.scar.rotation.x = -PI / 2;
      // 時の文字盤
      this.dial = mesh(
        q,
        { uK: Ve(0), uA: Ve(0), uB: Ve(0), uC: Ve(0), uL: Ve(1), uF: Ve(0), map: Ve(null) },
        `uniform float uT, uK, uA, uB, uC, uL, uF; uniform sampler2D map; varying vec2 v;
vec2 ro(vec2 p, float a){ float c = cos(a), s = sin(a); return (mat2(c, s, -s, c) * p) * 0.5 + 0.5; }
void main(){ float r = length(v); if (r > 1.0) discard; float a = atan(v.x, v.y) / 6.28318; a = a < 0.0 ? a + 1.0 : a;
  float o = texture2D(map, ro(v, uA)).r, h = texture2D(map, ro(v, uB)).g, g = texture2D(map, ro(v, uC)).b;
  float on = smoothstep(uL + 0.004, uL, a), op = smoothstep(uK * 1.25 - 0.25, uK * 1.25 - 0.28, r);
  vec3 c = vec3(0.42, 0.86, 1.0) * o * mix(0.32, 1.0, on) + vec3(1.0, 0.84, 0.42) * h + vec3(0.3, 0.56, 1.0) * g * 0.6 + vec3(0.1, 0.24, 0.5) * 0.35 * on * smoothstep(0.7, 1.0, r);
  float al = max(o * mix(0.3, 0.9, on), max(h, g * 0.5)); gl_FragColor = (vec4(c, al * 0.7) + vec4(vec3(0.03, 0.08, 0.2) * 0.4, 0.32) * uF) * op * min(1.0, uK * 2.0); ${Vo}`,
        2,
      );
      this.back = this.dial.clone();
      this.back.material = this.dial.material.clone();
      this.back.u = this.back.material.uniforms;
      this.back.renderOrder = 3;
      this.root.add(this.back);
      // 火の分け身
      this.src = meshes;
      this.tw = [0, 1].map(() => {
        let g = new Group(),
          mats = new Map(),
          ms = meshes.map((a) => {
            let k = a.userData.ink,
              m = mats.get(k);
            m || mats.set(k, (m = Wx(k)));
            let c = new Mesh(a.geometry, m);
            c.matrixAutoUpdate = !1;
            c.frustumCulled = !1;
            c.renderOrder = 5;
            g.add(c);
            return [a, c];
          });
        g.visible = !1;
        scene.add(g);
        return { g, mats, ms, k: 0, hit: 0 };
      });
      this.M = new Matrix4();
      this.R = new Matrix4();
      this.sc = 0;
      this.dk = 0;
      this.mk = 0;
      this.tk = 0;
    }
    clear() {
      this.sc = this.dk = this.mk = this.tk = 0;
      for (let m of [this.moon, this.arc, this.scar, this.dial, this.back]) m.visible = !1;
      for (let t of this.tw) (t.k = 0), (t.g.visible = !1);
    }
    tsuki(x, z) {
      this.sc = 1;
      this.scar.position.set(x, 0.05, z);
      this.scar.rotation.z = Math.atan2(-(x - this.hx), -(z - this.hz));
      this.scar.scale.setScalar(4.4);
    }
    /** 分け身が打ったしるし */
    hit(k) {
      this.tw[k].hit = 1;
    }
    update(f, dt, on, hero, cam, cut, tall) {
      let p = f.p,
        ok = on && !f.over ? f.ok : "",
        sp = p.st === "special" && !!ok,
        t = sp ? p.t : -1,
        T = (this.uT.value = (this.uT.value + dt) % 600);
      if (!on) return this.clear();
      this.hx = p.x;
      this.hz = p.z;
      let head = hero.neck.matrixWorld.elements,
        hx = head[12],
        hy = head[13],
        hz = head[14];
      // 決めの絵では、うしろに月か文字盤
      let behind = (m, s, dy) => {
        let dx = hx - cam.position.x,
          dy0 = hy - cam.position.y,
          dz = hz - cam.position.z,
          l = Math.hypot(dx, dy0, dz) || 1;
        m.position.set(hx + (dx / l) * 1.15, hy + (dy0 / l) * 1.15 + dy, hz + (dz / l) * 1.15);
        m.quaternion.copy(cam.quaternion);
        m.scale.setScalar(s);
      };
      this.mk = ok === "tsuki" && sp && cut ? min(1, this.mk + dt * 5) : max(0, this.mk - dt * 6);
      if ((this.moon.visible = this.mk > 0 && cut)) {
        let k = 1 - (1 - clamp((t - 4) / 18)) ** 3;
        behind(this.moon, 2.3 * (0.4 + 0.6 * k), 0.25);
        this.moon.u.uK.value = this.mk;
        this.moon.u.uE.value = 1 - k;
        this.moon.rotateZ(0.7 * (1 - k) - 0.35);
      }
      // 刃
      let a = this.arc;
      if ((a.visible = ok === "tsuki" && t >= 45 && t < 74)) {
        let k = clamp((t - 46) / 7);
        a.position.set(p.x, 1.0, p.z);
        a.rotation.set(0, p.dir, -0.72, "YZX");
        a.u.uA.value = lerp(-1.5, 1.86, k * k * (2 - k));
        a.u.uB.value = lerp(-1.9, 0.9, clamp((t - 51) / 18));
        a.u.uK.value = 1 - clamp((t - 58) / 15);
        a.u.uR.value = 4.7;
      }
      this.sc = max(0, this.sc - dt / 1.15);
      if ((this.scar.visible = this.sc > 0)) {
        this.scar.u.uK.value = min(1, this.sc * 2.2);
        this.scar.u.uW.value = 1 - this.sc ** 3;
      }
      // 文字盤
      let tk = ok && f.toki > 0 ? 1 : 0,
        step5 = (s) => Math.floor(s) + smooth(clamp(((s % 1) - 0.72) / 0.28)),
        u = this.dial.u;
      this.dk = tk ? min(1, this.dk + dt * 1.6) : max(0, this.dk - dt * 2.2);
      if (this.dk > 0 || sp) u.map.value || (this.back.u.map.value = u.map.value = okDial());
      if ((this.dial.visible = this.dk > 0)) {
        let b = f.b;
        let far = f.def.anchor || hypot(b.x, b.z) > 9; // 舞台の外にいる相手なら、舞台のまん中に
        this.dial.position.set(far ? 0 : b.x, 0.045, far ? 0 : b.z);
        this.dial.rotation.set(-PI / 2, 0, 0);
        this.dial.scale.setScalar(far ? 7.4 : f.def.rad + 3.1);
        u.uK.value = this.dk;
        u.uA.value = (step5(T * 0.9) * TAU) / 12;
        u.uB.value = -T * 0.5;
        u.uC.value = -(step5(T * 1.8) * TAU) / 32;
        u.uL.value = tk ? f.toki / f.tokiM : 0;
        u.uF.value = 1;
      }
      this.tk = ok === "toki" && sp && cut ? min(1, this.tk + dt * 4) : 0;
      if ((this.back.visible = this.tk > 0)) {
        let v = this.back.u,
          s = t / 60;
        behind(this.back, 1.9, 0.2);
        v.uK.value = this.tk;
        v.uA.value = (step5(s * 6) * TAU) / 12;
        v.uB.value = -s * 9;
        v.uC.value = -(step5(s * 6) * TAU) / 16;
        v.uL.value = 1;
        v.uF.value = 0;
      }
      // 分け身
      let w = ok && ((ok === "wake" && sp && t > 8 && t < 40) || f.wake > 0),
        b = f.b,
        dx = p.x - b.x,
        dz = p.z - b.z,
        d = Math.hypot(dx, dz),
        an = min(0.95, 1.9 / max(d, 0.1));
      if (w || this.tw[0].k > 0) hero.root.updateMatrixWorld(!0);
      this.tw.forEach((q, i) => {
        let sg = i ? 1 : -1,
          end = f.wake > 0 && f.wake < 60 ? 0.12 * (0.5 + 0.5 * sin(T * 40)) : 0;
        q.k = w ? min(1, q.k + dt * 3.2) : max(0, q.k - dt * 3);
        q.hit = max(0, q.hit - dt * 5);
        q.g.visible = q.k > 0;
        if (!q.g.visible) return;
        if (cut || d < 0.2 || f.def.anchor) {
          // 横にならぶ
          let c = cut ? smooth(clamp((t - 9) / 14)) * 0.95 : 1.5,
            y = cut ? p.dir + 0.35 : p.dir;
          this.M.makeTranslation(cos(y) * c * sg - sin(y) * (cut ? 0.6 : 0.3), 0, -sin(y) * c * sg - cos(y) * (cut ? 0.6 : 0.3));
          // 決めの絵では、せなかあわせに外を向く
          if (cut) this.M.multiply(this.R.makeTranslation(p.x, 0, p.z)).multiply(this.R.makeRotationY(1.25 * sg * smooth(clamp((t - 9) / 14)))).multiply(this.R.makeTranslation(-p.x, 0, -p.z));
        } else {
          // 相手をかこむ
          let c = cos(an * sg),
            s = sin(an * sg);
          this.M.set(c, 0, s, b.x - c * b.x - s * b.z, 0, 1, 0, 0, -s, 0, c, b.z + s * b.x - c * b.z, 0, 0, 0, 1);
        }
        for (let [n, m] of q.ms) {
          m.matrix.multiplyMatrices(this.M, n.matrixWorld);
          m.matrixWorldNeedsUpdate = !0;
          let v = !0;
          for (let o = n; o && v; o = o.parent) v = o.visible;
          m.visible = v;
        }
        for (let [n, m] of q.mats) {
          for (let r in n.gu) {
            let o = n.gu[r].value,
              z = m.uniforms[r];
            Array.isArray(o) ? o.forEach((e, l) => z.value[l].copy(e)) : o && o.copy ? z.value.copy(o) : (z.value = o);
          }
          m.uniforms.uDis.value = lerp(1, 0.14 + 0.05 * sin(T * 5 + i * 2) + end, q.k);
          m.uniforms.uK.value = 1 + 0.9 * q.hit;
        }
        if (dt && !cut && Rt() < 0.35) {
          let e = this.M.elements,
            x = e[0] * p.x + e[8] * p.z + e[12],
            z = e[2] * p.x + e[10] * p.z + e[14];
          fx.dot({ x: x + (Rt() - 0.5) * 0.7, y: 0.2 + Rt() * 1.1, z: z + (Rt() - 0.5) * 0.7, vy: 1.4, r0: 0.16, r1: 0.03, life: 0.5, k: 4, c: Rt() < 0.5 ? "#5ab4ff" : "#b8e6ff" });
        }
      });
    }
  };
