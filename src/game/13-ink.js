var Ir = 14,
  Yu = `attribute vec3 on, lc, st; attribute vec4 aux; attribute float rg; uniform vec4 uSw; uniform vec2 uWv; uniform float uTm;
#ifdef PUSH
attribute float sp; uniform vec4 uCA[2], uCB[2], uCS, uCE; /* 腕ふたつと、袴のまるみ(腰から裾) */
#endif
#ifdef BEND
uniform vec3 uBd;
#endif
#ifdef SPINE
attribute float sp; uniform vec3 uSP[${Ir}], uSX[${Ir}], uSY[${Ir}]; uniform float uSL;
#endif
void kDef(inout vec3 p, inout vec3 n) {
#ifdef SPINE
  float f = clamp(sp, 0.0, 1.0) * ${(Ir - 1).toFixed(1)}; int i = int(min(floor(f), ${(Ir - 2).toFixed(1)})); float k = f - float(i); vec3 c = mix(uSP[i], uSP[i + 1], k), x = normalize(mix(uSX[i], uSX[i + 1], k)), y = normalize(mix(uSY[i], uSY[i + 1], k)), t = cross(x, y);
  p = c + x * p.x + y * p.y + t * (p.z + (max(0.0, sp - 1.0) + min(0.0, sp)) * uSL); n = x * n.x + y * n.y + t * n.z;
#else
  float w = aux.w; if (w != 0.0) { vec3 q = p; p += uSw.xyz * w; float l = length(q.xz); p.xz += q.xz / max(l, 0.01) * uSw.w * w; p.x += sin(uTm * 2.1 + q.x * 0.35 + q.z * 0.2 + w * 3.0) * uWv.x * w; p.z += sin(uTm * 1.7 + q.x * 0.25 - q.z * 0.3 + w * 3.0) * uWv.y * w; }
#ifdef BEND
  { float h = length(uBd.xy); if (h > 0.01) { float t = clamp(-p.y / uBd.z, 0.0, 1.0), s = 4.0 * h * (1.0 - 2.0 * t) / uBd.z, c = 1.0 / sqrt(1.0 + s * s); vec2 b = uBd.xy / h; float o = dot(p.xz, b), nb = dot(n.xz, b); p.xz += b * (o * (c - 1.0) + h * 4.0 * t * (1.0 - t)); p.y += o * s * c; n.xz += b * (nb * (c - 1.0) - n.y * s * c); n.y = nb * s * c + n.y * c; } }
#endif
#ifdef PUSH
  if (sp != 0.0) for (int i = 0; i < 2; i++) { vec3 a = uCA[i].xyz, d = uCB[i].xyz - a; float dd = dot(d, d), h = dot(p - a, d) / dd, R = mix(uCA[i].w, uCB[i].w, clamp(h, 0.0, 1.0)) * smoothstep(-0.15, 0.3, h) * smoothstep(1.6, 1.12, h) * (sp > 0.0 ? 0.62 : 1.0); if (R > 0.01) { vec3 r = p - a - d * h, e = vec3(sign(a.x) * 0.4, 0.0, sign(sp)); e = normalize(e - d * dot(e, d) / dd); float z = dot(r, e), x2 = dot(r, r) - z * z; if (x2 < R * R) { float t = (max(0.0, sqrt(R * R - x2) - max(z, 0.0)) + max(0.0, -z) * smoothstep(1.0, 0.45, sqrt(x2) / R)) * smoothstep(4.6, 1.6, -z); p += e * abs(sp) * 2.7 * (1.0 - exp(-t / 2.7)); } } }
  if (sp < 0.0 && uCE.w > 0.0) { vec3 a = uCS.xyz, d = uCE.xyz - a; float dd = dot(d, d), h = dot(p - a, d) / dd, q = max(0.0, h - 0.98); vec3 e = normalize(vec3(0.0, 0.0, -1.0) + d * d.z / dd); p += (e * 0.55 - d / sqrt(dd) * 0.8) * q * sqrt(dd) * smoothstep(0.0, 0.3, -sp); h -= q * 0.8; /* 裾より下がった毛先は、うしろへ流して持ち上げる */ float R = mix(uCS.w, uCE.w, clamp(h, 0.0, 1.1)) * smoothstep(-0.12, 0.12, h); if (R > 0.01) { vec3 r = p - a - d * h; float z = dot(r, e), x2 = dot(r, r) - z * z, t = sqrt(max(0.0, R * R - x2)) - z; if (t > 0.0 && z > -R) p += (e * t + n * 0.16 * min(1.0, t)) * smoothstep(0.0, 0.45, -sp); } } // うしろ髪は袴の外へ出す
#endif
#endif
}`,
  $u =
    "float fd = min(uFade, uNear > 0.0 ? smoothstep(uNear * 0.62, uNear, vNr) : 1.0); if (fd < 0.999) { vec2 q = floor(mod(gl_FragCoord.xy, 4.0)); float b = mod(q.x * 7.0 + q.y * 5.0 + q.x * q.y * 3.0, 16.0) / 16.0 + 0.03; if (b > fd) discard; }",
  qd = `uniform float uDis; uniform vec3 uDisC; float h31(vec3 p){ p = fract(p * vec3(0.1031, 0.1130, 0.0973)); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y) * p.z); }
float vn3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(h31(i), h31(i + vec3(1,0,0)), f.x), mix(h31(i + vec3(0,1,0)), h31(i + vec3(1,1,0)), f.x), f.y), mix(mix(h31(i + vec3(0,0,1)), h31(i + vec3(1,0,1)), f.x), mix(h31(i + vec3(0,1,1)), h31(i + vec3(1,1,1)), f.x), f.y), f.z); }
float disN(vec3 w){ w += 31.0; return vn3(w * vec3(0.95, 0.7, 0.95)) * 0.56 + vn3(w * vec3(2.7, 1.9, 2.7) + 7.0) * 0.32 + vn3(w * vec3(7.0, 4.6, 7.0) + 3.0) * 0.12 + 0.06 - uDis * 1.02; }
vec3 disC(vec3 c, float e){ float a = fwidth(e) + 1e-4; c = mix(c, uDisC * (0.1 + dot(c, vec3(0.3, 0.5, 0.2))) * 1.25, smoothstep(0.16, 0.03, e) * 0.9); c = mix(c, uDisC * 0.12, smoothstep(0.036 + a, 0.036, e)); c = mix(c, uDisC * 1.05, smoothstep(0.028 + a, 0.028, e)); return mix(c, vec3(1.02, 1.1, 1.2), smoothstep(0.01 + a, 0.01, e)); }
`,
  zM = `#define TOON
uniform vec3 diffuse; uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
varying vec3 vNormal; varying vec3 vViewPosition; varying vec3 vSt; varying vec4 vAux; varying float vNr, vRg; varying vec4 vEnv;
uniform float uNear, uFlash, uFade, uRimK, uEm, uSunK, uMk; uniform vec3 uFlashC, uRim, uTint, uUp, uKey, uFP; uniform float uFK;
#include <shadowmap_pars_fragment>
${qd}
void main() { ${$u}
  float dsn = 1.0; if (uDis > 0.0) { dsn = disN(cameraPosition - (vec4(vViewPosition, 0.0) * viewMatrix).xyz); if (dsn < 0.0) discard; }
  vec3 alb = texture2D(map, vMapUv).rgb, N = normalize(vNormal), Vw = normalize(vViewPosition); if (!gl_FrontFacing) N = -N;
  vec3 L = normalize(uKey), sun = vec3(0.0, 0.7, -0.7), sT = vec3(1.0), aT = vec3(1.0); float env = 1.0, fl = 0.0;
#if NUM_DIR_LIGHTS > 0
  sun = directionalLights[0].direction; vec3 sc = directionalLights[0].color; sT = mix(vec3(1.0), sc / max(max(sc.r, sc.g), max(sc.b, 0.001)), 0.42); L = normalize(mix(L, sun, uSunK));
  #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0 && defined(SHADOWMAP_TYPE_PCF)
  { vec3 q = vEnv.xyz / vEnv.w; if (q.x > 0.0 && q.x < 1.0 && q.y > 0.0 && q.y < 1.0 && q.z < 1.0) { vec2 t = 2.2 / directionalLightShadows[0].shadowMapSize; env = 0.0; for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) env += texture(directionalShadowMap[0], vec3(q.xy + vec2(float(i), float(j)) * t, q.z)); env /= 9.0; } }
  #endif
#endif
#if NUM_HEMI_LIGHTS > 0
  vec3 hc = hemisphereLights[0].skyColor; float hm = max(max(hc.r, hc.g), max(hc.b, 0.001)); aT = mix(vec3(1.0), hc / hm, 0.4); fl = max(0.0, hm - 1.6);
#endif
  if (vSt.x > 1.01) { sT = mix(sT, vec3(1.0), 0.65); aT = mix(aT, vec3(1.0), 0.6); } // 肌(影の色の赤が 1 をこえるもの)は、場の光の色に染まりすぎない
  float d = dot(N, L) + vAux.y, lit = smoothstep(-0.05, 0.13, d) * mix(0.25, 1.0, env), dp = smoothstep(-0.75, -0.35, d + (env - 1.0) * 0.3);
  vec3 sh = alb * vSt * aT, c = mix(sh * mix(vSt, vec3(1.0), 0.45), sh, dp); c = mix(c, alb * sT, lit);
  c += alb * smoothstep(0.55, 1.0, d) * 0.05 * lit;
  if (vAux.z > 0.01) { vec3 up = normalize((viewMatrix * vec4(uUp, 0.0)).xyz), T = normalize(up - N * dot(up, N) + 1e-4), H = normalize(up + Vw * 1.55); /* 髪の輪: 細い弧に、房ごとの毛すじの長さがちがう歯。vRg = 房の番号*2 + 房の中の横の位置 */ float b = dot(T, H), li = floor(vRg * 0.5), x5 = (vRg - li * 2.0) * 4.0 + 0.5, hs = fract(sin(floor(x5) * 12.9898 + li * 78.233) * 43758.5453), tt = abs(fract(x5) - 0.5) * 2.0, aw = clamp(fwidth(b) * 0.8, 0.002, 0.03), tk = pow(max(0.0, 1.0 - tt), 0.8), e = -0.062 + (hs < 0.15 ? -0.1 : 0.025 + 0.15 * hs) * tk, e0 = -0.098 - 0.018 * tk * hs; float uu = clamp((b - e0) / max(e - e0, 0.02), 0.0, 1.0), m = smoothstep(e0 - max(aw, 0.02), e0 + max(aw, 0.02), b) * (1.0 - smoothstep(e - aw, e + aw, b)) * smoothstep(0.12, 0.3, dot(N, Vw)) * (1.0 - 0.72 * uu * uu); /* 上のふちはやわらかく、歯の先へ向けてうすれる */ c = mix(c, mix(vec3(1.0, 0.92, 0.66), vec3(1.0, 0.72, 0.38), smoothstep(-0.08, 0.2, b)) * mix(aT * 0.82, sT, lit), m * vAux.z * (0.36 + 0.42 * lit) * (1.0 - 0.3 * smoothstep(-0.05, 0.16, b))); }
  else if (vAux.z < -0.01) { vec3 H = normalize(L + Vw); float s = dot(N, H), m = -vAux.z; c = mix(c, mix(alb * 1.55 + 0.03, mix(alb, vec3(1.0, 0.97, 0.86), 0.5 + 0.4 * m), smoothstep(0.12, 0.45, m)) * sT, smoothstep(0.93 - 0.06 * m, 0.965 - 0.03 * m, s) * (0.15 + 0.75 * m)); if (m > 0.75) c = mix(c, vec3(1.0, 0.93, 0.62) * sT, smoothstep(0.1, 0.0, abs(dot(N, normalize(vec3(0.3, -0.72, 0.5))) - 0.86)) * 0.4); }
  float fr = 1.0 - saturate(dot(N, Vw)), back = saturate(dot(N, sun) * 1.1 + 0.25);
  c += uRim * uRimK * smoothstep(0.52, 0.86, fr) * back * mix(0.35, 1.0, env) * (0.35 + alb); c += uTint * alb;
#if NUM_POINT_LIGHTS > 0
  for (int i = 0; i < NUM_POINT_LIGHTS; i++) { IncidentLight q; getPointLightInfo(pointLights[i], -vViewPosition, q); c += q.color * (0.25 + 0.75 * saturate(dot(N, q.direction))) * alb * 0.32; }
#endif
  if (uFK > 0.0) { vec3 q = (viewMatrix * vec4(uFP, 1.0)).xyz + vViewPosition; float r2 = dot(q, q), nl = dot(N, q) / sqrt(r2 + 1e-4), k = uFK * (0.18 + 0.82 * smoothstep(-0.1, 0.7, nl)) / (1.0 + r2 * 4.0), lu = min(1.0, dot(c, vec3(0.3, 0.55, 0.15))); c = mix(c, c * vec3(0.7, 0.93, 1.16) + vec3(0.0, 0.02, 0.05), min(1.0, k * 0.8) * lu); c += vec3(0.16, 0.5, 1.25) * (alb * 0.8 + 0.08) * k * (1.0 - lu * 0.88); } /* 明るい所は青く染め、暗い所は照らす(白く飛ばさない) */
  if (vAux.y > 1.5) c = alb * (0.7 + 1.45 * uEm) * clamp(vAux.y - 2.0, 0.38, 1.0); else if (vAux.z > -0.3) c = min(c, vec3(0.995)); // 布や髪は光らせない
  c *= 1.0 + fl * 0.16; c = c * (1.0 + uFlash * 0.9) + uFlashC * uFlash * 0.3; if (uDis > 0.0) c = disC(c, dsn); gl_FragColor = vec4(c, uMk);
  #include <colorspace_fragment>
  #include <fog_fragment>
}`,
  inkUniforms = (i = {}) => {
    let t = Od();
    return (
      (t.uTm = { value: 0 }),
      (t.uUp = { value: vec(0, 1, 0) }),
      (t.uKey = { value: vec(...(i.key || [-0.42, 0.74, 0.52])) }),
      (t.uFP = { value: vec() }),
      (t.uFK = { value: 0 }),
      (t.uSunK = { value: i.sun ?? 0.22 }),
      i.rim && t.uRim.value.set(i.rim),
      i.rimK !== void 0 && (t.uRimK.value = i.rimK),
      i.line && (t.uLine.value = i.line),
      i.inner && (t.uIn = { value: vec(...i.inner) }),
      t
    );
  };
function inkMat(i, t, { spine: e = !1, k: n = 1, side: s, tm: r, push: o = !1, bend: a = !1 } = {}) {
  (i.uSunK || (i.uSunK = { value: 0.22 }), i.uIn || (i.uIn = { value: vec(0.36, 0.085, 0.012) }));
  let u = {
      uIL: { value: 0.8 },
      uBd: { value: vec(0, 0, 6) },
      uSw: { value: new Vector4() },
      uWv: { value: new Vector2(0.25, 0.25) },
      uTm: r || i.uTm,
      uSP: { value: Array.from({ length: Ir }, () => vec()) },
      uSX: { value: Array.from({ length: Ir }, () => vec(1, 0, 0)) },
      uSY: { value: Array.from({ length: Ir }, () => vec(0, 1, 0)) },
      uSL: { value: 20 },
      uCA: { value: [new Vector4(9, 9, 9, 0), new Vector4(9, 9, 9, 0)] },
      uCB: { value: [new Vector4(9, 19, 9, 0), new Vector4(9, 19, 9, 0)] },
      uCS: { value: new Vector4() },
      uCE: { value: new Vector4() },
    },
    l = e
      ? `#define SPINE
`
      : o
        ? `#define PUSH
`
        : a
          ? `#define BEND
`
          : "",
    c = e ? "s" : o ? "h" : a ? "b" : "n",
    h = new ToonMaterial(s ? { map: t, side: s } : { map: t });
  ((h.customProgramCacheKey = () => "ink" + c),
    (h.onBeforeCompile = (d) => {
      (Object.assign(d.uniforms, i, u),
        (d.vertexShader =
          l +
          d.vertexShader
            .replace(
              "#include <common>",
              `#include <common>
${Yu}
varying vec3 vSt; varying vec4 vAux; varying float vNr, vRg; varying vec4 vEnv;`,
            )
            .replace("#include <beginnormal_vertex>", "vec3 kp = position, objectNormal = normal; kDef(kp, objectNormal);")
            .replace("#include <begin_vertex>", "vec3 transformed = kp;")
            .replace(
              "#include <fog_vertex>",
              `#include <fog_vertex>
vSt = st; vAux = aux; vRg = rg; vNr = -mvPosition.z; vEnv = vec4(0.0, 0.0, 0.0, 1.0);
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
  vec4 wp0 = vec4(transformed, 1.0);
  #ifdef USE_INSTANCING
    wp0 = instanceMatrix * wp0;
  #endif
  vEnv = directionalShadowMatrix[0] * vec4((modelMatrix * wp0).xyz + normalize((vec4(directionalLights[0].direction, 0.0) * viewMatrix).xyz) * 2.4, 1.0);
#endif`,
            )
            .replace(
              "#include <common>",
              `#include <common>
#if NUM_DIR_LIGHTS > 0
struct DirectionalLight { vec3 direction; vec3 color; }; uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
#endif`,
            )),
        (d.fragmentShader = zM));
    }));
  let f = new ShaderMaterial({
      side: BackSide,
      uniforms: { ...i, ...u, uK: { value: n } },
      vertexShader: `${l}${Yu} uniform float uLine, uK, uIL; uniform vec3 uIn; varying vec3 vC, vWq; varying float vNr; void main() { vec3 q = position, n0 = on; kDef(q, n0);
#ifdef USE_INSTANCING
  q = (instanceMatrix * vec4(q, 1.0)).xyz; n0 = mat3(instanceMatrix) * n0;
#endif
  vec4 p = modelViewMatrix * vec4(q, 1.0); vec3 n = normalize(normalMatrix * n0); vNr = -p.z; vWq = cameraPosition + (vec4(p.xyz, 0.0) * viewMatrix).xyz; float d = clamp(-p.z, 2.0, 26.0), lw = abs(aux.x); vC = lc;
  if (aux.x < 0.0) { vec3 R = vec3(position.xy, 0.0), R0 = vec3(0.0);
#ifdef SPINE
    kDef(R0, R);
#else
    R = vec3(q.x, max(q.y, -1.0) * 0.85, q.z);
#endif
    float e = smoothstep(0.2, 0.52, abs(dot(normalize(normalMatrix * R), normalize(p.xyz)))); lw *= mix(1.15, uIL, e); vC = mix(lc, lc * 0.25 + uIn, e); }
  p.xyz += n * uLine * uK * lw * (0.3 + d * 0.105); p.z -= 0.01 * uK * min(lw, 1.0); gl_Position = projectionMatrix * p; }`,
      fragmentShader: `uniform float uNear, uFade, uFlash, uMk; uniform vec3 uFlashC; varying vec3 vC, vWq; varying float vNr; ${qd} void main() { ${$u} vec3 c = mix(vC, uFlashC, uFlash * 0.7); if (uDis > 0.0) { float e = disN(vWq); if (e < 0.0) discard; c = disC(c, e); } gl_FragColor = vec4(c, uMk);
#include <colorspace_fragment>
}`,
    }),
    p = new Cl({ depthPacking: J1 });
  return (
    (p.customProgramCacheKey = () => "inkd" + c),
    (p.onBeforeCompile = (d) => {
      (Object.assign(d.uniforms, u, { uDis: i.uDis, uDisC: i.uDisC }),
        (d.vertexShader =
          l +
          d.vertexShader
            .replace(
              "#include <common>",
              `#include <common>
${Yu}
varying vec3 vWq;`,
            )
            .replace(
              "#include <begin_vertex>",
              "vec3 transformed = position, kn = normal; kDef(transformed, kn); vWq = (modelMatrix * vec4(transformed, 1.0)).xyz;",
            )),
        (d.fragmentShader = d.fragmentShader
          .replace(
            "#include <common>",
            `#include <common>
varying vec3 vWq; ${qd}`,
          )
          .replace(
            "#include <map_fragment>",
            `#include <map_fragment>
if (uDis > 0.0 && disN(vWq) < 0.0) discard;`,
          )));
    }),
    { t: h, l: f, d: p, gu: u, df: l }
  );
}
var Vx = (i) =>
    new ShaderMaterial({
      depthFunc: xl,
      depthWrite: !1,
      side: DoubleSide,
      uniforms: i.gu,
      vertexShader: `${i.df}${Yu} void main() { vec3 q = position, n = normal; kDef(q, n); gl_Position = projectionMatrix * modelViewMatrix * vec4(q, 1.0); }`,
      fragmentShader: `void main(){ if (mod(floor(gl_FragCoord.x) + floor(gl_FragCoord.y), 2.0) < 0.5) discard; gl_FragColor = vec4(1.0, 0.62, 0.2, 1.0);
#include <colorspace_fragment>
}`,
    }),
  Wx = (i) => {
    let t = {};
    for (let e in i.gu) {
      let n = i.gu[e].value;
      t[e] = { value: Array.isArray(n) ? n.map((s) => s.clone()) : n && n.clone ? n.clone() : n };
    }
    return new ShaderMaterial({
      side: DoubleSide,
      uniforms: { ...t, uDis: { value: 0 }, uDisC: { value: new Color("#58b4ff") }, uK: { value: 1 } },
      vertexShader: `${i.df}${Yu} varying vec3 vN, vE, vWq; void main() { vec3 q = position, n = normal; kDef(q, n); vec4 w = modelMatrix * vec4(q, 1.0), m = viewMatrix * w; vWq = w.xyz; vN = mat3(viewMatrix) * (mat3(modelMatrix) * n); vE = -m.xyz; gl_Position = projectionMatrix * m; }`,
      fragmentShader: `uniform float uK; varying vec3 vN, vE, vWq; ${qd} void main(){ float e = disN(vWq); if (e < 0.0) discard; float s = abs(dot(normalize(vN), normalize(vE))), l = 0.5 + 0.5 * normalize(vN).y; vec3 c = mix(vec3(0.03, 0.13, 0.55), vec3(0.08, 0.34, 0.95), smoothstep(0.42, 0.5, l)); c = mix(vec3(0.42, 0.8, 1.05), c, smoothstep(0.34, 0.42, s)); gl_FragColor = vec4(disC(c * uK, e), 0.5);
#include <colorspace_fragment>
}`,
    });
  };
function addMesh(i, t, e, { shadow: n = !0, line: s = !0 } = {}) {
  let r = i.isBufferGeometry ? i : i.build(),
    o = new Mesh(r, t.t);
  if (((o.castShadow = n), (o.receiveShadow = !0), (o.customDepthMaterial = t.d), (o.frustumCulled = !1), (o.userData.ink = t), s)) {
    let a = new Mesh(r, t.l);
    ((a.frustumCulled = !1), o.add(a));
  }
  return (e && e.add(o), o);
}
var DynTube = class {
    constructor(t, e, n, { uv: s, ln: r = "#0c1c3a", st: o = [0.5, 0.5, 0.7], lw: a = 1, b: u = 0, g: l = 0 }) {
      ((this.n = t), (this.m = e));
      let c = e + 1,
        h = (t + 1) * c,
        f = (m, g) => {
          let _ = new Float32Array(h * m);
          for (let b = 0, S = 0; b <= t; b++)
            for (let M = 0; M <= e; M++, S++) {
              let y = g(b / t, (M / e) * TAU);
              for (let x = 0; x < m; x++) _[S * m + x] = m === 1 ? y : y[x];
            }
          return new Ei(_, m);
        },
        p = (this.g = new BufferGeometry()),
        d = [],
        v = Am(r);
      ((this.R = Array.from({ length: t + 1 }, (m, g) => n(g / t))), (this.P = new Float32Array(h * 3)), (this.N = new Float32Array(h * 3)));
      for (let m = 0; m < t; m++)
        for (let g = 0; g < e; g++) {
          let _ = m * c + g,
            b = _ + 1,
            S = _ + c;
          d.push(_, S, b, b, S, S + 1);
        }
      (p.setAttribute("position", (this.ap = new Ei(this.P, 3))),
        p.setAttribute("normal", (this.an = new Ei(this.N, 3))),
        p.setAttribute("on", this.an),
        p.setAttribute("uv", f(2, s)),
        p.setAttribute(
          "lc",
          f(3, () => v),
        ),
        p.setAttribute("st", f(3, typeof o == "function" ? o : () => o)),
        p.setAttribute(
          "aux",
          f(4, (m, g) => [Pr(a, m, g), Pr(u, m, g), Pr(l, m, g), 0]),
        ),
        p.setAttribute(
          "rg",
          f(1, () => 0),
        ),
        p.setAttribute(
          "sp",
          f(1, () => 0),
        ),
        p.setIndex(d),
        (this.C = Array.from({ length: c }, (m, g) => [cos((g / e) * TAU), sin((g / e) * TAU)])));
    }
    set(t, e) {
      let { n, m: s, R: r, P: o, N: a, C: u } = this;
      for (let l = 0, c = 0; l <= n; l++) {
        let h = e[l],
          f = t[l],
          [p, d] = r[l],
          v = t[max(0, l - 1)],
          m = t[min(n, l + 1)],
          g = (r[min(n, l + 1)][1] - r[max(0, l - 1)][1]) / (hypot(m[0] - v[0], m[1] - v[1], m[2] - v[2]) || 1);
        for (let _ = 0; _ <= s; _++, c += 3) {
          let [b, S] = u[_],
            M = b * p,
            y = S * d,
            x = b * d,
            A = S * p,
            E = hypot(x, A) || 1;
          ((x /= E), (A /= E));
          for (let w = 0; w < 3; w++) ((o[c + w] = f[w] + h[w] * M + h[w + 3] * y), (a[c + w] = h[w] * x + h[w + 3] * A - h[w + 6] * g));
        }
      }
      this.ap.needsUpdate = this.an.needsUpdate = !0;
    }
  },
  DynSheet = class {
    constructor(t, e, { uv: n, ln: s = "#12112e", st: r = [0.5, 0.5, 0.8], b: o = 0, g: a = 0 }) {
      ((this.nu = t), (this.nv = e));
      let u = t + 1,
        l = u * (e + 1),
        c = (d, v) => {
          let m = new Float32Array(l * d);
          for (let g = 0, _ = 0; g <= e; g++)
            for (let b = 0; b <= t; b++, _++) {
              let S = v(b / t, g / e);
              for (let M = 0; M < d; M++) m[_ * d + M] = d === 1 ? S : S[M];
            }
          return new Ei(m, d);
        },
        h = (this.g = new BufferGeometry()),
        f = [],
        p = Am(s);
      ((this.P = new Float32Array(l * 3)), (this.N = new Float32Array(l * 3)));
      for (let d = 0; d < e; d++)
        for (let v = 0; v < t; v++) {
          let m = d * u + v,
            g = m + 1,
            _ = m + u;
          f.push(m, g, _, g, _ + 1, _);
        }
      (h.setAttribute("position", (this.ap = new Ei(this.P, 3))),
        h.setAttribute("normal", (this.an = new Ei(this.N, 3))),
        h.setAttribute("on", this.an),
        h.setAttribute("uv", c(2, n)),
        h.setAttribute(
          "lc",
          c(3, () => p),
        ),
        h.setAttribute(
          "st",
          c(3, () => r),
        ),
        h.setAttribute(
          "aux",
          c(4, (d, v) => [0, Pr(o, d, v), Pr(a, d, v), 0]),
        ),
        h.setAttribute(
          "rg",
          c(1, () => 0),
        ),
        h.setAttribute(
          "sp",
          c(1, () => 0),
        ),
        h.setIndex(f));
    }
    set(t) {
      let { nu: e, nv: n, P: s, N: r } = this,
        o = e + 1;
      for (let a = 0, u = 0; a <= n; a++)
        for (let l = 0; l <= e; l++, u += 3) {
          let c = t(l / e, a / n);
          ((s[u] = c[0]), (s[u + 1] = c[1]), (s[u + 2] = c[2]));
        }
      for (let a = 0, u = 0; a <= n; a++)
        for (let l = 0; l <= e; l++, u += 3) {
          let c = u - (l ? 3 : 0),
            h = u + (l < e ? 3 : 0),
            f = u - (a ? o * 3 : 0),
            p = u + (a < n ? o * 3 : 0),
            d = s[h] - s[c],
            v = s[h + 1] - s[c + 1],
            m = s[h + 2] - s[c + 2],
            g = s[p] - s[f],
            _ = s[p + 1] - s[f + 1],
            b = s[p + 2] - s[f + 2],
            S = v * b - m * _,
            M = m * g - d * b,
            y = d * _ - v * g,
            x = hypot(S, M, y) || 1;
          ((r[u] = S / x), (r[u + 1] = M / x), (r[u + 2] = y / x));
        }
      this.ap.needsUpdate = this.an.needsUpdate = !0;
    }
  };
function addDyn(i, t, e, { line: n = !0 } = {}) {
  let s = new Mesh(i.g, t.t);
  if (((s.castShadow = s.receiveShadow = !0), (s.customDepthMaterial = t.d), (s.frustumCulled = !1), n)) {
    let r = new Mesh(i.g, t.l);
    ((r.frustumCulled = !1), s.add(r));
  }
  return (e.add(s), s);
}
var Hx = [],
  d0 = [];
function setSpine(i, t, e) {
  let n = t.length - 1;
  for (let r = 0; r < Ir; r++) {
    let o = (r / (Ir - 1)) * n,
      a = min(n - 1, o | 0),
      u = o - a,
      l = t[max(0, a - 1)],
      c = t[a],
      h = t[a + 1],
      f = t[min(n, a + 2)],
      p = d0[r] || (d0[r] = [0, 0, 0]);
    for (let d = 0; d < 3; d++)
      p[d] = 0.5 * (2 * c[d] + (h[d] - l[d]) * u + (2 * l[d] - 5 * c[d] + 4 * h[d] - f[d]) * u * u + (3 * c[d] - l[d] - 3 * h[d] + f[d]) * u * u * u);
  }
  frames2(d0, e, Hx);
  let s = 0;
  for (let r = 0; r < Ir; r++) {
    let o = Hx[r],
      a = d0[r];
    (i.gu.uSP.value[r].set(a[0], a[1], a[2]),
      i.gu.uSX.value[r].set(o[0], o[1], o[2]),
      i.gu.uSY.value[r].set(o[3], o[4], o[5]),
      r && (s += hypot(a[0] - d0[r - 1][0], a[1] - d0[r - 1][1], a[2] - d0[r - 1][2])));
  }
  i.gu.uSL.value = s;
}
var Xx = PI * 2,
  mix = (i, t, e) => i + (t - i) * e,
  lgrad = (i, t, e, n, s, ...r) => {
    let o = i.createLinearGradient(t, e, n, s);
    for (let a = 0; a < r.length; a += 2) o.addColorStop(r[a], r[a + 1]);
    return o;
  },
  fillAll = (i, t, e, n) => {
    ((i.fillStyle = n), i.fillRect(-6, -6, t + 12, e + 12));
  };
function Cm(i, t, e, n, s, r, o, a) {
  let u = -(o - e),
    l = r - t,
    c = hypot(u, l) || 1;
  ((u *= a / c), (l *= a / c), i.moveTo(t, e), i.quadraticCurveTo(n + u, s + l, r, o), i.quadraticCurveTo(n - u, s - l, t, e), i.closePath());
}
var strokes = (i, t, e) => {
    ((i.fillStyle = t), i.beginPath());
    for (let n of e) Cm(i, ...n);
    i.fill();
  },
  line = (i, t, e) => {
    ((i.strokeStyle = t), (i.lineWidth = e), (i.lineCap = i.lineJoin = "round"), i.stroke());
  };
var Yx = (i, t, e, n, s, r, o = 0) => {
    let a = (e + r) / 2;
    (i.moveTo(t - n / 2, e),
      i.quadraticCurveTo(mix(t, s, 0.4) - n * 0.22 + o, a, s, r),
      i.quadraticCurveTo(mix(t, s, 0.4) + n * 0.3 + o, a, t + n / 2, e),
      i.closePath());
  },
  Ku = (i, t, { d: e = "rgba(158,54,16,0.5)", l: n = "rgba(255,234,180,0.66)", side: s = 0.4, cel: r = 0, sd: o = 1 } = {}) =>
    i.add(170, 900, (a, u, l) => {
      let c = rng(o * 13 + 5);
      fillAll(a, u, l, lgrad(a, 0, 0, 0, l, ...t));
      let h = a.createLinearGradient(0, 0, u, 0);
      if (
        (h.addColorStop(0, "rgba(255,226,160,0.4)"),
        h.addColorStop(0.2, "rgba(255,226,160,0)"),
        h.addColorStop(0.62, "rgba(170,60,20,0)"),
        h.addColorStop(1, `rgba(170,60,20,${s})`),
        fillAll(a, u, l, h),
        r)
      ) {
        let v = [
          [0.1, 1.02],
          [0.2, 0.86],
          [0.34, 0.76],
          [0.42, 0.8],
          [0.5, 0.7],
          [0.62, 0.74],
          [0.7, 0.63],
          [0.82, 0.66],
          [0.92, 0.56],
          [1.01, 0.5],
        ];
        for (let [m, g] of [
          [0, r],
          [0.13, r * 0.8],
        ]) {
          (a.beginPath(), a.moveTo(u + 8, l * 0.08));
          for (let _ = 0; _ < v.length; _++) {
            let [b, S] = v[_],
              [M, y] = v[Math.max(0, _ - 1)];
            a.quadraticCurveTo(mix(y, S, 0.2) * u + m * u, mix(M, b, 0.6) * l, (S + m) * u, b * l);
          }
          (a.lineTo(u + 8, l + 8), a.closePath(), (a.fillStyle = `rgba(190,72,20,${g})`), a.fill());
        }
      }
      let f = (v, m) => (0.5 + (v - 0.5) * mix(1, 0.35, m * m)) * u,
        p = (v, m) =>
          strokes(
            a,
            v,
            m.map(([g, _, b, S, M = 0.03]) => [f(g, _), _ * l, f(g + M, (_ + b) / 2), (l * (_ + b)) / 2, f(g - M * 0.6, b), b * l, S]),
          ),
        d = () => (c() - 0.5) * 0.08;
      (p("rgba(196,78,22,0.17)", [
        [0.27 + d(), -0.1, 0.66 + d(), 24, 0.05],
        [0.68 + d(), 0.12, 1.04, 30, -0.05],
      ]),
        p("rgba(255,214,140,0.24)", [
          [0.13 + d(), 0.02, 0.8, 18],
          [0.47 + d(), 0.26, 1.06, 20, 0.05],
        ]),
        (a.fillStyle = e),
        a.beginPath());
      for (let [v, m, g, _] of [
        [0.36 + d(), 0.6 + d() * 1.4, 9, 0.06],
        [0.7 + d(), 0.8 + d(), 7, -0.04],
      ])
        Yx(a, f(v, 1), l * 1.02, g * 1.5, f(v + _, m), m * l, _ * 40);
      for (let [v, m, g, _] of [
        [0.2 + d(), 0.3 + d() * 1.6, 5.5, 0.02],
        [0.52 + d(), 0.17 + d(), 4.5, 0],
        [0.84, 0.36 + d() * 1.6, 7, -0.02],
      ])
        Yx(a, f(v, 0), -4, g, f(v + _, m), m * l, 0);
      (a.fill(),
        p(
          "rgba(150,54,18,0.34)",
          Array.from({ length: 4 }, () => {
            let v = 0.08 + c() * 0.5;
            return [0.12 + c() * 0.76, v, v + 0.16 + c() * 0.22, 1.7];
          }),
        ),
        p(n, [
          [0.17 + d(), 0.2, 0.5 + d(), 3.4],
          [0.56 + d(), 0.5 + d(), 0.8, 2.6],
        ]));
    }),
  UM = (i, t, e, n, s) =>
    i.add(64, 260, (r, o, a) => {
      fillAll(r, o, a, lgrad(r, 0, 0, 0, a, 0, t, 0.45, e, 1, n));
      let u = r.createLinearGradient(0, 0, o, 0);
      (u.addColorStop(0.5, s + "00"),
        u.addColorStop(1, s + "4a"),
        fillAll(r, o, a, u),
        strokes(r, s + "55", [[o * 0.74, a * 0.3, o * 0.7, a * 0.6, o * 0.56, a * 0.9, 2.2]]));
    }),
  OM = (i, t, e, n, s) => {
    (i.save(),
      i.translate(t, e),
      i.rotate(-0.45),
      i.beginPath(),
      i.arc(0, 0, n, 0.72, Xx - 0.72),
      i.arc(n * 0.5, 0, n * 0.708, Xx - 1.2, 1.2, !0),
      i.closePath(),
      (i.fillStyle = s),
      i.fill(),
      i.restore());
  };
