/* 九千坊の術: 水玉・水柱・のび腕の風・大水と浮き葉・皿のしぶき */
var KP_WC = ["#e8fcff", "#a8ecff", "#5cc8f4", "#3c9ce0"],
  kpPick = (L) => L[(Rt() * L.length) | 0],
  /** 水しぶき */
  kpSplash = (x, y, z, n, r, v = 5) => {
    for (let k = 0; k < n; k++) {
      let a = (k / n) * TAU + Rt(),
        q = 0.4 + Rt() * 0.8;
      fx.dot({ x: x + sin(a) * r * 0.4, y, z: z + cos(a) * r * 0.4, vx: sin(a) * v * q * 0.7, vy: v * (0.6 + Rt() * 0.9), vz: cos(a) * v * q * 0.7, g: 14, dr: 0.6, r0: 0.16 + Rt() * 0.2, r1: 0.06, life: 0.6 + Rt() * 0.4, k: k % 4 ? 9 : 6, c: kpPick(KP_WC) });
    }
  },
  kpFire = (q, s, kage) => {
    if (q.look === "funsui") {
      let C = kage ? ["#5c2cc0", "#e0b8ff"] : ["#2c8cd0", "#f0fdff"];
      fx.str.column(q.x, q.z, q.r, C[0], C[1], 5);
      kpSplash(q.x, 0.5, q.z, 12, q.r, 7);
      q.quiet || fx.kick(0.18);
      s.kick(0.4, q.x, q.z);
    } else if (q.look === "nobi") {
      for (let k = 0; k < 18; k++) {
        let l = (k / 18) * q.len;
        fx.dot({ x: q.x + sin(q.a) * l + (Rt() - 0.5) * q.w, y: 0.9 + (Rt() - 0.5) * 0.9, z: q.z + cos(q.a) * l + (Rt() - 0.5) * q.w, vx: sin(q.a) * 16, vz: cos(q.a) * 16, dr: 3, wait: l * 0.004, r0: 0.3, r1: 0.06, life: 0.3, k: 1, c: kage ? "#c88cff" : kpPick(KP_WC) });
      }
      fx.kick(0.3);
      s.kick(0.5, q.x, q.z);
    }
  },
  KappaFx = class {
    constructor(scene, m) {
      this.m = m;
      this.root = node(scene);
      let T = m.T0,
        b = new Builder(kpStyle("water", T.water, { b: 0.55 }));
      b.ball(0, 0, 0, 0.42, 0.42, 0.56, { n: 12, m: 18, f: (x, y, z) => (z < 0 ? 1 + 0.5 * z * z : 1), uv: (u, v, p) => [0.5, clamp(0.62 - p[1] * 1.1)] });
      // つや
      b.ball(0.1, 0.19, 0.22, 0.13, 0.07, 0.15, { ...kpStyle("white", T.white, { b: 1.2 }), n: 6, m: 10, lw: 0 });
      b.ball(-0.12, 0.24, -0.02, 0.05, 0.035, 0.05, { ...kpStyle("white", T.white, { b: 1.2 }), n: 5, m: 8, lw: 0 });
      let g = b.build();
      this.dama = Array.from({ length: 28 }, () => {
        let n = node(this.root);
        addMesh(g, m.M.water, n, { shadow: !1 });
        n.visible = !1;
        return n;
      });
      // 浮き葉
      let l = new Builder({ r: T.leafU, ln: "#0c4440", st: [0.56, 0.72, 0.68] });
      for (let o of [0, 1]) l.surf(44, 8, (u, v) => { let a = u * TAU, r = v * (1 + 0.02 * sin(a * 11)); return [sin(a) * r, 0.1 * v ** 5 + 0.025 * sin(a * 9) * v * v - o * 0.02, cos(a) * r]; }, { wrap: !0, flip: !o, lw: o ? 0 : 1, uv: (u, v) => { let a = u * TAU; return [0.5 + 0.49 * sin(a) * v, 0.5 - 0.49 * cos(a) * v]; } });
      let lg = l.build();
      this.ha = Array.from({ length: 3 }, () => {
        let n = node(this.root);
        addMesh(lg, m.M.tool, n);
        n.visible = !1;
        return n;
      });
      this.S = [];
      // 大水: 土俵をのむ水の面
      this.fu = { uT: { value: 0 }, uA: { value: 0 }, uH: { value: Array.from({ length: 3 }, () => vec()) } };
      let G = new CircleGeometry(14.3, 72);
      G.rotateX(-PI / 2);
      this.umi = new Mesh(
        G,
        shaderMat(
          "varying vec3 vP; void main(){ vP = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }",
          `uniform float uT, uA; uniform vec3 uH[3]; varying vec3 vP; ${GLSL_NOISE} void main(){ vec2 p = vP.xz; float h = 9.0; for (int i = 0; i < 3; i++) if (uH[i].z > 0.0) h = min(h, length(p - uH[i].xy) - uH[i].z); if (h < 0.0) discard;
          float r = length(p), n = fbm(p * 0.35 + vec2(uT * 0.5, uT * 0.3)), edge = 14.3 - uA * 15.6 + (n - 0.5) * 3.0; if (r < edge) discard;
          float w = vn(p * 0.9 + vec2(uT * 1.8, -uT * 1.2) + n * 3.0), w2 = vn(p * 2.4 - vec2(uT * 1.5, uT * 2.2)); vec3 c = mix(vec3(0.07, 0.42, 0.7), vec3(0.2, 0.68, 0.88), smoothstep(0.42, 0.46, w)); c = mix(c, vec3(0.62, 0.93, 1.0), smoothstep(0.62, 0.65, w * 0.6 + w2 * 0.45));
          float f = min(r - edge, h); c = mix(vec3(0.95, 1.0, 1.0), c, smoothstep(0.3, 0.42, f + (w2 - 0.5) * 0.45)); gl_FragColor = vec4(c, 0.86); `,
          this.fu,
          { transparent: !0, depthWrite: !1 },
        ),
      );
      this.umi.position.y = 0.11;
      this.umi.renderOrder = 3;
      this.umi.visible = !1;
      this.root.add(this.umi);
      this.lv = 0;
      this.leaf = { t: 99, P: [] };
    }
    update(f, b, dt, st, t, m) {
      let on = cur && cur.id === "kappa" && mode !== "title";
      this.root.visible = on;
      if (!on) return;
      let T = m.t,
        fr = dt * 60,
        D = b.d,
        i = 0,
        mv = st === "move" && b.mv,
        d = mv && mv.d,
        id = mv ? mv.id : "";
      for (let s of f.shots) {
        if (s.kind !== "mizu" || i >= this.dama.length) continue;
        let o = this.dama[i++],
          y = lerp(s.y0 || 2.4, 1, smooth(s.t / 22)),
          w = 0.12 * sin(T * 18 + s.x);
        o.visible = !0;
        s.y = y;
        o.position.set(s.x, y, s.z);
        o.rotation.y = atan2(s.vx, s.vz);
        o.scale.set(1 + w, 1 - w, 1.05);
        Rt() < 0.3 * fr && fx.dot({ x: s.x + (Rt() - 0.5) * 0.5, y: y + (Rt() - 0.5) * 0.5, z: s.z + (Rt() - 0.5) * 0.5, g: 5, r0: 0.13, r1: 0.04, life: 0.4, k: 9, c: kpPick(KP_WC) });
        fx.dots.add({ x: s.x, y: 0.06, z: s.z, r0: s.r * 1.7, life: 0.02, c: "#ff5a4a", a: 0.42 });
      }
      for (; i < this.dama.length; i++) this.dama[i].visible = !1;
      // 大水
      let q = id === "oomizu" && d.t0 !== undefined ? (t - d.t0) / d.D : -1,
        lv = q < 0 ? 0 : q < 1 ? 0.12 * smooth(q * 3) + 0.2 * clamp((q - 0.3) / 0.6) + (q > 0.92 ? (q - 0.92) * 8.5 : 0) : max(0, 1 - ((q - 1) * d.D) / 16);
      f.over && (lv = 0);
      this.lv = lv > this.lv ? lerp(this.lv, lv, 0.4) : damp(this.lv, lv, 7, dt);
      this.umi.visible = this.lv > 0.01;
      this.fu.uT.value = T;
      this.fu.uA.value = this.lv;
      let L = this.leaf;
      L.t += fr;
      this.ha.forEach((n, k) => {
        let p = L.P[k],
          a = p ? smooth(L.t / 22) * (1 - smooth((L.t - L.D - 12) / 16)) : 0;
        n.visible = a > 0.01 && !f.over;
        this.fu.uH.value[k].set(p ? p[0] : 0, p ? p[1] : 0, n.visible && L.t > 12 ? p[2] * a : 0);
        if (!n.visible) return;
        n.position.set(p[0], 0.05 + 0.03 * sin(T * 4 + k * 2), p[1]);
        n.rotation.set(0.02 * sin(T * 3 + k), k * 2.1, 0.02 * cos(T * 2.6 + k));
        n.scale.setScalar(p[2] * 1.08 * a);
        Rt() < 0.16 * fr && ((this.a = Rt() * TAU), fx.dot({ x: p[0] + sin(this.a) * p[2], y: 0.15, z: p[1] + cos(this.a) * p[2], vy: 1.6 + Rt(), r0: 0.2, r1: 0.04, life: 0.6, k: 5, c: "#d8ffb0" }));
      });
      if (st === "dead" || f.over || b.vis === 0) return;
      let h = m.sara;
      // 皿から、しずくがこぼれる
      (D.sara || 0) > 0 && Rt() < (0.05 + 0.06 * min(4, m.sp || 0)) * fr && ((this.a = Rt() * TAU), fx.dot({ x: h.x + sin(this.a) * 0.6, y: h.y, z: h.z + cos(this.a) * 0.6, vx: sin(this.a) * 0.6, vy: 0.3, vz: cos(this.a) * 0.6, g: 9, r0: 0.09, r1: 0.05, life: 0.6, k: 9, c: kpPick(KP_WC) }));
      // からの皿: ひびわれそうな、あせ
      D.dry && Rt() < 0.12 * fr && fx.dot({ x: h.x + (Rt() - 0.5) * 1.2, y: h.y + 0.1, z: h.z + (Rt() - 0.5) * 1.2, vy: 0.9, r0: 0.16, r1: 0.4, life: 0.7, k: 6, c: "#f0e8d8", a: 0.6 });
      if (id === "buchi" && d.run) {
        fx.dots.add({ x: b.x, y: 0.2, z: b.z, vx: -sin(b.dir) * 3, vy: 1.2, vz: -cos(b.dir) * 3, dr: 2, r0: 0.5, r1: 1, life: 0.45, k: 6, c: "#d8c09c" });
        Rt() < 0.8 * fr && fx.dots.add({ x: h.x, y: h.y, z: h.z, vx: -sin(b.dir) * 5, vy: 1 + Rt() * 2, vz: -cos(b.dir) * 5, g: 8, r0: 0.16, r1: 0.05, life: 0.5, k: 9, c: kpPick(KP_WC) });
      }
      if (id === "koura" && D.spin && t > d.W) {
        for (let k = 0; k < 2; k++) { let a = Rt() * TAU; fx.dot({ x: b.x + sin(a) * 1.7, y: 0.3 + Rt(), z: b.z + cos(a) * 1.7, vx: cos(a) * 9, vy: 0.8, vz: -sin(a) * 9, dr: 3, r0: 0.34, r1: 0.1, life: 0.3, k: k ? 6 : 1, c: k ? "#d8c09c" : kpPick(KP_WC) }); }
        Rt() < 0.12 * fr && fx.ring(b.x, b.z, "#d0f4ff", 2.4, 0.24);
      }
      if (id === "mizu" && t > 8 && t < d.W) {
        let a = Rt() * TAU,
          p = m.mouth;
        fx.dot({ x: p.x + sin(a) * 1.3, y: p.y + (Rt() - 0.5) * 1.2, z: p.z + cos(a) * 1.3, vx: -sin(a) * 3.4, vz: -cos(a) * 3.4, dr: 0, r0: 0.15, r1: 0.05, life: 0.36, k: 9, c: kpPick(KP_WC) });
      }
      // 池の中の影と、泳ぐしぶき
      if (id === "moguri") {
        if (d.fly) for (let k = 0; k < 3; k++) fx.dots.add({ x: b.x + (Rt() - 0.5) * 1.6, y: 0.3 + Rt() * 0.6, z: b.z + (Rt() - 0.5) * 1.6, vx: -sin(d.da) * 4 + (Rt() - 0.5) * 5, vy: 2 + Rt() * 4, vz: -cos(d.da) * 4 + (Rt() - 0.5) * 5, g: 12, r0: 0.3, r1: 0.1, life: 0.55, k: k ? 9 : 6, c: kpPick(KP_WC) });
      }
      if (id === "nobi" && d.sw && t > d.S && t < d.S + 48) {
        let p = m.hands[d.s < 0 ? 0 : 1];
        fx.dots.add({ x: p.x, y: 0.4, z: p.z, vy: 1.4, r0: 0.4, r1: 0.9, life: 0.35, k: 6, c: "#d8c09c" });
        Rt() < 0.7 * fr && fx.dots.add({ x: lerp(b.x, p.x, Rt()), y: 0.9, z: lerp(b.z, p.z, Rt()), vy: 0.6, r0: 0.2, r1: 0.05, life: 0.25, k: 1, c: kpPick(KP_WC) });
      }
      if (id === "kumi" && d.g === 1) {
        // 足もとの土けむりと、あせ
        Rt() < 0.5 * fr && fx.dots.add({ x: b.x + (Rt() - 0.5) * 2, y: 0.15, z: b.z + (Rt() - 0.5) * 2, vx: (Rt() - 0.5) * 3, vy: 0.8, vz: (Rt() - 0.5) * 3, dr: 2, r0: 0.3, r1: 0.7, life: 0.45, k: 6, c: "#d8c09c" });
        Rt() < 0.12 * fr && fx.dot({ x: h.x, y: h.y, z: h.z, vx: (Rt() - 0.5) * 4, vy: 2, vz: (Rt() - 0.5) * 4, g: 9, r0: 0.13, r1: 0.05, life: 0.5, k: 9, c: kpPick(KP_WC) });
        // 押しきりの線: むこうへ押せば勝ち、こちらへ押されると投げられる
        for (let s of [-1, 1])
          for (let k = -4; k <= 4; k++) {
            let e = s * d.R + (s > 0 ? 1.9 : 0),
              x = d.x + sin(d.a) * e + cos(d.a) * k * 0.42,
              z = d.z + cos(d.a) * e - sin(d.a) * k * 0.42;
            hypot(x, z) < 13.6 && fx.dots.add({ x, y: 0.08, z, r0: 0.5, life: 0.02, c: s < 0 ? "#ffd040" : "#ff3c30" });
          }
      }
      if (D.dizzy) {
        let p = m.head3(Je);
        for (let k = 0; k < 5; k++) {
          let a = T * 4.2 + (k / 5) * TAU;
          fx.dots.add({ x: p.x + sin(a) * 1.15, y: p.y + 0.95 + 0.14 * sin(a * 2), z: p.z + cos(a) * 1.15, r0: 0.25, life: 0.02, k: k % 2 ? 6 : 3, vy: 0.3, c: k % 2 ? "#8ce4ff" : "#ffe08a" });
        }
      }
    }
  },
  KP_EV = {
    kpgrunt: () => {},
    shikiri: (i, s) => fx.dust(fight.b.x + sin(fight.b.dir), fight.b.z + cos(fight.b.dir), 6, 0.8, s.dust, 3),
    hakkeyoi: (i, s) => (tell("はっけよい。組みついたら、打ちまくれ", 3), s.pon && s.pon(1)),
    harite: (i, s, m) => {
      let b = fight.b,
        p = m.hands[i.s > 0 ? 1 : 0],
        a = b.dir + i.s * 0.2;
      fx.dot({ x: p.x + sin(a) * 0.5, y: p.y, z: p.z + cos(a) * 0.5, r0: 0.5, r1: 1.7, life: 0.18, k: 2, c: "#e8fff4" });
      for (let k = 0; k < 6; k++) fx.dot({ x: p.x, y: p.y + (Rt() - 0.5) * 0.7, z: p.z, vx: sin(a + (Rt() - 0.5) * 0.7) * 13, vy: (Rt() - 0.5) * 3, vz: cos(a + (Rt() - 0.5) * 0.7) * 13, dr: 3, r0: 0.24, r1: 0.05, life: 0.26, k: 1, c: kpPick(KP_WC) });
      fx.kick(0.13);
    },
    morote: (i, s, m) => {
      let b = fight.b,
        x = b.x + sin(b.dir) * 2.6,
        z = b.z + cos(b.dir) * 2.6;
      fx.kick(0.4);
      for (let k = 0; k < 3; k++) fx.dot({ x: x + sin(b.dir) * k * 0.7, y: 1.5, z: z + cos(b.dir) * k * 0.7, r0: 0.6, r1: 2.4 + k * 0.5, wait: k * 0.04, life: 0.26, k: 2, c: k ? "#8ce4ff" : "#ffffff" });
      kpSplash(x, 1.2, z, 12, 1.2, 6);
      s.kick(0.6, x, z);
    },
    buchi: (i, s) => (fx.kick(0.3), fx.dust(fight.b.x, fight.b.z, 18, 1.3, s.dust, 7)),
    tawara: (i, s) => {
      fx.kick(0.75);
      rumble(160, 0.7);
      fx.dust(i.x, i.z, 22, 1.6, s.dust, 7);
      fx.chips(i.x, i.z, 12, "#ecc878", 6);
      kpSplash(i.x * 1.06, 0.2, i.z * 1.06, 20, 2, 9);
      s.pon && s.pon(1);
    },
    shiko: (i, s) => {
      fx.kick(0.6);
      rumble(120, 0.6);
      fx.dust(i.x, i.z, 24, 1.8, s.dust, 8);
      fx.ring(i.x, i.z, "#fff4d8", 3.6, 0.3);
      kpSplash(i.x, 0.3, i.z, 14, 2, 6);
      s.kick(0.9, i.x, i.z);
      s.pon && s.pon(1.2);
    },
    ooshiko: () => {},
    mizu: (i, s, m) => (kpSplash(m.mouth.x, m.mouth.y - 0.2, m.mouth.z, 8, 0.6, 4), fx.kick(0.1)),
    neko: (i, s, m) => {
      let a = m.hands[0],
        b = m.hands[1],
        x = (a.x + b.x) / 2,
        y = (a.y + b.y) / 2,
        z = (a.z + b.z) / 2;
      fx.spark(x, y, z, 2.4, "#fff4b0");
      for (let k = 0; k < 14; k++) { let q = (k / 14) * TAU; fx.dot({ x, y, z, vx: cos(q) * sin(fight.b.dir + PI / 2) * 15, vy: sin(q) * 15, vz: cos(q) * cos(fight.b.dir + PI / 2) * 15, dr: 2.6, r0: 0.3, r1: 0.05, life: 0.35, k: 1, c: k % 2 ? "#ffffff" : "#ffe070" }); }
      fx.kick(0.3);
      whiteOut = max(whiteOut, 0.2);
    },
    nobi: () => {},
    nagi: (i, s) => fx.kick(0.2),
    koura: (i, s) => fx.dust(fight.b.x, fight.b.z, 10, 1.2, s.dust, 5),
    kan: (i) => {
      let p = fight.p,
        a = atan2(p.x - i.x, p.z - i.z),
        x = i.x + sin(a) * 1.4,
        z = i.z + cos(a) * 1.4;
      fx.spark(x, 1, z, 1.2, "#fff0c0");
      fx.kick(0.16);
    },
    dobon: (i, s) => {
      let r = hypot(i.x, i.z),
        k = r > 15.4 ? 1 : 15.4 / r,
        x = i.x * k,
        z = i.z * k;
      fx.str.column(x, z, i.s ? 1.4 : 2, "#2c8cd0", "#f0fdff", i.s ? 3.4 : 5);
      kpSplash(x, 0.2, z, i.s ? 14 : 26, 2, i.s ? 7 : 10);
      fx.kick(i.s ? 0.15 : 0.35);
      s.kick(0.6, x, z);
    },
    oyogi: (i) => fx.kick(0.25),
    chakuchi: (i, s) => (fx.kick(0.9), rumble(220, 0.9), fx.dust(i.x, i.z, 34, 2.4, s.dust, 10), fx.chips(i.x, i.z, 14, "#c8a880", 8), kpSplash(i.x, 0.3, i.z, 26, 2.6, 9), fx.ring(i.x, i.z, "#e8fcff", 4.4, 0.34), s.kick(1, i.x, i.z), s.pon && s.pon(1.5)),
    spill: (i, s, m) => {
      kpSplash(m.sara.x, m.sara.y, m.sara.z, 10 + 8 * i.n, 0.8, 5);
      m.splash(1 + i.n);
      i.left && tell(["", "皿の水が、あとひと口", "皿の水がこぼれた"][i.left], 1.6);
    },
    refill: (i, s, m) => i.rain || m.splash(2),
    karappo: (i, s, m) => (tell("皿がからになった。いまのうちに打て", 2.6), fx.kick(0.5), (whiteOut = 0.12), rumble(180, 0.7), fx.ring(fight.b.x, fight.b.z, "#8ce4ff", 4, 0.4), s.pon && s.pon(1.3)),
    karaburi: () => tell("組みそこねた", 1.4),
    kumi: (i, s) => (tell("いまだ、打ちまくれ。押し出せ", 2.4), fx.kick(0.4), fx.dust(fight.b.x, fight.b.z, 14, 1.3, s.dust, 6), s.pon && (s.pon(1), s.pon(1), s.pon(1))),
    oshi: (i, s) => {
      let p = fight.p;
      fx.spark(p.x - sin(p.dir) * 0.6, 1, p.z - cos(p.dir) * 0.6, 0.7, "#ffd070");
      fx.dust(p.x, p.z, 4, 0.5, s.dust, 3);
      fx.kick(0.1);
      rumble(30, 0.35);
      i.k % 3 === 0 && s.pon && s.pon(0.7);
    },
    oshidashi: (i, s, m) => {
      tell("押し出し。こよみの勝ち", 2.6);
      fx.kick(1);
      whiteOut = 0.24;
      rumble(320, 1);
      fx.dust(i.x, i.z, 30, 2.2, s.dust, 9);
      fx.spark(i.x, 1.6, i.z, 3, "#fff0c0");
      kpSplash(m.sara.x, m.sara.y, m.sara.z, 40, 1, 8);
      m.splash(4);
      for (let k = 0; k < 30; k++) { let a = Rt() * TAU; fx.dot({ x: i.x + sin(a) * 2, y: 4 + Rt() * 3, z: i.z + cos(a) * 2, vx: sin(a) * 3, vy: 1 + Rt() * 2, vz: cos(a) * 3, g: 2.4, dr: 1, r0: 0.2, r1: 0.14, life: 1.6, k: 3, vr: 3, c: ["#ffb8d0", "#ffffff", "#ffd860", "#8ce4ff"][k % 4] }); }
      s.pon && (s.pon(1.6), s.pon(1.6), s.pon(1.6));
    },
    kpnage: (i, s) => (tell("投げられた", 1.6), fx.kick(0.6), fx.dust(fight.p.x, fight.p.z, 20, 1.6, s.dust, 8)),
    mizuiri: () => tell("水入り。ひと休み", 1.6),
    hasu: (i, s, m) => {
      m.fx.leaf = { t: 0, P: i.P, D: fight.b.mv ? fight.b.mv.d.D : 100 };
      i.k || tell("大水が来る。蓮の葉に乗れ", 2.4);
      for (let [x, z, r] of i.P) (fx.ring(x, z, "#c8ff9c", r * 1.3, 0.6), kpSplash(x, 0.2, z, 10, r, 5));
    },
    oomizu: (i, s) => {
      fx.kick(0.9);
      rumble(260, 0.9);
      whiteOut = 0.12;
      for (let k = 0; k < 30; k++) {
        let a = Rt() * TAU,
          r = sqrt(Rt()) * 13,
          x = sin(a) * r,
          z = cos(a) * r;
        if (i.P.some((q) => hypot(q[0] - x, q[1] - z) < q[2] + 0.7)) continue;
        k % 5 ? kpSplash(x, 0.3, z, 4, 1.4, 9) : fx.str.column(x, z, 1.3, "#2c8cd0", "#f0fdff", 3 + Rt() * 2);
      }
      s.pon && (s.pon(1.4), s.pon(1.4), s.pon(1.4));
    },
    roar: (i, s) => s.pon && (s.pon(1.2), s.pon(1.2), s.pon(1.2)),
    fire0: (i, s) => kpFire(i.q, s),
  };
