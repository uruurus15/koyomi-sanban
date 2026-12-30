/* 隠神刑部の術: どろん・小判と木の葉・煙の輪・腹つづみの音の波 */
var TN_SMK = ["#fff4e4", "#e8dcf0", "#d4c4e4", "#ffe4c0"],
  TN_LF = ["#8cd84a", "#5cb83c", "#c8f070", "#f0b83c"],
  TN_LFK = ["#b04cff", "#7a2ce0", "#e0a0ff", "#5c1cb0"],
  tnPick = (L) => L[(Rt() * L.length) | 0],
  /** 煙のかたまり */
  tnPuff = (x, y, z, n, r, v = 4, C = TN_SMK) => {
    for (let k = 0; k < n; k++) {
      let a = (k / n) * TAU + Rt(),
        q = 0.4 + Rt() * 0.8;
      fx.dot({ x: x + sin(a) * r * 0.35, y: y + Rt() * r * 0.8, z: z + cos(a) * r * 0.35, vx: sin(a) * v * q, vy: 0.6 + Rt() * v * 0.5, vz: cos(a) * v * q, dr: 3.4, r0: r * (0.3 + Rt() * 0.2), r1: r * (0.5 + Rt() * 0.4), life: 0.5 + Rt() * 0.4, k: 6, c: tnPick(C) });
    }
  },
  /** 木の葉が舞う */
  tnLeaves = (x, y, z, n, v = 5, C = TN_LF) => {
    for (let k = 0; k < n; k++) {
      let a = Rt() * TAU,
        q = v * (0.4 + Rt() * 0.8);
      fx.dot({ x, y, z, vx: sin(a) * q, vy: 2 + Rt() * v * 0.8, vz: cos(a) * q, g: 7, dr: 1.6, r0: 0.2 + Rt() * 0.12, r1: 0.1, life: 0.7 + Rt() * 0.4, k: 9, c: tnPick(C) });
    }
  },
  tnFire = (q, s, kage) => {
    if (q.look === "koban") {
      let C = kage ? TN_LFK : ["#ffb84a", "#f07c30", "#ffe08a"];
      tnPuff(q.x, 0.3, q.z, 4, 1.1, 4, kage ? ["#c88cff", "#8c4ce0"] : ["#ffe8c0", "#ffc070"]);
      tnLeaves(q.x, 0.5, q.z, 9, 6, C);
      fx.ring(q.x, q.z, C[0], q.r, 0.26);
      q.quiet || fx.kick(0.14);
    } else if (q.look === "konoha") {
      let C = kage ? TN_LFK : TN_LF;
      for (let k = 0; k < 16; k++) {
        let l = Rt() * 13,
          w = (Rt() - 0.5) * q.w;
        fx.dot({ x: q.x + sin(q.a) * l + cos(q.a) * w, y: 0.3 + Rt() * 1.4, z: q.z + cos(q.a) * l - sin(q.a) * w, vx: sin(q.a) * 17, vy: 0.6 + Rt() * 1.6, vz: cos(q.a) * 17, dr: 1.2, wait: l * 0.006, r0: 0.26 + Rt() * 0.14, r1: 0.12, life: 0.45 + Rt() * 0.2, k: 9, c: tnPick(C) });
      }
      q.quiet || (fx.kick(0.26), fx.ring(q.x, q.z, C[0], 4, 0.3));
    } else if (q.look === "kemuri") {
      tnPuff(q.x, 0.5, q.z, 14, 1.9, 6);
      fx.ring(q.x, q.z, "#e8dcf0", q.r * 1.2, 0.3);
      fx.kick(0.2);
    } else if (q.look === "hidama") {
      for (let k = 0; k < 34; k++) {
        let l = (k / 34) * q.len;
        fx.dot({ x: q.x + sin(q.a) * l + (Rt() - 0.5) * q.w * 0.7, y: 0.6 + Rt() * 0.9, z: q.z + cos(q.a) * l + (Rt() - 0.5) * q.w * 0.7, vx: sin(q.a) * 9, vy: 1 + Rt() * 2.4, vz: cos(q.a) * 9, dr: 2, wait: l * 0.006, r0: 0.5 + Rt() * 0.4, r1: 0.08, life: 0.4 + Rt() * 0.16, k: 4, c: STFIRE[(Rt() * 3.6) | 0] });
      }
      fx.kick(0.35);
      fx.flash(q.x + sin(q.a) * 3, 1.4, q.z + cos(q.a) * 3, 0.5, "#ffa050");
      s.kick(0.5, q.x, q.z);
    } else if (q.look === "tobikakari") tnPuff(q.x, 0.3, q.z, 5, 1.2, 5, ["#d0b48c", "#e8d4a8"]);
  },
  TanukiFx = class {
    constructor(scene, m) {
      this.m = m;
      this.root = node(scene);
      let T = m.T0;
      // 煙の輪
      let b = new Builder(tnStyle("smoke", T.smoke, { b: 0.35 }));
      b.tube(
        Array.from({ length: 33 }, (_, k) => [sin((k / 32) * TAU) * 0.72, cos((k / 32) * TAU) * 0.72, 0]),
        (v) => { let q = 0.25 + 0.07 * abs(sin(v * TAU * 4.5)); return [q, q]; },
        { n: 72, m: 14, uv: (u, v) => [0.5, 0.5 + 0.5 * sin(u * TAU)] },
      );
      let g = b.build();
      this.wa = Array.from({ length: 8 }, () => {
        let n = node(this.root),
          q = node(n);
        addMesh(g, m.M.tool, q);
        n.visible = !1;
        n.q = q;
        return n;
      });
      // 小判と、枯れ葉
      let c = new Builder(tnStyle("gold", T.koban));
      c.surf(26, 4, (u, v) => {
        let a = u * TAU,
          r = [0, 1, 1.03, 1, 0][Math.round(v * 4)],
          h = [0.035, 0.035, 0, -0.035, -0.035][Math.round(v * 4)];
        return [sin(a) * r * 0.3, h, cos(a) * r * 0.46];
      }, { wrap: !0, flip: !0, uv: (u, v) => { let a = u * TAU, r = v < 0.1 || v > 0.9 ? 0 : 1; return [0.5 + 0.5 * sin(a) * r, 0.5 - 0.5 * cos(a) * r]; } });
      this.kg = c.build();
      this.NC = 16;
      this.ct = new Tl(this.kg, m.M.tool.t, this.NC);
      this.cl = new Tl(this.kg, m.M.tool.l, this.NC);
      this.lt = new Tl(m.leafB, m.M.tool.t, this.NC);
      this.ll = new Tl(m.leafB, m.M.tool.l, this.NC);
      for (let q of [this.ct, this.cl, this.lt, this.ll]) ((q.frustumCulled = !1), (q.count = 0), this.root.add(q));
      this.ct.castShadow = !0;
      this.coin = node(this.root);
      addMesh(this.kg, m.M.tool, this.coin);
      this.coin.visible = !1;
      this.C = [];
      this.L = [];
    }
    /** 小判をまく。d は、はじけるまで */
    toss(i) {
      let h = this.m.hands[1];
      this.C = i.P.map(([x, z], k) => ({ x, z, k, t: 0, X: 62 + k * 7, x0: h.x, y0: h.y, z0: h.z, s: Rt() * 6 }));
      this.R = { x: i.cx, z: i.cz, x0: h.x, y0: h.y, z0: h.z };
    }
    update(f, b, dt, st, t, m) {
      let on = cur && cur.id === "tanuki" && mode !== "title";
      this.root.visible = on;
      if (!on) return;
      let T = m.t,
        fr = dt * 60,
        D = b.d,
        i = 0;
      // 煙の輪
      for (let s of f.shots) {
        if (s.kind !== "kemuri" || i >= this.wa.length) continue;
        let o = this.wa[i++],
          app = smooth(s.t / 12),
          y = s.own ? 1.3 : lerp(s.y0 || 2.6, 1.15, smooth(s.t / 26));
        o.visible = !0;
        s.y = y;
        o.position.set(s.x, y, s.z);
        o.rotation.y = atan2(s.vx, s.vz);
        o.q.rotation.z += 0.04 * fr;
        let w = 0.06 * sin(T * 7 + s.i);
        o.scale.set((0.5 + 0.5 * app) * (1 + w), (0.5 + 0.5 * app) * (1 - w), 0.9);
        Rt() < 0.4 * fr && fx.dot({ x: s.x + (Rt() - 0.5), y: y + (Rt() - 0.5), z: s.z + (Rt() - 0.5), vy: 0.4, r0: 0.3, r1: 0.12, life: 0.5, k: 6, c: s.own ? "#9ad8ff" : tnPick(TN_SMK) });
        fx.dots.add({ x: s.x, y: 0.06, z: s.z, r0: s.r * 1.5, life: 0.02, c: s.own ? "#ffd060" : "#ff5a4a", a: 0.4 });
      }
      for (; i < this.wa.length; i++) this.wa[i].visible = !1;
      // 小判: 飛んで、落ちて、ふるえて、葉にもどる
      let nc = 0,
        nl = 0;
      this.C = this.C.filter((q) => (q.t += fr) < q.X && !f.over);
      for (let q of this.C) {
        let u = clamp(q.t / (22 + q.k)),
          y = lerp(q.y0, 0.09, u) + 3.4 * sin(PI * u) * (1 - u * 0.4),
          left = q.X - q.t,
          sh = left < 26 ? 0.1 * sin(T * 60 + q.k) * (1 - left / 26) : 0;
        hoEu.set(u < 1 ? T * 14 + q.k : sh, q.s, u < 1 ? T * 9 : sh);
        hoM4.compose(hoV.set(lerp(q.x0, q.x, u), y + (left < 14 ? (14 - left) * 0.05 : 0), lerp(q.z0, q.z, u)), hoR.setFromEuler(hoEu), hoS.setScalar(left < 14 ? 1.3 : 1.25));
        if (left < 14) {
          hoEu.set(-PI / 2 + sh * 3, q.s, 0);
          hoM4.compose(hoV, hoR.setFromEuler(hoEu), hoS.setScalar(1.15));
          this.lt.setMatrixAt(nl, hoM4);
          this.ll.setMatrixAt(nl++, hoM4);
          left > 13 - fr && fx.dot({ x: q.x, y: 0.4, z: q.z, r0: 0.5, r1: 0.8, life: 0.25, k: 6, c: "#fff4e4" });
        } else {
          this.ct.setMatrixAt(nc, hoM4);
          this.cl.setMatrixAt(nc++, hoM4);
        }
      }
      this.ct.count = this.cl.count = nc;
      this.lt.count = this.ll.count = nl;
      for (let q of [this.ct, this.cl, this.lt, this.ll]) q.instanceMatrix.needsUpdate = !0;
      // 本物の小判。きらきらと立ってまわる
      let c = D.coin;
      this.coin.visible = !!c;
      if (c) {
        let u = clamp(c.t / 34),
          R = this.R || { x0: b.x, y0: 3, z0: b.z };
        this.coin.position.set(lerp(R.x0, c.x, u), lerp(R.y0, 0.9, u) + 4 * sin(PI * u) * (1 - u * 0.4) + (u < 1 ? 0 : 0.12 * sin(T * 3)), lerp(R.z0, c.z, u));
        this.coin.rotation.set(PI / 2, 0, 0);
        this.coin.rotation.order = "YXZ";
        this.coin.rotation.y = T * 3;
        this.coin.scale.setScalar((c.t > 270 && (T * 9) % 1 < 0.4 ? 0.6 : 1.35) * 1.1);
        u >= 1 && Rt() < 0.2 * fr && fx.dot({ x: c.x + (Rt() - 0.5) * 0.9, y: 0.6 + Rt(), z: c.z + (Rt() - 0.5) * 0.9, vy: 0.5, r0: 0.3, r1: 0.05, life: 0.35, k: 5, c: "#fff0a0" });
        fx.dots.add({ x: c.x, y: 0.06, z: c.z, r0: 1.3, life: 0.02, c: "#ffd860", a: 0.45 });
      }
      if (st === "dead" || f.over || b.vis === 0) return;
      let mv = st === "move" && b.mv,
        d = mv && mv.d,
        id = mv ? mv.id : "",
        k0 = m.hands[0];
      // 煙管の煙
      if (!D.form) Rt() < 0.16 * fr && fx.dot({ x: k0.x, y: k0.y + 0.1, z: k0.z, vx: (Rt() - 0.5) * 0.4, vy: 0.8 + Rt() * 0.4, vz: (Rt() - 0.5) * 0.4, dr: 0.4, r0: 0.09, r1: 0.28 + Rt() * 0.14, life: 1.1, k: 6, c: tnPick(TN_SMK), a: 0.8 });
      if ((id === "kiseru" && t < d.E - d.P + 60) || id === "kemuri") fx.dots.add({ x: k0.x, y: k0.y, z: k0.z, r0: 0.55, life: 0.02, c: "#ff8a3c", a: 0.7 });
      // 火皿に火をためる
      if ((id === "kiseru" && d.poke && t > d.K - 34 && t < d.K) || (id === "koban" && t > 92 && t < 130)) Rt() < 0.8 * fr && fx.dot({ x: k0.x, y: k0.y, z: k0.z, vy: 1, r0: 0.4, r1: 0.1, life: 0.3, k: 4, c: STFIRE[(Rt() * 3) | 0] });
      if (id === "kemuri" && t > 10 && t < d.W) {
        let a = Rt() * TAU,
          p = m.mouth;
        fx.dot({ x: p.x + sin(a) * 1.2, y: p.y + (Rt() - 0.5), z: p.z + cos(a) * 1.2, vx: -sin(a) * 3, vz: -cos(a) * 3, dr: 0, r0: 0.16, r1: 0.05, life: 0.36, k: 6, c: "#e8dcf0" });
      }
      // 転がる釜: 土けむりと火花
      if (id === "okama" && t < d.E && d.k >= 0) {
        let q = t - d.W - d.k * d.P;
        if (q > 20 && q < 40) {
          fx.dots.add({ x: b.x, y: 0.3, z: b.z, vx: -sin(d.a) * 3, vy: 1.4, vz: -cos(d.a) * 3, dr: 2, r0: 0.5, r1: 1, life: 0.5, k: 6, c: "#d0b48c" });
          Rt() < 0.7 * fr && fx.dots.add({ x: b.x, y: 0.1, z: b.z, vx: -sin(d.a) * 7 + (Rt() - 0.5) * 6, vy: 2 + Rt() * 3, vz: -cos(d.a) * 7 + (Rt() - 0.5) * 6, g: 9, r0: 0.16, r1: 0.04, life: 0.4, k: 1, c: "#ffc060" });
        } else if (q > 0 && q <= 20) Rt() < 0.6 * fr && fx.dots.add({ x: b.x - sin(d.a), y: 0.2, z: b.z - cos(d.a), vx: -sin(d.a) * 5, vy: 1, vz: -cos(d.a) * 5, dr: 2, r0: 0.3, r1: 0.7, life: 0.4, k: 6, c: "#d0b48c" });
        // 湯気
        Rt() < 0.3 * fr && fx.dot({ x: b.x, y: 2.3, z: b.z, vy: 2, r0: 0.2, r1: 0.5, life: 0.6, k: 6, c: "#ffffff", a: 0.8 });
      }
      // 大化けのまわりを、煙がはう
      D.big > 0.3 && Rt() < 0.3 * fr && ((this.a = Rt() * TAU), fx.dot({ x: b.x + sin(this.a) * 2.6, y: 0.3, z: b.z + cos(this.a) * 2.6, vx: sin(this.a) * 2, vy: 0.5, vz: cos(this.a) * 2, dr: 1.5, r0: 0.5, r1: 1.1, life: 0.8, k: 6, c: tnPick(TN_SMK), a: 0.85 }));
      // 目をまわす星と、木の葉
      if (D.dizzy) {
        let h = m.head3(Je),
          s = 1 + 0.8 * m.big;
        for (let k = 0; k < 5; k++) {
          let a = T * 4.2 + (k / 5) * TAU;
          fx.dots.add({ x: h.x + sin(a) * 1.2 * s, y: h.y + 0.95 * s + 0.14 * sin(a * 2), z: h.z + cos(a) * 1.2 * s, r0: 0.25, life: 0.02, k: k % 2 ? 9 : 3, vy: 0.3, c: k % 2 ? "#8cd84a" : "#ffe08a" });
        }
      }
    }
  },
  /** できごとごとの、見た目 */
  TN_EV = {
    doron: (i, s) => {
      let y = (i.y || 0) + 0.3;
      tnPuff(i.x, y, i.z, i.r > 4 ? 34 : 18, i.r * 0.9, i.r * 2.6);
      tnLeaves(i.x, y + 1, i.z, i.quiet ? 4 : 10, 5 + i.r, i.fake ? ["#c87430", "#8c4424", "#f0b860"] : TN_LF);
      fx.dot({ x: i.x, y: y + 1.2, z: i.z, r0: i.r * 0.5, r1: i.r * 1.35, life: 0.16, k: 7, a: 0.8, c: "#ffd88c" });
      fx.ring(i.x, i.z, "#fff0d0", i.r * 1.3, 0.3);
      i.quiet || fx.kick(i.r > 4 ? 0.5 : 0.22);
    },
    tngrunt: (i) => i.big && fx.kick(0.3),
    tnswing: (i, s) => {
      let b = fight.b,
        S = i.o ? 1 : i.k % 2 ? -1 : 1;
      for (let k = 0; k < 16; k++) {
        let a = b.dir + (i.o ? PI : 0) + S * (1.2 - (k / 15) * 2.4),
          r = 3.2 + Rt() * 2;
        fx.dot({ x: b.x + sin(a) * r, y: 0.5 + Rt() * 1.2, z: b.z + cos(a) * r, vx: -S * cos(a) * 5, vy: 0.6 + Rt(), vz: S * sin(a) * 5, dr: 2.4, wait: k * 0.004, r0: 0.3 + Rt() * 0.2, r1: 0.6, life: 0.4, k: 6, c: i.o ? "#d0b48c" : tnPick(TN_SMK), a: 0.85 });
      }
      fx.kick(0.24);
      s.kick(0.4, b.x + sin(b.dir) * 3, b.z + cos(b.dir) * 3);
    },
    tnpoke: (i, s, m) => fx.spark(m.hands[0].x, m.hands[0].y, m.hands[0].z, 1.4, "#ffb040"),
    pon: (i, s) => {
      let b = fight.b,
        x = b.x + sin(b.dir) * 1.2,
        z = b.z + cos(b.dir) * 1.2;
      s.pon && s.pon(i.hit ? 1.4 : 0.8);
      fx.dot({ x, y: 1.6, z, r0: 0.5, r1: i.hit ? 3.4 : 2.4, life: 0.3, k: 2, c: "#ffe8a0" });
      if (!i.hit) return void fx.ring(b.x + sin(i.a) * 2.4, b.z + cos(i.a) * 2.4, "#ffc860", 1.5, 0.34);
      // 音の波が、扇のかたちに走る
      for (let j = 0; j < 4; j++)
        for (let k = 0; k < 9; k++) {
          let a = i.a + (k / 8 - 0.5) * 0.98,
            r = 2 + j * 1.2;
          fx.dot({ x: b.x + sin(a) * r, y: 0.35, z: b.z + cos(a) * r, vx: sin(a) * 25, vy: 0.4, vz: cos(a) * 25, dr: 1.4, wait: j * 0.05, r0: 0.3 + j * 0.04, r1: 0.12, life: 0.44, k: k % 2 ? 1 : 9, c: ["#fff4c0", "#ffd060", "#ff9c3c"][j % 3] });
        }
      fx.kick(0.3);
      s.kick(0.5, b.x + sin(i.a) * 5, b.z + cos(i.a) * 5);
      rumble(50, 0.3);
    },
    kamago: (i, s) => fx.dust(fight.b.x, fight.b.z, 8, 1, s.dust, 4),
    kamahit: (i, s) => (fx.kick(0.26), fx.dust(i.x, i.z, 12, 1.2, s.dust, 5), fx.spark(i.x, 0.7, i.z, 1.1, "#ffc060"), s.kick(0.5, i.x, i.z)),
    jizo: (i, s) => {
      fx.kick(0.7);
      rumble(150, 0.7);
      fx.dust(i.x, i.z, 26, 1.8, s.dust, 8);
      fx.chips(i.x, i.z, 14, "#a0a8a8", 7);
      fx.ring(i.x, i.z, "#ffe8c0", 3.6, 0.32);
      s.kick(1, i.x, i.z);
      s.pon && s.pon(1.2);
    },
    kan: (i) => {
      let p = fight.p,
        a = atan2(p.x - i.x, p.z - i.z),
        x = i.x + sin(a) * 1.3,
        z = i.z + cos(a) * 1.3;
      fx.spark(x, 1.3, z, 1.2, "#fff0c0");
      fx.chips(x, z, 5, "#a0a8a8", 4);
      fx.kick(0.16);
    },
    koban: (i, s, m) => (m.fx.toss(i), tell("一枚だけ、本物がまじっている", 2.2)),
    koban1: (i) => {
      for (let k = 0; k < 14; k++) { let a = (k / 14) * TAU; fx.dot({ x: i.x, y: 1, z: i.z, vx: sin(a) * 4, vy: 2 + Rt() * 3, vz: cos(a) * 4, g: 6, r0: 0.3, r1: 0.08, life: 0.6, k: k % 2 ? 5 : 1, c: "#ffe070" }); }
      fx.ring(i.x, i.z, "#ffe070", 2, 0.3);
      tell("本物の小判を拾った。青い帯がたまる", 2);
    },
    kemuri: (i, s, m) => tnPuff(m.mouth.x, m.mouth.y - 0.4, m.mouth.z, 5, 0.6, 2),
    mitsuketa: (i, s) => (fx.kick(0.7), (whiteOut = 0.18), rumble(200, 0.8), tell("見やぶった！　親分が、ひっくり返った", 2.6), tnLeaves(fight.b.x, 2.4, fight.b.z, 26, 8), s.pon && s.pon(1.6)),
    fumi: (i, s) => (fx.kick(0.65), rumble(120, 0.7), fx.dust(i.x, i.z, 26, 2, s.dust, 8), fx.chips(i.x, i.z, 10, "#9c7a58", 7), fx.ring(i.x, i.z, "#ffd890", 4.4, 0.34), s.kick(0.9, i.x, i.z)),
    haraotoshi: (i, s) => {
      let b = fight.b,
        x = b.x + sin(b.dir) * i.fw,
        z = b.z + cos(b.dir) * i.fw;
      fx.kick(1.2);
      rumble(380, 1);
      whiteOut = 0.12;
      fx.dust(x, z, 46, 3.4, s.dust, 12);
      fx.chips(x, z, 22, "#9c7a58", 9);
      for (let k = 0; k < 3; k++) fx.dot({ x, y: 0.4, z, r0: 2, r1: 8, life: 0.4, wait: k * 0.08, k: 2, c: "#ffe8b0", a: 0.7 });
      fx.ring(x, z, "#fff0c0", 7.6, 0.45);
      s.kick(1, x, z);
      s.pon && (s.pon(1.6), s.pon(1.6), s.pon(1.6));
    },
    roar: (i, s) => s.pon && (s.pon(1.2), s.pon(1.2), s.pon(1.2)),
    fire0: (i, s) => tnFire(i.q, s),
  };
