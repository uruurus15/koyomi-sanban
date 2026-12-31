/* 影こよみのかたち: こよみの模型をもう一つつくり、色をすべて夜の側へうつす。
   橙の毛は月の銀、白い衣は墨、赤い袴は藍の夜、琥珀の目は紅。 */
var KG_COL = { ushi: "#ff7a48", musha: "#7aa4ff", ryu: "#6ae0ff", kyubi: "#d47aff", tengu: "#7affc0", tanuki: "#ffd05c", kappa: "#5cf0b8", fura: "#ffe05c", gasha: "#a8ff8a", jorou: "#ff7a9c", shuten: "#ffa050", karakuri: "#ff8a9c", orochi: "#7affa8", hoo: "#ffb04a" },
  kgHue = (r, g, b) => {
    let M = max(r, g, b),
      m = min(r, g, b),
      d = M - m,
      l = (M + m) / 2,
      s = d < 1e-4 ? 0 : d / (1 - abs(2 * l - 1) + 1e-4),
      h = d < 1e-4 ? 0 : M === r ? ((g - b) / d + 6) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return [h * 60, min(1, s), l];
  },
  kgRgb = (h, s, l) => {
    let c = (1 - abs(2 * l - 1)) * s,
      q = (((h % 360) + 360) % 360) / 60,
      x = c * (1 - abs((q % 2) - 1)),
      m = l - c / 2,
      p = q < 1 ? [c, x, 0] : q < 2 ? [x, c, 0] : q < 3 ? [0, c, x] : q < 4 ? [0, x, c] : q < 5 ? [x, 0, c] : [c, 0, x];
    return [p[0] + m, p[1] + m, p[2] + m];
  },
  /** ひとつの色を、夜の側の色へ */
  kgShade = (r, g, b) => {
    let [h, s, l] = kgHue(r, g, b);
    let c = max(r, g, b) - min(r, g, b);
    if (c < 0.07 || (h > 190 && h < 300 && l > 0.6)) return kgRgb(256, 0.3, 0.1 + 0.2 * l * l); // 白・灰 → 墨
    if (h > 200 && h < 290) return kgRgb(340, s * 0.8, l * 0.8); // 藍の帯 → 紅の帯
    if (h < 11 || h > 330) return kgRgb(248, min(0.62, s * 0.7), l * 0.62 + 0.02); // 赤 → 藍の夜
    if (h > 40 && h < 62 && s > 0.45 && l > 0.3 && l < 0.72) return kgRgb(228, 0.3, 0.3 + l * 0.7); // 金 → 銀
    if (l > 0.8) return kgRgb(262, 0.3, l * 0.98); // 毛の明るい所
    return kgRgb(252, 0.17 + 0.16 * (1 - l), min(0.95, l * 1.12 + 0.12 * smooth((l - 0.25) / 0.3))); // 橙の毛 → 月の銀
  },
  /** 顔。肌は青白く、目は紅く */
  kgFace = (r, g, b) => {
    let [h, s, l] = kgHue(r, g, b);
    if (l > 0.93) return [r, g, b];
    if (h < 60 && l > 0.7) return kgRgb(278, 0.3, min(0.97, l * 1.0)); // 肌
    if (h < 60 || h > 320) return kgRgb(h > 24 && h < 60 ? 348 : 338, min(1, s * 1.05), l * 0.92);
    return [r * 0.8, g * 0.8, b];
  },
  kgPaint = (tex, f) => {
    let c = tex.image,
      g = c.getContext("2d"),
      D = g.getImageData(0, 0, c.width, c.height),
      a = D.data,
      memo = new Map();
    for (let i = 0; i < a.length; i += 4) {
      if (!a[i + 3]) continue;
      let k = ((a[i] >> 2) << 12) | ((a[i + 1] >> 2) << 6) | (a[i + 2] >> 2),
        v = memo.get(k);
      v === undefined && memo.set(k, (v = f(a[i] / 255, a[i + 1] / 255, a[i + 2] / 255).map((q) => clamp(q) * 255)));
      a[i] = v[0];
      a[i + 1] = v[1];
      a[i + 2] = v[2];
    }
    g.putImageData(D, 0, 0);
    tex.needsUpdate = !0;
  },
  KageModel = class {
    constructor(scene) {
      let H = (this.H = new ep(scene));
      this.S = H.S;
      this.root = H.root;
      this.hebi = new KageHebi(scene);
      this.tori = new HooFx(scene, null, 1);
      this.root.scale.setScalar(1.12);
      H.S.uRim.value.set("#a08cff");
      H.S.uRimK.value = 0.95;
      let done = new Set(),
        face = new Set();
      H.face && H.face.mats && H.face.mats.forEach((m) => face.add(m));
      let paint = (t, f) => t && t.image && t.image.getContext && !done.has(t.image) && (done.add(t.image), kgPaint(t, f));
      paint(H.T0.map, kgShade);
      paint(H.T0.tmap, kgShade);
      H.root.traverse((o) => {
        if (!o.isMesh) return;
        let m = o.material,
          A = o.geometry.attributes,
          fc = !o.userData.ink || (m.map && m.map !== H.T0.map && m.map !== H.T0.tmap);
        paint(m.map, fc ? kgFace : kgShade);
        for (let k in m.uniforms || {}) {
          let v = m.uniforms[k].value;
          v && v.isTexture && paint(v, kgFace);
        }
        if (A.lc && !o.geometry.userData.kg) {
          o.geometry.userData.kg = 1;
          for (let i = 0; i < A.lc.count; i++) A.lc.setXYZ(i, 0.045, 0.03, 0.11);
          if (A.st)
            for (let i = 0; i < A.st.count; i++) {
              let q = (A.st.getX(i) + A.st.getY(i) + A.st.getZ(i)) / 3;
              A.st.setXYZ(i, q * 0.86, q * 0.82, min(1, q * 1.3));
            }
        }
      });
      let P = H.fire.material;
      P.fragmentShader = P.fragmentShader.replace("vec3(0.05, 0.26, 1.0)", "vec3(0.42, 0.06, 0.95)").replace("vec3(0.24, 0.72, 1.12)", "vec3(0.95, 0.36, 1.15)").replace("vec3(1.12, 1.22, 1.25)", "vec3(1.25, 1.08, 1.3)");
      H.halo.material.color.set("#c86aff");
      this.tip = H.tip;
      this.tip0 = H.tip0;
      this.mouth = vec();
      this.hands = [H.tip, H.tip];
      this.px = 0;
      this.pz = 0;
      this.mv = 0;
      this.t = 0;
      // 大技の、九つの影の尾
      this.nine = new sp(scene);
      this.nine.u.uC.value.set("#6a18d8");
      this.nine.u.uC2.value.set("#f6d8ff");
      this.shot = 0;
      // 影うつし: 頭の上にうかぶ字
      this.sign = new Mesh(
        new CircleGeometry(0.75, 40),
        new ShaderMaterial({
          transparent: !0,
          depthWrite: !1,
          depthTest: !1,
          uniforms: { map: { value: null }, uC: { value: new Color("#ffffff") }, uK: { value: 0 }, uT: { value: 0 } },
          vertexShader: "varying vec2 v; uniform float uK; void main(){ v = uv; vec4 p = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0); p.xy += position.xy * (0.6 + 0.4 * uK); gl_Position = projectionMatrix * p; }",
          fragmentShader: `uniform sampler2D map; uniform vec3 uC; uniform float uK, uT; varying vec2 v; void main(){ vec2 p = v - 0.5; float l = length(p), t = texture2D(map, v).r; float disc = smoothstep(0.5, 0.47, l), a = uK * disc; vec3 c = vec3(0.05, 0.03, 0.14) * (1.0 - t) * 0.8 + mix(uC, vec3(1.0), t * 0.45) * t * 1.25 + uC * 0.25 * smoothstep(0.34, 0.5, l); gl_FragColor = vec4(c * a, a * max(t, 0.72));${GLSL_CS}}`,
          blending: CustomBlending,
          blendSrc: OneFactor,
          blendDst: OneMinusSrcAlpha,
        }),
      );
      this.sign.renderOrder = 8;
      this.sign.visible = !1;
      this.sign.frustumCulled = !1;
      scene.add(this.sign);
      this.signs = {};
      // 水月: 水にうつる、安全な月
      this.moons = [0, 1].map(() => {
        let m = new Mesh(
          new CircleGeometry(1, 56),
          new ShaderMaterial({
            transparent: !0,
            depthWrite: !1,
            uniforms: { uK: { value: 0 }, uT: { value: 0 } },
            vertexShader: "varying vec2 v; void main(){ v = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
            fragmentShader: `uniform float uK, uT; varying vec2 v; ${GLSL_NOISE} void main(){ float l = length(v); vec2 q = v + 0.02 * sin(v.yx * 14.0 + uT * 3.0); float n = fbm(q * 2.2 + 4.0); vec3 c = vec3(1.0, 0.97, 0.86) * (1.0 - 0.24 * smoothstep(0.42, 0.62, n)); c = mix(c, vec3(1.15), smoothstep(0.05, 0.0, abs(l - 0.93)) * 0.8); float a = uK * smoothstep(1.0, 0.975, l) * 0.86; gl_FragColor = vec4(c * a, a);${GLSL_CS}}`,
            blending: CustomBlending,
            blendSrc: OneFactor,
            blendDst: OneMinusSrcAlpha,
          }),
        );
        m.rotation.x = -PI / 2;
        m.renderOrder = 2;
        m.visible = !1;
        scene.add(m);
        return m;
      });
    }
    update(f, b, dt, st = b.st, t = b.t) {
      let D = b.d,
        S = this.S;
      this.t += dt;
      this.hebi.update(f, dt);
      this.tori.update(f, f.b, dt, this);
      let v = hypot(b.x - this.px, b.z - this.pz) / max(dt, 0.004);
      this.px = b.x;
      this.pz = b.z;
      this.mv = damp(this.mv, v > 40 ? 0 : clamp(v / 5.4), 12, dt);
      let an = D.an,
        o = { anim: "", t: 0, move: 0, guard: 1, look: [-0.22, 0] },
        dir = b.dir;
      if (st === "intro") {
        let q = t / 60;
        o = q > 1.5 && q < 2.4 ? { anim: "charge", t: 30, mood: "fierce" } : { show: "B", shut: q < 0.9 ? 1 : 0, look: [0.02, 0.1], mood: q > 1.2 ? "fierce" : undefined };
      } else if (st === "dead") o = { anim: "dead", t };
      else if (st === "down") o = b.downT - t < 22 ? { guard: 1 } : { anim: "down", t: min(t, 26 + 2 * sin(t * 0.1)) };
      else if (st === "break") o = t < 26 ? { anim: "hurt", t: min(t, 14) } : t < 62 ? { guard: 1, low: 1, look: [0.24, 0] } : { anim: "special", t: 20 + (t - 62) * 0.7 };
      else if (st === "move" && an) {
        o = { anim: an[0], t: an[1], move: an[0] === "charge" ? this.mv * 0.6 : 0, mood: b.mv && b.mv.id === "kagami" ? "fierce" : undefined };
        b.mv && b.mv.id === "suigetsu" && t > 26 && (o = { guard: 1, low: 1, shut: 1, look: [0.3, 0] }); // 目をとじ、月を待つ
        an[0] === "dodge" && D.da !== undefined && b.mv && b.mv.id === "sakeru" && t < 14 && (dir = D.da);
      } else o.move = this.mv;
      this.dr = this.dr === undefined ? dir : dampAng(this.dr, dir, 26, dt);
      let run = !o.anim && this.mv > 0.3 && !b.strafe;
      this.H.update({ x: b.x, y: b.y || 0, z: b.z, dir: this.dr, dt, move: 0, win: !1, wave: !1, vs: 0, breeze: 0.5, chg: (D.chg || 0) * 2.2, ...o });
      st !== "move" && (D.chg = 0);
      S.uFade.value = b.vis ?? 1;
      let dis = (S.uDis.value = st === "dead" ? clamp((t - 74) / 90) : 0);
      S.uDisC.value.set("#c07aff");
      this.root.visible = dis < 1 && (b.vis ?? 1) > 0.02;
      this.H.flame.visible = this.H.flame.visible && st !== "dead";
      this.root.updateMatrixWorld(!0);
      this.head3(this.mouth);
      let mv = st === "move" && b.mv,
        sp9 = mv && mv.id === "kokono";
      sp9 || (this.shot = 0);
      for (; sp9 && this.shot < 9 && t >= 50 + this.shot * 6;) this.nine.fire(this.shot++);
      this.nine.update(dt, sp9 ? "special" : "", sp9 ? t * 0.8 : 0, b.x, b.z, Cam.dir, !1);
      // 字
      let who = mv && mv.id === "utsushi" ? D.cp : "",
        s = this.sign,
        k = who ? smooth(t / 9) * (1 - smooth((t - 96) / 24)) : 0;
      s.visible = k > 0.01;
      if (s.visible) {
        let q = (this.signs[who] = this.signs[who] || kgMirrorTex(KG_SIGN[who]));
        s.material.uniforms.map.value = q;
        s.material.uniforms.uC.value.set(KG_COL[who]);
        s.material.uniforms.uK.value = k;
        s.position.set(b.x, 3.1 + 0.06 * sin(this.t * 3), b.z);
      }
      cur && cur.id === "kage" && cur.stage.light && cur.stage.light(k > 0.3 ? who : "");
      let L = mv && mv.id === "suigetsu" ? mv.d.at : [];
      this.moons.forEach((m, i) => {
        let q = L[i],
          a = q ? smooth((t - q[3]) / 16) * (1 - smooth((t - q[3] - q[4] - 6) / 14)) : 0;
        m.visible = a > 0.01;
        if (!m.visible) return;
        m.position.set(q[0], 0.03, q[1]);
        m.scale.setScalar(q[2] * (0.7 + 0.3 * a));
        m.material.uniforms.uK.value = a;
        m.material.uniforms.uT.value = this.t;
      });
    }
    head3(v) {
      return v.setFromMatrixPosition(this.H.head.matrixWorld);
    }
  };
