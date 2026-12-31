function lw(i, t, e, n, s, r) {
  (Ho.subVectors(t, e).normalize(),
    S0.copy(n).addScaledVector(Ho, -n.dot(Ho)),
    S0.lengthSq() < 1e-5 && S0.set(0, 0, -1),
    S0.normalize(),
    h5.crossVectors(Ho, S0),
    S0.lerp(fw.copy(n).normalize(), r).normalize(),
    Ho.multiplyScalar(s),
    (i.matrixAutoUpdate = !1),
    i.matrix.makeBasis(h5, Ho, S0).setPosition(t),
    (i.matrixWorldNeedsUpdate = !0));
}
var cw = [
    [0, 5, -2.4],
    [3, 5.3, -4.7],
    [6.4, 6.1, -6.8],
    [9.6, 7.6, -8.3],
    [12, 9.9, -9.4],
    [13.2, 12.7, -10.2],
    [12.9, 15.6, -10.8],
  ],
  uw = [
    [0, 5, -2.4],
    [2, 4.7, -4.9],
    [5.1, 4.8, -6.7],
    [8.2, 6.4, -7.4],
    [9.9, 9.6, -7.3],
    [9.9, 13.3, -6.6],
    [8.3, 16.9, -5.8],
  ],
  ec = new Matrix4(),
  tp = new Matrix4(),
  hw = new Quaternion(),
  c5 = vec(1, 1, 1),
  u5 = vec(),
  h5 = vec(),
  Ho = vec(),
  S0 = vec(),
  fw = vec(),
  f5 = new Matrix4(),
  Vs = vec(),
  wa = vec(),
  Nn = vec(),
  ei = vec(),
  Lm = vec(),
  ic = vec(),
  An = vec(),
  d5 = vec(),
  Ta = vec(),
  Dm = vec(0, 1, 0),
  dw = vec(0, 0, 1),
  M0 = new Quaternion(),
  eh = new Quaternion(),
  zm = new Matrix4();
var Ve = (i) => ({ value: i }),
  As = (i) => new Color(i),
  Vo = `
{ float kM = max(1e-4, max(gl_FragColor.a, max(gl_FragColor.r, max(gl_FragColor.g, gl_FragColor.b)))); gl_FragColor.rgb /= kM;
#include <colorspace_fragment>
gl_FragColor.rgb *= kM; } }`,
  Rt = Math.random,
  Ws =
    "float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); } float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1,0)), f.x), mix(h21(i + vec2(0,1)), h21(i + vec2(1,1)), f.x), f.y); }",
  pw = { circle: 0, sector: 1, line: 2, ring: 3, safe: 4 },
  Wo = { blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlpha, transparent: !0, depthWrite: !1 },
  /** いま予測線を出しているか */
  LINE = !0,
  Telegraph = class {
    hide() {
      for (let m of this.pool) m.visible = !1;
    }
    constructor(t) {
      this.pool = [];
      let e = new tr(2, 2);
      e.rotateX(-PI / 2);
      for (let n = 0; n < 34; n++) {
        let s = {
            uK: Ve(0),
            uP: Ve(0),
            uHot: Ve(0),
            uT: Ve(0),
            uA: Ve(1),
            uR: Ve(new Vector4()),
            uS: Ve(new Vector2(1, 1)),
            uC: Ve(As("#ff3b2a")),
            uC2: Ve(As("#ffd08a")),
            uHole: Ve([0, 1, 2].map(() => vec())),
            uFix: Ve(0),
          },
          r = new Mesh(
            e,
            new ShaderMaterial({
              ...Wo,
              side: DoubleSide,
              polygonOffset: !0,
              polygonOffsetFactor: -3,
              polygonOffsetUnits: -3,
              uniforms: s,
              vertexShader:
                "uniform vec2 uS; varying vec2 vP; void main(){ vP = position.xz * uS; gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x * uS.x, 0.0, position.z * uS.y, 1.0); }",
              fragmentShader: `uniform float uK, uP, uHot, uT, uA, uFix; uniform vec4 uR; uniform vec3 uC, uC2, uHole[3]; varying vec2 vP; ${Ws}
        void main(){ vec2 p = vP; float d, f, l = length(p); if (uK < 0.5) { d = l - uR.x; f = l / uR.x; } else if (uK < 1.5) { float a = abs(atan(p.x, p.y)); d = max(max(l - uR.x, uR.y - l), uR.z > 3.1 ? -9.0 : (a - uR.z) * max(l, 0.3)); f = (l - uR.y) / (uR.x - uR.y); } else if (uK < 2.5) { p.y += uR.x * 0.5; d = max(abs(p.x) - uR.y * 0.5, max(-p.y, p.y - uR.x)); f = p.y / uR.x; } else if (uK < 3.5) { d = abs(l - uR.x) - uR.y * 0.5; f = 0.0; } else { d = l - uR.x; f = l / uR.x; }
          float hole = 0.0; if (uK > 3.5) { for (int i = 0; i < 3; i++) if (uHole[i].z > 0.0) { float e = uHole[i].z - length(p - uHole[i].xy); d = max(d, e); hole = max(hole, smoothstep(0.0, 0.05, e) * (0.35 + 0.2 * sin(uT * 9.0)) * smoothstep(uHole[i].z, 0.0, e) + smoothstep(0.13, 0.02, abs(e - 0.06)) + 0.7 * smoothstep(0.07, 0.01, abs(length(p - uHole[i].xy) - uHole[i].z * (1.0 - uP) ))); } }
          float aa = 0.02 + fwidth(d), in0 = smoothstep(aa, -aa, d); if (in0 + hole <= 0.001) discard; float edge = (smoothstep(0.115 + aa, 0.085, -d) + 0.55 * smoothstep(0.035 + aa, 0.012, abs(d + 0.21))) * in0, glow = smoothstep(0.95, 0.0, -d) * in0; float fill = uFix > 0.5 ? 0.6 : smoothstep(uP + 0.012, uP - 0.012, f) * step(uK, 3.6); float front = uFix > 0.5 ? 0.0 : smoothstep(0.05, 0.0, abs(f - uP)) * in0;
          float tex = 0.72 + 0.5 * smoothstep(0.36, 0.64, vn(p * 1.7 + uT * 0.5) * 0.65 + vn(p * 5.3 - uT * 0.7) * 0.35); vec3 c = mix(uC, uC2, clamp(front + uHot * 0.4, 0.0, 1.0)); float a = in0 * (0.17 + 0.23 * fill * tex + 0.14 * glow + 0.3 * uHot) + edge * 0.85 + front * 0.45; a = min(a, 0.95) * uA; vec3 o = c * a * (1.0 + 0.5 * uHot); vec3 safeC = vec3(0.35, 1.0, 0.85); o = o * (1.0 - min(hole, 1.0)) + safeC * hole * uA; a = max(a * 0.82, hole * uA * 0.5); gl_FragColor = vec4(o, a);${Vo}`,
            }),
          );
        ((r.visible = !1), (r.frustumCulled = !1), (r.renderOrder = 3), t.add(r), this.pool.push(r));
      }
    }
    update(t, e) {
      let n = 0;
      for (let s of t.haz) {
        if (t.over || s.hide || s.look === "none" || s.look === "numa" || n >= this.pool.length || (s.kind === "ring" && s.t >= 0)) continue;
        let r = s.t >= 0,
          o = r && (s.sweep || s.vz || s.look === "pillar");
        if (r && !o && s.t > s.act) continue;
        let a = this.pool[n++],
          u = a.material.uniforms,
          l = pw[s.kind],
          c = s.kind === "line" ? s.len : s.kind === "ring" ? max(s.r0 || 0, 1.2) : s.kind === "safe" ? 13.5 + 0.4 : s.r;
        ((u.uK.value = l),
          (u.uP.value = s.delay ? clamp(1 + s.t / s.delay) : 1),
          (u.uT.value = e),
          (u.uHot.value = r ? 1 : s.t > -9 ? 0.55 : 0),
          (u.uA.value = r && !o ? 1 - (s.t / max(1, s.act)) * 0.6 : clamp((s.t + s.delay) / 6 + 0.35)),
          (u.uFix.value = s.sweep && !r ? 0 : o ? 1 : 0));
        let h = s.look === "dash" || s.look === "dive";
        if ((u.uC.value.set(h ? "#ff6a1c" : "#ff3422"), u.uC2.value.set("#ffe0a0"), s.kind === "line"))
          (u.uR.value.set(s.len, s.w, 0, 0),
            u.uS.value.set(s.w / 2 + 0.2, s.len / 2 + 0.2),
            a.position.set(s.x + (sin(s.a) * s.len) / 2, 0.035 + n * 0.0012, s.z + (cos(s.a) * s.len) / 2),
            (a.rotation.y = s.a));
        else {
          u.uR.value.set(c, s.kind === "ring" ? s.w : s.r0 || 0, s.h || 0, 0);
          let f = c + (s.kind === "ring" ? s.w : 0) + 0.2;
          (u.uS.value.set(f, f), a.position.set(s.x, 0.035 + n * 0.0012, s.z), (a.rotation.y = s.kind === "sector" ? s.a : 0));
        }
        (s.kind === "safe" && u.uHole.value.forEach((f, p) => (s.safe[p] ? f.set(s.safe[p][0], s.safe[p][1], s.safe[p][2]) : f.set(0, 0, 0))),
          (a.visible = !0));
      }
      for (let s = n; s < this.pool.length; s++) this.pool[s].visible = !1;
    }
  },
  b5 = [
    [-1.3, 0],
    [-0.98, 0.13],
    [-0.66, 0.42],
    [-0.32, 0.78],
    [0, 0.98],
    [0.32, 1],
    [0.6, 0.84],
    [0.72, 0.58],
    [0.52, 0.68],
    [0.3, 0.58],
    [0.17, 0.36],
    [0.2, 0.13],
    [0.44, 0],
  ],
  y5 = { ike: ["#38a8e0", "#f4feff"], bolt: ["#2f6cf0", "#a8dcff"], ghost: ["#2f62ff", "#b8f0ff"], wave: ["#2c78c4", "#fff6ec"], mizu: ["#2a8c94", "#f4fff0"], foxring: ["#8a34f0", "#ffd0ff"], oni: ["#12a070", "#e0ffc8"], gale: ["#2f9c8c", "#f4ffe8"], ito: ["#d83c68", "#ffeef4"], haguruma: ["#c83c5c", "#ffe0a0"], don: ["#f07a1c", "#fff0b0"], "": ["#ff7a4a", "#ffe9cf"] },
  RingFx = class {
    constructor(t) {
      let n = b5.length,
        s = [],
        r = [],
        o = [];
      for (let p = 0; p <= 168; p++)
        b5.forEach((d, v) => {
          (s.push((p / 168) * TAU, v / (n - 1), 0), r.push(d[0], d[1]));
        });
      for (let p = 0; p < 168; p++)
        for (let d = 0; d < n - 1; d++) {
          let v = p * n + d;
          o.push(v, v + n, v + 1, v + 1, v + n, v + n + 1);
        }
      let a = new BufferGeometry();
      (a.setAttribute("position", new Float32Attr(s, 3)), a.setAttribute("pf", new Float32Attr(r, 2)), a.setIndex(o));
      let u = () => ({ uR: Ve(1), uW: Ve(1), uT: Ve(0), uA: Ve(1), uC: Ve(As("#fff")), uC2: Ve(As("#fff")), uH: Ve(1), uM: Ve(0) });
      this.sea = Array.from({ length: 6 }, () => {
        let p = u(),
          d = new Mesh(
            a,
            new ShaderMaterial({
              side: DoubleSide,
              uniforms: p,
              vertexShader: `attribute vec2 pf; uniform float uR, uW, uT, uH; varying float vV; varying vec2 vQ; ${Ws} void main(){ float a = position.x; vec2 d = vec2(sin(a), cos(a)), w = d * uR; float n = vn(w * 0.62 + 31.0), k = vn(w * 1.5 + uT * 0.7), pk = smoothstep(0.18, 0.86, n), h = uH * (0.4 + 0.85 * pk + 0.16 * k), r = uR + uW * (pf.x * (pf.x > 0.0 ? 0.62 + 0.62 * pk * pf.y : 1.0) ); vV = position.y; vQ = w; gl_Position = projectionMatrix * modelViewMatrix * vec4(d.x * r, pf.y * h + 0.02, d.y * r, 1.0); }`,
              fragmentShader: `uniform float uT; uniform vec3 uC, uC2; varying float vV; varying vec2 vQ; ${Ws} float cel(vec2 p){ vec2 i = floor(p), f = fract(p); float d = 1.0; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = vec2(float(x), float(y)); d = min(d, length(g + vec2(h21(i + g), h21(i + g + vec2(17.3, 5.1))) - f)); } return d; }
        void main(){ float v = vV; vec2 nd = normalize(vQ); float b = cel(vQ * 2.6 + nd * (v * 7.0 - uT * 1.4)), s = vn(vQ * 3.4 + nd * v * 1.6), s2 = vn(vQ * 8.0 + nd * v * 2.6), cl = vn(vQ * 3.1 + 7.0), aa = fwidth(v) + 1e-4, f0 = 0.5 - 0.17 * smoothstep(0.35, 0.8, cl) + 0.07 * b, f1 = 0.6 + 0.27 * smoothstep(0.5, 0.85, vn(vQ * 4.6 + 21.0)) * smoothstep(0.3, 0.7, cl) + 0.05 * b, e = min(v - f0, f1 - v);
        float ff = vn(vQ * 2.3 + 3.0); if (v > 0.99 - 0.06 * b || v < 0.03 + 0.1 * b) discard;
        vec3 dk = uC * vec3(0.32, 0.36, 0.55), lt = mix(uC, uC2, 0.42), c = v < 0.45 ? mix(uC, dk, smoothstep(0.62, 0.6, s * 0.7 + v)) : mix(dk, uC, smoothstep(0.46, 0.48, s)); c = mix(c, lt, smoothstep(0.66, 0.68, s2 * 0.55 + s * 0.45)); if (v > 0.6) c *= 0.62 + 0.38 * smoothstep(0.66, 0.76, v);
        c = mix(uC * uC * 0.16, c, smoothstep(0.028, 0.028 + aa, -e)); vec3 fo = mix(uC2, mix(uC2, uC, 0.42), smoothstep(0.5, 0.53, b + 0.22 * smoothstep(0.52, 0.64, v))); c = mix(c, fo, smoothstep(0.0, aa, e)); float ft = max(v - (0.99 - 0.11 * ff * ff - 0.03 * b), 0.05 + 0.12 * b * ff - v); c = mix(c, uC2, smoothstep(0.0, aa, ft)); gl_FragColor = vec4(c, 1.0);
#include <colorspace_fragment>
}`,
            }),
          );
        return ((d.visible = !1), (d.frustumCulled = !1), t.add(d), d);
      });
      let l = [],
        c = [],
        h = 120;
      for (let p = 0; p <= h; p++) for (let d = 0; d < 4; d++) l.push((p / h) * TAU, d, 0);
      for (let p = 0; p < h; p++)
        for (let d of [0, 2]) {
          let v = p * 4 + d;
          c.push(v, v + 4, v + 1, v + 1, v + 4, v + 5);
        }
      let f = new BufferGeometry();
      (f.setAttribute("position", new Float32Attr(l, 3)),
        f.setIndex(c),
        (this.wall = Array.from({ length: 6 }, () => {
          let p = u(),
            d = new Mesh(
              f,
              new ShaderMaterial({
                ...Wo,
                side: DoubleSide,
                uniforms: p,
                vertexShader:
                  "uniform float uR, uW, uH; varying vec3 vU; void main(){ float a = position.x, j = position.y, r = uR + uW * (j < 0.5 ? -1.5 : j < 1.5 ? 0.9 : j < 2.5 ? 0.0 : 0.15), y = j < 2.5 ? 0.05 : uH; vU = vec3(a * uR, j < 1.5 ? j : j - 2.0, j < 1.5 ? 0.0 : 1.0); gl_Position = projectionMatrix * modelViewMatrix * vec4(sin(a) * r, y, cos(a) * r, 1.0); }",
                fragmentShader: `uniform float uT, uA, uH, uM; uniform vec3 uC, uC2; varying vec3 vU; ${Ws} float jag(float x, float s){ float i = floor(x), f = x - i; return mix(h21(vec2(i, s)), h21(vec2(i + 1.0, s)), f); }
        float zig(float x, float s, float k){ return uH * (k + 0.62 * (jag(x * 1.25, s) - 0.5) + 0.24 * (jag(x * 4.3, s + 3.0) - 0.5)); } float dl(float x, float y, float s, float k){ float h = zig(x, s, k), g = (zig(x + 0.02, s, k) - h) / 0.02; return abs(y - h) / sqrt(1.0 + g * g); }
        void main(){ float x = vU.x, y = vU.y * uH, a = 0.0; vec3 c = vec3(0.0); if (vU.z < 0.5) { float e = 1.0 - abs(vU.y - 0.62) / 0.62, n = vn(vec2(x * 1.7, floor(uT * 14.0))); e = clamp(e, 0.0, 1.0); c = uC * e * e * (0.45 + 0.5 * n); a = e * e * 0.18; }
        else if (uM < 0.5) { float s = floor(uT * 15.0), d = dl(x, y, s, 0.46), d2 = dl(x + 31.0, y, s + 9.0, 0.3), i = floor(x * 0.75), k = h21(vec2(i, s + 2.0)), sx = (i + 0.5 + (jag(y * 5.0, s + i) - 0.5) * 0.6) / 0.75, d3 = k < 0.45 ? abs(x - sx) + 0.03 * y / uH : 9.0, w = min(d, d2 * 1.6), body; w = min(w, d3 * 1.7); body = smoothstep(0.105, 0.085, w); c = mix(uC * uC * 0.3, uC * 1.15, smoothstep(0.1, 0.075, w)); c = mix(c, vec3(1.2, 1.32, 1.45), smoothstep(0.055, 0.04, w)); a = body; float gl = exp(-w * 6.5) * 0.55 * smoothstep(1.0, 0.7, vU.y) * smoothstep(0.0, 0.1, vU.y); c = c * a + uC * gl * (1.0 - a); a = a + gl * 0.12 * (1.0 - a); }
        else { float t = uT * 1.2, n = vn(vec2(x * 1.25, vU.y * 1.2 - t * 2.4)) * 0.62 + vn(vec2(x * 2.9 + 9.0, vU.y * 2.1 - t * 4.1)) * 0.38, q = n * 1.25 + 0.2 - vU.y * 1.12, aa = fwidth(q) + 1e-4; a = smoothstep(0.0, aa, q); c = mix(uC * uC * 0.3, uC, smoothstep(0.05, 0.05 + aa, q)); c = mix(c, mix(uC, uC2, 0.55), smoothstep(0.2, 0.2 + aa, q)); c = mix(c, uC2 * 0.95, smoothstep(0.44, 0.44 + aa, q)); c = mix(c, vec3(1.02), smoothstep(0.8, 0.8 + aa, q)); a *= 0.94; c = c * a; }
        gl_FragColor = vec4(c, a) * uA;${Vo}`,
              }),
            );
          return ((d.visible = !1), (d.frustumCulled = !1), (d.renderOrder = 5), t.add(d), d);
        })));
    }
    update(t, e, n, s) {
      let r = 0,
        o = 0;
      for (let a of t.haz)
        if (a.kind === "ring" && a.t >= 0 && a.look !== "toguro") {
          let u = a.look,
            l = u === "wave" || u === "mizu" || u === "ike",
            c = l ? this.sea[r++] : this.wall[o++];
          if (!c) continue;
          let h = c.material.uniforms,
            f = clamp((a.r - a.rr) / 2.2),
            p = clamp((a.rr - (a.r0 || 0) + 0.7) / 1.6);
          ((c.visible = !0),
            c.position.set(a.x, 0, a.z),
            (a.sm ??= atan2(a.x - t.p.x, a.z - t.p.z)),
            (c.rotation.y = a.sm),
            (h.uR.value = a.rr),
            (h.uW.value = a.w),
            (h.uT.value = e),
            (h.uA.value = clamp((a.r - a.rr) / 1.5)),
            (h.uH.value = (l ? 1.45 : u === "bolt" ? 1.25 : 1.15) * p * (l ? f : 1)),
            (h.uM.value = u === "bolt" ? 0 : 1));
          let d = y5[u] || y5[""];
          if ((h.uC.value.set(d[0]), h.uC2.value.set(d[1]), l && n > 0 && f > 0.5))
            for (let v = 0; v < 3; v++) {
              let m = Rt() * TAU,
                g = a.rr + a.w * 0.5;
              s.add(
                v < 3
                  ? {
                      x: a.x + sin(m) * g,
                      y: 0.75 + Rt() * 0.5,
                      z: a.z + cos(m) * g,
                      vx: sin(m) * 5,
                      vy: 1.5 + Rt() * 3,
                      vz: cos(m) * 5,
                      g: 13,
                      r0: 0.09 + Rt() * 0.13,
                      r1: 0.05,
                      life: 0.5,
                      c: "#d8ecff",
                      k: 9,
                    }
                  : {
                      x: a.x + sin(m) * g,
                      y: 0.15,
                      z: a.z + cos(m) * g,
                      vx: sin(m) * 3,
                      vy: 0.6,
                      vz: cos(m) * 3,
                      r0: 0.22,
                      r1: 0.6,
                      life: 0.4,
                      c: "#f2f0f4",
                      k: 6,
                    },
              );
            }
        }
      for (; r < 6; r++) this.sea[r].visible = !1;
      for (; o < 6; o++) this.wall[o].visible = !1;
    }
  },
  Trail = class {
    constructor(t, e, n, s = 20, r = 0.16, o = 0.75) {
      ((this.n = s), (this.life = r), (this.Q = []), (this.no = 0));
      let a = (this.N = (s - 1) * Nm + 1),
        u = new BufferGeometry();
      ((this.P = new Float32Array(a * 6)),
        (this.A = new Float32Array(a * 6)),
        u.setAttribute("position", (this.ap = new Ei(this.P, 3))),
        u.setAttribute("q", (this.aa = new Ei(this.A, 3))));
      let l = [];
      for (let c = 0; c < a - 1; c++) {
        let h = c * 2;
        l.push(h, h + 1, h + 2, h + 1, h + 3, h + 2);
      }
      (u.setIndex(l),
        (this.u = { uC: Ve(As(e)), uC2: Ve(As(n)), uK: Ve(1) }),
        (this.m = new Mesh(
          u,
          new ShaderMaterial({
            ...Wo,
            side: DoubleSide,
            uniforms: this.u,
            vertexShader:
              "attribute vec3 q; varying vec3 v; void main(){ v = q; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
            fragmentShader: `uniform vec3 uC, uC2; uniform float uK; varying vec3 v; ${Ws} void main(){ float k = clamp(v.x, 0.0, 1.0), y = clamp(v.y, 0.0, 1.0), n = vn(vec2(y * 11.0, v.z * 0.22)) * 0.55 + vn(vec2(y * 31.0 + 7.0, v.z * 0.34)) * 0.45, w = fwidth(y) + 0.004, q = y + (n - 0.5) * 0.3; float a = smoothstep(-0.05, 0.06, k * 0.95 + y * 0.8 - 0.42 - n) * smoothstep(0.0, 0.06, k) * uK, ink = smoothstep(0.955 - w, 0.955 + w, y); vec3 c = mix(uC * 0.8, mix(uC, uC2, 0.34), smoothstep(0.36, 0.42, q)); c = mix(c, mix(uC, uC2, 0.74), smoothstep(0.66, 0.71, q)); c = mix(c, uC2 * 1.12, smoothstep(0.86, 0.9, q + 0.05 * k)); c = mix(c, uC * uC * 0.16, ink); a *= mix(0.66, 0.96, max(ink, smoothstep(0.3, 0.8, q))); gl_FragColor = vec4(c * a, a * ${(1 - o * 0.45).toFixed(2)});${Vo}`,
          }),
        )),
        (this.m.frustumCulled = !1),
        (this.m.renderOrder = 6),
        t.add(this.m));
    }
    update(t, e, n, s) {
      let { Q: r, P: o, A: a, N: u } = this;
      for (let h of r) h.t += t;
      for (; r.length && r[r.length - 1].t > this.life;) r.pop();
      if (e) {
        let h = r.length >= this.n ? r.pop() : { a: vec(), b: vec() };
        ((h.t = 0), (h.id = this.no++), h.a.copy(n), h.b.copy(s), r.unshift(h));
      }
      let l = r.length;
      if (((this.m.visible = l > 1), l < 2)) return;
      let c = l - 1;
      for (let h = 0; h < u; h++) {
        let f = min(c, h / Nm),
          p = min(c - 1, f | 0),
          d = f - p,
          v = r[max(0, p - 1)],
          m = r[p],
          g = r[p + 1],
          _ = r[min(c, p + 2)],
          b = clamp(1 - lerp(m.t, g.t, d) / this.life) * (h / Nm > c ? 0 : 1),
          S = (1 - b) ** 1.3 * 0.86,
          M = h * 6;
        for (let x = 0; x < 3; x++) {
          let A = mw[x],
            E = (R) =>
              0.5 *
              (2 * m[R][A] +
                (g[R][A] - v[R][A]) * d +
                (2 * v[R][A] - 5 * m[R][A] + 4 * g[R][A] - _[R][A]) * d * d +
                (3 * m[R][A] - v[R][A] - 3 * g[R][A] + _[R][A]) * d * d * d),
            w = E("a"),
            T = E("b");
          ((o[M + x] = w + (T - w) * S), (o[M + 3 + x] = T));
        }
        let y = lerp(m.id, g.id, d);
        ((a[M] = a[M + 3] = b), (a[M + 1] = 0), (a[M + 4] = 1), (a[M + 2] = a[M + 5] = y));
      }
      this.ap.needsUpdate = this.aa.needsUpdate = !0;
    }
  },
  Nm = 6,
  mw = ["x", "y", "z"],
  gw = `attribute vec4 iP, iC, iS, iV; varying vec2 vP, vL; varying vec4 vC; varying vec3 vS; varying float vU, vY; uniform vec4 uFc; void main(){
  vec4 m = modelViewMatrix * vec4(iP.xyz, 1.0); vec2 q = position.xy; float k = iS.y, a = iP.w, st = 1.0; vP = q; vC = iC; vS = iS.yzw; vU = iV.w;
  if (abs(k - 1.0) < 0.5 || (k > 8.5 && k < 10.5)) { vec3 v = mat3(modelViewMatrix) * iV.xyz; float l = length(v.xy); if (l > 0.2) { a = atan(v.y, v.x) - 1.5707963; st = 1.0 + min(l * (k < 1.5 ? 0.16 : 0.05), k < 1.5 ? 2.6 : 0.8); if (k > 9.5) a += 3.1415927; } }
  float c = cos(a), s = sin(a); vec2 r = vec2(q.x * c - q.y * st * s, q.x * s + q.y * st * c) * iS.x; vL = vec2(-0.42 * c + 0.9 * s, 0.42 * s + 0.9 * c); vY = iP.y + dot(viewMatrix[1].xy, r); m.xy += r;
  float pull = k > 6.5 && k < 7.5 || abs(k - 5.0) < 0.5 ? 1.3 : k > 3.5 ? min(iS.x * 0.6, 0.7) : 0.0; vC.a *= smoothstep(0.7, 1.9, -m.z); if (uFc.w > 0.0 && m.z > uFc.z + 0.15 && k < 6.5) { float df = length(m.xy / m.z - uFc.xy / uFc.z) * -uFc.z; vC.a *= smoothstep(uFc.w, uFc.w * 1.6, df - iS.x * 0.35); } // こよみの顔の前では消える
  m.xyz *= 1.0 - pull / max(-m.z, pull * 2.0 + 0.1); gl_Position = projectionMatrix * m; }`,
  vw = `varying vec2 vP, vL; varying vec4 vC; varying vec3 vS; varying float vU, vY; uniform float uT; ${Ws}
vec3 hi(vec3 c){ return 1.0 - (1.0 - c) * (1.0 - c) * 0.3; }
float puff(vec2 p, float s0){ float m = 0.5 - length(p); for (int i = 1; i < 7; i++) { float f = float(i), h = h21(vec2(f, s0)), a = f * 1.0472 + s0 * 1.7 + h * 0.5; m = max(m, 0.27 + 0.15 * h - length(p - vec2(cos(a), sin(a)) * (0.42 + 0.13 * h))); } return m; }
void main(){ vec2 p = vP; float k = vS.x, sd = vS.z, u = vU, l = length(p), A = 0.0, g = 0.0, d, aa; vec3 b = vC.rgb, c = b, ink = b * b * 0.16 + vec3(0.012, 0.01, 0.035);
  if (k < 0.5) { A = smoothstep(1.0, 0.0, l) * smoothstep(-0.05, 0.3, vY); float v = A * vC.a; if (v < 0.004) discard; gl_FragColor = vec4(b * v, v * (1.0 - vS.y)); }
  else {
    if (k < 1.5) { d = 0.15 * pow(max(0.0, 1.0 - abs(p.y)), 0.85) - abs(p.x); aa = fwidth(d) + 1e-4; A = smoothstep(0.0, aa, d); c = mix(b, hi(b) * 1.14, smoothstep(0.02, 0.045, d)); }
    else if (k < 2.5) { vec2 e = p / max(l, 1e-3); float n = vn(e * 2.3 + sd * 40.0), h = vn(vec2(l * 44.0, dot(e, vec2(1.7, 2.9)) + sd * 9.0)), w = (0.035 + 0.12 * n) * (1.15 - u); d = w - abs(l - 0.84); aa = fwidth(d) + 1e-4; A = smoothstep(0.0, aa, d) * smoothstep(u * 1.1 - 0.12, u * 1.1 + 0.02, h + 0.1) * smoothstep(-0.05, 1.3, vY); c = mix(b, hi(b) * 1.1, smoothstep(0.42, 0.56, d / max(w, 1e-3))); }
    else if (k < 3.5) { d = 0.74 - length(vec2(p.x * 1.8, p.y + 0.25 * p.x * p.x)) - 0.22 * smoothstep(0.24, 0.0, abs(p.x)) * smoothstep(0.35, 0.75, p.y); aa = fwidth(d) + 1e-4; A = smoothstep(0.0, aa, d); c = mix(b * 0.72, b * 1.08, smoothstep(-0.02, 0.02, dot(p, vL) + 0.12)); c = mix(ink * 2.0, c, smoothstep(0.05, 0.05 + aa, d)); }
    else if (k > 10.5) { /* もみじ */ p.x /= 0.3 + 0.7 * abs(cos(uT * 3.4 + sd * 23.0)); float q = atan(p.x, p.y), tr = 1.0 - abs(fract(q * 1.1141 + 0.5) - 0.5) * 2.0, r = mix(0.24, 0.96, pow(tr, 1.25)) * (1.0 - 0.1 * abs(q)); l = length(p); d = max(r - l, min(0.05 - abs(p.x), min(-p.y, p.y + 0.95))); aa = fwidth(l) + 1e-4; A = smoothstep(0.0, aa, d); c = mix(b * 0.7, b * 1.12, smoothstep(-0.02, 0.02, dot(p, vL) + 0.05)); c = mix(b * 1.5, c, smoothstep(0.93, 0.8, tr) + step(0.75, l / r)); c = mix(ink * 1.6, c, smoothstep(0.07, 0.07 + aa, d)); }
    else if (k < 4.5 || k > 9.5) { float y = clamp(p.y * 0.5 + 0.5, 0.0005, 0.9995), t = uT * 1.25 + sd * 7.0, n1 = vn(vec2(p.x * 1.5 + sd * 31.0, p.y * 1.1 - t * 2.6)), n2 = vn(vec2(p.x * 3.4 + sd * 13.0, p.y * 2.3 - t * 4.4)), x = p.x + ((n1 - 0.5) * 1.15 + (n2 - 0.5) * 0.5) * y * y * 1.25, w = 1.34 * pow(y, 0.5) * pow(1.0 - y, 0.92); w *= 0.86 + 0.28 * n2; d = w - abs(x); float er = smoothstep(0.35, 1.0, u); d = min(d, (n2 * 0.6 + n1 * 0.5 - er * 1.15 + 0.16) * 0.7) - er * 0.05; aa = fwidth(d) + 1e-4; A = smoothstep(0.0, aa, d); float q = d - 0.16 * y; c = mix(ink * 1.6, b * 1.05, smoothstep(0.045, 0.045 + aa, d)); c = mix(c, mix(b, hi(b), 0.5) * 1.05, smoothstep(0.15, 0.15 + aa, q)); c = mix(c, hi(b) * 1.1, smoothstep(0.28, 0.28 + aa, q)); c = mix(c, vec3(1.35), smoothstep(0.385, 0.385 + aa, q)); g = smoothstep(1.0, 0.1, length(p + vec2(0.0, 0.25))) * 0.16 * (1.0 - er); A *= smoothstep(-0.12, 0.02, vY); g *= smoothstep(-0.1, 0.25, vY); }
    else if (k < 5.5) { float q = pow(abs(p.x), 0.5) + pow(abs(p.y), 0.5); d = 0.98 - q; aa = fwidth(d) + 1e-4; A = smoothstep(0.0, aa, d); c = mix(b * 1.1, hi(b) * 1.6, smoothstep(0.12, 0.12 + aa, d)); g = smoothstep(0.62, 0.0, l) * 0.3; }
    else if (k < 6.5) { float s0 = floor(sd * 97.0), m = puff(p, s0), m1 = puff(p - vL * 0.24, s0), m2 = puff(p + vL * 0.1, s0), i0 = puff(p * 1.75 + 0.22, s0 + 5.0), i1 = puff((p - vL * 0.1) * 1.75 + 0.22, s0 + 5.0);
      float n = vn(p * 2.3 + sd * 40.0) * 0.6 + vn(p * 5.6 + sd * 23.0) * 0.4, er = smoothstep(0.22, 1.0, u); d = min(m, (n - er * 0.92 + 0.12) * 0.5); aa = fwidth(d) + 1e-4; A = smoothstep(0.0, aa, d); float ab = fwidth(m1) + 1e-4; c = mix(b * 0.56, b, smoothstep(0.0, ab, m1)); c = mix(c, b * 0.74, smoothstep(0.0, ab, i0) * smoothstep(ab, 0.0, i1) * smoothstep(0.0, ab, m1)); c = mix(c, b * 1.22 + 0.05, smoothstep(ab, 0.0, m2)); c = mix(b * 0.27, c, smoothstep(0.032, 0.032 + aa, d)); A *= smoothstep(-0.05, 0.16, vY); }
    else if (k < 7.5) { float N = 9.0 + floor(sd * 4.0), q = atan(p.y, p.x) / 6.2831853 * N + sd * 7.0, i = mod(floor(q), N), f = abs(fract(q) - 0.5) * 2.0, h = 0.5 + 0.5 * h21(vec2(i, floor(sd * 61.0))), r = mix(h, 0.26, pow(f, 0.5)); d = min(r - l, l - smoothstep(0.3, 1.0, u) * r * 1.02); aa = fwidth(l) + 1e-4; A = smoothstep(0.0, aa * 1.2, d); c = mix(ink, b * 1.1, smoothstep(0.028, 0.028 + aa, d)); c = mix(c, mix(b, hi(b), 0.7) * 1.1, smoothstep(0.085, 0.085 + aa, d)); c = mix(c, vec3(1.04), smoothstep(0.23, 0.23 + aa, d)); g = smoothstep(0.9, 0.0, l) * 0.1 * (1.0 - u); }
    else if (k < 8.5) { float q = (atan(p.y, p.x) / 6.2831853 + 0.5) * 6.0, i = floor(q), s0 = floor(sd * 83.0), a0 = (i / 6.0 - 0.5) * 6.2831853, a1 = ((i + 1.0) / 6.0 - 0.5) * 6.2831853; vec2 P = vec2(cos(a0), sin(a0)) * (0.55 + 0.42 * h21(vec2(mod(i, 6.0), s0))), Q = vec2(cos(a1), sin(a1)) * (0.55 + 0.42 * h21(vec2(mod(i + 1.0, 6.0), s0))), e = Q - P, n = normalize(vec2(e.y, -e.x)); d = dot(n, P - p); aa = fwidth(d) + 1e-4; A = smoothstep(0.0, aa, d); float s = dot(n, vL); c = d > 0.27 ? b * 1.12 : b * (s > 0.3 ? 1.4 : s > -0.35 ? 0.82 : 0.52); c = mix(ink * 1.4, c, smoothstep(0.085, 0.085 + aa, d)); }
    else { float y = clamp(p.y * 0.5 + 0.5, 0.0005, 0.9995), w = 0.5 * pow(y, 0.9) * pow(max(0.0, 1.0 - y), 0.42) * 1.55; d = w - abs(p.x); aa = fwidth(d) + 1e-4; A = smoothstep(0.0, aa, d); c = mix(b * b * 0.35 + vec3(0.0, 0.02, 0.06), b, smoothstep(0.05, 0.05 + aa, d)); c = mix(c, vec3(1.15), smoothstep(0.17, 0.12, length(p - vec2(-0.08, 0.52)))); }
    A *= vC.a; g *= vC.a; if (A + g < 0.004) discard; gl_FragColor = vec4(c * A + b * g, A); }
  { float kM = max(1e-4, max(gl_FragColor.a, max(gl_FragColor.r, max(gl_FragColor.g, gl_FragColor.b)))); gl_FragColor.rgb /= kM;
#include <colorspace_fragment>
  gl_FragColor.rgb *= kM; } }`,
  Dots = class {
    constructor(t, e) {
      ((this.n = e), (this.i = 0), (this.L = Array.from({ length: e }, () => ({ t: 1, life: 0 }))));
      let n = (this.g = new InstancedGeometry()),
        s = (o) => {
          let a = new InstancedAttr(new Float32Array(e * 4), 4);
          return (a.setUsage(sm), n.setAttribute(o, a), a);
        };
      (n.setAttribute("position", new Float32Attr([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)),
        n.setIndex([0, 1, 2, 0, 2, 3]),
        (this.A = ["iP", "iC", "iS", "iV"].map(s)),
        (n.instanceCount = 0),
        (this.u = { uH: Ve(700), uT: Ve(0), uFc: Ve(new Vector4(0, 0, 0, 0)) }));
      let r = (this.m = new Mesh(n, new ShaderMaterial({ ...Wo, uniforms: this.u, vertexShader: gw, fragmentShader: vw })));
      ((r.frustumCulled = !1), (r.renderOrder = 8), t.add(r));
    }
    add(t) {
      let e = this.L[this.i];
      ((this.i = (this.i + 1) % this.n),
        (e.x = t.x),
        (e.y = t.y),
        (e.z = t.z),
        (e.vx = t.vx || 0),
        (e.vy = t.vy || 0),
        (e.vz = t.vz || 0),
        (e.g = t.g || 0),
        (e.dr = t.dr ?? 1),
        (e.t = -(t.wait || 0)),
        (e.life = t.life || 0.5),
        (e.r0 = t.r0 ?? t.r ?? 0.2),
        (e.r1 = t.r1 ?? e.r0),
        (e.a = t.a ?? 1));
      let n = bw(t.c || "#ffffff");
      ((e.cr = n.r),
        (e.cg = n.g),
        (e.cb = n.b),
        (e.k = t.k || 0),
        (e.add = t.add ?? 0.8),
        (e.ro = t.ro ?? (e.k === 4 ? (Rt() - 0.5) * 0.5 : Rt() * 6)),
        (e.vr = t.vr || 0),
        (e.fl = t.fl || 0),
        (e.sd = t.sd ?? Rt()),
        (e.hd = xw[e.k] || 0));
    }
    update(t, e) {
      let [n, s, r, o] = this.A.map((u) => u.array),
        a = 0;
      this.u.uT.value = e;
      for (let u = 0; u < this.n; u++) {
        let l = this.L[u];
        if (l.t >= l.life || ((l.t += t), l.t < 0)) continue;
        let c = Math.exp(-l.dr * t);
        ((l.vx *= c),
          (l.vz *= c),
          (l.vy = l.vy * c - l.g * t),
          (l.x += l.vx * t),
          (l.y += l.vy * t),
          (l.z += l.vz * t),
          l.y < 0.04 && l.g > 0 && ((l.y = 0.04), (l.vy *= -0.3)),
          l.fl && ((l.x += sin(l.t * 2.1 + u) * l.fl * t), (l.z += cos(l.t * 1.7 + u) * l.fl * t)),
          (l.ro += l.vr * t));
        let h = clamp(l.t / l.life),
          f = 1 - (1 - h) * (1 - h),
          p = a++ * 4;
        ((n[p] = l.x),
          (n[p + 1] = l.y),
          (n[p + 2] = l.z),
          (n[p + 3] = l.ro),
          (s[p] = l.cr),
          (s[p + 1] = l.cg),
          (s[p + 2] = l.cb),
          (s[p + 3] = l.a * (l.fl ? sin(h * PI) : l.hd ? min(1, (1 - h) * l.hd) : 1 - h * h)),
          (r[p] = lerp(l.r0, l.r1, f)),
          (r[p + 1] = l.k),
          (r[p + 2] = l.add),
          (r[p + 3] = l.sd),
          (o[p] = l.vx),
          (o[p + 1] = l.vy),
          (o[p + 2] = l.vz),
          (o[p + 3] = h));
      }
      this.g.instanceCount = a;
      for (let u of this.A) (u.clearUpdateRanges(), u.addUpdateRange(0, a * 4), (u.needsUpdate = !0));
    }
  },
  xw = [0, 3, 3, 4, 5, 3, 6, 9, 5, 4, 5, 4],
  _5 = new Map(),
  bw = (i) => {
    let t = _5.get(i);
    return (t || _5.set(i, (t = As(i))), t);
  },
  Ca = 26,
  w0 = 9,
  Strikes = class {
    constructor(t) {
      ((this.pool = Array.from({ length: 9 }, () => {
        let e = Ca + w0 * 3,
          n = new BufferGeometry(),
          s = new Float32Array(e * 6),
          r = new Float32Array(e * 4),
          o = [],
          a = 0;
        for (let c of [Ca, w0, w0, w0]) {
          for (let h = 0; h < c; h++) {
            let f = a + h;
            ((r[f * 4 + 2] = 1),
              (r[f * 4 + 1] = r[f * 4 + 3] = h / (c - 1)),
              h < c - 1 && o.push(f * 2, f * 2 + 1, f * 2 + 2, f * 2 + 1, f * 2 + 3, f * 2 + 2));
          }
          a += c;
        }
        (n.setAttribute("position", new Ei(s, 3)), n.setAttribute("w", new Ei(r, 2)), n.setIndex(o));
        let u = { uA: Ve(1), uC: Ve(As("#7fb8ff")) },
          l = new Mesh(
            n,
            new ShaderMaterial({
              ...Wo,
              side: DoubleSide,
              uniforms: u,
              vertexShader:
                "attribute vec2 w; varying vec2 v; void main(){ v = w; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
              fragmentShader: `uniform float uA; uniform vec3 uC; varying vec2 v; void main(){ float e = 1.0 - abs(v.x * 2.0 - 1.0), w = fwidth(e) + 0.01, h = 0.62 - 0.22 * uA, gl = e * e * 0.3 * uA, a = smoothstep(h - 0.2 - w, h - 0.2 + w, e) * smoothstep(0.0, 0.12, uA); vec3 c = mix(uC * 0.95, vec3(1.25, 1.36, 1.5), smoothstep(h + 0.06 - w, h + 0.06 + w, e)); c = mix(uC * uC * 0.25, c, smoothstep(h - 0.13 - w, h - 0.13 + w, e)); gl_FragColor = vec4(c * a + uC * gl, a * 0.95);${Vo}`,
            }),
          );
        return (
          (l.frustumCulled = !1),
          (l.visible = !1),
          (l.renderOrder = 7),
          t.add(l),
          { m: l, u, P: s, t: 9, life: 0, a: vec(), b: vec(), w: 1, j: 0, amp: 1, k: Array.from({ length: Ca }, () => [0, 0, 0]) }
        );
      })),
        (this.i = 0));
    }
    add(t, e, n = {}) {
      let s = this.pool[this.i];
      ((this.i = (this.i + 1) % this.pool.length),
        s.a.copy(t),
        s.b.copy(e),
        (s.t = 0),
        (s.life = n.life || 0.26),
        (s.w = n.w || 0.42),
        (s.amp = n.amp ?? 1.1),
        (s.j = 0),
        (s.br = n.br ?? 1),
        s.u.uC.value.set(n.c || "#6fb0ff"));
    }
    update(t, e) {
      for (let n of this.pool) {
        if (
          ((n.t += t), (n.m.visible = n.t < n.life), !n.m.visible || ((n.j -= t), (n.u.uA.value = (1 - n.t / n.life) * (0.8 + 0.2 * Rt())), n.j > 0))
        )
          continue;
        ((n.j = 0.05), Ra.subVectors(n.b, n.a));
        let s = Ra.length();
        (Ra.normalize(), S5.subVectors(e.position, n.a).normalize(), Lr.crossVectors(Ra, S5).normalize());
        let { P: r, k: o } = n,
          a = (c, h, f, p, d, v, m) => {
            let g = c * 6;
            ((r[g] = h - d), (r[g + 1] = f - v), (r[g + 2] = p - m), (r[g + 3] = h + d), (r[g + 4] = f + v), (r[g + 5] = p + m));
          },
          u = 0,
          l = 1;
        for (let c = 0; c < Ca; c++) {
          let h = c / (Ca - 1),
            f = min(1, sin(h * PI) * 3);
          (Rt() < 0.62 && (l = -l), (u = u * 0.72 + l * (0.25 + Rt() * 0.75) * n.amp * 0.62));
          let p = n.w * (0.45 + 0.55 * h),
            d = h * s + (c && c < Ca - 1 ? (((Rt() - 0.5) * s) / Ca) * 0.8 : 0);
          (jn
            .copy(n.a)
            .addScaledVector(Ra, d)
            .addScaledVector(Lr, u * f),
            (o[c][0] = jn.x),
            (o[c][1] = jn.y),
            (o[c][2] = jn.z),
            a(c, jn.x, jn.y, jn.z, Lr.x * p, Lr.y * p, Lr.z * p));
        }
        for (let c = 0; c < 3; c++) {
          let h = o[4 + c * 6 + floor(Rt() * 5)],
            f = Rt() < 0.5 ? -1 : 1,
            p = s * (0.1 + Rt() * 0.12) * n.br,
            d = 0;
          for (let v = 0; v < w0; v++) {
            let m = v / (w0 - 1),
              g = n.w * 0.42 * (1 - m) * n.br;
            ((d += (Rt() - 0.5) * n.amp * 0.55 * (v ? 1 : 0)),
              a(
                Ca + c * w0 + v,
                h[0] + Ra.x * m * p + Lr.x * (f * m * p * 0.7 + d),
                h[1] + Ra.y * m * p + Lr.y * (f * m * p * 0.7 + d),
                h[2] + Ra.z * m * p + Lr.z * (f * m * p * 0.7 + d),
                Lr.x * g,
                Lr.y * g,
                Lr.z * g,
              ));
          }
        }
        n.m.geometry.attributes.position.needsUpdate = !0;
      }
    }
  },
  Ra = vec(),
  S5 = vec(),
  Lr = vec(),
  jn = vec(),
  ip = vec();
function Fm() {
  let i = { uT: Ve(0), uA: Ve(1), uC: Ve(As("#fff")), uC2: Ve(As("#fff")), uAdd: Ve(1), uL: Ve(1), uTop: Ve(0) };
  return new ShaderMaterial({
    ...Wo,
    side: DoubleSide,
    uniforms: i,
    vertexShader:
      "varying vec2 vU; varying float vF; void main(){ vU = uv; vec4 m = modelViewMatrix * vec4(position, 1.0); vec3 n = normalize(normalMatrix * normal); vF = abs(dot(n, normalize(-m.xyz))); gl_Position = projectionMatrix * m; }",
    fragmentShader: `uniform float uT, uA, uAdd, uL, uTop; uniform vec3 uC, uC2; varying vec2 vU; varying float vF; ${Ws} void main(){ float n = vn(vec2(vU.x * 9.0, vU.y * uL - uT * 16.0)) * 0.6 + vn(vec2(vU.x * 21.0, vU.y * uL * 2.2 - uT * 27.0)) * 0.5; float f = vF * 0.8 + (n - 0.55) * 0.62, w = fwidth(f) + 0.01; float a = smoothstep(0.02 - w, 0.02 + w, f + 0.04) * uA * (1.0 - uTop * smoothstep(-0.02, 0.04, vU.y - 0.62 - 0.5 * n)); vec3 c = mix(uC * uC * 0.3, uC, smoothstep(0.13 - w, 0.13 + w, f)); c = mix(c, mix(uC, uC2, 0.55), smoothstep(0.34 - w, 0.34 + w, f)); c = mix(c, uC2 * (0.98 + uAdd * 0.3), smoothstep(0.64 - w, 0.64 + w, f)); gl_FragColor = vec4(c * a * (1.0 + uAdd * 0.45), a * (1.0 - uAdd * 0.75));${Vo}`,
  });
}
var Hm = class {
    constructor(t) {
      let e = new CylinderGeometry(1, 0.55, 1, 20, 6, !0);
      (e.translate(0, 0.5, 0),
        e.rotateX(PI / 2),
        (this.pool = [0, 1].map(() => {
          let s = new Group(),
            r = new Mesh(e, Fm()),
            o = new Mesh(e, Fm());
          return (
            (r.frustumCulled = o.frustumCulled = !1),
            (r.renderOrder = 6),
            (o.renderOrder = 5),
            s.add(r, o),
            (s.visible = !1),
            t.add(s),
            { o: s, a: r, b: o }
          );
        })));
      let n = new CylinderGeometry(0.75, 1, 1, 18, 6, !0);
      (n.translate(0, 0.5, 0),
        (this.cols = Array.from({ length: 6 }, () => {
          let s = new Mesh(n, Fm());
          return ((s.visible = !1), (s.renderOrder = 6), (s.frustumCulled = !1), t.add(s), { m: s, t: 9 });
        })),
        (this.ci = 0));
    }
    column(t, e, n, s, r, o = 6) {
      let a = this.cols[this.ci];
      ((this.ci = (this.ci + 1) % 6),
        (a.t = 0),
        (a.r = n),
        (a.h = o),
        a.m.position.set(t, 0, e),
        a.m.material.uniforms.uC.value.set(s),
        a.m.material.uniforms.uC2.value.set(r),
        (a.m.material.uniforms.uAdd.value = 0),
        (a.m.material.uniforms.uTop.value = 1),
        (a.f = 0));
    }
    update(t, e, n, s, r) {
      let o = 0;
      for (let a of t.haz)
        if (!t.over && (a.look === "water" || a.look === "beam") && a.t >= 0 && o < 2) {
          let u = this.pool[o++],
            l = a.look === "water",
            c = a.x + sin(a.a) * a.len,
            h = a.z + cos(a.a) * a.len,
            f = min(a.len, a.t * 2.6 + 2),
            p = min(1, a.t / 4, (a.act - a.t) / 5 + 0.15);
          ((u.o.visible = !0), u.o.position.copy(s), jn.set(c, l ? 0.25 : 0.7, h), ip.subVectors(jn, s));
          let d = ip.length();
          u.o.lookAt(jn);
          let v = a.w * 0.5 * p * (1 + 0.08 * sin(e * 60));
          (u.a.scale.set(v * 0.62, v * 0.62, (d * f) / a.len), u.b.scale.set(v * 1.15, v * 1.15, (d * f) / a.len));
          for (let [m, g] of [
            [u.a, 0],
            [u.b, 1],
          ]) {
            let _ = m.material.uniforms;
            ((_.uT.value = e),
              (_.uL.value = 12),
              (_.uA.value = l ? (g ? 0.45 : 0.9) : g ? 0.3 : 0.62),
              (_.uAdd.value = l ? 0.1 : 0.55),
              _.uC.value.set(l ? "#3f7cc8" : g ? "#2458e8" : "#4aa0ff"),
              _.uC2.value.set(l ? "#e8f5ff" : g ? "#7fc0ff" : "#f4fbff"));
          }
          for (let m = 0; m < 3; m++) {
            let g = Rt() * f,
              _ = a.x + sin(a.a) * g,
              b = a.z + cos(a.a) * g;
            r.add(
              l
                ? m
                  ? {
                      x: _,
                      y: 0.3,
                      z: b,
                      vx: (Rt() - 0.5) * 6,
                      vy: 2 + Rt() * 5,
                      vz: (Rt() - 0.5) * 6,
                      g: 12,
                      r0: 0.2,
                      r1: 0.1,
                      life: 0.5,
                      c: "#bcdcff",
                      k: 9,
                    }
                  : {
                      x: _,
                      y: 0.35,
                      z: b,
                      vx: (Rt() - 0.5) * 5,
                      vy: 1 + Rt() * 2,
                      vz: (Rt() - 0.5) * 5,
                      r0: 0.35,
                      r1: 0.85,
                      life: 0.4,
                      c: "#e2f0ff",
                      k: 6,
                    }
                : {
                    x: _,
                    y: 0.3 + Rt(),
                    z: b,
                    vx: (Rt() - 0.5) * 5,
                    vy: 1 + Rt() * 5,
                    vz: (Rt() - 0.5) * 5,
                    r0: 0.22,
                    r1: 0,
                    life: 0.3,
                    c: "#9fd4ff",
                    k: 1,
                    vr: 9,
                  },
            );
          }
        }
      for (; o < 2; o++) this.pool[o].o.visible = !1;
      for (let a of this.cols) {
        a.t += n;
        let u = a.t / 0.55;
        if (((a.m.visible = u < 1), u >= 1)) continue;
        let l = u < 0.25 ? u / 0.25 : 1;
        a.m.scale.set(
          a.r * (0.75 + 0.25 * l) * (u > 0.6 ? 1 - (u - 0.6) * 1.6 : 1),
          a.h * l * (u > 0.5 ? 1 - (u - 0.5) * 1.5 : 1),
          a.r * (0.75 + 0.25 * l) * (u > 0.6 ? 1 - (u - 0.6) * 1.6 : 1),
        );
        let c = a.m.material.uniforms;
        for (c.uT.value = e * 0.35, c.uA.value = 0.86 * (1 - max(0, u - 0.6) * 2.4), c.uL.value = 5; u < 0.62 && a.f < u * 30;) {
          a.f++;
          let h = Rt() * TAU,
            f = a.r * (0.35 + Rt() * 0.6),
            p = a.m.position.x + sin(h) * f,
            d = a.m.position.z + cos(h) * f;
          (r.add({
            x: p,
            y: a.h * l * (0.7 + Rt() * 0.25),
            z: d,
            vx: sin(h) * 2.6,
            vy: 1.4 + Rt() * 2,
            vz: cos(h) * 2.6,
            g: 5,
            dr: 1.4,
            r0: 0.16 * a.r,
            r1: 0.36 * a.r,
            life: 0.46,
            k: 6,
            c: "#cfe4fa",
          }),
            r.add({
              x: a.m.position.x + sin(h) * a.r,
              y: 0.2,
              z: a.m.position.z + cos(h) * a.r,
              vx: sin(h) * 4,
              vy: 3 + Rt() * 5,
              vz: cos(h) * 4,
              g: 14,
              r0: 0.16,
              r1: 0.1,
              life: 0.7,
              k: 9,
              c: "#bcd8f8",
            }));
        }
      }
    }
  },
  yw = `uniform float uT, uV; uniform vec3 uC; varying vec2 v; ${Ws} void main(){ vec2 p = v; float d = min(0.94 - length(p), length(p - vec2(0.0, -0.46)) - 0.86), n = vn(vec2(p.x * 9.0, p.y * 1.6 + uT * 9.0)), w = fwidth(d) + 0.004, A = smoothstep(0.0, w, d), tl = smoothstep(0.0, 0.1, n - 0.46 - (0.2 - p.y) * 0.62) * step(length(p - vec2(0.0, -0.46)), 0.9) * step(p.y, 0.44) * smoothstep(0.86, 0.6, abs(p.x)); vec3 c = mix(uC * uC * 0.3, uC, smoothstep(0.03, 0.03 + w, d)); c = mix(c, vec3(1.35, 1.5, 1.75), smoothstep(0.085, 0.085 + w, d)); float B = max(A, tl * 0.6) * uV; if (B < 0.01) discard; gl_FragColor = vec4(mix(uC * 0.9, c, A) * B, B * 0.9);${Vo}`,
  _w = `uniform float uT; uniform vec3 uC; varying vec3 vN, vO, vW; ${Ws} void main(){ float f = max(dot(normalize(vN), normalize(vW)), 0.0), w = fwidth(f) + 0.01; vec3 o = vO * 2.4; float r = abs(vn(o.xy * 1.6 + vec2(uT * 2.3, o.z)) - 0.5) + 0.6 * abs(vn(o.zy * 3.1 - vec2(uT * 3.1, o.x)) - 0.5), e = smoothstep(0.17, 0.12, r); vec3 c = mix(uC * uC * 0.2, uC, smoothstep(0.28 - w, 0.28 + w, f)); c = mix(c, uC * 0.42 + vec3(0.02, 0.03, 0.12), smoothstep(0.52 - w, 0.52 + w, f)); c = mix(c, vec3(1.4, 1.6, 1.9), max(e, smoothstep(0.93, 0.95, f)) * smoothstep(0.3, 0.36, f)); gl_FragColor = vec4(c, 1.0);${Vo}`,
  Vm = class {
    constructor(t) {
      let e = new tr(2, 2);
      (e.rotateX(PI / 2), e.scale(1, 1, 1), (this.uT = Ve(0)));
      let n = (o) =>
          new ShaderMaterial({
            ...Wo,
            side: DoubleSide,
            uniforms: { uT: this.uT, uC: Ve(As(o)), uV: Ve(1) },
            vertexShader: "varying vec2 v; void main(){ v = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
            fragmentShader: yw,
          }),
        s = new SphereGeometry(1, 24, 18),
        r = n("#4a80ff");
      ((this.wave = Array.from({ length: 14 }, () => {
        let o = new Group(),
          a = new Mesh(e, r),
          u = new Mesh(e, r);
        return (
          a.scale.setScalar(1.45),
          (u.rotation.z = PI / 2),
          u.scale.setScalar(1.15),
          (a.renderOrder = u.renderOrder = 6),
          (a.frustumCulled = u.frustumCulled = !1),
          o.add(a, u),
          t.add(o),
          (o.visible = !1),
          o
        );
      })),
        (this.orb = Array.from({ length: 12 }, () => {
          let o = new Group(),
            a = new Mesh(
              s,
              new ShaderMaterial({
                uniforms: { uT: this.uT, uC: Ve(As("#5aa8ff")) },
                vertexShader:
                  "varying vec3 vN, vO, vW; void main(){ vO = position; vN = normalize(normalMatrix * normal); vec4 m = modelViewMatrix * vec4(position, 1.0); vW = -m.xyz; gl_Position = projectionMatrix * m; }",
                fragmentShader: _w,
              }),
            );
          return (o.add(a), t.add(o), (o.visible = !1), o);
        })));
    }
    /** 相手の狐火。足もとの光で、当たる高さと場所がわかるように */
    foxfire(u, s, e) {
      let g = min(1, 0.25 + u.t / 14),
        r = u.r * g,
        y = u.y + 0.12 * sin(e * 5 + (u.i || 0) * 1.7 + u.x),
        v = hypot(u.vx, u.vz),
        hot = u.hold ? 1 + 0.14 * sin(e * 22 + (u.i || 0)) : 1;
      s.add({ x: u.x, y, z: u.z, r0: r * 3 * hot, r1: r * 3, life: 0.034, c: FOXC[0], a: 0.36 });
      s.add({ x: u.x, y: 0.06, z: u.z, r0: r * 1.6, life: 0.034, c: "#ff5a8a", a: 0.45 });
      s.add({ x: u.x, y: y + r * 0.35, z: u.z, vx: u.row ? 0 : u.vx * 0.35, vy: v < 1 || u.row ? 0.6 : 0.05, vz: u.row ? 0 : u.vz * 0.35, dr: 0, r0: r * 1.9 * hot, r1: r * 1.9, life: 0.034, c: FOXC[1], k: 10, sd: ((u.i || u.x * 0.37) * 0.23 + 9) % 1 });
      
      Rt() < (u.row ? 0.12 : 0.3) &&
        s.add({ x: u.x + (Rt() - 0.5) * r, y: y + Rt() * r, z: u.z + (Rt() - 0.5) * r, vx: u.vx * 0.1, vy: 1 + Rt(), vz: u.vz * 0.1, r0: r * 0.7, r1: 0.05, life: 0.4, c: Rt() < 0.5 ? FOXC[1] : FOXC[0], k: 4 });
    }
    update(t, e, n, s, r) {
      let o = 0,
        a = 0;
      this.uT.value = e;
      for (let u of t.shots) {
        let l = atan2(u.vx, u.vz);
        if (u.own && !u.back) {
          let c = u.off ? max(0, 1 - u.t / 13) ** 2 : 0,
            h = u.x + (c ? u.off[0] * c : 0),
            f = u.y + (c ? u.off[1] * c : 0),
            p = u.z + (c ? u.off[2] * c : 0),
            d = u.lv === 2 ? 1.55 : 1,
            v = u.own === 2,
            m = v && u.i % 2 ? "#38a8ff" : "#3f8cff",
            g = { vx: u.vx * 0.02, vy: u.vy ? u.vy * 0.02 : 0, vz: u.vz * 0.02 };
          if (
            (s.add({ x: h, y: f, z: p, r0: 1.5 * d, r1: 1.4 * d, life: 0.034, c: m, a: 0.34 }),
            s.add({
              x: h,
              y: f,
              z: p,
              vx: u.vx * 0.4,
              vy: 0.01,
              vz: u.vz * 0.4,
              dr: 0,
              r0: 0.66 * d,
              r1: 0.66 * d,
              life: 0.02,
              c: m,
              k: 10,
              sd: (u.i || 0) * 0.13 + 0.1,
            }),
            d > 1)
          ) {
            let _ = e * 14;
            for (let b of [0, PI])
              s.add({
                x: h + cos(l) * cos(_ + b) * 0.7,
                y: f + sin(_ + b) * 0.7,
                z: p - sin(l) * cos(_ + b) * 0.7,
                vx: u.vx * 0.3,
                vz: u.vz * 0.3,
                dr: 0,
                r0: 0.34,
                life: 0.02,
                c: "#8fdcff",
                k: 10,
                sd: b ? 0.7 : 0.3,
              });
          }
          Rt() < (d > 1 ? 1 : 0.55) &&
            s.add({
              x: h + (Rt() - 0.5) * 0.4 * d,
              y: f + (Rt() - 0.5) * 0.4 * d,
              z: p + (Rt() - 0.5) * 0.4 * d,
              vx: g.vx,
              vy: 0.9 + Rt(),
              vz: g.vz,
              r0: 0.36 * d,
              r1: 0.16,
              life: 0.34,
              c: Rt() < 0.6 ? m : "#7fd0ff",
              k: 4,
            });
        } else if (u.kind === "fox" && !u.own) {
          this.foxfire(u, s, e);
        } else if (((u.kind === "plume" || (cur && cur.id === "karakuri" && /koma|ougi|tsuru/.test(u.kind)) || u.kind === "whirl" || u.kind === "silk" || u.kind === "ko" || u.kind === "tsubo") && !u.own) || u.kind === "oni" || u.kind === "kemuri") {
          // 大天狗の羽根とたつまきは TenguFx がえがく
        } else if (u.kind === "wave" && o < 14) {
          let c = this.wave[o++];
          ((c.visible = !0),
            c.position.set(u.x, u.y - 0.1, u.z),
            c.rotation.set(0, l, 0),
            c.scale.setScalar(u.r * 1.35 * min(1, 0.4 + u.t / 8)),
            Rt() < 0.5 &&
              s.add({
                x: u.x + (Rt() - 0.5),
                y: u.y * Rt(),
                z: u.z + (Rt() - 0.5),
                vx: -u.vx * 0.2,
                vy: 0.4,
                vz: -u.vz * 0.2,
                r0: 0.3,
                r1: 0.1,
                life: 0.35,
                c: "#7fa8ff",
                k: 1,
              }));
        } else if ((u.kind === "orb" || u.kind === "koma" || u.back) && a < 12) {
          let c = this.orb[a++],
            h = u.r * min(1, 0.3 + u.t / 12) * (1 + 0.07 * sin(e * 30 + a));
          ((c.visible = !0),
            c.position.set(u.x, u.y, u.z),
            c.rotation.set(e * 3 + a, e * 2.2, 0),
            c.children[0].scale.setScalar(h * 0.95),
            c.children[0].material.uniforms.uC.value.set(u.back ? "#ffa03a" : "#5aa8ff"),
            s.add({ x: u.x, y: u.y, z: u.z, r0: h * 2.2, r1: h * 2.1, life: 0.034, c: u.back ? "#ff8a2a" : "#3f78ff", a: 0.26 }),
            Rt() < 0.26 &&
              r &&
              (jn.set(u.x, u.y, u.z),
              ip.set(u.x + (Rt() - 0.5) * 2.4, 0.05, u.z + (Rt() - 0.5) * 2.4),
              r.add(jn, ip, { w: 0.09, amp: 0.5, life: 0.1, br: 0.7 })));
        }
      }
      for (; o < 14; o++) this.wave[o].visible = !1;
      for (; a < 12; a++) this.orb[a].visible = !1;
    }
  },
  /** 玉藻の狐火の色 */
  FOXC = ["#8a34f0", "#c45cff", "#ff9cf0"],
  Wm = class {
    constructor(t) {
      let e = new tr(1, 1);
      (e.rotateX(-PI / 2),
        e.translate(0, 0, 0.5),
        (this.pool = Array.from({ length: 8 }, () => {
          let n = { uA: Ve(0), uC: Ve(As("#8fb8ff")) },
            s = new Group();
          for (let r of [0, PI / 2]) {
            let o = new Mesh(
              e,
              new ShaderMaterial({
                ...Wo,
                side: DoubleSide,
                uniforms: n,
                vertexShader:
                  "varying vec2 v; varying float vz; void main(){ v = uv; vec4 m = modelViewMatrix * vec4(position, 1.0); vz = -m.z; gl_Position = projectionMatrix * m; }",
                fragmentShader: `uniform float uA; uniform vec3 uC; varying vec2 v; varying float vz; ${Ws} void main(){ float n = vn(vec2(v.x * 23.0, v.y * 5.0)) * 0.6 + vn(vec2(v.x * 9.0 + 4.0, v.y * 11.0)) * 0.4, e = max(0.0, 1.0 - abs(v.x * 2.0 - 1.0)) * pow(max(1e-4, sin(clamp(v.y, 0.0, 1.0) * 3.14159)), 0.55), w = fwidth(e) + 0.01, h = 0.5 * (1.0 - uA), nr = smoothstep(1.5, 5.5, vz), a = smoothstep(0.3 + h - w, 0.3 + h + w, e) * smoothstep(-0.06, 0.06, uA * 1.5 - n * 0.9) * nr; vec3 c = mix(uC * uC * 0.2, uC, smoothstep(0.4 + h - w, 0.4 + h + w, e)); c = mix(c, mix(uC, vec3(1.0), 0.55), smoothstep(0.53 + h - w, 0.53 + h + w, e)); c = mix(c, vec3(1.2, 1.26, 1.4), smoothstep(0.72 + h - w, 0.72 + h + w, e)); gl_FragColor = vec4(c * a + uC * e * uA * 0.12 * nr, a);${Vo}`,
              }),
            );
            ((o.rotation.z = r), (o.frustumCulled = !1), (o.renderOrder = 7), s.add(o));
          }
          return ((s.visible = !1), t.add(s), { o: s, u: n, t: 9 });
        })),
        (this.i = 0));
    }
    add(t, e, n, s, r = {}) {
      let o = this.pool[this.i];
      ((this.i = (this.i + 1) % 8),
        (o.t = 0),
        (o.life = r.life || 0.4),
        (o.w = r.w || 1.2),
        o.u.uC.value.set(r.c || "#7fa8ff"),
        o.o.position.set(t, r.y || 1.3, e),
        (o.o.rotation.y = atan2(n - t, s - e)),
        (o.L = hypot(n - t, s - e)));
    }
    update(t) {
      for (let e of this.pool) {
        e.t += t;
        let n = e.t / (e.life || 1);
        ((e.o.visible = n < 1), n < 1 && ((e.u.uA.value = 1 - n), e.o.scale.set(e.w * (1 - n * 0.8), e.w * (1 - n * 0.8), e.L)));
      }
    }
  },
  qm = class {
    constructor(t) {
      let e = new tr(2, 2);
      (e.rotateX(-PI / 2),
        (this.i = 0),
        (this.pool = Array.from({ length: 10 }, () => {
          let n = { uA: Ve(1), uC: Ve(As("#fff")) },
            s = new Mesh(
              e,
              new ShaderMaterial({
                ...Wo,
                side: DoubleSide,
                uniforms: n,
                vertexShader:
                  "varying vec2 v; void main(){ v = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
                fragmentShader: `uniform float uA; uniform vec3 uC; varying vec2 v; ${Ws} void main(){ float l = length(v); vec2 e = v / max(l, 1e-3); float n = vn(e * 2.6 + uC.xy * 9.0), h = vn(vec2(l * 52.0, dot(e, vec2(2.1, 3.3)))), W = (0.03 + 0.17 * n) * (0.25 + 0.75 * uA), d = W - abs(l - 0.97 + W), w = fwidth(d) + 0.002, a = smoothstep(0.0, w, d) * smoothstep(-0.05, 0.08, h + 0.12 - (1.0 - uA) * 1.05 - smoothstep(0.03, 0.14, 0.97 - l) * 0.35); vec3 c = mix(uC, vec3(1.25), smoothstep(0.1, 0.03, 0.97 - l) * 0.75); gl_FragColor = vec4((c * a + uC * smoothstep(0.45, 0.95, l) * step(l, 0.97) * 0.16 * uA), a * 0.8);${Vo}`,
              }),
            );
          return ((s.visible = !1), (s.renderOrder = 4), t.add(s), { m: s, u: n, t: 9, life: 0 });
        })));
    }
    add(t, e, n, s, r, o) {
      let a = this.pool[this.i];
      ((this.i = (this.i + 1) % 10), (a.t = 0), (a.life = o), (a.r = r), a.u.uC.value.set(s), a.m.position.set(t, e, n));
    }
    update(t) {
      for (let e of this.pool) {
        e.t += t;
        let n = e.t / (e.life || 1);
        ((e.m.visible = n < 1), n < 1 && (e.m.scale.setScalar(0.3 + (e.r - 0.3) * (1 - (1 - n) ** 3)), (e.u.uA.value = 1 - n * n)));
      }
    }
  },
  Xm = class {
    constructor(t) {
      ((this.el = t),
        (this.pool = Array.from({ length: 14 }, () => {
          let e = document.createElement("i");
          return ((e.className = "num"), t.append(e), { s: e, t: 9 });
        })),
        (this.i = 0));
    }
    add(t, e, n, s, r) {
      let o = this.pool[this.i];
      ((this.i = (this.i + 1) % this.pool.length),
        (o.x = t + ((this.i % 3) - 1) * 0.75 + (Rt() - 0.5) * 0.4),
        (o.y = e + 0.7 + Rt() * 0.6),
        (o.z = n),
        (o.t = 0),
        (o.life = r === "crit" ? 0.95 : 0.7),
        (o.s.textContent = s),
        (o.s.className = "num " + (r || "")),
        (o.o = 0));
    }
    warm(t) {
      let e = ["", "crit", "me", "big"];
      this.pool.forEach((n, s) => {
        ((n.t = 9),
          (n.o = -1),
          (n.s.textContent = "0123456789"),
          (n.s.className = "num " + (e[s] || "")),
          (n.s.style.transform = `translate(${innerWidth - 4}px,${innerHeight - 4}px)`),
          (n.s.style.opacity = t && s < 4 ? 0.01 : 0));
      });
    }
    update(t, e, n, s, r) {
      for (let o of this.pool) {
        if (o.t >= (o.life || 0)) {
          o.o !== -1 && ((o.s.style.opacity = 0), (o.o = -1));
          continue;
        }
        o.t += t;
        let a = o.t / o.life;
        jn.set(o.x, o.y + a * 0.9, o.z).project(e);
        let u = ((jn.x + 1) / 2) * n,
          l = ((1 - jn.y) / 2) * s,
          c = u - r.x,
          h = l - r.y;
        (abs(c) < r.r && abs(h) < r.r && (u = r.x + (c < 0 ? -1 : 1) * r.r),
          (o.s.style.transform = `translate(${u.toFixed(1)}px,${l.toFixed(1)}px) translate(-50%,-50%) scale(${(a < 0.12 ? 1.7 - a * 5.8 : 1).toFixed(3)})`),
          (o.s.style.opacity = jn.z > 1 ? 0 : a > 0.65 ? (1 - a) / 0.35 : 1));
      }
    }
  },
  FxRoot = class {
    constructor(t, e) {
      let n = (this.root = new Group());
      (t.add(n),
        (this.dec = new Telegraph(n)),
        (this.kiz = new Kizashi(n)),
        (this.wav = new RingFx(n)),
        (this.dots = new Dots(n, 1500)),
        (this.bolts = new Strikes(n)),
        (this.str = new Hm(n)),
        (this.fly = new Vm(n)),
        (this.sl = new Wm(n)),
        (this.gr = new qm(n)),
        (this.wind = new TenguFx(n)),
        (this.oni = new GashaFx(n)),
        (this.num = new Xm(e)),
        (this.t = 0),
        (this.shake = 0),
        (this.flashL = new yu("#9fd0ff", 0, 30, 1.6)),
        n.add(this.flashL),
        (this.flk = 0));
    }
    dot(t) {
      this.dots.add(t);
    }
    burst(t, e, n) {
      for (let s = 0; s < t; s++) this.dots.add({ ...e, ...n(s, (s / t) * TAU) });
    }
    spark(t, e, n, s = 1, r = "#ffd89a", o = "#fff") {
      (this.dot({ x: t, y: e, z: n, r0: 0.62 * s, r1: 1.2 * s, life: 0.15, c: r, k: 7 }),
        this.dot({ x: t, y: e, z: n, r0: 0.4 * s, r1: 1.45 * s, life: 0.24, c: r, k: 2 }),
        this.burst(floor(5 + 4 * s), { x: t, y: e, z: n }, () => {
          let a = Rt() * TAU,
            u = Rt() * 2 - 0.5,
            l = (6 + Rt() * 8) * s ** 0.6;
          return {
            x: t + cos(a) * 0.35 * s,
            z: n + sin(a) * 0.35 * s,
            vx: cos(a) * l,
            vy: u * l * 0.7,
            vz: sin(a) * l,
            dr: 6,
            g: 3,
            r0: 0.24 + Rt() * 0.14,
            r1: 0.05,
            k: 1,
            life: 0.2 + Rt() * 0.16,
            c: Rt() < 0.35 ? o : r,
          };
        }),
        this.burst(floor(2.4 * s), { x: t, y: e, z: n }, () => ({
          vx: (Rt() - 0.5) * 7 * s,
          vy: 1 + Rt() * 4,
          vz: (Rt() - 0.5) * 7 * s,
          g: 6,
          dr: 2,
          r0: 0.2 + Rt() * 0.12,
          r1: 0.06,
          k: 5,
          life: 0.36 + Rt() * 0.2,
          ro: 0,
          c: r,
        })));
    }
    jet(t, e, n, s, r, o = 5) {
      this.burst(s, {}, () => {
        let a = n + PI + (Rt() - 0.5) * 1.7,
          u = 0.55 + Rt() * 0.6;
        return {
          x: t + sin(a) * 0.6,
          y: 0.12 + 0.08 * u,
          z: e + cos(a) * 0.6,
          vx: sin(a) * o * (0.4 + Rt()),
          vy: 0.4 + Rt() * 0.9,
          vz: cos(a) * o * (0.4 + Rt()),
          dr: 3.6,
          r0: 0.13 * u,
          r1: 0.5 * u,
          life: 0.34 + Rt() * 0.28,
          c: r,
          a: 0.92,
          k: 6,
          vr: (Rt() - 0.5) * 1.6,
        };
      });
    }
    dust(t, e, n = 14, s = 1.5, r = "#b8a8a8", o = 4) {
      ((n = Math.ceil(n * 0.7)),
        this.burst(n, {}, (a, u) => {
          u += Rt() * 0.7;
          let l = 0.6 + Rt() * 0.7;
          return {
            x: t + sin(u) * s,
            y: 0.16 + 0.12 * l,
            z: e + cos(u) * s,
            vx: sin(u) * o * (0.6 + Rt()),
            vy: 0.5 + Rt() * 1.1,
            vz: cos(u) * o * (0.6 + Rt()),
            dr: 3.6,
            r0: 0.2 * l,
            r1: (0.42 + o * 0.055) * l,
            life: 0.42 + Rt() * 0.34,
            c: r,
            a: 0.92,
            k: 6,
            vr: (Rt() - 0.5) * 1.4,
          };
        }));
    }
    step(t, e, n, s = 1) {
      for (let r = 0; r < 2; r++)
        this.dot({
          x: t + (Rt() - 0.5) * 0.16,
          y: 0.09,
          z: e + (Rt() - 0.5) * 0.16,
          vx: (Rt() - 0.5) * 0.7,
          vy: 0.35 + Rt() * 0.4,
          vz: (Rt() - 0.5) * 0.7,
          dr: 2.5,
          r0: 0.07 * s,
          r1: (0.15 + Rt() * 0.08) * s,
          life: 0.34 + Rt() * 0.14,
          c: n,
          a: 0.85,
          k: 6,
        });
    }
    splash(t, e, n, s = 1, r = 0, o = 0) {
      (this.burst(floor(9 * s), {}, () => ({
        x: t + (Rt() - 0.5) * 1.6 * s,
        y: e,
        z: n + (Rt() - 0.5) * 1.6 * s,
        vx: -r * (1 + Rt() * 2) + (Rt() - 0.5) * 1.6,
        vy: 3 + Rt() * 3.6 * s,
        vz: -o * (1 + Rt() * 2) + (Rt() - 0.5) * 1.6,
        g: 9,
        dr: 0.6,
        r0: 0.17 + Rt() * 0.12,
        r1: 0.1,
        life: 0.7 + Rt() * 0.4,
        c: "#ffd9cc",
        k: 9,
      })),
        this.burst(4, {}, () => ({
          x: t + (Rt() - 0.5) * 1.6,
          y: e + 0.4,
          z: n + (Rt() - 0.5) * 1.6,
          vy: 1.6 + Rt(),
          dr: 1.5,
          r0: 0.34,
          r1: 0.9 * s,
          life: 0.7,
          c: "#ffe4da",
          a: 0.9,
          k: 6,
        })));
    }
    chips(t, e, n, s, r = 6) {
      this.burst(n, { y: 0.2 }, () => {
        let o = Rt() * TAU,
          a = r * (0.4 + Rt() * 0.8);
        return {
          x: t + sin(o) * 0.8,
          z: e + cos(o) * 0.8,
          vx: sin(o) * a,
          vy: 4 + Rt() * 6,
          vz: cos(o) * a,
          g: 16,
          dr: 0.6,
          r0: 0.12 + Rt() * 0.2,
          life: 0.8,
          c: s,
          k: 8,
          vr: (Rt() - 0.5) * 16,
        };
      });
    }
    ring(t, e, n, s = 3, r = 0.35, o = 0.1) {
      this.gr.add(t, o, e, n, s, r);
    }
    flash(t, e, n, s, r = "#9fd0ff") {
      (this.flashL.position.set(t, e, n), this.flashL.color.set(r), (this.flk = max(this.flk, s)));
    }
    kick(t) {
      this.shake = max(this.shake, t);
    }
    update(t, e, n, s, r, o, a, u) {
      this.t += e;
      let l = this.t;
      (t &&
        ((LINE = lineOn()) ? (this.dec.update(t, l), this.kiz.hide()) : (this.dec.hide(), this.kiz.update(t, l, e, this.dots)),
        this.wav.update(t, l, e, this.dots),
        this.str.update(t, l, e, s, this.dots),
        this.fly.update(t, l, e, this.dots, this.bolts),
        this.wind.update(t, l, this),
        this.oni.update(t, l, this)),
        this.dots.update(e, l),
        this.bolts.update(e, n),
        this.sl.update(e),
        this.gr.update(e),
        this.num.update(e, n, r, o, a),
        a.v && this.dots.u.uFc.value.set(a.v.x, a.v.y, a.v.z, a.on ? 0.62 * (a.k || 1) : 0),
        (this.shake *= Math.exp(-e * 7)),
        (this.flk *= Math.exp(-e * 11)),
        (this.flashL.intensity = this.flk * 34));
    }
  };
var ih = 9,
  Ym = 40,
  T0 = 16,
  M5 = [3, 5, 2, 6, 1, 7, 0, 8, 4],
  nh = (i) => ({ value: i }),
  w5 = (i) => new Color(i),
  Sw =
    "vec3 path(float u, float i, float g, float f){ float k = (i - 4.0) / 4.0, sg = abs(k) < 0.01 ? sin(uT * 1.3) : sign(k), a = k * 1.12 + 0.05 * sin(uT * 2.3 + i * 1.7), L = (2.5 - 0.34 * k * k) * g * (1.0 + 0.12 * f), q = 0.34 * u - 1.1 * u * u + 1.02 * u * u * u + 0.1 * sin(uT * 3.6 - u * 3.6 + i * 2.1) * u; vec2 d = vec2(sin(a), cos(a)), e = vec2(cos(a), -sin(a)) * sg, p = (d * u + e * q) * L; return vec3(p, 0.12 * u * L + 0.1 * abs(i - 4.0) * min(1.0, u * 4.0)); }",
  Mw = `attribute float id; uniform float uT, uG[9], uF[9]; varying vec3 vN, vE, vI; varying vec2 vQ; varying float vR; ${Sw}
float rad(float u, float g){ return 1.02 * pow(u + 0.008, 0.86) * pow(max(0.0, 1.0 - u), 0.72) * smoothstep(0.0, 0.5, g); }
vec3 at(float u, float w, float i, float g, float f){ vec3 c = path(u, i, g, f), t = path(u + 0.012, i, g, f) - path(u - 0.012, i, g, f); vec2 n = normalize(vec2(t.y, -t.x) + 1e-5); float r = rad(u, g); return c + r * vec3(cos(w) * n, 0.72 * sin(w)); }
void main(){ int j = int(id + 0.5); float g = uG[j], f = uF[j], u = position.x, w = position.y; vec3 p = at(u, w, id, g, f), c = path(u, id, g, f), n = cross(at(u, w + 0.05, id, g, f) - p, at(min(u + 0.012, 0.999), w, id, g, f) - p); n *= dot(n, p - c) < 0.0 ? -1.0 : 1.0; vN = normalMatrix * n; vR = rad(u, g); vQ = vec2(u, w); vI = vec3(id, g, f); vec4 m = modelViewMatrix * vec4(p, 1.0); vE = -m.xyz; gl_Position = projectionMatrix * m; }`,
  ww = `uniform float uT; uniform vec3 uC, uC2; varying vec3 vN, vE, vI; varying vec2 vQ; varying float vR; ${Ws}
void main(){ float u = vQ.x, w = vQ.y, f = vI.z, id = vI.x; if (vI.y < 0.03) discard;
  float b = cos(w) * 1.5 + sin(w) * 0.8 + id * 7.0, n1 = vn(vec2(b * 1.5, u * 4.6 - uT * 3.0)), n2 = vn(vec2(b * 3.4 + 9.0, u * 8.0 - uT * 5.4)), fl = n1 * 0.62 + n2 * 0.38, s = abs(dot(normalize(vN), normalize(vE)));
  float cut = mix(1.12, -0.12, f) - 0.24 * fl - u; if (cut < 0.0) discard; // 放つと、先から根もとへ燃えつきる
  float zg = 0.64 + 0.09 * abs(fract(w * 1.2732 + 0.25) * 2.0 - 1.0) + 0.06 * (n1 - 0.5), aa = fwidth(u) + 1e-4, ab = fwidth(fl) + 1e-4;
  vec3 dk = uC * vec3(0.3, 0.42, 0.72), c = mix(dk, uC, smoothstep(0.02, 0.3, u)); c = mix(c, dk, 0.55 * smoothstep(0.4, 0.4 - ab * 2.0, fl) * smoothstep(0.95, 0.5, s)); c = mix(c, mix(uC, uC2, 0.4), smoothstep(0.56, 0.56 + ab * 2.0, fl + 0.12 * (s - 0.6)));
  vec3 tp = mix(uC2, mix(uC, uC2, 0.5), smoothstep(0.55, 0.55 + ab * 2.0, n2) * 0.6 + 0.4 * smoothstep(0.7, 0.35, s)); c = mix(c, tp, smoothstep(0.0, aa * 1.5, u - zg));
  float q = clamp(1.0 - 0.024 / max(vR, 0.03), 0.0, 1.0), th = sqrt(1.0 - q * q), as = fwidth(s) + 1e-4, ink = 1.0 - smoothstep(th - as, th + as, s); c = mix(c, uC * uC * vec3(0.12, 0.16, 0.34), ink); // ふちの線
  c = mix(c, vec3(0.75, 1.0, 1.2), smoothstep(0.07, 0.03, cut) * step(0.001, f)); gl_FragColor = vec4(c, 1.0);
#include <colorspace_fragment>
}`,
  sp = class {
    constructor(t) {
      let e = [],
        n = [],
        s = [];
      for (let o = 0; o < ih; o++) {
        let a = e.length / 3;
        for (let u = 0; u <= Ym; u++) for (let l = 0; l <= T0; l++) (e.push((u / Ym) * 0.998, (l / T0) * TAU, 0), n.push(o));
        for (let u = 0; u < Ym; u++)
          for (let l = 0; l < T0; l++) {
            let c = a + u * (T0 + 1) + l;
            s.push(c, c + 1, c + T0 + 1, c + 1, c + T0 + 2, c + T0 + 1);
          }
      }
      let r = new BufferGeometry();
      (r.setAttribute("position", new Float32Attr(e, 3)),
        r.setAttribute("id", new Float32Attr(n, 1)),
        r.setIndex(s),
        (this.g = new Array(ih).fill(0)),
        (this.f = new Array(ih).fill(0)),
        (this.out = new Array(ih).fill(!1)),
        (this.last = 0),
        (this.u = { uT: nh(0), uG: nh(this.g), uF: nh(this.f), uC: nh(w5("#2f7dff")), uC2: nh(w5("#dff4ff")) }),
        (this.m = new Mesh(r, new ShaderMaterial({ side: DoubleSide, uniforms: this.u, vertexShader: Mw, fragmentShader: ww }))),
        (this.m.frustumCulled = !1),
        (this.m.visible = !1),
        t.add(this.m));
    }
    tip(t, e) {
      let n = M5[t] ?? 4,
        s = this.u.uT.value,
        r = 0.86,
        o = (n - 4) / 4,
        a = o ? Math.sign(o) : sin(s * 1.3),
        u = o * 1.12 + 0.05 * sin(s * 2.3 + n * 1.7),
        l = (2.5 - 0.34 * o * o) * this.g[n],
        c = 0.34 * r - 1.1 * r * r + 1.02 * r * r * r + 0.1 * sin(s * 3.6 - r * 3.6 + n * 2.1) * r;
      return this.m.localToWorld(e.set((sin(u) * r + cos(u) * a * c) * l, (cos(u) * r - sin(u) * a * c) * l, 0.12 * r * l + 0.1 * abs(n - 4)));
    }
    fire(t) {
      this.out[M5[t] ?? 4] = !0;
    }
    update(t, e, n, s, r, o, a) {
      let u = e === "special",
        { g: l, f: c, out: h } = this;
      (u && n < this.last && (h.fill(!1), c.fill(0), l.fill(0)), (this.last = u ? n : 1e9), (this.u.uT.value += t));
      let f = !1;
      for (let p = 0; p < ih; p++) {
        let d = abs(p - 4) / 4;
        if (u && !h[p]) {
          let v = clamp((n - 7 - d * 9) / 15) - 1;
          l[p] = 1 + 2.4 * v ** 3 + 1.4 * v * v;
        } else l[p] > 0 && ((c[p] = min(1, c[p] + t / 0.34)), c[p] >= 1 && (l[p] = 0));
        l[p] > 0 && (f = !0);
      }
      if (((this.m.visible = f), f)) {
        let p = a ? -0.5 : 0.42;
        (this.m.position.set(s + sin(o) * p, 0.5, r + cos(o) * p), (this.m.rotation.y = a ? o + Math.PI : o), this.m.updateWorldMatrix(!0, !1));
      }
      return f;
    }
  };
