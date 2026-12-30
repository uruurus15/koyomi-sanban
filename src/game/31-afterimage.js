var Afterimage = class {
  constructor(t, e, n = 5) {
    ((this.i = 0),
      (this.S = Array.from({ length: n }, () => {
        let s = new Group(),
          r = new Map();
        ((s.visible = !1), t.add(s));
        let o = e.map((a) => {
          let u = a.userData.ink,
            l = r.get(u);
          l || r.set(u, (l = Wx(u)));
          let c = new Mesh(a.geometry, l);
          return (
            (c.matrixAutoUpdate = !1),
            (c.frustumCulled = !1),
            (c.renderOrder = 5),
            Object.assign(l, { stencilWrite: !0, stencilRef: 1, stencilFunc: Q1 }),
            s.add(c),
            [a, c]
          );
        });
        return { g: s, mats: r, ms: o, t: 1, life: 1 };
      })));
  }
  shot(t = 0.3) {
    let e = this.S[this.i++ % this.S.length];
    ((e.t = 0), (e.life = t), (e.g.visible = !0));
    for (let [n, s] of e.ms) {
      (s.matrix.copy(n.matrixWorld), (s.matrixWorldNeedsUpdate = !0));
      let r = !0;
      for (let o = n; o && r; o = o.parent) r = o.visible;
      s.visible = r;
    }
    for (let [n, s] of e.mats)
      for (let r in n.gu) {
        let o = n.gu[r].value,
          a = s.uniforms[r];
        Array.isArray(o) ? o.forEach((u, l) => a.value[l].copy(u)) : o && o.copy ? a.value.copy(o) : (a.value = o);
      }
  }
  update(t) {
    for (let e of this.S)
      if (e.g.visible) {
        e.t += t;
        let n = e.t / e.life;
        if (n >= 1) e.g.visible = !1;
        else for (let s of e.mats.values()) s.uniforms.uDis.value = 0.1 + 0.9 * n;
      }
  }
  clear() {
    for (let t of this.S) t.g.visible = !1;
  }
};
