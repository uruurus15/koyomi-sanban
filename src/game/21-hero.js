var Jd = class {
  constructor(t, e, { BSH: n, st: s, stR: r }) {
    let o = inkMat(e, $M(n)),
      a = new Builder({ r: { at: (ot, Z) => [ot, Z] }, ln: rt.lnSkin, st: s }),
      u = (ot) => [(ot[0] + 6.4) / 12.8, (ot[1] + 6.9) / 12.8];
    ((this.S = e),
      (this.t = 0),
      (this.cur = new Float32Array(x0)),
      (this.tgt = new Float32Array(x0)),
      (this.key = " "),
      (this.mv = 1),
      (this.now = !0));
    let l = 68,
      c = 10,
      h = l + c,
      f = 78,
      p = (ot, Z) => {
        let j = Z * ju,
          lt = min(ju - 1, j | 0),
          Lt = lerp(ba[lt][0], ba[lt + 1][0], j - lt),
          [kt, , Me, we] = $d(Lt),
          Ni = Math.round(ot * h * 2) / 2;
        if (Ni <= l) {
          let Ti = (Ni / l) * 2 - 1,
            gi = kt * (0.35 * Ti + 0.65 * sin((Ti * PI) / 2));
          return [gi, Lt, kt < 0.001 ? we : i5(gi, Lt)];
        }
        let ii = ((Ni - l) / c) * PI;
        return [cos(ii) * kt, Lt, we + (Me - we) * sin(ii)];
      },
      d = (ot, Z) => {
        let j = hypot((abs(ot) - hn - ws[0]) / ws[2], (Z - kr - ws[1]) / ws[3]),
          lt = hypot((ot - ao[0]) / ao[2], (Z - g0 - ao[1]) / ao[3]);
        return j < 0.93 || lt < 0.86;
      };
    (a.surf(h, f, p, {
      wrap: !0,
      flip: !0,
      uv: (ot, Z, j) => {
        let lt = ot * h - l;
        if (lt < 0.5) return u(j);
        let Lt = $d(j[1])[0],
          kt = min(1, min(lt, c - lt));
        return u([lerp(Lt, 6.36, kt), j[1]]);
      },
      skip: (ot, Z) => {
        let j = p(ot, Z);
        return ot * h < l && d(j[0], j[1]);
      },
      b: (ot, Z, j) => (ot * h > l - 1 || ot * h < 1 ? (j[1] < -2 ? -0.5 : 0.1) : jx),
      lw: (ot, Z, j) => 1 + 0.5 * smooth((-j[1] - 2) / 2.5),
      nrm: (ot, Z) => Qx(Z, ot[0], ot[1], ot[2]),
    }),
      a.surf(
        20,
        6,
        (ot, Z) => {
          let j = ot * TAU,
            lt = cos(j),
            Lt = sin(j),
            kt = (1 - Z) * (abs(lt / 0.35) ** 1.3 + abs(Lt / (Lt > 0 ? 0.82 : 0.6)) ** 1.3) ** (-1 / 1.3),
            Me = 0.22 + lt * kt,
            we = 0.42 + Lt * kt;
          return [Me, we, zn(0.22, 0.42) + 0.02 + (zn(Me, we) - zn(0.22, 0.42)) * 0.7 + 0.3 * sqrt(max(0, 1 - (1 - Z) ** 2.2))];
        },
        { wrap: !0, uv: (ot, Z) => [0.03, 1 - 0.066 * clamp(0.5 - sin(ot * TAU) * (1 - Z) * 0.5)], ln: rt.lnRed, st: r, g: -0.8, b: 0.3, lw: 0.8 },
      ),
      addMesh(a, o, t));
    let v = (this.RG = [
        [1.1, 0, -0.05],
        [1, 0, 0.015],
        [1, 0.14, 0.02],
        [1, 0.3, 0.02],
        [1, 0.46, 0.025],
        [1, 0.62, 0.03],
        [1, 0.78, 0.035],
        [1, 0.92, 0.045],
        [1, 1, 0.05],
        [1, 1, -0.02],
        [1, 1, -0.6],
      ]),
      m = v.length,
      g = 3 * En * m,
      _ = [];
    for (let ot = 0; ot < 3; ot++)
      for (let Z = 0; Z < m - 1; Z++)
        for (let j = 0; j < En; j++) {
          let lt = ot * En * m,
            Lt = lt + Z * En + j,
            kt = lt + Z * En + ((j + 1) % En),
            Me = Lt + En,
            we = kt + En;
          ot ? _.push(Lt, Me, kt, kt, Me, we) : _.push(Lt, kt, Me, kt, we, Me);
        }
    let b = (this.lg = new BufferGeometry()),
      S = (ot, Z, j) => {
        let lt = new Float32Array(ot * Z);
        if (j)
          for (let Lt = 0; Lt < ot; Lt++)
            j(Lt).forEach((kt, Me) => {
              lt[Lt * Z + Me] = kt;
            });
        return new Ei(lt, Z);
      },
      M = new Color(rt.lnSkin);
    (b.setAttribute("position", (this.lp = S(g, 3))),
      b.setAttribute("normal", (this.ln = S(g, 3))),
      b.setAttribute("on", this.ln),
      b.setAttribute("uv", (this.lu = S(g, 2))),
      b.setAttribute(
        "lc",
        S(g, 3, () => [M.r, M.g, M.b]),
      ),
      b.setAttribute(
        "st",
        S(g, 3, (ot) => (((ot / En) | 0) % m > m - 3 ? (ot < 2 * En * m ? [0.42, 0.16, 0.17] : [0.62, 0.26, 0.26]) : s)),
      ),
      b.setAttribute(
        "aux",
        S(g, 4, (ot) => [0, ((ot / En) | 0) % m > m - 3 ? -0.9 : jx, 0, 0]),
      ),
      b.setAttribute("rg", S(g, 1)),
      b.setAttribute("sp", S(g, 1)),
      b.setIndex(_));
    let y = new Mesh(b, o.t);
    ((y.frustumCulled = !1), (y.receiveShadow = !0), t.add(y));
    let x = s5("", 0).C;
    ((this.EB = x.map(([ot, Z]) => {
      let j = (ot - Ju[0]) / ai,
        lt = (Z - Ju[1]) / ti,
        Lt = hypot(j, lt) || 1;
      return [ws[0] + (j / Lt) * ws[2], ws[1] + (lt / Lt) * ws[3]];
    })),
      (this.MB = Array.from({ length: En }, (ot, Z) => {
        let j = Z < Ts ? PI * (1 - Z / (Ts - 1)) : (-PI * (Z - Ts)) / (Ts - 1);
        return [ao[0] + cos(j) * ao[2], ao[1] + sin(j) * ao[3]];
      })));
    {
      let Z = [],
        j = [],
        lt = [],
        Lt = [];
      for (let Ni of [-1, 1]) {
        let ii = Z.length / 3;
        for (let Ti = 0; Ti <= 34; Ti++)
          for (let gi = 0; gi <= 34; gi++) {
            let nn = Ti / 34,
              Zi = (gi / 34) * TAU,
              Hn = cos(Zi) * nn * 1.9 + Ju[0],
              J = sin(Zi) * nn * 2.12 + Ju[1],
              ss = Ni * (hn + Hn * b0),
              Ai = kr + J * y0;
            if (
              (Z.push(ss, Ai, zn(ss, Ai) - 0.07 - 0.34 * smooth((J + 0.5) / 1.8) * max(0, 1 - (Hn / 1.75) ** 2)),
              j.push(Ni * Hn, J),
              lt.push(Ni),
              gi < 34 && Ti < 34)
            ) {
              let vi = ii + Ti * 35 + gi;
              Lt.push(vi, vi + 1, vi + 34 + 1, vi + 1, vi + 34 + 2, vi + 34 + 1);
            }
          }
      }
      let kt = new BufferGeometry();
      (kt.setAttribute("position", new Float32Attr(Z, 3)),
        kt.setAttribute("ep", new Float32Attr(j, 2)),
        kt.setAttribute("es", new Float32Attr(lt, 1)),
        kt.setIndex(Lt),
        (this.eu = {
          ...e,
          map: { value: KM() },
          uGz: { value: new Vector2() },
          uIr: { value: 1 },
          uSh: { value: 0 },
          uLid: { value: new Float32Array(9) },
        }));
      let Me = new ShaderMaterial({
          side: DoubleSide,
          uniforms: this.eu,
          vertexShader:
            "uniform float uSh; attribute vec2 ep; attribute float es; varying vec2 vP; varying float vS, vNr; varying vec3 vV; void main(){ vP = ep; vS = es; vV = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz - position; vec4 p = modelViewMatrix * vec4(position - vec3(0.0, 0.0, uSh), 1.0); vNr = -p.z; gl_Position = projectionMatrix * p; }",
          fragmentShader: `uniform sampler2D map; uniform float uNear, uFade, uFlash, uMk, uIr, uLid[9]; uniform vec2 uGz; varying vec2 vP; varying float vS, vNr; varying vec3 vV;
vec3 dec(vec3 c){ return mix(pow(c * 0.9478672986 + vec3(0.0521327014), vec3(2.4)), c * 0.0773993808, vec3(lessThanEqual(c, vec3(0.04045)))); }
float lid(float x){ float f = clamp((x + 1.6) / 0.4, 0.0, 7.999); int i = int(f); return mix(uLid[i], uLid[i + 1], fract(f)); }
void main(){ ${$u} vec3 V = normalize(vV); vec2 sh = clamp(V.xy / max(V.z, 0.3) * vec2(0.42, 0.3), vec2(-0.4, -0.24), vec2(0.4, 0.24)), p = vP; float x = p.x * vS, t = (1.85 - p.y) / 3.7;
  vec3 c = mix(vec3(0.72, 0.62, 0.74), vec3(1.0, 0.975, 0.955), smoothstep(0.05, 0.46, t)); c = mix(c, vec3(1.0, 0.8, 0.74), 0.55 * smoothstep(1.02, 1.6, abs(x)));
  vec2 q = (p - uGz - sh - vec2(0.0, -0.185)) / uIr / 3.8 + 0.5; vec4 i = q.x > 0.02 && q.x < 0.98 && q.y > 0.01 && q.y < 0.99 ? texture2D(map, vec2(q.x * 0.5, q.y)) : vec4(0.0); if (i.a > 0.003) c = mix(c, i.rgb / i.a, i.a);
  float ly = lid(x) - mix(0.2, 0.6, 1.0 - min(1.0, x * x / 2.4)); c = mix(c, vec3(0.2, 0.03, 0.15), 0.36 * smoothstep(-0.03, 0.03, p.y - ly));
  vec2 h = (p - uGz * 0.5 - sh * 0.1) / 3.8 + 0.5; vec4 k = h.x > 0.02 && h.x < 0.98 ? texture2D(map, vec2(0.5 + h.x * 0.5, h.y)) : vec4(0.0); c = mix(c, vec3(1.0), k.a);
  gl_FragColor = vec4(mix(dec(c), vec3(1.0), uFlash), uMk);
#include <colorspace_fragment>
}`,
        }),
        we = new Mesh(kt, Me);
      ((we.frustumCulled = !1), t.add(we));
    }
    this.L = [];
    let A = 0,
      E = [],
      w = [],
      T = (ot, Z, j, lt, Lt, kt) => {
        let Me = lo[ot],
          [we, Ni] = t5[ot],
          ii = new Color(Ni),
          Ti = we.length;
        this.L.push({ k: ot, s: Z, cx: j, cy: lt, z: Lt, N: Me, sec: we, b: A, o: Zd[ot], brow: kt });
        for (let gi = 0; gi < Me; gi++)
          for (let nn = 0; nn < Ti; nn++)
            if ((w.push(ii.r, ii.g, ii.b), gi < Me - 1 && nn < Ti - 1)) {
              let Zi = A + gi * Ti + nn;
              E.push(Zi, Zi + Ti, Zi + 1, Zi + 1, Zi + Ti, Zi + Ti + 1);
            }
        A += Me * Ti;
      };
    for (let ot of [-1, 1])
      (T("low", ot, hn, kr, 0.07),
        T("crease", ot, hn, kr, 0.05),
        T("wisp", ot, hn, kr, 0.05),
        T("lash", ot, hn, kr, 0.03),
        T("dropO", ot, hn, kr, 0.06),
        T("drop", ot, hn, kr, 0.06),
        T("brow", ot, 0, 0, 0.07));
    (T("tong", 1, 0, g0, -0.62), T("fang", 1, 0, g0, 0), T("lip", 1, 0, g0, 0.06), T("line", 1, 0, g0, 0.08));
    let R = A,
      C = 14,
      P = 5;
    {
      let ot = new Color("#4c0c1c"),
        Z = new Color("#a3263a");
      for (let j = 0; j <= P; j++)
        for (let lt = 0; lt <= C; lt++) {
          let Lt = j / P,
            kt = sin((lt / C) * TAU) * Lt,
            Me = ot.clone().lerp(Z, clamp(0.5 - kt * 0.7));
          if ((w.push(Me.r, Me.g, Me.b), j < P && lt < C)) {
            let we = R + j * (C + 1) + lt;
            E.push(we, we + C + 1, we + 1, we + 1, we + C + 1, we + C + 2);
          }
        }
      A += (P + 1) * (C + 1);
    }
    let z = (ot, Z, j) => {
        let lt = new BufferGeometry(),
          Lt = new Ei(new Float32Array(ot * 3), 3);
        return (lt.setAttribute("position", Lt), lt.setAttribute("col", new Float32Attr(Z, 3)), lt.setIndex(j), [lt, Lt]);
      },
      L = (ot, Z, j) =>
        new ShaderMaterial({
          side: Z,
          uniforms: e,
          ...(j
            ? {
                transparent: !0,
                depthWrite: !1,
                blending: CustomBlending,
                blendSrc: t0,
                blendDst: OneMinusSrcAlpha,
                blendSrcAlpha: Ll,
                blendDstAlpha: OneFactor,
              }
            : {}),
          vertexShader: `attribute vec3 col; varying vec3 vC; varying float vNr; void main(){ vC = col; vec4 p = modelViewMatrix * vec4(position, 1.0); vNr = -p.z; gl_Position = projectionMatrix * p;${ot ? ` float a = smoothstep(0.12, 0.42, dot(normalize(normalMatrix * vec3(sign(position.x) * 0.55, 0.0, 1.0)), normalize(-p.xyz))); vec4 q = projectionMatrix * vec4(p.xy, p.z + ${ot} * a - 0.05 * (1.0 - a), 1.0); gl_Position.z = q.z / q.w * gl_Position.w;` : ""} }`,
          fragmentShader: `uniform float uNear, uFade, uFlash, uMk; varying vec3 vC; varying float vNr; void main(){ ${$u} gl_FragColor = vec4(mix(vC, vec3(1.0), uFlash), ${j || "uMk"});
#include <colorspace_fragment>
}`,
        }),
      [I, N] = z(A, w, E);
    this.sp = N;
    for (let ot = 0, Z = R; ot <= P; ot++)
      for (let j = 0; j <= C; j++, Z++) {
        let lt = ot / P,
          Lt = (j / C) * TAU,
          kt = cos(Lt) * lt * 1.6,
          Me = g0 - 0.28 + sin(Lt) * lt * 0.92;
        N.setXYZ(Z, kt, Me, zn(kt, Me) - 0.7 - 0.55 * (1 - lt * lt));
      }
    let D = new Mesh(I, L(0, DoubleSide));
    ((D.frustumCulled = !1), t.add(D), (A = 0));
    let B = [],
      H = [],
      [W, Q] = t5.brow,
      V = new Color(Q),
      Y = W.length;
    this.B = [];
    for (let ot of [-1, 1]) {
      this.B.push({ k: "brow", s: ot, cx: 0, cy: 0, z: 1, N: lo.brow, sec: W, b: A, o: Zd.brow });
      for (let Z = 0; Z < lo.brow; Z++)
        for (let j = 0; j < Y; j++)
          if ((B.push(V.r, V.g, V.b), Z < lo.brow - 1 && j < Y - 1)) {
            let lt = A + Z * Y + j;
            ot > 0 ? H.push(lt, lt + Y, lt + 1, lt + 1, lt + Y, lt + Y + 1) : H.push(lt, lt + 1, lt + Y, lt + 1, lt + Y + 1, lt + Y);
          }
      A += lo.brow * Y;
    }
    let [st, bt] = z(A, B, H);
    this.bp = bt;
    let vt = new Mesh(st, L("0.082", Jr, "0.46"));
    ((vt.frustumCulled = !1), (vt.renderOrder = 1), t.add(vt), this.set("", 0, 0, 0, 0.016));
  }
  z(t, e, n, s) {
    let r,
      o = abs(t);
    s && o > Rm ? (r = max(zn(t, e), zn(Rm * n, e) - (o - Rm) * 0.95)) : (r = zn(t, e));
    let a = 1 - ((o - hn - ws[0]) / ws[2]) ** 2 - ((e - kr - ws[1]) / ws[3]) ** 2;
    return a > 0 ? r + (0.1 + 0.3 * this.shut) * a : r;
  }
  strips(t, e) {
    let n = e.array,
      s = this.cur;
    for (let { k: r, s: o, cx: a, cy: u, z: l, N: c, sec: h, b: f, o: p } of t) {
      let d = h.length,
        v = a > 0,
        m = r === "fang" ? s[Ql + 2] : l,
        g = r[0] === "d",
        _ = f * 3,
        b = 0;
      if (g) {
        let S = p + (c >> 1) * 2,
          M = p + (c + (c >> 1)) * 2;
        b = this.z(o * (a + (s[S] + s[M]) / 2 - 0.2), u + (s[S + 1] + s[M + 1]) / 2, o);
      }
      for (let S = 0; S < c; S++) {
        let M = s[p + S * 2],
          y = s[p + S * 2 + 1],
          x = s[p + (c + S) * 2],
          A = s[p + (c + S) * 2 + 1],
          E = min(1, hypot(x - M, A - y) * 5);
        for (let w = 0; w < d; w++, _ += 3) {
          let T = h[w][0],
            R = o * (a + M + (x - M) * T),
            C = u + y + (A - y) * T;
          ((n[_] = R), (n[_ + 1] = C), (n[_ + 2] = (g ? b : this.z(R, C, o, v)) + m + h[w][1] * E));
        }
      }
    }
    e.needsUpdate = !0;
  }
  fill() {
    let t = this.cur,
      e = this.RG,
      n = this.lp.array,
      s = this.ln.array,
      r = this.lu.array;
    this.shut = t[Ql + 1];
    let o = 0,
      a = 0;
    for (let l = 0; l < 3; l++) {
      let c = l === 0 ? -1 : 1,
        h = l < 2,
        f = h ? this.EB : this.MB,
        p = h ? hn : 0,
        d = h ? kr : g0,
        v = h ? 0 : En * 2,
        m = h ? ws[0] : ao[0],
        g = h ? ws[1] : ao[1];
      for (let _ = 0; _ < e.length; _++) {
        let [b, S, M] = e[_];
        for (let y = 0; y < En; y++, o += 3, a += 2) {
          let x = t[v + y * 2],
            A = t[v + y * 2 + 1],
            E = f[y],
            w = m + (E[0] - m) * b,
            T = g + (E[1] - g) * b,
            R = c * (p + w + (x - w) * S),
            C = d + T + (A - T) * S;
          ((n[o] = R), (n[o + 1] = C), (n[o + 2] = this.z(R, C, c) + M), (r[a] = (R + 6.4) / 12.8), (r[a + 1] = (C + 6.9) / 12.8));
          let P = Qx(n5(R, C), R, C, n[o + 2]),
            z = hypot(P[0], P[1], P[2]);
          ((s[o] = P[0] / z), (s[o + 1] = P[1] / z), (s[o + 2] = P[2] / z));
        }
      }
    }
    ((this.lp.needsUpdate = this.ln.needsUpdate = this.lu.needsUpdate = !0), this.strips(this.L, this.sp), this.strips(this.B, this.bp));
    let u = this.eu;
    ((u.uIr.value = t[Ql]), (u.uSh.value = 0.5 * this.shut * this.shut));
    for (let l = 0, c = 0; l < 9; l++) {
      let h = (-1.6 + l * 0.4) * b0;
      for (; c < Ts - 2 && t[(c + 1) * 2] < h;) c++;
      let f = t[c * 2],
        p = t[c * 2 + 2];
      u.uLid.value[l] = lerp(t[c * 2 + 1], t[c * 2 + 3], clamp((h - f) / (p - f || 1))) / y0;
    }
  }
  set(t, e, n, s, r) {
    this.t += r;
    let o = r * 60,
      a = t + e,
      u = t === "hurt" || t === "down";
    (a !== this.key || t === "eat") &&
      (XM(this.tgt, t, e, this.t), a !== this.key && (u || this.sym) && (this.now = !0), (this.key = a), (this.sym = u), (this.mv = 1));
    let l = this.eu.uGz.value,
      c = 1 - Math.pow(0.6, o);
    if (((l.x += (n * 0.46 - l.x) * c), (l.y += (s * 0.4 - l.y) * c), this.mv)) {
      let h = this.now ? 1 : 1 - Math.pow(0.44, o),
        f = this.cur,
        p = this.tgt,
        d = 0;
      for (let v = 0; v < x0; v++) {
        let m = p[v] - f[v];
        ((f[v] += m * h), abs(m) > d && (d = abs(m)));
      }
      ((this.now = !1), d < 0.004 && (f.set(p), (this.mv = 0)), this.fill());
    }
  }
};
var ZM =
    "attribute float id; uniform vec4 uA[3]; uniform vec2 uB[3]; varying vec2 vP; varying float vK; void main(){ int i = int(id + 0.5); vec4 a = uA[i]; vec2 p = position.xy * uB[i]; vP = position.xy; vK = a.w; float c = cos(a.z), s = sin(a.z); gl_Position = projectionMatrix * viewMatrix * vec4(a.x + p.x * c + p.y * s, 0.02, a.y - p.x * s + p.y * c, 1.0); gl_Position.z -= 0.0006 * gl_Position.w; }",
  JM =
    "varying vec2 vP; varying float vK; uniform vec3 uC; void main(){ float r = 1.0 - min(1.0, dot(vP, vP)); gl_FragColor = vec4(uC, vK * r * (0.35 + 0.65 * r)); }",
  jd = new Vector3(),
  Qd = class {
    constructor(t) {
      let e = [],
        n = [],
        s = [];
      for (let o = 0; o < 3; o++) {
        let a = o * 4;
        (e.push(-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0), n.push(o, o, o, o), s.push(a, a + 1, a + 2, a, a + 2, a + 3));
      }
      let r = new BufferGeometry();
      (r.setAttribute("position", new Float32Attr(e, 3)),
        r.setAttribute("id", new Float32Attr(n, 1)),
        r.setIndex(s),
        (this.A = [0, 1, 2].map(() => new Vector4())),
        (this.B = [0, 1, 2].map(() => new Vector2(1, 1))),
        (this.m = new Mesh(
          r,
          new ShaderMaterial({
            uniforms: { uA: { value: this.A }, uB: { value: this.B }, uC: { value: new Color(0.012, 0.008, 0.03) } },
            vertexShader: ZM,
            fragmentShader: JM,
            transparent: !0,
            depthWrite: !1,
            side: DoubleSide,
          }),
        )),
        (this.m.frustumCulled = !1),
        (this.m.renderOrder = -1),
        t.add(this.m));
    }
    update(t, e, n = !0) {
      if (((this.m.visible = n), !n)) return;
      (t.forEach((r, o) => {
        r.updateWorldMatrix(!0, !1);
        let a = r.matrixWorld.elements,
          u = Math.max(0, a[13]),
          l = Math.max(0, 1 - u / 0.55),
          c = 1 + u * 1.5;
        (this.A[o].set(a[12] + a[8] * 0.35, a[14] + a[10] * 0.35, Math.atan2(a[8], a[10]), 0.92 * l * l), this.B[o].set(0.27 * c, 0.36 * c));
      }),
        jd.setFromMatrixPosition(e.matrixWorld));
      let s = Math.max(0, Math.min(1.5, 1.75 - jd.y * 1.7));
      (this.A[2].set(jd.x, jd.z, 0, 0.42 * s), this.B[2].set(0.86, 0.86));
    }
  };
var _a = 0.062;
var Bo = [7.15, 7.5, 6.95],
  Ea = {
    by: 0,
    bx: 0,
    bz: 0,
    hip: [0, 0, 0],
    chest: [0, 0, 0],
    head: [0, 0, 0],
    hr: [-5.4, 2.1, 2.9],
    hl: [5.1, 1.8, 1.7],
    st: [-0.5, 0.7, 0.5],
    fr: [-2, 0, 0, 0],
    fl: [2, 0, 0, 0],
    fire: 0.6,
    spin: 0,
    roll: 0,
    tilt: 0,
    sq: 1,
  },
  Es = (...i) => keys(Ea, i),
  jM = {
    // 河童と四つに組んで、押す
    kumi: Es(
      [0, { chest: [0.82, 0, 0], hip: [0.3, 0, 0], head: [-0.5, 0, 0], hr: [-2.6, 7.4, 8.2], hl: [2.6, 7.4, 8.2], st: [-0.95, 0.3, 0.1], fr: [-2.6, 0, -5, 0.5], fl: [2.4, 0, 1.2, 0], by: -1.6, fire: 1.6 }],
      [5, { chest: [0.9, 0, 0], hr: [-2.6, 7.8, 9.4], hl: [2.6, 7.8, 9.4], by: -1.9, fire: 2 }, "q"],
      [16, { chest: [0.62, 0, 0], hr: [-2.6, 7, 6.6], hl: [2.6, 7, 6.6], by: -1.2, fire: 1.2, fl: [2.4, 0, 0.4, 0] }],
    ),
    a1: Es(
      [0, { chest: [0.05, -0.5, 0], hr: [-7, 7.5, 0.5], st: [-0.8, 0.6, -0.4], hip: [0, -0.2, 0], fl: [2.4, 0, 1.6, 0], fr: [-2.6, 0, -2, 0] }],
      [5, { chest: [0.1, -0.9, 0.05], hr: [-8, 8.5, -1.5], st: [-0.9, 0.35, -0.7], hl: [3.5, 5, 5] }, "o"],
      [
        10,
        {
          chest: [0.18, 0.9, -0.08],
          hip: [0.05, 0.35, 0],
          hr: [4.5, 5.5, 7],
          st: [0.85, 0, 0.75],
          hl: [7.8, 1, -1.2],
          fire: 1.6,
          head: [0, -0.4, 0],
        },
        "q",
      ],
      [16, { chest: [0.15, 1.05, -0.05], hr: [6, 5, 5], st: [1, -0.05, 0.25] }],
      [24, REST],
    ),
    a2: Es(
      [0, { chest: [0.12, 0.95, 0], hr: [6, 6, 5], st: [1, 0.2, 0.2], hip: [0, 0.3, 0], fl: [2.4, 0, 1.2, 0], fr: [-2.6, 0, -1.4, 0] }],
      [5, { chest: [0.12, 1.15, 0], hr: [6, 8, 3.5], st: [0.9, 0.6, -0.2] }, "o"],
      [
        10,
        {
          chest: [0.2, -0.8, 0.1],
          hip: [0.05, -0.4, 0],
          hr: [-7.5, 4.5, 4.5],
          st: [-0.95, -0.1, 0.5],
          hl: [5, 5, 4],
          fire: 1.6,
          fr: [-2.6, 0, 1.8, 0],
          fl: [2.4, 0, -1.8, 0],
          head: [0, 0.4, 0],
        },
        "q",
      ],
      [16, { chest: [0.15, -1, 0.1], hr: [-8.5, 4.5, 1.5], st: [-1, -0.1, 0] }],
      [24, REST],
    ),
    a3: Es(
      [0, { chest: [0.1, -0.7, 0], hr: [-8, 5, 0], st: [-1, 0.1, 0], by: 0 }],
      [6, { chest: [0.15, -1, 0], by: 1.5, spin: -0.5 }, "o"],
      [
        20,
        {
          spin: TAU,
          hr: [-8.5, 5.5, 2.5],
          st: [-1, 0.05, 0.25],
          hl: [8, 5.5, 0],
          by: 2.4,
          fire: 1.8,
          fr: [-1.6, 2, -1.2, 0.5],
          fl: [1.6, 1, 1, -0.2],
        },
        "o",
      ],
      [25, { by: 0, sq: 0.94, fr: [-3, 0, 1.6, 0], fl: [3, 0, -1.4, 0] }],
      [32, { ...Ea, spin: TAU }],
    ),
    a4: Es(
      [0, { hr: [-6.8, 8.5, 4.5], st: [-0.35, 1, 0.1], spin: 0 }],
      [
        11,
        {
          chest: [-0.3, -0.15, 0],
          hr: [-8, 12.8, 1.2],
          hl: [7.6, 9.5, 4.5],
          st: [0.12, 0.62, -0.78],
          by: 7,
          fr: [-1.8, 5.8, -2.4, 0.7],
          fl: [1.8, 7.5, 1.4, -0.3],
          head: [-0.15, 0, 0],
          fire: 1.9,
        },
        "o",
      ],
      [
        17,
        {
          chest: [0.75, 0, 0],
          hip: [0.2, 0, 0],
          hr: [-1.2, 2.5, 8],
          hl: [1, 3, 7],
          st: [0, -0.42, 1],
          by: -1,
          sq: 0.9,
          fr: [-2.8, 0, -2.4, 0.2],
          fl: [2.6, 0, 2.6, 0],
          head: [-0.45, 0, 0],
          fire: 2.4,
        },
        "i",
      ],
      [28, { by: -0.7, sq: 0.96 }],
      [42, REST],
    ),
    dodge: Es(
      [
        0,
        {
          chest: [0.4, -0.4, 0],
          hip: [0.12, 0, 0],
          by: -1.1,
          tilt: 0.14,
          hr: [-6.6, 3, -1],
          hl: [6.2, 3, 3],
          st: [-0.7, 0.4, -0.6],
          fr: [-1.8, 0, -2.4, 0.5],
          fl: [1.8, 0, 2, 0],
          fire: 1.2,
        },
      ],
      [
        3,
        {
          chest: [0.18, 0.3, 0],
          hip: [0, 0, 0],
          by: 1.8,
          tilt: 0.46,
          spin: 0.5,
          hr: [-7.8, 5.4, 1.8],
          hl: [5.4, 4.8, 3.8],
          st: [-1, 0.25, -0.2],
          head: [-0.2, 0.35, 0],
          fr: [-1.5, 3, -2.6, 0.9],
          fl: [1.6, 3.4, 1.4, -0.2],
        },
        "o",
      ],
      [14, { by: 2, spin: 5.7, tilt: 0.3, hr: [-8.6, 5.4, 1], hl: [8, 5, 1], fr: [-1.6, 2.4, -2, 0.6], fl: [1.8, 2.8, 1, 0] }, "l"],
      [
        17,
        {
          by: -1.6,
          spin: TAU,
          tilt: 0,
          chest: [0.5, -0.2, 0],
          hip: [0.14, -0.2, 0],
          head: [-0.44, 0.34, 0],
          hr: [-8.2, 5.3, -2.4],
          st: [-0.85, 0.46, -0.45],
          hl: [5.6, 1.1, 4.4],
          fr: [-2.7, 0, -3, 0.4],
          fl: [2.7, 0, 2.4, 0],
          sq: 0.95,
        },
        "o",
      ],
      [20, { by: -1.4, sq: 0.98 }],
      [24, { ...Ea, spin: TAU }],
    ),
    back: Es(
      [
        0,
        {
          chest: [0.32, -0.2, 0],
          by: -1.5,
          sq: 0.94,
          hr: [-6.6, 2.6, 1.6],
          hl: [5.8, 2.4, 2.6],
          st: [-0.5, 0.6, 0.6],
          fr: [-2.2, 0, -1.2, 0.2],
          fl: [2.2, 0, 1.4, 0],
          fire: 1.2,
        },
      ],
      [
        4,
        {
          chest: [-0.2, 0.2, 0],
          hip: [-0.16, 0.1, 0],
          head: [0.16, -0.2, 0],
          by: 3.6,
          sq: 1.03,
          hr: [-8, 6.4, 1.6],
          hl: [7.7, 6.6, 2.4],
          st: [-0.62, 0.74, 0.25],
          fr: [-1.7, 3, 2.6, -0.5],
          fl: [1.8, 4.6, 3.6, -0.7],
        },
        "o",
      ],
      [11, { by: 3.1, fr: [-1.9, 3.2, 0.4, 0.3], fl: [1.9, 4, 1.8, -0.3] }, "l"],
      [
        16,
        {
          by: -1.8,
          sq: 0.93,
          hip: [0.12, -0.24, 0],
          chest: [0.5, -0.2, 0],
          head: [-0.42, 0.36, 0],
          hr: [-8, 5.2, -2.4],
          st: [-0.85, 0.42, -0.5],
          hl: [5.6, 1, 4.4],
          fr: [-2.8, 0, -3.2, 0.4],
          fl: [2.7, 0, 2.4, 0],
        },
        "i",
      ],
      [19, { by: -1.5, sq: 0.97 }],
      [24, REST],
    ),
    thrust: Es(
      [0, { chest: [0.15, -0.8, 0], hr: [-7.4, 2.6, 0], st: [-0.06, 0.12, 1], hip: [0, -0.3, 0] }],
      [
        8,
        { chest: [0.3, -0.95, 0], hr: [-7.8, 1.1, -2.4], hl: [3, 5.5, 5.5], fl: [2.2, 0, 2.6, 0], fr: [-2.2, 0, -3, 0.2], by: -0.8, fire: 2.2 },
        "o",
      ],
      [
        14,
        {
          chest: [0.75, 0.55, 0],
          hip: [0.3, 0.2, 0],
          hr: [-1.6, 5.5, 10],
          st: [0, 0.02, 1],
          hl: [8.2, 1.6, -2],
          head: [-0.65, -0.45, 0],
          by: 0.8,
          fl: [2, 1.4, 4, -0.2],
          fr: [-2, 2, -5, 0.9],
          fire: 3,
        },
        "q",
      ],
      [26, { by: -0.6, fl: [2.4, 0, 3.4, 0], fr: [-2.4, 0, -3.4, 0.3] }],
      [38, REST],
    ),
    shoot: Es(
      [0, { hr: [-3.5, 8, 5], st: [0, 0.9, 0.5] }],
      [
        5,
        {
          chest: [0.25, 0.35, 0],
          hr: [-1.5, 6.5, 9.5],
          st: [0, 0.35, 1],
          hl: [8.4, 4.8, -0.6],
          fire: 2.6,
          fr: [-2.4, 0, 1.6, 0],
          fl: [2.4, 0, -2, 0],
          head: [-0.15, -0.3, 0],
        },
        "q",
      ],
      [13, { chest: [-0.05, 0.25, 0], hr: [-2.6, 8.5, 7], st: [0, 0.9, 0.5], fire: 0.6 }],
      [22, REST],
    ),
    special: Es(
      [0, { hr: [-5, 6, 3] }],
      [
        14,
        { chest: [0.45, 0, 0], hr: [-3.4, 4, 7.6], hl: [2.6, 4, 7.4], st: [-0.14, 1, 0.2], by: -1.6, sq: 0.94, head: [0.3, 0, 0], fire: 1.5 },
        "o",
      ],
      [
        30,
        {
          chest: [-0.35, 0, 0],
          hr: [-5.5, 13, 1],
          hl: [6.5, 12, 0],
          st: [-0.1, 1, 0],
          by: 9,
          sq: 1.04,
          fr: [-1.4, 8, -1.6, 0.6],
          fl: [1.6, 9.6, 1, -0.2],
          head: [-0.35, 0, 0],
          fire: 3.6,
          spin: 0,
        },
        "o",
      ],
      [62, { by: 10.5, spin: TAU, fr: [-1.4, 9.4, -1.6, 0.6], fl: [1.6, 11, 1, -0.2] }],
      [74, { ...Ea, by: 0, spin: TAU, sq: 0.94, hr: [-3, 6, 9], st: [0, 0.4, 1], chest: [0.4, 0, 0], fire: 2 }, "i"],
      [92, { ...Ea, spin: TAU }],
    ),
    // 三日月おとし: 構えて、高くとび、月の刃をふりおろす
    tsuki: Es(
      [0, { hr: [-6, 6, 3] }],
      [12, { chest: [0.42, -0.5, 0], hip: [0.1, -0.3, 0], head: [-0.1, 0.4, 0], hr: [-7.6, 3, -3], hl: [5, 4.4, 6.4], st: [-0.55, 0.5, -0.66], by: -1.8, sq: 0.94, fr: [-3, 0, -2.6, 0.3], fl: [2.6, 0, 2.4, 0], fire: 1.6 }, "o"],
      [30, { chest: [0.5, -0.62, 0], head: [-0.16, 0.5, 0], hr: [-7.9, 2.6, -3.4], by: -2.2, sq: 0.92, fire: 3.2 }],
      [35, { chest: [-0.3, 0, 0], hip: [-0.1, 0, 0], head: [0.16, 0, 0], hr: [-3, 13.4, 0], hl: [3, 13, 0.6], st: [0, 0.8, -0.6], by: 16, sq: 1.08, fr: [-1.6, 3, -2, 0.7], fl: [1.6, 5, 1.4, -0.2] }, "o"],
      [43, { chest: [-0.46, 0, 0], head: [0.3, 0, 0], hr: [-2, 13.6, -1.6], hl: [1.6, 13.4, -1.2], st: [0, 0.36, -0.94], by: 34, sq: 1.02, fr: [-1.8, 6.4, -2.6, 0.9], fl: [1.8, 8, 1.8, -0.3], fire: 4 }, "o"],
      [47, { by: 33 }],
      [53, { chest: [0.86, 0, 0], hip: [0.24, 0, 0], head: [-0.5, 0, 0], hr: [-1.2, 2, 8.4], hl: [1.2, 2.4, 7.6], st: [0, -0.5, 0.9], by: -1.8, sq: 0.84, fr: [-3, 0, -2.8, 0.3], fl: [2.8, 0, 2.8, 0], fire: 3 }, "i"],
      [70, { by: -1.4, sq: 0.94, fire: 1.6 }],
      [88, REST],
    ),
    // 時の鈴: 杖を高くあげ、とん、とつく
    toki: Es(
      [0, { hr: [-5, 6, 4] }],
      [10, { chest: [0.16, 0, 0], head: [0.2, 0, 0], hr: [-2.8, 5.2, 6.6], hl: [2.4, 3, 7], st: [0, 1, 0.04], by: -0.7, fire: 1.2 }, "o"],
      [26, { chest: [-0.24, 0, 0], head: [-0.26, 0, 0], hr: [-3.2, 12.4, 3.6], hl: [8.6, 6.4, 1.6], st: [0, 1, -0.05], by: 0.6, sq: 1.03, fire: 2.6 }, "o"],
      [32, { by: 0.9 }],
      [37, { chest: [0.24, 0, 0], head: [0.12, 0, 0], hr: [-2.4, 5, 6.8], hl: [5.6, 3.4, 5], st: [0, 1, 0.05], by: -1.2, sq: 0.93, fr: [-2.8, 0, 0.4, 0.2], fl: [2.8, 0, 0.4, -0.2], fire: 3 }, "i"],
      [48, { by: -0.6, sq: 1, fire: 1.4 }],
      [58, REST],
    ),
    // 分け身: 印をむすび、両手をひらく
    wake: Es(
      [0, { hr: [-4, 6, 4], hl: [4, 6, 4] }],
      [9, { chest: [0.2, 0, 0], head: [0.24, 0, 0], hr: [-1.3, 3.2, 7.4], hl: [1.2, 2.8, 7.6], st: [-0.12, 1, 0.34], by: -1, sq: 0.95, fire: 1.4 }, "o"],
      [24, { chest: [0.24, 0, 0], head: [0.1, 0, 0], hr: [-1.2, 3.4, 7.5], hl: [1.1, 3, 7.7], by: -1.1, fire: 2.4 }],
      [32, { chest: [-0.26, 0, 0], head: [-0.14, 0, 0], hr: [-9.2, 7.6, 2.4], hl: [9.2, 7.6, 2.4], st: [-0.5, 0.86, 0.1], by: 1.4, sq: 1.04, fr: [-2.8, 0, -0.6, 0.3], fl: [2.8, 0, 0.6, -0.3], fire: 3.4 }, "o"],
      [42, { by: -0.3, fire: 1.6 }],
      [54, REST],
    ),
    heal: Es(
      [0, { hr: [-4, 3.6, 4.6], hl: [4, 3.6, 4.6] }],
      [8, { hr: [-2.2, 5.5, 6.9], hl: [2.2, 5.5, 6.9], chest: [0.02, 0, 0], head: [-0.08, 0, 0.03] }, "o"],
      [13, { hr: [-2.1, 7, 6.7], hl: [2.1, 7, 6.7], head: [-0.14, 0, 0.05] }],
      [16, { head: [0.12, 0, 0.03], chest: [0.12, 0, 0], by: -0.5 }, "i"],
      [21, { hr: [-2.2, 5.4, 7], hl: [2.2, 5.4, 7], head: [-0.08, 0.05, -0.06], chest: [0, 0, -0.03], by: 0 }, "o"],
      [26, { hr: [-2.1, 7, 6.7], hl: [2.1, 7, 6.7], head: [-0.14, 0, -0.04] }],
      [29, { head: [0.12, 0, -0.03], chest: [0.12, 0, 0], by: -0.5 }, "i"],
      [34, { hr: [-2.2, 5.4, 7], hl: [2.2, 5.4, 7], head: [-0.08, -0.05, 0.06], chest: [0, 0, 0.03], by: 0 }, "o"],
      [38, { hr: [-2, 7.2, 6.6], hl: [2, 7.2, 6.6], head: [-0.14, 0, 0.04] }],
      [41, { head: [0.14, 0, 0], chest: [0.14, 0, 0], hr: [-2.8, 6, 6], hl: [2.8, 6, 6], by: -1.3, sq: 0.96 }, "i"],
      [
        47,
        {
          by: 3.4,
          sq: 1.03,
          chest: [-0.12, 0, 0],
          head: [-0.16, 0, 0.09],
          hr: [-7.9, 9.6, 1.4],
          hl: [7.9, 9.6, 1.4],
          fr: [-1.8, 2.4, -1.4, 0.5],
          fl: [1.9, 3, 0.8, 0],
        },
        "o",
      ],
      [54, { by: -0.7, sq: 0.97, fr: [-2.2, 0, 0, 0], fl: [2.2, 0, 0, 0] }, "i"],
      [66, REST],
    ),
    hurt: Es(
      [
        0,
        {
          chest: [-0.42, 0.4, 0.2],
          hip: [-0.12, 0.1, 0],
          hr: [-8, 6.5, -1],
          hl: [8, 7.5, 0],
          st: [-0.7, 0.7, 0.2],
          head: [0.25, 0.2, 0.25],
          by: 1.6,
          fr: [-2.2, 1.8, 2.8, -0.5],
          fl: [2.2, 2.8, 1.6, -0.6],
          fire: 0.2,
        },
      ],
      [
        5,
        {
          by: 3.2,
          chest: [-0.55, 0.5, 0.2],
          head: [0.1, 0.25, 0.3],
          hr: [-8.4, 8.4, 0.4],
          hl: [8.2, 9, 0.8],
          fr: [-2, 3.2, 3.4, -0.6],
          fl: [2.2, 4, 2.4, -0.7],
        },
        "o",
      ],
      [
        12,
        {
          by: -1.7,
          sq: 0.94,
          chest: [0.42, 0.1, -0.05],
          hip: [0.08, 0, 0],
          head: [0.08, -0.1, -0.12],
          hr: [-7.6, 3, 1.8],
          hl: [6.8, 2.6, 3],
          st: [-0.6, 0.75, 0.2],
          fr: [-2.8, 0, -2.6, 0.3],
          fl: [2.7, 0, 1.6, 0],
        },
        "i",
      ],
      [17, { by: -1.3, sq: 0.98, head: [0.16, 0.05, 0.1] }],
      [26, REST],
    ),
    down: Es(
      [0, { chest: [-0.5, 0, 0], roll: -0.3, by: 2.4, hr: [-8.5, 6, -1], hl: [8.5, 6, -1], head: [0.3, 0, 0] }],
      [
        14,
        {
          roll: -1.5,
          by: 1.6,
          bz: -4,
          chest: [-0.05, 0, 0],
          hr: [-8, 5, 1],
          hl: [8, 5, 1],
          st: [-1, 0.2, 0],
          fr: [-2.6, 1.4, 1.5, -0.6],
          fl: [2.6, 0.6, 0.5, -0.6],
          head: [0.1, 0, 0],
          fire: 0.1,
        },
        "i",
      ],
      [18, { by: 2.4 }, "o"],
      [22, { by: 1.6 }, "i"],
      [46, {}],
      [62, { roll: -0.35, by: -2, chest: [0.6, 0, 0], bz: -1.5 }],
      [72, REST],
    ),
    dead: Es(
      [
        0,
        {
          chest: [-0.45, 0, 0],
          by: 2.2,
          hr: [-8, 6, 0],
          hl: [8, 6, 0],
          st: [-1, 0.3, 0],
          head: [0.2, 0, 0.2],
          fr: [-2.2, 1.6, 1.2, -0.3],
          fl: [2.2, 0.8, 0.6, -0.3],
          fire: 0.5,
        },
      ],
      [
        16,
        {
          by: 0.6,
          spin: PI,
          chest: [-0.12, 0, 0.16],
          hr: [-8.4, 7, 0.6],
          hl: [8.4, 6.4, 0.6],
          head: [0.05, 0, -0.25],
          fr: [-1.6, 0, -0.8, 0.3],
          fl: [1.8, 1.2, 0.6, 0],
        },
      ],
      [
        34,
        {
          by: 0.4,
          spin: TAU,
          chest: [0.05, 0, -0.2],
          hr: [-7.6, 5.4, 1.6],
          hl: [7.6, 7, 1],
          head: [0.1, 0, 0.28],
          fr: [-1.4, 0.8, 0.6, 0],
          fl: [1.4, 0, -0.4, 0],
          fire: 0.3,
        },
      ],
      [
        46,
        {
          by: -3.1,
          sq: 0.9,
          chest: [0.2, 0, 0],
          hr: [-7, 0.6, 3.4],
          hl: [7, 0.8, 3.2],
          st: [-0.62, -0.02, 0.78],
          head: [0.2, 0, 0.05],
          fr: [-2.7, 2.1, 6, -1.12],
          fl: [2.9, 2, 6.3, -1],
          fire: 0,
        },
        "i",
      ],
      [52, { by: -2.3, sq: 1.02 }, "o"],
      [60, { by: -2.75, sq: 0.97, head: [0.06, 0.12, -0.14] }, "i"],
      [96, { head: [0.04, -0.12, 0.16], chest: [0.16, 0, 0.05] }],
      [132, { head: [0.06, 0.1, -0.14], chest: [0.16, 0, -0.05] }],
      [168, { head: [0.04, -0.1, 0.12], chest: [0.16, 0, 0.04] }],
      [204, { head: [0.08, 0, 0], chest: [0.16, 0, 0] }],
    ),
    charge: Es([
      0,
      {
        chest: [0.1, -0.45, 0],
        hr: [-7.2, 6.6, 5],
        st: [-0.26, 1, 0.2],
        hl: [2.6, 5, 6.6],
        fr: [-2.8, 0, -1.6, 0],
        fl: [2.4, 0, 1.8, 0],
        by: -0.8,
        fire: 1.5,
        head: [0, 0.4, 0],
      },
    ]),
  },
  QM = {
    A: {
      hr: [-9, 3.9, 1.9],
      st: [-0.26, 1, 0.12],
      hl: [4.7, 0.9, 1.6],
      chest: [-0.03, -0.2, -0.03],
      hip: [0, 0.12, 0.03],
      head: [-0.03, 0.1, 0.09],
      fr: [-2.1, 0, -0.3, 0],
      fl: [2.5, 0, 0.9, 0],
      fire: 1,
    },
    B: {
      hr: [-1, 2.6, 6.3],
      st: [-0.94, 0.7, 0.2],
      hl: [5.3, 0.9, 5.1],
      chest: [0.05, -0.32, 0],
      hip: [0.02, -0.12, 0],
      head: [-0.02, 0.26, -0.05],
      fr: [-2.6, 0, -1, 0],
      fl: [2.3, 0, 1.5, 0],
      by: -0.3,
      fire: 1.2,
    },
    C: {
      hr: [-7, 3.6, 2.4],
      st: [-0.62, 0.8, 0.16],
      hl: [9.2, 9.4, 0.8],
      chest: [-0.02, -0.08, 0.05],
      hip: [0, 0.1, 0],
      head: [-0.07, 0.04, 0.12],
      fr: [-2, 0, 0.5, 0],
      fl: [2.2, 0, -0.6, 0],
      fire: 1,
    },
  },
  tw = {
    a1: "fierce",
    a2: "fierce",
    a3: "fierce",
    a4: "fierce",
    thrust: "fierce",
    shoot: "fierce",
    special: "fierce",
    tsuki: "fierce",
    toki: "fierce",
    wake: "fierce",
    charge: "fierce",
    dodge: "fierce",
    back: "fierce",
    heal: "eat",
    hurt: "hurt",
    down: "hurt",
    dead: "down",
  },
  ew = { dodge: 16, back: 15, hurt: 11 },
  iw = { a3: [5, 22], a4: [9, 27], thrust: [8, 26], shoot: [2, 12], special: [16, 76], tsuki: [30, 70], toki: [34, 46], wake: [28, 42] },
  p5 = {
    hair: [0.83, 0.55, 0.5],
    white: [0.74, 0.68, 0.88],
    skin: [1.02, 0.82, 0.75],
    red: [0.62, 0.34, 0.6],
    obi: [0.5, 0.46, 0.6],
    gold: [0.72, 0.48, 0.26],
    wood: [0.7, 0.54, 0.52],
    cream: [0.9, 0.76, 0.72],
  },
  nw = { hair: rt.lnHair, white: rt.lnWhite, skin: rt.lnSkin, red: rt.lnRed, obi: "#1c1838", gold: "#7a3f0a", wood: "#5a2a14", cream: "#9a5a34" },
  _e = (i, t, e) => ({ r: t, ln: nw[i], st: p5[i], ...e }),
  Aa = (i) => {
    let t = hypot(i[0], i[1], i[2]) || 1;
    return [i[0] / t, i[1] / t, i[2] / t];
  },
  m5 = (i, t) => [i[1] * t[2] - i[2] * t[1], i[2] * t[0] - i[0] * t[2], i[0] * t[1] - i[1] * t[0]],
  co = (i, t, e = 1) => [i, t, sqrt(max(0.02, 1 - (i / Bo[0]) ** 2 - (t / Bo[1]) ** 2)) * Bo[2] * e],
  sw = (i) => Aa([i[0] / 51, max(i[1], -1) / 56, i[2] / 48]),
  g5 = (i) => clamp((1 - i) / 12) ** 1.7,
  Im = (i, t, e) => -smooth((-1.2 - e[1]) / 2.4);
function _0(i, t, e, n = {}) {
  let { n: s = 16, m: r = 12, cv: o = 0.07, k: a = 0.74, id: u = 0, out: l = sw, gl: c = 1, dk: h = 0 } = n,
    f = spline(t, s),
    p = f.map((v, m) => {
      let g = f[max(0, m - 1)],
        _ = f[min(s, m + 1)],
        b = Aa([_[0] - g[0], _[1] - g[1], _[2] - g[2]]),
        S = l(v),
        M = S[0] * b[0] + S[1] * b[1] + S[2] * b[2],
        y = Aa([S[0] - b[0] * M, S[1] - b[1] * M, S[2] - b[2] * M]);
      return [m5(y, b), y];
    }),
    d = [0];
  for (let v = 1; v <= s; v++) d[v] = d[v - 1] + hypot(f[v][0] - f[v - 1][0], f[v][1] - f[v - 1][1], f[v][2] - f[v - 1][2]);
  return i.surf(
    r,
    s,
    (v, m) => {
      let g = Math.round(m * s),
        _ = f[g],
        [b, S] = p[g],
        [M, y] = curve2(e, m),
        x = v * TAU,
        A = cos(x),
        E = sin(x),
        w = A * M,
        T = (E > 0 ? E * E * (1 + 0.16 * cos(A * 7)) : -0.4 * E * E) * y - w * w * o;
      return [0, 1, 2].map((R) => _[R] + b[R] * w + S[R] * T);
    },
    {
      wrap: !0,
      uv: (v, m) => [0.5 + 0.5 * cos(v * TAU), d[Math.round(m * s)] / d[s]],
      nrm: (v, m, g) => {
        if (sin(g * TAU) < -0.02) return m;
        let _ = l(v);
        return [0, 1, 2].map((b) => lerp(m[b], _[b], a));
      },
      b: (v) => (sin(v * TAU) < -0.02 ? -0.8 : 0) - h,
      rg: (v) => u * 2 + 2.5 + 0.49 * cos(v * TAU),
      g: (v, m, g) => c * smooth((g[1] - 0.5) / 2),
      w: (v, m, g) => g5(g[1]),
      lw: -0.95,
      ...n,
    },
  );
}
function o5(i, t, e, n, s, r = {}) {
  let o = r.n || 14,
    a = r.th || 0.1,
    u = 72,
    l = spline(t, u),
    c = l.reduce((p, d, v) => p + (v ? hypot(d[0] - l[v - 1][0], d[1] - l[v - 1][1], d[2] - l[v - 1][2]) : 0), 0),
    h = l.map((p, d) => {
      let v = l[max(0, d - 1)],
        m = l[min(u, d + 1)],
        g = Aa([m[0] - v[0], m[1] - v[1], m[2] - v[2]]),
        _ = n[0] * g[0] + n[1] * g[1] + n[2] * g[2],
        b = Aa([n[0] - g[0] * _, n[1] - g[1] * _, n[2] - g[2] * _]);
      return [m5(b, g), b, g];
    }),
    f = [-1, -0.5, 0, 0.5, 1, 1, 0.5, 0, -0.5, -1, -1];
  return i.surf(
    10,
    o,
    (p, d) => {
      let v = Math.round(p * 10),
        m = f[v],
        g = d * (1 - (s / c) * (1 - abs(m))),
        _ = Math.round(g * u),
        b = l[_],
        [S, M] = h[_],
        y = curve2(e, g)[0],
        x = (v < 5 ? -a : a) * (v === 10 ? -1 : 1),
        A = 0.16 * sin(m * 3 + g * 7);
      return [0, 1, 2].map((E) => b[E] + S[E] * m * y + M[E] * (x + A * g));
    },
    { uv: (p, d) => [0.5 + 0.5 * f[Math.round(p * 10)], d], wrap: !1, ...r },
  );
}
var km = (i, t, e, n, s, r, o) => i.ball(e, n, s, r, r, r, _e("gold", t.bell, { n: 12, m: 16, g: -1, ...o })),
  rw = [
    [
      [0.9, 7.35, 0.9],
      [3.9, 6, 0],
      [5.75, 2.4, 0],
      [5.85, -0.6, 0],
      [5.35, -3.5, 0],
    ],
    [
      [0.8, 7.42, 1],
      [2.85, 6.1, 0],
      [4.15, 2.6, 0],
      [4.3, 0.3, 0],
      [4.65, -1.5, 0],
    ],
    [
      [0.6, 7.46, 1.1],
      [1.35, 6.35, 0],
      [1.95, 3, 0],
      [1.8, 0.8, 0],
      [2, -0.95, 0],
    ],
    [
      [0.4, 7.46, 1.1],
      [-0.5, 6.4, 0],
      [-1.1, 3, 0],
      [-1.15, 0.7, 0],
      [-1.45, -1.2, 0],
    ],
    [
      [0.2, 7.42, 1],
      [-2.2, 6.2, 0],
      [-3.6, 2.7, 0],
      [-3.9, 0.3, 0],
      [-4.6, -1.6, 0],
    ],
    [
      [0, 7.35, 0.9],
      [-3.7, 6, 0],
      [-5.7, 2.4, 0],
      [-5.85, -0.6, 0],
      [-5.4, -3.5, 0],
    ],
  ],
  a5 = [1.55, 1.5, 1.75, 1.72, 1.62, 1.55],
  Sa = 5.65,
  Ma = 3.65,
  ow = [5.6, 3.3, 5.1, 0.2, 4.5, 1.35, 3.15, -1.1, 2, 1, 0.3, -2.1, -1.5, 1.3, -2.65, -1.2, -4.45, 1.45, -5, 0.3, -5.6, 3.3],
  Go = 22,
  aw = 0.63,
  v5 = (i) => curve2([0.95, 2.05, 3.25, 4.05, 4.3, 3.75, 2.3, 0.03], i)[0],
  x5 = (i) => abs(((((i / TAU) % 1) + 1) % 1) * 2 - 1),
  l5 = (i, t, e, n, s, r, o, a, u) => {
    let l = (c, h) => {
      let f = t + n * h,
        p = v5(clamp(f / Go)) * 0.985 - 0.42 * (1 - smooth(h * 2.2)) + r * h ** 2.3,
        d = s * curve2([0.45, 0.9, 1, 0.86, 0.5, 0], h)[0];
      return [e + o * h * h + (c * d) / max(p, 1.3), p, f];
    };
    i.surf(
      8,
      11,
      (c, h) => {
        let f = sin(c * TAU),
          [p, d, v] = l(cos(c * TAU), h),
          m = d + (f > 0 ? f * f : -0.3 * f * f) * curve2([0.1, 0.26, 0.4, 0.4, 0.26, 0], h)[0];
        return [cos(p) * m, sin(p) * m * 0.94, v];
      },
      {
        wrap: !0,
        flip: !0,
        L: Go,
        uv: (c, h) => {
          let [f, , p] = l(cos(c * TAU), h),
            d = p / Go;
          return [
            x5(a ? f : f + ((abs(t * 1.37 + e * 2.1) % 1) - 0.5) * 1.6),
            a ? max(d, aw + 0.05 + 0.04 * h) : min(d + 0.05 * h * h, 0.47 + 0.05 * h),
          ];
        },
        b: (c, h) => (sin(c * TAU) < -0.02 ? -0.5 : -0.07 + 0.2 * h) - 0.16 * smooth(-sin(e) * 1.2),
        nrm: (c, h, f) => {
          if (sin(f * TAU) < -0.02) return h;
          let p = Aa([c[0], c[1], 0]);
          return [0, 1, 2].map((d) => lerp(h[d], p[d], 0.8));
        },
        lw: (c, h) => (a ? -0.62 : -0.82) * smooth(h * 2.4 - 0.5),
        ...u,
      },
    );
  },
  ep = class {
    constructor(t) {
      let e = (this.S = Od());
      (e.uRim.value.set("#ffd2a8"),
        (e.uRimK.value = 0.6),
        (e.uTm = { value: 0 }),
        (e.uUp = { value: vec(0, 1, 0) }),
        (e.uKey = { value: vec(-0.42, 0.74, 0.52) }),
        (e.uFP = { value: vec() }),
        (e.uFK = { value: 0 }));
      let n = (this.T0 = $x());
      ((this.htm = { value: 0 }), (this.M = {}));
      for (let r of ["hair", "rigid", "skirt", "body", "slR", "slL"])
        this.M[r] = inkMat(e, n.map, r === "hair" ? { tm: this.htm, push: !0 } : { bend: r === "slR" || r === "slL" });
      ((this.M.tail = inkMat(e, n.tmap, { spine: !0 })), (this.M.tail.gu.uIL.value = 0.06));
      for (let r of ["rigid"]) this.M[r].gu.uWv.value.set(0, 0);
      ((this.feet = new Qd(t)), (this.root = node(t)));
      let s = (this.body = node(this.root));
      (s.scale.setScalar(_a),
        (this.hip = node(s, 0, 5.4, 0)),
        (this.chest = node(this.hip, 0, 1.6, 0)),
        (this.neck = node(this.chest, 0, 4.6, 0.1)),
        (this.head = node(this.neck, 0, 5.95, 0.2)),
        this.buildHead(n),
        this.buildFace(),
        this.buildTail(n),
        this.buildBody(n),
        this.buildLimbs(n),
        this.buildStaff(n),
        (this.P = setPose({}, Ea)),
        (this.T = setPose({}, Ea)),
        (this.ph = 0),
        (this.t = 0),
        (this.mood = ""),
        (this.fkey = ""),
        (this.blink = 90),
        (this.gz = { x: 0, t: 2, c: 0 }),
        (this.md = [0, 1]),
        (this.sw = { x: 0, z: 0, vx: 0, vz: 0, y: 0, vy: 0, f: 0, w: 0 }),
        (this.last = vec()),
        (this.lastDir = 0),
        (this.tip = vec()),
        (this.tip0 = vec()),
        (this.glowK = 0));
    }
    buildHead(t) {
      let e = new Builder(),
        n = _e("hair", t.bang),
        s = this.M;
      e.ball(
        0,
        0.3,
        -0.45,
        6.75,
        7,
        6.45,
        _e("hair", t.under, {
          n: 22,
          m: 36,
          b: -0.4,
          lw: 0,
          uv: () => [0.4, 0.2],
          skip: (l, c) => {
            let h = l * TAU,
              f = (1 - c) * PI,
              p = sin(f) * cos(h),
              d = cos(f),
              v = sin(f) * sin(h);
            return (p > 0.12 && d < 0.42 && p > 0.34 * abs(v)) || (d < -0.3 && p > -0.3);
          },
        }),
      );
      let r = (l) =>
          l > 0
            ? sqrt(max(0.02, 1 - (l / Bo[1]) ** 2)) * Bo[0]
            : Bo[0] + 0.05 * smooth(-l / 3.4) - 0.6 * smooth((-l - 2.6) / 4.6) + 1.05 * smooth((-l - 6.6) / 4),
        o = (l) => (l > 0 ? sqrt(max(0.02, 1 - (l / Bo[1]) ** 2)) * Bo[2] : Bo[2] - 0.95 * smooth((-l - 2) / 5) + 0.6 * smooth((-l - 7) / 4)),
        a = (l, c, h = 1, f = 0, p = 0) => [sin(l) * (r(c) * h + f), c, -0.3 - cos(l) * (o(c) * h + p)];
      for (let l = 0; l < 9; l++) {
        let c = (l - 4) * 0.45,
          h = abs(l - 4) / 4,
          f = -11.2 + h * h * 2.6;
        _0(
          e,
          [a(c, 2, 0.9), a(c, -2, 0.9), a(c, -6, 0.88), a(c * 1.03, f + 1.6, 0.9, 0.3 * h), a(c * 1.05, f, 0.92, 0.7 + h * 1.2, 0.2)],
          [
            [1.6, 0.4],
            [2.1, 0.6],
            [2, 0.6],
            [1.15, 0.45],
            [0, 0],
          ],
          { ..._e("hair", t.under), n: 18, m: 10, id: l, gl: 0, dk: 0.12, sp: Im },
        );
      }
      for (let l = 0; l < 7; l++) {
        let c = (l - 3) * 0.55 + [0, 0.05, -0.06, 0.05, 0.04, -0.05, 0][l],
          h = abs(l - 3) / 3,
          f = -10.4 + h * h * 1.9 + [0, 0.7, -0.35, 0.5, -0.5, 0.45, 0.1][l],
          p = 0.5 + h * h * 2.6,
          d = [0.08, -0.07, -0.12, 0.09, 0.13, 0.07, -0.08][l];
        _0(
          e,
          [
            [sin(c) * 0.9, 7.42, -0.3 - cos(c) * 0.9],
            a(c, 6.1, 1),
            a(c, 3.2, 1.01),
            a(c, -0.8, 1.02),
            a(c - d * 0.25, lerp(-0.8, f + 3.1, 0.52), 1.02),
            a(c - d * 0.5, f + 3.1, 1.02, 0.1),
            a(c * 1.02 + d * 0.1, f + 1.3, 1.02, p * 0.32, 0.12),
            a(c * 1.05 + d * 1.5, f - 0.5, 1.02, p, 0.5),
          ],
          [
            [0.5, 0.15],
            [1.7, 0.5],
            [2.62, 0.82],
            [2.72, 1.02],
            [2.3, 1.02],
            [1.78, 0.88],
            [1.02, 0.56],
            [0, 0],
          ],
          { ..._e("hair", t.back), n: 28, m: 18, id: l, sp: Im, k: 0.6 },
        );
      }
      for (let [l, c, h, f, p] of [
        [-1.38, 0.1, -6.6, 1, 3],
        [-0.83, -0.12, -8.2, 0.85, 5],
        [-0.3, 0.12, -4.4, 0.75, 1],
        [0.27, -0.1, -7.4, 0.9, 6],
        [0.86, 0.14, -5.6, 0.8, 2],
        [1.36, -0.08, -7.6, 0.95, 4],
      ])
        _0(
          e,
          [
            [sin(l) * 0.8, 7.5, -0.3 - cos(l) * 0.8],
            a(l - c, 6.1, 1.035),
            a(l - c * 0.6, 3, 1.045),
            a(l + c * 0.4, lerp(3, h, 0.45), 1.055),
            a(l + c, lerp(3, h, 0.8), 1.06),
            a(l + c * 0.7, h, 1.055, 0.1, 0.1),
          ],
          [
            [0.2, 0.15],
            [f * 0.8, 0.4],
            [f, 0.46],
            [f, 0.46],
            [f * 0.62, 0.36],
            [0, 0],
          ],
          { ..._e("hair", t.bang), n: 24, m: 8, id: p, sp: Im },
        );
      rw.forEach((l, c) => {
        let h = c === 0 || c === 5,
          f = c === 2 || c === 3 ? 0.06 : 0,
          p = l.map(([d, v, m], g) => {
            if (!g) return [d, v, m];
            let _ = co(d, v, [1, 1.01, 0.99, 0.93, 0.87][g]);
            return (h && (_[2] = max(_[2], [0, 0, 3.9, 4.75, 5][g])), _);
          });
        for (let d of p) d[2] += f;
        _0(
          e,
          p,
          h
            ? [
                [0.45, 0.2],
                [1.5, 0.5],
                [1.6, 0.6],
                [1, 0.42],
                [0, 0],
              ]
            : [
                [0.4, 0.2],
                [1.35, 0.5],
                [a5[c], 0.64],
                [a5[c] * 0.66, 0.4],
                [0, 0],
              ],
          { ...n, n: 20, m: 14, id: c, k: 0.8, lw: (d, v) => 0.35 + 0.65 * smooth(v * 1.6 - 0.5) },
        );
      });
      for (let [l, c, h] of [
        [[[0.5, 7.5, 1.1], co(0.25, 6, 1.06), co(0.3, 3.6, 1.07), co(0.75, 1.9, 1.05)], 0.5, 1],
        [[[0.7, 7.45, 1], co(2.5, 6, 1.06), co(3.25, 3.3, 1.07), co(2.75, 0.9, 1.03)], 0.55, 4],
        [[[0.3, 7.45, 1], co(-1.7, 6.1, 1.06), co(-2.55, 3.3, 1.07), co(-2.95, 0.8, 1.03)], 0.55, 2],
      ])
        _0(
          e,
          l,
          [
            [0.2, 0.15],
            [c, 0.34],
            [c * 0.9, 0.34],
            [0, 0],
          ],
          { ...n, n: 14, m: 8, id: h, k: 0.8 },
        );
      for (let l of [-1, 1]) {
        let c = (f) => Aa([f[0] * 0.12 + l * 0.25, 0.05, 0.75]);
        (_0(
          e,
          [
            [l * 4.3, 4.2, 2.4],
            [l * 4.7, 2.9, 2.8],
            [l * 5.18, 0.9, 3.25],
            [l * 5.48, -2, 3.65],
            [l * 5.62, -4.8, 3.75],
            [l * Sa, -6.4, Ma],
          ],
          [
            [0.5, 0.4],
            [1, 0.6],
            [1.35, 0.8],
            [1.6, 1],
            [1.2, 1],
            [0.72, 0.75],
          ],
          { ..._e("hair", t.lock), n: 20, m: 14, id: l, gl: 0, cv: 0.02, out: c, k: 0.45 },
        ),
          _0(
            e,
            [
              [l * Sa, -6.2, Ma],
              [l * (Sa + 0.25), -7.7, Ma + 0.1],
              [l * (Sa + 0.2), -9.3, Ma],
              [l * (Sa - 0.1), -11.2, Ma - 0.2],
            ],
            [
              [0.7, 0.7],
              [1.5, 1.1],
              [1.15, 0.9],
              [0, 0],
            ],
            { ..._e("hair", t.tuft), n: 14, m: 14, id: l, gl: 0, cv: 0.02, out: c, k: 0.45, sp: (f, p, d) => smooth((-7.2 - d[1]) / 1.8) },
          ));
        let h = g5(-6.4);
        for (let f of [-6.14, -6.56])
          e.surf(
            22,
            9,
            (p, d) => {
              let v = p * TAU,
                m = d * TAU,
                g = 0.84 + cos(m) * 0.2;
              return [l * Sa + sin(v) * g, f + sin(m) * 0.24, Ma + cos(v) * g * 1.02];
            },
            _e("red", t.redc, { wrap: !0, w: h, lw: 0.6, uv: (p, d) => [0.5, 0.5 - 0.5 * sin(d * TAU)] }),
          );
        for (let f of [-1, 1]) {
          let p = l * Sa,
            d = Ma - 3.3;
          (e.tube(
            [
              [p, -6.3, d + 4.1],
              [p + f * 0.5, -5.98, d + 4.36],
              [p + f * 1.1, -5.78, d + 4.34],
              [p + f * 1.52, -5.95, d + 4.2],
            ],
            [
              [0.14, 0.14],
              [0.36, 0.28],
              [0.48, 0.34],
              [0, 0],
            ],
            _e("red", t.redc, { n: 16, m: 14, w: h, lw: 0.65, uv: (v, m) => [m, 0.5 - 0.5 * sin(v * TAU)] }),
          ),
            e.cap(
              [
                [p + f * 0.1, -6.5, d + 4.2],
                [p + f * 0.55, -7.1, d + 4.42],
                [p + f * 0.82, -7.85, d + 4.36],
              ],
              [0.17, 0.1],
              [0.24, 0.1],
              _e("red", t.redc, { n: 10, m: 10, w: h, lw: 0.6 }),
            ));
        }
        km(e, t, l * Sa, -7.05, Ma + 1, 0.64, { w: h });
      }
      (e.at(-5.75, 1.85, 5, -0.05, -0.6, 0.35),
        e.surf(
          12,
          26,
          (d, v) => {
            let m = lerp(0.85, TAU - 0.85, v),
              g = lerp(1.425, TAU - 1.425, v),
              _ = [cos(m) * 1.75, sin(m) * 1.75],
              b = [(0.55 + cos(g) * 0.758) * 1.75, sin(g) * 0.758 * 1.75],
              S = d * TAU,
              M = cos(S),
              y = hypot(_[0] - b[0], _[1] - b[1]) / 2;
            return [(_[0] + b[0]) / 2 + ((_[0] - b[0]) / 2) * M, (_[1] + b[1]) / 2 + ((_[1] - b[1]) / 2) * M, sin(S) * (0.12 + y * 0.62)];
          },
          _e("gold", t.gold, { wrap: !0, flip: !0, g: -1, uv: (d, v) => [0.5, 0.5 - 0.5 * sin(d * TAU + 0.6)] }),
        ),
        e.ball(1.75 * 0.34, -0.05, 0.25, 0.55, 0.55, 0.55, _e("red", t.redc, { n: 10, m: 14, g: -0.6, lw: 0.7 })).off());
      {
        let h = [0, 0, -1];
        for (let f of [-1, 1])
          (e.tube(
            [
              [0, -0.9, -8.3],
              [f * 1.4, -0.9 + 0.42, -8.3 - 0.75],
              [f * 2.95, -0.9 + 0.8, -8.3 - 0.62],
              [f * 4.05, -0.9 + 0.75, -8.3 + 0.1],
              [f * 4.45, -0.9 + 0.62, -8.3 + 0.5],
            ],
            [
              [0.5, 0.4],
              [1.5, 0.9],
              [2.35, 1],
              [2.2, 0.62],
              [0.9, 0.12],
            ],
            _e("red", t.bow, { n: 16, m: 18, up: h, uv: (p, d) => [d, 0.5 + 0.5 * f * cos(p * TAU)], g: -0.3, w: 0.05 }),
          ),
            e.tube(
              [
                [f * 4.3, -0.9 + 0.65, -8.3 + 0.38],
                [f * 4.5, -0.9 + 0.62, -8.3 + 0.55],
              ],
              [
                [1.3, 0.2],
                [0.02, 0.02],
              ],
              _e("red", t.redc, { n: 2, m: 14, up: h, w: 0.05 }),
            ),
            o5(
              e,
              [
                [f * 0.3, -0.9 - 0.3, -8.3 - 0.75],
                [f * 0.95, -0.9 - 2.1, -8.3 - 1.05],
                [f * 1.65, -0.9 - 4.2, -8.3 - 0.95],
                [f * 2.35, -0.9 - 6.2, -8.3 - 1.1],
              ],
              [0.5, 0.8, 1, 1.2],
              [0, 0, -1],
              0.95,
              _e("red", t.rib, { w: (p, d) => d * d * 1.15, th: 0.12, lw: 0.8 }),
            ));
        km(e, t, 0, -0.9, -8.3 - 1, 1.08, { n: 16, m: 22, w: 0.05 });
      }
      ((this.hairMesh = addMesh(e, s.hair, this.head)), (this.aho = node(this.head, 0, 7, 0.2)));
      let u = new Builder(_e("hair", t.lock, { w: 0 }));
      (u.tube(
        [
          [-0.3, -0.5, 0],
          [-1, 1.3, 0],
          [-2.2, 3.1, 0.1],
        ],
        [
          [0.62, 0.42],
          [0.5, 0.36],
          [0, 0],
        ],
        { n: 9, m: 10, lw: 0.9 },
      ),
        u.tube(
          [
            [0.4, -0.5, 0],
            [-0.1, 2, 0],
            [0.7, 4, 0.05],
            [3.1, 3.7, 0.25],
          ],
          [
            [0.8, 0.46],
            [0.8, 0.46],
            [0.6, 0.36],
            [0, 0],
          ],
          { n: 16, m: 10 },
        ),
        addMesh(u, s.rigid, this.aho),
        (this.ears = [-1, 1].map((l) => {
          let c = node(this.head, l * 4.75, 4.6, -0.3),
            h = new Builder(_e("hair", t.earF)),
            f = (d) => curve2([2.3, 3.1, 2.95, 2, 0.03], d)[0],
            p = (d, v, m) => [d * f(v) + l * (0.75 * v * v - 0.95 * (1 - v) ** 3), -2.3 + 9.6 * v, m + 0.35 - 0.5 * v * v];
          (h.surf(
            12,
            16,
            (d, v) => {
              let m = d * 2 - 1;
              return p(m, v, 0.5 - 1.5 * (1 - m * m) * (1 - v * 0.8));
            },
            {
              uv: (d, v) => [d, 1 - v],
              b: (d, v) => 0.1 - 0.35 * (1 - (d * 2 - 1) ** 2) * (1 - v),
              nrm: (d, v) => [v[0] * 0.5, v[1] * 0.5, v[2] + 0.4],
            },
          ),
            h.surf(
              12,
              16,
              (d, v) => {
                let m = d * 2 - 1;
                return p(m, v, 0.5 - 3 * sqrt(1 - m * m) * (1 - v * 0.84));
              },
              { r: t.earB, flip: !0, uv: (d, v) => [d, 1 - v] },
            ));
          for (let [d, v, m, g] of [
            [-1.7, -1.05, 3.4, 0.8],
            [1.7, 1.05, 3.1, 0.8],
            [-0.75, -0.45, 2.6, 0.85],
            [0.75, 0.55, 2.2, 0.85],
            [0, 0.05, 1.7, 0.9],
          ])
            h.tube(
              [
                [d, -2, 0.35],
                [((d + v) / 2) * 1.12, lerp(-2, m, 0.5), 0.75],
                [v, m, 0.1],
              ],
              [
                [g, 0.45],
                [g * 0.75, 0.4],
                [0, 0],
              ],
              { ..._e("cream", t.furC), n: 8, m: 8, lw: 0.5, b: 0.25 },
            );
          return (addMesh(h, s.rigid, c), (c.rotation.z = -l * 0.24), (c.rotation.y = l * 0.2), c);
        })));
    }
    buildFace() {
      this.face = new Jd(this.head, this.S, { BSH: ow, st: [1.02, 0.85, 0.79], stR: p5.red });
    }
    buildTail(t) {
      let e = new Builder(_e("hair", t.tail)),
        n = rng(7);
      (e.surf(
        36,
        34,
        (r, o) => {
          let a = r * TAU,
            u = v5(o) * 0.97;
          return [cos(a) * u, sin(a) * u * 0.94, o * Go];
        },
        { wrap: !0, L: Go, uv: (r, o) => [x5(r * TAU), o], b: (r) => -0.07 - 0.16 * smooth(-sin(r * TAU) * 1.2) },
      ),
        [
          [0, 5, 1, 0.26, 0.25],
          [0.09, 6, 1.35, 0.3, 0.5],
          [0.18, 6, 1.7, 0.33, 0.8],
          [0.27, 7, 1.85, 0.34, 1],
          [0.35, 7, 1.95, 0.34, 1.1],
          [0.43, 8, 1.8, 0.33, 1.1],
          [0.5, 8, 1.7, 0.31, 1],
          [0.6, 6, 1.8, 0.29, 0.75],
          [0.69, 5, 1.45, 0.26, 0.5],
          [0.78, 3, 1, 0.22, 0.2],
        ].forEach(([r, o, a, u, l], c) => {
          for (let h = 0; h < o; h++) {
            let f = ((h + (c % 2) * 0.5) / o) * TAU + (n() - 0.5) * 0.34,
              p = r + (n() - 0.5) * 0.05,
              d = u * (0.82 + n() * 0.36),
              v = (n() - 0.5) * 0.7,
              m = smooth(sin(f) * 1.7) * smooth((p - 0.03) / 0.1) * (1 - smooth((p - 0.62) / 0.12));
            (l5(e, p * Go, f, d * Go * (1 - 0.2 * m), a * (0.86 + n() * 0.28), l * (0.7 + n() * 0.6) * (1 - 0.8 * m), v, p > 0.555, {
              lw: (g, _) => (p > 0.555 ? -0.62 : -0.82) * smooth(_ * 2.4 - 0.5) * (1 - 0.92 * m),
            }),
              n() < (p > 0.52 ? 0.12 : 0.34) &&
                l5(
                  e,
                  (p + 0.03) * Go,
                  f + (n() < 0.5 ? -1 : 1) * a * 0.17,
                  d * Go * (0.72 + n() * 0.2),
                  a * 0.5,
                  l * (1 + n() * 0.5),
                  v * 1.4,
                  p + 0.03 > 0.555,
                ));
          }
        }),
        (this.tail = addMesh(e, this.M.tail, this.body)),
        (this.tn = Array.from({ length: 7 }, (r, o) => vec(0, 6, -2 - o * 3))));
    }
    buildBody(t) {
      let e = this.M,
        n = new Builder(),
        s = [
          [3.05, -0.7],
          [3.4, 0.7],
          [3.62, 2.1],
          [3.5, 3.3],
          [2.95, 4.15],
          [2.05, 4.75],
          [1.25, 5.1],
        ],
        r = (f, p, d, v = 0.84, m = 36) => {
          let g = d.n || p.length * 3,
            _ = spline(
              p.map((b) => [b[0], b[1], 0]),
              g,
            );
          return f.surf(
            m,
            g,
            (b, S) => {
              let [M, y] = _[Math.round(S * g)],
                x = (b - 0.5) * TAU;
              return [sin(x) * M, y, cos(x) * M * v];
            },
            { wrap: !0, ...d },
          );
        };
      (n.tube(
        [
          [0, 4.3, 0],
          [0, 6.6, 0.1],
        ],
        1.15,
        _e("skin", t.neck, { n: 3, m: 14, r: t.neck, b: -0.5, lw: 0.6 }),
      ),
        r(n, s, _e("white", t.top, { uv: (f, p, d) => [f, clamp((5.05 - d[1]) / 5.4)], b: (f, p, d) => -0.45 * smooth((d[1] - 2.6) / 1.8) })),
        r(
          n,
          [
            [3.3, -1.15],
            [3.78, -0.95],
            [3.9, -0.1],
            [3.82, 0.95],
            [3.45, 1.2],
          ],
          _e("obi", t.obi, { uv: (f, p, d) => [f, clamp((1.2 - d[1]) / 2.35)], g: -0.25 }),
        ),
        r(
          n,
          [
            [3.84, -0.3],
            [4.06, -0.08],
            [3.86, 0.14],
          ],
          _e("gold", t.gold, { n: 8, uv: (f, p) => [0.5, 0.75 - p * 0.75], g: -0.8 }),
        ),
        km(n, t, 0.62, -0.15, 3.95, 0.74));
      {
        let p = spline(
            s.map((b) => [b[0], b[1], 0]),
            80,
          ).reverse(),
          d = [0];
        for (let b = 1; b <= 80; b++) d[b] = d[b - 1] + hypot(p[b][0] - p[b - 1][0], p[b][1] - p[b - 1][1]);
        let v = (b, S, M) => {
            let y = 0;
            for (; y < 79 && d[y + 1] < S;) y++;
            let x = (S - d[y]) / (d[y + 1] - d[y]),
              A = lerp(p[y][0], p[y + 1][0], x),
              E = lerp(p[y][1], p[y + 1][1], x),
              w = p[y + 1][0] - p[y][0],
              T = p[y + 1][1] - p[y][1],
              R = hypot(w, T) || 1;
            return [sin(b) * (A - (T / R) * M), E + (w / R) * M, cos(b) * (A - (T / R) * M) * 0.84, A];
          },
          m = (b, S, M, y, x, A, E) => {
            let T = spline(
              b.map((R) => [R[0], R[1], 0]),
              48,
            );
            n.surf(
              10,
              48,
              (R, C) => {
                let P = Math.round(C * 48),
                  z = T[P],
                  L = T[max(0, P - 1)],
                  I = T[min(48, P + 1)],
                  N = max(1.2, v(z[0], z[1], 0)[3]),
                  D = (I[0] - L[0]) * N,
                  B = I[1] - L[1],
                  H = hypot(D, B) || 1,
                  W = R * 2 - 1,
                  Q = lerp(M, y, R),
                  V = v(z[0] + ((B / H) * Q) / N, max(0.02, z[1] - (D / H) * Q), -0.08 + (x + 0.08) * (1 - abs(W) ** 5) + A);
                return [V[0] * S, V[1], V[2]];
              },
              { uv: (R, C) => [0.5, R], flip: S > 0, b: (R, C, P) => -0.45 * smooth((P[1] - 2.9) / 1.6), ...E },
            );
          },
          g = [
            [PI, 0.3],
            [2.3, 0.3],
            [1.55, 0.45],
            [1.02, 1],
            [0.6, 2],
            [0.16, 3.2],
            [-0.22, 4.3],
            [-0.5, 5.4],
            [-0.64, 6.3],
          ],
          _ = [...g.slice(0, 5), [0.24, 3], [0.02, 3.6]];
        (m(_, -1, -1.06, -0.44, 0.12, 0, _e("white", t.eriW, { lw: 0.55 })),
          m(_, -1, -0.6, 0.6, 0.2, 0, _e("red", t.eriR, { lw: 0.6 })),
          m(g, 1, -1.06, -0.44, 0.13, 0.13, _e("white", t.eriW, { lw: 0.55 })),
          m(g, 1, -0.6, 0.6, 0.22, 0.13, _e("red", t.eriR, { lw: 0.6 })));
      }
      {
        let d = [0, 0, -1];
        for (let v of [-1, 1])
          (n.tube(
            [
              [0, 0.35, -3.3],
              [v * 1.3, 0.35 + 0.75, -3.3 - 0.7],
              [v * 2.8, 0.35 + 0.95, -3.3 - 0.6],
              [v * 3.8, 0.35 + 0.45, -3.3 + 0.1],
            ],
            [
              [0.4, 0.35],
              [1.25, 0.75],
              [1.75, 0.75],
              [1.05, 0.2],
            ],
            _e("obi", t.obow, { n: 12, m: 14, up: d, uv: (m, g) => [g, 0.5 + 0.5 * v * cos(m * TAU)], g: -0.25 }),
          ),
            n.tube(
              [
                [v * 3.75, 0.35 + 0.47, -3.3 + 0.05],
                [v * 3.9, 0.35 + 0.4, -3.3 + 0.2],
              ],
              [
                [1.05, 0.2],
                [0.02, 0.02],
              ],
              _e("obi", t.obow, { n: 2, m: 14, up: d }),
            ),
            o5(
              n,
              [
                [v * 0.25, 0.35 - 0.2, -3.3 - 0.6],
                [v * 0.95, 0.35 - 1.7, -3.3 - 1.1],
                [v * 1.7, 0.35 - 3.9, -3.3 - 1.7],
              ],
              [0.6, 0.85, 1],
              d,
              0.6,
              _e("obi", t.otail, { w: (m, g) => g * g, th: 0.17, lw: 0.6 }),
            ));
        n.ball(0, 0.35, -3.3 - 0.75, 0.85, 1, 0.65, _e("gold", t.gold, { n: 10, m: 14, g: -1 }));
      }
      addMesh(n, e.body, this.chest);
      let o = (this.waist = node(this.hip)),
        a = new Builder(),
        u = 12,
        l = (f) => smooth(f / 0.2) * (1 - smooth((f - 0.84) / 0.16)),
        c = (f) => curve2([3.3, 3.75, 4.55, 5.45, 6.2], f)[0];
      for (let f = 0; f < u; f++) {
        let p = ((f - 0.5) / u) * TAU,
          d = (v, m, g, _) => (b, S) => {
            let M = p + (b * TAU) / u,
              y = v(S),
              x = y * (1 + _ * smooth(S * 1.4) * l(b));
            return [sin(M) * x, lerp(m, g, S) - 0.42 * sin(b * PI) * smooth((S - 0.35) / 0.65), cos(M) * x * 0.9];
          };
        (a.surf(
          10,
          10,
          d(c, 1.95, -1.8, 0.1),
          _e("red", t.pleat, { flip: !0, w: (v, m) => m * m, b: (v, m) => 0.15 - 0.3 * smooth((0.25 - m) / 0.25) }),
        ),
          a.surf(
            10,
            4,
            d((v) => 5.2 + 0.97 * v, -1.05, -2.4, 0.1),
            _e("white", t.petti, { flip: !0, w: (v, m) => 0.7 + m * 0.45 }),
          ));
      }
      (a.surf(
        24,
        2,
        (f, p) => {
          let d = f * TAU;
          return [sin(d) * 5.7 * p, -1.25 - 0.3 * p, cos(d) * 5.1 * p];
        },
        _e("red", t.purse, { wrap: !0, b: -1, lw: 0, flip: !0 }),
      ),
        addMesh(a, e.skirt, o),
        (this.pad = node(this.hip, -1.95, 0.75, 4.6)));
      let h = new Builder();
      (h
        .at(0, -1.9, 0)
        .plate(
          [-1.25, -1.5, 1.25, -1.5, 1.25, 1.5, -1.25, 1.5].flatMap((f, p, d) => {
            if (p % 2) return [];
            let v = f,
              m = d[p + 1],
              g = (p / 2 + 1) % 4,
              _ = d[g * 2],
              b = d[g * 2 + 1];
            return [0, 0.25, 0.5, 0.75].flatMap((S) => [lerp(v, _, S), lerp(m, b, S)]);
          }),
          0.42,
          _e("white", t.pad, { ln: "#6a4a5a", bulge: 0.02, rings: 2, b: 0.25 }),
        )
        .off(),
        h.tube(
          [
            [0, 0.5, -0.2],
            [0, -0.45, 0],
          ],
          0.16,
          _e("gold", t.gold, { n: 3, m: 8, lw: 0.6 }),
        ),
        addMesh(h, e.rigid, this.pad));
    }
    buildLimbs(t) {
      let e = this.M;
      ((this.arms = [-1, 1].map((o) => {
        let a = node(this.chest),
          u = new Builder(),
          l = (A) => -1.25 - 0.55 * smooth(A),
          c = (A) => lerp(1.5, 3.5, smooth((A - 0.05) / 0.8)),
          h = (A) => 1.42 + 0.83 * smooth(A * 0.95) + 0.2 * Math.exp(-(((A - 0.16) / 0.13) ** 2)),
          f = (A) => sqrt(max(4e-4, 1 - (1 - min(1, A / 0.13)) ** 2)),
          p = (A) => A ** 1.3,
          d = (A, E, w, T) => {
            let R = A * TAU,
              C = cos(R),
              P = sin(R),
              z = l(E),
              L = c(E),
              I = (z + L) / 2,
              N = ((L - z) / 2) * w;
            return [P * h(E) * w * (1 - 0.3 * smooth(C * 0.5 + 0.5) ** 1.4) * (1 + 0.05 * sin(C * 6 + E * 5)), T, I + N * C];
          },
          v = (A, E) => smooth(cos(A * TAU) * 0.5 + 0.5) * smooth(E * 1.3);
        (u.surf(
          28,
          24,
          (A, E) => {
            let w = p(E),
              T = f(w),
              R = smooth((w - 0.1) / 0.25);
            return d(A, w, T * (1 + R * (0.03 * sin(A * TAU * 5 + w * 9) + 0.022 * sin(A * TAU * 3 - w * 14))), 0.95 - 6.3 * w);
          },
          _e("white", t.sleeve, { wrap: !0, flip: !0, uv: (A, E) => [0.5 + 0.5 * cos(A * TAU), p(E)], w: (A, E) => v(A, p(E)) }),
        ),
          u.surf(
            22,
            4,
            (A, E) => d(A, 1 - E * 0.02, E > 0.99 ? 0.02 : 1 - 0.1 * smooth(E * 2), -5.35 + E * 1.6),
            _e("white", t.lining, { wrap: !0, flip: !0, lw: 0, b: -0.35, w: (A, E) => v(A, 1), uv: (A, E) => [0.5, 1 - E] }),
          ));
        let m = c(0.86) - 0.1;
        (u.tube(
          [
            [0, -4.5, m],
            [0, -4.5, m + 0.65],
          ],
          0.12,
          _e("red", t.redc, { n: 2, m: 6, w: 1.05, lw: 0.6 }),
        ),
          u.ball(0, -4.5, m + 0.7, 0.33, 0.33, 0.33, _e("gold", t.gold, { n: 8, m: 10, w: 1.08, g: -0.8, lw: 0.7 })),
          u.tube(
            [
              [0, -4.5, m + 0.85],
              [0, -4.5, m + 1.35],
              [0, -4.5, m + 2.05],
            ],
            [
              [0.18, 0.18],
              [0.36, 0.36],
              [0.5, 0.5],
              [0.44, 0.44],
            ],
            _e("red", t.redc, { n: 6, m: 12, w: (A, E) => 1.1 + E * 0.35, lw: 0.8 }),
          ),
          u.ball(0, -4.5, m + 2.03, 0.43, 0.43, 0.08, _e("red", t.purse, { n: 4, m: 12, w: 1.45, lw: 0 })),
          addMesh(u, o < 0 ? e.slR : e.slL, a));
        let g = node(this.chest),
          _ = new Builder(_e("skin", t.skin));
        (_.tube(
          [
            [0, 0.3, 0],
            [0, -1, 0],
          ],
          [
            [1, 0.95],
            [0.98, 0.93],
            [0.9, 0.86],
            [0.76, 0.73],
            [0.6, 0.57],
            [0.54, 0.5],
          ],
          { n: 14, m: 16, b: 0.12, uv: () => [0.5, 0.3] },
        ),
          addMesh(_, e.rigid, g));
        let b = node(this.chest),
          S = node(b),
          M = node(b),
          y = new Builder(_e("skin", t.skin, { b: 0.12, lw: 0.7 })),
          x = new Builder(_e("skin", t.skin, { b: 0.12, lw: 0.7 }));
        y.surf(
          22,
          16,
          (A, E) => {
            let w = (1 - E) * PI,
              T = A * TAU,
              R = sin(w) * cos(T),
              C = sin(w) * sin(T),
              P = cos(w),
              z = (L, I) => Math.sign(L) * abs(L) ** I;
            return [o * 0.08 + z(R, 0.8) * 0.98, z(P, 0.82) * 1.1, -0.52 + z(C, 0.85) * (C > 0 ? 0.5 : 0.62)];
          },
          { wrap: !0, flip: !0 },
        );
        for (let A = 0; A < 4; A++) {
          let E = (A - 1.5) * 0.52,
            w = [0.9, 1, 1, 0.93][A];
          y.cap(
            [
              [o * 0.6, E * 0.96, -0.72],
              [o * 0.98, E, 0.08],
              [o * 0.56, E * 0.99, 0.8 * w],
              [-o * 0.28, E * 0.97, 0.82 * w],
              [-o * 0.66, E * 0.95, 0.42],
            ],
            [0.32, 0.31],
            [0.26, 0.25],
            { n: 18, m: 12 },
          );
        }
        (y.cap(
          [
            [-o * 0.6, 0.1, -0.68],
            [-o * 0.96, 0.5, -0.02],
            [-o * 0.72, 0.84, 0.56],
            [-o * 0.06, 0.94, 0.9],
          ],
          [0.38, 0.36],
          [0.25, 0.24],
          { n: 16, m: 12 },
        ),
          addMesh(y, e.rigid, S));
        {
          let A = [
              [0.02, 0.02],
              [0.48, 0.46],
              [0.6, 0.54],
              [0.8, 0.58],
              [0.94, 0.55],
              [0.97, 0.48],
              [0.9, 0.4],
              [0.62, 0.28],
              [0.02, 0.02],
            ],
            E = spline(
              [0.62, 0.5, 0.16, -0.2, -0.58, -0.95, -1.22, -1.38, -1.42].map((w) => [w, 0, 0]),
              24,
            );
          x.surf(
            20,
            24,
            (w, T) => {
              let [R, C] = curve2(A, T),
                P = E[Math.round(T * 24)][0],
                z = w * TAU,
                L = cos(z),
                I = sin(z),
                N = 0.1 * smooth((-P - 0.1) / 1.2);
              return [Math.sign(L) * abs(L) ** 0.86 * R, P, I * C + N * (1 + 0.5 * L * L)];
            },
            { wrap: !0, uv: () => [0.5, 0.3] },
          );
        }
        for (let A = 0; A < 4; A++) {
          let E = (A - 1.5) * 0.46,
            w = o > 0 ? [0.02, 0.28, 0.34, 0.16][A] : [0.16, 0.34, 0.28, 0.02][A],
            T = [0.05, 0, 0.02, 0.1][o > 0 ? 3 - A : A];
          x.cap(
            [
              [E * 0.98, -0.86, 0.06],
              [E * 1.1, -1.5 - w * 0.55, 0.14 + T],
              [E * 1.2, -2.02 - w, 0.4 + T * 2],
            ],
            [0.28, 0.29],
            [0.19, 0.19],
            { n: 14, m: 12 },
          );
        }
        return (
          x.cap(
            [
              [-o * 0.42, 0.02, 0.1],
              [-o * 0.98, -0.5, 0.34],
              [-o * 1.2, -1.1, 0.5],
              [-o * 1.16, -1.42, 0.62],
            ],
            [0.38, 0.36],
            [0.2, 0.2],
            { n: 14, m: 12 },
          ),
          addMesh(x, e.rigid, M),
          { s: o, o: a, f: g, h: b, grip: S, open: M }
        );
      })),
        (this.legs = [-1, 1].map((o) => {
          let a = node(this.body),
            u = new Builder(_e("skin", t.leg));
          (u.tube(
            [
              [0, 0.6, 0],
              [0, -2, 0],
              [0, -4.2, 0],
            ],
            [
              [1.35, 1.35],
              [1.2, 1.2],
              [1, 1],
            ],
            { n: 6, m: 14 },
          ),
            addMesh(u, e.rigid, a));
          let l = node(this.body),
            c = new Builder(),
            h = (d, v) => Math.sign(d) * abs(d) ** v,
            f = [
              [0.8, 1.25, 1.9, 0.42],
              [1.35, 1.36, 2, 0.4],
              [1.95, 1.26, 1.66, 0.16],
              [2.55, 1.1, 1.2, -0.14],
              [3.1, 1.1, 1.14, -0.2],
              [3.4, 1.2, 1.24, -0.2],
              [3.42, 0.9, 0.95, -0.2],
            ];
          c.surf(
            20,
            15,
            (d, v) => {
              let m = v * 6,
                g = min(5, m | 0),
                _ = m - g,
                b = f[g],
                S = f[g + 1],
                M = [0, 1, 2, 3].map((x) => lerp(b[x], S[x], smooth(_))),
                y = d * TAU;
              return [sin(y) * M[1], M[0], M[3] + cos(y) * M[2]];
            },
            _e("white", t.tabi, { wrap: !0, uv: (d, v) => [0.5, 1 - v * 0.85], b: 0.1 }),
          );
          let p = [
            [0, 0.98],
            [0.95, 0.98],
            [1, 0.9],
            [0.97, 0.55],
            [0.86, 0.02],
            [0, 0],
          ];
          c.surf(
            26,
            5,
            (d, v) => {
              let [m, g] = p[Math.round(v * 5)],
                _ = d * TAU;
              return [h(cos(_), 0.75) * 1.58 * m, g, 0.32 + h(sin(_), 0.8) * 2.3 * m];
            },
            _e("red", t.sole, { wrap: !0, uv: (d, v) => [0.5, [0.02, 0.06, 0.12, 0.5, 1, 1][Math.round(v * 5)]] }),
          );
          for (let d of [-1, 1])
            c.tube(
              [
                [d * 1.42, 1.1, 0.1],
                [d * 1.12, 1.85, 0.95],
                [d * 0.42, 1.95, 1.72],
                [0, 1.45, 2.34],
              ],
              [
                [0.26, 0.2],
                [0.26, 0.2],
                [0.24, 0.2],
                [0.16, 0.16],
              ],
              _e("red", t.redf, { n: 10, m: 8, lw: 0.7 }),
            );
          return (addMesh(c, e.rigid, l), { s: o, o: a, f: l });
        })),
        (this.musubi = node(this.chest, 0, 5, 7.6)));
      let n = new Builder(),
        s = [],
        r = 24;
      for (let o = 0; o < r; o++) {
        let a = (o / r) * TAU + PI / 2,
          u = 1.72 + 0.34 * cos(3 * (a - PI / 2));
        s.push(cos(a) * u * 1.12, sin(a) * u - 0.1);
      }
      (n.plate(s, 1.7, _e("white", t.rice, { bulge: 0.5, b: 0.2, rings: 4 })),
        n
          .at(0, -0.85, 0)
          .plate(
            [-0.85, -0.75, 0, -0.78, 0.85, -0.75, 0.85, 0, 0.85, 0.7, 0, 0.72, -0.85, 0.7, -0.85, 0],
            1.92,
            _e("white", t.nori, { ln: "#10180f", bulge: 0.25 }),
          )
          .off(),
        addMesh(n, e.rigid, this.musubi),
        (this.musubi.visible = !1));
    }
    buildStaff(t) {
      let e = (this.staff = node(this.chest)),
        n = new Builder(),
        s = this.M,
        r = (b, S, M, y) =>
          n.tube(
            [
              [0, b - M, 0],
              [0, b - M * 0.4, 0],
              [0, b + M * 0.4, 0],
              [0, b + M, 0],
            ],
            [
              [S * 0.8, S * 0.8],
              [S, S],
              [S, S],
              [S * 0.8, S * 0.8],
            ],
            _e("gold", t.gold, { n: 6, m: 16, g: -1, uv: (x, A) => [0.5, 0.2 + 0.5 * A], ...y }),
          );
      (n.tube(
        [
          [0, -4.4, 0],
          [0, 3, 0],
          [0, 11.2, 0],
        ],
        [
          [0.4, 0.4],
          [0.42, 0.42],
          [0.38, 0.38],
        ],
        _e("wood", t.wood, { n: 10, m: 12, uv: (b, S) => [abs(b * 2 - 1), S] }),
      ),
        n.tube(
          [
            [0, -1.9, 0],
            [0, 2, 0],
          ],
          [
            [0.54, 0.54],
            [0.58, 0.58],
            [0.54, 0.54],
          ],
          _e("red", t.grip, { n: 4, m: 14, uv: (b, S) => [abs(b * 2 - 1), S] }),
        ),
        r(-4.55, 0.68, 0.5),
        n.ball(0, -5.05, 0, 0.42, 0.42, 0.42, _e("gold", t.gold, { n: 8, m: 12, g: -1 })),
        r(-1.95, 0.64, 0.16),
        r(2.05, 0.64, 0.16),
        r(10.75, 0.78, 0.62),
        r(11.5, 0.95, 0.18),
        addMesh(n, s.rigid, e),
        (this.shide = [-1, 1].map((b) => {
          let S = node(e, b * 0.35, 10.4, 0),
            M = new Builder({ ln: "#7d7ab0", st: [0.78, 0.8, 0.95], lw: 0.75 });
          for (let y = 0; y < 4; y++) {
            let x = y >> 1,
              A = b * (0.45 + x * 1.15 + (y % 2 ? 1.2 : 0)),
              E = -y * 1.36,
              w = b * (y % 2 ? -0.1 : 0.74),
              T = 1.56,
              R = y % 2 ? 0.16 : -0.02,
              C = [
                [A - 0.72, E],
                [A + 0.72, E],
                [A + 0.72 + w, E - T],
                [A - 0.72 + w, E - T],
              ];
            M.at(0, 0, R)
              .plate([...C[3], ...C[2], ...C[1], ...C[0]], 0.16, { r: y % 2 ? t.paper2 : t.paper, bulge: 0.02, rings: 1, b: y % 2 ? -0.1 : 0.2 })
              .off();
          }
          return (addMesh(M, s.rigid, S), S);
        })));
      let o = (this.flame = node(e, 0, 12.3, 0)),
        a = 22,
        u = 20,
        l = [],
        c = [],
        h = [],
        f = spline(
          [
            [0, -1.75],
            [1.15, -1.45],
            [1.85, -0.45],
            [1.8, 0.7],
            [1.25, 2.1],
            [0.55, 3.6],
            [0, 5.1],
          ].map((b) => [...b, 0]),
          a,
        );
      for (let b = 0; b <= a; b++)
        for (let S = 0; S <= u; S++) {
          let M = (S / u) * TAU,
            y = f[max(0, b - 1)],
            x = f[min(a, b + 1)],
            A = Aa([x[1] - y[1], y[0] - x[0], 0]);
          (l.push(sin(M) * f[b][0], f[b][1], cos(M) * f[b][0]), c.push(sin(M) * A[0], A[1], cos(M) * A[0]));
        }
      for (let b = 0; b < a; b++)
        for (let S = 0; S < u; S++) {
          let M = b * (u + 1) + S;
          h.push(M, M + 1, M + u + 1, M + 1, M + u + 2, M + u + 1);
        }
      let p = new BufferGeometry();
      (p.setAttribute("position", new Float32Attr(l, 3)), p.setAttribute("normal", new Float32Attr(c, 3)), p.setIndex(h));
      let d = (this.fu = { uTm: this.S.uTm, uK: { value: 1 }, uFlash: this.S.uFlash });
      ((this.fire = new Mesh(
        p,
        new ShaderMaterial({
          transparent: !0,
          uniforms: d,
          vertexShader:
            "uniform float uTm, uK; varying vec3 vN, vV; varying float vY; void main(){ vec3 p = position; float h = clamp((p.y + 1.7) / 6.8, 0.0, 1.0), w = h * h; p.x += (sin(uTm * 9.0 - p.y * 1.1) * 0.42 + sin(uTm * 14.3 - p.y * 1.9) * 0.2) * w; p.z += cos(uTm * 10.7 - p.y * 1.2) * 0.4 * w; p.y += sin(uTm * 12.0) * 0.35 * w; p.xz *= 1.0 + 0.06 * sin(uTm * 11.0 + p.y * 2.0); vY = h; vec4 q = modelViewMatrix * vec4(p, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-q.xyz); gl_Position = projectionMatrix * q; }",
          fragmentShader: `uniform float uTm, uK; varying vec3 vN, vV; varying float vY; void main(){ float d = max(0.0, dot(normalize(vN), normalize(vV))), e = d - vY * 0.42 + 0.03 * sin(uTm * 13.0 + vY * 9.0); vec3 c = mix(vec3(0.05, 0.26, 1.0), vec3(0.24, 0.72, 1.12), smoothstep(0.36, 0.44, e)); c = mix(c, vec3(1.12, 1.22, 1.25), smoothstep(0.62, 0.7, e)); gl_FragColor = vec4(c, smoothstep(0.02, 0.2, d));
#include <colorspace_fragment>
}`,
        }),
      )),
        (this.fire.frustumCulled = !1),
        o.add(this.fire));
      let v = document.createElement("canvas");
      v.width = v.height = 128;
      let m = v.getContext("2d"),
        g = m.createRadialGradient(64, 64, 2, 64, 64, 64);
      (g.addColorStop(0, "rgba(120,200,255,0.85)"),
        g.addColorStop(0.35, "rgba(60,140,255,0.32)"),
        g.addColorStop(1, "rgba(30,90,255,0)"),
        (m.fillStyle = g),
        m.fillRect(0, 0, 128, 128));
      let _ = new CanvasTexture(v);
      ((_.colorSpace = qi),
        (this.halo = new hu(new wl({ map: _, blending: Lo, depthWrite: !1, transparent: !0 }))),
        (this.halo.position.y = 0.8),
        o.add(this.halo));
    }
    root0() {
      return this.body;
    }
    update(t) {
      let e = min(0.05, t.dt),
        n = e * 60,
        s = this.P,
        r = this.T,
        o = this.sw;
      ((this.t += e), (this.S.uTm.value = this.t));
      let a = t.anim && jM[t.anim];
      a ? sample(r, a, t.t) : setPose(r, Ea);
      let u = t.move || 0,
        l = (!a || t.anim === "charge" || (t.anim === "heal" && t.t < 42)) && u > 0.05;
      this.foot = 0;
      {
        let T = ew[t.anim];
        (T && t.t >= T && this.lt < T && (this.foot = 2), (this.lt = T ? t.t : 99));
      }
      if (((this.rb = clamp((this.rb || 0) + (l ? n / 7 : -1))), l)) {
        let T = this.ph;
        this.ph += n * (0.21 + u * 0.11);
        let R = Math.floor(this.ph / PI - 0.27);
        R > Math.floor(T / PI - 0.27) && (this.foot = R & 1 ? -1 : 1);
      }
      if (l) {
        let T = this.ph,
          R = min(1, u),
          C = a ? 0 : R,
          P = (1.61 * u) / (0.21 + u * 0.11),
          z = this.md,
          L = cos(T),
          I = sin(T),
          N = -L,
          D = (B, H) => {
            let W = sin(B),
              Q = cos(B),
              V = smooth((abs(Q) - 0.6) / 0.4),
              Y = -Q * P,
              st = (W > 0 ? lerp(-0.5, 1.2, smooth((Q + 1) / 1.7)) : Q > 0 ? 1.2 * V : -0.5 * V) * (0.45 + 0.55 * C) * z[1];
            return [H + z[0] * Y, max(0, W) * (1.4 + C * (0.8 + 1.7 * max(0, Q))) + 2.1 * sin(abs(st)) + V * C * 0.9, z[1] * Y + 0.2, st];
          };
        ((r.fr = D(T, -1.5)),
          (r.fl = D(T + PI, 1.5)),
          (r.by = (r.by < 0 ? r.by : 0) + lerp(-0.5, 0.3, L * L) + C * lerp(-0.5, 1.2, L * L)),
          (r.hip = [0.05 * z[1] + 0.17 * C, N * 0.2 * R, -I * 0.06 * R]),
          a ||
            ((r.chest = [0.3 * R, L * 0.48 * R, I * 0.07 * R]),
            (r.hr = [-6.3 - 1.1 * I * I, 2.9 + L * 0.7, 1 + L * 2.9]),
            (r.hl = [6.2 - max(0, N) * 1.5 + 1.7 * I * I, 3.1 + N * 1.6, 0.9 + N * 3.8]),
            (r.st = [-0.44, 0.52, 0.72 + I * 0.05]),
            (r.head = [-0.36 * R, N * 0.27 * R, 0.03 * I]),
            (r.sq = 1 + C * lerp(-0.025, 0.02, L * L))));
      } else if (!a && t.guard) {
        let T = t.low ? 1 : 0,
          R = sin(this.t * (T ? 4.7 : 2.6));
        ((r.by = -0.45 + R * (T ? 0.32 : 0.22) - T * 0.35),
          (r.hip = [0.04 + T * 0.06, -0.24, 0]),
          (r.chest = [0.07 + T * 0.2 + R * (T ? 0.05 : 0.018), -0.24, 0]),
          (r.head = [-0.05 + T * 0.02 - R * (T ? 0.03 : 0.012), 0.44, sin(this.t * 0.9) * 0.025 + T * 0.05]),
          (r.fr = [-2.7, 0, -1.5, 0]),
          (r.fl = [2.3, 0, 1.7, 0]),
          (r.hr = [-5.8, 2.8 + R * 0.24, 2.6]),
          (r.hl = T ? [3.7, 0.5 + R * 0.1, 4.6] : [5, 2.5 + R * 0.2, 2.8]),
          (r.st = T ? [-0.2, 0.95, 0.3] : [-0.4, 0.78, 0.5]));
      } else if (!a) {
        let T = sin(this.t * 2.6);
        ((r.by = T * 0.22),
          (r.chest = [0.02 + T * 0.015, -0.12, 0]),
          (r.head = [T * 0.015, 0.1, sin(this.t * 0.9) * 0.03]),
          (r.hr = [-5.4, 2.1 + T * 0.18, 2.9]),
          (r.hl = [5.1, 1.8 + T * 0.18, 1.7]));
      }
      if (t.show) {
        let T = QM[t.show],
          R = sin(this.t * 2.1),
          C = sin(this.t * 0.9);
        for (let P in T) r[P] = T[P].slice ? T[P].slice() : T[P];
        ((r.by = (T.by || 0) + R * 0.2),
          (r.chest[0] += R * 0.015),
          (r.head[2] += C * 0.03),
          (r.head[1] += C * 0.04),
          (r.hr[1] += R * 0.16),
          (r.hl[1] += R * 0.2));
      }
      if (t.wave) {
        let T = sin(this.t * 9);
        ((r.hl = [10.6 + T * 0.9, 9 + abs(T) * 0.4, 3.6]),
          (r.head = [0.02, 0.05, 0.11 + T * 0.02]),
          (r.chest = [0, -0.1, 0.05]),
          (r.by = abs(sin(this.t * 4.5)) * 0.5));
      }
      if (t.win) {
        let T = (this.wt = (this.wt || 0) + e),
          R = T - 0.22,
          C = clamp(R / 0.62),
          P = (T - 1.05) % 3.6;
        if (((r.fire = 1.5), (r.spin = 0), R < 0))
          ((r.by = -1.7),
            (r.sq = 0.92),
            (r.chest = [0.35, -0.3, 0]),
            (r.hr = [-6.4, 2.4, 3.6]),
            (r.hl = [6, 2.2, 2.6]),
            (r.st = [-0.8, 0.5, 0.3]),
            (r.head = [-0.1, 0.2, 0]));
        else if (C < 1) {
          let z = sin(C * PI);
          ((r.spin = TAU * smooth(C)),
            (r.by = z * 7.5),
            (r.sq = 1 + 0.05 * z),
            (r.chest = [-0.1, 0, 0]),
            (r.hr = [-8.6, 9.5 + z * 2, 0.6]),
            (r.hl = [8.4, 8.6 + z * 1.6, 0.4]),
            (r.st = [-0.55, 0.9, 0]),
            (r.fr = [-1.7, z * 6.2, -1.4 * z, 0.6 * z]),
            (r.fl = [1.7, z * 7.4, 1.6 * z, -0.3 * z]));
        } else if (T < 1.05)
          ((r.by = -1.5),
            (r.sq = 0.9),
            (r.fr = [-2.8, 0, -0.6, 0]),
            (r.fl = [2.8, 0, 0.8, 0]),
            (r.hr = [-8, 5.5, 2.6]),
            (r.hl = [7.4, 5, 2.6]),
            (r.st = [-0.4, 1, 0.1]),
            (r.chest = [0.24, 0, 0]));
        else if (P < 2.1) {
          let z = sin(this.t * 5.4);
          ((r.by = 0.2 + abs(z) * 0.35),
            (r.hip = [0, -0.1, -0.07]),
            (r.chest = [-0.06, -0.16, 0.1 + z * 0.02]),
            (r.head = [-0.02, 0.12, 0.17 + z * 0.04]),
            (r.hr = [-7.9, 9.8 + z * 0.25, 2.2]),
            (r.st = [-0.22, 1, 0.08]),
            (r.hl = [10.4, 9 + z * 0.3, 0.2]),
            (r.fr = [-1.5, 0, 0.3, 0]),
            (r.fl = [2.5, 2.7 + z * 0.2, -2.5, 1]));
        } else {
          let z = abs(sin(((P - 2.1) * PI) / 0.5)),
            L = sin(this.t * 11);
          ((r.by = z * 2.8),
            (r.hr = [-9.2, 10.8, -0.4]),
            (r.hl = [9.4 + L * 0.7, 10.4 + abs(L) * 0.4, 0.6]),
            (r.st = [-0.42, 1, 0]),
            (r.chest = [-0.08, 0, L * 0.03]),
            (r.head = [-0.05, 0, sin((P - 2.1) * TAU) * 0.1]),
            (r.fr = [-2, z * 2.8, 0, 0.2 * z]),
            (r.fl = [2, z * 2.8, 0, 0.2 * z]));
        }
      } else this.wt = 0;
      (t.look && (r.head = [r.head[0] + t.look[0], r.head[1] + t.look[1], r.head[2]]),
        t.anim !== this.pan && ((this.pan = t.anim), (this.sp0 = 0), s.spin > 3 && (s.spin -= TAU)));
      let c = a && t.anim !== "charge" ? 0.62 : t.win && this.wt < 1.3 ? 0.5 : lerp(0.3, 0.86, this.rb),
        h = r.spin;
      (mixPose(s, r, 1 - Math.pow(1 - c, n)),
        (s.spin = a || t.win ? h : 0),
        this.root.position.set(t.x, t.y || 0, t.z),
        (this.root.rotation.y = t.dir + s.spin));
      let f = this.body;
      (f.rotation.set(s.roll, 0, 0),
        s.tilt > 0.003 && f.quaternion.premultiply(M0.setFromAxisAngle(ei.set(cos(s.spin), 0, sin(s.spin)), s.tilt)),
        f.position.set(s.bx * _a, 0, s.bz * _a),
        f.scale.set(_a / sqrt(s.sq), _a * s.sq, _a / sqrt(s.sq)),
        (this.hip.position.y = 5.4 + s.by + 0.6 * smooth(1 + s.by / 3)),
        this.hip.rotation.set(...s.hip),
        this.chest.rotation.set(...s.chest),
        this.neck.rotation.set(-s.chest[0] * 0.35, 0, 0),
        this.head.rotation.set(...s.head));
      let p = t.x,
        d = t.z,
        v = cos(t.dir),
        m = sin(t.dir),
        g = p - this.last.x,
        _ = d - this.last.z,
        b = ((g * m + _ * v) / max(e, 0.004)) * 0.35,
        S = ((g * v - _ * m) / max(e, 0.004)) * 0.35,
        M = ((((t.dir + s.spin - this.lastDir + PI * 3) % TAU) - PI) / max(e, 0.004)) * 0.16;
      (this.last.set(p, 0, d), (this.lastDir = t.dir + s.spin));
      {
        let T = hypot(b, S),
          R = 1 - Math.pow(0.8, n),
          C = this.md;
        ((C[0] += ((T > 0.25 ? S / T : 0) - C[0]) * R), (C[1] += ((T > 0.25 ? b / T : 1) - C[1]) * R));
      }
      ((o.vx += ((-clamp(S, -3, 3) - clamp(M, -2.4, 2.4) - o.x) * 0.2 - o.vx * 0.22) * n),
        (o.vz += ((-clamp(b, -3, 3) - o.z) * 0.2 - o.vz * 0.22) * n),
        (o.x = clamp(o.x + o.vx * n, -4, 4)),
        (o.z = clamp(o.z + o.vz * n, -4, 4)));
      let y = (s.by - (this.lby ?? s.by)) / max(n, 0.2);
      ((this.lby = s.by),
        (o.vy += ((-y * 1.6 - o.y) * 0.3 - o.vy * 0.25) * n),
        (o.y = clamp(o.y + o.vy * n, -2.5, 2.5)),
        (o.f += (clamp(abs(M) * 0.55, 0, 2.6) - o.f) * (1 - Math.pow(0.86, n))));
      {
        let T = clamp(Math.hypot(b, S) / 2.2);
        ((o.w += (T - o.w) * (1 - Math.pow(T > o.w ? 0.72 : 0.9, n))), (this.htm.value += e * (1 + o.w * 3.4 + o.f * 0.8)));
      }
      (this.hang(s, t), this.limbs(s, t));
      let x = a && iw[t.anim],
        A =
          t.anim === "heal"
            ? t.t > 41
              ? "happy"
              : (t.t > 10 && t.t < 16) || (t.t > 23 && t.t < 29) || (t.t > 35 && t.t < 41)
                ? "eat"
                : "smile"
            : (t.mood ?? (x && t.t >= x[0] && t.t < x[1] ? "shout" : a ? tw[t.anim] : t.win || t.wave ? "happy" : t.low && t.guard ? "worry" : ""));
      ((this.blink -= n), this.blink < 0 && (this.blink = Math.random() < 0.16 ? 16 : 100 + Math.random() * 180));
      let E = this.gz;
      if (((E.t -= e), E.t < 0)) {
        let T = Math.random();
        ((E.x = T < 0.62 ? 0 : T < 0.81 ? -1 : 1), (E.t = E.x ? 0.5 + Math.random() * 0.8 : 1.4 + Math.random() * 2.6));
      }
      let w = A ? [0, 0] : t.eye || (abs(M) > 0.5 ? [M > 0 ? 1 : -1, 0] : [E.x, 0]);
      ((E.c += clamp(w[0] - E.c, -0.34 * n, 0.34 * n)), this.face.set(A, t.shut || (!A && this.blink < 8 && this.blink >= 3) ? 1 : 0, E.c, w[1], e));
    }
    hang(t, e) {
      let n = this.sw,
        s = this.t,
        r = this.head.rotation.x + this.chest.rotation.x * 0.6,
        o = this.head.rotation.z + this.chest.rotation.z,
        a = this.M,
        u = e.breeze || 0,
        l = n.w,
        c = 1 - 0.8 * l,
        h = sin(this.ph) * min(1, e.move || 0);
      (a.hair.gu.uWv.value.set(0.25 + u * 0.5 + l * 0.42, 0.25 + u * 0.3 + l * 0.5),
        a.hair.gu.uSw.value.set(
          n.x * 1.7 - o * 8 * c + h * 0.8 + u * (1.1 + 0.8 * sin(s * 1.1) + 0.4 * sin(s * 2.7)),
          -n.y * 1.05 + l * 1.5,
          n.z * (1.5 + l * 1.1) + r * 9 * c - 0.3,
          n.f * 1.3 + max(0, n.y) * 0.5,
        ),
        a.body.gu.uSw.value.set(n.x * 0.5, -n.y * 0.3, n.z * 0.7 + this.chest.rotation.x * 3, n.f * 0.5),
        a.skirt.gu.uSw.value.set(n.x * 0.42, max(0, -n.y) * -0.2 + max(0, n.y) * 0.5, n.z * 0.4, n.f * 0.9 + max(0, n.y) * 0.45),
        a.skirt.gu.uWv.value.set(0.08, 0.08));
      let f = this.ears,
        p = this.mood0(e);
      (f.forEach((_, b) => {
        let S = b ? 1 : -1;
        ((_.rotation.z = -S * (0.24 + p) + n.x * 0.03), (_.rotation.x = clamp(n.z, -3, 2) * 0.13 + (sin(s * 1.3 + b * 2) > 0.985 ? 0.2 : 0)));
      }),
        this.aho.rotation.set(n.z * 0.12, 0, n.x * -0.12),
        this.waist.rotation.set(clamp(-n.z * 0.03, -0.12, 0.12) - this.hip.rotation.x * 0.7, 0, n.x * 0.025),
        this.pad.rotation.set(-0.52 - n.z * 0.12 - this.hip.rotation.x, 0, n.x * 0.1));
      let d = this.tn,
        v = 1 - Math.exp(-(e.dt || 0.016) * 9),
        m = this.hip.position.y,
        g = (this.tsd = lerp(this.tsd ?? 1, (this.tsi = abs(e.vs || 0) > 0.2 ? Math.sign(e.vs) : this.tsi || 1), v * 0.7));
      for (let _ = 0; _ < 7; _++) {
        let b = _ / 6,
          S = sin(s * 1.7 - b * 2.2) * b * 1.5 * (1 - l * 0.6) + sin(this.ph - b * 1.7) * b * 2.9 * min(1, e.move || 0),
          M = uw[_],
          y = cw[_],
          x = l * 0.85,
          A = hypot(y[0], y[2]),
          E = Math.atan2(y[0], -y[2]) * g,
          w = [M[0] + (A * sin(E) - M[0]) * x, M[1] + (y[1] - M[1]) * x, M[2] + (-A * cos(E) - M[2]) * x];
        (ei.set(
          w[0] + S + n.x * b * 2.4,
          w[1] + m - 5.4 - n.y * b * 2 + cos(s * 1.7 - b * 2.2) * b * 0.4,
          w[2] + n.z * b * 2.2 + this.hip.rotation.x * -3 * b,
        ),
          _ === 0 ? d[0].copy(ei) : d[_].lerp(ei, clamp(v * (1.6 - b * 0.9))));
      }
      (setSpine(
        a.tail,
        d.map((_) => [_.x, _.y, _.z]),
        [0, 1, 0],
      ),
        this.head.updateWorldMatrix(!0, !1),
        ei.set(0, 1, 0).transformDirection(this.head.matrixWorld),
        this.S.uUp.value.copy(ei));
    }
    mood0(t) {
      return t.anim === "dead" || t.anim === "down" || t.anim === "hurt" ? 0.6 : t.anim === "dodge" || t.anim === "back" ? 0.35 : t.low ? 0.4 : 0;
    }
    limbs(t, e) {
      let n = e.nostaff || e.anim === "heal",
        s = this.sw,
        r = this.staff;
      ((r.visible = !n),
        M0.copy(this.hip.quaternion).multiply(this.chest.quaternion).invert(),
        ic
          .set(...t.st)
          .normalize()
          .applyQuaternion(M0),
        tp
          .compose(this.neck.position, eh.setFromEuler(this.neck.rotation), c5)
          .multiply(ec.compose(this.head.position, hw.setFromEuler(this.head.rotation), c5)),
        ec.copy(tp).invert());
      {
        let h = this.M.hair.gu,
          f = eh.copy(this.chest.quaternion).invert(),
          p = (d, v, m) => {
            (An.set(0, d, 0).applyEuler(this.waist.rotation).sub(this.chest.position).applyQuaternion(f).applyMatrix4(ec),
              m.set(An.x, An.y, An.z, v));
          };
        (p(1.95, 3.1, h.uCS.value), p(-2.4, 6.35, h.uCE.value));
      }
      if (
        (this.arms.forEach(({ s: h, o: f, f: p, h: d, grip: v, open: m }, g) => {
          let _ = g ? t.hl : t.hr;
          if ((wa.set(h * 2.55, 3.35, 0), Nn.set(_[0], _[1] - 1.4, _[2]), Nn.y > 0.5)) {
            ei.copy(Nn).applyMatrix4(ec);
            let T = clamp((ei.y + 12) / 3) * clamp((4.6 - ei.z) / 2.4) * clamp((9 - ei.y) / 2);
            if (
              (ei.z < -2 && T > 0 && abs(ei.x) < 10 && (ei.z = lerp(ei.z, max(ei.z, -2 + (ei.z + 2) * 0.12), T)),
              hypot(ei.x / 9.3, ei.z / 9) < 1 && T > 0)
            ) {
              let C = 9.6 * sqrt(max(0.05, 1 - (ei.z / 9.4) ** 2)),
                P = abs(ei.x) < 1.2 ? h : Math.sign(ei.x);
              ((ei.x = lerp(ei.x, P * max(abs(ei.x), C), T)), Nn.copy(ei.applyMatrix4(tp)));
            } else T > 0 && Nn.copy(ei.applyMatrix4(tp));
          }
          (g || u5.copy(Nn), ei.subVectors(Nn, wa));
          let b = ei.length(),
            S = clamp((Nn.y - wa.y - 1) / 4.5);
          Lm.set(h * lerp(0.42, 1, S), lerp(-1, -0.4, S), lerp(-0.12, -0.45, S)).applyQuaternion(M0);
          let M = clamp((b - 0.5 - 1.1 * S) / 5.35, 0.55, 1.5) * (1 - 0.2 * S);
          lw(f, wa, Nn, Lm, M, 0.62 * (1 - S));
          let y = min(1.6, sqrt(max(0, 10.5 - (b * b) / 4)) * 0.8);
          (Ho.copy(ei).multiplyScalar(1 / b), Vs.set(h * 0.75, lerp(-0.6, -0.1, S), -0.5), Vs.addScaledVector(Ho, -Vs.dot(Ho)).normalize());
          {
            let T = f.matrix.elements,
              R = (g ? this.M.slL : this.M.slR).gu.uBd.value,
              C = Vs.x * T[0] + Vs.y * T[1] + Vs.z * T[2],
              P = Vs.x * T[8] + Vs.y * T[9] + Vs.z * T[10],
              z = hypot(C, P) || 1;
            R.set((C / z) * y, (P / z) * y, b / M);
          }
          Vs.multiplyScalar(y).addScaledVector(wa, 0.5).addScaledVector(Nn, 0.5);
          {
            let T = this.M.hair.gu.uCA.value[g],
              R = this.M.hair.gu.uCB.value[g],
              C = smooth((Nn.z + 3) / 3.4);
            (An.copy(Vs).applyMatrix4(ec),
              T.set(An.x, An.y, An.z, 1.8 * C),
              An.set(0, -5.35, 0.8).applyMatrix4(f.matrix).applyMatrix4(ec),
              R.set(An.x, An.y, An.z, 2.7 * C));
          }
          (ei.subVectors(Nn, Vs), aimBone(p, Vs, Nn, Lm), (p.scale.y = max(0.5, ei.length() - 0.3)), d.position.copy(Nn));
          let x = g === 0 && !n;
          ((v.visible = x), (m.visible = !x));
          let A = g ? this.M.slL : this.M.slR,
            E = s.y;
          An.set(s.x * 0.9, -E * 0.8, s.z * 0.9);
          let w = An.length();
          (f5.copy(f.matrix).invert(),
            An.transformDirection(f5).multiplyScalar(w),
            A.gu.uSw.value.set(An.x, An.y, An.z * 0.6, 0),
            A.gu.uWv.value.set(0.12, 0),
            x
              ? (Ta.copy(ei).normalize(),
                Ta.addScaledVector(ic, -Ta.dot(ic)),
                Ta.lengthSq() < 1e-4 && Ta.set(0, 0, 1),
                Ta.normalize(),
                d5.crossVectors(ic, Ta),
                zm.makeBasis(d5, ic, Ta),
                v.quaternion.setFromRotationMatrix(zm))
              : (m.quaternion.copy(p.quaternion), m.rotateY(h * -0.9)));
        }),
        (this.musubi.visible = e.anim === "heal" && e.t > 3 && e.t < 41),
        this.musubi.visible)
      ) {
        let h = e.t < 16 ? smooth((e.t - 3) / 5) : e.t < 29 ? 0.8 : 0.56;
        (this.musubi.scale.setScalar(max(0.05, h)),
          this.musubi.position.set((t.hr[0] + t.hl[0]) / 2, (t.hr[1] + t.hl[1]) / 2 - 1.45, (t.hr[2] + t.hl[2]) / 2 + 0.6));
      }
      (r.position.copy(u5),
        r.quaternion.setFromUnitVectors(Dm, ic),
        r.updateWorldMatrix(!0, !1),
        M0.setFromRotationMatrix(zm.copy(r.matrixWorld).scale(ei.setScalar(1 / _a)))
          .normalize()
          .invert());
      let o = r.matrixWorld.elements,
        a = clamp((o[5] * 10.4 + o[13]) / (6 * _a)),
        u = sqrt(1 - a * a),
        l = Math.atan2(o[4], o[6]);
      (this.shide.forEach((h, f) => {
        let p = l + (f ? 0.7 : -0.7);
        (ei
          .set(s.x * 0.1 * a - sin(p) * u, a, -s.z * 0.1 * a - cos(p) * u)
          .normalize()
          .applyQuaternion(M0),
          eh.setFromUnitVectors(Dm, ei),
          h.quaternion.slerp(eh, 0.4));
      }),
        ei
          .set(this.sw.x * 0.08, 1, this.sw.z * 0.08)
          .normalize()
          .applyQuaternion(M0),
        this.flame.quaternion.slerp(eh.setFromUnitVectors(Dm, ei), 0.35));
      let c = t.fire * (0.75 + 0.08 * sin(this.t * 13)) + (e.chg || 0) * 0.7;
      (this.flame.scale.set(0.62 + c * 0.4, 0.62 + c * 0.46, 0.62 + c * 0.4),
        (this.flame.visible = t.fire > 0.05),
        this.halo.scale.setScalar(11 + c * 3 + sin(this.t * 17)),
        (this.halo.material.opacity = 0.5 + min(0.4, c * 0.12)),
        (this.glowK = c),
        this.tip.set(0, 12, 0).applyMatrix4(r.matrixWorld),
        this.S.uFP.value.copy(this.tip),
        (this.S.uFK.value = r.visible ? min(1.35, 0.75 + c * 0.45) : 0),
        this.tip0.set(0, 4, 0).applyMatrix4(r.matrixWorld),
        this.legs.forEach(({ s: h, o: f, f: p }, d) => {
          let v = d ? t.fl : t.fr;
          (wa.set(h * 1.7, this.hip.position.y - 0.8, 0),
            Nn.set(v[0], max(0, v[1]) + 2.6 * cos(v[3]), v[2] - 0.2 + 2.6 * sin(v[3])),
            aimBone(f, wa, Nn, dw),
            (f.scale.y = clamp(wa.distanceTo(Nn) / 4, 0.3, 2.2)),
            p.position.set(v[0], max(0, v[1]), v[2]),
            p.rotation.set(v[3], h * 0.12, 0));
        }),
        this.feet.update((this.fts ??= this.legs.map((h) => h.f)), this.hip, this.root.visible));
    }
  };
