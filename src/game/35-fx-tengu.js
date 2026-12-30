/* 大天狗の風: 羽根のつぶて・たつまき・ふる岩・もみじを巻く風 */
var LEAFC = ["#f2542c", "#ffa032", "#d62f34", "#ffc850"],
  leaf = () => LEAFC[(Rt() * 3.4) | 0],
  TenguFx = class {
    constructor(root) {
      this.uT = Ve(0);
      // 羽根: 黒い羽に、橙のふち(よけるための目じるし)
      let g = new tr(1, 1);
      g.rotateX(-PI / 2);
      let mk = (vs, fs, u = {}) => new ShaderMaterial({ ...Wo, side: DoubleSide, uniforms: { uT: this.uT, ...u }, vertexShader: vs, fragmentShader: fs });
      this.plm = mk(
        "varying vec2 v; void main(){ v = position.xz * 2.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
        `uniform float uT; varying vec2 v; ${Ws} void main(){ float y = v.y * 0.5 + 0.5, w = 0.95 * pow(max(y, 0.0), 0.42) * pow(max(0.0, 1.0 - y), 0.5) * 1.1, d = w - abs(v.x), aa = fwidth(d) + 1e-3, A = smoothstep(0.0, aa, d); float b = fract(abs(v.x) * 1.3 - y * 5.0); vec3 c = mix(vec3(0.1, 0.17, 0.42), vec3(0.24, 0.42, 0.78), step(0.6, b)); c = mix(c, vec3(0.75, 0.85, 1.0), smoothstep(0.07, 0.04, abs(v.x))); c = mix(vec3(1.7, 0.62, 0.16), c, smoothstep(0.16, 0.16 + aa, d)); if (A < 0.01) discard; gl_FragColor = vec4(c * A, A);${Vo}`,
      );
      this.pl = Array.from({ length: 48 }, () => {
        let o = new Group(),
          a = new Mesh(g, this.plm),
          b = new Mesh(g, this.plm);
        b.rotation.z = PI / 2;
        for (let m of [a, b]) ((m.renderOrder = 6), (m.frustumCulled = !1), m.scale.set(0.62, 1, 1.75), o.add(m));
        b.scale.x = 0.4;
        o.visible = !1;
        root.add(o);
        return o;
      });
      // たつまき: 上へひらく筒に、筆の帯がまわる
      let c = new CylinderGeometry(1, 1, 1, 28, 14, !0);
      c.translate(0, 0.5, 0);
      this.wh = Array.from({ length: 6 }, () => {
        let o = new Group(),
          ms = [0, 1].map((k) => {
            let u = { uA: Ve(1), uK: Ve(k), uS: Ve(0) },
              m = new Mesh(
                c,
                mk(
                  "uniform float uT, uK, uS; varying vec2 v; varying float vF; void main(){ v = uv; vec3 p = position; float y = p.y, r = mix(0.26, 1.0, pow(y, 1.5)) * (uK > 0.5 ? 1.22 : 0.86); p.xz *= r; p.x += sin(y * 4.0 - uT * 5.0 + uS) * 0.16 * y; p.z += cos(y * 3.4 - uT * 4.3 + uS) * 0.16 * y; vec4 m = modelViewMatrix * vec4(p, 1.0); vec3 n = normalize(normalMatrix * vec3(position.x, 0.0, position.z)); vF = abs(dot(n, normalize(-m.xyz))); gl_Position = projectionMatrix * m; }",
                  `uniform float uT, uA, uK, uS; varying vec2 v; varying float vF; ${Ws} void main(){ float a = v.x * 6.28318, s = v.x * 3.0 + v.y * 2.1 + uT * (2.6 + uK) + uS, n = vn(vec2(cos(a), sin(a)) * 2.0 + vec2(uT * 2.0, v.y * 6.0)), b = abs(fract(s) - 0.5) * 2.0, w = 0.34 + 0.3 * n - 0.12 * uK, d = w - b, aa = fwidth(b) + 1e-3, A = smoothstep(0.0, aa, d) * smoothstep(1.0, 0.86, v.y + 0.12 * n) * smoothstep(0.0, 0.03, v.y); vec3 c = mix(vec3(0.16, 0.42, 0.42), vec3(0.62, 0.9, 0.82), smoothstep(0.06, 0.06 + aa, d)); c = mix(c, vec3(1.12, 1.16, 1.05), smoothstep(0.24, 0.24 + aa, d)); A *= uA * mix(0.95, 0.6, uK) * mix(1.0, 0.75, vF * uK); if (A < 0.01) discard; gl_FragColor = vec4(c * A, A);${Vo}`,
                  u,
                ),
              );
            m.renderOrder = 6 + k;
            m.frustumCulled = !1;
            o.add(m);
            return u;
          });
        o.visible = !1;
        root.add(o);
        return { o, ms };
      });
      // 空からふる岩
      let R = rng(5);
      this.rk = Array.from({ length: 10 }, (_, i) => {
        let g = new SphereGeometry(1, 7, 5),
          P = g.attributes.position;
        for (let k = 0; k < P.count; k++) {
          let q = 0.78 + 0.3 * abs(sin(P.getX(k) * 5.1 + i) * cos(P.getY(k) * 4.3 + i * 2) + 0.3 * sin(P.getZ(k) * 7));
          P.setXYZ(k, P.getX(k) * q, P.getY(k) * q, P.getZ(k) * q);
        }
        let f = g.toNonIndexed ? g.toNonIndexed() : g;
        f.computeVertexNormals();
        let m = new Mesh(f, new LambertMaterial({ color: ["#8a7468", "#9a7f6c", "#7c6c70"][i % 3], emissive: "#6a5248", flatShading: !0 })),
          k = new Mesh(f, new ShaderMaterial({ side: BackSide, vertexShader: "void main(){ gl_Position = projectionMatrix * modelViewMatrix * vec4(position * 1.07, 1.0); }", fragmentShader: "void main(){ gl_FragColor = vec4(0.06, 0.03, 0.06, 1.0); }" }));
        m.add(k);
        m.castShadow = !0;
        m.visible = !1;
        m.frustumCulled = k.frustumCulled = !1;
        root.add(m);
        return m;
      });
    }
    update(f, t, fx) {
      this.uT.value = t;
      let i = 0,
        j = 0,
        k = 0;
      for (let u of f.shots) {
        if (u.own) continue;
        if (u.kind === "plume" && i < this.pl.length) {
          let o = this.pl[i++],
            q = min(1, 0.3 + u.t / 8);
          o.visible = !0;
          o.position.set(u.x, u.y, u.z);
          o.rotation.set(0, atan2(u.vx, u.vz), 0);
          o.rotateZ(t * 9 + (u.i || 0));
          o.scale.setScalar(q * 1.15);
          fx.dots.add({ x: u.x, y: u.y, z: u.z, r0: 0.95 * q, life: 0.02, c: "#ff7a2c", a: 0.34 });
          fx.dots.add({ x: u.x, y: 0.06, z: u.z, r0: 0.5, life: 0.02, c: "#ff5a2a", a: 0.4 });
          Rt() < 0.22 && fx.dots.add({ x: u.x - u.vx * 0.05, y: u.y + (Rt() - 0.5) * 0.3, z: u.z - u.vz * 0.05, vx: u.vx * 0.3, vz: u.vz * 0.3, dr: 2, r0: 0.16, r1: 0.04, life: 0.26, k: 1, c: "#ffc890" });
        } else if (u.kind === "whirl" && j < this.wh.length) {
          let w = this.wh[j++],
            q = min(1, u.t / 14) * min(1, u.life / 18);
          w.o.visible = !0;
          w.o.position.set(u.x, 0, u.z);
          w.o.scale.set(u.r * 1.25 * q, 3.7 * q, u.r * 1.25 * q);
          for (let m of w.ms) ((m.uA.value = min(1, u.t / 10) * min(1, u.life / 14)), (m.uS.value = (u.sd ??= Rt() * 9)));
          fx.dots.add({ x: u.x, y: 0.06, z: u.z, r0: u.r * 1.5, life: 0.02, c: "#ff5a2a", a: 0.3 });
          for (let n = 0; n < 2; n++) {
            let a = Rt() * TAU,
              h = Rt(),
              r = u.r * lerp(0.5, 1.5, h) * q;
            Rt() < 0.5
              ? fx.dots.add({ x: u.x + sin(a) * r, y: h * 3.2, z: u.z + cos(a) * r, vx: cos(a) * 7 + u.vx, vy: 2, vz: -sin(a) * 7 + u.vz, dr: 1.5, r0: 0.14 + Rt() * 0.09, life: 0.5, k: 11, vr: 8, c: leaf() })
              : fx.dots.add({ x: u.x + sin(a) * 0.4, y: 0.12, z: u.z + cos(a) * 0.4, vx: cos(a) * 3, vy: 0.6, vz: -sin(a) * 3, dr: 2, r0: 0.2, r1: 0.5, life: 0.4, k: 6, a: 0.7, c: "#d8c4b0" });
          }
        }
      }
      for (let h of f.haz) {
        if (h.look !== "stone" || h.t >= 0 || k >= this.rk.length || f.over) continue;
        let m = this.rk[k++],
          c = 1 + h.t / h.delay,
          s = h.r * 0.56;
        m.visible = !0;
        m.position.set(h.x + (1 - c * c) * 3, 22 * (1 - c * c) + s * 0.4, h.z + (1 - c * c) * 2);
        m.rotation.set(t * 5 + h.x, t * 3 + h.z, 0);
        m.scale.setScalar(s);
        Rt() < 0.5 && fx.dots.add({ x: m.position.x, y: m.position.y + s, z: m.position.z, vy: 3, r0: 0.3, r1: 0.1, life: 0.3, k: 1, c: "#ffd8a8" });
      }
      for (; i < this.pl.length; i++) this.pl[i].visible = !1;
      for (; j < this.wh.length; j++) this.wh[j].o.visible = !1;
      for (; k < this.rk.length; k++) this.rk[k].visible = !1;
    }
  };
/** 前へ扇にふきぬける風 */
function gustFx(x, z, a, h, R) {
  let all = h > 3;
  for (let i = 0; i < (all ? 6 : 5); i++) {
    let q = all ? (i / 6) * TAU : a + ((i - 2) / 2) * h * 0.82,
      L = R * (0.8 + rnd() * 0.25);
    fx.sl.add(x + sin(q) * 1.2, z + cos(q) * 1.2, x + sin(q) * L, z + cos(q) * L, { w: 1.2, y: 0.7 + rnd() * 1.4, c: "#9ae0cc", life: 0.42 });
  }
  fx.burst(all ? 40 : 54, {}, () => {
    let q = all ? rnd() * TAU : a + (rnd() - 0.5) * 2 * h,
      v = 13 + rnd() * 16,
      r = 0.8 + rnd() * 2.5;
    return rnd() < 0.62
      ? { x: x + sin(q) * r, y: 0.4 + rnd() * 2.4, z: z + cos(q) * r, vx: sin(q) * v, vy: rnd() * 2.6, vz: cos(q) * v, dr: 1.7, g: 1.4, r0: 0.13 + rnd() * 0.12, life: 0.7 + rnd() * 0.7, k: 11, vr: (rnd() - 0.5) * 16, c: leaf(), wait: rnd() * 0.08 }
      : { x: x + sin(q) * r, y: 0.3 + rnd() * 2, z: z + cos(q) * r, vx: sin(q) * v * 1.3, vy: 0.4, vz: cos(q) * v * 1.3, dr: 1.4, r0: 0.34, r1: 0.1, life: 0.34, k: 1, c: "#dcfff0", wait: rnd() * 0.1 };
  });
  for (let i = 0; i < 9; i++) {
    let q = all ? (i / 9) * TAU : a + ((i - 4) / 4) * h * 0.9,
      r = 2 + (i % 3) * 2.6;
    fx.dust(x + sin(q) * r, z + cos(q) * r, 2, 0.4, cur.stage.dust, 3);
  }
}
/** 毎フレームの風: 神隠しの渦、急降下の尾、羽ばたきのもみじ */
function tenguWind(m, b) {
  let mv = b.st === "move" && b.mv,
    d = mv && mv.d;
  if (mv && mv.id === "kamikaze" && b.t > d.A && b.t < d.C) {
    let out = b.t > d.B,
      pw = out ? 1 : clamp((b.t - d.A) / 60);
    for (let i = 0; i < 5; i++) {
      let a = rnd() * TAU,
        r = out ? 2 + rnd() * 6 : 4 + rnd() * 9.5,
        v = (out ? 9 : -5.5) * pw,
        w = out ? 3 : 9 * pw,
        L = rnd() < 0.5;
      fx.dot({ x: sin(a) * r, y: 0.2 + rnd() * (L ? 3 : 1.4), z: cos(a) * r, vx: sin(a) * v + cos(a) * w, vy: 0.5 + rnd(), vz: cos(a) * v - sin(a) * w, dr: 0.4, r0: L ? 0.12 + rnd() * 0.1 : 0.3, r1: L ? 0.12 : 0.08, life: 0.55 + rnd() * 0.4, k: L ? 11 : 1, vr: L ? 9 : 0, c: L ? leaf() : "#c8f4e4" });
    }
    if (!out && rnd() < 0.5) {
      let a = rnd() * TAU,
        r = 0.8 + rnd() * 1.6;
      fx.dot({ x: sin(a) * r, y: 0.1, z: cos(a) * r, vx: cos(a) * 4, vy: 3 + rnd() * 5, vz: -sin(a) * 4, r0: 0.34, r1: 0.7, life: 0.5, k: 6, a: 0.8, c: cur.stage.dust });
    }
  } else if (mv && mv.id === "kakko" && d.run === 2) {
    for (let s of [-1, 1]) {
      let x = b.x + cos(b.dir) * s * 1.9,
        z = b.z - sin(b.dir) * s * 1.9;
      fx.dot({ x, y: 1.6, z, vx: sin(b.dir) * 18, vz: cos(b.dir) * 18, dr: 5, r0: 0.4, r1: 0.05, life: 0.32, k: 1, c: "#d4fff0" });
      fx.dot({ x: x + (rnd() - 0.5), y: 0.2, z: z + (rnd() - 0.5), vx: cos(b.dir) * s * 4, vy: 1.5, vz: -sin(b.dir) * s * 4, r0: 0.24, r1: 0.6, life: 0.45, k: 6, a: 0.8, c: cur.stage.dust });
    }
    fx.dot({ x: b.x, y: 0.5 + rnd() * 2, z: b.z, vx: (rnd() - 0.5) * 6, vy: 2, vz: (rnd() - 0.5) * 6, r0: 0.18, life: 0.8, k: 11, vr: 9, c: leaf() });
  } else if (mv && mv.id === "uchiwa" && b.t > 14 && b.t < 42) {
    let q = m.fanTipAt || m.hands[1],
      a = rnd() * TAU;
    fx.dot({ x: q.x + sin(a) * 1.6, y: q.y - 0.3 + rnd() - 0.5, z: q.z + cos(a) * 1.6, vx: -sin(a) * 4, vz: -cos(a) * 4, dr: 0, r0: 0.24, r1: 0.05, life: 0.34, k: 1, c: "#c8f4e4" });
  }
  // 段が進むと、体から火の粉のようにもみじが散る
  b.phase > 1 && b.vis > 0.5 && rnd() < 0.07 * b.phase && (m.head3(Je), fx.dot({ x: Je.x + (rnd() - 0.5) * 2.4, y: Je.y - rnd() * 2.4, z: Je.z + (rnd() - 0.5) * 2.4, vx: (rnd() - 0.5) * 2, vy: 0.6, vz: (rnd() - 0.5) * 2, g: 0.8, r0: 0.13, life: 1.3, k: 11, vr: 4, fl: 0.8, c: leaf() }));
}
