/* からくり姫の仕掛け: こま・扇・折り鶴・せり穴からとびだす箱だるま・かぞえうた */
var KKC = ["#ff5a6c", "#ffd060", "#7ad0ff", "#ffffff", "#ff9cc0"],
  kkC = () => KKC[(Rt() * 5) | 0],
  KarakuriFx = class {
    constructor(scene, m) {
      this.m = m;
      this.root = node(scene);
      let T = m.T0,
        // 姫が消えているあいだも見えるように、墨の色は別に持つ
        S = (this.S = inkUniforms({ key: [-0.42, 0.78, 0.46], rim: "#ffd8a0", rimK: 0.7, line: 0.017, sun: 0.24, inner: [0.34, 0.1, 0.12] })),
        M = inkMat(S, T.map),
        pool = (n, b) => {
          let g = b.build();
          return Array.from({ length: n }, () => {
            let o = node(this.root),
              i = node(o);
            addMesh(g, M, i);
            o.visible = !1;
            o.i = i;
            return o;
          });
        };
      // こま: 平たい独楽に、五色の輪
      let b = new Builder(kkStyle("red", T.koma));
      lathe(b, 0, 0, 0, [[0, -0.5], [0.07, -0.44], [0.12, -0.26], [0.42, -0.06], [0.6, 0.1], [0.6, 0.2], [0.5, 0.26], [0.16, 0.28], [0.1, 0.34], [0.07, 0.62], [0, 0.64]], { ...kkStyle("red", T.koma), m: 26, uv: (u, v) => [u, clamp(v * 1.5 - 0.35, 0.01, 0.99)] });
      for (let k = 0; k < 6; k++) { let a = (k / 6) * TAU; b.ball(sin(a) * 0.4, 0.25, cos(a) * 0.4, 0.07, 0.04, 0.07, { ...kkStyle("brass", T.brass, { g: -1 }), n: 5, m: 8, lw: 0.6 }); }
      this.koma = pool(12, b);
      this.fans = pool(8, fanG(T, 1.05));
      // 折り鶴。色ちがいの三つ
      let crane = (tex) => {
        let c = new Builder(kkStyle("white", tex)),
          tri = (p, q, r) => {
            for (let f of [0, 1]) c.surf(1, 1, (u, v) => { let a = (1 - v), w = v * u, z = v * (1 - u); return [0, 1, 2].map((i) => p[i] * a + q[i] * w + r[i] * z + (i === 1 ? f * -0.012 : 0)); }, { flip: !!f, uv: (u, v) => [0.5, 0.15 + 0.8 * v] });
          };
        for (let s of [-1, 1]) {
          tri([0, 0.1, 0.12], [s * 0.86, 0.46, -0.06], [0, 0.02, -0.26]);
          tri([0, 0.1, 0.12], [0, -0.12, 0.0], [s * 0.2, 0.05, 0.02]);
          tri([0, 0.1, -0.2], [0, -0.12, 0.0], [s * 0.2, 0.05, 0.02]);
        }
        c.tube([[0, -0.02, 0.12], [0, 0.26, 0.48], [0, 0.42, 0.6]], [[0.05, 0.05], [0.035, 0.04], [0.02, 0.03]], { n: 6, m: 4, lw: 0.7 });
        c.tube([[0, 0.42, 0.59], [0, 0.32, 0.8]], [[0.03, 0.03], [0, 0]], { n: 2, m: 4, lw: 0.7 });
        c.tube([[0, -0.02, -0.12], [0, 0.18, -0.5], [0, 0.46, -0.86]], [[0.05, 0.05], [0.035, 0.04], [0, 0]], { n: 6, m: 4, lw: 0.7 });
        return c;
      };
      this.tsuru = T.paper.map((x) => pool(3, crane(x))).reduce((a, q) => (q.forEach((o, i) => (a[i * 4 + a.k] = o)), a.k++, a), Object.assign([], { k: 0 }));
      // せり穴と、ばねじかけの箱だるま
      let h = new Builder(kkStyle("wood", T.dwood)),
        L = 1.3;
      h.surf(1, 1, (u, v) => [(u - 0.5) * 2 * L, 0.012, (0.5 - v) * 2 * L], { ...kkStyle("dark", T.dark), lw: 0, flip: !0, uv: () => [0.5, 0.1] });
      for (let [p, q] of [[[-L, 0.03, -L], [L, 0.03, -L]], [[-L, 0.03, L], [L, 0.03, L]], [[-L, 0.03, -L], [-L, 0.03, L]], [[L, 0.03, -L], [L, 0.03, L]]]) beam(h, [p, q], 0.16, 0.1, { ...kkStyle("wood", T.wood), up: [0, 1, 0], m: 8 });
      this.hole = pool(8, h);
      let f = new Builder(kkStyle("wood", T.wood));
      f.surf(1, 1, (u, v) => [u * 1.24, 0, (0.5 - v) * 2.5], { ...kkStyle("wood", T.wood), uv: (u, v) => [v, u] });
      f.surf(1, 1, (u, v) => [u * 1.24, -0.04, (0.5 - v) * 2.5], { ...kkStyle("wood", T.dwood), flip: !0, uv: (u, v) => [v, u] });
      this.hole.forEach((o) => (o.fl = [0, 1].map((k) => { let n = node(o, k ? L : -L, 0.07, 0); n.s = k ? -1 : 1; let g = node(n); g.rotation.y = k ? PI : 0; addMesh((this.fg ||= f.build()), M, g); return n; })));
      let d = new Builder(kkStyle("red", T.red));
      // ばね
      d.tube(Array.from({ length: 73 }, (_, k) => [sin(k * 0.52) * 0.34, -1.9 + k * 0.026, cos(k * 0.52) * 0.34]), 0.05, { ...kkStyle("brass", T.brass, { g: -1, lw: 0.7 }), n: 110, m: 6 });
      d.ball(0, 0.62, 0, 0.84, 0.78, 0.8, { n: 16, m: 24, uv: (u, v) => [0.5, 0.35 + v * 0.4], f: (x, y, z) => 1 + 0.06 * max(0, -y) });
      d.ball(0, 0.74, 0.24, 0.6, 0.46, 0.62, { ...kkStyle("face", T.lid), n: 12, m: 20, lw: 0.6, uv: () => [0.5, 0.8] });
      for (let s of [-1, 1]) {
        d.ball(s * 0.24, 0.84, 0.78, 0.15, 0.15, 0.07, { ...kkStyle("white", T.white), n: 7, m: 12, b: 0.3 });
        d.ball(s * 0.22, 0.83, 0.85, 0.06, 0.07, 0.04, { ...kkStyle("dark", T.dark), n: 5, m: 8, lw: 0 });
        d.clump([[s * 0.04, 1.0, 0.82], [s * 0.24, 1.1, 0.78], [s * 0.5, 1.02, 0.6]], [[0.04, 0.03], [0.08, 0.05], [0.03, 0.02]], { ...kkStyle("hair", T.hair), n: 7, m: 7 });
        d.clump([[s * 0.06, 0.6, 0.86], [s * 0.26, 0.5, 0.84], [s * 0.48, 0.62, 0.68]], [[0.04, 0.03], [0.07, 0.05], [0.02, 0.02]], { ...kkStyle("hair", T.hair), n: 7, m: 7 });
        d.tube([[s * 0.2, 0.3, 0.76], [s * 0.42, 0.12, 0.68], [s * 0.3, -0.04, 0.66]], [[0.03, 0.03], [0.045, 0.04], [0.02, 0.02]], { ...kkStyle("brass", T.brass, { g: -1 }), n: 8, m: 6 });
      }
      d.tube([[-0.14, 0.42, 0.84], [0, 0.38, 0.87], [0.14, 0.42, 0.84]], [[0.02, 0.02], [0.035, 0.03], [0.02, 0.02]], { ...kkStyle("dark", T.dark), n: 6, m: 6, lw: 0.4 });
      this.dar = pool(6, d);
      this.pops = [];
      let el = (this.uta = document.getElementById("uta"));
      el && (el.innerHTML = [...KK_UTA].map((c) => `<i>${c}</i>`).join(""));
    }
    /** せり穴をあける。ms ののちに、だるまがとびだす */
    pop(o, big) {
      this.pops.push({ x: o.x, z: o.z, h: o, t: 0, big, L: big ? 30 : 34 });
      this.pops.length > 8 && this.pops.shift();
    }
    song(on, q = -1) {
      let e = this.uta;
      if (!e) return;
      e.className = on;
      [...e.children].forEach((c, i) => (c.className = i <= q ? "on" : ""));
    }
    update(f, b, dt, st, t, m) {
      let T = (this.T = (this.T || 0) + dt),
        on = cur && cur.id === "karakuri" && mode !== "title";
      this.root.visible = on;
      this.S.uTm.value = T;
      this.S.uNear.value = 2;
      let dar = on && st === "move" && b.mv && b.mv.id === "daruma" && !f.over;
      if (!dar && this.uta && this.uta.className && cur && cur.b === m) this.song("");
      if (!on) return ((this.pops.length = 0), void 0);
      let n = [0, 0, 0];
      for (let s of f.shots) {
        if (s.own) continue;
        let i = ["koma", "ougi", "tsuru"].indexOf(s.kind);
        if (i < 0) continue;
        let P = [this.koma, this.fans, this.tsuru][i],
          o = P[n[i]++];
        if (!o) continue;
        let g = min(1, 0.3 + s.t / 8),
          a = atan2(s.vx, s.vz),
          hold = s.hold ? 0 : 1;
        o.visible = !0;
        if (i === 0) {
          let w = 0.13 * sin(T * 5 + s.i * 2);
          o.position.set(s.x, 0.52 + 0.9 * max(0, 1 - s.t / 14), s.z);
          o.rotation.set(0.16 * cos(a) + w, 0, -0.16 * sin(a) + w);
          o.i.rotation.y = -(s.ro = (s.ro || 0) + 21 * dt * hold);
          o.scale.setScalar(1.12 * g);
          hold && Rt() < 0.35 && fx.dots.add({ x: s.x, y: 0.1, z: s.z, vx: -s.vx * 0.2, vy: 0.7, vz: -s.vz * 0.2, r0: 0.16, r1: 0.34, life: 0.35, k: 6, c: "#f0d8b0", a: 0.7 });
          fx.dots.add({ x: s.x, y: 0.06, z: s.z, r0: 1.0, life: 0.02, c: "#ff6a5a", a: 0.36 });
        } else if (i === 1) {
          o.position.set(s.x, 1.05 + 0.18 * sin(s.t * 0.12), s.z);
          o.rotation.set(0, 0, 0);
          o.i.rotation.set(-PI / 2 + 0.2, 0, (s.ro = (s.ro || 0) + (s.s || 1) * 17 * dt * hold), "YXZ");
          o.scale.setScalar(1.15 * g);
          fx.dots.add({ x: s.x, y: 1.0, z: s.z, r0: 0.5, r1: 0.12, life: 0.2, k: 1, c: "#ffd060", a: 0.5 });
          fx.dots.add({ x: s.x, y: 0.06, z: s.z, r0: 1.0, life: 0.02, c: "#ffb04a", a: 0.36 });
        } else {
          let fl = sin(T * (s.gone1 ? 26 : 13) + s.i);
          o.position.set(s.x, s.y + 0.25 * sin(T * 3 + s.i) * (s.gone1 ? 0.3 : 1), s.z);
          o.rotation.set(s.gone1 ? 0.14 : -0.12, s.fa ?? a, 0.1 * fl);
          o.scale.set(1.15 * g, 1.15 * g * (1 + 0.5 * fl), 1.15 * g);
          let near = !s.gone1 && s.go - s.t < 12;
          near && fx.dots.add({ x: s.x, y: s.y, z: s.z, r0: 1.0, life: 0.02, k: 1, c: "#ffe0a0", a: 0.55 });
          s.gone1 && (fx.dots.add({ x: s.x, y: s.y, z: s.z, r0: 0.34, r1: 0.05, life: 0.24, k: 1, c: "#ff9cc0", a: 0.6 }), fx.dots.add({ x: s.x, y: 0.06, z: s.z, r0: 0.8, life: 0.02, c: "#ff7a8a", a: 0.34 }));
        }
      }
      [this.koma, this.fans, this.tsuru].forEach((P, i) => P.forEach((o, k) => k >= n[i] && (o.visible = !1)));
      // せり穴
      let mv = st === "move" && b.mv,
        d = mv && mv.d;
      if (mv && mv.id === "seri") {
        if (t < 3 && !this.own) this.pop((this.own = { x: b.x, z: b.z, t: 0, delay: 0, me: 1 }), 1);
        if (d.h && !d.pp) ((d.pp = 1), this.pop(d.h, 1));
      } else this.own = null;
      for (let q of f.haz) q.look === "hako" && !q.pp && q.t < 0 && ((q.pp = 1), this.pop(q, 0));
      let hi = 0,
        di = 0,
        fr = dt * 60;
      this.pops = this.pops.filter((p) => {
        p.t += fr;
        let o = this.hole[hi++];
        if (!o) return !1;
        // u: とびだすまでの残り
        let u = p.t - (p.h.me ? 4 : p.h.delay),
          op = p.h.me ? smooth(p.t / 6) : smooth((u + 22) / 14),
          end = p.h.me ? 46 : 62;
        op *= 1 - smooth((u - (end - 12)) / 10);
        o.visible = !0;
        o.position.set(p.x, 0.03, p.z);
        o.rotation.y = p.big ? 0 : 0.3;
        o.scale.setScalar(p.big ? 1.42 : 1);
        for (let l of o.fl) l.rotation.z = l.s * op * 2.3;
        if (!p.big && di < this.dar.length) {
          let w = this.dar[di++],
            y = u < -3 ? -2.6 : u < 5 ? lerp(-2.6, 1.7, smooth((u + 3) / 8)) : u < end - 22 ? 1.35 + 0.35 * Math.exp(-(u - 5) * 0.07) * cos((u - 5) * 0.5) : lerp(1.35, -2.8, smooth((u - end + 22) / 14));
          w.visible = u > -4 && u < end;
          w.position.set(p.x, y, p.z);
          w.rotation.set(0.08 * sin(T * 11 + p.x), atan2(f.p.x - p.x, f.p.z - p.z), 0.1 * sin(T * 13 + p.z));
          w.scale.set(1, 1 + 0.12 * sin(u * 0.5) * Math.exp(-max(0, u) * 0.06), 1);
        }
        return u < end;
      });
      for (let k = hi; k < this.hole.length; k++) this.hole[k].visible = !1;
      for (let k = di; k < this.dar.length; k++) this.dar[k].visible = !1;
      if (st === "dead" || f.over) return;
      // 目のひかり
      if (dar && d.look) {
        let h = m.head3(Je);
        for (let e of m.eyes) {
          if (!e.n.visible) continue;
          let q = e.n.getWorldPosition(ln);
          fx.dots.add({ x: q.x + (cam3(q, camera).x) * 0.3, y: q.y, z: q.z + cam3(q, camera).z * 0.3, r0: 0.95 + 0.2 * sin(T * 30), life: 0.02, k: 3, c: "#ff4a3a", a: 0.9 });
        }
      }
      if (mv && mv.id === "zenmai") {
        if (t < d.W && t > 14) Rt() < 0.6 && fx.dots.add({ x: b.x + (Rt() - 0.5) * 2, y: 2 + Rt() * 2, z: b.z + (Rt() - 0.5) * 2, vy: 2.4, r0: 0.3, r1: 0.7, life: 0.6, k: 6, c: "#fff0e4", a: 0.8 });
        else if (t < d.E) for (let k = 0; k < 3; k++) { let a = Rt() * TAU; fx.dots.add({ x: b.x + sin(a) * 1.9, y: 0.3 + Rt() * 2.6, z: b.z + cos(a) * 1.9, vx: cos(a) * 8, vz: -sin(a) * 8, vy: 1, r0: 0.2, r1: 0.04, life: 0.35, k: 1, c: k ? "#ffd060" : "#ff6a5a" }); }
        else if (t > d.E + 40 && Rt() < 0.12) fx.dots.add({ x: b.x, y: 2.6, z: b.z, vy: 1.4, vx: Rt() - 0.5, r0: 0.3, r1: 0.9, life: 0.9, k: 6, c: "#f0e4e4", a: 0.7 });
      }
      if (m.mech.visible && Rt() < 0.08) { let q = m.lens.getWorldPosition(ln); fx.dots.add({ x: q.x, y: q.y, z: q.z, vx: (Rt() - 0.5) * 3, vy: 1.5, vz: (Rt() - 0.5) * 3, g: 8, r0: 0.09, r1: 0.02, life: 0.5, k: 1, c: "#ffc060" }); }
    }
  },
  cam3 = (q, c) => { let x = c.position.x - q.x, z = c.position.z - q.z, l = hypot(x, z) || 1; return { x: x / l, z: z / l }; };
/** 紙ふぶき */
function kamiFubuki(x, y, z, n, v = 4, up = 4) {
  fx.burst(n, { y }, (o, a) => ({ x, z, vx: sin(a) * v * (0.3 + rnd()), vy: up * (0.4 + rnd() * 0.8), vz: cos(a) * v * (0.3 + rnd()), g: 6, dr: 1.6, r0: 0.13 + rnd() * 0.08, r1: 0.1, life: 1 + rnd() * 0.6, k: 11, vr: (rnd() - 0.5) * 14, c: kkC() }));
}
