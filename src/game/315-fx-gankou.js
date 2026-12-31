/* 眼光: ふた目の動くあとに、光の尾がのこる。走る・跳ぶ・首をふる、の出だしが遠くからでも追える */
let GK_N = 18,
  // 目の場所: [どの節の, 左右, 高さ, 前] 節をもたない相手は、目そのものの節を使う
  GK_EYE = { ushi: ["head", 0.46, 0.4, 0.62], musha: ["neck", 0.13, 0.06, 0.42], ryu: ["head", 0.42, 0.3, 0.5], kyubi: ["head", 0.24, 0.12, 0.35], tengu: ["neck", 0.16, 0.42, 0.42], jorou: ["head", 0.32, 0.2, 0.7], hoo: ["neck", 0.16, 0.22, 0.2] },
  GK_COL = { ushi: "#ff5a34", musha: "#6a9cff", ryu: "#ffd86a", kyubi: "#ff6a9a", tengu: "#ffb24a", tanuki: "#8af07a", kappa: "#7ae4ff", gasha: "#6affb8", jorou: "#ffd24a", shuten: "#ffb04a", karakuri: "#ff7a8a", hoo: "#6af0e0", fura: "#ffe88a" },
  gkA = vec(),
  gkB = vec(),
  gkC = vec(),
  gankouFx = class {
    constructor(scene) {
      let g = (this.g = new BufferGeometry()),
        ix = [];
      this.p = new Float32Array(2 * GK_N * 2 * 3);
      this.c = new Float32Array(2 * GK_N * 2 * 3);
      g.setAttribute("position", new Ei(this.p, 3));
      g.setAttribute("co", new Ei(this.c, 3));
      for (let e = 0; e < 2; e++)
        for (let i = 0; i < GK_N - 1; i++) {
          let a = (e * GK_N + i) * 2;
          ix.push(a, a + 1, a + 2, a + 2, a + 1, a + 3);
        }
      g.setIndex(ix);
      this.m = new Mesh(g, new ShaderMaterial({ vertexShader: "attribute vec3 co; varying vec3 v; void main(){ v = co; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }", fragmentShader: `varying vec3 v; void main(){ gl_FragColor = vec4(v, 0.0);${GLSL_CS}}`, transparent: !0, depthWrite: !1, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneFactor, side: DoubleSide }));
      this.m.frustumCulled = !1;
      this.m.renderOrder = 9;
      this.m.visible = !1;
      scene.add(this.m);
      this.h = [0, 1].map(() => Array.from({ length: GK_N }, () => vec()));
      this.k = 0;
      this.on = 0;
      this.col = new Color();
    }
    eye(b, id, e, out) {
      let E = GK_EYE[id],
        s = e ? 1 : -1;
      if (E) return out.set(s * E[1], E[2], E[3]).applyMatrix4(b[E[0]].matrixWorld);
      let L = b.eyes || (b.o && b.o[b.who || 0].eyes),
        q = L && L[e];
      if (!q) return b.head3(out);
      return out.set(0, 0, 0.12).applyMatrix4((q.n || q).matrixWorld);
    }
    update(b, id, n, dt, cam) {
      let act = n.st === "move" && (n.vis ?? 1) > 0.5 && !n.gone,
        v = 0;
      for (let e = 0; e < 2; e++) {
        let H = this.h[e],
          p = this.eye(b, id, e, gkA);
        if (!this.on || p.distanceTo(H[0]) > 4) H.forEach((q) => q.copy(p));
        v = max(v, p.distanceTo(H[0]) / max(dt, 0.004));
        for (let i = GK_N - 1; i > 0; i--) H[i].copy(H[i - 1]);
        H[0].copy(p);
      }
      this.on = 1;
      // 速いほど、段がすすむほど、明るい
      this.k = damp(this.k, act ? smooth((v - 3.5) / 7) * (0.62 + 0.19 * n.phase) : 0, act && v > 4 ? 16 : 5, dt);
      this.m.visible = this.k > 0.02;
      if (!this.m.visible) return;
      this.col.set(GK_COL[id] || "#ffffff");
      let P = this.p,
        C = this.c,
        w0 = id === "ryu" || id === "gasha" || id === "jorou" ? 0.13 : 0.085;
      for (let e = 0; e < 2; e++)
        for (let i = 0; i < GK_N; i++) {
          let H = this.h[e],
            j = (e * GK_N + i) * 6,
            u = 1 - i / (GK_N - 1),
            w = w0 * (0.25 + 0.75 * u) * min(1, i * 0.5 + 0.4),
            f = this.k * u * u;
          gkA.copy(H[max(0, i - 1)]).sub(H[min(GK_N - 1, i + 1)]);
          gkB.copy(cam.position).sub(H[i]);
          gkC.crossVectors(gkA, gkB);
          gkC.lengthSq() < 1e-9 ? gkC.set(0, 1, 0) : gkC.normalize();
          for (let s = 0; s < 2; s++) {
            let k = (s ? 1 : -1) * w;
            P[j + s * 3] = H[i].x + gkC.x * k;
            P[j + s * 3 + 1] = H[i].y + gkC.y * k;
            P[j + s * 3 + 2] = H[i].z + gkC.z * k;
            C[j + s * 3] = (this.col.r + 0.35 * u) * f;
            C[j + s * 3 + 1] = (this.col.g + 0.35 * u) * f;
            C[j + s * 3 + 2] = (this.col.b + 0.35 * u) * f;
          }
        }
      this.g.attributes.position.needsUpdate = !0;
      this.g.attributes.co.needsUpdate = !0;
    }
  };
function gankou(s, n, dt, cam) {
  if (s.id === "orochi" || s.id === "kage") return; // 首は八本 / 影は目をもたない
  s.gk = s.gk || new gankouFx(s.stage.scene);
  s.gk.update(s.b, s.id, n, dt, cam);
}
