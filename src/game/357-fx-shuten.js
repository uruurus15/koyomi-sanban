/* 酒呑童子の術: 酒だまり・燃える酒・酒つぼ・火吹き */
var STFIRE = ["#ff5a1c", "#ff8a2c", "#ffc04a", "#ffe89a"],
  STBLUE = ["#2a6cff", "#4aa4ff", "#9ad8ff", "#e8f8ff"],
  stC = (own) => (own ? STBLUE : STFIRE)[(Rt() * 3.4) | 0],
  ShutenFx = class {
    constructor(scene, m) {
      this.m = m;
      this.root = node(scene);
      this.uT = Ve(0);
      let g = new CircleGeometry(1, 44);
      g.rotateX(-PI / 2);
      let N = ST_CAP + 8,
        r = rng(5);
      // 炎: 一つの酒だまりに、十三の火柱を一枚のかたちで
      let P = [],
        C = [],
        I = [];
      for (let k = 0; k < 13; k++) {
        let q = sqrt((k + 0.4) / 13) * 0.86,
          a = k * 2.4,
          o = P.length / 3;
        for (let [x, y] of [
          [-0.5, 0],
          [0.5, 0],
          [0.5, 1],
          [-0.5, 1],
        ]) {
          P.push(x, y, 0.75 + r() * 0.0 + (k % 3) * 0.2);
          C.push(sin(a) * q, cos(a) * q, k * 1.37);
        }
        I.push(o, o + 1, o + 2, o, o + 2, o + 3);
      }
      let fg = new BufferGeometry();
      fg.setAttribute("position", new Float32Attr(P, 3));
      fg.setAttribute("aC", new Float32Attr(C, 3));
      fg.setIndex(I);
      this.pools = Array.from({ length: N }, (_, i) => {
        let u = { uT: this.uT, uA: Ve(0), uB: Ve(0), uH: Ve(0), uO: Ve(0), uS: Ve(i * 1.7) },
          n = new Mesh(
            g,
            new ShaderMaterial({
              ...Wo,
              uniforms: u,
              polygonOffset: !0,
              polygonOffsetFactor: -2,
              polygonOffsetUnits: -2,
              vertexShader: "varying vec2 v; varying vec3 vE; void main(){ v = position.xz; vec4 w = modelMatrix * vec4(position, 1.0); vE = cameraPosition - w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",
              fragmentShader: `uniform float uT, uA, uB, uH, uO, uS; varying vec2 v; varying vec3 vE; ${Ws}
              void main(){ float a = atan(v.x, v.y), r = length(v), e = 0.8 + 0.12 * sin(a * 3.0 + uS) + 0.07 * sin(a * 5.0 - uS * 2.0) + 0.03 * sin(a * 9.0 + uS * 3.0); e *= uA * (1.0 - uB * uB);
                float d = e - r, aa = fwidth(d) + 1e-4, A = smoothstep(0.0, aa, d); if (A < 0.01) discard;
                vec2 p = v * 2.2 + uS; float n = vn(p + vec2(uT * 0.22, -uT * 0.16)), n2 = vn(p * 2.3 - uT * 0.3);
                vec3 c = mix(vec3(0.5, 0.3, 0.42), vec3(0.78, 0.55, 0.6), smoothstep(0.42, 0.44, n)); c = mix(c, vec3(0.98, 0.84, 0.74), smoothstep(0.6, 0.62, n * 0.6 + n2 * 0.4));
                vec2 E = normalize(vE.xz); float gl = dot(v / max(e, 0.01), E) ; c = mix(c, vec3(1.0, 0.97, 0.92), smoothstep(0.52, 0.54, gl * 0.8 + n2 * 0.25) * step(r, e - 0.12));
                c = mix(vec3(0.36, 0.1, 0.22), c, smoothstep(0.035, 0.035 + aa, d)); c = mix(c, vec3(1.0, 0.9, 0.86), smoothstep(aa, 0.0, abs(d - 0.075) - 0.014) * 0.75);
                vec3 hot = uO > 0.5 ? vec3(0.25, 0.65, 1.5) : vec3(1.6, 0.62, 0.12); float w = smoothstep(0.3, 0.7, vn(p * 1.7 - vec2(0.0, uT * 2.4)) + uH - 0.55); c = mix(c, hot * (0.7 + 0.8 * n2), clamp(w * uH * 1.3, 0.0, 0.94));
                float al = A * mix(0.7, 1.0, max(uH, smoothstep(0.12, 0.1, d))) * (1.0 - uB); gl_FragColor = vec4(c * al, al);${Vo}`,
            }),
          ),
          h = { uT: this.uT, uR: Ve(1), uK: Ve(0), uO: u.uO, uS: u.uS },
          f = new Mesh(
            fg,
            new ShaderMaterial({
              ...Wo,
              uniforms: h,
              side: DoubleSide,
              vertexShader: `attribute vec3 aC; uniform float uT, uR, uK, uS; varying vec2 v; varying float vS; void main(){ v = position.xy; vS = aC.z + uS; vec4 w = modelMatrix * vec4(aC.x * uR, 0.0, aC.y * uR, 1.0); vec3 R = normalize(vec3(viewMatrix[0][0], 0.0, viewMatrix[2][0])); float f = 0.82 + 0.26 * sin(uT * 9.0 + vS * 5.0), s = position.z * uK; w.xyz += R * position.x * s * 1.05 * (0.6 + 0.4 * uR * 0.5); w.y += (position.y * 1.75 * f - 0.06) * s; gl_Position = projectionMatrix * viewMatrix * w; }`,
              fragmentShader: `uniform float uT, uO; varying vec2 v; varying float vS; ${Ws}
              void main(){ vec2 p = vec2(v.x * 2.0, v.y); float n = vn(vec2(p.x * 1.7 + vS * 3.0, p.y * 2.6 - uT * 3.2)), n2 = vn(vec2(p.x * 3.4 - vS, p.y * 5.0 - uT * 5.4));
                float y = p.y, w = (0.84 - 0.2 * y) * sqrt(clamp(1.0 - y, 0.0, 1.0)) * smoothstep(-0.02, 0.2, y + 0.06), d = w - abs(p.x + (n - 0.5) * 1.1 * y) - (n2 - 0.4) * 0.5 * y;
                float aa = fwidth(d) + 1e-3, A = smoothstep(0.0, aa, d); if (A < 0.02) discard;
                vec3 a0 = uO > 0.5 ? vec3(0.07, 0.28, 1.0) : vec3(0.92, 0.17, 0.04), a1 = uO > 0.5 ? vec3(0.2, 0.62, 1.25) : vec3(1.25, 0.46, 0.06), a2 = uO > 0.5 ? vec3(0.86, 1.15, 1.35) : vec3(1.4, 1.05, 0.4);
                vec3 c = mix(a0, a1, smoothstep(0.12, 0.12 + aa, d + 0.05 * (1.0 - y))); c = mix(c, a2, smoothstep(0.34, 0.34 + aa, d + 0.12 * (0.5 - y))); gl_FragColor = vec4(c * A, A);${Vo}`,
            }),
          );
        n.visible = f.visible = !1;
        f.frustumCulled = !1;
        n.renderOrder = 2;
        f.renderOrder = 6;
        this.root.add(n, f);
        return { n, u, f, h };
      });
      // 酒つぼ
      let T = m.T0,
        b = new Builder(stStyle("gourd", T.jar));
      b.tube([[0, -0.5, 0], [0, -0.42, 0], [0, 0.0, 0], [0, 0.34, 0], [0, 0.46, 0], [0, 0.56, 0]], [[0, 0], [0.34, 0.34], [0.52, 0.52], [0.32, 0.32], [0.24, 0.24], [0.3, 0.3]], { n: 18, m: 22, uv: (u, v) => [(u * 2) % 1, 1 - v] });
      b.ball(0, 0.56, 0, 0.27, 0.12, 0.27, { ...stStyle("tooth", T.tooth), n: 8, m: 14 });
      b.tube(Array.from({ length: 13 }, (_, k) => [sin((k / 12) * TAU) * 0.28, 0.46, cos((k / 12) * TAU) * 0.28]), 0.045, { ...stStyle("red", T.red), n: 18, m: 7 });
      let jb = b.build();
      this.jars = Array.from({ length: 8 }, () => {
        let n = node(this.root);
        addMesh(jb, m.M.club, n);
        n.visible = !1;
        return n;
      });
    }
    update(f, b, dt, st, t, m) {
      let T = (this.uT.value += dt),
        on = cur && cur.id === "shuten" && mode !== "title";
      this.root.visible = on;
      if (!on) return;
      let W = f.over ? [] : b.d.pools || [];
      for (let w of this.pools) w.use = 0;
      for (let w of W) {
        let o = this.pools.find((q) => q.id === w.id) || this.pools.find((q) => !q.id || !W.some((e) => e.id === q.id));
        if (!o) continue;
        o.id = w.id;
        o.use = 1;
        o.n.visible = !0;
        o.n.position.set(w.x, 0.045 + (w.id % 7) * 0.002, w.z);
        o.n.scale.setScalar(w.r * 1.12);
        o.u.uA.value = 1.02 * smooth(w.t / 14);
        let end = clamp(1 - (w.life - w.t) / 14),
          burn = w.lit && w.lt >= 0 ? 1 : 0,
          k = burn ? smooth(w.lt / 7) * (1.25 - 0.25 * smooth(w.lt / 20)) * (1 - end) : 0;
        o.u.uB.value = end;
        o.u.uH.value = w.lit ? (burn ? 1 : 0.35 + 0.3 * sin(w.lt * 0.7)) : 0;
        o.u.uO.value = w.own;
        o.f.visible = k > 0.01;
        o.f.position.copy(o.n.position);
        o.h.uR.value = w.r;
        o.h.uK.value = k;
        if (burn && end < 0.5) {
          Rt() < 0.5 && fx.dots.add({ x: w.x + (Rt() - 0.5) * w.r * 1.5, y: 0.5 + Rt(), z: w.z + (Rt() - 0.5) * w.r * 1.5, vy: 2.4 + Rt() * 2, vx: (Rt() - 0.5) * 1.4, r0: 0.1, r1: 0.02, life: 0.8, k: 1, c: stC(w.own) });
          fx.dots.add({ x: w.x, y: 0.5, z: w.z, r0: w.r * 2.1, life: 0.02, c: w.own ? "#3a8cff" : "#ff7a2c", a: 0.3 });
        }
      }
      for (let w of this.pools) w.use || (w.n.visible = w.f.visible = !1);
      let i = 0;
      for (let s of f.shots) {
        if (s.kind !== "tsubo" || i >= this.jars.length) continue;
        let o = this.jars[i++],
          c = clamp(s.t / (s.L || 100)),
          y = s.own ? 1.2 : lerp(s.y0 || 1.2, 0.55, c) + 2 * sin(PI * c);
        o.visible = !0;
        s.y = y;
        o.position.set(s.x, y, s.z);
        o.rotation.set(T * 9 + s.i, s.i * 2, 0);
        o.scale.setScalar(0.92 * min(1, 0.4 + s.t / 6));
        Rt() < 0.6 && fx.dots.add({ x: s.x, y, z: s.z, vy: -0.6, g: 8, r0: 0.09, r1: 0.05, life: 0.5, k: 9, c: "#ffd8e0" });
        fx.dots.add({ x: s.x, y: 0.06, z: s.z, r0: s.r * 1.5, life: 0.02, c: s.own ? "#ffd060" : "#ff5a4a", a: 0.42 });
      }
      for (; i < this.jars.length; i++) this.jars[i].visible = !1;
      if (st === "dead" || f.over) return;
      let mv = st === "move" && b.mv,
        d = mv && mv.d,
        q = m.mouth;
      if (mv && mv.id === "hifuki") {
        let h = d.h;
        if (h && h.t >= 0 && h.t < h.act)
          for (let k = 0; k < 6; k++) {
            let a = h.a + (Rt() - 0.5) * 0.46,
              v = 19 + Rt() * 8,
              L = 0.4 + Rt() * 0.12;
            fx.dots.add({ x: q.x, y: q.y, z: q.z, vx: sin(a) * v, vy: ((0.35 + Rt() * 0.5 - q.y) / L) * 1.75, vz: cos(a) * v, dr: 0.7, g: -2, r0: 0.26, r1: 0.85 + Rt() * 0.45, life: L, k: 4, c: STFIRE[(Rt() * 3.6) | 0] });
          }
        if (h && h.t >= 0 && h.t < h.act) (fx.dots.add({ x: q.x, y: q.y, z: q.z, r0: 1.7, life: 0.03, c: "#ffe0a0", a: 0.8 }), t % 6 < 1 && fx.kick(0.12));
        else if (t > 34 && t < d.W) fx.dots.add({ x: q.x, y: q.y, z: q.z, r0: 0.3 + (t - 34) * 0.05, life: 0.03, k: 10, sd: 0.3, c: "#ffb050" });
      }
      // 目を回す星
      if (mv && mv.id === "guruma" && t > d.E && t < d.E + 128) {
        let h = m.head3(Je);
        for (let k = 0; k < 4; k++) {
          let a = T * 4.2 + (k / 4) * TAU;
          fx.dots.add({ x: h.x + sin(a) * 1.25, y: h.y + 1.05 + 0.16 * sin(a * 2), z: h.z + cos(a) * 1.25, r0: 0.24, life: 0.02, k: 3, c: k % 2 ? "#ff9cc4" : "#ffe08a" });
        }
      }
      // のみほしたあとの火の気
      if (b.d.yoi > 0) {
        for (let k = 0; k < 2; k++) {
          let a = Rt() * TAU;
          fx.dots.add({ x: b.x + sin(a) * 1.5, y: (b.y || 0) + 0.3 + Rt() * 3, z: b.z + cos(a) * 1.5, vy: 2 + Rt() * 2, r0: 0.4, r1: 0.05, life: 0.6, k: 4, c: STFIRE[(Rt() * 2.6) | 0] });
        }
        m.hands[0].y > 0 && fx.dots.add({ x: m.hands[0].x, y: m.hands[0].y, z: m.hands[0].z, vy: 1.4, r0: 0.5, r1: 0.1, life: 0.35, k: 4, c: "#ff8a2c" });
      }
    }
  };
/** 酒がはねる */
function sakeSplash(x, y, z, n, v = 5) {
  fx.burst(n, { y }, (o, a) => ({ x, z, vx: sin(a) * v * (0.4 + rnd() * 0.8), vy: 2.5 + rnd() * 4, vz: cos(a) * v * (0.4 + rnd() * 0.8), g: 13, r0: 0.12 + rnd() * 0.12, r1: 0.05, life: 0.7, k: 9, c: rnd() < 0.5 ? "#ffe8ec" : "#ffb8c8" }));
}
