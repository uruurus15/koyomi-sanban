/* 風神雷神の術: つむじ風・かみなり・稲妻・大太鼓・風の壁・けんかの雲 */
var FR_WC = ["#e8fff6", "#a4f0d8", "#58d4b8", "#ffffff"],
  FR_LC = ["#fff8d0", "#ffd84c", "#ffa62c", "#c89cff"],
  frPick = (L) => L[(Rt() * L.length) | 0],
  /** 天からの一打。金いろに、むらさきのふち */
  frRaku = (x, z, r, quiet) => {
    Je.set(x + (Rt() - 0.5) * 5, 22, z + (Rt() - 0.5) * 5);
    ln.set(x, 0, z);
    fx.bolts.add(Je, ln, { w: 0.2 + r * 0.07, amp: 1.7, life: 0.3, c: "#ffb428" });
    r > 2.4 && fx.bolts.add(Je.clone().add(vec(2, 0, 1)), ln, { w: 0.14 + r * 0.04, amp: 2.2, life: 0.24, c: "#b070ff" });
    fx.flash(x, 1.5, z, 0.7, "#ffe08a");
    fx.ring(x, z, "#ffdc70", r * 1.35, 0.3);
    fx.dot({ x, y: 0.5, z, r0: r * 0.7, r1: r * 1.25, life: 0.17, c: "#ffd860", k: 7 });
    for (let k = 0; k < 10; k++) {
      let a = (k / 10) * TAU + Rt();
      fx.dot({ x: x + sin(a) * 0.3, y: 0.2, z: z + cos(a) * 0.3, vx: sin(a) * 7, vy: 2 + Rt() * 5, vz: cos(a) * 7, g: 9, r0: 0.3, r1: 0.06, k: k % 3 ? 1 : 5, life: 0.5, c: frPick(FR_LC) });
    }
    quiet || (fx.kick(0.2 + r * 0.05), cur.stage.kick(0.4, x, z));
  },
  /** 風が、おうぎにふきぬける */
  frGust = (x, z, a, h, R, n = 1) => {
    for (let i = 0; i < 5 * n; i++) {
      let q = a + (Rt() - 0.5) * 2 * h * 0.9,
        L = R * (0.75 + Rt() * 0.3);
      fx.sl.add(x + sin(q) * 1.4, z + cos(q) * 1.4, x + sin(q) * L, z + cos(q) * L, { w: 0.62, y: 0.6 + Rt() * 1.5, c: "#8cf0d0", life: 0.34 });
    }
    for (let i = 0; i < 22 * n; i++) {
      let q = a + (Rt() - 0.5) * 2 * h,
        v = 14 + Rt() * 15,
        r = 1 + Rt() * 2.5;
      fx.dot({ x: x + sin(q) * r, y: 0.3 + Rt() * 2.2, z: z + cos(q) * r, vx: sin(q) * v, vy: Rt() * 1.6, vz: cos(q) * v, dr: 1.6, r0: i % 4 ? 0.32 : 0.5, r1: i % 4 ? 0.08 : 1.2, life: 0.4 + Rt() * 0.3, k: i % 4 ? 1 : 6, a: i % 4 ? 1 : 0.7, c: frPick(FR_WC), wait: Rt() * 0.1 });
    }
  },
  /** 雲をちぎったような、もくもく */
  frMoku = (x, y, z, n, r, C) => {
    for (let k = 0; k < n; k++) {
      let a = (k / n) * TAU + Rt();
      fx.dot({ x: x + sin(a) * r * 0.5, y: y + (Rt() - 0.3) * r * 0.6, z: z + cos(a) * r * 0.5, vx: sin(a) * r * 2.4, vy: 0.4 + Rt() * 1.6, vz: cos(a) * r * 2.4, dr: 3, r0: 0.3 + Rt() * 0.3, r1: 0.8 + Rt() * 0.5, life: 0.5 + Rt() * 0.3, k: 6, c: frPick(C) });
    }
  },
  FR_KUMO = [["#ffffff", "#e4fcf4", "#c8f0e8"], ["#4c4678", "#6c5c9c", "#f0c050"]],
  frFire = (q, s, kage) => {
    let L = q.look;
    if (L === "raku") frRaku(q.x, q.z, q.r, q.quiet);
    else if (L === "oroshi") {
      frMoku(q.x, 0.4, q.z, 14, q.r * 0.9, FR_KUMO[0]);
      fx.str.column(q.x, q.z, q.r * 0.8, "#2c9c88", "#f0fff4", 4);
      frGust(q.x, q.z, 0, PI, q.r * 1.5, 1);
      fx.kick(0.5);
      s.kick(0.8, q.x, q.z);
    } else if (L === "bachi") {
      for (let k = 0; k < 16; k++) {
        let a = q.a + (k / 15 - 0.5) * 2 * q.h,
          r = q.r * (0.6 + Rt() * 0.35);
        fx.dot({ x: q.x + sin(a) * r, y: 0.9 + Rt() * 0.7, z: q.z + cos(a) * r, vx: cos(a) * 9, vy: 1, vz: -sin(a) * 9, dr: 3, wait: k * 0.003, r0: 0.42, r1: 0.05, life: 0.26, k: k % 3 ? 1 : 5, c: frPick(FR_LC) });
      }
      fx.kick(0.16);
    } else if (L === "inazuma") {
      let e = min(q.len, 16);
      Je.set(q.x + sin(q.a) * 1.6, 1.5, q.z + cos(q.a) * 1.6);
      ln.set(q.x + sin(q.a) * e, 0.5, q.z + cos(q.a) * e);
      fx.bolts.add(Je, ln, { w: 0.3, amp: 0.8, life: 0.3, br: 0.7, c: kage ? "#b070ff" : "#ffb428" });
      for (let k = 0; k < 10; k++) {
        let l = 1.5 + (k / 10) * (e - 1.5);
        fx.dot({ x: q.x + sin(q.a) * l + (Rt() - 0.5) * q.w, y: 0.3 + Rt(), z: q.z + cos(q.a) * l + (Rt() - 0.5) * q.w, vy: 2 + Rt() * 3, g: 7, r0: 0.3, r1: 0.05, life: 0.4, k: k % 3 ? 1 : 5, c: frPick(FR_LC) });
      }
      q.quiet || (fx.kick(0.4), fx.flash(q.x, 1.6, q.z, 0.8, "#ffe08a"), s.kick(0.6, q.x, q.z));
    } else if (L === "oodaiko") {
      let r0 = q.r0 || 0,
        R = min(q.r, 13.6);
      for (let k = 0; k < (r0 ? 13 : 9); k++) {
        let a = (k / (r0 ? 13 : 9)) * TAU + Rt() * 0.4,
          r = lerp(r0, R, r0 ? 0.2 + Rt() * 0.7 : k ? 0.45 + Rt() * 0.45 : 0);
        k % 3 === 1 ? fx.str.column(sin(a) * r, cos(a) * r, 0.7, "#d87a18", "#fff6c8", 6) : frRaku(sin(a) * r, cos(a) * r, 1.8, 1);
      }
      fx.ring(q.x, q.z, "#fff0b0", R * 1.05, 0.5);
      fx.kick(1);
      whiteOut = 0.32;
      rumble(280, 1);
      s.kick(1, 0, 0);
    }
  },
  FuraFx = class {
    constructor(scene, m) {
      this.root = node(scene);
      this.m = m;
      this.uT = uni(0);
      // つむじ風: 白い筆の帯が巻く、口のひらいた筒
      let c = new CylinderGeometry(1, 1, 1, 26, 10, !0);
      c.translate(0, 0.5, 0);
      let mk = (k) => ({ uT: this.uT, uA: uni(1), uK: uni(k), uS: uni(0) }),
        ms = (u) =>
          shaderMat(
            "uniform float uT, uK, uS; varying vec2 v; varying float vF; void main(){ v = uv; vec3 p = position; float y = p.y, r = mix(0.22, 1.0, pow(y, 1.25)) * (uK > 0.5 ? 1.2 : 0.84); p.xz *= r; p.x += sin(y * 3.4 - uT * 6.0 + uS) * 0.2 * y; p.z += cos(y * 3.0 - uT * 5.0 + uS) * 0.2 * y; vec4 q = modelViewMatrix * vec4(p, 1.0); vec3 n = normalize(normalMatrix * normal); vF = abs(dot(n, normalize(-q.xyz))); gl_Position = projectionMatrix * q; }",
            `uniform float uT, uA, uK, uS; varying vec2 v; varying float vF; ${GLSL_NOISE} void main(){ float s = fract(v.x * 2.0 + v.y * (1.7 + uK) + uT * (2.3 + uK * 0.9) + uS), y = v.y, w = mix(0.62, 0.4, uK) * (0.75 + 0.5 * vn(vec2(v.x * 12.0 + uS, y * 5.0 - uT * 3.0))) * smoothstep(0.0, 0.1, y) * smoothstep(1.0, 0.8, y);
            float d = w - abs(s - 0.5) * 2.0, aa = fwidth(d) + 1e-3, a = smoothstep(0.0, aa, d); if (abs(fwidth(s)) > 0.4) a = 0.0; vec3 c = mix(vec3(0.02, 0.3, 0.32), vec3(0.16, 0.66, 0.58), smoothstep(0.05, 0.05 + aa, d)); c = mix(c, vec3(0.62, 1.0, 0.86), smoothstep(0.2, 0.2 + aa, d)); c = mix(c, vec3(1.0), smoothstep(0.38, 0.38 + aa, d)); a *= mix(0.95, 0.75, uK); if (a * uA < 0.02) discard; gl_FragColor = vec4(c, a * uA);`,
            u,
            { transparent: !0, depthWrite: !1, side: DoubleSide },
          );
      this.tm = Array.from({ length: 14 }, () => {
        let o = node(this.root),
          us = [0, 1].map((k) => {
            let u = mk(k),
              h = new Mesh(c, ms(u));
            h.renderOrder = 6 + k;
            h.frustumCulled = !1;
            o.add(h);
            return u;
          });
        o.visible = !1;
        return { o, us };
      });
      // 風の壁: 大嵐ではらう帯
      this.wu = { uT: this.uT, uA: uni(0) };
      let P = new tr(1, 1, 1, 1);
      this.wl = [0, 1].map(() => {
        let h = new Mesh(
          P,
          shaderMat(
            "varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
            `uniform float uT, uA; varying vec2 v; ${GLSL_NOISE} void main(){ float n = vn(vec2(v.x * 5.0 - uT * 7.0, v.y * 9.0)) * 0.6 + vn(vec2(v.x * 13.0 - uT * 12.0, v.y * 19.0)) * 0.4, q = n - 0.24 - v.y * 0.5, aa = fwidth(q) + 1e-3, a = smoothstep(0.0, aa, q) * smoothstep(0.0, 0.05, v.x); vec3 c = mix(vec3(0.05, 0.4, 0.4), vec3(0.3, 0.8, 0.68), smoothstep(0.04, 0.04 + aa, q)); c = mix(c, vec3(0.9, 1.0, 0.95), smoothstep(0.16, 0.16 + aa, q)); if (a * uA < 0.02) discard; gl_FragColor = vec4(c, a * uA * 0.9);`,
            this.wu,
            { transparent: !0, depthWrite: !1, side: DoubleSide },
          ),
        );
        h.renderOrder = 6;
        h.frustumCulled = !1;
        h.visible = !1;
        this.root.add(h);
        return h;
      });
    }
    update(f, b, dt, st, t, m) {
      let on = cur && cur.id === "fura" && mode !== "title";
      this.root.visible = on;
      if (!on) return;
      let T = (this.uT.value = m.t),
        fr = dt * 60,
        D = b.d,
        i = 0,
        mv = st === "move" && b.mv,
        d = mv && mv.d,
        id = mv ? mv.id : "";
      for (let s of f.shots) {
        if (s.kind !== "tsumuji" || i >= this.tm.length) continue;
        let w = this.tm[i++],
          q = min(1, s.t / 12) * min(1, s.life / 16);
        w.o.visible = !0;
        w.o.position.set(s.x, 0, s.z);
        w.o.scale.set(s.r * 1.45 * q, 2.7 * q, s.r * 1.45 * q);
        for (let u of w.us) ((u.uA.value = q), (u.uS.value = (s.sk || 0) * 7));
        fx.dots.add({ x: s.x, y: 0.06, z: s.z, r0: s.r * 1.75, life: 0.02, c: "#ff5a3a", a: 0.42 });
        Rt() < 0.5 * fr && ((this.a = Rt() * TAU), fx.dots.add({ x: s.x + sin(this.a) * s.r, y: Rt() * 2.2, z: s.z + cos(this.a) * s.r, vx: cos(this.a) * 6 + s.vx, vy: 1.6, vz: -sin(this.a) * 6 + s.vz, dr: 1.5, r0: 0.17, r1: 0.05, life: 0.36, k: Rt() < 0.5 ? 1 : 6, c: frPick(FR_WC) }));
      }
      for (; i < this.tm.length; i++) this.tm[i].o.visible = !1;
      let w = 0;
      for (let h of f.haz) {
        if (h.look !== "kazekabe" || w > 1 || f.over) continue;
        let q = this.wl[w++],
          on = h.t >= 0;
        q.visible = on;
        if (!on) continue;
        this.wu.uA.value = min(1, h.t / 14, (h.act - h.t) / 14);
        q.position.set(h.x + (sin(h.a) * h.len) / 2, 1.35, h.z + (cos(h.a) * h.len) / 2);
        q.rotation.set(0, h.a - PI / 2, 0);
        q.scale.set(h.len, 2.7, 1);
        for (let k = 0; k < 2; k++) {
          let l = Rt() * h.len;
          fx.dots.add({ x: h.x + sin(h.a) * l, y: 0.2 + Rt() * 1.6, z: h.z + cos(h.a) * l, vx: sin(h.a) * 14, vy: 0.8, vz: cos(h.a) * 14, dr: 1.2, r0: 0.3, r1: 0.08, life: 0.35, k: k ? 1 : 6, c: frPick(FR_WC) });
        }
      }
      for (; w < 2; w++) this.wl[w].visible = !1;
      if (st === "dead" || f.over || b.vis === 0) return;
      let W = m.o[0],
        R = m.o[1];
      // 雷神の太鼓から、ぱちぱち
      if (Rt() < 0.16 * fr) {
        let n = R.drums[(Rt() * FR_DN) | 0].matrixWorld.elements;
        fx.dot({ x: n[12], y: n[13], z: n[14], vx: (Rt() - 0.5) * 5, vy: Rt() * 4, vz: (Rt() - 0.5) * 5, r0: 0.3, r1: 0.05, life: 0.22, k: 5, c: frPick(FR_LC) });
      }
      // 風神の袋の口から、そよ風
      if (W.P.mo < 0.5 && Rt() < 0.05 * fr) {
        let p = W.hands[(Rt() * 2) | 0];
        fx.dot({ x: p.x, y: p.y, z: p.z, vx: (Rt() - 0.5) * 3, vy: Rt() * 1.5, vz: (Rt() - 0.5) * 3, r0: 0.12, r1: 0.3, life: 0.4, k: 6, a: 0.6, c: frPick(FR_WC) });
      }
      // 袋の口: 吹く風と、吸う風
      if (W.P.mo > 0.6 && st === "move") {
        let a = m.dir[0],
          x = (W.hands[0].x + W.hands[1].x) / 2,
          y = (W.hands[0].y + W.hands[1].y) / 2,
          z = (W.hands[0].z + W.hands[1].z) / 2,
          suck = id === "suiyose";
        if (W.P.op > 0.7) {
          for (let k = 0; k < 3 * fr; k++) {
            let q = a + (Rt() - 0.5) * 1.0,
              l = 3 + Rt() * 7;
            suck
              ? fx.dot({ x: x + sin(q) * l, y: 0.2 + Rt() * 2, z: z + cos(q) * l, vx: -sin(q) * 15, vy: 0.4, vz: -cos(q) * 15, r0: 0.1, r1: 0.4, life: l / 16, k: k ? 1 : 6, c: frPick(FR_WC) })
              : fx.dot({ x: x + sin(q) * 0.8, y: y - 0.3 + Rt() * 0.6, z: z + cos(q) * 0.8, vx: sin(q) * 21, vy: (Rt() - 0.6) * 3, vz: cos(q) * 21, dr: 1, r0: 0.4, r1: 0.12, life: 0.45, k: k ? 1 : 6, c: frPick(FR_WC) });
          }
          Rt() < 0.2 * fr && ((this.a = a + (Rt() - 0.5) * 0.9), suck || fx.sl.add(x, z, x + sin(this.a) * 9, z + cos(this.a) * 9, { w: 0.5, y: 0.5 + Rt() * 1.4, c: "#8cf0d0", life: 0.3 }));
        } else if (Rt() < 0.7 * fr) {
          // ためる: 口へ吸いこまれる
          let q = a + (Rt() - 0.5) * 2;
          fx.dot({ x: x + sin(q) * 3, y: y + (Rt() - 0.5) * 2, z: z + cos(q) * 3, vx: -sin(q) * 8, vz: -cos(q) * 8, r0: 0.08, r1: 0.26, life: 0.34, k: 1, c: frPick(FR_WC) });
        }
      }
      // かみなりをためる撥
      if ((id === "inazuma" || (id === "taiko" && t < d.W) || (id === "suiyose" && t > d.A + d.W - 26 && t < d.A + d.W)) && Rt() < 0.5 * fr) {
        let p = R.hands[0],
          q = R.hands[1];
        fx.bolts.add(p, q, { w: 0.1, amp: 0.4, life: 0.1, br: 0.5, c: "#ffc440" });
        fx.dot({ x: p.x, y: p.y, z: p.z, r0: 0.7, r1: 0.2, life: 0.1, k: 7, c: "#ffe890" });
      }
      if ((id === "kazenori" && d.run === 1) || (id === "hasami" && t > d.G + d.W && m.o[0].fw > 8))
        for (let k = 0; k < 2; k++) {
          let q = m.pos[k];
          if (id === "kazenori" && k !== D.who) continue;
          frMoku(q.x, 0.3, q.z, 1, 0.8, FR_KUMO[k]);
          fx.dot({ x: q.x + (Rt() - 0.5) * 2, y: 0.4 + Rt() * 2, z: q.z + (Rt() - 0.5) * 2, vx: -sin(m.dir[k]) * 9, vz: -cos(m.dir[k]) * 9, r0: 0.36, r1: 0.06, life: 0.35, k: 1, c: frPick(k ? FR_LC : FR_WC) });
        }
      // けんかの雲と、いかりのしるし
      if (st === "down" && D.fight && t < 92) {
        let x = (m.pos[0].x + m.pos[1].x) / 2,
          z = (m.pos[0].z + m.pos[1].z) / 2;
        Rt() < 0.75 * fr && frMoku(x + (Rt() - 0.5) * 1.6, 0.6 + Rt() * 1.6, z + (Rt() - 0.5) * 1.6, 1, 1.2, ["#ffffff", "#f8ecd8", "#e8dcd0"]);
        Rt() < 0.22 * fr && fx.dot({ x: x + (Rt() - 0.5) * 3, y: 1.4 + Rt() * 2, z: z + (Rt() - 0.5) * 3, vy: 2, r0: 0.35, r1: 0.7, life: 0.35, k: Rt() < 0.5 ? 5 : 7, c: Rt() < 0.5 ? "#ffd84c" : "#ff5a48" });
      }
      for (let k = 0; k < 2; k++) {
        let q = m.o[k],
          e = q.neck.matrixWorld.elements,
          x = e[12],
          y = e[13] + 1.5,
          z = e[14];
        // ひとつ巻きぞえをくうと、しばらく、むっとしている
        if ((D.itai[k] > 0 && D.itai[k] < 46) || (st === "down" && D.fight && t < 92)) {
          let pu = 0.62 + 0.12 * sin(T * 14);
          for (let j = 0; j < 4; j++) {
            let a = PI / 4 + (j * PI) / 2;
            Je.set(sin(a) * pu * 0.5, cos(a) * pu * 0.5, 0).applyQuaternion(camera.quaternion);
            fx.dots.add({ x: x + 0.5 + Je.x, y: y + 0.2 + Je.y, z: z + Je.z, r0: 0.3, life: 0.02, k: 4, c: "#ff3c30" });
          }
        }
        if ((st === "down" && (!D.fight || t > 110)))
          for (let j = 0; j < 4; j++) {
            let a = T * 4.2 * (k ? -1 : 1) + (j / 4) * TAU;
            fx.dots.add({ x: x + sin(a) * 0.95, y: y - 0.1 + 0.12 * sin(a * 2), z: z + cos(a) * 0.95, r0: 0.26, life: 0.02, k: 5, c: k ? "#ffe08a" : "#a8ffe0" });
          }
      }
    }
  },
  FR_EV = {
    frlead: (i, s, m) => (frMoku(i.x, 0.4, i.z, 6, 1, FR_KUMO[i.i]), fx.ring(i.x, i.z, i.i ? "#ffd860" : "#8cf0d0", 3, 0.35)),
    makizoe: (i, s, m) => {
      let q = m.pos[i.i];
      fx.spark(q.x, 2.2, q.z, 1.8, i.i ? "#8cf0d0" : "#ffd84c");
      frMoku(q.x, 1.4, q.z, 8, 1, FR_KUMO[i.i]);
      fx.kick(0.3);
      m.o[i.i].bump = 2;
      tell(["", i.i ? "風が、雷神をふきとばした" : "雷が、風神にあたった", ""][min(2, i.n)] || "", 1.8);
    },
    kenka: (i, s) => {
      tell("兄弟げんかだ。いまのうちに打て", 3);
      fx.kick(0.8);
      whiteOut = 0.2;
      rumble(260, 0.9);
      fx.ring(i.x, i.z, "#ffe890", 5, 0.5);
      frMoku(i.x, 1, i.z, 20, 2, ["#ffffff", "#f8ecd8", "#e8dcd0"]);
      s.pon && (s.pon(1.4), s.pon(1.4));
    },
    fukuro: (i) => {},
    tsumuji: (i, s, m) => {
      let p = m.o[0].hands[0];
      frGust(p.x, p.z, m.dir[0], 0.3, 4, 0.4);
    },
    toppu: (i, s, m) => (frGust(m.pos[0].x, m.pos[0].z, m.dir[0], 0.5, 9.4, 1.4), fx.kick(0.4), s.kick(0.6, m.pos[0].x, m.pos[0].z)),
    kazenori: (i, s, m) => (fx.kick(0.3), frMoku(m.pos[0].x, 0.3, m.pos[0].z, 8, 1.4, FR_KUMO[0]), i.duo && frMoku(m.pos[1].x, 0.3, m.pos[1].z, 8, 1.4, FR_KUMO[1])),
    bachi: (i, s, m) => {
      if (i.k !== 9) return;
      let p = m.hands[0],
        q = m.hands[1];
      fx.kick(0.6);
      rumble(120, 0.7);
      fx.chips((p.x + q.x) / 2, (p.z + q.z) / 2, 12, "#ffd860", 7);
    },
    frdon: (i, s, m) => {
      let k = (i.k * 3 + (i.k % 2)) % FR_DN,
        o = m.o[1];
      o.don(k);
      o.drums[k].updateWorldMatrix(!0, !1);
      let e = o.drums[k].matrixWorld.elements;
      fx.dot({ x: e[12], y: e[13], z: e[14], r0: 0.4, r1: i.big ? 2.6 : 1.7, life: 0.28, k: 2, c: "#ffe070" });
      for (let j = 0; j < 5; j++) fx.dot({ x: e[12], y: e[13], z: e[14], vx: (Rt() - 0.5) * 9, vy: Rt() * 6, vz: (Rt() - 0.5) * 9, r0: 0.3, r1: 0.05, life: 0.3, k: j % 2 ? 5 : 1, c: frPick(FR_LC) });
      fx.kick(i.big ? 0.22 : 0.1);
      i.big && (fx.ring(m.pos[1].x, m.pos[1].z, "#ffdc70", 3 + i.k, 0.4), rumble(60, 0.4 + i.k * 0.1));
    },
    inazuma: () => rumble(90, 0.6),
    kawari: (i, s, m) => {
      for (let k of i.i === 2 ? [0, 1] : [i.i]) frMoku(m.pos[k].x, 0.4, m.pos[k].z, 9, 1.4, FR_KUMO[k]);
    },
    chakuchi: (i, s) => {
      frMoku(i.x, 0.5, i.z, 14, 2, FR_KUMO[i.i]);
      fx.dust(i.x, i.z, 16, 1.8, s.dust, 8);
      fx.kick(0.7);
      rumble(160, 0.8);
      s.kick(0.9, i.x, i.z);
      s.pon && s.pon(1.2);
    },
    hasami: () => tell("はさみうちだ。ひきつけて、かわせ", 2.4),
    hachiawase: (i, s) => {
      tell("鉢合わせ", 1.4);
      fx.spark(i.x, 1.8, i.z, 3, "#ffe890");
      frRaku(i.x, i.z, 2.6);
      whiteOut = 0.3;
      fx.kick(1);
      rumble(260, 1);
      s.pon && (s.pon(1.6), s.pon(1.6), s.pon(1.6));
    },
    suiyose: () => tell("風が吸いよせる。まんなかから逃げろ", 2.8),
    oodaiko: (i) => i.out && tell("こんどは外だ", 1.2),
    oarashi: (i, s) => (tell("大嵐だ。風の壁といっしょに回れ", 2.8), fx.kick(0.6), s.kick(1)),
    roar: (i, s) => s.pon && (s.pon(1.2), s.pon(1.2), s.pon(1.2)),
    fire0: (i, s) => frFire(i.q, s),
  };
