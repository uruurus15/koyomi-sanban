/* 八岐大蛇の仕掛け: 酒樽・毒の玉と沼・火の帯・八色の息・水の壁 */
var ORDOKU = ["#7c2cc0", "#b050e8", "#e0a0ff", "#8ce06c"],
  orMizu = () => (Rt() < 0.6 ? "#e8fff4" : "#8cd8d0"),
  /** 水しぶき */
  orSplash = (x, z, n, v = 6, r = 1, y = 0.2) => {
    fx.burst(n, {}, () => {
      let a = Rt() * TAU,
        q = Rt() * r;
      return { x: x + sin(a) * q, y, z: z + cos(a) * q, vx: sin(a) * v * (0.3 + Rt() * 0.6), vy: v * (0.5 + Rt() * 0.9), vz: cos(a) * v * (0.3 + Rt() * 0.6), g: 14, r0: 0.12 + Rt() * 0.16, r1: 0.05, life: 0.8, k: 9, c: orMizu() };
    });
    fx.burst((n / 3) | 0, {}, () => {
      let a = Rt() * TAU;
      return { x: x + sin(a) * r * 0.7, y: 0.3, z: z + cos(a) * r * 0.7, vx: sin(a) * v * 0.4, vy: v * 0.25, vz: cos(a) * v * 0.4, r0: 0.4 + r * 0.2, r1: 1 + r * 0.35, life: 0.5, k: 6, c: "#e0f4ec", a: 0.8 };
    });
  },
  OrochiFx = class {
    constructor(scene, m) {
      this.m = m;
      this.root = node(scene);
      this.uT = Ve(0);
      let T = m.T0,
        S = (this.S = inkUniforms({ key: [-0.42, 0.78, 0.46], rim: "#ffe0a0", rimK: 0.7, line: 0.017, sun: 0.3, inner: [0.3, 0.12, 0.08] })),
        M = inkMat(S, T.map),
        stl = (k, r, e) => ({ ...orStyle(k, r), ...e });
      // 酒樽: こもをまいた樽に、縄としめ飾り
      let b = new Builder(stl("wood", T.komo));
      b.surf(30, 8, (u, v) => { let a = u * TAU, r = 0.66 + 0.09 * sin(v * PI); return [sin(a) * r, 0.16 + v * 1.12, cos(a) * r]; }, { ...stl("wood", T.komo), wrap: !0, uv: (u, v) => [(u + 0.25) % 1.0001, 1 - v] });
      lathe(b, 0, 0, 0, [[0.7, 0], [0.74, 0.1], [0.68, 0.18]], { ...stl("wood", T.wood), m: 22 });
      lathe(b, 0, 0, 0, [[0.62, 1.24], [0.64, 1.34], [0.56, 1.36], [0.55, 1.28], [0.01, 1.27]], { ...stl("wood", T.wood), m: 22 });
      for (let [y, r] of [[0.3, 0.72], [1.14, 0.72]]) b.tube(Array.from({ length: 25 }, (_, k) => [sin((k / 24) * TAU) * r, y, cos((k / 24) * TAU) * r]), 0.05, { ...stl("wood", T.rope), n: 48, m: 7, lw: 0.6, uv: (u, v) => [u, (v * 14) % 1] });
      b.surf(16, 2, (u, v) => { let a = u * TAU; return [sin(a) * 0.55 * v, 1.31, cos(a) * 0.55 * v]; }, { ...stl("bone", T.sake), wrap: !0, flip: !0, lw: 0, b: 0.5 });
      // ひしゃく
      b.tube([[0.1, 1.42, 0.1], [0.55, 1.6, -0.3], [0.9, 1.74, -0.6]], 0.035, { ...stl("wood", T.wood), n: 4, m: 6 });
      lathe(b, 0.02, 1.3, 0.16, [[0.01, 0], [0.13, 0], [0.14, 0.17]], { ...stl("wood", T.wood), m: 12 });
      let g = b.build();
      this.taru = OR_TARU.map(([x, z], i) => {
        let o = node(this.root, x, 0, z);
        o.i = node(o);
        o.i.rotation.y = i * 1.3 + PI;
        addMesh(g, M, o.i);
        o.k = 0;
        o.on = 1;
        return o;
      });
      // 毒の玉
      let d = new Builder(stl("fin", T.doku));
      d.ball(0, 0, 0, 0.46, 0.46, 0.46, { ...stl("fin", T.doku), n: 10, m: 14, b: 0.5, f: (x, y, z) => 1 + 0.12 * sin(x * 9 + 1) * cos(y * 8) + 0.08 * sin(z * 11) });
      let dg = d.build();
      this.glob = Array.from({ length: 10 }, () => {
        let o = node(this.root);
        addMesh(dg, M, o);
        o.visible = !1;
        return o;
      });
      this.fly = [];
      // 毒の沼
      let c = new CircleGeometry(1, 40);
      c.rotateX(-PI / 2);
      this.numa = Array.from({ length: 12 }, (_, i) => {
        let u = { uT: this.uT, uA: Ve(0), uB: Ve(0), uS: Ve(i * 1.7) },
          n = new Mesh(
            c,
            new ShaderMaterial({
              ...Wo,
              uniforms: u,
              polygonOffset: !0,
              polygonOffsetFactor: -2,
              polygonOffsetUnits: -2,
              vertexShader: "varying vec2 v; void main(){ v = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
              fragmentShader: `uniform float uT, uA, uB, uS; varying vec2 v; ${Ws}
              void main(){ float a = atan(v.x, v.y), r = length(v), e = 0.88 + 0.07 * sin(a * 3.0 + uS) + 0.04 * sin(a * 7.0 - uS * 2.0); e *= uA * (1.0 - uB * uB); float d = e - r, aa = fwidth(d) + 1e-4, A = smoothstep(0.0, aa, d); if (A < 0.01) discard;
                vec2 p = v * 2.4 + uS; float n = vn(p + vec2(uT * 0.3, -uT * 0.2)), n2 = vn(p * 2.4 - uT * 0.5);
                vec3 c = mix(vec3(0.12, 0.02, 0.22), vec3(0.34, 0.08, 0.52), smoothstep(0.4, 0.43, n)); c = mix(c, vec3(0.66, 0.24, 0.86), smoothstep(0.6, 0.63, n * 0.6 + n2 * 0.4));
                vec2 g = p * 1.6, i = floor(g), f = fract(g) - 0.5; float h = h21(i + floor(uT * 0.8 + h21(i) * 3.0)), q = fract(uT * 0.8 + h21(i) * 3.0), bu = abs(length(f) - 0.36 * q * step(0.55, h)); c = mix(c, vec3(0.74, 1.0, 0.5), smoothstep(0.06, 0.03, bu) * step(0.55, h) * (1.0 - q));
                c = mix(vec3(0.08, 0.0, 0.14), c, smoothstep(0.04, 0.04 + aa, d)); c = mix(c, vec3(0.8, 1.0, 0.56), smoothstep(aa, 0.0, abs(d - 0.085) - 0.018) * 0.9);
                float al = A * 0.92; gl_FragColor = vec4(c * al, al);${Vo}`,
            }),
          );
        n.visible = !1;
        n.renderOrder = 2;
        this.root.add(n);
        return { n, u, q: null };
      });
      // 息: 口から地へおりて、谷すじを走る火の筒
      let P = [],
        I = [],
        NX = 34,
        NA = 12;
      for (let i = 0; i <= NX; i++) for (let j = 0; j <= NA; j++) P.push(i / NX, j / NA, 0);
      for (let i = 0; i < NX; i++) for (let j = 0; j < NA; j++) { let q = i * (NA + 1) + j; I.push(q, q + 1, q + NA + 1, q + 1, q + NA + 2, q + NA + 1); }
      let bg = new BufferGeometry();
      bg.setAttribute("position", new Float32Attr(P, 3));
      bg.setIndex(I);
      this.iki = Array.from({ length: 6 }, () => {
        let u = { uT: this.uT, uM: Ve(vec()), uL: Ve(27), uW: Ve(1), uF: Ve(1), uA: Ve(1), uC: Ve(As("#fff")), uC2: Ve(As("#fff")) },
          mk = (k) => {
            let n = new Mesh(
              bg,
              new ShaderMaterial({
                ...Wo,
                side: DoubleSide,
                uniforms: { ...u, uK: Ve(k) },
                vertexShader: `uniform vec3 uM; uniform float uL, uW, uT, uK, uF; varying vec3 v; ${Ws} void main(){ float x = position.x, a = position.y * 3.14159, q = smoothstep(0.0, 0.3, x), z = x * uL; vec3 c = mix(uM, vec3(0.0, 0.0, z), q * step(0.0, x)); c.z = mix(uM.z, uL, x); float r = mix(0.34, uW * 0.5, q) * (1.0 + 0.14 * sin(z * 1.7 - uT * 26.0) + 0.1 * sin(z * 3.9 - uT * 41.0)) * mix(1.0, 0.56, uK); float h = mix(1.0, 1.15, q); float lo = mix(-1.0, 0.0, q);
                  vec3 p = c + vec3(cos(a * mix(2.0, 1.0, q)) * r, sin(a * mix(2.0, 1.0, q)) * r * h, 0.0); p.y = max(p.y, 0.05); v = vec3(x, position.y, z); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }`,
                fragmentShader: `uniform float uT, uA, uK, uF; uniform vec3 uC, uC2; varying vec3 v; ${Ws} void main(){ if (v.x > uF) discard; float n = vn(vec2(v.y * 5.0 + uK * 7.0, v.z * 0.55 - uT * 15.0)) * 0.62 + vn(vec2(v.y * 12.0, v.z * 1.3 - uT * 26.0)) * 0.4, s = sin(v.y * 3.14159), q = n * 1.25 + s * 0.3 - 0.42 - (1.0 - uA) * 0.8 - smoothstep(uF - 0.1, uF, v.x) * 0.5, aa = fwidth(q) + 1e-4, a = smoothstep(0.0, aa, q); if (a < 0.01) discard;
                  vec3 c = mix(uC * uC * 0.35, uC, smoothstep(0.045, 0.045 + aa, q)); c = mix(c, mix(uC, uC2, 0.6), smoothstep(0.3, 0.3 + aa, q)); c = mix(c, uC2, smoothstep(0.46, 0.46 + aa, q)); c = mix(c, mix(uC2, vec3(1.0), 0.45), uK * smoothstep(0.34, 0.34 + aa, q)); gl_FragColor = vec4(c * a, a * mix(0.86, 1.0, uK));${Vo}`,
              }),
            );
            n.frustumCulled = !1;
            n.renderOrder = 6 - k;
            return n;
          },
          g = new Group();
        g.add(mk(0), mk(1));
        g.visible = !1;
        this.root.add(g);
        return { g, u };
      });
      // 水の壁: 波の輪とおなじ絵を、まっすぐにのばす
      let W = b5.length,
        N = 60,
        A = [],
        B = [],
        J = [];
      for (let i = 0; i <= N; i++) b5.forEach((q, j) => (A.push(i / N, j / (W - 1), 0), B.push(q[0], q[1])));
      for (let i = 0; i < N; i++) for (let j = 0; j < W - 1; j++) { let q = i * W + j; J.push(q, q + W, q + 1, q + 1, q + W, q + W + 1); }
      let wg = new BufferGeometry();
      wg.setAttribute("position", new Float32Attr(A, 3));
      wg.setAttribute("pf", new Float32Attr(B, 2));
      wg.setIndex(J);
      let fs = fx.wav.sea[0].material.fragmentShader;
      this.nami = Array.from({ length: 8 }, () => {
        let u = { uT: this.uT, uC: Ve(As("#1f8c98")), uC2: Ve(As("#f0fff2")), uH: Ve(1), uL: Ve(1), uX: Ve(0) },
          n = new Mesh(
            wg,
            new ShaderMaterial({
              side: DoubleSide,
              uniforms: u,
              vertexShader: `attribute vec2 pf; uniform float uL, uX, uT, uH; varying float vV; varying vec2 vQ; ${Ws} void main(){ float x = position.x * uL, wx = uX + x; float n = vn(vec2(wx * 0.62, 31.0 + uT * 0.3)), k = vn(vec2(wx * 1.5, uT * 0.9)), pk = smoothstep(0.18, 0.86, n), en = smoothstep(0.0, 1.1, min(x, uL - x)), h = uH * (0.6 + 0.55 * pk + 0.16 * k) * (0.3 + 0.7 * en), r = pf.x * (pf.x > 0.0 ? 0.62 + 0.5 * pk * pf.y : 1.1); vV = position.y; vQ = vec2(wx, 44.0 + uT); gl_Position = projectionMatrix * modelViewMatrix * vec4(x, pf.y * h + 0.02, r, 1.0); }`,
              fragmentShader: fs,
            }),
          );
        n.frustumCulled = !1;
        n.visible = !1;
        this.root.add(n);
        return { n, u };
      });
    }
    update(f, b, dt, st, t, m) {
      let T = (this.uT.value += dt),
        on = cur && cur.id === "orochi" && mode !== "title",
        kg = cur && cur.id === "kage";
      this.root.visible = on;
      this.S.uTm.value = T;
      this.S.uNear.value = 2;
      if (!on) return void (this.fly.length = 0);
      // 酒樽
      b.d.v.forEach((v, i) => {
        let o = this.taru[i];
        if (!o) return;
        v.on && !o.on && (o.k = 0);
        o.on = v.on;
        o.k = damp(o.k, v.on ? 1 : 0, v.on ? 7 : 60, dt);
        o.visible = o.k > 0.03;
        let near = v.on && hypot(f.p.x - v.x, f.p.z - v.z) < 3.2;
        o.i.position.y = -1.5 * (1 - o.k);
        o.i.rotation.z = 0.03 * sin(T * 2 + i) + (near ? 0.02 * sin(T * 9) : 0);
        if (v.on && !f.over) {
          fx.dots.add({ x: v.x, y: 0.08, z: v.z, r0: 1.7, life: 0.02, c: "#ffd880", a: 0.26 + 0.1 * sin(T * 3 + i) });
          Rt() < dt * 5 && fx.dot({ x: v.x + (Rt() - 0.5) * 0.8, y: 1.4, z: v.z + (Rt() - 0.5) * 0.8, vy: 0.7, r0: 0.09, r1: 0.02, life: 1.1, k: 5, c: "#fff0b0" });
        }
      });
      // 毒の玉
      for (let o of this.glob) o.visible = !1;
      this.fly = this.fly.filter((q) => q.q.t < 0 && f.haz.includes(q.q));
      this.fly.forEach((q, i) => {
        let o = this.glob[i];
        if (!o) return;
        let u = clamp(1 + q.q.t / q.T);
        o.visible = !0;
        o.position.set(lerp(q.x, q.q.x, u), lerp(q.y, 0.3, u) + 4.4 * 4 * u * (1 - u) * 0.6, lerp(q.z, q.q.z, u));
        o.rotation.set(T * 7 + i, T * 5, 0);
        o.scale.setScalar(1 + 0.15 * sin(T * 20 + i));
        fx.dots.add({ x: o.position.x, y: o.position.y, z: o.position.z, r0: 0.42, r1: 0.1, life: 0.3, k: 4, c: ORDOKU[(Rt() * 2.6) | 0] });
      });
      // 毒の沼
      let Q = f.haz.filter((h) => h.look === "numa");
      for (let o of this.numa) o.q && !Q.includes(o.q) && ((o.q = null), (o.n.visible = !1));
      for (let h of Q) {
        let o = this.numa.find((o) => o.q === h) || this.numa.find((o) => !o.q);
        if (!o) continue;
        o.q = h;
        o.n.visible = !0;
        o.n.position.set(h.x, 0.05, h.z);
        o.n.scale.setScalar(h.r * 1.12);
        o.u.uA.value = smooth(h.t / 9 + 0.3);
        o.u.uB.value = clamp((h.t - h.act + 30) / 30);
        Rt() < dt * 4 && fx.dot({ x: h.x + (Rt() - 0.5) * h.r, y: 0.2, z: h.z + (Rt() - 0.5) * h.r, vy: 0.8, r0: 0.14, r1: 0.3, life: 0.8, k: 6, c: "#c07cf0", a: 0.7 });
      }
      // 火の帯と、八色の息
      let n = 0;
      for (let h of f.haz) {
        if ((h.look !== "hinoiki" && h.look !== "iki") || f.over || n >= this.iki.length) continue;
        let fire = h.look === "hinoiki",
          vis = fire ? h.act : h.act + 8;
        if (h.t < 0) continue;
        let H = fire ? (b.mv && b.mv.d.H ? b.mv.d.H[h.quiet ? 1 : 0] : 0) : OR_LANE.indexOf(h.ci),
          o = this.iki[n++],
          M = m.mouths[H] || m.mouth,
          c = cos(h.a),
          s = sin(h.a),
          dx = M.x - h.x,
          dz = M.z - h.z,
          C = fire ? ["#ff5a1c", "#ffe08a"] : [OR_COL[H], mixHex(OR_COL[H], "#fffbe8", 0.5)];
        o.g.visible = !0;
        o.g.position.set(h.x, 0, h.z);
        o.g.rotation.y = h.a;
        o.u.uM.value.set(dx * c - dz * s, M.y, dx * s + dz * c);
        o.u.uL.value = h.len;
        o.u.uW.value = h.w * (fire ? 1.12 : 1);
        o.u.uF.value = min(1.12, 0.2 + (h.t / (fire ? 9 : 5)));
        o.u.uA.value = clamp((vis - h.t) / (fire ? 10 : 6));
        o.u.uC.value.set(C[0]);
        o.u.uC2.value.set(C[1]);
        for (let k = 0; k < (fire ? 5 : 3); k++) {
          let l = (0.12 + Rt() * 0.88) * h.len * min(1, o.u.uF.value),
            w = (Rt() - 0.5) * h.w * 0.8,
            x = h.x + s * l + c * w,
            z = h.z + c * l - s * w;
          hypot(x, z) < 15 && fx.dot({ x, y: 0.5 + Rt() * 0.6, z, vx: s * 3, vy: 2 + Rt() * 3, vz: c * 3, r0: 0.5 + Rt() * 0.4, r1: 0.08, life: 0.34, k: 4, c: fire ? STFIRE[(Rt() * 3.4) | 0] : C[Rt() < 0.6 ? 0 : 1] });
        }
      }
      for (; n < this.iki.length; n++) this.iki[n].g.visible = !1;
      // 息をためる口
      let mv = st === "move" && b.mv,
        d = mv && mv.d;
      if (d && mv.id === "hono" && t < d.W) for (let i of d.H) Rt() < 0.6 && this.gather(m.mouths[i], STFIRE[(Rt() * 3.4) | 0]);
      if (d && mv.id === "yairo")
        for (let h of f.haz)
          if (h.look === "iki" && h.t < 0 && h.t > -34) {
            let i = OR_LANE.indexOf(h.ci);
            this.gather(m.mouths[i], OR_COL[i]);
          }
      // 水の壁
      n = 0;
      for (let h of f.haz) {
        if (h.look !== "nami" || h.t < -16 || n >= this.nami.length) continue;
        let o = this.nami[n++],
          k = smooth((h.t + 16) / 18) * smooth((h.act - h.t) / 14);
        o.n.visible = k > 0.02 && !f.over;
        o.n.position.set(h.x + h.len, 0, h.z);
        o.n.rotation.y = PI;
        o.u.uX.value = -h.x - h.len;
        o.u.uL.value = h.len;
        o.u.uH.value = 1.75 * k;
        if (h.t > 0) for (let j = 0; j < 2; j++) { let x = h.x + Rt() * h.len; abs(x) < 14 && fx.dot({ x, y: 1.2 + Rt() * 0.6, z: h.z - 0.5, vx: 0, vy: 2 + Rt() * 2, vz: -5, g: 13, r0: 0.1 + Rt() * 0.14, r1: 0.05, life: 0.5, k: 9, c: orMizu() }); }
        // 切れめの目じるし
        if (h.quiet) for (let j = 0; j < 2; j++) fx.dots.add({ x: h.x - 1.9, y: 0.07, z: h.z - 2 - Rt() * 6, r0: 0.5, r1: 0.1, life: 0.3, c: "#8cffd8", a: 0.34 });
      }
      for (; n < this.nami.length; n++) this.nami[n].n.visible = !1;
      // とぐろの水ぎわ
      for (let h of f.haz)
        if (h.look === "toguro" && h.t >= 0) for (let k = 0; k < 6; k++) { let a = Rt() * TAU, r = h.rr - 0.9; fx.dot({ x: sin(a) * r, y: 0.2, z: cos(a) * r, vx: -sin(a) * 3, vy: 2 + Rt() * 3, vz: -cos(a) * 3, g: 12, r0: 0.14 + Rt() * 0.14, r1: 0.05, life: 0.5, k: 9, c: orMizu() }); }
      // 首なぎの水けむり
      if (d && mv.id === "nagi") for (let h of f.haz) if (h.look === "tail" && h.t >= 0) for (let k = 0; k < 5; k++) { let l = 3 + Rt() * 23, x = h.x + sin(h.a) * l, z = h.z + cos(h.a) * l; hypot(x, z) < 15 && fx.dot({ x, y: 0.3, z, vx: (Rt() - 0.5) * 3, vy: 2.5 + Rt() * 3, vz: (Rt() - 0.5) * 3, g: 11, r0: 0.16 + Rt() * 0.2, r1: 0.06, life: 0.5, k: Rt() < 0.7 ? 9 : 6, c: orMizu() }); }
      // 酔った首: 星とあぶく
      for (let h of b.d.h)
        if (h.yoi > 0 && Rt() < dt * 7) {
          let M = m.mouths[h.i];
          fx.dot({ x: M.x + (Rt() - 0.5) * 0.7, y: M.y + 0.7, z: M.z + (Rt() - 0.5) * 0.7, vy: 0.9, r0: 0.1, r1: 0.34, life: 1.1, k: Rt() < 0.6 ? 6 : 5, c: Rt() < 0.5 ? "#ffd0dc" : "#fff0b0", a: 0.9 });
        }
    }
    gather(M, c) {
      let a = Rt() * TAU,
        r = 1 + Rt();
      fx.dot({ x: M.x + sin(a) * r, y: M.y + (Rt() - 0.5) * 2, z: M.z + cos(a) * r, vx: -sin(a) * r * 4, vz: -cos(a) * r * 4, dr: 0, r0: 0.24, r1: 0.05, life: 0.24, k: 1, c });
      fx.dots.add({ x: M.x, y: M.y, z: M.z, r0: 0.5, life: 0.03, c, a: 0.7 });
    }
  },
  /** できごとごとの、見た目 */
  OR_EV = {
    shaa: (i, s, m) => {
      let M = m.mouths[i.i];
      M && fx.burst(6, {}, () => ({ x: M.x, y: M.y, z: M.z, vx: (Rt() - 0.5) * 4, vy: (Rt() - 0.5) * 2, vz: -3 - Rt() * 3, r0: 0.24, r1: 0.6, life: 0.4, k: 6, c: "#e0f4ec", a: 0.6 }));
    },
    kamu: (i, s, m) => {
      m.bump && (m.bump[i.i] = 1);
      fx.kick(0.26);
      fx.ring(i.x, i.z, "#e0ffe8", 2.4, 0.3);
      orSplash(i.x, i.z, 16, 6, 0.8);
      fx.chips(i.x, i.z, 6, "#6c8c8c", 6);
      s.kick(0.4, i.x, i.z);
    },
    nomu: (i, s, m) => {
      fx.kick(0.4);
      sakeSplash(i.x, 0.8, i.z, 34, 7);
      fx.chips(i.x, i.z, 14, "#d8a868", 7);
      fx.ring(i.x, i.z, "#ffe0b0", 3.6, 0.45);
      fx.flash(i.x, 1, i.z, 0.3, "#fff0c8");
      tell("酒をのんで、酔いつぶれた", 2.4);
    },
    taru: (i) => (orSplash(i.x, i.z, 10, 4, 0.6), fx.ring(i.x, i.z, "#ffe8a8", 1.8, 0.5)),
    sameru: (i, s, m) => {
      let M = m.mouths[i.i];
      fx.dot({ x: M.x, y: M.y + 0.6, z: M.z, r0: 0.4, r1: 2, life: 0.4, k: 2, c: "#ff8a6a" });
    },
    haku: (i, s, m) => {
      let M = m.mouths[i.i];
      m.fx.fly.push({ x: M.x, y: M.y, z: M.z, q: i.q, T: -i.q.t });
      fx.burst(7, {}, () => ({ x: M.x, y: M.y, z: M.z, vx: (Rt() - 0.5) * 4, vy: 1 + Rt() * 3, vz: -3 * Rt() - 1, dr: 2, r0: 0.45, r1: 0.06, life: 0.4, k: 4, c: ORDOKU[(Rt() * 2.6) | 0] }));
    },
    hono: () => fx.kick(0.35),
    nami: () => (fx.kick(0.3), orSplash(-7, 13, 18, 8, 5), orSplash(7, 13, 18, 8, 5)),
    mizuoto: (i, s) => {
      if (i.big) for (let k = 0; k < 10; k++) { let a = (k / 10) * TAU; orSplash(sin(a) * 15.5, cos(a) * 15.5, 8, 7, 1.4); }
      else orSplash(i.x, i.z, 26, 9, 1.4);
      fx.kick(i.big ? 0.45 : 0.2);
    },
    ouchi: (i, s) => {
      fx.kick(0.7);
      rumble(180, 0.7);
      for (let k = 1; k < 9; k++) {
        let l = 2 + k * 2.4,
          x = i.x + sin(i.a) * l,
          z = i.z + cos(i.a) * l;
        hypot(x, z) < 15 && (orSplash(x, z, 7, 8, 1), fx.chips(x, z, 2, "#6c8c8c", 7));
      }
      s.kick(0.8, 0, 0);
    },
    hara: (i, s) => {
      fx.kick(0.9);
      rumble(260, 0.8);
      for (let k = 0; k < 11; k++) { let a = PI + (k / 10 - 0.5) * 2.6; orSplash(i.x + sin(a) * 4.6, i.z + cos(a) * 4.6, 8, 9, 1); }
      fx.ring(i.x, i.z, "#e0ffe8", 8, 0.45);
      s.kick(0.9, i.x, i.z);
    },
    iki: () => (fx.kick(0.5), rumble(120, 0.5)),
  };
