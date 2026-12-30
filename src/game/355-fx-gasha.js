/* がしゃどくろの術: 骨の針・亡者の手・鬼火・冥府の息 */
var ONIC = ["#1fb07a", "#7dffb4", "#e4ffc0"],
  oniC = () => ONIC[(Rt() * 2.6) | 0],
  /** 地からつき出る骨と手。模型と同じ紙・同じ線でつくる */
  GashaBones = class {
    constructor(scene, m) {
      this.root = node(scene);
      let r = rng(17),
        T = m.T0;
      // 針の列: 7.4m ぶんを一つのかたちに
      let row = [0, 1].map((v) => {
        let b = new Builder(gsStyle("bone", T.bone, { n: 9, m: 8 }));
        for (let k = 0; k < 9; k++) {
          let z = (k + 0.5) * 0.82,
            x = (r() - 0.5) * 0.9 * (k % 2 ? 1 : -1),
            h = 1.25 + r() * 1.1,
            w = 0.16 + r() * 0.08,
            lx = x * 0.45 + (r() - 0.5) * 0.4,
            lz = (r() - 0.35) * 0.7;
          b.tube([[x, -0.5, z], [x + lx * 0.2, h * 0.4, z + lz * 0.25], [x + lx * 0.55, h * 0.78, z + lz * 0.65], [x + lx, h, z + lz]], [[w * 1.2, w], [w * 0.85, w * 0.75], [w * 0.55, w * 0.5], [0, 0]], { r: k % 3 ? T.bone : T.old });
          b.ball(x, 0.02, z, 0.34 + r() * 0.16, 0.16, 0.34, { ...gsStyle("dirt", T.dirt), n: 5, m: 8 });
        }
        return b;
      });
      this.geo = row.map((b) => {
        let n = node(this.root),
          M = addMesh(b, m.M.body, n);
        n.visible = !1;
        return n;
      });
      this.rows = Array.from({ length: 34 }, (_, i) => {
        let n = this.geo[i % 2].clone(!0);
        this.root.add(n);
        n.visible = !1;
        return { n, t: 9 };
      });
      // 亡者の手: ひじから先が、つかみかかる
      let h = new Builder(gsStyle("bone", T.bone));
      gsBone(h, [-0.09, -0.4, 0], [-0.1, 1.15, 0], 0.13, 0.11, T.bone, { n: 9, m: 8 });
      gsBone(h, [0.1, -0.4, 0.03], [0.1, 1.15, 0], 0.11, 0.13, T.old, { n: 9, m: 8 });
      h.ball(0, 1.32, 0, 0.27, 0.2, 0.15, { n: 7, m: 10 });
      for (let k = 0; k < 5; k++) {
        let th = k === 4,
          a = th ? -1.15 : (k - 1.5) * 0.3,
          x = sin(a) * 0.24,
          L = th ? 0.55 : 0.78,
          y0 = 1.4,
          P = [[x, y0, 0], [x + sin(a) * L * 0.55, y0 + cos(a) * L * 0.55, 0.06], [x + sin(a) * L * 0.9, y0 + cos(a) * L * 0.95, 0.24], [x + sin(a) * L * 0.95, y0 + cos(a) * L * 0.98, 0.56]];
        h.tube(P, [[0.09, 0.09], [0.075, 0.075], [0.08, 0.08], [0, 0]], { n: 13, m: 8, r: k % 2 ? T.old : T.bone });
      }
      for (let k = 0; k < 7; k++) h.ball(sin(k * 0.9) * 0.5, 0.02, cos(k * 0.9) * 0.5, 0.28, 0.15, 0.26, { ...gsStyle("dirt", T.dirt), n: 5, m: 8 });
      let hn = node(this.root);
      addMesh(h, m.M.body, hn);
      hn.visible = !1;
      this.hd = Array.from({ length: 5 }, (_, i) => {
        let g = node(this.root),
          A = Array.from({ length: 3 }, (_, k) => {
            let n = hn.clone(!0);
            n.visible = !0;
            g.add(n);
            return n;
          });
        g.visible = !1;
        return { g, A, t: 9 };
      });
      this.hk = 0;
      this.rk = 0;
    }
    row(o) {
      for (let k = 0; k < 3; k++) {
        let d = 1.2 + k * 7.5,
          x = o.x + sin(o.a) * d,
          z = o.z + cos(o.a) * d;
        if (hypot(x + sin(o.a) * 3, z + cos(o.a) * 3) > 14.5) continue;
        let q = this.rows[this.rk++ % this.rows.length];
        q.t = -k * 0.035;
        q.n.position.set(x, 0, z);
        q.n.rotation.y = o.a;
      }
    }
    grab(o) {
      let q = this.hd[this.hk++ % this.hd.length];
      q.t = 0;
      q.g.position.set(o.x, 0, o.z);
      q.A.forEach((n, k) => {
        let a = (k / 3) * TAU + o.x * 3;
        n.position.set(sin(a) * 0.62, 0, cos(a) * 0.62);
        n.rotation.set(-0.12, a + PI, 0, "YXZ");
      });
    }
    clear() {
      for (let q of [...this.rows, ...this.hd]) q.t = 9;
    }
    update(dt) {
      let pop = (t, h) => (t < 0 ? 0 : t < 0.06 ? 1.18 * smooth(t / 0.06) : t < 0.12 ? 1.18 - 0.18 * ((t - 0.06) / 0.06) : t < h ? 1 : max(0, 1 - ((t - h) / 0.25) ** 2));
      for (let q of this.rows) {
        q.t += dt;
        let s = pop(q.t, 0.34);
        q.n.visible = s > 0.01;
        q.n.visible && q.n.scale.set(1, s, 1);
      }
      for (let q of this.hd) {
        q.t += dt;
        let s = pop(q.t, 0.42);
        q.g.visible = s > 0.01;
        if (q.g.visible) {
          q.g.scale.set(1, s, 1);
          q.A.forEach((n, k) => (n.rotation.x = -0.3 + 0.62 * smooth((q.t - 0.04) / 0.1) + 0.05 * sin(q.t * 40 + k * 2)));
        }
      }
    }
  },
  /** 鬼火。炎の中に、されこうべの顔がうかぶ */
  GashaFx = class {
    constructor(root) {
      this.uT = Ve(0);
      let g = new tr(1, 1);
      this.oni = Array.from({ length: 14 }, () => {
        let u = { uT: this.uT, uS: Ve(0), uB: Ve(0) },
          m = new Mesh(
            g,
            new ShaderMaterial({
              ...Wo,
              uniforms: u,
              vertexShader: "varying vec2 v; void main(){ v = position.xy * 2.0; vec4 m = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0); float s = length(modelMatrix[0].xyz); m.xy += position.xy * s; gl_Position = projectionMatrix * m; }",
              fragmentShader: `uniform float uT, uS, uB; varying vec2 v; ${Ws}
              float e2(vec2 p, vec2 r){ return (length(p / r) - 1.0) * min(r.x, r.y); }
              void main(){ vec2 p = v * 1.25; float n = vn(vec2(p.x * 2.4 + uS, p.y * 1.7 - uT * 3.4)), n2 = vn(vec2(p.x * 4.6 - uS, p.y * 3.4 - uT * 5.2));
                float up = max(p.y + 0.1, 0.0), w = 0.66 - 0.52 * up * up - 0.06 * up + (n - 0.5) * 0.5 * (0.35 + up);
                float d = p.y < -0.1 ? 0.62 + (n - 0.5) * 0.1 - length(p + vec2(0.0, 0.1)) : w - abs(p.x + (n2 - 0.5) * 0.4 * up);
                float aa = fwidth(d) + 1e-3, A = smoothstep(0.0, aa, d); if (A < 0.01) discard;
                vec3 c0 = mix(vec3(0.03, 0.42, 0.3), vec3(0.62, 0.2, 0.03), uB), c1 = mix(vec3(0.2, 0.95, 0.6), vec3(1.2, 0.6, 0.12), uB), c2 = mix(vec3(0.86, 1.2, 0.72), vec3(1.3, 1.1, 0.6), uB);
                vec3 c = mix(c0, c1, smoothstep(0.1, 0.1 + aa, d)); 
                vec2 q = p + vec2(0.0, 0.12); float sk = min(e2(q, vec2(0.42, 0.38)), e2(q + vec2(0.0, 0.3), vec2(0.25, 0.2)));
                float sa = fwidth(sk) + 1e-3; c = mix(c, c2, smoothstep(sa, 0.0, sk));
                float ey = min(e2(q - vec2(0.17, 0.0), vec2(0.115, 0.13)), e2(q + vec2(0.17, 0.0), vec2(0.115, 0.13))); ey = min(ey, e2(q + vec2(0.0, 0.17), vec2(0.04, 0.06)));
                ey = min(ey, max(abs(q.y + 0.36) - 0.045, abs(q.x) - 0.16) + 0.02 * step(0.5, fract(q.x * 9.0)));
                c = mix(c, vec3(0.02, 0.1, 0.09), smoothstep(sa, 0.0, ey)); gl_FragColor = vec4(c, A);${Vo}`,
            }),
          );
        m.visible = !1;
        m.frustumCulled = !1;
        m.renderOrder = 6;
        root.add(m);
        return { m, u };
      });
    }
    update(f, t, fx) {
      this.uT.value = t;
      let i = 0;
      for (let u of f.shots) {
        if (u.kind !== "oni" || i >= this.oni.length) continue;
        let o = this.oni[i++],
          q = min(1, 0.35 + u.t / 14),
          k = clamp(u.t / 26),
          y = lerp(u.y0 || u.y, u.y, smooth(k)) + 0.14 * sin(t * 5 + (u.i || 0) * 2);
        o.m.visible = !0;
        o.m.position.set(u.x, y, u.z);
        o.m.scale.setScalar(u.r * 3.5 * q);
        o.u.uS.value = (u.i || 0) * 2.7;
        o.u.uB.value = u.own ? 1 : 0;
        let c = u.own ? "#ffa040" : "#38f0a0";
        fx.dots.add({ x: u.x, y, z: u.z, r0: u.r * 3.2 * q, life: 0.02, c, a: 0.34 });
        fx.dots.add({ x: u.x, y: 0.06, z: u.z, r0: u.r * 1.6, life: 0.02, c: u.own ? c : "#ff5a4a", a: 0.42 });
        Rt() < 0.32 && fx.dots.add({ x: u.x + (Rt() - 0.5) * 0.5, y: y + 0.1, z: u.z + (Rt() - 0.5) * 0.5, vx: u.vx * 0.1, vy: 1.2, vz: u.vz * 0.1, r0: 0.34, r1: 0.04, life: 0.45, k: 4, c: u.own ? "#ffb060" : oniC() });
      }
      for (; i < this.oni.length; i++) this.oni[i].m.visible = !1;
    }
  };
/** 大きな手が落ちた所 */
function palmFx(i) {
  let s = cur.stage;
  if (i.soft) {
    fx.dust(i.x, i.z, 5, 0.8, s.dust, 2.4);
    fx.kick(0.06);
    return;
  }
  fx.kick(i.big ? 0.6 : 0.3);
  fx.dust(i.x, i.z, i.big ? 26 : 12, 1.5, s.dust, i.big ? 7 : 4);
  fx.chips(i.x, i.z, i.big ? 14 : 5, "#7c5c58", 6);
  i.big && (fx.ring(i.x, i.z, "#fff0d0", 4.4, 0.4), petalPuff(i.x, i.z, 12, 5));
  s.kick(i.big ? 0.9 : 0.4, i.x, i.z);
}
function petalPuff(x, z, n, v) {
  fx.burst(n, {}, () => {
    let a = rnd() * TAU,
      q = v * (0.4 + rnd() * 0.8);
    return { x: x + sin(a), y: 0.2 + rnd() * 0.6, z: z + cos(a), vx: sin(a) * q, vy: 2 + rnd() * 4, vz: cos(a) * q, dr: 1.4, g: 2.4, r0: 0.11 + rnd() * 0.07, life: 1.1 + rnd() * 0.6, k: 3, vr: (rnd() - 0.5) * 10, c: rnd() < 0.7 ? "#e02c40" : "#ff7a68" };
  });
}
/** 毎フレーム: 目と胸の火、冥府の息 */
function gashaAura(m, b) {
  let mv = b.st === "move" && b.mv,
    d = mv && mv.d;
  if (b.st === "dead" || (b.d.sink || 0) > 0.6) return;
  // 目の火が尾をひく
  for (let n of m.eyes) {
    n.getWorldPosition(Je);
    fx.dot({ x: Je.x, y: Je.y + 0.08, z: Je.z, vy: 0.5, dr: 0, r0: 0.5, r1: 0.42, life: 0.034, k: 10, sd: 0.3, c: "#8effc0" });
    fx.dot({ x: Je.x, y: Je.y, z: Je.z, r0: 0.9, life: 0.02, c: "#38f0a0", a: 0.3 });
    rnd() < 0.25 && fx.dot({ x: Je.x, y: Je.y + 0.15, z: Je.z, vy: 1.1 + rnd(), vx: (rnd() - 0.5) * 0.5, vz: (rnd() - 0.5) * 0.5, r0: 0.28, r1: 0.03, life: 0.5, k: 4, c: oniC() });
  }
  let h = m.heart,
    hot = b.st === "down" ? 1.5 : 1;
  fx.dot({ x: h.x, y: h.y + 0.3, z: h.z, vy: 0.2, dr: 0, r0: 1.7 * hot, r1: 1.6 * hot, life: 0.034, k: 10, sd: 0.6, c: "#7dffb4" });
  fx.dot({ x: h.x, y: h.y, z: h.z, r0: 2.6 * hot, life: 0.02, c: "#2ce89a", a: 0.34 });
  rnd() < 0.35 && fx.dot({ x: h.x + (rnd() - 0.5) * 1.4, y: h.y + rnd() * 0.5, z: h.z + (rnd() - 0.5) * 1.2, vy: 1.4 + rnd() * 1.4, r0: 0.42, r1: 0.04, life: 0.8, k: 4, c: oniC() });
  if (mv && mv.id === "ibuki") {
    let q = m.mouth;
    if (b.t > d.A && b.t < d.B) {
      let c = (b.t - d.A) / (d.B - d.A);
      for (let k = 0; k < 3; k++) {
        let a = b.dir + (rnd() - 0.5) * 2.4,
          r = 5 + rnd() * 9,
          x = q.x + sin(a) * r,
          z = q.z + cos(a) * r,
          y = rnd() * 3,
          L = 0.6;
        fx.dot({ x, y, z, vx: (q.x - x) / L, vy: (q.y - y) / L, vz: (q.z - z) / L, dr: 0, r0: 0.3, r1: 0.06, life: L * 0.92, k: rnd() < 0.3 ? 3 : 1, c: rnd() < 0.3 ? "#e02c40" : "#a8ffd0" });
      }
      fx.dot({ x: q.x, y: q.y, z: q.z, r0: 0.6 + 2.4 * c, life: 0.03, k: 10, sd: 0.2, c: "#a8ffc8" });
      fx.dot({ x: q.x, y: q.y, z: q.z, r0: 1 + 3.4 * c, life: 0.02, c: "#38f0a0", a: 0.4 });
      // 安全なあごの下をしめす、あわい光
      let [x, z] = gsW(b, 0, 4.4);
      b.t % 26 < 1 && fx.ring(x, z, "#9affe0", 3.2, 0.7);
      rnd() < 0.4 && fx.dot({ x: x + (rnd() - 0.5) * 5, y: 0.1, z: z + (rnd() - 0.5) * 4, vy: 1.2, r0: 0.09, life: 0.9, k: 1, c: "#c8fff0" });
    } else if (b.t >= d.B && b.t < d.E) {
      for (let k = 0; k < 9; k++) {
        let a = b.dir + (rnd() - 0.5) * 1.7,
          v = 17 + rnd() * 12,
          L = 0.6 + rnd() * 0.35;
        fx.dot({ x: q.x, y: q.y, z: q.z, vx: sin(a) * v, vy: (-q.y + rnd() * 1.6) / 0.42, vz: cos(a) * v, dr: 1.2, g: -8, r0: 0.7, r1: 2.6 + rnd(), life: L, k: 4, c: oniC() });
      }
      fx.dot({ x: q.x, y: q.y, z: q.z, r0: 3.2, life: 0.03, c: "#d8ffd0", a: 0.8 });
      b.t % 5 < 1 && fx.kick(0.3);
    }
  }
  b.phase > 1 && rnd() < 0.1 * b.phase && fx.dot({ x: b.x + (rnd() - 0.5) * 6, y: 0.2, z: b.z + (rnd() - 0.5) * 6, vy: 1.4 + rnd(), r0: 0.34, r1: 0.03, life: 1.2, k: 4, c: oniC() });
}
