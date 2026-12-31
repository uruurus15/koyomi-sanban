/** ひとつにまとめた舞台の形を、方角ごとに切りわける。
    画面に入らない方角は描かず、影の絵には、影の箱に入る面だけを描く(見た目は変わらない) */
function sectorize(root, L, N = 10, pad = 0.7) {
  let ld = L.position.clone().normalize(),
    lx = vec(0, 1, 0).cross(ld).normalize(),
    ly = ld.clone().cross(lx),
    c = L.shadow.camera,
    a = vec(),
    b = vec(),
    d = vec();
  for (let o of [...root.children]) {
    let g = o.geometry,
      ix = g && g.index;
    if (!o.isMesh || !o.userData.ink || !ix || ix.count < 9e3 || o.position.lengthSq() || o.rotation.y) continue;
    let P = g.attributes.position,
      I = ix.array,
      S = Array.from({ length: N }, () => [[], []]);
    for (let i = 0; i < I.length; i += 3) {
      a.fromBufferAttribute(P, I[i]);
      b.fromBufferAttribute(P, I[i + 1]);
      d.fromBufferAttribute(P, I[i + 2]);
      let k = min(N - 1, floor((atan2(a.x + b.x + d.x, a.z + b.z + d.z) / TAU + 0.5) * N)),
        ua = a.dot(lx),
        ub = b.dot(lx),
        ud = d.dot(lx),
        va = a.dot(ly),
        vb = b.dot(ly),
        vd = d.dot(ly),
        out = max(ua, ub, ud) < c.left - 0.6 || min(ua, ub, ud) > c.right + 0.6 || max(va, vb, vd) < c.bottom - 0.6 || min(va, vb, vd) > c.top + 0.6;
      S[k][out ? 1 : 0].push(I[i], I[i + 1], I[i + 2]);
    }
    let hull = o.children[0];
    for (let [near, far] of S) {
      if (!near.length && !far.length) continue;
      let q = new BufferGeometry(),
        n = near.length;
      for (let k in g.attributes) q.setAttribute(k, g.attributes[k]);
      q.setIndex(new Ei(new Uint32Array(near.concat(far)), 1));
      // まわりの球は、使う点だけから
      let lo = vec(1e9, 1e9, 1e9),
        hi = vec(-1e9, -1e9, -1e9);
      for (let i of q.index.array) (a.fromBufferAttribute(P, i), lo.min(a), hi.max(a));
      q.computeBoundingSphere();
      q.boundingSphere.center.copy(lo).add(hi).multiplyScalar(0.5);
      q.boundingSphere.radius = lo.distanceTo(hi) / 2 + pad;
      let m = new Mesh(q, o.material);
      // 球より引きしまった箱で、画面に入るかを見る
      let box = { min: lo.clone().subScalar(pad), max: hi.clone().addScalar(pad) },
        see = (fr) => fr.intersectsBox(box);
      m.intersectsFrustum = see;
      m.receiveShadow = o.receiveShadow;
      m.castShadow = o.castShadow && n > 0;
      m.customDepthMaterial = o.customDepthMaterial;
      m.renderOrder = o.renderOrder;
      m.userData.ink = o.userData.ink;
      m.onBeforeShadow = () => q.setDrawRange(0, n);
      m.onAfterShadow = () => q.setDrawRange(0, 1 / 0);
      if (hull) {
        let h = new Mesh(q, hull.material);
        h.renderOrder = hull.renderOrder;
        h.intersectsFrustum = see;
        h.userData.rim = 1;
        m.add(h);
      }
      root.add(m);
    }
    root.remove(o);
  }
}
var STAGES = { iso: stageIso, susuki: stageSusuki, kumo: stageKumo, yuki: stageYuki, yama: stageYama, higan: stageHigan, take: stageTake, sakura: stageSakura, shibai: stageShibai, tani: stageTani, kazan: stageKazan, kinun: stageKinun, satoyama: stageSatoyama, hasuike: stageHasuike, kagami: stageKagami },
  lT = (i) => new Color(i),
  CALM = {
    hasuike: { uTop: "#3c8ce0", uMid: "#a8dcf4", uLow: "#fff0d0", uCl: "#ffffff", uCl2: "#b8d8f0", uGk: 0.7, uCk: 0.5, uStar: 0, sun: "#fff4d8", sunI: 3.2, hi: 2 },
    satoyama: { uTop: "#3c84b8", uMid: "#b8d8c8", uLow: "#ffe8a8", uCl: "#fffae8", uCl2: "#a8c8c0", uGk: 1.1, uCk: 0.5, uStar: 0, sun: "#fff0c0", sunI: 3, hi: 1.8 },
    kinun: { uTop: "#c4a060", uMid: "#f0cc84", uLow: "#fff4d0", uCl: "#fffaf0", uCl2: "#c8a88c", uGk: 0.7, uCk: 0.5, sun: "#fff4dc", sunI: 2.9, hi: 2 },
    kazan: { uTop: "#3c4c98", uMid: "#e08878", uLow: "#ffe0a0", uCl: "#ffc8a0", uCl2: "#8c6488", uGk: 1.1, uCk: 0.5, uStar: 0.2, sun: "#ffe4b8", sunI: 3, hi: 1.8 },
    tani: { uTop: "#3c84c0", uMid: "#a8d8d0", uLow: "#fff0b8", uCl: "#fffaf0", uCl2: "#9cc8d0", uGk: 1.1, uCk: 0.5, uStar: 0, sun: "#fff0c8", sunI: 3.1, hi: 1.8 },
    shibai: { uTop: "#5c2c3c", uMid: "#a85c50", uLow: "#f0b070", uCl: "#d89070", uCl2: "#8c4c50", uGk: 0.8, uCk: 0.3, uStar: 0, sun: "#fff0d0", sunI: 3.2, hi: 2.1 },
    sakura: { uTop: "#3c6cc8", uMid: "#f0b0cc", uLow: "#fff0e0", uCl: "#fff4f4", uCl2: "#d0a8d0", uGk: 1.1, uCk: 0.45, uStar: 0.1, sun: "#fff0d8", sunI: 3, hi: 1.85 },
    take: { uTop: "#5c9cb8", uMid: "#f0c890", uLow: "#fff0c0", uCl: "#fff0d8", uCl2: "#b8c8a0", uGk: 1, uCk: 0.3, uStar: 0, sun: "#ffe8b0", sunI: 3, hi: 1.7 },
    kagami: { uTop: "#5a7ae0", uMid: "#c8b8f0", uLow: "#ffe8f0", uCl: "#ffffff", uCl2: "#b8b0e0", uGk: 1.1, uCk: 0.4, uStar: 0.4, sun: "#f4f0ff", sunI: 3, hi: 1.9 },
    higan: { uTop: "#3a5aa8", uMid: "#f0a89c", uLow: "#ffe8b8", uCl: "#ffd8c8", uCl2: "#a88cb8", uGk: 1.2, uCk: 0.55, uStar: 0.2, sun: "#ffe8c8", sunI: 3, hi: 1.8 },
    yama: {
      uTop: "#4a5cb0",
      uMid: "#f0a478",
      uLow: "#ffe2a0",
      uCl: "#ffe4c0",
      uCl2: "#c88a9c",
      uGk: 1.2,
      uCk: 0.6,
      uStar: 0,
      sun: "#ffd8a0",
      sunI: 3,
      hi: 1.6,
    },
    yuki: {
      uTop: "#3a4aa0",
      uMid: "#d08cb8",
      uLow: "#ffdcb0",
      uCl: "#ffdccc",
      uCl2: "#9a80c0",
      uGk: 0.9,
      uCk: 0.45,
      uStar: 0.4,
      sun: "#ffe8cc",
      sunI: 2.9,
      hi: 1.75,
    },
    iso: {
      uTop: "#3a3a78",
      uMid: "#e8788a",
      uLow: "#ffd08a",
      uCl: "#ffd0a4",
      uCl2: "#8a4a7a",
      uGk: 1.25,
      uCk: 0.55,
      uStar: 0.8,
      sun: "#ffdcae",
      sunI: 2.9,
      hi: 1.7,
    },
    susuki: {
      uTop: "#0c1640",
      uMid: "#2c4a8e",
      uLow: "#8ea6de",
      uCl: "#b4c4f0",
      uCl2: "#34447e",
      uGk: 1.05,
      uCk: 0.3,
      uStar: 1.6,
      sun: "#e6eeff",
      sunI: 2.9,
      hi: 1.75,
    },
    kumo: {
      uTop: "#2c4a9c",
      uMid: "#c98cb4",
      uLow: "#ffd6a0",
      uCl: "#ffd8c4",
      uCl2: "#8a7ab8",
      uGk: 1.1,
      uCk: 0.55,
      uStar: 0.5,
      sun: "#ffe2ba",
      sunI: 2.9,
      hi: 1.75,
      fog: "#c79cb8",
      wa: 1,
    },
  },
  v2 = new Color(),
  Stage = class {
    constructor(t, e, n = 1) {
      ((this.id = t),
        (this.root = new Group()),
        e.add(this.root),
        (this.scene = e),
        Object.assign(this, STAGES[t](this.root, n)),
        sectorize(this.root, this.L),
        this.drift && sectorize(this.drift, this.L, 14, 1.2),
        (this.t = 0),
        (this.S.uNear.value = 9));
    }
    show(t) {
      if (((this.root.visible = t), t)) {
        k0.value = (CALM[this.id].wa || 0) * (this.cu || 0);
        let e = this.fog;
        ((this.scene.fog = new Fog(e[0], e[1], e[2])), (this.scene.background = null));
      }
    }
    calm(t) {
      if (t === (this.cu || 0)) return;
      let e = this.sky,
        n = CALM[this.id];
      if (!this.c0) {
        this.c0 = { sun: this.L.color.clone(), sunI: this.L.intensity, hi: this.H.intensity, fog: lT(this.fog[0]) };
        for (let r in n) e[r] && (this.c0[r] = e[r].value.isColor ? e[r].value.clone() : e[r].value);
      }
      let s = this.c0;
      ((this.cu = t), (k0.value = (n.wa || 0) * t));
      for (let r in n) e[r] && (e[r].value.isColor ? e[r].value.copy(s[r]).lerp(v2.set(n[r]), t) : (e[r].value = s[r] + (n[r] - s[r]) * t));
      (this.L.color.copy(s.sun).lerp(v2.set(n.sun), t),
        (this.L.intensity = s.sunI + (n.sunI - s.sunI) * t),
        (this.H.intensity = s.hi + (n.hi - s.hi) * t),
        n.fog && this.scene.fog && this.scene.fog.color.copy(s.fog).lerp(v2.set(n.fog), t));
    }
    tick(t, e) {
      ((this.t += t), (this.sky.uT.value = this.t), this.update(t, this.t, e));
    }
  };
