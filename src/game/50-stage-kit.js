function Hw(i) {
  for (let t = 0; t < i.length; t++) {
    let e = i[t],
      n = e[6],
      s = e[7],
      r = e[8],
      o = -r,
      a = n,
      u = Math.hypot(o, a),
      l = t ? i[t - 1] : null;
    if (u < 0.22 && l) {
      let p = l[0] * n + l[1] * s + l[2] * r;
      o = l[0] - n * p;
      let d = l[1] - s * p;
      ((a = l[2] - r * p), (u = Math.hypot(o, d, a) || 1), (e[0] = o / u), (e[1] = d / u), (e[2] = a / u));
    } else
      (u < 1e-4 && ((o = 1), (u = 1)),
        (o /= u),
        (a /= u),
        l && o * l[0] + a * l[2] < -0.2 && u < 0.6 && ((o = -o), (a = -a)),
        (e[0] = o),
        (e[1] = 0),
        (e[2] = a));
    let c = e[1] * r - e[2] * s,
      h = e[2] * n - e[0] * r,
      f = e[0] * s - e[1] * n;
    ((e[3] = c), (e[4] = h), (e[5] = f));
  }
}
var Xo = vec(),
  Rn = vec(),
  f2 = vec(),
  H5 = vec(),
  Di = vec(),
  ho = vec(),
  fo = vec(),
  hh = vec(),
  fh = vec(),
  pp = new Quaternion(),
  dh = new Matrix4();
var ARENA_R = 13.5,
  col = (i) => new Color(i),
  uni = (i) => ({ value: i }),
  GLSL_CS = `
#include <colorspace_fragment>
`,
  GLSL_NOISE = `float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); } vec2 h22(vec2 p){ float n = h21(p); return vec2(n, h21(p + n + 3.7)); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1,0)), f.x), mix(h21(i + vec2(0,1)), h21(i + vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++) { s += a * vn(p); p = p * 2.03 + 17.1; a *= 0.5; } return s; }`,
  k0 = uni(0),
  vp =
    "uniform float uWa; vec3 dawn(vec3 c){ if (uWa <= 0.0) return c; float l = dot(c, vec3(0.3, 0.5, 0.2)); vec3 g = mix(mix(vec3(0.13, 0.1, 0.32), vec3(0.62, 0.3, 0.42), smoothstep(0.03, 0.26, l)), vec3(1.0, 0.72, 0.52), smoothstep(0.2, 0.56, l)); return mix(c, g, uWa * 0.86); }",
  canvas2 = (i, t = i) => {
    let e = document.createElement("canvas");
    return ((e.width = i), (e.height = t), [e, e.getContext("2d")]);
  },
  canvasTex = (i, { srgb: t = !0, rep: e = !1, an: n = 8 } = {}) => {
    let s = new CanvasTexture(i);
    return (t && (s.colorSpace = qi), e && (s.wrapS = s.wrapT = Po), (s.anisotropy = n), s);
  },
  shaderMat = (i, t, e, n = {}) => new ShaderMaterial({ uniforms: e, vertexShader: i, fragmentShader: t + GLSL_CS + "}", ...n });
function makeSky(i, t) {
  let e = {
      uT: uni(0),
      uTop: uni(col(t.top)),
      uMid: uni(col(t.mid)),
      uLow: uni(col(t.low)),
      uSun: uni(vec(...t.sun).normalize()),
      uSunC: uni(col(t.sunC)),
      uSunR: uni(t.sunR),
      uGlow: uni(col(t.glow)),
      uGk: uni(t.gk ?? 1),
      uCl: uni(col(t.cloud)),
      uCl2: uni(col(t.cloud2)),
      uCk: uni(t.ck ?? 1),
      uStar: uni(t.star || 0),
      uStarR: uni(t.starR || 0.16),
      uMoon: uni(t.moon || 0),
      uFl: uni(0),
      uSp: uni(t.speed || 0.006),
    },
    n = new Mesh(
      new SphereGeometry(320, 40, 24),
      new ShaderMaterial({
        side: BackSide,
        depthWrite: !1,
        fog: !1,
        uniforms: e,
        vertexShader:
          "varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * mat4(mat3(modelViewMatrix)) * vec4(position, 1.0); gl_Position = p.xyww; }",
        fragmentShader: `uniform float uT, uSunR, uGk, uCk, uStar, uStarR, uMoon, uFl, uSp; uniform vec3 uTop, uMid, uLow, uSun, uSunC, uGlow, uCl, uCl2; varying vec3 vD; ${GLSL_NOISE}
    void main(){ vec3 d = normalize(vD); float y = d.y; vec3 c = mix(uLow, uMid, smoothstep(-0.02, 0.2, y)); c = mix(c, uTop, smoothstep(0.14, 0.72, y)); float a = acos(clamp(dot(d, uSun), -1.0, 1.0));
      c += uGlow * uGk * (exp(-a * 3.2) * 0.75 + exp(-a * 11.0) * 0.5);
      if (uStar > 0.0) { vec2 g = vec2(atan(d.x, d.z) * 46.0, y * 62.0), i = floor(g); float s = h21(i); vec2 f = fract(g) - 0.5; c += uStar * smoothstep(uStarR, 0.0, length(f + (vec2(h21(i + 3.0), h21(i + 9.0)) - 0.5) * 0.6)) * step(0.9, s) * (0.5 + 0.5 * sin(uT * 2.0 + s * 90.0)) * smoothstep(0.04, 0.3, y); }
      float disc = smoothstep(uSunR, uSunR * 0.965, a); vec3 sc = uSunC; if (uMoon > 0.0) { vec3 r = normalize(cross(vec3(0,1,0), uSun)), q = cross(uSun, r); vec2 p = vec2(dot(d, r), dot(d, q)) / uSunR; float n = fbm(p * 2.2 + 4.0); sc *= 1.0 - 0.2 * smoothstep(0.42, 0.62, n) - 0.12 * dot(p, p); } c = mix(c, sc, disc);
      if (y > 0.0) { vec2 p = d.xz / (y + 0.16) * 1.3; p.x *= 0.7; float n = fbm(p * 1.25 + vec2(uT * uSp, uT * uSp * 0.4)), n2 = fbm(p * 2.6 - vec2(uT * uSp * 1.6, 0.0)); float k = smoothstep(0.46, 0.78, n * 0.7 + n2 * 0.36) * smoothstep(0.0, 0.12, y) * uCk; vec3 cc = mix(uCl2, uCl, smoothstep(0.35, 0.75, n2 + 0.25 * exp(-a * 2.0))); c = mix(c, cc, k * 0.86 * (1.0 - disc * uMoon * 0.75)); }
      c += uFl * vec3(0.5, 0.56, 0.8) * (0.35 + fbm(d.xz * 5.0 / (abs(y) + 0.3)));
      gl_FragColor = vec4(c, 1.0);${GLSL_CS}}`,
      }),
    );
  return ((n.frustumCulled = !1), (n.renderOrder = -10), i.add(n), e);
}
function panorama(i, t, e, n, s, { r = 290, order: o = -9, fl: a } = {}) {
  let u = Math.round((t / 360) * (n - e)),
    [l, c] = canvas2(t, u);
  s(
    c,
    t,
    u,
    (b) => ((((b / 360) * t) % t) + t) % t,
    (b) => (u * (n - b)) / (n - e),
    t / 360,
  );
  let p = canvasTex(l, { an: 4 });
  ((p.wrapS = Po), (p.generateMipmaps = !0));
  let d = Math.tan((e * PI) / 180) * r,
    v = Math.tan((n * PI) / 180) * r,
    m = new CylinderGeometry(r, r, v - d, 96, 1, !0);
  m.translate(0, (d + v) / 2, 0);
  let g = { map: uni(p), uFl: a || uni(0), uWa: k0 },
    _ = new Mesh(
      m,
      new ShaderMaterial({
        uniforms: g,
        side: BackSide,
        transparent: !0,
        depthWrite: !1,
        fog: !1,
        vertexShader: "varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
        fragmentShader: `uniform sampler2D map; uniform float uFl; varying vec2 v; ${vp} void main(){ vec4 t = texture2D(map, v); t.rgb = dawn(t.rgb); gl_FragColor = vec4(t.rgb * (1.0 + uFl * 1.2), t.a);${GLSL_CS}}`,
      }),
    );
  return ((_.renderOrder = o), (_.frustumCulled = !1), i.add(_), _);
}
var alphaHex = (i, t) =>
  i +
  Math.round(clamp(t) * 255)
    .toString(16)
    .padStart(2, "0");
function cumulus(i, t, e, n, s, r, o, a, u, l = 1) {
  let c = hypot(a, u) || 1,
    h = a / c,
    f = u / c,
    p = Math.atan2(f, h),
    d = [],
    v = Math.round((9 + (s / r) * 5) * l);
  for (let g = 0; g < v; g++) {
    let _ = ((g + 0.5) / v) * 2 - 1 + (t() - 0.5) * 0.3,
      b = max(0, 1 - abs(_) ** 2.2),
      S = r * b ** 0.8 * (0.52 + 0.48 * sin(_ * 4.7 + e) ** 2),
      M = g % 3 === 0 ? 0.95 : t() ** 0.8,
      y = r * (0.13 + 0.15 * t()) * (0.5 + 0.62 * b);
    d.push([e + (clamp(_, -1, 1) * s) / 2, n - M * max(0, S - y) - y * 0.15, y, M, t() * 9]);
  }
  d.sort((g, _) => _[3] - g[3]);
  let m = ([g, _, b, , S]) => {
    (i.moveTo(g + b, _), i.arc(g, _, b, 0, 7));
    for (let y = 0; y < 11; y++) {
      let x = p + (y / 10 - 0.5) * 4.4,
        A = b * (0.2 + 0.13 * sin(S + y * 2.1) ** 2 + 0.05 * sin(y * 5 + S)),
        E = g + cos(x) * b * 0.88,
        w = _ + sin(x) * b * 0.88;
      (i.moveTo(E + A, w), i.arc(E, w, A, 0, 7));
    }
  };
  ((i.fillStyle = o[2]), i.beginPath());
  for (let g of d) m(g);
  i.fill();
  for (let g of d) {
    let [_, b, S] = g,
      M = 1 - g[3],
      y = i.createLinearGradient(_ + h * S * 1.2, b + f * S * 1.2, _ - h * S * 1.1, b - f * S * 1.1),
      x = 0.95 - M * 0.45;
    (y.addColorStop(0, alphaHex(o[0], 1)),
      y.addColorStop(0.14, alphaHex(o[0], x)),
      y.addColorStop(0.42, alphaHex(o[1], 0.92)),
      y.addColorStop(0.7, alphaHex(o[1], 0.4)),
      y.addColorStop(1, alphaHex(o[2], 0)));
    let A = i.createRadialGradient(_ + h * S * 0.2, b + f * S * 0.2, S * 0.9, _ + h * S * 0.2, b + f * S * 0.2, S * 1.7);
    (A.addColorStop(0, alphaHex(o[2], 0.5)),
      A.addColorStop(1, alphaHex(o[2], 0)),
      i.save(),
      (i.globalCompositeOperation = "source-atop"),
      (i.fillStyle = A),
      i.beginPath(),
      i.arc(_ + h * S * 0.2, b + f * S * 0.2, S * 1.7, 0, 7),
      i.fill(),
      i.restore(),
      (i.fillStyle = y),
      i.beginPath(),
      m(g),
      i.fill());
  }
}
var fadeDown = (i, t, e, n, s, r = 1) => {
  let o = i.createLinearGradient(0, e, 0, n);
  (o.addColorStop(0, s + "00"),
    o.addColorStop(
      1,
      s +
        Math.round(r * 255)
          .toString(16)
          .padStart(2, "0"),
    ),
    (i.fillStyle = o),
    i.fillRect(0, e, t, n - e));
};
function makeGround(i, { r: t = ARENA_R + 0.9, map: e, tile: n, ts: s = 3.4, tk: r = 0.8, uni: o = {}, pars: a = "", base: u = "", post: l = "" }) {
  let c = { uTile: uni(n), uTs: uni(1 / s), uTk: uni(r), ...o },
    h = new LambertMaterial({ map: e });
  // 塗りかたは舞台ごとにちがう。鍵を分けないと、さきに組んだ舞台のものが使いまわされる
  h.customProgramCacheKey = () => "ground" + a + u + l;
  h.onBeforeCompile = (d) => {
    (Object.assign(d.uniforms, c),
      (d.vertexShader = d.vertexShader
        .replace(
          "#include <common>",
          `#include <common>
varying vec3 vWp;`,
        )
        .replace(
          "#include <fog_vertex>",
          `#include <fog_vertex>
vWp = (modelMatrix * vec4(transformed, 1.0)).xyz;`,
        )),
      (d.fragmentShader = d.fragmentShader
        .replace(
          "#include <common>",
          `#include <common>
varying vec3 vWp; uniform sampler2D uTile; uniform float uTs, uTk; ${GLSL_NOISE}
${a}`,
        )
        .replace(
          "#include <map_fragment>",
          `#include <map_fragment>
{ vec2 p = vWp.xz; vec3 a = texture2D(uTile, p * uTs).rgb, b = texture2D(uTile, p * uTs + vec2(0.37, 0.61)).rgb; diffuseColor.rgb *= mix(vec3(1.0), mix(a, b, smoothstep(0.38, 0.62, vn(p * 0.6))) * 2.0, uTk); ${u} }`,
        )
        .replace(
          "#include <opaque_fragment>",
          `#include <opaque_fragment>
${l}`,
        )));
  };
  let f = new CircleGeometry(t, 96);
  f.rotateX(-PI / 2);
  let p = new Mesh(f, h);
  return ((p.receiveShadow = !0), i.add(p), { m: p, u: c });
}
function taper(i, t, e, n) {
  let s = t.length - 1,
    r = [],
    o = [];
  for (let a = 0; a <= s; a++) {
    let u = t[max(0, a - 1)],
      l = t[min(s, a + 1)],
      c = l[0] - u[0],
      h = l[1] - u[1],
      f = hypot(c, h) || 1,
      p = (typeof e == "function" ? e(a / s) : e * sin(PI * (0.06 + (0.88 * a) / s)) ** 0.6) / 2;
    (r.push([t[a][0] - (h / f) * p, t[a][1] + (c / f) * p]), o.push([t[a][0] + (h / f) * p, t[a][1] - (c / f) * p]));
  }
  ((i.fillStyle = n), i.beginPath(), r.forEach((a, u) => (u ? i.lineTo(a[0], a[1]) : i.moveTo(a[0], a[1]))));
  for (let a = s; a >= 0; a--) i.lineTo(o[a][0], o[a][1]);
  (i.closePath(), i.fill());
}
var wobbly = (i, t, e, n, s) => {
  let r = [],
    o = e[0] - t[0],
    a = e[1] - t[1],
    u = hypot(o, a) || 1,
    l = 0;
  for (let c = 0; c <= n; c++) {
    let h = c / n;
    l = l * 0.7 + (i() - 0.5) * s;
    let f = c && c < n ? l : 0;
    r.push([t[0] + o * h - (a / u) * f, t[1] + a * h + (o / u) * f]);
  }
  return r;
};
function voronoi(i, t, e, n, s) {
  return i.map((r, o) => {
    let a = [
        [t, e],
        [n, e],
        [n, s],
        [t, s],
      ],
      u = [-1, -1, -1, -1],
      l = i
        .map((c, h) => [h, hypot(c[0] - r[0], c[1] - r[1])])
        .filter((c) => c[0] !== o)
        .sort((c, h) => c[1] - h[1])
        .slice(0, 22);
    for (let [c] of l) {
      let h = i[c],
        f = (r[0] + h[0]) / 2,
        p = (r[1] + h[1]) / 2,
        d = h[0] - r[0],
        v = h[1] - r[1],
        m = (b) => (b[0] - f) * d + (b[1] - p) * v,
        g = [],
        _ = [];
      for (let b = 0; b < a.length; b++) {
        let S = a[b],
          M = a[(b + 1) % a.length],
          y = m(S),
          x = m(M);
        if ((y <= 0 && (g.push(S), _.push((x > 0, u[b]))), y <= 0 != x <= 0)) {
          let A = y / (y - x);
          (g.push([S[0] + (M[0] - S[0]) * A, S[1] + (M[1] - S[1]) * A]), _.push(y <= 0 ? c : u[b]));
        }
      }
      if (((a = g), (u = _), a.length < 3)) break;
    }
    return { p: a, near: u, id: o, c: r };
  });
}
function tileTex(i, t, e) {
  let [n, s] = canvas2(i);
  return (
    (s.fillStyle = "#808080"),
    s.fillRect(0, 0, i, i),
    e(
      (o, a, u, l) => {
        for (let c of [-1, 0, 1])
          for (let h of [-1, 0, 1]) {
            let f = o + c * i,
              p = a + h * i;
            f > -u && f < i + u && p > -u && p < i + u && (s.save(), s.translate(f, p), l(s), s.restore());
          }
      },
      i,
      t,
    ),
    canvasTex(n, { srgb: !1, rep: !0 })
  );
}
var makeLights = (i, t, e) => {
  let n = new _u(t.sunC, t.sunI);
  (n.position.set(...t.pos), (n.castShadow = !0));
  let s = n.shadow;
  (s.mapSize.set(e > 1 ? 2048 : 1024, e > 1 ? 2048 : 1024),
    (s.camera.left = s.camera.bottom = -17),
    (s.camera.right = s.camera.top = 17),
    (s.camera.near = 1),
    (s.camera.far = 70),
    (s.bias = -6e-4),
    (s.normalBias = 0.04),
    (s.radius = 3));
  let r = new vu(t.hs, t.hg, t.hi);
  return (i.add(n, n.target, r), { L: n, H: r });
};
var rand = (i, t, e) => t + (e - t) * i(),
  streaksV = (i, t, e, n, s, r, o, a, u = 0) =>
    strokes(
      i,
      r,
      Array.from({ length: s }, () => {
        let l = rand(t, -8, e + 8),
          c = rand(t, -o, n),
          h = o * rand(t, 0.5, 1.3),
          f = u * h + (t() - 0.5) * 6;
        return [l, c, l + f * 0.4, c + h * 0.5, l + f, c + h, a * rand(t, 0.5, 1.4)];
      }),
    ),
  streaksH = (i, t, e, n, s, r, o, a, u = 0) =>
    strokes(
      i,
      r,
      Array.from({ length: s }, () => {
        let l = rand(t, -o, e),
          c = rand(t, -8, n + 8),
          h = o * rand(t, 0.5, 1.3),
          f = u * h + (t() - 0.5) * 8;
        return [l, c, l + h * 0.5, c + f * 0.4 - 3, l + h, c + f, a * rand(t, 0.5, 1.4)];
      }),
    ),
  specks = (i, t, e, n, s, r, o, a) => {
    for (let u = 0; u < s; u++) {
      i.fillStyle = r[(t() * r.length) | 0];
      let l = rand(t, o, a);
      (i.beginPath(), i.ellipse(rand(t, -6, e + 6), rand(t, -6, n + 6), l, l * rand(t, 0.5, 1), t() * 3, 0, 7), i.fill());
    }
  };
function cracks(i, t, e, n, s, r, o, a, u, l = 0) {
  let c = [[e, n]],
    h = s,
    f = Math.max(3, (r / 9) | 0);
  for (let p = 0; p < f; p++)
    ((h += (t() - 0.5) * 0.9),
      (e += (cos(h) * r) / f),
      (n += (sin(h) * r) / f),
      c.push([e, n]),
      l < 2 && t() < 0.16 && cracks(i, t, e, n, h + (t() < 0.5 ? 1 : -1) * rand(t, 0.5, 1.1), r * 0.45, o * 0.6, a, u, l + 1));
  for (let [p, d, v] of [
    [o * 0.9, u, 0.7],
    [0, a, 1],
  ])
    if (d) {
      ((i.strokeStyle = d), (i.lineCap = i.lineJoin = "round"));
      for (let m = 0; m < f; m++)
        ((i.lineWidth = Math.max(0.6, o * v * (1 - (m / f) * 0.8))),
          i.beginPath(),
          i.moveTo(c[m][0], c[m][1] + p),
          i.lineTo(c[m + 1][0], c[m + 1][1] + p),
          i.stroke());
    }
}
var rockTex = (i, t, e, n = 420, s = 420) =>
    i.add(n, s, (r) => {
      fillAll(r, n, s, lgrad(r, 0, 0, 0, s, 0, e.top, 0.34, e.mid, 0.62, e.low, e.wet ? 0.8 : 1, e.wet || e.low, 1, e.wet || e.low));
      for (let o = 0; o < 13; o++) {
        let a = (s * (o + t())) / 13,
          u = (t() - 0.5) * 0.24;
        strokes(r, (o % 2 ? e.dk : e.hi) + "2a", [[-10, a, n * 0.5, a + n * u - 8, n + 10, a + n * u * 2, rand(t, 6, 22)]]);
      }
      (streaksV(r, t, n, s, 70, e.dk + "30", 70, 5, 0.18),
        streaksV(r, t, n, s, 60, e.hi + "38", 46, 4, 0.18),
        streaksH(r, t, n, s, 34, e.hi + "40", 60, 3.4, 0.1));
      for (let o = 0; o < 10; o++)
        cracks(r, t, t() * n, t() * s * 0.8, PI / 2 + (t() - 0.5) * 1.1, rand(t, 60, 190), rand(t, 2, 4.4), e.dk + "d8", e.hi + "80");
      if ((specks(r, t, n, s, 130, [e.dk + "66", e.hi + "70"], 0.8, 2.6), e.moss))
        for (let o = 0; o < 46; o++) {
          let a = t() * n,
            u = s * rand(t, e.my ?? 0.62, 1);
          ((r.fillStyle = mixHex(e.moss, e.dk, t() * 0.5) + "a8"), r.beginPath(), r.ellipse(a, u, rand(t, 6, 24), rand(t, 3, 9), 0, 0, 7), r.fill());
        }
      if (e.foam)
        for (let o = 0; o < 40; o++)
          ((r.fillStyle = e.foam + "b0"),
            r.beginPath(),
            r.ellipse(t() * n, s * rand(t, 0.74, 0.79), rand(t, 5, 15), rand(t, 1.4, 4), 0, 0, 7),
            r.fill());
    }),
  vermilionTex = (
    i,
    t,
    { c: e = "#d8432f", dk: n = "#8a2028", hi: s = "#ff8a5c", wood: r = "#8a6a58", stain: o = "#3a2a40", weed: a, w: u = 200, h: l = 640 } = {},
  ) =>
    i.add(u, l, (c) => {
      (fillAll(c, u, l, lgrad(c, 0, 0, u, 0, 0, s, 0.16, e, 0.62, e, 1, n)),
        streaksV(c, t, u, l, 90, n + "3c", 150, 3.2, 0),
        streaksV(c, t, u, l, 60, s + "44", 120, 2.6, 0));
      for (let h = 0; h < 7; h++) cracks(c, t, t() * u, t() * l, PI / 2, rand(t, 50, 160), 2.4, n + "cc", s + "66");
      for (let h = 0; h < 15; h++) {
        let f = t() * u,
          p = l * t() ** 0.7,
          d = rand(t, 5, 20),
          v = rand(t, 10, 44);
        ((c.fillStyle = r), c.beginPath());
        for (let m = 0; m < 9; m++) {
          let g = (m / 9) * TAU,
            _ = rand(t, 0.6, 1.1);
          c.lineTo(f + cos(g) * d * _, p + sin(g) * v * _);
        }
        (c.closePath(), c.fill(), line(c, n + "cc", 1.6));
      }
      if ((o && (fillAll(c, u, l, lgrad(c, 0, l * 0.62, 0, l, 0, o + "00", 1, o + "d0")), streaksV(c, t, u, l * 0.5, 0, o, 1, 1)), a)) {
        (strokes(
          c,
          a + "c8",
          Array.from({ length: 46 }, () => {
            let h = t() * u,
              f = l * rand(t, 0.76, 0.86),
              p = rand(t, 40, 130);
            return [h, f, h + 6, f + p * 0.5, h + rand(t, -8, 8), f + p, rand(t, 3, 9)];
          }),
        ),
          specks(c, t, u, l, 0, ["#fff"], 1, 1));
        for (let h = 0; h < 60; h++) {
          let f = t() * u,
            p = l * rand(t, 0.68, 0.94),
            d = rand(t, 2, 5.4);
          ((c.fillStyle = "#d8cfc4"),
            c.beginPath(),
            c.arc(f, p, d, 0, 7),
            c.fill(),
            (c.fillStyle = "#4a3a4c"),
            c.beginPath(),
            c.arc(f, p, d * 0.42, 0, 7),
            c.fill());
        }
      }
    }),
  woodTex = (
    i,
    t,
    e,
    { hi: n = mixHex(e, "#ffffff", 0.35), dk: s = mixHex(e, "#140c20", 0.5), w: r = 96, h: o = 200, n: a = 30, len: u = 60 } = {},
  ) =>
    i.add(r, o, (l) => {
      (fillAll(l, r, o, lgrad(l, 0, 0, r, 0, 0, n, 0.24, e, 0.66, e, 1, s)),
        streaksV(l, t, r, o, a, s + "40", u, 2.8),
        streaksV(l, t, r, o, a * 0.7, n + "48", u * 0.8, 2.2));
    }),
  stoneTex = (i, t, { c: e = "#8088a6", hi: n = "#b4bcd6", dk: s = "#4a5072", moss: r = "#5c7a62", w: o = 260, h: a = 260 } = {}) =>
    i.add(o, a, (u) => {
      (fillAll(u, o, a, lgrad(u, 0, 0, 0, a, 0, mixHex(e, n, 0.3), 0.6, e, 1, mixHex(e, s, 0.5))),
        specks(u, t, o, a, 260, [s + "55", n + "66", e], 1, 4),
        streaksV(u, t, o, a, 40, s + "34", 40, 4, 0.3),
        streaksH(u, t, o, a, 30, n + "48", 40, 3, 0.05));
      for (let l = 0; l < 6; l++) cracks(u, t, t() * o, t() * a * 0.7, rand(t, 0.8, 2.2), rand(t, 30, 90), 2.2, s + "cc", n + "88");
      if (r)
        for (let l = 0; l < 26; l++)
          ((u.fillStyle = r + "9c"), u.beginPath(), u.ellipse(t() * o, a * rand(t, 0.7, 1.02), rand(t, 5, 20), rand(t, 3, 9), 0, 0, 7), u.fill());
    }),
  ropeTex = (i, t, { c: e = "#dcb878", hi: n = "#f8e6b4", dk: s = "#94683a" } = {}) =>
    i.add(80, 120, (r, o, a) => {
      (fillAll(r, o, a, lgrad(r, 0, 0, o, 0, 0, s, 0.16, e, 0.36, n, 0.62, e, 0.86, s, 1, mixHex(s, "#1c0c10", 0.5))),
        streaksV(r, t, o, a, 40, s + "70", 60, 2.2, 0.2),
        streaksV(r, t, o, a, 24, n + "80", 50, 1.8, 0.2));
    }),
  paperTex = (i) =>
    i.add(60, 80, (t, e, n) => {
      fillAll(t, e, n, lgrad(t, 0, 0, e, n, 0, "#ffffff", 0.6, "#efe9fb", 1, "#c8c0e0"));
    }),
  pineTex = (i, t, { hi: e = "#7fb07a", c: n = "#3c7a62", dk: s = "#1c4048" } = {}) => {
    let r = rng(31);
    for (let o = 0; o < 1232; o++) t();
    return i.add(360, 260, (o, a, u) => {
      fillAll(o, a, u, s);
      for (let l = 0; l < 5; l++) {
        let c = u * (1.02 - l * 0.2),
          h = c - u * 0.34,
          f = l / 4,
          p = mixHex(s, n, 0.35 + f * 0.65),
          d = mixHex(n, e, f * f * 0.95 + 0.05),
          v = 11,
          m = r();
        ((o.fillStyle = lgrad(o, 0, h, 0, c, 0, d, 0.45, mixHex(p, d, 0.45), 1, p)), o.beginPath(), o.moveTo(-60, h));
        for (let g = -1; g <= v + 1; g++) {
          let _ = ((g + m) / v) * a,
            b = c - r() * u * 0.05;
          (o.quadraticCurveTo(_ - (a / v) * 0.3, b - u * 0.05, _ - (a / v) * 0.5, b),
            o.quadraticCurveTo(_ - (a / v) * 0.42, b - u * 0.09, _, c - u * 0.13));
        }
        (o.lineTo(a + 60, h), o.closePath(), o.save(), (o.shadowColor = s), (o.shadowBlur = 5), (o.shadowOffsetY = 5), o.fill(), o.restore());
        for (let [g, _, b, S, M] of [
          [26, mixHex(s, n, f * 0.4) + "c0", 0.14, 0.26, 2.6],
          [30, mixHex(n, e, 0.45 + f * 0.55) + "d0", 0.1, 0.24, 2.2],
        ])
          strokes(
            o,
            _,
            Array.from({ length: g }, () => {
              let y = r() * a,
                x = u * rand(r, b, S),
                A = h + r() * u * 0.12,
                E = (r() - 0.5) * 0.5;
              return [y, A, y + E * x * 0.4, A + x * 0.55, y + E * x, A + x, M];
            }),
          );
      }
    });
  },
  barkTex = (i, t, { c: e = "#7a5548", hi: n = "#b88a6c", dk: s = "#3a2430" } = {}) =>
    i.add(120, 300, (r, o, a) => {
      fillAll(r, o, a, lgrad(r, 0, 0, o, 0, 0, n, 0.3, e, 1, s));
      for (let u = 0; u < 46; u++) {
        let l = t() * o,
          c = t() * a,
          h = rand(t, 8, 16),
          f = rand(t, 12, 26);
        r.beginPath();
        for (let p = 0; p < 7; p++) {
          let d = (p / 7) * TAU + 0.3;
          r.lineTo(l + cos(d) * h * rand(t, 0.8, 1.1), c + sin(d) * f * rand(t, 0.8, 1.1));
        }
        (r.closePath(), (r.fillStyle = mixHex(e, t() < 0.5 ? n : s, t() * 0.4)), r.fill(), line(r, s + "cc", 2.2));
      }
    }),
  goldTex = (i) =>
    i.add(60, 60, (t, e, n) => {
      fillAll(t, e, n, lgrad(t, 0, 0, e, n, 0, "#fff0b0", 0.35, "#e8b048", 0.75, "#b87a28", 1, "#7a4a1a"));
    }),
  flagTex = (i, t, e, { band: n = "#f2e6c8", crest: s = "moon", dk: r = mixHex(e, "#100a24", 0.6), hi: o = mixHex(e, "#ffffff", 0.25) } = {}) =>
    i.add(150, 460, (a, u, l) => {
      (fillAll(a, u, l, lgrad(a, 0, 0, u, 0, 0, o, 0.3, e, 0.75, e, 1, r)),
        (a.fillStyle = n),
        a.fillRect(-6, l * 0.05, u + 12, 12),
        a.fillRect(-6, l * 0.09, u + 12, 5));
      let c = u / 2,
        h = l * 0.27,
        f = u * 0.32;
      if (((a.fillStyle = n), s === "moon"))
        (a.beginPath(), a.arc(c, h, f, 0, 7), a.fill(), (a.fillStyle = e), a.beginPath(), a.arc(c + f * 0.34, h - f * 0.2, f * 0.78, 0, 7), a.fill());
      else if (s === "tri")
        for (let p = 0; p < 3; p++) {
          let d = -PI / 2 + (p * TAU) / 3;
          (a.beginPath(),
            a.moveTo(c + cos(d) * f * 1.1, h + sin(d) * f * 1.1),
            a.lineTo(c + cos(d + 0.62) * f * 0.62, h + sin(d + 0.62) * f * 0.62),
            a.lineTo(c, h),
            a.lineTo(c + cos(d - 0.62) * f * 0.62, h + sin(d - 0.62) * f * 0.62),
            a.fill());
        }
      else (a.beginPath(), a.arc(c, h, f, 0, 7), a.arc(c, h, f * 0.72, 0, 7, !0), a.fill(), a.fillRect(c - f * 0.8, h - 7, f * 1.6, 14));
      for (let p = 0; p < 3; p++) ((a.fillStyle = n + "d0"), a.fillRect(c - u * 0.09, l * (0.46 + p * 0.12), u * 0.18, l * 0.08));
      (streaksV(a, t, u, l, 44, r + "40", 90, 4, 0.05), streaksV(a, t, u, l, 20, o + "40", 80, 3, 0.05));
      for (let p = 0; p < 9; p++)
        ((a.fillStyle = r + "cc"),
          a.beginPath(),
          a.ellipse(t() * u, l * rand(t, 0.5, 1), rand(t, 2, 7), rand(t, 4, 16), rand(t, -0.4, 0.4), 0, 7),
          a.fill());
      fillAll(a, u, l, lgrad(a, 0, l * 0.6, 0, l, 0, r + "00", 1, r + "b0"));
    }),
  roofTex = (i, t, { c: e = "#4a5688", hi: n = "#8f9fd0", dk: s = "#1c2450" } = {}) =>
    i.add(300, 300, (r, o, a) => {
      fillAll(r, o, a, e);
      let u = 10;
      for (let l = 0; l < u; l++) {
        let c = (l * o) / u;
        (fillAll(r, 0, 0, e),
          (r.fillStyle = lgrad(r, c, 0, c + o / u, 0, 0, s, 0.16, e, 0.4, n, 0.62, e, 1, s)),
          r.fillRect(c, -6, o / u + 1, a + 12));
      }
      for (let l = 0; l < 12; l++) {
        let c = (l * a) / 12;
        ((r.fillStyle = s + "b0"), r.fillRect(-6, c, o + 12, 3.4), (r.fillStyle = n + "58"), r.fillRect(-6, c + 3.4, o + 12, 2.4));
      }
      streaksV(r, t, o, a, 30, s + "30", 40, 5);
    }),
  glowTex = (i, t = "#fff2b8", e = "#ffb04a") =>
    i.add(80, 80, (n, s, r) => {
      (fillAll(n, s, r, "#fff"), (n.fillStyle = n.createRadialGradient(s / 2, r * 0.6, 4, s / 2, r * 0.6, s * 0.75)));
      let o = n.createRadialGradient(s / 2, r * 0.6, 4, s / 2, r * 0.6, s * 0.75);
      (o.addColorStop(0, t), o.addColorStop(1, e), fillAll(n, s, r, o));
    });
var Vw = (i) => {
  let t = hypot(i[0], i[1], i[2]) || 1;
  return [i[0] / t, i[1] / t, i[2] / t];
};
function Ww(i, t = 11, e = 0.72) {
  let n = [];
  for (let o = 0; o < t; o++) {
    let a = ((o + i() * 0.8) / t) * TAU * 2.4,
      u = -0.5 + 1.5 * i(),
      l = Vw([sin(a), u * 0.9, cos(a)]);
    n.push([...l, e + i() * 0.26]);
  }
  n.push([0.1 * (i() - 0.5), 1, 0.1 * (i() - 0.5), e + i() * 0.2]);
  let s = i() * 9,
    r = (o, a, u) => {
      let l = 1.15,
        c = 1.3;
      for (let h of n) {
        let f = o * h[0] + a * h[1] + u * h[2];
        if (f > 0.06) {
          let p = h[3] / f;
          p < l ? ((c = l), (l = p)) : p < c && (c = p);
        }
      }
      return [l, c];
    };
  return [
    (o, a, u) => {
      let [l, c] = r(o, a, u),
        h = 0.045;
      return l - h * Math.exp(-(c - l) / h) + 0.014 * sin(o * 13 + s) * sin(a * 11 + s * 2) * cos(u * 12);
    },
    (o, a, u) => {
      let [l, c] = r(o, a, u);
      return clamp(1 - (c - l) / 0.09);
    },
  ];
}
function rock(i, t, e, n, s, r, o, a, u = {}) {
  let [l, c] = Ww(t, u.k || 11),
    h = t() * TAU,
    f = r * (0.75 + t() * 0.45),
    p = cos(h),
    d = sin(h),
    v = u.n || 12,
    m = u.m || 18,
    g = t(),
    _ = u.lean || 0;
  return i.surf(
    m,
    v,
    (b, S) => {
      let M = b * TAU,
        y = (1 - S) * PI,
        x = sin(y) * sin(M),
        A = cos(y),
        E = sin(y) * cos(M),
        w = l(x, A, E),
        T = x * r * w,
        R = E * f * w;
      return [e + T * p - R * d + _ * (A + 1) * r * 0.3, n + A * r * o * w, s + T * d + R * p];
    },
    {
      wrap: !0,
      r: a,
      uv: (b, S) => [abs(((b + g) % 1) * 2 - 1), u.uv ? u.uv(S) : 1 - (0.12 + S * 0.86)],
      b: (b, S) => {
        let M = b * TAU,
          y = (1 - S) * PI;
        return 0.22 * c(sin(y) * sin(M), cos(y), sin(y) * cos(M)) + (u.b || 0);
      },
      ...u.f,
    },
  );
}
function beam(i, t, e, n, s = {}) {
  let { up: r = [0, 1, 0], k: o = 0.2, m: a = 16, uv: u } = s,
    l = t.length - 1,
    c = frames2(t, r),
    h = [[0, 0], [0, 1], ...t.map((d, v) => [v, 1]), [l, 1], [l, 0]],
    f = h.length - 1,
    p = (d, v) => (typeof d == "function" ? d(v) : d);
  return i.surf(
    a,
    f,
    (d, v) => {
      let [m, g] = h[Math.round(v * f)],
        _ = t[m],
        b = c[m],
        S = d * TAU,
        M = Cn(cos(S), o) * p(e, m / l) * g,
        y = Cn(sin(S), o) * p(n, m / l) * g;
      return [0, 1, 2].map((x) => _[x] + b[x] * M + b[x + 3] * y);
    },
    {
      wrap: !0,
      uv:
        u ||
        ((d, v) => {
          let [m] = h[Math.round(v * f)];
          return [abs(((d + 0.875) % 1) * 2 - 1), m / l];
        }),
      ...s,
    },
  );
}
function lathe(i, t, e, n, s, r = {}) {
  let o = s.length - 1,
    a = r.m || 16,
    u = r.a0 || 0,
    l = [0];
  for (let h = 1; h <= o; h++) l[h] = l[h - 1] + hypot(s[h][0] - s[h - 1][0], s[h][1] - s[h - 1][1]);
  let c = r.kx || 1;
  return i.surf(
    a,
    o,
    (h, f) => {
      let p = h * TAU + u,
        [d, v] = s[Math.round(f * o)];
      return [t + sin(p) * d, e + v, n + cos(p) * d];
    },
    { wrap: !0, uv: (h, f) => [abs(((h * c) % 1) * 2 - 1), 1 - l[Math.round(f * o)] / l[o]], ...r },
  );
}
var sag = (i, t, e, n = 24) => {
  let s = [];
  for (let r = 0; r <= n; r++) {
    let o = r / n;
    s.push([lerp(i[0], t[0], o), lerp(i[1], t[1], o) - e * 4 * o * (1 - o), lerp(i[2], t[2], o)]);
  }
  return s;
};
function ropeTwist(i, t, e, n, s = {}) {
  let r = n * 7,
    o = spline(t, r),
    a = frames2(o, [0, 1, 0]),
    u = (c) => (typeof e == "function" ? e(c) : e),
    l = s.k || 3;
  for (let c = 0; c < l; c++) {
    let h = o.map((f, p) => {
      let d = p / r,
        v = d * n * TAU + (c / l) * TAU,
        m = u(d) * 0.58,
        g = a[p];
      return [0, 1, 2].map((_) => f[_] + g[_] * cos(v) * m + g[_ + 3] * sin(v) * m);
    });
    i.tube(
      h,
      (f) => {
        let p = u(f) * 0.62;
        return [p, p];
      },
      { n: r, m: 8, uv: (f, p) => [0.5 + 0.5 * cos(f * TAU), abs(((p * n * 1.5) % 2) - 1)], ...s },
    );
  }
}
function shide(i, t, e, n, s, r, o = {}) {
  let a = cos(r),
    u = sin(r),
    l = 0;
  for (let c = 0; c < 4; c++) {
    let h = e - c * 0.62 * s,
      f = 0.5 * s,
      p = (c % 2 ? 1 : -1) * 0.05 * s,
      d = l - f / 2,
      v = 0.16 * s;
    (i.surf(
      2,
      2,
      (m, g) => {
        let _ = d + m * f + g * v,
          b = h - g * 0.74 * s,
          S = p + sin(g * PI) * 0.04 * s;
        return [t + _ * a + S * u, b, n - _ * u + S * a];
      },
      { flip: !0, ...o },
    ),
      i.surf(
        2,
        2,
        (m, g) => {
          let _ = d + m * f + g * v,
            b = h - g * 0.74 * s,
            S = p + sin(g * PI) * 0.04 * s - 0.03 * s;
          return [t + _ * a + S * u, b, n - _ * u + S * a];
        },
        o,
      ),
      (l += (c % 2 ? -0.22 : 0.42) * s));
  }
}
var tassel = (i, t, e, n, s, r = {}) =>
  lathe(
    i,
    t,
    e,
    n,
    [
      [0, -1.5 * s],
      [0.34 * s, -1.5 * s],
      [0.36 * s, -1.42 * s],
      [0.27 * s, -0.8 * s],
      [0.16 * s, -0.34 * s],
      [0.2 * s, -0.24 * s],
      [0.13 * s, -0.08 * s],
      [0.1 * s, 0.1 * s],
    ],
    { m: 12, ...r },
  );
function torii(i, t, e, n, s, r = {}) {
  let o = r.lo ?? -0.4,
    a = "#3a1020",
    u = [0.62, 0.36, 0.5];
  for (let c of [-1, 1])
    (i.tube(
      [
        [c * t * 0.555, e * o, 0],
        [c * t * 0.53, e * 0.3, 0],
        [c * t * 0.5, e, 0],
      ],
      (h) => {
        let f = lerp(1.1, 0.9, h);
        return [n * f, n * f];
      },
      { r: s.red, ln: a, st: u, n: 14, m: 20, up: [0, 0, 1], uv: (h, f) => [0.5 + 0.5 * cos(h * TAU), 1 - f] },
    ),
      r.foot !== !1 &&
        lathe(
          i,
          c * t * 0.54,
          0,
          0,
          [
            [n * 1.5, -n * 0.5],
            [n * 1.5, n * 1.7],
            [n * 1.5, n * 1.7],
            [n * 1.24, n * 2],
            [n * 1.1, n * 2],
          ],
          { r: s.black, ln: "#120c1c", st: [0.5, 0.45, 0.7], m: 20 },
        ),
      lathe(
        i,
        c * t * 0.501,
        e - n * 0.3,
        0,
        [
          [n * 0.92, 0],
          [n * 1.32, n * 0.16],
          [n * 1.36, n * 0.5],
          [n * 1.36, n * 0.5],
          [0, n * 0.52],
        ],
        { r: s.black, ln: "#120c1c", st: [0.5, 0.45, 0.7], m: 20 },
      ));
  let l = (c, h, f, p, d = 14) => {
    let v = [];
    for (let m = 0; m <= d; m++) {
      let g = (m / d) * 2 - 1;
      v.push([g * h, c + p * abs(g) ** 2.6, f]);
    }
    return v;
  };
  beam(
    i,
    [
      [-t * 0.68, e * 0.74, 0],
      [0, e * 0.74, 0],
      [t * 0.68, e * 0.74, 0],
    ],
    n * 0.5,
    n * 0.86,
    { r: s.red, ln: a, st: u, uv: (c, h) => [abs(((c + 0.875) % 1) * 2 - 1), 0.05 + h * 0.4] },
  );
  for (let c of [-1, 1])
    beam(
      i,
      [
        [c * t * 0.42, e * 0.74 + n * 1.05, 0],
        [c * t * 0.36, e * 0.74 + n * 0.95, 0],
      ],
      n * 0.4,
      n * 0.2,
      { r: s.black, ln: "#120c1c", st: [0.5, 0.45, 0.7] },
    );
  (beam(i, l(e + n * 1, t * 0.84, 0, n * 1.1), n * 0.72, n * 0.62, {
    r: s.red,
    ln: a,
    st: u,
    uv: (c, h) => [abs(((c + 0.875) % 1) * 2 - 1), 0.1 + h * 0.5],
  }),
    beam(i, l(e + n * 2.05, t * 0.92, 0, n * 1.5), n * 1.05, n * 0.5, { r: s.black, ln: "#120c1c", st: [0.5, 0.45, 0.7] }),
    beam(i, l(e + n * 2.62, t * 0.945, 0, n * 1.66), n * 1.3, n * 0.16, { r: s.black, ln: "#120c1c", st: [0.5, 0.45, 0.7], b: 0.3 }));
  for (let c of [-1, 1])
    beam(
      i,
      [
        [c * t * 0.918, e + n * 3.35, 0],
        [c * t * 0.95, e + n * 3.62, 0],
      ],
      n * 1.12,
      n * 0.52,
      { r: s.gold, ln: "#5a3410", st: [0.8, 0.5, 0.4], g: -1 },
    );
  beam(
    i,
    [
      [0, e * 0.74 + n * 0.8, 0],
      [0, e + n * 0.5, 0],
    ],
    n * 0.86,
    n * 0.4,
    { up: [0, 0, 1], r: s.black, ln: "#120c1c", st: [0.5, 0.45, 0.7] },
  );
  for (let c of [-1, 1])
    beam(
      i,
      [
        [0, e * 0.74 + n * 1.1, c * n * 0.44],
        [0, e + n * 0.28, c * n * 0.44],
      ],
      n * 0.6,
      n * 0.05,
      { up: [0, 0, 1], r: s.gold, ln: "#5a3410", st: [0.8, 0.5, 0.4], g: -1 },
    );
}
var qw = [
  [0, -0.2],
  [0.7, -0.14],
  [1, 0],
  [0.85, 0.5],
  [0.5, 0.86],
  [0, 1],
];
function pine(i, t, e, n, s, r, o, a = 0.4, u = t() * TAU) {
  let l = cos(u),
    c = sin(u),
    h = (d, v, m = 0) => [e + (d * l - m * c) * r, n + v * r, s + (d * c + m * l) * r],
    f = [h(0, -0.2), h(0.1 * a, 0.6), h(0.7 * a, 1.3), h(0.5 * a, 2.1), h(1.1 * a, 2.9), h(1.3 * a, 3.4)];
  i.tube(
    f,
    [
      [0.2 * r, 0.2 * r],
      [0.15 * r, 0.15 * r],
      [0.12 * r, 0.12 * r],
      [0.09 * r, 0.09 * r],
      [0.03 * r, 0.03 * r],
    ],
    { r: o.bark, ln: "#24141f", st: [0.5, 0.4, 0.6], n: 12, m: 9 },
  );
  let p = [
    [1.35 * a, 3.45, 0, 0.72],
    [0.2 * a, 2.75, 0.4, 0.8],
    [1.8 * a, 2.6, -0.3, 0.86],
    [-0.5, 2.05, -0.2, 0.84],
    [1.3, 1.75, 0.35, 0.95],
    [-0.65, 1.35, 0.45, 0.62],
  ];
  for (let [d, v, m, g] of p) {
    let _ = h(d, v, m),
      b = min(4, (v / 0.72) | 0);
    i.tube(
      [f[b], [(f[b][0] + _[0]) / 2, (f[b][1] + _[1]) / 2 + 0.08 * r, (f[b][2] + _[2]) / 2], _],
      [
        [0.06 * r, 0.06 * r],
        [0.03 * r, 0.03 * r],
      ],
      { r: o.bark, ln: "#24141f", st: [0.5, 0.4, 0.6], n: 4, m: 6 },
    );
    let S = t() * 9,
      M = g * r * 0.95,
      y = g * r * 0.72,
      x = rng(Math.floor(S * 1e5) + 7),
      A = r > 1.3,
      E = (w, T, R, C, P) => {
        let z = M * C,
          L = 0.36 * r * g * (0.35 + 0.65 * C) * (o.fat || 1),
          I = y * C,
          N = x() * TAU,
          D = x() * 9;
        i.surf(
          P * 2,
          5,
          (B, H) => {
            let W = Math.round(H * 5),
              Q = Math.round(B * P * 2),
              V = B * TAU + N,
              Y = Q % 2 ? 1 : 0,
              [st, bt] = qw[W],
              vt = st * (1 + 0.06 * sin(V * 3 + D) + (W === 2 ? 0.17 * Y : W === 3 ? 0.07 * Y : 0));
            return [_[0] + w * M + sin(V) * z * vt, _[1] + T * r * g + bt * L - (W === 2 ? 0.13 * Y * L : 0), _[2] + R * y + cos(V) * I * vt];
          },
          {
            wrap: !0,
            r: o.pine,
            ln: o.pln || "#10262e",
            st: o.pst || [0.42, 0.5, 0.72],
            lw: A ? 0.8 : 0.7,
            uv: (B, H) => [abs(((B * 2) % 1) * 2 - 1), [1, 1, 0.99, 0.62, 0.3, 0.02][Math.round(H * 5)]],
            b: (B, H) => (H < 0.3 ? -0.7 : 0),
            nrm: (B, H, W, Q) => {
              if (Q < 0.3) return H;
              let V = [(B[0] - _[0] - w * M) / z, ((B[1] - _[1] - T * r * g) / L) * 1.5 + 0.35, (B[2] - _[2] - R * y) / I],
                Y = Math.hypot(...V) || 1;
              return [0, 1, 2].map((st) => lerp(H[st], V[st] / Y, 0.85));
            },
          },
        );
      };
    if ((E(0, 0, 0, 1, A ? 17 : 12), A))
      for (let w = 0; w < 4; w++) {
        let T = S + ((w + x() * 0.5) / 4) * TAU;
        E(sin(T) * 0.56, 0.05 + 0.05 * x(), cos(T) * 0.56, 0.5 + x() * 0.14, 10);
      }
    E((x() - 0.5) * 0.3, A ? 0.2 : 0.14, (x() - 0.5) * 0.3, 0.56, A ? 11 : 9);
  }
}
function q5(i, t, e, n, s, r = [0.6, 0.42, 0.55], o = 0.62) {
  let a = new Mesh(
    i,
    new ShaderMaterial({
      uniforms: { map: { value: t }, uT: s, uC: { value: vec(...r) }, uA: { value: o } },
      transparent: !0,
      depthWrite: !1,
      side: DoubleSide,
      vertexShader:
        "uniform float uT; varying vec2 v; varying vec3 w; void main(){ v = uv; vec4 p = modelMatrix * vec4(position, 1.0); w = p.xyz; float d = max(0.0, -w.y); p.x += (sin(w.y * 3.1 + uT * 2.3) * 0.16 + sin(w.y * 7.3 - uT * 3.1) * 0.09) * min(1.0, d * 0.3); gl_Position = projectionMatrix * viewMatrix * p; }",
      fragmentShader: `uniform sampler2D map; uniform float uT, uA; uniform vec3 uC; varying vec2 v; varying vec3 w; void main(){ if (w.y > ${n.toFixed(2)}) discard; float d = ${n.toFixed(2)} - w.y; float s = sin(w.y * 13.0 + sin(w.x * 2.6 + uT * 1.7) * 1.1 + sin(w.x * 0.7 - uT) * 2.0 + uT * 2.4) * 0.5 + 0.5; float a = uA * smoothstep(12.0, 0.5, d) * mix(1.0, smoothstep(0.05, 0.9, s), smoothstep(0.1, 2.5, d)); gl_FragColor = vec4(texture2D(map, v).rgb * uC, a);
#include <colorspace_fragment>
}`,
    }),
  );
  ((a.renderOrder = -4), (a.frustumCulled = !1));
  let u = new Group();
  return ((u.scale.y = -1), (u.position.y = 2 * (n - e.position.y)), u.add(a), e.add(u), a);
}
