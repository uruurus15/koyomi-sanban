var ns = null,
  f3 = 0,
  Lc = null,
  d3 = null,
  N0 = !0,
  F0 = 0.55,
  Ap = 6,
  Dc = {},
  S2 = {},
  p3 = "ui";
try {
  let i = JSON.parse(localStorage.getItem("koyomi-boss.audio") || "null");
  i && ((N0 = i.on), (F0 = i.vol ?? F0), (Ap = i.mus ?? (i.on ? 6 : 0)));
} catch {}
function m3() {
  try {
    localStorage.setItem("koyomi-boss.audio", JSON.stringify({ on: N0, vol: F0, mus: Ap }));
  } catch {}
}
function vT(i) {
  let t = i | 0;
  return () => {
    t = (t + 1831565813) | 0;
    let e = Math.imul(t ^ (t >>> 15), t | 1);
    return ((e ^= e + Math.imul(e ^ (e >>> 7), e | 61)), (((e ^ (e >>> 14)) >>> 0) / 4294967296) * 2 - 1);
  };
}
function X(i) {
  return new Float32Array(Math.floor(i * 44100));
}
function Ut(i, t = 1, e = 1) {
  let n = vT(t);
  for (let s = 0; s < i.length; s++) i[s] += n() * e;
  return i;
}
function Ot(i, t, e, n = 3) {
  let s = t * 44100,
    r = i.length;
  for (let o = 0; o < r; o++) {
    let a = o < s ? o / s : Math.pow(Math.max(0, 1 - (o - s) / (e * 44100)), n);
    i[o] *= a;
  }
  return i;
}
function li(i, t) {
  let e = 1 - Math.exp((-2 * Math.PI * t) / 44100),
    n = 0;
  for (let s = 0; s < i.length; s++) ((n += (i[s] - n) * e), (i[s] = n));
  return i;
}
function ks(i, t) {
  let e = Math.exp((-2 * Math.PI * t) / 44100),
    n = 0,
    s = 0;
  for (let r = 0; r < i.length; r++) {
    let o = i[r];
    ((n = e * (n + o - s)), (s = o), (i[r] = n));
  }
  return i;
}
function We(i, t, e) {
  let n = (2 * Math.PI * t) / 44100,
    s = Math.sin(n) / (2 * e),
    r = 1 + s,
    o = s / r,
    a = -s / r,
    u = (-2 * Math.cos(n)) / r,
    l = (1 - s) / r,
    c = 0,
    h = 0,
    f = 0,
    p = 0;
  for (let d = 0; d < i.length; d++) {
    let v = i[d],
      m = o * v + a * h - u * f - l * p;
    ((h = c), (c = v), (p = f), (f = m), (i[d] = m));
  }
  return i;
}
function ci(i, t, e, n = 0, s = 0.2, r = 0) {
  let o = Math.floor(n * 44100);
  for (let a = o; a < i.length; a++) {
    let u = (a - o) / 44100;
    i[a] += Math.sin(2 * Math.PI * t * u + r) * e * Math.exp(-u / s) * Math.min(1, u * 2e3);
  }
  return i;
}
function It(i, t, e, n, s = 0, r = 0.3) {
  for (let [o, a, u] of e) ci(i, t * o, n * a, s, r * u);
  return i;
}
function Mt(i, t) {
  let e = 0;
  for (let n of i) e = Math.max(e, Math.abs(n));
  if (e > 0) for (let n = 0; n < i.length; n++) i[n] *= t / e;
  return xT(i);
}
function xT(i) {
  let t = Math.min(400, i.length >> 2);
  for (let e = 0; e < t; e++) i[i.length - 1 - e] *= e / t;
  return i;
}
function Vt(...i) {
  let t = Math.max(...i.map((n) => n.length)),
    e = new Float32Array(t);
  for (let n of i) for (let s = 0; s < n.length; s++) e[s] += n[s];
  return e;
}
var Se = [
    [1, 1, 1],
    [2.76, 0.45, 0.55],
    [5.4, 0.25, 0.3],
    [8.93, 0.12, 0.18],
  ],
  ur = [
    [1, 1, 1],
    [2.32, 0.7, 0.6],
    [4.25, 0.5, 0.4],
    [6.63, 0.3, 0.25],
  ],
  Sn = [
    [1, 1, 1],
    [2.57, 0.4, 0.4],
    [4.9, 0.15, 0.2],
  ],
  zc = [
    [1, 1, 1],
    [2.1, 0.6, 0.6],
    [3.6, 0.4, 0.4],
    [5.3, 0.2, 0.3],
  ];
function defSounds(i, t) {
  Dc[i] || (Dc[i] = { make: t, buf: {} });
}
function T2(i) {
  p3 = i;
  let t = Dc[i];
  if (!ns || !t || t.done) return;
  let e = Object.keys(t.make),
    n = 0,
    s = () => {
      let r = performance.now();
      for (; n < e.length && performance.now() - r < 6;) M2(t, e[n++]);
      n < e.length ? setTimeout(s, 8) : (t.done = !0);
    };
  s();
}
function M2(i, t) {
  if (i.buf[t] || !i.make[t]) return i.buf[t];
  let e = i.make[t](),
    n = ns.createBuffer(1, e.length, 44100);
  return (n.getChannelData(0).set(e), (i.buf[t] = n));
}
function bT(i) {
  let t = i.createGain(),
    e = i.createWaveShaper(),
    n = 4097,
    s = new Float32Array(n),
    r = 2.5;
  for (let o = 0; o < n; o++) {
    let a = ((o / (n - 1)) * 2 - 1) * r,
      u = Math.abs(a);
    s[o] = Math.sign(a) * (u < 0.7 ? u : 0.7 + 0.29 * Math.tanh((u - 0.7) / 0.29));
  }
  return ((t.gain.value = 1 / r), (e.curve = s), t.connect(e), e.connect(i.destination), t);
}
var g3 = () => d3;
function v3() {
  if (ns) {
    ns.state === "suspended" && ns.resume();
    return;
  }
  try {
    ((ns = new (window.AudioContext || window.webkitAudioContext)()),
      (f3 = performance.now()),
      (Lc = ns.createGain()),
      (Lc.gain.value = N0 ? F0 : 0));
    let i = ns.createDynamicsCompressor();
    ((i.threshold.value = -14), (i.ratio.value = 4), Lc.connect(i), i.connect((d3 = bT(ns))), T2("ui"));
  } catch {
    ns = null;
  }
}
function E2(i, t = 1, e, n = 1) {
  if (!ns || !N0 || (ns.state !== "running" && performance.now() - f3 > 300)) return;
  let s = Dc[e || p3] || {},
    r = (s.make && s.make[i] && M2(s, i)) || (Dc.ui.make[i] && M2(Dc.ui, i));
  if (!r) return;
  let o = ns.currentTime,
    a = i;
  if (S2[a] && o - S2[a] < 0.035) return;
  S2[a] = o;
  let u = ns.createBufferSource();
  ((u.buffer = r), (u.playbackRate.value = (0.96 + Math.random() * 0.08) * n));
  let l = ns.createGain();
  ((l.gain.value = t), u.connect(l), l.connect(Lc), u.start());
}
var uiSfx = (i, t) => E2(i, t, "ui");
var x3 = () => ns,
  Cp = () => Ap;
function b3(i) {
  ((Ap = i), m3());
}
var y3 = () => (N0 ? Math.max(0, Math.min(10, Math.round((F0 / 0.55) * 6))) : 0);
function _3(i) {
  ((N0 = i > 0), i && (F0 = (i / 6) * 0.55), Lc && (Lc.gain.value = N0 ? F0 : 0), m3());
}
defSounds("ui", {
  click: () => Mt(It(X(0.08), 1400, Sn, 1, 0, 0.03), 0.22),
  move: () => Mt(It(X(0.06), 900, Sn, 1, 0, 0.02), 0.14),
  ok: () => Mt(Vt(It(X(0.5), 784, Se, 0.6, 0, 0.2), It(X(0.5), 1175, Se, 0.5, 0.06, 0.25)), 0.3),
  back: () => Mt(It(X(0.12), 520, Sn, 1, 0, 0.05), 0.2),
  no: () => Mt(Vt(It(X(0.2), 220, Sn, 1, 0, 0.06), It(X(0.2), 196, Sn, 0.8, 0.08, 0.06)), 0.28),
  step: () => Mt(Vt(ci(X(0.1), 95, 1, 0, 0.03), Ot(li(Ut(X(0.08), 5), 1100), 0.002, 0.045)), 0.12),
  page: () => Mt(Ot(We(Ut(X(0.35), 9), 3200, 0.6), 0.05, 0.28, 1.6), 0.2),
  tear: () => {
    let i = Ot(We(Ut(X(0.7), 12), 2600, 0.7), 0.02, 0.62, 1.2);
    for (let t = 0; t < i.length; t++) i[t] *= 0.6 + 0.4 * Math.sign(Math.sin((t / 44100) * 6.283 * 46));
    return Mt(i, 0.3);
  },
  fruit: () => Mt(Vt(It(X(1.2), 1047, Se, 0.6, 0, 0.35), It(X(1.2), 1319, Se, 0.5, 0.07, 0.35), It(X(1.2), 1568, Se, 0.5, 0.14, 0.5)), 0.34),
  art: () =>
    Mt(
      Vt(
        It(X(2.4), 392, Se, 0.6, 0, 0.9),
        It(X(2.4), 587, Se, 0.5, 0.14, 0.9),
        It(X(2.4), 784, Se, 0.5, 0.28, 0.9),
        It(X(2.4), 1175, Se, 0.45, 0.42, 1.1),
      ),
      0.42,
    ),
  lamp: () => Mt(Vt(Ot(li(Ut(X(1.2), 30), 900), 0.12, 0.9, 1.6), It(X(2.6), 262, Se, 0.8, 0.1, 1.2), It(X(2.6), 523, Se, 0.4, 0.3, 1.1)), 0.45),
  bell: () => Mt(It(X(3), 146, Se, 1, 0, 1.5), 0.45),
  lose: () => Mt(Vt(It(X(1.6), 196, Se, 0.8, 0, 0.7), It(X(1.6), 147, Se, 0.8, 0.28, 0.8)), 0.4),
  tongue: () => {
    let i = Math.floor(6174.000000000001),
      t = new Float32Array(i),
      e = 0;
    for (let n = 0; n < i; n++) {
      let s = n / i;
      ((e += (6.283 * (300 + 900 * Math.sin(s * 3.1))) / 44100), (t[n] = Math.sin(e) * Math.sin(s * 3.14) ** 1.5));
    }
    return Mt(t, 0.2);
  },
  eat: () => Mt(Vt(Ot(We(Ut(X(0.12), 3), 1400, 1), 0.004, 0.09), It(X(0.7), 880, Se, 0.4, 0.12, 0.3)), 0.3),
  hush: () => Mt(Vt(Ot(We(Ut(X(0.7), 41), 480, 0.6), 0.42, 0.24, 1), ci(X(0.7), 62, 0.7, 0.1, 0.3)), 0.34),
  slam: () =>
    Mt(
      Vt(
        ci(X(1.6), 58, 1, 0, 0.42),
        ci(X(1.6), 87, 0.6, 0, 0.26),
        Ot(li(Ut(X(0.5), 42), 1500), 0.002, 0.3, 2),
        It(X(1.6), 131, Se, 0.5, 0.02, 0.7),
        It(X(1.6), 330, Sn, 0.6, 0, 0.06),
      ),
      0.6,
    ),
  whoosh: () => Mt(Ot(We(Ut(X(0.4), 43), 1500, 0.6), 0.14, 0.24, 1.4), 0.26),
  stamp: () =>
    Mt(
      Vt(
        ci(X(0.7), 74, 1, 0, 0.12),
        Ot(li(Ut(X(0.2), 44), 1900), 0.001, 0.09, 2),
        It(X(2), 294, Se, 0.42, 0.06, 0.8),
        It(X(2), 441, Se, 0.3, 0.16, 0.8),
      ),
      0.55,
    ),
  roar: () => {
    let i = We(Ut(X(1.4), 26), 320, 0.7),
      t = We(Ut(X(1.4), 27), 760, 1.2),
      e = Vt(i, t);
    for (let n = 0; n < e.length; n++) e[n] *= 0.65 + 0.35 * Math.sin((n / 44100) * 2 * Math.PI * 19);
    return (Ot(e, 0.15, 1.2, 1.4), Mt(li(e, 1400), 0.6));
  },
  rewind: () => Mt(Vt(Ot(We(Ut(X(2.2), 15), 700, 0.5), 1.4, 0.8, 1), It(X(3), 98, Se, 0.9, 1.3, 1.2)), 0.5),
});
var Music = {};
lb(Music, {
  duck: () => Y0,
  init: () => O2,
  jingle: () => QT,
  keep: () => YT,
  kick: () => jT,
  prep: () => qT,
  setLevel: () => F2,
  state: () => t8,
  want: () => JT,
});
var { exp: exp, ceil: ceil, tanh: tanh } = Math,
  xs = PI * 2,
  xh = (i) => 440 * 2 ** ((i - 69) / 12),
  B0 = (i) => {
    let t = i | 0;
    return () => {
      t = (t + 1831565813) | 0;
      let e = Math.imul(t ^ (t >>> 15), t | 1);
      return ((e ^= e + Math.imul(e ^ (e >>> 7), e | 61)), ((e ^ (e >>> 14)) >>> 0) / 2147483648 - 1);
    };
  },
  hr = (i) => new Float32Array(floor(i * 44100));
function O0(i, t, e, n, s) {
  let r = (xs * e) / 44100,
    o = sin(r) / (2 * n),
    a = 1 + o,
    u = (o / a) * s,
    l = (-2 * cos(r)) / a,
    c = (1 - o) / a,
    h = 0,
    f = 0,
    p = 0,
    d = 0;
  for (let v = 0; v < t.length; v++) {
    let m = t[v],
      g = u * (m - f) - l * p - c * d;
    ((f = h), (h = m), (d = p), (p = g), (i[v] += g));
  }
  return i;
}
function MT(i, t) {
  let e = 1 - exp((-xs * t) / 44100),
    n = 0;
  for (let s = 0; s < i.length; s++) ((n += (i[s] - n) * e), (i[s] = n));
  return i;
}
function kp(i, t) {
  let e = exp((-xs * t) / 44100),
    n = 0,
    s = 0;
  for (let r = 0; r < i.length; r++) {
    let o = i[r];
    ((n = e * (n + o - s)), (s = o), (i[r] = n));
  }
  return i;
}
function xo(i, t) {
  let e = min(i.length, floor(t * 44100));
  for (let n = 0; n < e; n++) i[i.length - 1 - n] *= n / e;
  return i;
}
function bo(i, t = 0.16, e = 0.3) {
  let n = min(i.length, floor(e * 44100)),
    s = 0,
    r = 0;
  for (let a = 0; a < n; a++) s += i[a] * i[a];
  for (let a of i) r = max(r, abs(a));
  let o = min(t / sqrt(s / n + 1e-12), 0.95 / (r + 1e-9));
  for (let a = 0; a < i.length; a++) i[a] *= o;
  return i;
}
function Fc(i, t, { t60: e, hi: n, pos: s, cut: r, noise: o = 0.1, amp: a = 1, seed: u = 1 }) {
  let l = 44100 / t,
    c = xs / l,
    h = 75.6 / (n * t),
    f = (2 * h + 1 - sqrt(4 * h + 1)) / (2 * h),
    p = (1 - f) / sqrt(1 - 2 * f * cos(c) + f * f),
    d = l - atan2(f * sin(c), 1 - f * cos(c)) / c,
    v = floor(d - 0.4),
    m = d - v,
    g = sin(((1 - m) * c) / 2) / sin(((1 + m) * c) / 2),
    _ = min(0.99995, 10 ** (-3 / (t * e)) / p),
    b = ceil(l),
    S = new Float32Array(b),
    M = floor(min(l / 2.3, 12e3 / t)),
    y = B0(u);
  for (let P = 1; P <= M; P++) {
    let z = (sin(P * PI * s) / P) * exp((-P * t) / r),
      L = (xs * P) / l;
    for (let I = 0; I < b; I++) S[I] += z * sin(L * I);
  }
  let x = 0;
  for (let P of S) x = max(x, abs(P));
  let A = 0;
  for (let P = 0; P < b; P++) ((S[P] = S[P] / x + y() * o * exp((-3 * P) / b)), (A += S[P] / b));
  let E = new Float32Array(v),
    w = 0,
    T = 0,
    R = 0,
    C = 0;
  for (let P = 0; P < i.length; P++) {
    T = (1 - f) * E[w] + f * T;
    let z = g * T + R - g * C;
    ((R = T), (C = z));
    let L = _ * z + (P < b ? S[P] - A : 0);
    ((E[w] = L), ++w === v && (w = 0), (i[P] += L * a));
  }
  return i;
}
var G0 = (i, t, e, n, s) => {
    let r = hr(i),
      o = B0(n);
    for (let a = 0; a < r.length; a++) r[a] = o() * s * exp(-a / 44100 / t);
    return e ? MT(r, e) : r;
  },
  H0 = (i, t, e = 0) => {
    for (let n = 0; n < t.length && n + e < i.length; n++) i[n + e] += t[n];
    return i;
  };
function wT(i) {
  let t = xh(i),
    e = (293 / t) ** 0.45,
    n = hr(max(1.3, min(3.4, 2.7 * e))),
    s = i * 7;
  (Fc(n, t, { t60: 3.6 * e, hi: 0.95, pos: 0.07, cut: 3600, noise: 0.16, amp: 0.8, seed: s }),
    Fc(n, t * 1.0006, { t60: 1.1 * e, hi: 0.42, pos: 0.19, cut: 2200, noise: 0.05, amp: 0.55, seed: s + 1 }));
  let r = Float32Array.from(n, (o) => o * 0.75);
  for (let [o, a, u] of [
    [142, 5, 0.3],
    [236, 6, 0.42],
    [410, 6, 0.38],
    [705, 6, 0.3],
    [1180, 5, 0.26],
    [2350, 3, 0.22],
  ])
    O0(r, n, o, a, u);
  return (H0(r, kp(G0(0.02, 0.0035, 7e3, s + 2, 0.5), 1800)), xo(bo(r, 0.15), 0.25));
}
function TT(i) {
  let t = xh(i),
    e = (220 / t) ** 0.5,
    n = hr(max(0.7, min(1.7, 1.35 * e))),
    s = i * 11;
  (Fc(n, t, { t60: 1.5 * e, hi: 0.34, pos: 0.12, cut: 3e3, noise: 0.22, amp: 0.8, seed: s }),
    Fc(n, t * 0.9995, { t60: 1.1 * e, hi: 0.8, pos: 0.035, cut: 8e3, noise: 0.1, amp: 0.2, seed: s + 1 }));
  let r = Float32Array.from(n, (a) => a * 0.55);
  for (let [a, u, l] of [
    [330, 4, 0.6],
    [610, 4, 0.75],
    [930, 5, 0.5],
    [1750, 4, 0.4],
    [3100, 3, 0.3],
  ])
    O0(r, n, a, u, l);
  kp(r, 150);
  let o = hr(0.12);
  for (let [a, u, l] of [
    [205, 0.5, 0.028],
    [342, 0.4, 0.02],
    [560, 0.28, 0.014],
    [890, 0.2, 0.01],
  ])
    for (let c = 0; c < o.length; c++) o[c] += sin((xs * a * c) / 44100) * u * exp(-c / 44100 / l) * min(1, c / 30);
  H0(o, G0(0.05, 0.006, 4200, s + 2, 1.1));
  for (let a = 0; a < o.length; a++) o[a] *= 0.62;
  H0(r, o);
  for (let a = 0; a < r.length; a++) r[a] = tanh(r[a] * 1.5) / 1.5;
  return xo(bo(r, 0.15, 0.2), 0.12);
}
function ET(i) {
  let t = xh(i),
    e = (98 / t) ** 0.4,
    n = hr(max(1.6, min(3, 2.5 * e))),
    s = i * 13;
  (Fc(n, t, { t60: 3.4 * e, hi: 0.55, pos: 0.13, cut: 1500, noise: 0.08, amp: 0.9, seed: s }),
    Fc(n, t * 1.0005, { t60: 1.2 * e, hi: 0.3, pos: 0.28, cut: 1e3, noise: 0.03, amp: 0.5, seed: s + 1 }));
  let r = Float32Array.from(n, (o) => o * 0.8);
  for (let [o, a, u] of [
    [96, 3, 0.4],
    [190, 4, 0.5],
    [340, 4, 0.35],
    [820, 4, 0.2],
  ])
    O0(r, n, o, a, u);
  H0(r, G0(0.03, 0.005, 2400, s + 2, 0.28));
  for (let o = 0; o < r.length; o++) r[o] = tanh(r[o] * 1.3) / 1.3;
  return xo(bo(r, 0.2, 0.35), 0.3);
}
var Pp = 2048,
  R2 = (i) => {
    let t = new Float32Array(Pp + 1);
    for (let [e, n] of i) for (let s = 0; s <= Pp; s++) t[s] += n * sin((xs * e * s) / Pp);
    return t;
  },
  P2 = (i, t) => {
    let e = (t - floor(t)) * Pp,
      n = e | 0;
    return i[n] + (i[n + 1] - i[n]) * (e - n);
  };
function w3(i, { dur: t, soft: e, hard: n, breath: s, chiff: r, vib: o, vibHz: a, vibAt: u, am: l, att: c, scoop: h, hiss: f }) {
  let p = xh(i),
    d = hr(t),
    v = d.length,
    m = B0(i * 17),
    g = (E) => E.map((w, T) => [T + 1, w]).filter(([w]) => w * p < 15e3),
    _ = R2(g(e)),
    b = R2(g(n)),
    S = hr(t),
    M = [0, 0];
  for (let E = 0; E < v; E++) S[E] = m();
  let y = hr(t);
  (O0(y, S, p, 14, 1), O0(y, S, p * 2, 16, 0.55), O0(y, S, p * 3, 16, 0.3));
  let x = kp(Float32Array.from(S), 2600),
    A = 0;
  for (let E = 0; E < v; E++) {
    let w = E / 44100,
      T = min(1, w / c) ** 1.4,
      R = min(1, max(0, w - u) / 0.5),
      C = sin(xs * a * w - 1.2) * R;
    ((M[0] += (m() - M[0]) * 9e-4), (M[1] += (m() - M[1]) * 6e-4), (A += (p * 2 ** ((o * C + M[0] * 60 - h * exp(-w / 0.035)) / 1200)) / 44100));
    let P = min(1, max(0, 0.42 + 0.25 * C * l * 4 + M[1] * 6 + 0.5 * exp(-w / 0.09))),
      z = P2(_, A) * (1 - P) + P2(b, A) * P,
      L = 1 + r * exp(-w / 0.03);
    d[E] = (z * T * (1 + l * C) + (y[E] * 2.4 + x[E] * f) * s * L * min(1, w / (c * 0.35))) * 0.5;
  }
  return xo(bo(d, 0.17, 0.8), 0.25);
}
var AT = (i) =>
    w3(i, {
      dur: 3.9,
      soft: [1, 0.34, 0.2, 0.07, 0.03],
      hard: [1, 0.62, 0.46, 0.24, 0.14, 0.08, 0.05],
      breath: 0.34,
      chiff: 2.4,
      vib: 15,
      vibHz: 4.5,
      vibAt: 0.42,
      am: 0.13,
      att: 0.075,
      scoop: 34,
      hiss: 0.16,
    }),
  CT = (i) =>
    w3(i, {
      dur: 3.1,
      soft: [1, 0.2, 0.07, 0.02],
      hard: [1, 0.4, 0.2, 0.09, 0.045, 0.02],
      breath: 0.16,
      chiff: 2,
      vib: 10,
      vibHz: 5.4,
      vibAt: 0.3,
      am: 0.07,
      att: 0.032,
      scoop: 16,
      hiss: 0.12,
    });
function Lp(i, { len: t = 2, amp: e, voices: n, form: s = () => 1, top: r = 9e3, dust: o = 0 }) {
  let a = xh(i),
    u = floor(t * 44100),
    l = u / 44100,
    c = new Float32Array(u),
    h = [];
  for (let p = 1; p * a < r; p++) h.push([p, e(p) * s(p * a)]);
  let f = R2(h);
  for (let [p, d, v, m, g] of n) {
    let _ = max(1, round(a * 2 ** (p / 1200) * l)),
      b = d ? (a * l * (2 ** (d / 1200) - 1)) / (xs * v) : 0;
    for (let S = 0; S < u; S++) {
      let M = S / u;
      c[S] += P2(f, _ * M + m + b * sin(xs * (v * M + m))) * g;
    }
  }
  if (o) {
    let p = B0(i * 19),
      d = new Float32Array(u * 2);
    for (let m = 0; m < u; m++) d[m] = d[m + u] = p();
    let v = new Float32Array(u * 2);
    O0(v, d, min(3e3, a * 6), 1.2, o);
    for (let m = 0; m < u; m++) c[m] += v[m + u];
  }
  return bo(c, 0.17, t);
}
var Rp = (i, t, e, n) => n * exp(-(((i - t) / e) ** 2)),
  RT = (i) =>
    Lp(i, {
      amp: (t) => 1 / t ** 1.05,
      top: 7600,
      form: (t) => (0.35 + Rp(t, 300, 140, 0.7) + Rp(t, 620, 220, 0.8) + Rp(t, 1250, 420, 0.75) + Rp(t, 2700, 900, 0.7)) / (1 + (t / 4200) ** 4),
      voices: [
        [-9, 11, 10, 0.13, 1],
        [-3, 13, 11, 0.57, 1],
        [0, 9, 9, 0.31, 1.1],
        [5, 12, 12, 0.79, 1],
        [10, 10, 10, 0.92, 0.9],
      ],
      dust: 0.12,
    }),
  PT = (i) =>
    Lp(i, {
      len: 3,
      amp: (t) => [0, 1, 0.55, 0.62, 0.3, 0.34, 0.18, 0.2, 0.1, 0.1, 0.05][t] || 0.03 / (t - 9),
      top: 11e3,
      voices: [
        [0, 0, 1, 0.1, 1],
        [2.4, 0, 1, 0.6, 0.55],
      ],
    }),
  IT = (i) =>
    Lp(i, {
      amp: (t) => [0, 1, 0.92, 0.7, 0.52, 0.36, 0.24, 0.15, 0.09, 0.05][t] || 0.02,
      top: 3600,
      voices: [
        [-4, 6, 9, 0.2, 1],
        [3, 8, 10, 0.7, 0.9],
        [0, 4, 8, 0.45, 0.8],
      ],
      dust: 0.08,
    }),
  kT = (i) =>
    Lp(i, {
      len: 4,
      amp: (t) => 0.9 ** t / t ** 0.7,
      form: (t) => 1 / (1 + (t / 420) ** 3),
      top: 1600,
      voices: [
        [-5, 3, 2, 0.1, 1],
        [4, 3, 3, 0.5, 0.9],
      ],
    });
function A2({ f: i, drop: t, dropT: e, modes: n, dec: s, dur: r, nz: o, nfc: a, ndec: u, sat: l = 1, seed: c = 1, rms: h = 0.2 }) {
  let f = hr(r),
    p = f.length;
  for (let [d, v, m] of n) {
    let g = 0;
    for (let _ = 0; _ < p; _++) {
      let b = _ / 44100;
      ((g += (xs * i * d * (1 + t * exp(-b / e))) / 44100), (f[_] += sin(g) * v * exp(-b / (s * m)) * min(1, _ / 40)));
    }
  }
  if ((H0(f, G0(min(r, u * 7), u, a, c, o)), l !== 1)) for (let d = 0; d < p; d++) f[d] = tanh(f[d] * l) / l;
  return xo(bo(f, h, min(0.3, r)), 0.05);
}
function U0({ parts: i, dur: t, nz: e = 0, nfc: n = 6e3, ndec: s = 0.004, seed: r = 1, rms: o = 0.13, sec: a = 0.15 }) {
  let u = hr(t);
  for (let [l, c, h] of i) for (let f = 0; f < u.length; f++) u[f] += sin((xs * l * f) / 44100) * c * exp(-f / 44100 / h) * min(1, f / 12);
  return (e && H0(u, G0(min(t, s * 8), s, n, r, e)), xo(bo(u, o, min(a, t)), 0.03));
}
var S3 = {
    odaiko: () =>
      A2({
        f: 63,
        drop: 0.42,
        dropT: 0.05,
        modes: [
          [1, 1, 1],
          [1.51, 0.55, 0.5],
          [2.07, 0.4, 0.34],
          [2.62, 0.26, 0.22],
          [3.4, 0.16, 0.14],
        ],
        dec: 0.5,
        dur: 1.9,
        nz: 1.1,
        nfc: 900,
        ndec: 0.035,
        sat: 1.7,
        seed: 3,
        rms: 0.27,
      }),
    don: () =>
      A2({
        f: 98,
        drop: 0.34,
        dropT: 0.032,
        modes: [
          [1, 1, 1],
          [1.55, 0.6, 0.55],
          [2.12, 0.42, 0.38],
          [2.7, 0.28, 0.25],
          [3.5, 0.18, 0.16],
        ],
        dec: 0.23,
        dur: 0.95,
        nz: 1,
        nfc: 1900,
        ndec: 0.018,
        sat: 1.5,
        seed: 5,
        rms: 0.23,
      }),
    ka: () =>
      U0({
        parts: [
          [870, 1, 0.026],
          [1430, 0.8, 0.02],
          [2310, 0.55, 0.013],
          [3720, 0.3, 0.008],
        ],
        dur: 0.16,
        nz: 0.9,
        ndec: 0.003,
        seed: 7,
        rms: 0.12,
        sec: 0.06,
      }),
    shime: () =>
      A2({
        f: 372,
        drop: 0.12,
        dropT: 0.012,
        modes: [
          [1, 1, 1],
          [1.59, 0.75, 0.75],
          [2.14, 0.55, 0.6],
          [2.65, 0.42, 0.5],
          [3.5, 0.3, 0.35],
        ],
        dec: 0.052,
        dur: 0.32,
        nz: 1.1,
        nfc: 7e3,
        ndec: 0.011,
        seed: 9,
        rms: 0.14,
      }),
    tsuzu: () => {
      let i = hr(0.6),
        t = i.length;
      for (let [e, n, s] of [
        [1, 1, 1],
        [1.62, 0.4, 0.5],
        [2.3, 0.22, 0.3],
      ]) {
        let r = 0;
        for (let o = 0; o < t; o++) {
          let a = o / 44100;
          ((r += (xs * 262 * e * (1 - 0.13 * exp(-a / 0.03))) / 44100), (i[o] += sin(r) * n * exp(-a / (0.13 * s)) * min(1, o / 40)));
        }
      }
      return (H0(i, G0(0.06, 0.008, 3e3, 11, 0.7)), xo(bo(i, 0.17, 0.2), 0.05));
    },
    kane: () =>
      U0({
        parts: [
          [1740, 1, 0.2],
          [2540, 0.8, 0.17],
          [3420, 0.7, 0.13],
          [4180, 0.5, 0.1],
          [5110, 0.45, 0.08],
          [6290, 0.3, 0.05],
          [7650, 0.2, 0.035],
        ],
        dur: 0.7,
        nz: 0.5,
        nfc: 9e3,
        ndec: 0.003,
        seed: 13,
        rms: 0.075,
      }),
    chiki: () =>
      U0({
        parts: [
          [1770, 1, 0.026],
          [2590, 0.8, 0.022],
          [3480, 0.7, 0.018],
          [4260, 0.5, 0.014],
          [5200, 0.4, 0.01],
        ],
        dur: 0.14,
        nz: 0.8,
        nfc: 9e3,
        ndec: 0.003,
        seed: 15,
        rms: 0.06,
        sec: 0.06,
      }),
    suzu: () => {
      let i = hr(0.4),
        t = B0(17);
      for (let e = 0; e < 18; e++) {
        let n = floor(abs(t()) * 0.13 * 44100),
          s = 5200 + abs(t()) * 3900,
          r = 0.4 + abs(t()) * 0.6,
          o = 0.018 + abs(t()) * 0.03;
        for (let a = n; a < i.length; a++) i[a] += sin((xs * s * (a - n)) / 44100) * r * exp(-(a - n) / 44100 / o);
      }
      return xo(bo(i, 0.045, 0.2), 0.05);
    },
    hyoshi: () =>
      U0({
        parts: [
          [1190, 1, 0.045],
          [2080, 0.8, 0.034],
          [3150, 0.5, 0.02],
          [4700, 0.3, 0.012],
        ],
        dur: 0.35,
        nz: 1,
        nfc: 9e3,
        ndec: 0.0025,
        seed: 19,
        rms: 0.12,
        sec: 0.08,
      }),
    moku: () =>
      U0({
        parts: [
          [412, 1, 0.05],
          [705, 0.55, 0.03],
          [1260, 0.3, 0.015],
        ],
        dur: 0.28,
        nz: 0.4,
        nfc: 2200,
        ndec: 0.004,
        seed: 21,
        rms: 0.13,
        sec: 0.08,
      }),
    chappa: () => {
      let i = kp(G0(1.6, 0.3, 0, 23, 1), 3400),
        t = B0(24);
      for (let e = 0; e < 22; e++) {
        let n = 2600 + abs(t()) * 6800,
          s = 0.12 + abs(t()) * 0.4;
        for (let r = 0; r < i.length; r++) i[r] += sin((xs * n * r) / 44100) * 0.12 * exp(-r / 44100 / s);
      }
      return xo(bo(i, 0.075, 0.4), 0.2);
    },
    rin: () =>
      U0({
        parts: [
          [783.99, 1, 1.5],
          [785.2, 0.5, 1.4],
          [2148, 0.5, 0.7],
          [4140, 0.25, 0.32],
          [6500, 0.1, 0.16],
        ],
        dur: 3.6,
        nz: 0.12,
        seed: 25,
        rms: 0.085,
        sec: 0.5,
      }),
    bonsho: () => {
      let i = U0({
        parts: [
          [98, 1, 2.6],
          [98.7, 0.8, 2.4],
          [197, 0.6, 1.5],
          [262, 0.55, 1.1],
          [331, 0.35, 0.8],
          [415, 0.28, 0.5],
          [566, 0.18, 0.3],
          [812, 0.1, 0.16],
        ],
        dur: 5.5,
        nz: 0.6,
        nfc: 900,
        ndec: 0.03,
        seed: 27,
        rms: 0.2,
        sec: 0.8,
      });
      return xo(i, 0.8);
    },
  },
  Ko = (i, t, e) => {
    let n = [];
    for (let s = i; s <= t; s += e) n.push(s);
    return n;
  },
  za = {
    koto: { z: Ko(43, 88, 3), make: wT, rel: 0.22, min: 0.7, dyn: 1 },
    shami: { z: Ko(43, 82, 3), make: TT, rel: 0.09, min: 0.24, dyn: 1 },
    bass: { z: Ko(31, 59, 4), make: ET, rel: 0.14, min: 0.2, dyn: 1 },
    shaku: { z: Ko(56, 83, 3), make: AT, rel: 0.13, min: 0.1, wind: 1 },
    fue: { z: Ko(68, 92, 3), make: CT, rel: 0.08, min: 0.07, wind: 1 },
    gen: { z: Ko(38, 86, 4), make: RT, loop: 1, att: 0.16, rel: 0.3 },
    sho: { z: Ko(62, 90, 4), make: PT, loop: 1, att: 0.9, rel: 1.1 },
    kai: { z: Ko(38, 74, 4), make: IT, loop: 1, att: 0.07, rel: 0.22 },
    soko: { z: Ko(26, 50, 6), make: kT, loop: 1, att: 1.2, rel: 1.4 },
    // オルゴール: 櫛の歯をはじく、すんだ音と、歯車のかちり
    oru: {
      z: Ko(62, 98, 4),
      make: (i) => {
        let f = xh(i),
          k = (700 / f) ** 0.35;
        return U0({ parts: [[f, 1, 0.62 * k], [f * 1.003, 0.35, 0.5 * k], [f * 2.01, 0.3, 0.26 * k], [f * 5.42, 0.26, 0.09], [f * 8.9, 0.1, 0.035]].filter((q) => q[0] < 16e3), dur: 2.2, nz: 0.16, nfc: 7e3, ndec: 0.002, seed: i * 7, rms: 0.11, sec: 0.3 });
      },
      rel: 0.5,
      min: 0.8,
    },
  };
for (let i in S3) za[i] = { hit: 1, z: [60], make: S3[i] };
var k2 = (i, t) => za[i].make(t);
function T3(i, t = 2.3) {
  let e = floor(i * t),
    n = [0, 1].map((o) => {
      let a = B0(101 + o * 37),
        u = new Float32Array(e),
        l = 0;
      for (let c = 0; c < e; c++) {
        let h = c / i,
          f = 0.62 * exp(-h * 1.5) + 0.06;
        ((l += (a() - l) * f), (u[c] = l * exp((-h * 6.9) / t) * min(1, h / 0.012)));
      }
      for (let [c, h] of [
        [11, 0.5],
        [19, -0.4],
        [29, 0.34],
        [41, -0.26],
        [57, 0.2],
      ])
        u[floor((i * (c + o * 3.3)) / 1e3)] += h;
      return u;
    }),
    s = 0;
  for (let o of n) for (let a of o) s += a * a;
  let r = 1 / sqrt(s / 2);
  for (let o of n) for (let a = 0; a < e; a++) o[a] *= r;
  return n;
}
typeof WorkerGlobalScope < "u" &&
  self instanceof WorkerGlobalScope &&
  (self.onmessage = (i) => {
    let { id: t, k: e, m: n } = i.data,
      s = null;
    try {
      s = k2(e, n);
    } catch {}
    self.postMessage({ id: t, d: s }, s ? [s.buffer] : []);
  });
var $s = 48,
  Np = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
var mel = (i, t = {}) => ({ k: "mel", s: i, ...t }),
  arp = (i, t, e = 5, n = {}) => ({ k: "arp", s: i, base: t, v: e, ...n }),
  bass = (i, t, e = 6, n = {}) => ({ k: "bas", s: i, base: t, v: e, ...n }),
  pad = (i, t, e, n = 5, s = {}) => ({ k: "pad", n: i, lo: t, hi: e, v: n, ...s }),
  hits = (i, t, e = {}) => ({ k: "hit", s: i, fill: t, ...e }),
  L2 = (i, t) => {
    let e = ($s * 4) / i,
      n = e;
    for (let s = 0; s < t; s++) e += n /= 2;
    return e;
  };
function LT(i, t, e, n) {
  let s = {};
  for (let S of (t.sig || "").matchAll(/([a-g])([+-])/g)) s[S[1]] = S[2] === "+" ? 1 : -1;
  let r = [],
    o = 0,
    a = 0,
    u = 4,
    l = 8,
    c = 6,
    h = null,
    f = -1,
    p = null,
    d = i.replace(/\s+/g, ""),
    v = () => {
      let S = "";
      for (; /\d/.test(d[o]);) S += d[o++];
      return S ? +S : 0;
    },
    m = () => {
      let S = 0;
      for (; d[o] === ".";) (S++, o++);
      return S;
    },
    g = () => {
      let S = L2(v() || l, 0),
        M = S;
      for (let y = m(); y > 0; y--) S += M /= 2;
      for (; d[o] === "^";) {
        o++;
        let y = v() || l;
        S += L2(y, m());
      }
      return S;
    },
    _ = () => {
      let S = d[o++],
        M = s[S] || 0;
      return (d[o] === "+" ? ((M = 1), o++) : d[o] === "-" ? ((M = -1), o++) : d[o] === "=" && ((M = 0), o++), 12 * (u + 1) + Np[S] + M);
    },
    b = (S, M, y = {}) => {
      let x = { t: a, d: M, m: S, v: y.v ?? c };
      (f === a && !y.cut && p !== S && (x.leg = 1),
        h !== null && ((x.gr = h), (h = null)),
        y.cut && (x.d = M * 0.5),
        r.push(x),
        (p = S),
        (f = y.cut ? -1 : a + M));
    };
  for (; o < d.length;) {
    let S = d[o];
    if (S === "|") (o++, a % e && n(`小節の長さ: ${a / $s}拍め ${d.slice(Math.max(0, o - 24), o)}`));
    else if (S === ">") (u++, o++);
    else if (S === "<") (u--, o++);
    else if (S === "o") (o++, (u = v()));
    else if (S === "l") (o++, (l = v()));
    else if (S === "v") (o++, (c = v()));
    else if (S === "r") (o++, (a += g()), (p = null));
    else if (S === "(") (o++, (h = _()), d[o++] !== ")" && n("前打音 " + d.slice(o - 6, o)));
    else if (S === "{") {
      o++;
      let M = [];
      for (; d[o] !== "}" && o < d.length;) d[o] === ">" ? (u++, o++) : d[o] === "<" ? (u--, o++) : d[o] === "r" ? (o++, M.push(null)) : M.push(_());
      o++;
      let y = g(),
        x = y / M.length,
        A = a;
      (M.forEach((E, w) => {
        ((a = A + x * w), E !== null && b(E, x, { v: c - 1 + (w === M.length - 1 ? 1 : 0) }));
      }),
        (a = A + y),
        (f = a));
    } else if (S === "[") {
      o++;
      let M = [];
      for (; d[o] !== "]" && o < d.length;) d[o] === ">" ? (u++, o++) : d[o] === "<" ? (u--, o++) : M.push(_());
      o++;
      let y = g();
      (M.forEach((x, A) => r.push({ t: a, d: y, m: x, v: c, s: A * 0.012 })), (p = null), (a += y));
    } else if (Np[S] !== void 0) {
      let M = _(),
        y = g(),
        x = {};
      for (;;)
        if (d[o] === "!") ((x.v = Math.min(9, c + 2)), o++);
        else if (d[o] === "'") ((x.cut = 1), o++);
        else break;
      if (d[o] === "%") {
        o++;
        let A = L2(v(), 0),
          E = a,
          w = Math.round(y / A);
        for (let T = 0; T < w; T++) ((a = E + T * A), b(M, A, { v: Math.max(1, (x.v ?? c) - (T % 2 ? 2 : 0)) }));
        a = E + y;
      } else (b(M, y, x), (a += y));
    } else (n("読めない字 " + d.slice(o, o + 8)), o++);
  }
  return { evs: r, len: a };
}
var E3 = {
  "": [0, 4, 7],
  m: [0, 3, 7],
  5: [0, 7],
  2: [0, 2, 7],
  4: [0, 5, 7],
  7: [0, 4, 7, 10],
  m7: [0, 3, 7, 10],
  M7: [0, 4, 7, 11],
  9: [0, 2, 4, 7],
  m9: [0, 2, 3, 7],
  k: [0, 1, 7],
  q: [0, 5, 10],
};
function DT(i, t, e, n) {
  let s = [];
  return (
    i.split("|").forEach((r, o) => {
      let a = r.trim().split(/\s+/),
        u = e / a.length;
      a.forEach((l, c) => {
        let h = /^([A-G])([b#]?)([a-zM0-9]*)(?:\/([A-G])([b#]?))?$/.exec(l);
        if (!h || !E3[h[3]]) {
          n("和音 " + l);
          return;
        }
        let f = (v) => (v === "b" ? -1 : v === "#" ? 1 : 0),
          p = (Np[h[1].toLowerCase()] + f(h[2]) + 12) % 12,
          d = h[4] ? (Np[h[4].toLowerCase()] + f(h[5]) + 12) % 12 : p;
        s.push({ t: o * e + c * u, d: u, r: p, q: E3[h[3]], bs: d, n: l });
      });
    }),
    { list: s, bars: i.split("|").length }
  );
}
var zp = (i, t) => t + ((((i - t) % 12) + 12) % 12),
  zT = (i, t) => {
    let e = zp(i.r, t),
      n = [];
    for (let s = 0; s < 5; s++) for (let r of i.q) n.push(e + r + s * 12);
    return n;
  };
function Dp(i, t, e, n, s) {
  let r = i.s.split("|").map((a) => a.replace(/\s+/g, "")),
    o = i.fill ? i.fill.split("|").map((a) => a.replace(/\s+/g, "")) : [];
  for (let a = 0; a < t; a++) {
    let u = a - (t - o.length),
      l = u >= 0 ? o[u] : r[a % r.length];
    if (!l) continue;
    let c = e / l.length;
    Number.isInteger(c) || s("型の細かさ " + l);
    for (let h = 0; h < l.length; h++) {
      let f = l[h];
      if (f === "." || f === "-") continue;
      let p = 1;
      for (; l[h + p] === "-";) p++;
      n(f, a * e + h * c, c * p, h * c);
    }
  }
}
function NT(i, t, e, n, s) {
  let r = [];
  for (let c = e; c <= n; c++) i.q.some((h) => (i.r + h) % 12 === c % 12) && r.push(c);
  let o = null,
    a = 1e9,
    u = Math.min(t, i.q.length),
    l = (c, h) => {
      if (h.length === t) {
        if (new Set(h.map((d) => d % 12)).size < u) return;
        let p = 0;
        s
          ? h.forEach((d, v) => (p += Math.abs(d - s[v]) + (Math.abs(d - s[v]) > 5 ? 3 : 0)))
          : (p = Math.abs(h[0] - (e + 3)) + Math.abs(h[t - 1] - (e + 3 + t * 4)));
        for (let d = 1; d < t; d++) {
          let v = h[d] - h[d - 1];
          (v < 3 && (p += 6), v > 9 && (p += v - 9));
        }
        p < a && ((a = p), (o = h.slice()));
        return;
      }
      for (let f = c; f < r.length; f++) (h.push(r[f]), l(f + 1, h), h.pop());
    };
  return (l(0, []), o || r.slice(0, t));
}
var FT = (i, t) => (i.parts[t] && i.parts[t].i) || t.replace(/\d+$/, ""),
  A3 = (i, t) => (i.S[t].like ? { ...A3(i, i.S[t].like), ...i.S[t].p } : i.S[t].p),
  D2 = {};
function Fp(i, t) {
  if (D2[i]) return D2[i];
  let e = t[i],
    n = (($s * 4) / (e.unit || 4)) * (e.beats || 4),
    s = [],
    r = {},
    o = 7,
    a = () => ((o = (o * 16807) % 2147483647), o / 2147483647 - 0.5),
    u = e.swing || 0.5,
    l = (h) => {
      if (u === 0.5) return h;
      let f = Math.floor(h / $s),
        p = h / $s - f;
      return (f + (p < 0.5 ? p * 2 * u : u + (p - 0.5) * 2 * (1 - u))) * $s;
    };
  for (let h in e.S) {
    let f = e.S[h],
      p = f.sig === void 0 ? e : { ...e, sig: f.sig, scale: f.scale, all: f.all },
      d = (M) => s.push(`${i}.${h}: ${M}`),
      v = DT(f.ch, e, n, d),
      m = v.bars,
      g = m * n,
      _ = [],
      b = (M) => {
        let y = v.list[0];
        for (let x of v.list) x.t <= M && (y = x);
        return y;
      },
      S = A3(e, h);
    for (let M in S) {
      let y = S[M];
      if (!y) continue;
      let x = FT(e, M);
      if (!za[x]) {
        d("楽器 " + M);
        continue;
      }
      let A = [],
        E = (T) => d(M + " " + T),
        w = (T) => (T === 0 ? 1.12 : T % $s === 0 ? 1.02 : 0.9);
      if (y.k === "mel") {
        let T = LT(y.s, p, n, E);
        T.len !== g && E(`長さ ${T.len / n} 小節（${m} のはず）`);
        for (let R of T.evs) A.push({ ...R, m: R.m + (y.up || 0), v: R.v * (y.v || 1) * (R.t % n === 0 ? 1.06 : 1) });
      } else if (y.k === "arp") {
        let T = -99;
        Dp(
          y,
          m,
          n,
          (R, C, P, z) => {
            let L = zT(b(C), y.base)[+R - 1];
            L !== void 0 && (A.push({ t: C, d: P, m: L, v: y.v * w(z) }), (T = L));
          },
          E,
        );
      } else if (y.k === "bas")
        Dp(
          y,
          m,
          n,
          (T, R, C, P) => {
            let z = b(R),
              L = zp(z.bs, y.base),
              I = z.q.map((D) => zp((z.r + D) % 12, L)).filter((D) => D - L >= 5 && D - L <= 9)[0] ?? L + 7,
              N;
            if (T === "n") {
              let D = v.list.find((W) => W.t >= R + C) || v.list[0],
                B = zp(D.bs, y.base),
                H = p.all || p.scale;
              N = B > L ? B - 1 : B + 1;
              for (let W = 1; W < 4; W++) {
                let Q = B + (B > L ? -W : W);
                if (H.includes(((Q % 12) + 12) % 12)) {
                  N = Q;
                  break;
                }
              }
            } else N = [L, I, L + 12, I + 12][+T - 1];
            A.push({ t: R, d: C, m: N, v: y.v * w(P) });
          },
          E,
        );
      else if (y.k === "pad") {
        let T = null,
          R = null;
        for (let C of v.list) {
          let P = NT(C, y.n, y.lo, y.hi, T);
          if (y.pat)
            for (let z of P)
              Dp(
                { s: y.pat },
                1,
                n,
                (L, I, N) => {
                  I >= C.t % n && I < (C.t % n) + C.d && A.push({ t: Math.floor(C.t / n) * n + I, d: N, m: z, v: y.v * (+L / 7) });
                },
                E,
              );
          else {
            let z = [];
            for (let L of P) {
              let I = R && R.find((N) => N.m === L);
              if (I && y.tie !== 0) ((I.d += C.d), z.push(I));
              else {
                let N = { t: C.t, d: C.d, m: L, v: y.v, pad: 1 };
                (A.push(N), z.push(N));
              }
            }
            R = z;
          }
          T = P;
        }
      } else y.k === "hit" && Dp(y, m, n, (T, R, C) => A.push({ t: R, d: C, m: 60, v: +T }), E);
      for (let T of A)
        _.push({
          ...T,
          p: M,
          k: y.k,
          i: x,
          t: l(T.t),
          d: l(T.t + T.d) - l(T.t),
          v: Math.max(0.6, Math.min(9.5, T.v * (1 + a() * 0.1))),
          s: (T.s || 0) + a() * (za[x].loop ? 0.004 : 0.009),
        });
    }
    for (let M of _)
      if (M.pad)
        for (let y of _) {
          if (y.pad || y.d < $s * 0.9 || za[y.i].hit || y.i === "bass" || y.i === "soko" || y.t >= M.t + M.d || y.t + y.d <= M.t) continue;
          let x = Math.abs(y.m - M.m);
          (x === 1 || x === 11 || x === 13) && Math.min(y.t + y.d, M.t + M.d) - Math.max(y.t, M.t) >= $s * 0.8 && (M.d = Math.max(0, y.t - M.t - 4));
        }
    for (let M = _.length - 1; M >= 0; M--) _[M].d < 6 && _.splice(M, 1);
    for (let M = 0; M < m; M++) _.push({ t: M * n, bar: M });
    (_.sort((M, y) => M.t - y.t || (M.bar === void 0) - (y.bar === void 0)), (r[h] = { name: h, len: g, bars: m, evs: _, ch: v.list }));
  }
  let c = e.form.split(/\s+/);
  for (let h of c) r[h] || s.push(`${i}: 段 ${h} がない`);
  return (D2[i] = { id: i, song: e, bar: n, secs: r, form: c, loop: e.loop ?? 0, errs: s });
}
var UT = (i, t) => i.z.reduce((e, n) => (Math.abs(n - t) < Math.abs(e - t) ? n : e));
function bh(i, t, e) {
  let n = za[i.i],
    s = n.hit ? 60 : i.m + (e.up || 0) + (t.oct || 0) * 12,
    r = UT(n, s),
    o = i.v / 9,
    a = i.d * e.spt,
    u = {
      k: i.i,
      z: r,
      rate: n.hit ? 1 + (t.tune || 0) : 2 ** ((s - r) / 12),
      g: (t.g ?? 0.4) * (0.12 + 0.88 * o ** 1.5),
      off: 0,
      att: 0.002,
      hold: 9,
      rel: 0.05,
      loop: 0,
      cut: 0,
      m: s,
    };
  return (
    n.hit ||
      ((u.rel = t.rel ?? n.rel),
      n.loop
        ? ((u.loop = 1), (u.att = Math.min(t.att ?? n.att, a * 0.6 + 0.02)), (u.hold = Math.max(0.02, a - 0.02)), (u.off = ((i.m * 0.37) % 1) * 1.5))
        : n.wind
          ? (i.leg && ((u.off = 0.085), (u.att = 0.028)), (u.hold = Math.max(n.min, a * (i.leg === void 0 && a < 0.2 ? 0.9 : 0.985))))
          : (u.hold = Math.max(n.min, a * 1.02)),
      n.dyn && o < 0.72 && (u.cut = 1100 + 7800 * o ** 1.6)),
    u
  );
}
var C3 = (i, t, e = {}) => {
  let n = Fp(i, t),
    s = new Set();
  for (let r in n.secs)
    for (let o of n.secs[r].evs) {
      if (o.bar !== void 0) continue;
      let a = n.song.parts[o.p] || {},
        u = e[o.p],
        l = u ? { ...o, i: u.i } : o,
        c = bh(l, u ? { ...a, ...u } : a, { spt: 0.01, up: 0 });
      (s.add(c.k + " " + c.z),
        o.gr && s.add(c.k + " " + c.z),
        n.song.lift && s.add(c.k + " " + bh(l, u ? { ...a, ...u } : a, { spt: 0.01, up: n.song.lift }).z));
    }
  return [...s];
};
