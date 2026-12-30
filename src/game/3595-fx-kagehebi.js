/* 影こよみの「影うつし」でうつる大蛇: 水鏡の底から、影の首がつきあがって食らいつく */
var KageHebi = class {
  constructor(scene) {
    this.root = node(scene);
    let at = new Atlas(128),
      T = {
        body: at.ramp(0, "#2c2468", 0.55, "#4c3ca0", 1, "#8c78e8"),
        fin: at.ramp(0, "#1c3c4c", 0.5, "#2ca880", 1, "#b8ffd0"),
        eye: at.ramp(0, "#7affa8", 1, "#f0ffe8"),
        in: at.ramp(0, "#1c0830", 1, "#8c3cb0"),
        tooth: at.ramp(0, "#a8c8e8", 1, "#ffffff"),
      },
      map = at.texture(),
      S = (this.S = inkUniforms({ key: [-0.3, 0.8, 0.5], rim: "#7affc0", rimK: 0.9, line: 0.02, sun: 0.1, inner: [0.1, 0.3, 0.3] })),
      M = inkMat(S, map),
      st = (r, e) => ({ r, ln: "#05031a", st: [0.5, 0.46, 0.8], ...e });
    let b = new Builder(st(T.body));
    // 首
    b.tube([[0, -3.6, -1.6], [0, -1.6, -1.5], [0, 0.5, -1.35], [0, 1.9, -0.7], [0, 2.1, 0.1]], [[0.72, 0.72], [0.66, 0.66], [0.58, 0.6], [0.52, 0.54], [0.5, 0.46]], { ...st(T.body), n: 22, m: 14, uv: (u, v) => [0.5, 0.5 + 0.5 * sin(u * TAU)] });
    for (let k = 0; k < 6; k++) {
      let q = k / 5,
        [x, y, z] = sampleRow([[0, -0.6, -2.0], [0, 0.7, -1.9], [0, 2.1, -1.2], [0, 2.6, -0.2]], q);
      b.clump([[x, y, z + 0.2], [x, y + 0.34, z - 0.3], [x, y + 0.5 + q * 0.3, z - 0.95]], [[0.28, 0.07], [0.24, 0.05], [0, 0]], { ...st(T.fin), out: () => [1, 0, 0], n: 12, m: 8 });
    }
    // 頭: 口をあけて、下をむく
    let head = (sk, sg, rot) => {
      b.at(0, 2.05, 0.05, rot, 0, 0);
      b.surf(20, 14, (u, v) => { let a = u * TAU, [z, w, h] = sampleRow(sk, v); return [cos(a) * w, sg * 0.1 + (sin(a) * sg > 0 ? sin(a) * h : sin(a) * h * 0.25), z]; }, { ...st(T.body), wrap: !0, uv: (u, v) => [0.5, 0.45 + 0.5 * sin(u * TAU) * sg] });
      for (let s of [-1, 1]) {
        tooth(b, [s * 0.3, 0, 1.35], [s * 0.32, -sg * 0.5, 1.42], 0.09, st(T.tooth, { b: 0.8 }));
        for (let k = 0; k < 4; k++) tooth(b, [s * (0.4 + k * 0.03), 0, 1.05 - k * 0.24], [s * (0.4 + k * 0.03), -sg * 0.24, 1.07 - k * 0.24], 0.06, st(T.tooth, { b: 0.8 }));
      }
      b.off();
    };
    head([[-0.4, 0.4, 0.3], [0, 0.74, 0.52], [0.5, 0.7, 0.5], [1.0, 0.48, 0.3], [1.5, 0.38, 0.22], [1.72, 0.01, 0.01]], 1, 0.36);
    head([[-0.4, 0.4, 0.2], [0.1, 0.6, 0.26], [0.7, 0.5, 0.2], [1.2, 0.38, 0.16], [1.5, 0.01, 0.01]], -1, 1.2);
    b.at(0, 2.05, 0.05, 0.36, 0, 0);
    for (let s of [-1, 1]) {
      b.ball(s * 0.58, 0.34, 0.6, 0.15, 0.12, 0.2, { ...st(T.eye), b: 3, n: 8, m: 12, lw: 1.2 });
      b.tube([[s * 0.34, 0.5, 0.2], [s * 0.62, 0.9, -0.3], [s * 0.6, 1.3, -0.9]], [[0.14, 0.14], [0.1, 0.1], [0, 0]], { ...st(T.fin), n: 10, m: 8 });
      for (let [x, y, z] of [[1.3, 0.5, -0.7], [1.35, 0, -0.8]]) b.clump([[s * 0.55, 0.1, 0], [s * x * 0.75, y * 0.7 + 0.1, z * 0.4], [s * x, y, z]], [[0.1, 0.06], [0.2, 0.07], [0, 0]], { ...st(T.fin), n: 10, m: 8, out: () => [0, 0, 1] });
    }
    b.off();
    let g = b.build();
    this.pool = Array.from({ length: 4 }, () => {
      let o = node(this.root);
      addMesh(g, M, o);
      o.visible = !1;
      return o;
    });
    this.L = [];
  }
  update(f, dt) {
    let on = cur && cur.id === "kage" && mode !== "title";
    this.S.uTm.value += dt;
    this.root.visible = on;
    if (!on) return void (this.L.length = 0);
    for (let h of f.haz)
      if (h.look === "kagehebi" && h.t > -16 && !h.hb) {
        h.hb = 1;
        this.L.push({ h, t: -16, x: h.x, z: h.z, a: Math.atan2(f.b.x - h.x, f.b.z - h.z) + ((this.sd = -(this.sd || 1)) * 1.9) });
      }
    this.L = this.L.filter((q) => q.t < 32);
    for (let o of this.pool) o.visible = !1;
    this.L.slice(-4).forEach((q, i) => {
      let o = this.pool[i],
        p = q.t;
      q.t += dt * 60;
      // 伏せてから、つきあがり、うなずくように沈む
      let up = p < 0 ? -3.4 + 1.1 * smooth((p + 16) / 12) : p < 4 ? lerp(-2.3, 0.1, p / 4) : -4.4 * smooth((p - 14) / 17);
      o.visible = !0;
      o.position.set(q.x - sin(q.a) * 0.5, up, q.z - cos(q.a) * 0.5);
      o.rotation.set(p > 0 ? 0.18 * sin(min(p, 14) * 0.4) : -0.2, q.a, 0, "YXZ");
      o.scale.setScalar(0.8);
      if (p < 0 && q.t >= 0) {
        fx.ring(q.x, q.z, "#7affc0", 2.4, 0.35);
        fx.kick(0.16);
        fx.burst(14, { y: 0.2 }, (n, a) => ({ x: q.x + sin(a) * 1.1, z: q.z + cos(a) * 1.1, vx: sin(a) * 3, vy: 3 + Rt() * 4, vz: cos(a) * 3, g: 12, r0: 0.16 + Rt() * 0.12, r1: 0.05, life: 0.7, k: 9, c: Rt() < 0.5 ? "#a890ff" : "#7affc0" }));
        cur.stage.ripple && cur.stage.ripple(q.x, q.z, 1.2);
      }
    });
  }
};
