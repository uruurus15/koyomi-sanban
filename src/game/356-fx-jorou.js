/* 女郎蜘蛛の術: 糸の床・張り糸・糸玉・子蜘蛛 */
var JorouFx = class {
  constructor(scene, m) {
    this.m = m;
    this.root = node(scene);
    this.uT = Ve(0);
    // 糸の床
    let g = new CircleGeometry(1, 40);
    g.rotateX(-PI / 2);
    this.webs = Array.from({ length: JR_CAP + 3 }, (_, i) => {
      let u = { uT: this.uT, uA: Ve(0), uB: Ve(0), uS: Ve(i * 1.7) },
        n = new Mesh(
          g,
          new ShaderMaterial({
            ...Wo,
            uniforms: u,
            polygonOffset: !0,
            polygonOffsetFactor: -2,
            polygonOffsetUnits: -2,
            vertexShader: "varying vec2 v; void main(){ v = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
            fragmentShader: `uniform float uT, uA, uB, uS; varying vec2 v; ${Ws}
            void main(){ float r = length(v) * 1.04, a = atan(v.x, v.y) + uS, N = 11.0, st = 6.28318 / N, k = floor(a / st + 0.5), j = (h21(vec2(k, floor(uS * 7.0))) - 0.5) * 0.24, q = a - (k + j) * st;
              float f = fract(a / st), sagr = r * (1.0 + 0.16 * (1.0 - pow(abs(f * 2.0 - 1.0), 2.0)));
              float w = fwidth(r) * 1.3 + 0.004, sp = smoothstep(0.016 + w, 0.016, abs(sin(q)) * r), rg = sagr * 6.6 - 0.3, e = abs(fract(rg) - 0.5), ri = smoothstep(0.42 - fwidth(rg) * 1.4, 0.45, e) * step(sagr, 1.0) * step(0.1, r);
              float edge = 0.86 + 0.1 * vn(vec2(a * 3.0, uS)), fill = smoothstep(edge, edge - 0.3, r), t = max(sp * smoothstep(1.0, 0.96, r), ri);
              float grow = smoothstep(uA + 0.02, uA - 0.05, r); vec2 c = v * 5.0; float brk = uB > 0.0 ? step(vn(c + uS) * 0.8 + 0.2 * vn(c * 3.0), 1.0 - uB) : 1.0;
              float dew = smoothstep(0.93, 1.0, h21(floor(v * 17.0 + uS))) * t * (0.5 + 0.5 * sin(uT * 3.0 + v.x * 20.0));
              vec3 col = mix(vec3(0.94, 0.86, 0.95), vec3(1.0), t) + dew * 0.5; float al = max(t * 0.84, fill * 0.16) * grow * brk; if (al < 0.01) discard; gl_FragColor = vec4(col * al, al);${Vo}`,
          }),
        );
      n.visible = !1;
      n.renderOrder = 2;
      this.root.add(n);
      return { n, u };
    });
    // 張りつめた糸
    let c = new CylinderGeometry(1, 1, 1, 7, 1, !0);
    c.rotateX(PI / 2);
    c.translate(0, 0, 0.5);
    this.th = Array.from({ length: 30 }, () => {
      let u = { uC: Ve(As("#ffffff")), uC2: Ve(As("#ff5a80")), uA: Ve(1) },
        n = new Mesh(
          c,
          new ShaderMaterial({
            ...Wo,
            uniforms: u,
            vertexShader: "varying vec3 vN, vE; void main(){ vec4 m = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * vec3(position.xy, 0.0)); vE = normalize(-m.xyz); gl_Position = projectionMatrix * m; }",
            fragmentShader: `uniform vec3 uC, uC2; uniform float uA; varying vec3 vN, vE; void main(){ float d = abs(dot(normalize(vN), normalize(vE))); vec3 c = mix(uC2, uC, smoothstep(0.42, 0.62, d)); gl_FragColor = vec4(c * uA, uA);${Vo}`,
          }),
        );
      n.visible = !1;
      n.frustumCulled = !1;
      n.renderOrder = 5;
      this.root.add(n);
      return { n, u };
    });
    // 糸玉
    let T = m.T0,
      b = new Builder(jrStyle("silk", T.silk));
    b.ball(0, 0, 0, 1, 1, 1, { n: 12, m: 18, f: (x, y, z) => 1 + 0.05 * sin(x * 9 + y * 7) * cos(z * 8) });
    for (let k = 0; k < 4; k++) b.tube(Array.from({ length: 17 }, (_, j) => { let a = (j / 16) * TAU, q = k * 0.8; return [cos(a) * 1.02, sin(a) * 1.02 * cos(q), sin(a) * 1.02 * sin(q)]; }), 0.07, { ...jrStyle(k % 2 ? "red" : "silk", k % 2 ? T.red : T.silk), n: 22, m: 5, lw: 0.6 });
    let gb = b.build();
    this.balls = Array.from({ length: 10 }, () => {
      let n = node(this.root);
      addMesh(gb, m.M.body, n);
      n.visible = !1;
      return n;
    });
    // 子蜘蛛: ちいさなてまりに、足がはえる
    let k0 = new Builder(jrStyle("tem", T.mini)),
      k1 = [0, 1].map(() => new Builder(jrStyle("lac", T.tibia)));
    k0.at(0, 0.5, -0.16, -PI / 2, 0, 0).ball(0, 0, 0, 0.44, 0.46, 0.42, { n: 14, m: 24, uv: (u, v) => [u, v] }).off();
    k0.ball(0, 0.4, 0.36, 0.25, 0.23, 0.23, { ...jrStyle("lac", T.lac), n: 10, m: 14, uv: () => [0.3, 0.5] });
    for (let s of [-1, 1]) k0.ball(s * 0.11, 0.45, 0.54, 0.075, 0.085, 0.05, { ...jrStyle("gold", T.eye), b: 2.2, n: 7, m: 10, lw: 0.6, uv: (u, v) => [0.2 + 0.6 * v, 0.5] });
    for (let i = 0; i < 4; i++)
      for (let s of [-1, 1]) {
        let a = 0.55 + i * 0.68,
          x = sin(a) * s,
          z = cos(a);
        k1[(i + (s > 0 ? 1 : 0)) % 2].tube([[x * 0.2, 0.4, z * 0.2 + 0.06], [x * 0.5, 0.78, z * 0.5 + 0.06], [x * 0.82, 0.3, z * 0.8 + 0.06], [x * 0.92, 0, z * 0.9 + 0.06]], [[0.05, 0.05], [0.06, 0.06], [0.045, 0.045], [0, 0]], { n: 10, m: 6, lw: 0.8 });
      }
    let ga = k0.build(),
      gl = k1.map((q) => q.build());
    this.kids = Array.from({ length: 10 }, () => {
      let n = node(this.root),
        B = node(n),
        A = gl.map((q) => { let o = node(n); addMesh(q, m.M.body, o); return o; });
      addMesh(ga, m.M.body, B);
      n.visible = !1;
      return { n, B, A };
    });
    this.wm = new Map();
  }
  line(i, a, b, r, al, red) {
    let o = this.th[i];
    if (!o) return;
    o.n.visible = !0;
    o.n.position.copy(a);
    let l = a.distanceTo(b);
    o.n.lookAt(b);
    o.n.scale.set(r, r, l);
    o.u.uA.value = al;
    o.u.uC2.value.set(red ? "#ff3c68" : "#d8a8d0");
  }
  update(f, b, dt, st, t) {
    let T = (this.uT.value += dt),
      m = this.m,
      on = cur && cur.id === "jorou" && mode !== "title";
    this.root.visible = on;
    if (!on) return;
    // 床
    let W = f.over ? [] : b.d.webs || [];
    for (let w of this.webs) w.use = 0;
    for (let w of W) {
      let o = this.webs.find((q) => q.id === w.id) || this.webs.find((q) => !q.id || !W.some((e) => e.id === q.id));
      if (!o) continue;
      o.id = w.id;
      o.use = 1;
      o.n.visible = !0;
      o.n.position.set(w.x, 0.05 + (w.id % 7) * 0.002, w.z);
      o.n.scale.setScalar(w.r * 1.08);
      o.u.uA.value = 1.1 * smooth(w.t / 12);
      o.u.uB.value = clamp(1 - (w.life - w.t) / 12);
    }
    for (let w of this.webs) w.use || (w.n.visible = !1);
    // 糸
    let n = 0,
      add = (a, c, r, al, red) => this.line(n++, a, c, r, al, red);
    for (let h of f.haz) {
      if (h.kind !== "line" || (h.look !== "silk" && h.look !== "pull")) continue;
      let k = h.t < 0 ? 0 : 1;
      if (h.look === "pull") {
        if (!k) continue;
        let L = min(h.len, 3 + h.t * 4);
        add(jrA.copy(m.mouth), jrB.set(h.x + sin(h.a) * L, 0.9, h.z + cos(h.a) * L), 0.075, 1, 1);
        continue;
      }
      let sweep = !!h.sweep,
        c = clamp(1 + h.t / h.delay),
        y = sweep ? 0.85 : 0.75,
        w = k ? (sweep ? 0.07 + 0.012 * sin(T * 40 + n) : 0.11 * (1 - h.t / (h.act + 1))) : 0.012 + 0.012 * c,
        vib = k && !sweep ? 0.2 * sin(h.t * 2.6) : 0.03 * sin(T * 30 + n);
      // はじめは高い所にうすく見え、下りてきて、ぴんと張る
      let y0 = k ? y : y + 2.6 * (1 - smooth(c * 1.25));
      sweep ? jrA.set(b.x, 1.6, b.z) : jrA.set(h.x, y0, h.z);
      add(jrA, jrB.set(h.x + sin(h.a) * h.len, y0 + vib, h.z + cos(h.a) * h.len), w, k ? 1 : 0.35 + 0.5 * c, 1);
    }
    let mv = b.st === "move" && b.mv,
      d = mv && mv.d;
    if (mv && mv.id === "hiki" && d.h && d.h.t >= 0) {
      // 引きよせる糸と、はずれてたれる糸
      if (d.got && t < d.got + 28) add(jrA.copy(m.mouth), jrB.set(f.p.x, 0.95, f.p.z), 0.07, 1, 1);
      else if (!d.got && d.h.t > d.h.act && t < d.T + d.W + 60) {
        let q = 1 - clamp((t - d.T - d.W - 10) / 50),
          L = 16 * q;
        jrB.set(d.h.x + sin(d.h.a) * L, 0.12, d.h.z + cos(d.h.a) * L);
        jrC.copy(m.mouth).lerp(jrB, 0.45).setY(0.25);
        add(jrA.copy(m.mouth), jrC, 0.05, 1, 1);
        add(jrC, jrB, 0.05, 1, 1);
      }
    }
    if (m.hang > 0.02 && !(b.gone && b.y > 16)) add(jrA.copy(m.spin), jrB.set(m.spin.x, 30, m.spin.z), 0.05, m.hang, 0);
    for (; n < this.th.length; n++) this.th[n].n.visible = !1;
    // 玉と子
    let i = 0,
      j = 0;
    for (let s of f.shots) {
      if (s.own) continue;
      if (s.kind === "silk" && i < this.balls.length) {
        let o = this.balls[i++],
          c = clamp(s.t / (s.L || 100)),
          y = lerp(s.y0 || 1.2, 0.7, c) + 1.5 * sin(PI * c);
        o.visible = !0;
        s.y = y;
        o.position.set(s.x, y, s.z);
        o.rotation.set(T * 7 + s.i, T * 5, 0);
        o.scale.setScalar(s.r * 0.95 * min(1, 0.3 + s.t / 8));
        Rt() < 0.5 && fx.dot({ x: s.x, y, z: s.z, vy: -0.4, r0: 0.1, r1: 0.02, life: 0.5, k: 1, c: "#ffffff" });
        fx.dots.add({ x: s.x, y: 0.06, z: s.z, r0: s.r * 1.4, life: 0.02, c: "#ff5a4a", a: 0.42 });
      } else if (s.kind === "ko" && j < this.kids.length) {
        let o = this.kids[j++],
          h = T * 17 + s.i * 2;
        o.n.visible = !0;
        o.n.position.set(s.x, 0.1 * abs(sin(h)), s.z);
        o.n.rotation.y = atan2(s.vx, s.vz);
        o.n.scale.setScalar(1.12 * min(1, 0.2 + s.t / 12));
        o.B.rotation.set(0.1 * sin(h), 0, 0.12 * cos(h));
        o.A.forEach((q, k) => (q.rotation.y = (k ? 1 : -1) * 0.34 * sin(h)));
        s.y = 0.7;
        fx.dots.add({ x: s.x, y: 0.06, z: s.z, r0: 0.62, life: 0.02, c: "#ff5a4a", a: 0.38 });
      }
    }
    for (; i < this.balls.length; i++) this.balls[i].visible = !1;
    for (; j < this.kids.length; j++) this.kids[j].n.visible = !1;
  }
};
/** 糸くずが舞う */
function silkPuff(x, y, z, n, v = 4, red = 0.3) {
  fx.burst(n, { y }, (o, a) => ({ x, z, vx: sin(a) * v * (0.4 + rnd()), vy: 1.5 + rnd() * 2.5, vz: cos(a) * v * (0.4 + rnd()), dr: 2.4, g: 3, r0: 0.13 + rnd() * 0.08, r1: 0.03, life: 0.7 + rnd() * 0.4, k: 1, vr: 6, c: rnd() < red ? "#ff6a8c" : "#ffffff" }));
}
/** 紫の毒のしずく */
function dripFx(o) {
  fx.str.column(o.x, o.z, o.r * 0.55, "#7a2cb0", "#f0c8ff", 3.2);
  fx.burst(9, { y: 0.3 }, (u, l) => ({ x: o.x + sin(l) * 0.4, z: o.z + cos(l) * 0.4, vx: sin(l) * 4, vy: 3 + rnd() * 4, vz: cos(l) * 4, g: 13, r0: 0.2, r1: 0.1, life: 0.6, k: 9, c: rnd() < 0.5 ? "#b05ce8" : "#e8a8ff" }));
}
