/* 鳳凰の仕掛け: 火のすじ・火柱・日輪の輻・まぼろしの鳥・地に立つ羽根・よみがえりの火 */
var HOC = ["#ff4a14", "#ff7a1c", "#ffb430", "#ffe88c"],
  hoC = () => HOC[(Rt() * 3.7) | 0],
  /** 火の粉をまきあげる */
  hoSpray = (x, z, n, v = 6, r = 1, y = 0.2) =>
    fx.burst(n, {}, () => {
      let a = Rt() * TAU,
        q = Rt() * r;
      return { x: x + sin(a) * q, y: y + Rt() * 0.5, z: z + cos(a) * q, vx: sin(a) * v * (0.2 + Rt() * 0.6), vy: v * (0.4 + Rt() * 0.9), vz: cos(a) * v * (0.2 + Rt() * 0.6), g: 7, dr: 1.2, r0: 0.26 + Rt() * 0.3, r1: 0.04, life: 0.45 + Rt() * 0.4, k: 4, c: hoC() };
    }),
  /** 舞いちる羽根 */
  hoHane = (x, y, z, n, v = 4) =>
    fx.burst(n, {}, () => {
      let a = Rt() * TAU;
      return { x: x + sin(a), y: y + (Rt() - 0.5), z: z + cos(a), vx: sin(a) * v * Rt(), vy: 1 + Rt() * v * 0.6, vz: cos(a) * v * Rt(), g: 2.4, dr: 1.4, r0: 0.2 + Rt() * 0.16, r1: 0.12, life: 1.3 + Rt(), k: 9, vr: (Rt() - 0.5) * 7, c: ["#ff5a24", "#ffb43c", "#d82c34"][(Rt() * 3) | 0] };
    }),
  HO_FLAME = `vec3 hoCol(float q, vec3 A, vec3 B, vec3 C, float aa){ vec3 c = mix(A * A * 0.22, A, smoothstep(0.05, 0.05 + aa, q)); c = mix(c, B, smoothstep(0.24, 0.24 + aa, q)); c = mix(c, C, smoothstep(0.46, 0.46 + aa, q)); return mix(c, vec3(1.0, 0.99, 0.88), smoothstep(0.68, 0.68 + aa, q)); }`,
  hoM4 = new Matrix4(),
  hoV = vec(),
  hoS = vec(),
  hoR = new Quaternion(),
  hoEu = new Euler(),
  HooFx = class {
    /** lite: まぼろしの鳥だけ(影こよみが使う) */
    constructor(scene, m, lite) {
      this.m = m;
      this.root = node(scene);
      this.uT = Ve(0);
      this.L = [];
      this.lite = lite;
      let S = (this.S = inkUniforms({ key: [-0.42, 0.78, 0.46], rim: "#ffd070", rimK: 0.85, line: 0.018, sun: 0.35, inner: [0.4, 0.14, 0.04] })),
        M = lite || inkMat(S, m.T0.map),
        C = () => ({ uC: Ve(As("#ff4210")), uC2: Ve(As("#ff9420")), uC3: Ve(As("#ffe070")) }),
        mesh = (g, u, vs, fs, ord = 4) => {
          let n = new Mesh(g, new ShaderMaterial({ ...Wo, side: DoubleSide, uniforms: { uT: this.uT, ...u }, vertexShader: vs, fragmentShader: fs }));
          n.frustumCulled = !1;
          n.renderOrder = ord;
          n.visible = !1;
          this.root.add(n);
          return n;
        },
        grid = (nx, ny) => {
          let P = [],
            I = [];
          for (let i = 0; i <= nx; i++) for (let j = 0; j <= ny; j++) P.push(i / nx, j / ny, 0);
          for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { let q = i * (ny + 1) + j; I.push(q, q + 1, q + ny + 1, q + 1, q + ny + 2, q + ny + 1); }
          let g = new BufferGeometry();
          g.setAttribute("position", new Float32Attr(P, 3));
          g.setIndex(I);
          return g;
        };
      // 火のすじ: まるい背をした、長い炎
      let sg = grid(40, 14);
      this.obi = Array.from({ length: lite ? 0 : 24 }, (_, i) => {
        let u = { uL: Ve(8), uW: Ve(1.5), uH: Ve(1.3), uA: Ve(1), uF: Ve(1), uS: Ve(i * 3.7), uV: Ve(0), ...C() };
        return {
          u,
          n: mesh(
            sg,
            u,
            `uniform float uL, uW, uH, uT, uS, uA, uV; varying vec3 v; ${Ws} void main(){ float x = position.x, a = position.y * 3.14159, z = x * uL; float e = smoothstep(0.0, 0.7, z) * smoothstep(0.0, 0.7, uL - z), h = uH * uA * (0.62 + 0.55 * vn(vec2(z * 0.9 - uT * uV + uS, uT * 2.6))) * (0.4 + 0.6 * e);
              float s = sin(a); vec3 p = vec3(cos(a) * uW * 0.5 * (0.5 + 0.5 * uA) + (vn(vec2(z * 1.3 + uS, uT * 3.0)) - 0.5) * 0.5 * s, s * h, z); v = vec3(x, position.y, z); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }`,
            `uniform float uT, uA, uF, uS, uV, uL; uniform vec3 uC, uC2, uC3; varying vec3 v; ${Ws} ${HO_FLAME} void main(){ if (v.x > uF) discard; float s = sin(v.y * 3.14159); float sd = step(0.5, v.y) * 9.0, sw = vn(vec2(v.z * 0.9, uT * 1.7 + uS)) * 0.9 * s, n = vn(vec2(v.z * 2.5 + sw + uS + sd - uT * uV, s * 1.5 - uT * 3.6)) * 0.62 + vn(vec2(v.z * 6.2 + sw * 1.6 + sd - uT * uV * 1.6, s * 2.8 - uT * 6.0 + uS)) * 0.38;
              float ed = min(v.z, uL - v.z), q = n * 1.45 + 0.02 - s * 0.78 - smoothstep(0.2, 0.0, s) * (0.12 + n * 0.5) - (1.0 - uA) * 0.5 - smoothstep(0.5, 0.0, ed) * 0.4 - smoothstep(4.0, 1.8, 1.0 / gl_FragCoord.w), aa = fwidth(q) + 1e-4, A = smoothstep(0.0, aa, q); if (A < 0.01) discard; vec3 c = hoCol(q, uC, uC2, uC3, aa); A *= 0.94; gl_FragColor = vec4(c * A, A);${Vo}`,
          ),
        };
      });
      // 火柱
      let pg = grid(22, 14);
      this.hs = Array.from({ length: lite ? 0 : 44 }, (_, i) => {
        let u = { uR: Ve(1), uH: Ve(3), uK: Ve(0), uS: Ve(i * 5.3), ...C() };
        return {
          u,
          q: null,
          n: mesh(
            pg,
            u,
            `uniform float uR, uH, uK, uT, uS; varying vec3 v; ${Ws} void main(){ float a = position.x * 6.28319, y = position.y, up = smoothstep(0.0, 0.3, uK), r = uR * (0.5 + 0.5 * smoothstep(0.0, 0.16, uK)) * mix(1.0, 0.42, smoothstep(0.0, 0.75, y)) * (1.0 + 0.25 * vn(vec2(a * 1.6 + uS, y * 3.0 - uT * 6.0)));
              vec3 p = vec3(cos(a) * r, y * uH * up, sin(a) * r); p.xz += (vn(vec2(y * 2.0 - uT * 2.0, uS)) - 0.5) * uR * y; v = vec3(position.x, y, a); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }`,
            `uniform float uT, uK, uS, uR, uH; uniform vec3 uC, uC2, uC3; varying vec3 v; ${Ws} ${HO_FLAME} void main(){ vec2 d = vec2(cos(v.z), sin(v.z)); float k = 1.3 + uR * 1.1, tw = v.y * 1.6 + uS; d = vec2(d.x * cos(tw) - d.y * sin(tw), d.x * sin(tw) + d.y * cos(tw)); float n = vn(d * k + vec2(uS, v.y * uH * 0.62 - uT * 5.5)) * 0.6 + vn(d * k * 2.5 + vec2(-uS, v.y * uH * 1.3 - uT * 9.0)) * 0.4; float q = n * 1.55 + 0.04 - v.y * 1.02 - smoothstep(0.08, 0.0, v.y) * n * 0.55 - smoothstep(0.35, 1.0, uK) * 0.95 - smoothstep(4.6, 2.2, 1.0 / gl_FragCoord.w) * 1.3, aa = fwidth(q) + 1e-4, A = smoothstep(0.0, aa, q); if (A < 0.01) discard;
              vec3 c = hoCol(q, uC, uC2, uC3, aa); A *= 0.95; gl_FragColor = vec4(c * A, A);${Vo}`,
            5,
          ),
        };
      });
      // まぼろしの鳥: 翼(k=0)と胴・尾(k=1)
      let P = [],
        I = [],
        put = (nx, ny, k) => {
          let o = P.length / 3;
          for (let i = 0; i <= nx; i++) for (let j = 0; j <= ny; j++) P.push(i / nx, j / ny, k);
          for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { let q = o + i * (ny + 1) + j; I.push(q, q + 1, q + ny + 1, q + 1, q + ny + 2, q + ny + 1); }
        };
      put(36, 10, 0);
      put(26, 12, 1);
      let bg = new BufferGeometry();
      bg.setAttribute("position", new Float32Attr(P, 3));
      bg.setIndex(I);
      this.tori = Array.from({ length: 10 }, (_, i) => {
        let u = { uA: Ve(1), uB: Ve(0), uS: Ve(i * 2.1), ...C() };
        return {
          u,
          q: null,
          n: mesh(
            bg,
            u,
            `uniform float uT, uB, uS; varying vec4 v; ${Ws} void main(){ float k = position.z; vec3 p;
              if (k < 0.5) { float s = position.x * 2.0 - 1.0, a = abs(s), f = sin(uT * 13.0 + uS - a * 1.4) * (1.0 - uB); p = vec3(s * 3.1 * (1.0 - 0.1 * f * f), a * (0.35 + f * 1.15) + sin(a * 3.14159) * 0.35 - position.y * (0.5 + 0.55 * sin(a * 3.14159)), 0.55 + a * 0.75 - a * a * 1.7 - position.y * mix(1.5, 1.9, a) * (1.0 - 0.35 * a * a)); v = vec4(a, position.y, k, s); }
              else { float x = position.x, t = position.y * 6.28319, z = mix(1.75, -3.6, x), r = x < 0.12 ? x / 0.12 * 0.06 : x < 0.26 ? mix(0.06, 0.2, (x - 0.12) / 0.14) : mix(0.36, 0.1, smoothstep(0.42, 0.75, x)) + (x < 0.42 ? mix(-0.16, 0.0, (x - 0.26) / 0.16) : 0.0); float tl = smoothstep(0.6, 1.0, x); p = vec3(cos(t) * (r + tl * 0.55), sin(t) * r + 0.12 - tl * 0.1 + 0.18 * sin(uT * 9.0 + x * 6.0 + uS) * tl, z); v = vec4(x, position.y, k, 0.0); }
              gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }`,
            `uniform float uT, uA, uS; uniform vec3 uC, uC2, uC3; varying vec4 v; ${Ws} ${HO_FLAME} void main(){ float q; if (v.z < 0.5) { float n = vn(vec2(v.w * 9.0 + uS, v.y * 3.0 - uT * 6.0)) * 0.6 + vn(vec2(v.w * 21.0, v.y * 4.0 - uT * 9.0)) * 0.4; q = 0.95 - v.y * 1.05 + (n - 0.5) * 0.7 - smoothstep(0.86, 1.0, v.x) * 0.5; q = min(q, 0.05 + v.y * 5.0); }
              else { float n = vn(vec2(v.y * 8.0, v.x * 9.0 + uS + uT * 7.0)); q = 0.8 + (n - 0.5) * 0.5 - smoothstep(0.62, 1.0, v.x) * (0.55 + n * 0.5); } q -= (1.0 - uA) * 1.1 + smoothstep(4.4, 2.2, 1.0 / gl_FragCoord.w); float aa = fwidth(q) + 1e-4, A = smoothstep(0.0, aa, q); if (A < 0.01) discard; vec3 c = hoCol(q * 0.86, uC, uC2, uC3, aa); A *= 0.93; gl_FragColor = vec4(c * A, A);${Vo}`,
            5,
          ),
        };
      });
      if (lite) return;
      // 地に立つ羽根
      let b = new Builder(hoStyle("red", m.T0.sec));
      b.plate([-0.1, 0, -0.18, -0.5, -0.2, -1.0, -0.15, -1.5, 0.02, -1.95, 0.17, -1.5, 0.21, -1.0, 0.19, -0.5, 0.1, 0], 0.05, hoStyle("red", m.T0.sec, { bulge: 0.5, rings: 2, b: 0.6 }));
      b.tube([[0, 0.55, 0], [0, 0, 0], [0, -0.4, 0]], [[0.02, 0.02], [0.045, 0.045], [0.03, 0.03]], hoStyle("bone", m.T0.gold, { n: 5, m: 7 }));
      let g = b.build();
      this.NH = 18;
      this.ht = new Tl(g, M.t, this.NH);
      this.hl = new Tl(g, M.l, this.NH);
      this.ht.customDepthMaterial = M.d;
      this.ht.castShadow = !0;
      this.ht.frustumCulled = this.hl.frustumCulled = !1;
      this.root.add(this.ht, this.hl);
    }
    /** 火柱をひとつ */
    pillar(x, z, r, h = r * 2.6, T = 0.62) {
      let o = this.hs.reduce((a, b) => ((b.t ?? 9) / (b.T || 1) > (a.t ?? 9) / (a.T || 1) ? b : a));
      Object.assign(o, { t: 0, T });
      o.n.position.set(x, 0.02, z);
      o.n.rotation.y = Rt() * 6;
      o.u.uR.value = r;
      o.u.uH.value = h;
      return o;
    }
    update(f, b, dt, m) {
      let T = (this.uT.value += dt),
        on = cur && (cur.id === "hoo" || cur.id === "kage") && mode !== "title",
        me = on && cur.id === "hoo",
        reb = b.d.reb ? 1 : 0;
      this.root.visible = on;
      this.S.uTm.value = T;
      if (!on) return void (this.L.length = 0);
      // 火のすじと、日輪の輻
      let n = 0;
      for (let h of f.haz) {
        let ni = h.look === "nichirin";
        if ((!ni && h.look !== "hoobi") || h.t < -6 || n >= this.obi.length) continue;
        let o = this.obi[n++],
          k = smooth((h.t + 6) / 12) * smooth((h.act - h.t) / (ni ? 10 : 24));
        o.n.visible = k > 0.02;
        o.n.position.set(h.x, 0.02, h.z);
        o.n.rotation.y = h.a;
        o.u.uL.value = h.len;
        o.u.uW.value = h.w * (ni ? 1.25 : 1.3);
        o.u.uH.value = ni ? 1.7 : 1.25;
        o.u.uV.value = ni ? 5 : 0.6;
        o.u.uA.value = k;
        o.u.uF.value = ni ? min(1.1, 0.1 + (h.t + 6) / 11) : 1.1;
        this.tint(o.u, reb);
        if (Rt() < dt * (ni ? 26 : 7)) {
          let l = Rt() * h.len,
            x = h.x + sin(h.a) * l,
            z = h.z + cos(h.a) * l;
          hypot(x, z) < 15 && fx.dot({ x, y: 0.5 + Rt() * 0.6, z, vx: (Rt() - 0.5) * 1.5, vy: 1.6 + Rt() * 2, vz: (Rt() - 0.5) * 1.5, r0: 0.13 + Rt() * 0.1, r1: 0.03, life: 0.7 + Rt() * 0.4, k: 4, c: hoC() });
        }
      }
      for (; n < this.obi.length; n++) this.obi[n].n.visible = !1;
      // 火柱
      for (let o of this.hs) {
        if (o.t === undefined) continue;
        o.t += dt;
        let k = o.t / o.T;
        o.n.visible = k < 1;
        o.u.uK.value = k;
        this.tint(o.u, reb);
      }
      // ふきあがるまえの、地のわれめ
      for (let h of f.haz)
        if (h.look === "hibashira" && h.t < 0 && h.t > -16 && Rt() < dt * 14) {
          let a = Rt() * TAU,
            r = Rt() * h.r * 0.8;
          fx.dot({ x: h.x + sin(a) * r, y: 0.1, z: h.z + cos(a) * r, vy: 2 + Rt() * 2.5, r0: 0.16 + Rt() * 0.14, r1: 0.03, life: 0.45, k: 4, c: hoC() });
        }
      // まぼろしの鳥
      let Q = f.haz.filter((h) => h.look === "maboroshi");
      for (let o of this.tori) o.q && !Q.includes(o.q) && ((o.q = null), (o.n.visible = !1));
      for (let h of Q) {
        let o = this.tori.find((o) => o.q === h) || this.tori.find((o) => !o.q);
        if (!o) continue;
        o.q ||= ((o.d0 = h.delay || 46), h);
        let c = clamp((h.t + 9) / (h.act + 9)),
          app = smooth((h.t + (h.delay || 46)) / 16),
          l = lerp(-0.5, h.len + 1, c);
        o.n.visible = !0;
        o.n.position.set(h.x + sin(h.a) * l, 1.05 + (1 - smooth((h.t + 12) / 10)) * 0.9 + 0.12 * sin(T * 5 + o.u.uS.value), h.z + cos(h.a) * l);
        o.n.rotation.y = h.a;
        o.n.scale.setScalar(0.62 + 0.38 * app);
        o.u.uB.value = smooth((h.t + 9) / 5) * 0.85;
        o.u.uA.value = app * (1 - 0.6 * smooth((h.t - h.act + 3) / 3));
        this.tint(o.u, reb, cur.id === "kage");
        if (h.t > -9) for (let k = 0; k < 3; k++) fx.dot({ x: o.n.position.x + (Rt() - 0.5) * 2, y: 0.6 + Rt(), z: o.n.position.z + (Rt() - 0.5) * 2, vy: 1 + Rt() * 2, r0: 0.4 + Rt() * 0.3, r1: 0.05, life: 0.4, k: 4, c: cur.id === "kage" ? FOXC[floor(Rt() * 2.4)] : hoC() });
      }
      if (!me) return;
      // 羽根: 降って、地に立ち、爆ぜるまで待つ
      for (let h of f.haz) h.look === "hane" && h.t < 0 && !this.L.some((q) => q.h === h) && this.L.push({ h, x: h.x, z: h.z, t: 0, s: Rt() * 6, lx: (Rt() - 0.5) * 0.4, lz: (Rt() - 0.5) * 0.7 });
      this.L = this.L.filter((q) => {
        q.t += dt * 60;
        if (q.boom || q.t > 420 || (q.h.t < 0 && !f.haz.includes(q.h))) return !1;
        q.b ||= f.haz.find((h) => h.look === "hibashira" && h.x === q.x && h.z === q.z);
        return !(q.b && q.b.t >= 0) && (b.st === "move" || q.t < 60 || (Rt() < 0.12 ? (hoHane(q.x, 0.9, q.z, 2, 2), !1) : !0));
      });
      let k = 0;
      for (let q of this.L) {
        if (k >= this.NH) break;
        let u = clamp(1 + (q.h.t + 2) / 15),
          y = q.h.t < 0 ? lerp(13, 1.8, u) : 1.8;
        if (q.h.t < -17) continue;
        let hot = q.b ? clamp(1 + q.b.t / 40) : 0,
          w = q.h.t < 0 ? 0 : Math.exp(-(q.t - 40) * 0.09) * 0.25 * sin(q.t * 0.9) + hot * 0.09 * sin(T * 50 + q.s);
        hoM4.compose(hoV.set(q.x, y, q.z), hoR.setFromEuler(hoEu.set(q.lx + w, camera.rotation.y + PI * (q.s > 3 ? 1 : 0) + (q.s % 1) * 0.9 - 0.45 + (q.h.t < 0 ? T * 9 : 0), q.lz + w)), hoS.setScalar(1.2 + hot * 0.2));
        this.ht.setMatrixAt(k, hoM4);
        this.hl.setMatrixAt(k, hoM4);
        k++;
        q.h.t < 0 ? fx.dots.add({ x: q.x, y: y + 0.6, z: q.z, r0: 0.3, r1: 0.05, life: 0.25, k: 4, c: hoC() }) : Rt() < dt * (3 + hot * 22) && fx.dot({ x: q.x + (Rt() - 0.5) * 0.3, y: 0.6 + Rt() * 1.2, z: q.z + (Rt() - 0.5) * 0.3, vy: 1.6 + Rt(), r0: 0.12 + hot * 0.12, r1: 0.03, life: 0.6, k: 4, c: hoC() });
      }
      this.ht.count = this.hl.count = k;
      this.ht.instanceMatrix.needsUpdate = this.hl.instanceMatrix.needsUpdate = !0;
      // 体からこぼれる火の粉。よみがえったあとは、金の火をまとう
      let st = b.st,
        mv = st === "move" && b.mv,
        d = mv && mv.d;
      if (!b.d.egg && st !== "dead" && b.vis !== 0)
        for (let w of m.hands) Rt() < dt * (reb ? 26 : b.phase > 1 ? 12 : 5) && fx.dot({ x: w.x + (Rt() - 0.5) * 1.4, y: w.y + Rt() * 1.2, z: w.z + (Rt() - 0.5) * 1.4, vy: 0.8 + Rt() * 1.4, r0: 0.14 + Rt() * 0.12 + reb * 0.08, r1: 0.03, life: 0.6 + Rt() * 0.5, k: 4, c: reb && Rt() < 0.5 ? "#fff4b8" : hoC() });
      if (mv && mv.id === "wataru" && d.run === 2) (hoSpray(b.x, b.z, 3, 5, 1.2, 0.3), Rt() < 0.3 && hoHane(b.x, 1.2, b.z, 1));
      if (mv && mv.id === "nichirin" && b.t > d.A && b.t < d.E) {
        // 背の日輪
        for (let k = 0; k < 2; k++) { let a = T * 2.4 * Math.sign(d.v) + Rt() * TAU, r = 2.5 + Rt() * 0.3; fx.dots.add({ x: b.x + cos(b.dir) * sin(a) * r, y: 3 + cos(a) * r, z: b.z - sin(b.dir) * sin(a) * r, vx: cos(b.dir) * cos(a) * 3, vy: -sin(a) * 3, vz: -sin(b.dir) * cos(a) * 3, r0: 0.4, r1: 0.06, life: 0.36, k: 4, c: hoC() }); }
      }
      if (mv && mv.id === "yomi") {
        if (b.t > 14 && b.t < d.A) (hoSpray(b.x, b.z, 2, 6, 1.4, b.y + 0.6), this.gather(b.x, b.y + 2.4, b.z, 4));
        else if (b.d.egg) {
          Rt() < dt * 9 && fx.dot({ x: b.x + (Rt() - 0.5) * 3, y: 0.5, z: b.z + (Rt() - 0.5) * 3, vy: 1.2 + Rt() * 1.6, r0: 0.16, r1: 0.03, life: 1, k: 4, c: hoC() });
          b.t > d.T && (this.gather(b.x, 1.9, b.z, 6), fx.flash(b.x, 2.4, b.z, 0.12 + 0.3 * clamp((b.t - d.T) / (d.X - d.T)), "#ffb050"));
        }
      }
    }
    gather(x, y, z, r) {
      let a = Rt() * TAU,
        q = r * (0.6 + Rt() * 0.6);
      fx.dot({ x: x + sin(a) * q, y: max(0.2, y + (Rt() - 0.5) * r * 0.8), z: z + cos(a) * q, vx: -sin(a) * q * 2.6, vz: -cos(a) * q * 2.6, dr: 0, r0: 0.3, r1: 0.05, life: 0.36, k: 4, c: hoC() });
    }
    tint(u, reb, kage) {
      let L = kage ? ["#6a1cd8", "#b04cff", "#f0b8ff"] : reb ? ["#ff7a10", "#ffc428", "#fff4b0"] : ["#ff4210", "#ff9420", "#ffe070"];
      u.L !== L[0] && ((u.L = L[0]), u.uC.value.set(L[0]), u.uC2.value.set(L[1]), u.uC3.value.set(L[2]));
    }
  },
  /** できごとごとの、見た目 */
  HO_EV = {
    habataki: (i, s, m) => {
      let b = fight.b;
      fx.kick(i.s ? 0.35 : 0.2);
      if (!i.s) return void (hoHane(b.x, 2.4 + b.y, b.z, 9, 6), hoSpray(b.x, b.z, 10, 5, 1.6));
      for (let k = 0; k < 24; k++) {
        let a = b.dir + i.s * (0.45 + 1.2) - i.s * (k / 23) * 2.5,
          r = 3 + Rt() * 2.2;
        fx.dot({ x: b.x + sin(a) * r, y: 0.8 + Rt() * 1.6, z: b.z + cos(a) * r, vx: sin(a) * 5 - i.s * cos(a) * 7, vy: 1 + Rt() * 2, vz: cos(a) * 5 + i.s * sin(a) * 7, dr: 2, wait: k * 0.004, r0: 0.34 + Rt() * 0.3, r1: 0.05, life: 0.4, k: 4, c: hoC() });
      }
      hoHane(b.x + sin(b.dir) * 3, 1.6, b.z + cos(b.dir) * 3, 5, 6);
      s.kick(0.5, b.x, b.z);
    },
    hikaze: (i, s) => {
      let b = fight.b;
      fx.kick(0.7);
      rumble(140, 0.6);
      for (let k = 0; k < 70; k++) {
        let a = i.a + (Rt() - 0.5) * 1.1,
          v = 16 + Rt() * 12,
          r = 1 + Rt() * 2;
        fx.dot({ x: b.x + sin(a) * r, y: 0.4 + Rt() * 2, z: b.z + cos(a) * r, vx: sin(a) * v, vy: Rt() * 1.6, vz: cos(a) * v, dr: 2.2, wait: Rt() * 0.1, r0: 0.34 + Rt() * 0.4, r1: 0.06, life: 0.55, k: 4, c: hoC() });
      }
      for (let j = 0; j < 4; j++) { let r = 3 + j * 2; fx.ring(b.x + sin(i.a) * r, b.z + cos(i.a) * r, "#ffb84c", 1.6 + j * 0.5, 0.3); }
      s.kick(0.9, b.x, b.z);
    },
    tsui: (i, s) => {
      let b = fight.b,
        x = b.x + sin(b.dir) * 3.7,
        z = b.z + cos(b.dir) * 3.7;
      fx.kick(0.3);
      fx.spark(x, 0.6, z, 1, "#ffb040");
      fx.ring(x, z, "#ffd080", 1.6, 0.24);
      fx.chips(x, z, 6, "#5c3c44", 6);
      s.kick(0.35, x, z);
    },
    oba: (i) => {
      let b = fight.b;
      for (let k = 0; k < 22; k++) { let a = b.dir + PI + i.s * (1.4 - (k / 21) * 2.8), r = 3 + Rt() * 3; fx.dot({ x: b.x + sin(a) * r, y: 0.4 + Rt() * 0.8, z: b.z + cos(a) * r, vx: -i.s * cos(a) * 7, vy: 1 + Rt() * 2, vz: i.s * sin(a) * 7, wait: k * 0.005, dr: 2, r0: 0.3 + Rt() * 0.26, r1: 0.05, life: 0.42, k: 4, c: hoC() }); }
      fx.kick(0.35);
    },
    kii: (i, s, m) => fx.burst(3, {}, (k) => ({ x: m.mouth.x, y: m.mouth.y, z: m.mouth.z, r0: 0.4, r1: 5, life: 0.5, wait: k * 0.1, k: 2, a: 0.55, c: "#ffd88c" })),
    hibana: (i, s, m) => {
      hoSpray(i.x, i.z, 26, 9, 1.4);
      fx.ring(i.x, i.z, "#ffc060", 3.4, 0.35);
      hoHane(i.x, 1.4, i.z, 7, 6);
      for (let k = 0; k < 5; k++) { let a = (k / 5) * TAU + Rt(); m.fx.pillar(i.x + sin(a) * 2.1, i.z + cos(a) * 2.1, 0.5, 2.2, 0.45); }
    },
    fire0: (i, s, m) => {
      let q = i.q;
      if (q.look === "hibashira") {
        m.fx.pillar(q.x, q.z, q.r * 0.92, 2.2 + q.r * 1.8, 0.5 + q.r * 0.07);
        hoSpray(q.x, q.z, q.quiet ? 3 : 8, 7, q.r * 0.6);
        q.quiet || (fx.kick(0.16), fx.ring(q.x, q.z, "#ffb050", q.r, 0.3), fx.flash(q.x, 1.2, q.z, 0.18, "#ff9a40"));
      } else if (q.look === "hane") (hoSpray(q.x, q.z, 4, 4, 0.3), fx.ring(q.x, q.z, "#ffd890", 1.1, 0.24), q.quiet || fx.kick(0.1));
      else if (q.look === "hoobi") fx.burst(4, {}, () => { let l = Rt() * q.len; return { x: q.x + sin(q.a) * l, y: 0.3, z: q.z + cos(q.a) * l, vy: 3 + Rt() * 3, r0: 0.4, r1: 0.05, life: 0.4, k: 4, c: hoC() }; });
      else if (q.look === "gouen") {
        whiteOut = 0.45;
        fx.kick(1.2);
        rumble(420, 1);
        s.kick(1, q.x, q.z);
        for (let k = 0; k < 24; k++) { let a = k * 2.4, r = q.r * sqrt((k + 0.3) / 24) * 0.92; m.fx.pillar(q.x + sin(a) * r, q.z + cos(a) * r, 1.3, 5.5 - r * 0.25, 0.62 + Rt() * 0.3); }
        hoSpray(q.x, q.z, 70, 13, q.r * 0.8);
        fx.ring(q.x, q.z, "#fff0b0", q.r * 1.3, 0.5);
        fx.flash(q.x, 3, q.z, 1.2, "#ffb860");
      }
    },
    moetsuki: (i, s) => {
      fx.kick(0.8);
      hoSpray(i.x, i.z, 46, 10, 1.6);
      fx.burst(26, {}, () => { let a = Rt() * TAU; return { x: i.x + sin(a), y: 0.4 + Rt() * 2, z: i.z + cos(a), vx: sin(a) * 4 * Rt(), vy: 1 + Rt() * 2, vz: cos(a) * 4 * Rt(), dr: 1.4, r0: 0.6, r1: 1.7, life: 1.2 + Rt() * 0.6, k: 6, a: 0.75, c: Rt() < 0.5 ? "#6c5c68" : "#a8949c" }; });
      fx.flash(i.x, 2, i.z, 0.8, "#ff9a40");
      s.kick(0.9, i.x, i.z);
      tell("灰の卵になった。かえるまえに、打ちわれ", 3.4);
    },
    kaeru0: () => tell("かえる!場のはしへ、はなれろ", 2),
    wareta: (i, s) => {
      fx.kick(0.9);
      fx.chips(i.x, i.z, 40, "#6c5460", 11);
      hoSpray(i.x, i.z, 40, 9, 1.4, 0.8);
      fx.spark(i.x, 1.8, i.z, 2.4, "#ffc050");
      fx.ring(i.x, i.z, "#ffe0a0", 6, 0.5);
      s.kick(1, i.x, i.z);
      tell("卵がわれた!いまのうちに", 2.4);
    },
    yomi: (i) => {
      hoHane(i.x, 3, i.z, 30, 10);
      tell("鳳凰が、よみがえった", 2.4);
    },
  };
