var vec = (i = 0, t = 0, e = 0) => new Vector3(i, t, e),
  sr = vec(),
  ma = vec(),
  Ms = vec(),
  yx = new Matrix4(),
  AR = new Euler();
function spline(i, t) {
  let e = [],
    n = i.length - 1;
  for (let s = 0; s <= t; s++) {
    let r = (s / t) * n,
      o = min(n - 1, floor(r)),
      a = r - o,
      u = i[max(0, o - 1)],
      l = i[o],
      c = i[o + 1],
      h = i[min(n, o + 2)];
    e.push(
      [0, 1, 2].map(
        (f) =>
          0.5 * (2 * l[f] + (c[f] - u[f]) * a + (2 * u[f] - 5 * l[f] + 4 * c[f] - h[f]) * a * a + (3 * l[f] - u[f] - 3 * c[f] + h[f]) * a * a * a),
      ),
    );
  }
  return e;
}
function frames(i, t, e = []) {
  let n = 0,
    s = 0,
    r = 0,
    o = i.length - 1;
  for (let a = 0; a <= o; a++) {
    let u = i[max(0, a - 1)],
      l = i[min(o, a + 1)];
    (sr.set(l[0] - u[0], l[1] - u[1], l[2] - u[2]),
      sr.lengthSq() < 1e-12 && sr.set(0, -1, 0),
      sr.normalize(),
      a
        ? (Ms.set(n, s, r), Ms.addScaledVector(sr, -Ms.dot(sr)), Ms.lengthSq() < 1e-8 && Ms.set(1, 0, 0), Ms.normalize())
        : (ma.set(...t), Ms.crossVectors(sr, ma), Ms.lengthSq() < 1e-6 && (ma.set(1, 0, 0.01), Ms.crossVectors(sr, ma)), Ms.normalize()),
      (n = Ms.x),
      (s = Ms.y),
      (r = Ms.z),
      ma.crossVectors(Ms, sr));
    let c = e[a] || (e[a] = new Float32Array(9));
    ((c[0] = -n), (c[1] = -s), (c[2] = -r), (c[3] = -ma.x), (c[4] = -ma.y), (c[5] = -ma.z), (c[6] = sr.x), (c[7] = sr.y), (c[8] = sr.z));
  }
  return e;
}
var wm = new $a(new Uint8Array([120, 120, 120, 255, 176, 176, 176, 255, 246, 246, 246, 255, 255, 255, 255, 255]), 4, 1);
wm.minFilter = wm.magFilter = Oi;
wm.needsUpdate = !0;
var Od = () => ({
  uFlash: { value: 0 },
  uFlashC: { value: new Color("#ffffff") },
  uFade: { value: 1 },
  uEm: { value: 1 },
  uRim: { value: new Color("#8fb4ff") },
  uRimK: { value: 0.5 },
  uLine: { value: 0.012 },
  uTint: { value: new Color("#000000") },
  uNear: { value: 0 },
  uMk: { value: 1 },
  uDis: { value: 0 },
  uDisC: { value: new Color("#4aa4ff") },
});
var node = (i, t = 0, e = 0, n = 0) => {
    let s = new Group();
    return (s.position.set(t, e, n), (s.rotation.order = "YXZ"), i && i.add(s), s);
  },
  REST = { __rest: 1 },
  KS = {
    o: (i) => 1 - pow(1 - i, 3),
    i: (i) => i * i * i,
    l: (i) => i,
    s: smooth,
    b: (i) => 1 + (1.9 + 1) * pow(i - 1, 3) + 1.9 * pow(i - 1, 2),
    q: (i) => 1 - pow(1 - i, 5),
  };
function keys(i, t) {
  let e = i;
  return t.map(([n, s, r]) => ((e = s.__rest ? { ...i } : { ...e, ...s }), [n, e, KS[r || "s"]]));
}
function sample(i, t, e) {
  let n = 0;
  for (; n < t.length - 1 && t[n + 1][0] <= e;) n++;
  let s = t[n],
    r = t[min(n + 1, t.length - 1)];
  if (s === r || e <= s[0]) return setPose(i, s[1]);
  let o = r[2](clamp((e - s[0]) / (r[0] - s[0])));
  for (let a in s[1]) {
    let u = s[1][a],
      l = r[1][a];
    if (typeof u == "number") i[a] = lerp(u, l, o);
    else {
      let c = i[a] || (i[a] = []);
      for (let h = 0; h < u.length; h++) c[h] = lerp(u[h], l[h], o);
    }
  }
  return i;
}
var setPose = (i, t) => {
    for (let e in t)
      if (typeof t[e] == "number") i[e] = t[e];
      else {
        let n = i[e] || (i[e] = []);
        for (let s = 0; s < t[e].length; s++) n[s] = t[e][s];
      }
    return i;
  },
  mixPose = (i, t, e) => {
    for (let n in t)
      if (typeof t[n] == "number") i[n] = lerp(i[n] ?? t[n], t[n], e);
      else {
        let s = i[n] || (i[n] = t[n].slice());
        for (let r = 0; r < t[n].length; r++) s[r] = lerp(s[r], t[n][r], e);
      }
    return i;
  },
  u0 = vec(),
  Gu = vec(),
  CR = vec();
function ik2(i, t, e, n, s, r = vec()) {
  u0.subVectors(t, i);
  let o = u0.length() || 1e-4,
    a = min(o, (e + n) * 0.999);
  (u0.divideScalar(o), o > a && t.copy(i).addScaledVector(u0, a), (o = max(a, abs(e - n) + 0.01)));
  let u = (e * e - n * n + o * o) / (2 * o),
    l = sqrt(max(0, e * e - u * u));
  return (
    Gu.copy(s).addScaledVector(u0, -s.dot(u0)),
    Gu.lengthSq() < 1e-6 && Gu.set(0, 0, 1),
    Gu.normalize(),
    r.copy(i).addScaledVector(u0, u).addScaledVector(Gu, l)
  );
}
var _x = vec(),
  h0 = vec(),
  ql = vec();
function aimBone(i, t, e, n) {
  (i.position.copy(t),
    h0.subVectors(t, e).normalize(),
    ql.copy(n).addScaledVector(h0, -n.dot(h0)),
    ql.lengthSq() < 1e-6 && ql.set(1, 0, 0).addScaledVector(h0, -h0.x),
    ql.normalize(),
    _x.crossVectors(h0, ql),
    yx.makeBasis(_x, h0, ql),
    i.quaternion.setFromRotationMatrix(yx));
}
var Vu = (i) => (i < 0 ? 0 : i > 1 ? 1 : i);
var Sx = new Map();
