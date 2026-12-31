function ZS(i) {
  if (Array.isArray(i)) return i;
  let t = Sx.get(i);
  if (t) return t;
  if (i[0] === "#") {
    let e = i.length === 4 ? i[1] + i[1] + i[2] + i[2] + i[3] + i[3] : i.slice(1, 7),
      n = parseInt(e, 16);
    t = [n >> 16, (n >> 8) & 255, n & 255];
  } else {
    let e = i.match(/[\d.]+/g) || [0, 0, 0];
    t = [+e[0], +e[1], +e[2]];
  }
  return (Sx.set(i, t), t);
}
var $l = (i, t = 1) => {
  let e = ZS(i);
  return t >= 1 ? `rgb(${e[0] | 0},${e[1] | 0},${e[2] | 0})` : `rgba(${e[0] | 0},${e[1] | 0},${e[2] | 0},${t < 0 ? 0 : Math.round(t * 1e3) / 1e3})`;
};
var Mx = new Map();
function JS(i) {
  let t = $l(i),
    e = Mx.get(t);
  if (e) return e;
  ((e = document.createElement("canvas")), (e.width = e.height = 128));
  let n = e.getContext("2d"),
    s = n.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (let [r, o] of [
    [0, 1],
    [0.12, 0.72],
    [0.3, 0.36],
    [0.55, 0.12],
    [0.8, 0.03],
    [1, 0],
  ])
    s.addColorStop(r, $l(i, o));
  return ((n.fillStyle = s), n.fillRect(0, 0, 128, 128), Mx.set(t, e), e);
}
function wx(i, t, e, n, s, r = 1, o = n) {
  if (r <= 0.003 || n <= 0) return;
  let a = i.globalAlpha;
  ((i.globalAlpha = a * Math.min(1, r)), i.drawImage(JS(s), t - n, e - o, n * 2, o * 2), (i.globalAlpha = a));
}
var rt = {
    hair: "#f8993f",
    hairD: "#dc6a2a",
    hairDD: "#ad4519",
    hairL: "#ffc06c",
    hairLL: "#ffe7b4",
    cream: "#fff4de",
    creamD: "#efcba8",
    ear: "#532110",
    earL: "#87411d",
    skin: "#fff0e2",
    skinD: "#fbcdb2",
    skinDD: "#ee9f86",
    white: "#fffdf8",
    whiteD: "#d9cfe8",
    whiteDD: "#a99cc6",
    red: "#e8383a",
    redL: "#ff6a55",
    redD: "#b01c30",
    redDD: "#74102a",
    gold: "#ffd25a",
    goldD: "#c98118",
    fire: "#7fd0ff",
    obi: "#3d3a78",
    obiL: "#6664b0",
    obiD: "#25214f",
    lnHair: "#7c2c10",
    lnSkin: "#a9543a",
    lnWhite: "#84719f",
    lnRed: "#5a0b1f",
    ln: "#34100f",
    lash: "#3a0e18",
  },
  LR = { ...rt };
var Rr = Math.PI * 2,
  { round: round } = Math,
  ie = (i, t, e) => i + (t - i) * e,
  va = (i, t, e) => {
    let n = new Array(i.length);
    for (let s = 0; s < i.length; s++) n[s] = i[s] + (t[s] - i[s]) * e;
    return n;
  },
  Wu = { m: "", n: 0, at: -1e9, id: 0 };
var Bd = (i, t) => Array.from({ length: i }, (e, n) => ({ x: 0, y: (n + 1) * t, vx: 0, vy: 0 }));
function Ux() {
  return {
    f: null,
    x: 0,
    y: 0,
    tail: Bd(6, 3),
    rib: [Bd(3, 2), Bd(3, 2)],
    pap: Bd(3, 2),
    lock: [
      { x: 0, v: 0 },
      { x: 0, v: 0 },
    ],
    sl: { x: 0, y: 0, vx: 0, vy: 0 },
    aho: { x: 0, v: 0 },
    ph: 0,
    cx: 1,
    sy: 0.4,
    lean: 0,
    sq: 1,
    blink: 80,
    ear: 0,
    gx: 0,
    gy: 0,
    hd: 0,
    tk: 0,
    idle: 0,
    act: 0,
    actT: 0,
    actN: 0,
    pk: "",
    pt: 0,
    tip: null,
    cv: null,
    gh: null,
    ghf: -1,
    df: -99,
    key: "",
    gl: [],
    fid: 0,
    fm: "",
    ft: 0,
  };
}
var QS = [-0.04, 0.2, 0.36, 0.42, 0.16, -0.2],
  tM = [0.56, 0.2, 0.28, 0.2, -0.04, -0.22],
  eM = [-0.42, 0.34, 0.44, 0.44, 0.2, -0.2];
function Tx(i, t, e, n, s) {
  ((e = max(-7, min(7, e))),
    (n = max(-7, min(7, n))),
    i.fid !== Wu.id && ((i.fid = Wu.id), performance.now() - Wu.at < 400 && ((i.fm = Wu.m), (i.ft = Wu.n))),
    i.ft > 0 && i.ft--);
  let o = t.cx ?? 1,
    a = t.sy ?? 0.4,
    u = t.snapTurn ? 1 : 0.34;
  ((i.cx += (o - i.cx) * u), (i.sy += (a - i.sy) * u));
  let l = i.cx,
    c = abs(l),
    h = hypot(e, n);
  ((i.ph += (t.run ? 0.16 + h * 0.075 : 0) * (t.pace || 1)), t.run || (i.ph = round(i.ph / PI) * PI * 0.12 + i.ph * 0.88));
  let f = t.pose;
  i.lean +=
    ((f === "dash" ? 0.42 : f === "slash" ? 0.13 * (t.aim === void 0 ? 1 : abs(cos(t.aim))) : t.run && c > 0.5 ? min(0.2, h * 0.07) : 0) *
      sign(l || 1) +
      (t.lean || 0) -
      i.lean) *
    0.25;
  let p = t.air ? 1 + max(-0.08, min(0.12, abs(n) * 0.022)) : t.land > 0 ? 1 - 0.18 * t.land : 1;
  i.sq += (p - i.sq) * 0.4;
  let d = -(sign(l) || 1) * max(0.25, c),
    v =
      t.happy || (i.ft > 0 && (i.fm === "joy" || i.fm === "happy")) || i.act === 3 || (i.act === 1 && i.actT < 84)
        ? sin(s * 0.34) * 0.5
        : sin(s * 0.055) * 0.16 + (t.run ? sin(i.ph) * 0.12 : 0),
    m = 0,
    g = 0,
    _ = 0,
    b = t.air ? max(-0.5, min(0.7, n * 0.13)) : 0,
    S = i.sy < -0.5,
    M = (S && c < 0.35 ? 1 : d) < 0 ? -1 : 1;
  for (let C = 0; C < 6; C++) {
    let P = i.tail[C];
    ((P.x -= e * 0.9 * 0.62), (P.y -= n * 0.9 * (n < 0 ? 0.4 : 0.55)), (b += S ? eM[C] : QS[C] * c + tM[C] * (1 - c)));
    let z = b + v * (0.3 + C * 0.26),
      L = 3.1,
      I = m + M * cos(z) * L,
      N = g - sin(z) * L;
    ((P.vx = (P.vx + (I - P.x) * (0.3 - C * 0.028)) * 0.66), (P.vy = (P.vy + (N - P.y) * (0.3 - C * 0.028)) * 0.66), (P.x += P.vx), (P.y += P.vy));
    let D = atan2(P.y - g, P.x - m),
      B = C ? _ : atan2(-sin(z), M * cos(z)),
      H = atan2(sin(D - B), cos(D - B)),
      W = C ? 0.56 : 1.5;
    (abs(H) > W && ((D = B + sign(H) * W), (P.vx *= 0.5), (P.vy *= 0.5)),
      (P.x = m + cos(D) * L),
      (P.y = g + sin(D) * L),
      (m = P.x),
      (g = P.y),
      (_ = D));
  }
  for (let C of [0, 1]) {
    let P = 0,
      z = 0;
    i.rib[C].forEach((L, I) => {
      ((L.x -= e * 0.7),
        (L.y -= n * 0.7),
        (L.vx = (L.vx + (P + d * 1.1 + (C ? 0.7 : -0.4) + sin(s * 0.09 + I + C) * 0.35 - L.x) * 0.2) * 0.76),
        (L.vy = (L.vy + (z + 1.7 - L.y) * 0.2) * 0.76),
        (L.x += L.vx),
        (L.y += L.vy));
      let N = hypot(L.x - P, L.y - z) || 1,
        D = 2.1;
      ((L.x = P + ((L.x - P) / N) * D), (L.y = z + ((L.y - z) / N) * D), (P = L.x), (z = L.y));
    });
  }
  i.lock.forEach((C, P) => {
    ((C.x -= e * 0.26), (C.v = (C.v + (sin(s * 0.05 + P * 2) * 0.12 - C.x) * 0.22) * 0.78), (C.x = max(-2.6, min(2.6, C.x + C.v))));
  });
  let y = i.sl;
  ((y.x -= e * 0.4),
    (y.y -= n * 0.4),
    (y.vx = (y.vx - y.x * 0.2) * 0.76),
    (y.vy = (y.vy - y.y * 0.2) * 0.76),
    (y.x = max(-3, min(3, y.x + y.vx))),
    (y.y = max(-3.4, min(3, y.y + y.vy))));
  let x = i.aho;
  ((x.x -= e * 0.12 + n * 0.05), (x.v = (x.v - x.x * 0.24) * 0.84), (x.x = max(-1.2, min(1.2, x.x + x.v))));
  {
    let C = 0,
      P = 0,
      z = i.tip,
      L = z ? z[2] : 0,
      I = z ? z[3] : 0;
    (i.pap.forEach((N, D) => {
      ((N.x -= e * 0.5 + L * 0.5),
        (N.y -= n * 0.5 + I * 0.5),
        (N.vx = (N.vx + (C + sin(s * 0.07 + D * 0.8) * 0.3 - N.x) * 0.16) * 0.8),
        (N.vy = (N.vy + (P + 2 - N.y) * 0.18) * 0.78),
        (N.x += N.vx),
        (N.y += N.vy));
      let B = hypot(N.x - C, N.y - P) || 1,
        H = 1.9;
      ((N.x = C + ((N.x - C) / B) * H), (N.y = P + ((N.y - P) / B) * H), (C = N.x), (P = N.y));
    }),
      z && ((z[2] *= 0.5), (z[3] *= 0.5)));
  }
  (t.pose !== i.pk ? ((i.pk = t.pose), (i.pt = 0)) : i.pt++,
    !t.pose && !t.run && !t.air && !t.mood && !t.happy && !t.low && !i.ft && h < 0.05 && i.sy > -0.5
      ? (i.idle++,
        i.act
          ? --i.actT <= 0 && (i.act = 0)
          : i.idle >= 170 &&
            (i.idle - 170) % 230 === 0 &&
            ((i.act = [1, 3, 2, 1, 4][i.actN++ % 5]), (i.actT = [0, 110, 120, 60, 100][i.act]), i.act === 3 && (i.ear = 40)))
      : ((i.idle = 0), (i.act = 0)));
  let E = i.act ? i.actT : 0,
    w = i.act === 1 ? (E > 14 ? 1 : 0) : i.act === 2 ? (E > 70 ? 0.8 : E > 24 ? 0.1 : 0) : 0;
  ((i.hd += (w - i.hd) * 0.16), (i.tk += ((t.talk ? 1 : 0) - i.tk) * 0.14));
  let T = 0,
    R = 0;
  (i.act === 2
    ? (T = E > 84 ? -1.1 * sign(l || 1) : E > 24 ? 1.1 * sign(l || 1) : 0)
    : t.aim !== void 0 && t.pose
      ? ((T = cos(t.aim) * 0.7), (R = sin(t.aim) * 0.8))
      : t.air && (R = max(-0.8, min(0.9, (t.vy || 0) * 0.2))),
    (i.gx += (T - i.gx) * 0.22),
    (i.gy += (R - i.gy) * 0.22),
    --i.blink < 0 && (i.blink = (s * 31) % 5 === 0 && i.idle > 60 ? 15 : 90 + ((s * 7919) % 160)),
    i.ear > 0 ? i.ear-- : (s * 31) % 257 === 0 && (i.ear = 14));
}
function Gi(i, t) {
  (i.beginPath(), i.moveTo(t[0], t[1]));
  for (let e = 2; e < t.length; e += 6) i.bezierCurveTo(t[e], t[e + 1], t[e + 2], t[e + 3], t[e + 4], t[e + 5]);
  i.closePath();
}
var Hd = (i, t, e, n, s = 0) => {
    let r = i.slice();
    for (let o = 0; o < r.length; o += 2) {
      let a = Vu((r[o + 1] - t) / (e - t));
      ((r[o] += n * a * a), (r[o + 1] += s * a * a));
    }
    return r;
  },
  Ex = (i) => i.map((t, e) => (e % 2 ? t : -t)),
  St = (i, t) => {
    ((i.fillStyle = t), i.fill());
  },
  Pt = (i, t, e) => {
    ((i.strokeStyle = t), (i.lineWidth = e), (i.lineCap = "round"), (i.lineJoin = "round"), i.stroke());
  },
  Mi = (i, t, e, n, s, ...r) => {
    let o = i.createLinearGradient(t, e, n, s);
    for (let a = 0; a < r.length; a += 2) o.addColorStop(r[a], r[a + 1]);
    return o;
  },
  di = (i, t, e, n, s = n, r = 0) => {
    (i.beginPath(), i.ellipse(t, e, max(0.01, n), max(0.01, s), r, 0, Rr));
  };
function Kl(i, t, e, n, s, r, o, a) {
  let u = -(s - e),
    l = n - t,
    c = hypot(u, l) || 1;
  ((u *= a / 2 / c),
    (l *= a / 2 / c),
    i.moveTo(t - u, e - l),
    i.quadraticCurveTo(n - u * 0.8, s - l * 0.8, r, o),
    i.quadraticCurveTo(n + u * 0.8, s + l * 0.8, t + u, e + l),
    i.closePath());
}
function Qi(i, t, e, n, s, r, o, a) {
  let u = -(o - e),
    l = r - t,
    c = hypot(u, l) || 1;
  ((u *= a / c), (l *= a / c), i.moveTo(t, e), i.quadraticCurveTo(n + u, s + l, r, o), i.quadraticCurveTo(n - u, s - l, t, e), i.closePath());
}
var Ax = [1.5, 3.2, 5, 6.2, 5.6, 3.3, 0];
function iM(i, t, e, n, s, r, o = 1) {
  let a = [[n, s]];
  for (let S of t.tail) a.push([n + S.x * e * o, s + S.y * o]);
  let u = (S) => {
      S = max(0, min(5.999, S));
      let M = floor(S),
        y = S - M,
        x = (D) => a[max(0, min(6, D))],
        A = x(M - 1),
        E = x(M),
        w = x(M + 1),
        T = x(M + 2),
        R = y * y,
        C = R * y,
        P = [];
      for (let D of [0, 1])
        ((P[D] = 0.5 * (2 * E[D] + (w[D] - A[D]) * y + (2 * A[D] - 5 * E[D] + 4 * w[D] - T[D]) * R + (3 * E[D] - A[D] - 3 * w[D] + T[D]) * C)),
          (P[D + 2] = 0.5 * (w[D] - A[D] + 2 * (2 * A[D] - 5 * E[D] + 4 * w[D] - T[D]) * y + 3 * (3 * E[D] - A[D] - 3 * w[D] + T[D]) * R)));
      let z = hypot(P[2], P[3]) || 1,
        L = Ax[M],
        I = Ax[M + 1],
        N = y * y * (3 - 2 * y);
      return [P[0], P[1], P[2] / z, P[3] / z, (M === 5 ? L * (1 - y ** 1.5) : ie(L, I, N)) * o];
    },
    l = (S, M) => {
      let y = u(S);
      return [y[0] - y[3] * y[4] * M, y[1] + y[2] * y[4] * M];
    },
    c = u(3),
    h = c[2] > 0 ? -1 : 1,
    f = r ? [0.9, 1.7, 2.5, 3.3, 4.1, 4.8] : [1.4, 2.7, 3.9, 4.8],
    p = r ? [1.2, 2.1, 2.9, 3.7, 4.45] : [2, 3.3, 4.4],
    d = () => {
      (i.beginPath(), i.moveTo(...l(0, 1)));
      let S = 0;
      for (let A of f)
        (i.quadraticCurveTo(...l((S + A) / 2 + 0.1, 1.15), ...l(A + 0.42, 1.13)),
          i.quadraticCurveTo(...l(A + 0.26, 1.02), ...l(A + 0.2, 0.95)),
          (S = A + 0.2));
      let M = u(5.999);
      i.bezierCurveTo(
        ...l((S + 6) / 2 - 0.15, h > 0 ? 1.3 : 1.12),
        ...l(5.8, h > 0 ? 0.5 : 0.7),
        M[0] + (M[2] * 3.3 + M[3] * h * 0.9) * o,
        M[1] + (M[3] * 3.3 - M[2] * h * 0.9) * o,
      );
      let y = p.slice().reverse(),
        x = 6;
      for (let A of y)
        (x === 6
          ? i.bezierCurveTo(...l(5.8, h > 0 ? -0.7 : -0.5), ...l(5.25, h > 0 ? -1.12 : -1.3), ...l(A + 0.2, -0.95))
          : i.quadraticCurveTo(...l((x + A) / 2 + 0.25, -1.13), ...l(A + 0.2, -0.95)),
          i.quadraticCurveTo(...l(A + 0.28, -1.02), ...l(A + 0.42, -1.13)),
          (x = A));
      (i.quadraticCurveTo(...l(x * 0.6, -1.12), ...l(0, -1)), i.closePath());
    },
    v = l(3, h * 1),
    m = l(3, -h * 1);
  (d(),
    St(i, Mi(i, v[0], v[1], m[0], m[1], 0, rt.hairL, 0.3, rt.hair, 0.72, rt.hairD, 1, rt.hairDD)),
    i.save(),
    d(),
    i.clip(),
    i.beginPath(),
    i.moveTo(...l(0, -h)));
  for (let S of [1, 2, 3, 4, 5, 6]) i.lineTo(...l(S, -h * 1.4));
  for (let S of [5.6, 4.6, 3.7, 2.8, 1.8]) (i.quadraticCurveTo(...l(S + 0.5, -h * 0.75), ...l(S + 0.25, -h * 0.18)), i.lineTo(...l(S, -h * 0.5)));
  (i.closePath(), St(i, "rgba(170,62,22,0.38)"), i.beginPath());
  for (let [S, M, y] of r
    ? [
        [1, 0.55, 1.3],
        [1.6, 0.75, 1.2],
        [2.3, 0.5, 1.4],
        [2.9, 0.78, 1.1],
        [3.2, 0.3, 1],
      ]
    : [
        [1.2, 0.6, 1.6],
        [2.4, 0.62, 1.5],
      ]) {
    let x = l(S, h * M),
      A = l(S + y / 2, h * (M + 0.07)),
      E = l(S + y, h * M);
    Qi(i, x[0], x[1], A[0], A[1], E[0], E[1], (r ? 0.5 : 0.75) * o);
  }
  if ((St(i, "rgba(255,232,180,0.72)"), r)) {
    i.beginPath();
    for (let [S, M, y] of [
      [0.8, 0.1, 1],
      [1.3, -0.35, 1.1],
      [1.9, 0.12, 1.1],
      [2.2, -0.5, 1],
      [2.7, -0.1, 1.1],
      [3, -0.62, 0.9],
      [3.4, 0.05, 0.8],
    ]) {
      let x = l(S, h * M),
        A = l(S + y * 0.6, h * (M - 0.06)),
        E = l(S + y, h * (M + 0.02));
      Qi(i, x[0], x[1], A[0], A[1], E[0], E[1], 0.24 * o);
    }
    St(i, "rgba(150,54,18,0.5)");
  }
  let g = r ? 6 : 4;
  (i.beginPath(), i.moveTo(...l(4.25, 1.4)));
  for (let S = 0; S < g; S++) {
    let M = 1.25 - (S / g) * 2.5,
      y = 1.25 - ((S + 1) / g) * 2.5,
      x = S % 2 ? 0.75 : 0.5;
    (i.quadraticCurveTo(...l(4 - x * 0.3, ie(M, y, 0.25)), ...l(4 - x, ie(M, y, 0.5))),
      i.quadraticCurveTo(...l(4 + 0.12, ie(M, y, 0.6)), ...l(4.25, y)));
  }
  {
    let S = u(5.999),
      M = [-S[3], S[2]],
      y = 9 * o;
    (i.lineTo(S[0] - M[0] * y, S[1] - M[1] * y),
      i.lineTo(S[0] + S[2] * 5 * o - M[0] * y, S[1] + S[3] * 5 * o - M[1] * y),
      i.lineTo(S[0] + S[2] * 5 * o + M[0] * y, S[1] + S[3] * 5 * o + M[1] * y),
      i.lineTo(S[0] + M[0] * y, S[1] + M[1] * y));
  }
  i.closePath();
  let _ = l(4.8, h),
    b = l(4.8, -h);
  if ((St(i, Mi(i, _[0], _[1], b[0], b[1], 0, "#ffffff", 0.45, rt.cream, 1, rt.creamD)), r)) {
    i.beginPath();
    for (let [S, M, y] of [
      [4.3, -0.4, 0.9],
      [4.6, 0.15, 0.9],
      [4.8, -0.65, 0.7],
      [5, -0.2, 0.7],
    ]) {
      let x = l(S, h * M),
        A = l(S + y * 0.6, h * (M * 0.9)),
        E = l(S + y, h * M * 0.8);
      Qi(i, x[0], x[1], A[0], A[1], E[0], E[1], 0.26 * o);
    }
    St(i, "rgba(205,150,120,0.55)");
  }
  (i.restore(), d(), Pt(i, rt.lnHair, (r ? 0.3 : 0.4) * o));
}
var nM = [
    -5.7, -2, -6, 0.6, -5.9, 2.6, -4.7, 4, -3.6, 5.2, -1.6, 6, 0, 6, 1.6, 6, 3.6, 5.2, 4.7, 4, 5.9, 2.6, 6, 0.6, 5.7, -2, 5.2, -6, -5.2, -6, -5.7, -2,
  ],
  sM = [
    -4.6, -2, -5, 0.6, -4.8, 2.4, -3.4, 3.9, -2, 5.2, 0.3, 6.1, 2.2, 6.1, 3.9, 6.1, 5.6, 5, 6.1, 3.4, 6.5, 2, 5.9, 0.8, 6, -1.6, 6.2, -6, -4.4, -6,
    -4.6, -2,
  ],
  rM = [-6.9, 0.9, -7.9, -3.9, -4.7, -7.6, 0, -7.6, 4.7, -7.6, 7.9, -3.9, 6.9, 0.9],
  oM = [-6.7, 1, -8.2, -3.6, -5.3, -7.6, -0.3, -7.6, 4.5, -7.6, 7.7, -4.2, 6.7, 0.2],
  aM = [6.2, 3, 5.2, -0.6, 4.55, 0.5, 3.1, -2.1, 1.55, 0.2, 0.35, -3, -1.25, 0.5, -2.5, -2.05, -4.5, 0.6, -5.25, -0.4, -6.3, 3.1],
  lM = [6.4, 1.3, 6, -1.4, 5.75, -0.4, 4.5, -2.3, 3.3, 0.1, 2.25, -3, 0.95, 0.6, -0.8, -2.05, -3.2, 0.9, -4, -0.3, -5.2, 3],
  cM = [-1, -1, -1, 1, 1, 1],
  uM = [
    -6.2, -4, -8.6, -0.5, -8.5, 3.6, -9, 5.8, -9.3, 6.8, -9.8, 7.7, -10.5, 8.3, -9.2, 8.6, -8, 8.3, -7.2, 7.6, -7.3, 8.7, -7.2, 9.7, -6.8, 10.4, -5.6,
    10, -4.6, 9.3, -4, 8.4, -3.6, 9.4, -2.6, 10.4, -1.4, 11, -0.6, 10.2, 0.6, 10.2, 1.4, 11, 2.6, 10.4, 3.6, 9.4, 4, 8.4, 4.6, 9.3, 5.6, 10, 6.8,
    10.4, 7.2, 9.7, 7.3, 8.7, 7.2, 7.6, 8, 8.3, 9.2, 8.6, 10.5, 8.3, 9.8, 7.7, 9.3, 6.8, 9, 5.8, 8.5, 3.6, 8.6, -0.5, 6.2, -4, 4, -7, -4, -7, -6.2,
    -4,
  ],
  hM = [
    -6.4, -4.2, -9.5, -0.8, -9, 3.2, -9.8, 5.6, -10.2, 6.6, -10.8, 7.4, -11.6, 7.9, -10.2, 8.4, -8.9, 8.1, -8, 7.4, -8.1, 8.6, -8.1, 9.7, -7.8, 10.6,
    -6.5, 10.2, -5.3, 9.4, -4.7, 8.5, -4.4, 9.5, -3.5, 10.5, -2.4, 11.1, -1.5, 10.3, -0.5, 10, 0.2, 9.8, 1.2, 9.4, 2.2, 8.4, 2.8, 7.4, 3.6, 8, 4.6,
    8.4, 5.6, 8.4, 5.9, 7.6, 6, 6.8, 5.9, 6, 6.5, 6.2, 7.1, 6.1, 7.7, 5.7, 7.4, 5, 7.2, 4.2, 7.1, 3.4, 7.3, 1, 7.3, -1.5, 5.6, -4.2, 3.6, -7, -4, -7,
    -6.4, -4.2,
  ],
  Cx = [-7.1, -2, -8.4, 0.6, -8.3, 3.6, -7.5, 5.9, -7.1, 6.3, -6.3, 6.3, -5.9, 5.9, -5.3, 4, -5.2, 1.6, -5.4, -1.2, -5.6, -2.6, -6.4, -2.8, -7.1, -2],
  Rx = [-7.5, 5.9, -8.5, 7.2, -8.3, 9, -7.1, 10.8, -6.1, 9.6, -5.1, 7.8, -5.9, 5.9, -6.3, 6.3, -7.1, 6.3, -7.5, 5.9],
  fM = [-6.2, -2, -7.7, 0.6, -7.6, 3.6, -6.6, 6.1, -6.2, 6.5, -5.2, 6.5, -4.8, 6.1, -4, 4.2, -3.8, 1.6, -4.1, -1.2, -4.4, -2.6, -5.4, -2.8, -6.2, -2],
  dM = [-6.6, 6.1, -7.8, 7.5, -7.6, 9.5, -6.2, 11.3, -5, 10, -3.9, 8, -4.8, 6.1, -5.2, 6.5, -6.2, 6.5, -6.6, 6.1],
  pM = [5.9, -2, 7.2, 0.4, 7.4, 3, 6.9, 5.2, 6.6, 5.5, 6.1, 5.5, 5.8, 5.2, 5.4, 3.4, 5.2, 1.6, 5, -1.2, 5, -2.4, 5.4, -2.6, 5.9, -2],
  mM = [6.9, 5.2, 7.5, 6.3, 7.4, 7.8, 6.5, 9.2, 5.8, 8.2, 5.2, 6.8, 5.8, 5.2, 6.1, 5.5, 6.6, 5.5, 6.9, 5.2],
  Px = [
    -6.9, -1, -7.9, -4.8, -4.7, -7.6, 0, -7.6, 4.7, -7.6, 7.9, -4.8, 6.9, -1, 8.5, 1.6, 8.3, 4.2, 9, 6.2, 9.3, 7.2, 9.8, 7.9, 10.4, 8.4, 9.1, 8.7, 8,
    8.4, 7.2, 7.8, 7.2, 8.8, 6.9, 9.8, 6.3, 10.6, 5.1, 10.1, 4.3, 9.3, 3.8, 8.5, 3.4, 9.7, 2.4, 10.7, 1, 11.2, 0.2, 10.5, -0.6, 9.8, -1.2, 8.9, -1.8,
    10.1, -2.8, 10.9, -4.2, 11.3, -4.8, 10.3, -5, 9.5, -5.1, 8.7, -5.8, 9.7, -6.8, 10.2, -7.9, 10.4, -7.9, 9.4, -7.8, 8.5, -7.6, 7.7, -8.6, 8.2, -9.5,
    8.4, -10.6, 8.2, -9.7, 7.4, -9.3, 6.4, -9, 5.6, -8.4, 3.4, -8.6, 1.4, -6.9, -1,
  ],
  gM = Px.map((i, t) => {
    let e = t % 2 ? i : Px[t + 1],
      n = Vu(e / 6);
    return t % 2 ? (i > 0 ? i * 0.8 : i) : i * (1 - 0.1 * n);
  });
function Ix(i, t, e, n, s = 0) {
  let r = t,
    o = e + s;
  for (let a = 0, u = 0; a < n.length; a += 4, u++) {
    let l = n[a],
      c = n[a + 1] + s,
      h = cM[u],
      f = n[a + 2],
      p = n[a + 3] + s;
    (h > 0
      ? i.bezierCurveTo(r + (l - r) * 0.02, o + (c - o) * 0.5, l + (r - l) * 0.42, c - (c - o) * 0.26, l, c)
      : i.bezierCurveTo(r + (l - r) * 0.2, o + (c - o) * 0.4, l + (r - l) * 0.02, c - (c - o) * 0.5, l, c),
      a + 2 < n.length &&
        (h > 0
          ? i.bezierCurveTo(l + (f - l) * 0.04, c + (p - c) * 0.42, f + (l - f) * 0.2, p + (c - p) * 0.4, f, p)
          : i.bezierCurveTo(l + (f - l) * 0.42, c + (p - c) * 0.26, f + (l - f) * 0.02, p + (c - p) * 0.5, f, p),
        (r = f),
        (o = p)));
  }
}
function vM(i, t, e, n, s, r, o, a, u) {
  (i.save(), i.translate(e, n), i.rotate(s), i.scale(r, 1));
  let l = [-2.9, 1.6, -3.2, -1.7, -1.9, -5.1, t * 0.6, -7.1, 2, -5.2, 3.2, -1.8, 2.9, 1.6];
  if (
    (Gi(i, l),
    St(i, Mi(i, 0, -7, 0, 1.5, 0, rt.hair, 0.5, rt.hair, 1, rt.hairD)),
    i.save(),
    Gi(i, l),
    i.clip(),
    i.beginPath(),
    i.moveTo(-4, -3.4),
    i.lineTo(-2, -4.1),
    i.lineTo(-1.3, -3),
    i.lineTo(-0.3, -4.2),
    i.lineTo(0.6, -3.1),
    i.lineTo(1.4, -4.2),
    i.lineTo(4, -3.3),
    i.lineTo(4, -9),
    i.lineTo(-4, -9),
    i.closePath(),
    St(i, Mi(i, 0, -7.4, 0, -3, 0, "#3d150b", 1, rt.ear)),
    i.beginPath(),
    i.moveTo(t * -3.4, 2),
    i.quadraticCurveTo(t * -2.2, -3, t * 0.4, -7.4),
    i.quadraticCurveTo(t * -1, -3, t * -1.6, 2),
    i.closePath(),
    St(i, "rgba(120,40,16,0.28)"),
    i.restore(),
    !a)
  ) {
    let c = ie(-t * 0.15, 0.35, u),
      h = [-1.75 + c, 1.4, -1.9 + c, -1.4, -1.05 + c, -3.8, t * 0.4 + c * 0.5, -5.3, 1.15 + c, -3.9, 1.95 + c, -1.5, 1.75 + c, 1.4];
    (Gi(i, h), St(i, Mi(i, 0, -5.3, 0, 1.4, 0, "#e08a72", 0.5, "#ffb9a2", 1, "#ffd9c4")), i.beginPath());
    for (let [f, p, d, v, m, g] of [
      [-1.5, -1.7, -0.8, -0.9, -3, 1.3],
      [1.5, 1.6, -0.6, 0.95, -2.7, 1.3],
      [-0.5, -0.7, -0.4, -0.2, -2.2, 1.4],
      [0.6, 0.7, -0.2, 0.45, -1.7, 1.3],
    ])
      Kl(i, f + c, 1.7, p + c, d, v + c, m, g);
    St(i, rt.cream);
  }
  (Gi(i, l), Pt(i, rt.lnHair, o ? 0.28 : 0.4), i.restore());
}
function xM(i, t, e, n, s) {
  (i.save(),
    i.translate(t, e),
    i.rotate(-0.35),
    i.beginPath(),
    i.arc(0, 0, n, 0.7, Rr - 0.95),
    i.quadraticCurveTo(-n * 0.55, 0.1, n * 0.76, n * 0.64),
    i.closePath(),
    St(i, Mi(i, -n, -n, n, n, 0, "#fff6c8", 0.45, rt.gold, 1, rt.goldD)),
    Pt(i, "#7a3f0a", s ? 0.22 : 0.36),
    s && (di(i, n * 0.36, -0.05, n * 0.3), St(i, rt.red), Pt(i, rt.lnRed, 0.16), di(i, n * 0.28, -n * 0.14, n * 0.09), St(i, "#fff")),
    i.restore());
}
function Em(i, t, e, n, s) {
  (di(i, t, e, n),
    St(i, Mi(i, t - n, e - n, t + n * 0.6, e + n, 0, "#fff3b8", 0.5, rt.gold, 1, rt.goldD)),
    Pt(i, "#7a3f0a", s ? 0.18 : 0.3),
    s &&
      (i.beginPath(),
      i.moveTo(t - n * 0.75, e + n * 0.12),
      i.lineTo(t + n * 0.75, e + n * 0.12),
      i.moveTo(t, e + n * 0.25),
      i.lineTo(t, e + n * 0.8),
      Pt(i, "#8a4a0c", 0.16)));
}
function kx(i, t, e, n, s, r) {
  ((t = Hd(t, -1, 6.3, s)),
    (e = Hd(e, 5, 11, r * 0.8).map((h, f) => (f % 2 ? h : h + s))),
    Gi(i, e),
    St(i, Mi(i, 0, 6, 0, 11, 0, rt.hairD, 0.25, rt.hair, 0.55, rt.hairL, 1, rt.cream)),
    Pt(i, rt.lnHair, n ? 0.26 : 0.36),
    Gi(i, t),
    St(i, Mi(i, 0, -2, 0, 6.4, 0, rt.hair, 0.4, rt.hair, 1, rt.hairD)),
    Pt(i, rt.lnHair, n ? 0.26 : 0.36));
  let o = t[6],
    a = t[12],
    u = t[7],
    l = (o + a) / 2,
    c = (a - o) / 2;
  (n &&
    (i.beginPath(),
    Qi(i, ie(o, a, 0.3) - 0.3, -0.4, o - 0.1, 2.6, l - 0.2, 5.4, 0.22),
    Qi(i, l + 0.3, 1, l + 0.1, 3.2, l + 0.15, 5.2, 0.16),
    St(i, "rgba(160,60,20,0.5)"),
    i.beginPath(),
    Qi(i, o + 0.2, 0, o - 0.55, 2.4, o + 0.35, 4.6, 0.32),
    St(i, "rgba(255,228,170,0.8)"),
    i.beginPath(),
    Qi(i, l + r * 0.2, 7, l - 0.3 + r * 0.4, 8.4, l + r * 0.7, 10, 0.2),
    St(i, "rgba(190,96,40,0.45)")),
    i.beginPath(),
    i.moveTo(o - 0.15, u - 0.35),
    i.quadraticCurveTo(l, u + 0.35, a + 0.15, u - 0.35),
    i.lineTo(a + 0.12, u + 0.55),
    i.quadraticCurveTo(l, u + 1.2, o - 0.12, u + 0.55),
    i.closePath(),
    St(i, rt.red),
    Pt(i, rt.lnRed, n ? 0.2 : 0.3),
    Em(i, l, u + 0.95, n ? 0.62 : 0.72, n));
}
function Ox(i, t, e, n, s, r, o) {
  for (let a of [0, 1]) {
    let u = t.rib[a].map((f) => [f.x * e, f.y]),
      l = a ? 1 : -1,
      c = u.map((f, p) => {
        let d = p ? u[p - 1] : [0, 0],
          v = hypot(f[0] - d[0], f[1] - d[1]) || 1;
        return [(f[0] - d[0]) / v, (f[1] - d[1]) / v];
      }),
      h = (f, p, d = 0) => [n + u[f][0] + c[f][1] * p * l + c[f][0] * d, s + u[f][1] - c[f][0] * p * l + c[f][1] * d];
    (i.beginPath(),
      i.moveTo(n + l * 0.3, s),
      i.quadraticCurveTo(...h(0, 0.6), ...h(1, 0.7)),
      i.lineTo(...h(2, 1.3, 0.5)),
      i.lineTo(...h(2, 0.4, -0.3)),
      i.lineTo(...h(2, -0.5, 0.9)),
      i.lineTo(...h(1, -0.9)),
      i.quadraticCurveTo(...h(0, -0.6), n - l * 0.3, s),
      i.closePath(),
      St(i, Mi(i, n, s, n, s + 6, 0, rt.redD, 0.4, rt.red, 1, rt.redL)),
      Pt(i, rt.lnRed, o ? 0.24 : 0.34));
  }
  for (let a of [-1, 1]) {
    let u = a * r,
      l = [
        n,
        s,
        n + u * 0.9,
        s - 3.2,
        n + u * 3.4,
        s - 4,
        n + u * 4.5,
        s - 2.4,
        n + u * 5,
        s - 0.8,
        n + u * 4.8,
        s + 1.2,
        n + u * 3.9,
        s + 2.1,
        n + u * 2.6,
        s + 2.3,
        n + u * 1,
        s + 1,
        n,
        s,
      ];
    (Gi(i, l),
      St(i, Mi(i, n, s - 3.5, n, s + 2.2, 0, rt.redL, 0.4, rt.red, 1, rt.redD)),
      i.beginPath(),
      Qi(i, n + u * 0.5, s - 0.2, n + u * 2, s - 1.2, n + u * 3.3, s - 1.5, 0.5),
      Qi(i, n + u * 0.5, s + 0.2, n + u * 1.9, s + 0.5, n + u * 3, s + 0.8, 0.35),
      St(i, "rgba(110,10,36,0.5)"),
      o &&
        (i.beginPath(),
        i.moveTo(n + u * 4.1, s - 2.2),
        i.quadraticCurveTo(n + u * 4.5, s - 0.4, n + u * 3.6, s + 1.5),
        Pt(i, "rgba(255,214,110,0.85)", 0.2)),
      Gi(i, l),
      Pt(i, rt.lnRed, o ? 0.26 : 0.36));
  }
  Em(i, n, s, 1.15, o);
}
function bM(i, t, e, n, s, r, o, a, u, l, c, h) {
  let f = o === "fierce" ? 0.36 : o === "sad" || o === "worry" ? -0.3 : 0,
    p = o === "fierce" || o === "sad" ? 0.86 : o === "wow" ? (c > 1 ? 0.98 : 1.12) : o === "joy" ? 1 : 0.93,
    d = ie(p, -0.66, l),
    v = 1 - l * 0.5,
    m = t - r * n * 0.95,
    g = ie(e - s * (0.46 - f * 0.75), e + s * 0.2, l),
    _ = t + r * n * 1.04,
    b = ie(e - s * (0.14 + f * 0.7), e + s * 0.16, l),
    S = e - s * (1.04 * d - f * 0.5),
    M = e - s * (1.2 * d + f * 0.3);
  if (l < 0.9) {
    let y = [
      m,
      g,
      m + r * n * 0.12,
      S,
      t + r * n * 0.56,
      M,
      _,
      b,
      _,
      e + s * 0.58,
      t + r * n * 0.62,
      e + s,
      t,
      e + s,
      t - r * n * 0.62,
      e + s,
      m - r * n * 0.05,
      e + s * 0.5,
      m,
      g,
    ];
    (Gi(i, y), St(i, Mi(i, 0, e - s, 0, e + s, 0, "#cdb4cc", 0.42, "#fffaf6", 1, "#ffffff")), i.save(), Gi(i, y), i.clip());
    let x = o === "wow" ? 0.8 : 1,
      A = t + a,
      E = e + s * 0.1 + u,
      w = n * 0.83 * x,
      T = s * 0.92 * x;
    if (
      (di(i, A, E, w, T),
      St(i, Mi(i, 0, E - T, 0, E + T, 0, "#571322", 0.3, "#a02c20", 0.58, "#ee6f20", 0.82, "#ffb53c", 1, "#ffe78a")),
      c && Pt(i, "#3d0c1a", n * 0.13),
      c)
    ) {
      if ((i.save(), di(i, A, E, w * 0.94, T * 0.95), i.clip(), di(i, A, E + T * 0.78, w * 0.72, T * 0.42), St(i, "rgba(255,244,170,0.6)"), c > 1)) {
        i.beginPath();
        for (let R = 0; R < 9; R++) {
          let C = PI * (0.08 + (R / 8) * 0.84);
          (i.moveTo(A + cos(C) * w * 0.45, E + sin(C) * T * 0.5), i.lineTo(A + cos(C) * w * 0.86, E + sin(C) * T * 0.88));
        }
        Pt(i, "rgba(160,40,20,0.4)", n * 0.05);
      }
      i.restore();
    }
    if (
      (di(i, A, E - T * 0.06, w * 0.36, T * 0.4),
      St(i, "#2e0816"),
      i.beginPath(),
      i.moveTo(m - r, g + s * 0.12),
      i.bezierCurveTo(m + r * n * 0.12, S + s * 0.42, t + r * n * 0.56, M + s * 0.42, _ + r, b + s * 0.2),
      i.lineTo(_ + r, e - s * 1.6),
      i.lineTo(m - r, e - s * 1.6),
      i.closePath(),
      St(i, "rgba(52,8,40,0.34)"),
      (i.fillStyle = "#ffffff"),
      di(i, t - h * n * 0.34 + a * 0.5, e - s * 0.36 * min(1, d + 0.1), n * 0.44, s * 0.31, -0.35 * h),
      i.fill(),
      di(i, t + h * n * 0.4 + a * 0.5, e + s * 0.46, n * (c ? 0.2 : 0.24), s * (c ? 0.14 : 0.16)),
      i.fill(),
      c > 1 && (di(i, t + h * n * 0.16, e - s * 0.62, n * 0.1), i.fill(), di(i, t - h * n * 0.5, e + s * 0.26, n * 0.08), i.fill()),
      o === "joy")
    ) {
      i.beginPath();
      for (let R = 0; R < 8; R++) {
        let C = (R * PI) / 4 - PI / 2,
          P = R % 2 ? 0.16 : 0.62;
        i.lineTo(t + cos(C) * n * P, e - s * 0.05 + sin(C) * s * P * 0.8);
      }
      (i.closePath(), i.fill());
    }
    (i.restore(),
      c &&
        (i.beginPath(),
        Qi(i, t - r * n * 0.2, e + s * 1.05, t + r * n * 0.6, e + s * 1.06, t + r * n * 1.02, e + s * 0.5, 0.13),
        St(i, "rgba(150,60,50,0.75)")));
  }
  (i.beginPath(),
    i.moveTo(m - r * n * 0.08, g + s * 0.03),
    i.bezierCurveTo(m + r * n * 0.02, S - s * 0.3 * v, t + r * n * 0.62, M - s * 0.44 * v, _ + r * n * 0.16, b - s * 0.2 * v),
    i.lineTo(_ + r * n * 0.46, b - s * 0.13),
    i.quadraticCurveTo(_ + r * n * 0.24, b + s * 0.05, _ + r * n * 0.02, b + s * 0.12),
    i.bezierCurveTo(t + r * n * 0.52, M + s * 0.05, m + r * n * 0.24, S + s * 0.05, m - r * n * 0.08, g + s * 0.03),
    i.closePath(),
    St(i, rt.lash),
    c &&
      (i.beginPath(),
      Kl(i, _ + r * n * 0.02, b + s * 0.12, _ + r * n * 0.22, b + s * 0.2, _ + r * n * 0.38, b + s * 0.12, 0.22),
      l < 0.5 && Qi(i, m + r * n * 0.35, S - s * 0.2, t + r * n * 0.5, M - s * 0.46, _ + r * n * 0.02, b - s * 0.6, 0.09),
      St(i, "#7c2c22")));
}
var Bx = [0.86, 0.79, 0.74];
function yM(i, t, e, n, s, r, o, a) {
  let u = Bx[r],
    l = [ie(-3.12, -0.98, n), ie(3.12, 4.32, n)],
    c = [ie(1.82, 1.92, n) * ie(1, u, 0.68), ie(1.82, 1.36, n) * ie(1, u, 0.68)],
    h = 2.5 * u,
    f = 1.72 + (1 - u) * 1.5,
    p = t.blink,
    d = a ? 0 : p < 9 ? [0.3, 0.7, 1, 1, 1, 1, 0.8, 0.5, 0.2][p] : 0,
    v = ie(0, 2.05, n),
    m = 4.62;
  if (!e.soft)
    for (let S of [0, 1]) {
      let M = S ? ie(4.2, 5, n) : ie(-4.2, -2.3, n),
        y = S ? ie(1.35, 0.85, n) : 1.35,
        x = a === "happy" || a === "joy" || a === "eat" ? 0.62 : a === "sad" ? 0.3 : 0.46;
      if ((di(i, M, 3.95, y, 0.82), St(i, `rgba(255,112,104,${x})`), r)) {
        i.beginPath();
        for (let A of [-0.5, 0, 0.5]) (i.moveTo(M + A * y + 0.16, 3.62), i.lineTo(M + A * y - 0.16, 4.2));
        (Pt(i, "rgba(232,76,80,0.6)", 0.15), di(i, M - o * y * 0.45, 3.55, 0.24, 0.15, -0.4 * o), St(i, "rgba(255,255,255,0.85)"));
      }
    }
  for (let S of [0, 1]) {
    let M = S ? 1 : -1,
      y = l[S],
      x = c[S];
    if (e.soft && (a === "happy" || a === "eat" || (a === "wink" && !S))) {
      let A = (w) => y + (M * w * x) / 1.5,
        E = (w) => f + w;
      (i.beginPath(),
        i.moveTo(A(-1.56), E(0.86)),
        i.bezierCurveTo(A(-1.24), E(-0.5), A(-0.62), E(-1.16), A(0.06), E(-1.14)),
        i.bezierCurveTo(A(0.84), E(-1.12), A(1.34), E(-0.55), A(1.62), E(0.02)),
        i.quadraticCurveTo(A(1.86), E(0.06), A(2.3), E(-0.26)),
        i.quadraticCurveTo(A(2.12), E(0.24), A(1.8), E(0.4)),
        i.quadraticCurveTo(A(1.95), E(0.5), A(2.18), E(0.46)),
        i.quadraticCurveTo(A(1.9), E(0.82), A(1.58), E(0.78)),
        i.bezierCurveTo(A(1.22), E(0.08), A(0.72), E(-0.55), A(0.04), E(-0.58)),
        i.bezierCurveTo(A(-0.56), E(-0.6), A(-1.12), E(-0.02), A(-1.56), E(0.86)),
        i.closePath(),
        St(i, rt.lash),
        i.beginPath(),
        Qi(i, A(-0.95), E(-1.3), A(0.1), E(-2.05), A(1.2), E(-1.12), 0.1),
        St(i, "rgba(170,80,60,0.6)"));
      continue;
    }
    if (a === "happy" || a === "eat" || (a === "wink" && !S)) {
      (i.beginPath(),
        i.moveTo(y - x * 1.08, f + 0.9),
        i.quadraticCurveTo(y, f - 2.35, y + x * 1.08, f + 0.9),
        i.quadraticCurveTo(y, f - 1.15, y - x * 1.08, f + 0.9),
        i.closePath(),
        St(i, rt.lash),
        i.beginPath(),
        Kl(i, y + M * x * 0.98, f + 0.5, y + M * x * 1.2, f + 0.3, y + M * x * 1.4, f - 0.1, 0.4),
        St(i, rt.lash));
      continue;
    }
    if (a === "down") {
      i.beginPath();
      let A = e.soft ? 110 : 26,
        E = min(x * 1.02, h * 0.86);
      for (let w = 0; w <= A; w++) {
        let T = w / A,
          R = M * (T * Rr * 2.1 - s * 0.05),
          C = E * (0.08 + 0.92 * T);
        i[w ? "lineTo" : "moveTo"](y + cos(R) * C, f + 0.1 + sin(R) * C * 1.06);
      }
      (Pt(i, rt.lash, r ? 0.42 : 0.52),
        di(i, y + M * x * 0.92, f + 2.1 + (r ? sin(s * 0.07 + S) * 0.12 : 0), 0.46, 0.62, M * 0.2),
        St(i, "rgba(176,228,255,0.96)"),
        r && Pt(i, "#5a9ad0", 0.14));
      continue;
    }
    if (a === "hurt") {
      (i.beginPath(),
        i.moveTo(y + M * x * 0.8, f - 1.25),
        i.lineTo(y - M * x * 0.75, f + 0.15),
        i.lineTo(y + M * x * 0.8, f + 1.25),
        Pt(i, rt.lash, r ? 0.62 : 0.72),
        r && (di(i, y + M * x * 1.05, f + 1.3, 0.42, 0.56, M * 0.3), St(i, "rgba(170,226,255,0.95)"), Pt(i, "#5a9ad0", 0.14)));
      continue;
    }
    bM(i, y, f, x, h, M, a, t.gx * o * 0.5 + n * 0.12, t.gy * 0.4, a === "sleep" || a === "yawn" ? 1 : d, r, o);
  }
  r && (di(i, ie(0, 2.45, n), 3.55, 0.2, 0.13), St(i, "#dd8468"));
  let g = "#8c2430",
    _ = e.talk ? abs(sin(s * 0.21)) * (0.6 + 0.4 * sin(s * 0.057)) : 0,
    b = (S, M) => {
      (i.beginPath(),
        i.moveTo(v - S, m - 0.25),
        i.quadraticCurveTo(v, m + 0.1, v + S, m - 0.25),
        i.bezierCurveTo(v + S * 0.9, m + M, v - S * 0.9, m + M, v - S, m - 0.25),
        i.closePath(),
        St(i, "#a3263a"),
        r &&
          (i.save(),
          i.clip(),
          di(i, v, m + M * 0.86, S * 0.75, M * 0.42),
          St(i, "#ff8a8a"),
          i.beginPath(),
          i.moveTo(v + S * 0.4, m - 0.3),
          i.lineTo(v + S * 0.62, m + 0.42),
          i.lineTo(v + S * 0.84, m - 0.3),
          i.closePath(),
          St(i, "#fff"),
          i.restore()));
    };
  if (e.talk && a !== "hurt" && a !== "yawn") {
    let S = a === "happy" || a === "joy" ? 1.2 : 0.95;
    (b(S, 0.25 + _ * (S + 0.35)),
      i.beginPath(),
      i.moveTo(v - S * 1.1, m - 0.33),
      i.quadraticCurveTo(v, m + 0.12, v + S * 1.1, m - 0.33),
      Pt(i, g, r ? 0.2 : 0.34));
  } else if (a === "happy" || a === "joy" || a === "wink" || e.open)
    (b(1.25, 1.75), i.beginPath(), i.moveTo(v - 1.45, m - 0.35), i.quadraticCurveTo(v, m + 0.14, v + 1.45, m - 0.35), Pt(i, g, r ? 0.2 : 0.34));
  else if (a === "down") {
    i.beginPath();
    for (let S = 0; S <= 12; S++) {
      let M = S / 12;
      i[S ? "lineTo" : "moveTo"](v - 1.35 + 2.7 * M, m + 0.42 + sin(M * PI * 5) * 0.3);
    }
    Pt(i, g, r ? 0.27 : 0.4);
  } else if (a === "hurt") (di(i, v, m + 0.3, 0.85, 0.72), St(i, "#a3263a"), Pt(i, g, 0.2));
  else if (a === "yawn")
    (di(i, v, m + 0.35, 0.95, 1.15),
      St(i, "#a3263a"),
      Pt(i, g, 0.2),
      r && (di(i, v, m + 0.95, 0.6, 0.45), St(i, "#ff8a8a")),
      di(i, l[1] + c[1] * 1.05, f + 1.1, 0.36, 0.48),
      St(i, "rgba(176,228,255,0.95)"));
  else if (a === "wow") (di(i, v, m + 0.35, 0.6, 0.78), St(i, "#a3263a"), Pt(i, g, 0.2));
  else if (a === "sad" || a === "worry")
    (i.beginPath(),
      i.moveTo(v - 0.95, m + 0.55),
      i.quadraticCurveTo(v - 0.45, m - 0.15, v, m + 0.2),
      i.quadraticCurveTo(v + 0.45, m + 0.5, v + 0.95, m + 0.35),
      Pt(i, g, r ? 0.24 : 0.38));
  else if (a === "fierce")
    (i.beginPath(),
      i.moveTo(v - 0.9, m + 0.28),
      i.quadraticCurveTo(v, m + 0.42, v + 1, m - 0.25),
      Pt(i, g, r ? 0.26 : 0.4),
      i.beginPath(),
      i.moveTo(v + 0.3, m + 0.2),
      i.lineTo(v + 0.55, m + 0.8),
      i.lineTo(v + 0.78, m),
      i.closePath(),
      St(i, "#fff"),
      r && Pt(i, g, 0.12));
  else if (a === "eat") {
    let S = sin(s * 0.4) * 0.3;
    (di(i, v, m + 0.2, 0.75 + S * 0.4, 0.4 - S * 0.3), St(i, "#a3263a"), Pt(i, g, 0.2));
  } else
    r
      ? (i.beginPath(),
        i.moveTo(v - 1.05, m - 0.22),
        i.quadraticCurveTo(v - 0.55, m + 0.62, v, m),
        i.quadraticCurveTo(v + 0.55, m + 0.62, v + 1.05, m - 0.22),
        Pt(i, g, r ? 0.24 : 0.38))
      : (i.beginPath(), i.moveTo(v - 0.95, m - 0.12), i.quadraticCurveTo(v, m + 0.85, v + 0.95, m - 0.12), Pt(i, g, 0.4));
  a === "sad" && (di(i, l[1] + c[1] * 0.7, f + 2.2, 0.42, 0.55), St(i, "rgba(176,228,255,0.95)"), r && Pt(i, "#6aa6d8", 0.12));
}
function _M(i, t, e, n) {
  if (!n && !e) return;
  let s = Bx[n],
    r = [ie(-2.9, -0.78, t), ie(2.9, 4.2, t)];
  for (let o of [0, 1]) {
    let a = o ? 1 : -1,
      u = r[o],
      l = o ? ie(1, 0.78, t) : 1,
      c = -2.7 + (1 - s) * 2.6 - (e === "wow" || e === "joy" ? 0.7 : e === "happy" ? 0.45 : 0),
      h = e === "fierce" ? 0.85 : e === "sad" || e === "worry" || e === "down" ? -0.75 : e === "hurt" ? 0.5 : -0.05;
    i.beginPath();
    let f = u - a * 0.95 * l,
      p = u + a * 1.25 * l,
      d = c + h * 0.75,
      v = c - h * 0.35 + 0.3;
    (Qi(i, f, d, (f + p) / 2, (d + v) / 2 - 0.6, p, v, n ? 0.26 : 0.42), St(i, e ? "#7d2c0e" : "rgba(150,60,20,0.8)"));
  }
}
function SM(i, t, e, n, s, r, o, a, u) {
  let l = t.lock[0].x * o,
    c = t.lock[1].x * o,
    h = r ? 0.28 : 0.4,
    f = a === "down" ? 0.95 : a === "hurt" || a === "sad" || a === "worry" ? 0.62 : e.pose === "dash" ? 0.4 : a === "fierce" ? -0.06 : 0,
    p = t.ear > 0 ? sin(t.ear * 0.9) * 0.16 : 0,
    d = (y) => {
      let x = ie(y * 4.7, y > 0 ? 3.6 : -5, n),
        A = ie(y * 0.26, y > 0 ? 0.2 : -0.3, n);
      vM(
        i,
        y,
        x,
        -4.9,
        A + y * f + (y < 0 ? p : p * 0.4) - t.sl.x * o * 0.03 + (e.run && !e.air ? y * (0.5 + 0.5 * cos(t.ph * 2)) * 0.11 : 0),
        y > 0 ? ie(0.96, 0.84, n) : ie(0.96, 1, n),
        r,
        u,
        n,
      );
    };
  if (u) {
    (d(1), d(-1));
    let y = Hd(gM, 1, 9, (l + c) / 2),
      x = -n * 3.8;
    (Gi(i, y),
      St(i, Mi(i, 0, -7.6, 0, 11, 0, rt.hairL, 0.22, rt.hair, 0.62, rt.hair, 0.8, rt.hairL, 1, rt.cream)),
      i.save(),
      Gi(i, y),
      i.clip(),
      i.beginPath(),
      i.moveTo(4.5 + x * 0.3, -9),
      i.bezierCurveTo(6.6, -3, 5.4, 4, 6.4, 12),
      i.lineTo(12, 12),
      i.lineTo(12, -9),
      i.closePath(),
      St(i, "rgba(176,66,24,0.3)"),
      i.beginPath());
    for (let [A, E, w, T, R] of [
      [-0.6, -5.2, -5, 6.6, 0.5],
      [-0.2, -2.6, -2.7, 8, 0.42],
      [0.2, 0.6, 0.4, 7.4, 0.4],
      [0.6, 3.4, 3.6, 7.6, 0.5],
      [0.8, 5.8, 6.4, 5.8, 0.42],
    ])
      Qi(i, A + x * 0.5, -6.6, E + x * 0.5, -1.4, w, T, R * (r ? 0.55 : 0.8));
    (St(i, "rgba(158,58,20,0.55)"), Lx(i, x * 0.25, r), i.restore(), Gi(i, y), Pt(i, rt.lnHair, h), Ox(i, t, o, x, 1.6, ie(1, 0.72, n), r));
    return;
  }
  (d(1), d(-1));
  let v = () => kx(i, va(Ex(Cx), pM, n), va(Ex(Rx), mM, n), r, c * 0.6, c * 0.9),
    m = () => kx(i, va(Cx, fM, n), va(Rx, dM, n), r, l * 0.6, l * 0.9);
  n > 0.35 && v();
  let g = va(nM, sM, n),
    _ = va(aM, lM, n),
    b = va(rM, oM, n);
  (Gi(i, g),
    St(i, rt.skin),
    i.save(),
    Gi(i, g),
    i.clip(),
    i.beginPath(),
    i.moveTo(b[12], b[13] - 6),
    i.lineTo(b[12], b[13] + 0.9),
    Ix(i, b[12], b[13], _, 0.95),
    i.lineTo(-9, -8),
    i.closePath(),
    St(i, rt.skinD));
  {
    let y = ie(-6.2, -5, n);
    (i.beginPath(),
      i.moveTo(y, -2),
      i.bezierCurveTo(y + 1.5, 1.5, y + 1.6, 4, ie(-1, 1, n), 6.2),
      i.lineTo(y - 2, 7),
      i.closePath(),
      St(i, "rgba(248,176,146,0.5)"));
  }
  (i.restore(), Gi(i, g), Pt(i, rt.lnSkin, r ? 0.24 : 0.34));
  {
    let y = ie(0.14, 2.06, n),
      x = -0.95;
    (i.beginPath(),
      i.moveTo(y, x - 0.95),
      i.quadraticCurveTo(y + 0.62, x + 0.05, y, x + 0.62),
      i.quadraticCurveTo(y - 0.62, x + 0.05, y, x - 0.95),
      St(i, rt.red));
  }
  (yM(i, t, e, n, s, r, o, a), n <= 0.35 && v(), m());
  {
    let y = t.aho.x * o,
      x = ie(-0.4, 0.7, n);
    (i.beginPath(),
      Kl(i, x - 0.5, -6.6, x - 2.1 + y * 0.5, -8.4, x - 2.1 + y * 1.3, -9.9, 1.2),
      Kl(i, x + 0.2, -6.6, x - 0.7 + y * 0.6, -10.7, x + 2.7 + y * 1.7, -10.4 + y * 0.3, 1.7),
      Pt(i, rt.lnHair, h * 1.3),
      St(i, "#ffae56"));
  }
  let S = () => {
    (MM(i, b), Ix(i, b[12], b[13], _), i.closePath());
  };
  (S(), St(i, Mi(i, 0, -7.6, 0, 2.6, 0, "#ffb45c", 0.36, rt.hair, 0.72, "#f08a34", 1, rt.hairD)), i.save(), S(), i.clip());
  let M = ie(0.5, 1.6, n);
  (i.beginPath(),
    i.moveTo(ie(-9, -8, n), -4),
    i.quadraticCurveTo(ie(-5.2, -4.6, n), -2.4, ie(-5.6, -4.4, n), 4),
    i.lineTo(-10, 4),
    i.closePath(),
    St(i, "rgba(190,76,28,0.34)"),
    i.beginPath());
  for (let y = 2; y < _.length; y += 4) {
    let x = _[y],
      A = _[y + 1];
    Kl(i, x, A, ie(x, M, 0.12) + (x - M) * 0.16, A - 2.3, ie(x, M, 0.55), ie(A, -7.4, 0.66), r ? 0.36 : 0.42);
  }
  if ((St(i, "rgba(160,62,22,0.5)"), r > 1)) {
    i.beginPath();
    for (let [y, x, A, E, w, T] of [
      [-5.9, -0.6, -6.4, -3.6, -3.4, -6.6],
      [-3.2, -1.4, -3.6, -4, -1.6, -6.8],
      [-1.6, -1.2, -1.5, -4, -0.2, -6.9],
      [1.9, -1.8, 2.3, -4.4, 1.2, -6.9],
      [3.9, -1.9, 4.3, -4.6, 2.4, -6.7],
      [5.7, -1.2, 6, -4, 3.8, -6.2],
    ])
      Qi(i, y + n * 0.6, x, A + n * 0.6, E, w + n * 0.8, T, 0.09);
    (St(i, "rgba(150,56,18,0.55)"), i.beginPath());
    for (let [y, x, A, E, w, T] of [
      [-4.6, 0, -4.9, -2, -4.2, -3],
      [-1.3, 0, -1.7, -1.4, -1.5, -2.9],
      [1.5, -0.4, 1.3, -1.6, 1.4, -2.9],
      [4.4, -0.2, 4, -1.4, 3.9, -2.7],
    ])
      Qi(i, y + n * 1.6, x, A + n * 1.4, E, w + n * 1.2, T, 0.14);
    St(i, "rgba(255,214,140,0.75)");
  }
  if ((Lx(i, ie(0, 0.7, n), r), i.restore(), S(), Pt(i, rt.lnHair, h), _M(i, n, a, r), xM(i, ie(-5.3, -4.3, n), -1.7, 1.5, r), a === "worry")) {
    let y = ie(5.3, 5.5, n),
      x = -2.1 + ((s % 90) / 90) * 0.9;
    (i.beginPath(),
      i.moveTo(y, x - 1.5),
      i.bezierCurveTo(y + 0.5, x - 0.5, y + 1.15, x + 0.1, y + 0.95, x + 0.8),
      i.bezierCurveTo(y + 0.7, x + 1.5, y - 0.7, x + 1.5, y - 0.95, x + 0.8),
      i.bezierCurveTo(y - 1.15, x + 0.1, y - 0.5, x - 0.5, y, x - 1.5),
      St(i, Mi(i, 0, x - 1.5, 0, x + 1.4, 0, "#ffffff", 0.5, "#c4ecff", 1, "#7cc6f2")),
      Pt(i, "#3f7fb8", r ? 0.2 : 0.32),
      r && (di(i, y - o * 0.35, x + 0.45, 0.22, 0.34), St(i, "#ffffff")));
  }
}
function Lx(i, t, e) {
  let n = (s) => -5.05 + s * s * 0.066;
  if ((i.beginPath(), !e)) {
    (Qi(i, -5.2 + t, n(5.2) + 0.1, -2.9 + t, n(2.9) - 0.15, -0.5 + t, n(0.5) + 0.15, 0.95),
      Qi(i, 1.5 + t, n(1.5), 2.8 + t, n(2.8) - 0.1, 4.2 + t, n(4.2), 0.8),
      St(i, "rgba(255,240,200,0.85)"));
    return;
  }
  for (let s of [
    [-6, [-5.5, 0.9, -5, 0.35, -4.4, 1.25, -3.9, 0.5, -3.2, 1]],
    [-2.9, [-2.4, 1.3, -1.9, 0.55, -1.3, 1.5, -0.8, 0.45, -0.3, 0.9]],
    [0.9, [1.3, 1, 1.7, 0.4, 2.3, 1.2, 2.8, 0.35, 3.3, 0.7]],
    [3.9, [4.3, 0.75, 4.7, 0.25, 5.2, 0.6]],
  ]) {
    let r = s[0],
      o = s[1],
      a = o[o.length - 2] + 0.35;
    (i.moveTo(r + t, n(r) + 0.1), i.quadraticCurveTo((r + a) / 2 + t, n((r + a) / 2) - 0.28, a + t, n(a) + 0.1));
    for (let u = o.length - 2; u >= 0; u -= 2) {
      let l = u % 4 === 0;
      i.quadraticCurveTo(o[u] + 0.28 + t, n(o[u]) + o[u + 1] * (l ? 0.7 : 1), o[u] + t, n(o[u]) + o[u + 1]);
    }
    i.closePath();
  }
  St(i, Mi(i, 0, -5.4, 0, -2.4, 0, "rgba(255,250,226,0.95)", 0.5, "rgba(255,236,180,0.85)", 1, "rgba(255,214,140,0.25)"));
}
function MM(i, t) {
  (i.beginPath(), i.moveTo(t[0], t[1]));
  for (let e = 2; e < t.length; e += 6) i.bezierCurveTo(t[e], t[e + 1], t[e + 2], t[e + 3], t[e + 4], t[e + 5]);
}
function wM(i, t, e, n, s) {
  let r = t.lock[0].x * e,
    o = Hd(va(uM, hM, n), 1, 11, r);
  (Gi(i, o),
    St(i, Mi(i, 0, -4, 0, 11, 0, rt.hairDD, 0.45, rt.hairD, 0.72, rt.hair, 0.88, rt.hairL, 1, rt.cream)),
    i.save(),
    Gi(i, o),
    i.clip(),
    i.beginPath());
  for (let [a, u, l] of [
    [-6.4, -8.4, 7],
    [-5.4, -6.4, 8.6],
    [5.6, 6.8, 7],
  ])
    Qi(i, a - n * 0.6, 0, a * 1.2 - n, 4, u - n * 0.8 + r * 0.4, l, 0.3);
  (St(i, "rgba(120,40,14,0.5)"), i.restore(), Gi(i, o), Pt(i, rt.lnHair, s ? 0.28 : 0.4));
}
function Dx(i, t, e, n, s, r, o, a, u = 1) {
  let l = n - t,
    c = s - e,
    h = hypot(l, c) || 1,
    f = l / h,
    p = c / h,
    d = -p,
    v = f;
  v * 1.4 + d * (sign(t) || 1) * 0.8 < 0 && ((d = -d), (v = -v));
  let m = Vu((e - s - 1.5) / 3);
  if (m > 0) {
    let L = 1 - m * 0.42,
      I = t + l * L,
      N = e + c * L;
    (i.beginPath(),
      i.moveTo(I - f, N - p),
      i.lineTo(n, s),
      Pt(i, rt.lnSkin, 2),
      i.beginPath(),
      i.moveTo(I - f, N - p),
      i.lineTo(n, s),
      Pt(i, rt.skin, 1.55),
      (n = I),
      (s = N));
  }
  let g = d * 0.72 + r.sl.x * o * 0.16,
    _ = v * 0.72 + 0.55 + r.sl.y * 0.14;
  {
    let L = hypot(g, _) || 1;
    ((g /= L), (_ /= L));
  }
  let b = 4 * u,
    S = n - g * 1.35,
    M = s - _ * 1.35,
    y = n + g * b - f * 0.5,
    x = s + _ * b - p * 0.5,
    A = t - d * 1.45 - f * 0.2,
    E = e - v * 1.45 - p * 0.2,
    w = t + d * 1.7 - f * 0.2,
    T = e + v * 1.7 - p * 0.2,
    R = n + f * 0.9 + g * 1.1,
    C = s + p * 0.9 + _ * 1.1,
    P = () => {
      (i.beginPath(),
        i.moveTo(A, E),
        i.quadraticCurveTo((A + S) / 2 - d * 0.7, (E + M) / 2 - v * 0.7, S, M),
        i.quadraticCurveTo(R, C, y, x),
        i.quadraticCurveTo(y - f * 1.5 + g * 0.5, x - p * 1.5 + _ * 0.5, y - f * 2.9 - g * 0.5, x - p * 2.9 - _ * 0.5),
        i.quadraticCurveTo((w + y) / 2 + g * 0.4, (T + x) / 2 + _ * 0.4, w, T),
        i.bezierCurveTo(w - f * 1.1, T - p * 1.1, A - f * 1.2, E - p * 1.2, A, E),
        i.closePath());
    };
  if (
    (P(),
    St(i, Mi(i, S, M - 1, y, x + 0.6, 0, "#ffffff", 0.5, rt.white, 1, rt.whiteD)),
    i.save(),
    P(),
    i.clip(),
    i.beginPath(),
    i.moveTo(w, T),
    i.quadraticCurveTo((w + y) / 2 - g * 0.2, (T + x) / 2 - _ * 0.2, y - f * 1.4 - g * 1.2, x - p * 1.4 - _ * 1.2),
    i.lineTo(y + g * 2, x + _ * 2),
    i.lineTo(w + g * 3, T + _ * 3),
    i.closePath(),
    St(i, "rgba(150,132,190,0.42)"),
    a &&
      (i.beginPath(),
      Qi(i, ie(t, n, 0.22) + d * 0.2, ie(e, s, 0.22) + v * 0.2, ie(t, y, 0.55), ie(e, x, 0.55), y - f * 1.9 - g * 1.6, x - p * 1.9 - _ * 1.6, 0.24),
      Qi(
        i,
        ie(t, n, 0.3) - d * 0.7,
        ie(e, s, 0.3) - v * 0.7,
        ie(t, n, 0.6) + d * 0.3,
        ie(e, s, 0.6) + v * 0.3,
        n - f * 1.7 + g * 0.5,
        s - p * 1.7 + _ * 0.5,
        0.18,
      ),
      St(i, "rgba(120,102,164,0.55)")),
    a > 1)
  ) {
    let L = n + g * b * 0.5 - f * 2.6,
      I = s + _ * b * 0.5 - p * 2.6;
    for (let [N, D] of [
      [0.85, 0.16],
      [0.5, 0.12],
    ])
      (di(i, L, I, N), Pt(i, "rgba(176,156,214,0.7)", D));
    (i.beginPath(), i.arc(L, I, 0.3, 0.6, Rr - 0.8), Pt(i, "rgba(176,156,214,0.8)", 0.14));
  }
  let z = -1.05;
  if (
    (i.beginPath(),
    i.moveTo(S + f * z - g, M + p * z - _),
    i.quadraticCurveTo(R + f * z, C + p * z, y + f * z + g, x + p * z + _),
    Pt(i, rt.red, a ? 0.42 : 0.62),
    a)
  ) {
    i.beginPath();
    for (let L = 0; L < 4; L++) {
      let I = (L + 0.6) / 4.2,
        N = (1 - I) ** 2 * S + 2 * I * (1 - I) * R + I * I * y,
        D = (1 - I) ** 2 * M + 2 * I * (1 - I) * C + I * I * x;
      (di(i, N + f * z, D + p * z, 0.34), St(i, rt.white), Pt(i, rt.red, 0.2));
    }
  }
  if (
    (i.restore(),
    P(),
    Pt(i, rt.lnWhite, a ? 0.26 : 0.38),
    i.beginPath(),
    i.moveTo(S, M),
    i.quadraticCurveTo(R, C, y, x),
    i.quadraticCurveTo(R - f * 1.5, C - p * 1.5, S, M),
    i.closePath(),
    St(i, rt.redDD),
    a && Pt(i, rt.lnWhite, 0.2),
    a)
  ) {
    let L = y - f * 1.2,
      I = x - p * 1.2,
      N = r.sl.x * o * 0.5;
    (i.beginPath(),
      i.moveTo(L, I),
      i.quadraticCurveTo(L + N * 0.5, I + 1, L + N, I + 1.7),
      Pt(i, rt.red, 0.3),
      i.beginPath(),
      i.moveTo(L + N - 0.14, I + 1.5),
      i.lineTo(L + N - 0.5, I + 2.9),
      i.lineTo(L + N + 0.5, I + 2.9),
      i.lineTo(L + N + 0.14, I + 1.5),
      i.closePath(),
      St(i, rt.red),
      Pt(i, rt.lnRed, 0.16));
  }
}
function Gd(i, t, e, n, s, r, o) {
  if ((i.save(), i.translate(t, e), i.rotate(s), cos(s) < 0 && i.scale(1, -1), r > 1 && !n)) {
    let a = Mi(i, 0, -1.2, 0, 1.3, 0, rt.skin, 0.6, rt.skin, 1, rt.skinD);
    (o
      ? (di(i, 0.75, -0.95, 0.62, 0.38, 0.35),
        St(i, rt.skin),
        Pt(i, rt.lnSkin, 0.18),
        Gi(
          i,
          [
            -1.25, -0.5, -1.1, -1.25, 1.1, -1.25, 1.25, -0.5, 1.5, 0.5, 1.15, 1.2, 0.72, 1.1, 0.5, 1.4, 0.05, 1.4, -0.1, 1.12, -0.35, 1.4, -0.85,
            1.35, -0.95, 1, -1.45, 0.9, -1.45, 0.1, -1.25, -0.5,
          ],
        ),
        St(i, a),
        Pt(i, rt.lnSkin, 0.2),
        i.beginPath(),
        i.moveTo(0.72, 1.1),
        i.quadraticCurveTo(0.62, 0.8, 0.66, 0.5),
        i.moveTo(-0.1, 1.12),
        i.quadraticCurveTo(-0.16, 0.8, -0.1, 0.5),
        Pt(i, rt.lnSkin, 0.14))
      : (di(i, 0.3, -0.92, 0.66, 0.36, -0.55),
        St(i, rt.skin),
        Pt(i, rt.lnSkin, 0.18),
        Gi(
          i,
          [
            -1.1, -0.85, -0.3, -1.12, 0.6, -1.05, 1, -0.84, 1.5, -0.8, 1.62, -0.32, 1.32, -0.24, 1.78, -0.12, 1.76, 0.34, 1.36, 0.36, 1.62, 0.52,
            1.36, 1, 0.9, 0.92, 0.2, 1.14, -0.6, 1.05, -1.1, 0.8, -1.2, 0.3, -1.2, -0.4, -1.1, -0.85,
          ],
        ),
        St(i, a),
        Pt(i, rt.lnSkin, 0.2),
        i.beginPath(),
        i.moveTo(1.32, -0.24),
        i.quadraticCurveTo(1, -0.26, 0.78, -0.18),
        i.moveTo(1.36, 0.36),
        i.quadraticCurveTo(1.05, 0.34, 0.84, 0.36),
        Pt(i, rt.lnSkin, 0.14)),
      i.restore());
    return;
  }
  if (
    (di(i, 0.45, -0.95, 0.62, 0.42, -0.5),
    St(i, rt.skin),
    Pt(i, rt.lnSkin, r ? 0.2 : 0.32),
    i.beginPath(),
    i.moveTo(-1.1, -0.95),
    i.bezierCurveTo(0.2, -1.35, 1.5, -0.95, 1.55, 0.05),
    i.bezierCurveTo(1.55, 1.05, 0.2, 1.35, -1.1, 0.95),
    i.closePath(),
    St(i, Mi(i, 0, -1.1, 0, 1.2, 0, rt.skin, 0.55, rt.skin, 1, rt.skinD)),
    Pt(i, rt.lnSkin, r ? 0.2 : 0.32),
    n)
  ) {
    for (let a of [-0.85, 0, 0.85])
      (i.beginPath(),
        i.moveTo(0.9, a - 0.42),
        i.quadraticCurveTo(2.7, a * 1.4 - 0.4, 3.7, a * 1.7 + 0.5),
        i.quadraticCurveTo(2.2, a * 1.3 + 0.5, 0.9, a + 0.42),
        i.closePath(),
        St(i, Mi(i, 0.8, 0, 3.6, 0, 0, "#b9c6e2", 1, "#ffffff")),
        Pt(i, "#46506a", 0.24));
    (i.beginPath(),
      i.moveTo(0.75, -1.3),
      i.quadraticCurveTo(1, 0, 0.75, 1.3),
      Pt(i, "#5a4632", 0.95),
      i.beginPath(),
      i.moveTo(0.75, -1.2),
      i.quadraticCurveTo(1, 0, 0.75, 1.2),
      Pt(i, rt.gold, 0.5));
  }
  i.restore();
}
function TM(i, t, e, n, s, r, o, a, u, l) {
  let c = cos(r),
    h = sin(r),
    f = -h,
    p = c,
    d = (M, y = 0) => [n + c * M + f * y, s + h * M + p * y],
    v = d(9.4);
  (i.beginPath(),
    i.moveTo(...d(-3.6)),
    i.lineTo(...d(9.6)),
    Pt(i, "#5a2a14", u ? 1.25 : 1.35),
    i.beginPath(),
    i.moveTo(...d(-3.5)),
    i.lineTo(...d(9.4)),
    Pt(i, "#c98448", 0.8),
    i.beginPath(),
    i.moveTo(...d(-3.2, -0.2)),
    i.lineTo(...d(9, -0.2)),
    Pt(i, "#f3c088", 0.26),
    i.beginPath(),
    i.moveTo(...d(-1.6)),
    i.lineTo(...d(1.7)),
    Pt(i, rt.redDD, 1.35),
    i.beginPath(),
    i.moveTo(...d(-1.5)),
    i.lineTo(...d(1.6)),
    Pt(i, rt.red, 0.9),
    i.beginPath(),
    i.moveTo(...d(-3.8)),
    i.lineTo(...d(-3.3)),
    Pt(i, rt.goldD, 1.3),
    i.beginPath(),
    i.moveTo(...d(-3.8)),
    i.lineTo(...d(-3.35)),
    Pt(i, rt.gold, 0.8));
  let m = t.pap.map((M) => [M.x * e, M.y]),
    g = (M) => {
      let y = min(2, floor(M / 1.9)),
        x = M / 1.9 - y,
        A = y ? m[y - 1] : [0, 0],
        E = m[y];
      return [ie(A[0], E[0], x), ie(A[1], E[1], x)];
    },
    _ = u ? 1.32 : 1.6,
    b = u ? 4 : 3;
  for (let M of [-1, 1]) {
    let y = d(8.8, 0);
    for (let x = 0; x < b; x++) {
      let A = g(x * _),
        E = x >> 1,
        w = y[0] + A[0] + M * (0.45 + E * 1.1 + (x % 2 ? 1.15 : 0)),
        T = y[1] + A[1],
        R = g((x + 1) * _),
        C = R[0] - A[0] + M * (x % 2 ? -0.1 : 0.72),
        P = _ * 1.16;
      (i.beginPath(),
        i.moveTo(w - 0.68, T),
        i.lineTo(w + 0.68, T),
        i.lineTo(w + 0.68 + C, T + P),
        i.lineTo(w - 0.68 + C, T + P),
        i.closePath(),
        St(i, x % 2 ? "#d3dbf8" : "#ffffff"),
        Pt(i, "#7d7ab0", u ? 0.18 : 0.24));
    }
  }
  if (
    (i.beginPath(),
    i.moveTo(...d(8.5)),
    i.lineTo(...d(9.5)),
    Pt(i, rt.goldD, 1.45),
    i.beginPath(),
    i.moveTo(...d(8.55)),
    i.lineTo(...d(9.45)),
    Pt(i, rt.gold, 0.95),
    a > 0)
  ) {
    let M = 1 + sin(o * 0.21) * 0.08,
      y = v[0] + c * 1.4,
      x = v[1] + h * 1.4 - 0.2,
      A = 0.85 + a * 0.25,
      E = -m[0][0] * 0.35;
    for (let [w, T] of [
      [1, "#3f8dff"],
      [0.68, "#8fdcff"],
      [0.38, "#ffffff"],
    ])
      (i.beginPath(),
        i.moveTo(y, x + 1.5 * w * A),
        i.bezierCurveTo(y - 2 * w * A, x + 1.3 * w * A, y - 1.5 * w * A, x - 0.6 * w * A, y + E * w, x - 3.3 * w * A * M),
        i.bezierCurveTo(y + 0.7 * w * A, x - 1 * w * A, y + 2 * w * A, x + 0.5 * w * A, y, x + 1.5 * w * A),
        i.closePath(),
        St(i, T));
    l.push([y, x - 0.6, 5.2 + a * 2.6, "#3c9cff", 0.26 + a * 0.2]);
  }
  let S = t.tip;
  t.tip = [v[0] * e, v[1], S ? max(-6, min(6, v[0] * e - S[0])) : 0, S ? max(-6, min(6, v[1] - S[1])) : 0];
}
function EM(i, t, e, n, s, r) {
  (i.save(), i.translate(t, e), i.rotate(s));
  let o = ie(0, 0.75, n),
    a = ie(1.5, 2.05, n);
  (i.beginPath(),
    i.moveTo(o - a, -0.8),
    i.lineTo(o + a * 1.02, -0.8),
    i.lineTo(o + a * 0.88, 0.05),
    i.lineTo(o - a * 0.86, 0.05),
    i.closePath(),
    St(i, Mi(i, 0, -0.8, 0, 0, 0, "#c04a3c", 0.4, "#8a2430", 1, "#5a1220")),
    Pt(i, "#4a0f1a", r ? 0.18 : 0.26),
    r && (i.beginPath(), i.moveTo(o - a * 0.95, -0.55), i.lineTo(o + a * 0.98, -0.55), Pt(i, rt.gold, 0.16)),
    i.beginPath(),
    i.moveTo(o - a * 0.88, -0.75),
    i.bezierCurveTo(o - a * 1.05, -2.3, o - a * 0.6, -3.3, o - ie(0, 0.6, n), -3.3),
    i.bezierCurveTo(o + a * ie(0.6, 0.2, n), -3.2, o + a * 0.98, -2.4, o + a * 0.94, -0.75),
    i.closePath(),
    St(i, Mi(i, 0, -3.2, 0, -0.7, 0, rt.whiteD, 0.35, "#ffffff", 0.75, "#ffffff", 1, rt.whiteD)),
    Pt(i, rt.lnWhite, r ? 0.22 : 0.32),
    i.beginPath(),
    i.moveTo(o - a * 0.78, -0.95),
    i.quadraticCurveTo(o + a * 0.05, -2.3, o + a * 0.46, -1.15),
    i.moveTo(o + a * 0.88, -0.95),
    i.quadraticCurveTo(o + a * 0.66, -1.8, o + a * 0.46, -1.15),
    Pt(i, rt.red, r ? 0.36 : 0.5),
    i.restore());
}
function AM(i, t, e, n, s, r, o) {
  (i.beginPath(),
    i.moveTo(t, e),
    i.lineTo(t + n * 0.4, e + 1),
    Pt(i, rt.gold, 0.3),
    i.save(),
    i.translate(t + n * 0.4, e + 0.9),
    i.rotate(-n * 0.12),
    i.scale(0.82, 0.82),
    i.beginPath(),
    i.rect(-1.25, 0, 2.5, 3),
    St(i, "#fffaf0"),
    Pt(i, "#6a4a5a", s ? 0.2 : 0.3),
    i.beginPath(),
    i.rect(-1.25, 0, 2.5, 0.8),
    St(i, s ? rt.red : rt.obi),
    s && (i.beginPath(), i.moveTo(-1.1, 2.75), i.lineTo(1.1, 2.75), Pt(i, "#c9b8a8", 0.14)),
    s > 1
      ? (i.save(),
        i.scale(r, 1),
        (i.fillStyle = "#4a2430"),
        (i.font = "700 1.7px serif"),
        (i.textAlign = "center"),
        (i.textBaseline = "middle"),
        i.fillText(o || "暦", 0, 1.82),
        i.restore())
      : (i.beginPath(), i.rect(-0.24, 1.2, 0.48, 1.3), St(i, "#8a3040")),
    i.restore());
}
function CM(i, t, e, n, s, r) {
  if (
    (r.push([t, e, 8.5, "#ff9a30", 0.42 + 0.06 * sin(s * 0.13)]),
    i.beginPath(),
    i.ellipse(t, e, 1.55, 1.75, 0, 0, Rr),
    St(i, Mi(i, 0, e - 1.7, 0, e + 1.7, 0, "#ff9a3a", 0.5, "#fff0b0", 1, "#ffb04a")),
    Pt(i, "#6a2a10", n ? 0.22 : 0.34),
    n)
  ) {
    i.beginPath();
    for (let o of [-0.7, 0, 0.7]) (i.moveTo(t - 1.4, e + o), i.quadraticCurveTo(t, e + o + 0.25, t + 1.4, e + o));
    Pt(i, "rgba(170,70,20,0.6)", 0.14);
  }
  (i.beginPath(),
    i.moveTo(t - 0.85, e - 1.75),
    i.lineTo(t + 0.85, e - 1.75),
    i.moveTo(t - 0.85, e + 1.75),
    i.lineTo(t + 0.85, e + 1.75),
    Pt(i, "#3a2018", 0.6));
}
function RM(i, t, e, n, s, r, o) {
  let a = min(1, abs(t.cx)),
    u = t.sy,
    l = u < -0.5,
    c = a > 0.45,
    h = e.arts || {},
    f = e.pose || "",
    p = h.claw && f !== "eat" && f !== "cry",
    d = Vu(e.k ?? 0),
    v = t.ph,
    m = t.sl.x * r,
    g =
      e.mood ||
      (f === "hurt"
        ? "hurt"
        : f === "eat"
          ? "eat"
          : f === "cry"
            ? "sad"
            : t.ft > 0
              ? t.fm
              : f === "dash"
                ? "fierce"
                : e.happy || (t.act === 1 && t.actT < 84 && t.actT > 18)
                  ? "happy"
                  : t.act === 4 && t.actT < 88 && t.actT > 16
                    ? "yawn"
                    : e.low
                      ? "worry"
                      : ""),
    _ = e.run && !e.air,
    b = _ ? abs(sin(v)) * 1.55 : sin(n * 0.06) * 0.28,
    S = sin(n * 0.06) * 0.12,
    M = -5.2 - b,
    y = -11 - b,
    x = -16.8 - b - S,
    A = a * 0.7 + (f === "dash" ? 1.6 : 0),
    E = _ ? sin(v) : 0,
    w = e.aim === void 0 ? (l ? -1.2 : c ? 0 : 1.2) : r > 0 ? e.aim : PI - e.aim,
    T,
    R,
    C,
    P = e.fire ?? 0.5;
  if (((T = [3.9 + a * (1.6 + E * 2.2), y + 5.2 - abs(E) * 0.8]), (R = [-3.7 + a * (0.7 - E * 2.6), y + 5.3 - abs(E) * 0.8]), e.air)) {
    let Z = max(-1, min(1, (e.vy ?? 0) / 4));
    ((T = [5.2 + a, y + 2.6 - Z * 2.6]), (R = [-5.4 + a * 0.4, y + 3 - Z * 3]));
  }
  if (((C = _ ? ie(-0.75, -0.34, a) + E * 0.08 : ie(-0.92, -0.68, a)), f === "slash")) {
    let Z = 1 - (1 - d) ** 3,
      j = e.flip ? -1 : 1,
      lt = w + j * ie(-1.9, 1.35, Z);
    ((T = [cos(lt) * 5.4 + a, y + 2.4 + sin(lt) * 4.4]), (C = lt), (R = [-cos(w) * 4 + a * 0.6, y + 3.4]), (P = 1.2));
  } else if (f === "spin") {
    let Z = w + d * Rr * 1.05;
    ((T = [cos(Z) * 6, y + 2.6 + sin(Z) * 3.2]), (C = Z), (R = [-cos(Z) * 5, y + 2.6 - sin(Z) * 2.6]), (P = 1.4));
  } else if (f === "cast") ((T = [cos(w) * 6.4, y + 2 + sin(w) * 5]), (C = w), (R = [cos(w) * 2.4 - 2, y + 3.6]), (P = 1.5));
  else if (f === "dash") ((T = [-4.4, y + 3.4]), (C = PI - 0.15), (R = [-5.6, y + 2.2]));
  else if (f === "hurt") ((T = [6.9, y + 1.2]), (R = [-6.6, y + 0.8]), (C = -0.45));
  else if (f === "up") {
    let Z = sin(n * 0.32) * 0.35;
    ((T = [8 + Z, y - 3.6]), (R = [-8 + Z, y - 3.4]), (C = -PI / 2 + 0.3), (P = 1.2));
  } else if (f === "eat") {
    let Z = sin(n * 0.4) * 0.22;
    ((T = [2.1 + a * 2.6, y - 0.3 + Z]), (R = [-2.1 + a * 2.6, y - 0.3 + Z]), (C = null));
  } else if (f === "cry") {
    let Z = sin(n * 0.22) * 0.3;
    ((T = [4 + a * 1.2, y - 3.1 + Z]), (R = [-4 + a * 2, y - 3.1 - Z]), (C = null));
  } else if (f === "float") {
    let Z = sin(n * 0.13) * 0.7;
    ((T = [5.6, y + 2.8 + Z]), (R = [-5.4, y + 2.8 - Z]));
  } else if (f === "carry")
    (l
      ? ((T = [r > 0 ? -2.6 : 7, y + (r > 0 ? 4.6 : 5)]), (R = [r > 0 ? -7 : 2.6, y + (r > 0 ? 5 : 4.6)]))
      : ((T = [a * 6.4 + (c ? 0 : 4.2), y + 4 + u * 0.8]), (R = [a * 5.6 - (c ? 0 : 4.2), y + 4.3 + u * 0.8])),
      (C = null));
  else if (f === "chop") {
    let Z = abs(sin(n * 0.42));
    ((T = [a * 5 + (c ? 0 : 1.8), y + 4.4 - Z * 3.6 + u]), (R = [a * 4.6 - (c ? 0 : 2.2), y + 4.6 + u]), (C = null));
  } else if (f === "dig") {
    let Z = sin(n * 0.62),
      j = 4.4 + Z * 2.4,
      lt = 4.4 - Z * 2.4;
    ((T = [cos(w) * j - sin(w) * 1.9, y + 3.2 + sin(w) * j + cos(w) * 1.9]),
      (R = [cos(w) * lt + sin(w) * 1.9, y + 3.2 + sin(w) * lt - cos(w) * 1.9]),
      (C = null));
  } else if (f === "climb") {
    let Z = floor(n / 9) % 2;
    ((T = [4.8, y - 1.4 + Z * 2]), (R = [4.6, y + 1.6 - Z * 2]), (C = null));
  }
  if (t.tk > 0.01 && !f && !c && !l) {
    let Z = sin(n * 0.09) * 0.3;
    R = [ie(R[0], -0.6 + a * 1.6, t.tk), ie(R[1], y + 2.9 + Z, t.tk)];
  }
  (e.staff === !1 && (C = null), f === "up" && e.hop !== !1 && i.translate(0, -abs(sin(t.pt * 0.13)) * 2.6));
  let z = (Z) => {
      (i.save(), i.translate(A, x), i.rotate((e.tilt || 0) * r + (_ ? sin(v * 2) * 0.02 : 0) + t.lean * r * -0.55), Z(), i.restore());
    },
    L = () => iM(i, t, r, -a * 1.6, M + 0.5, s),
    I = () => {
      let Z = -2.6 + a * 0.4;
      (Dx(i, Z, y + 1.7, R[0], R[1], t, r, s, 0.94), Gd(i, R[0], R[1], p, f === "dig" ? w : atan2(R[1] - y, R[0] - Z), s));
    },
    N = () => {
      let Z = 2.5 - a * 0.3;
      (C !== null && TM(i, t, r, T[0], T[1], C, n, P, s, o),
        Dx(i, Z, y + 1.7, T[0], T[1], t, r, s),
        Gd(i, T[0], T[1], p, f === "dig" ? w : (C ?? atan2(T[1] - y, T[0] - Z)), s, C !== null));
    };
  (l ||
    (L(),
    z(() => {
      (wM(i, t, r, a, s), a > 0.3 && Ox(i, t, r, ie(-3, -7.4, a), 0.4, 0.62, s));
    })),
    (c || l) && I(),
    l && N());
  let D = (Z) => {
    let j = Z * 2 * (c ? 0.72 : 1),
      lt = 0,
      Lt = 0,
      kt = v + (Z > 0 ? PI : 0);
    (_ &&
      (c
        ? ((j += cos(kt) * 4.3), (lt = -max(0, sin(kt)) * 3.3), (Lt = sin(kt) > 0 ? 0.65 * -cos(kt) : 0))
        : ((j += Z * -0.25 * max(0, sin(kt))), (lt = -max(0, sin(kt)) * 2.9))),
      e.air &&
        ((j += c ? (Z > 0 ? 1.8 : -2) : Z * 0.3), (lt = c ? (Z > 0 ? -2.3 : -0.4) : Z > 0 ? -0.9 : 0), (Lt = c ? (Z > 0 ? -0.1 : 0.4) : Z * -0.14)),
      f === "dash" && ((j = -(2.6 + (Z > 0 ? 2.8 : 0))), (lt = Z > 0 ? -0.8 : -2.2), (Lt = 0.5)),
      f === "sit" && ((j = 3 + Z), (lt = -0.4)),
      (f === "slash" || f === "cast") && !e.air && !_ && ((j += Z * ie(0.5, 1.3, a)), (Lt = Z < 0 ? 0.12 : 0)),
      f === "float" && ((j = Z * 1.7 - a * 0.6), (lt = Z > 0 ? -1 : -0.2), (Lt = 0.35 + sin(n * 0.13 + Z) * 0.15)),
      i.beginPath(),
      i.moveTo(Z * 1.6, M + 2),
      i.lineTo(j, lt - 2.4),
      Pt(i, rt.lnSkin, 2.3),
      i.beginPath(),
      i.moveTo(Z * 1.6, M + 2),
      i.lineTo(j, lt - 2.4),
      Pt(i, rt.skinD, 1.8),
      EM(i, j, lt, l && !c ? 0 : a, Lt, s));
  };
  (D(-1), D(1));
  let B = -m * 0.35 + (_ && c ? -a * 0.9 : 0),
    H = -3.3 - b * 0.4 - min(0, t.sl.y) * 0.5,
    W = ie(6.2, 5.6, a),
    Q = 6,
    V = (Z) => {
      (i.beginPath(), i.moveTo(-3, M - 2.2), i.bezierCurveTo(-3.7, M - 0.4, -W + B * 0.5 + 0.6, M + 1.1, -W + B, H + Z));
      for (let j = 0; j < Q; j++) {
        let lt = ie(-W, W, j / Q) + B,
          Lt = ie(-W, W, (j + 1) / Q) + B,
          kt = sin(v * 2 + j) * (_ ? 0.35 : 0),
          Me = H + Z + (j === Q - 1 ? 0 : 0.25);
        (i.quadraticCurveTo((lt + Lt) / 2, H + Z + 1.25 + kt, Lt, Me), j < Q - 1 && i.lineTo(Lt + 0.12, Me - 0.45));
      }
      (i.bezierCurveTo(W + B * 0.5 - 0.6, M + 1.1, 3.7, M - 0.4, 3, M - 2.2), i.closePath());
    };
  (V(0.62),
    St(i, rt.white),
    Pt(i, rt.lnWhite, s ? 0.22 : 0.32),
    V(0),
    St(i, Mi(i, 0, M - 2, 0, H + 1, 0, rt.redL, 0.3, rt.red, 1, rt.redD)),
    i.save(),
    V(0),
    i.clip(),
    i.beginPath());
  for (let Z = 0; Z < Q; Z++) {
    let j = Z / Q,
      lt = ie(-2.7, 2.7, j),
      Lt = ie(-W, W, j) + B;
    (i.moveTo(lt, M - 2.4),
      i.quadraticCurveTo(ie(lt, Lt, 0.4), M + 0.2, Lt - 0.1, H + 2),
      i.lineTo(Lt + (W / Q) * 0.85, H + 2),
      i.quadraticCurveTo(ie(lt, Lt, 0.4) + 0.5, M + 0.2, lt + 0.25, M - 2.4),
      i.closePath());
  }
  (St(i, "rgba(120,10,40,0.42)"), i.beginPath(), i.moveTo(-W + B - 1, H - 0.55));
  for (let Z = 0; Z < Q; Z++) {
    let j = ie(-W, W, Z / Q) + B,
      lt = ie(-W, W, (Z + 1) / Q) + B;
    i.quadraticCurveTo((j + lt) / 2, H + 0.45, lt, H - 0.5);
  }
  if ((Pt(i, rt.gold, s ? 0.3 : 0.42), s > 1))
    for (let Z = 0; Z < Q; Z++) {
      let j = ie(-W, W, (Z + 0.62) / Q) + B * 0.8,
        lt = H - 1.75 + abs(Z - 2.5) * -0.12;
      (i.beginPath(),
        i.arc(j, lt, 0.46, 0.5, Rr - 0.75),
        i.quadraticCurveTo(j - 0.22, lt + 0.05, j + 0.4, lt + 0.22),
        i.closePath(),
        St(i, "rgba(255,214,110,0.9)"));
    }
  (i.restore(), V(0), Pt(i, rt.lnRed, s ? 0.26 : 0.4));
  let Y = ie(3.3, 3, a),
    st = a * 0.9,
    bt = [
      -Y + 0.2,
      M - 1.6,
      -Y - 0.5,
      y + 2.6,
      -Y - 0.2,
      y + 0.8,
      -Y + 0.5,
      y - 0.1,
      -Y + 0.5,
      y - 0.1,
      -1.2,
      y - 1,
      1.2,
      y - 1,
      Y - 0.5,
      y - 0.1,
      Y - 0.5,
      y - 0.1,
      Y + 0.2,
      y + 0.8,
      Y + 0.5,
      y + 2.6,
      Y + 0.3,
      M - 2.4,
      Y - 0.2,
      M - 1.6,
    ],
    vt = [
      -Y + 0.2,
      M - 1.6,
      -Y - 0.5,
      y + 2.6,
      -Y - 0.3,
      y + 0.5,
      -Y + 0.7,
      y - 0.3,
      -1.2,
      y - 1,
      1.2,
      y - 1,
      Y - 0.7,
      y - 0.3,
      Y + 0.3,
      y + 0.5,
      Y + 0.5,
      y + 2.6,
      Y - 0.2,
      M - 1.6,
    ];
  if (
    (Gi(i, vt),
    St(i, Mi(i, -Y, y, Y, M, 0, "#ffffff", 0.6, rt.white, 1, rt.whiteD)),
    i.save(),
    Gi(i, vt),
    i.clip(),
    di(i, A, y - 0.6, 5, 2.4),
    St(i, "rgba(150,120,176,0.5)"),
    !l)
  ) {
    let Z = r;
    (i.save(), i.translate(st, 0), i.scale(Z, 1));
    let j = (lt, Lt, kt) => {
      (i.beginPath(),
        i.moveTo(lt, y - 1),
        i.lineTo(Lt, kt),
        Pt(i, rt.lnRed, s ? 1.35 : 1.3),
        i.beginPath(),
        i.moveTo(lt, y - 1),
        i.lineTo(Lt, kt),
        Pt(i, rt.red, s ? 1.05 : 0.95),
        i.beginPath(),
        i.moveTo(lt - sign(lt) * 0.5, y - 1),
        i.lineTo(Lt - sign(lt) * 0.5, kt - 0.4),
        Pt(i, "#ffffff", 0.4));
    };
    (j(-2, 1.1, M - 1.6), j(2, -1.5, M - 1.2), i.restore());
  }
  if (
    (i.restore(),
    Gi(i, vt),
    Pt(i, rt.lnWhite, s ? 0.26 : 0.38),
    i.beginPath(),
    i.moveTo(-Y, M - 3),
    i.quadraticCurveTo(0, M - 2.5, Y, M - 3),
    i.lineTo(Y + 0.15, M - 0.9),
    i.quadraticCurveTo(0, M - 0.3, -Y - 0.15, M - 0.9),
    i.closePath(),
    St(i, Mi(i, 0, M - 3, 0, M - 0.5, 0, rt.obiL, 0.5, rt.obi, 1, rt.obiD)),
    Pt(i, "#1c1838", s ? 0.24 : 0.36),
    i.beginPath(),
    i.moveTo(-Y, M - 1.9),
    i.quadraticCurveTo(0, M - 1.35, Y, M - 1.9),
    Pt(i, rt.gold, s ? 0.36 : 0.5),
    s > 1)
  ) {
    i.beginPath();
    for (let Z = 0; Z < 7; Z++) {
      let j = ie(-Y + 0.4, Y - 0.4, Z / 6),
        lt = M - 2.5 + (1 - (j / Y) ** 2) * 0.35;
      (i.moveTo(j, lt - 0.24), i.lineTo(j + 0.24, lt), i.lineTo(j, lt + 0.24), i.lineTo(j - 0.24, lt), i.closePath());
    }
    St(i, "rgba(178,176,240,0.75)");
  }
  (l ? IM(i, -a * 2, M - 1.9, s) : (AM(i, st - 1.75, M - 1.1, m * 0.6, s, r, e.day), Em(i, st + 0.3, M - 1.6, 0.6, s)),
    h.lamp && CM(i, -4.1 + m * 0.5, M + 1.9, s, n, o),
    !c && !l && I());
  let ot = f === "eat" || (T[1] > y + 2.2 && f !== "slash" && f !== "spin");
  (!l && ot && N(),
    z(() => SM(i, t, e, l ? a : a * (1 - t.hd * 0.72), n, s, r, g, l)),
    f === "eat" &&
      (PM(i, (T[0] + R[0]) / 2, T[1] - 1, t.pt, s),
      Gd(i, R[0], R[1], 0, -0.9, s),
      i.save(),
      i.translate(T[0], 0),
      i.scale(-1, 1),
      Gd(i, 0, T[1], 0, -0.9, s),
      i.restore()),
    l ? L() : ot || N());
}
function PM(i, t, e, n, s) {
  let r = min(2, floor(n / 13));
  (i.save(),
    i.translate(t, e),
    i.beginPath(),
    i.moveTo(-0.5, -2.1),
    i.quadraticCurveTo(0, -2.6, 0.5, -2.1),
    i.quadraticCurveTo(1.7, -0.4, 2.3, 1.1),
    i.quadraticCurveTo(2.4, 1.9, 1.6, 2),
    i.lineTo(-1.6, 2),
    i.quadraticCurveTo(-2.4, 1.9, -2.3, 1.1),
    i.quadraticCurveTo(-1.7, -0.4, -0.5, -2.1),
    i.closePath(),
    St(i, Mi(i, 0, -2.4, 0, 2, 0, "#ffffff", 0.6, "#fffaf0", 1, "#dcd6e8")),
    Pt(i, "#7a6a8a", s ? 0.22 : 0.34),
    i.beginPath(),
    i.rect(-0.85, 0.3, 1.7, 1.75),
    St(i, "#223028"));
  for (let o = 0; o < r; o++) (di(i, 0.9 - o * 1.5, -1.9 + o * 0.1, 1.05), St(i, rt.skin));
  i.restore();
}
function IM(i, t, e, n) {
  let s = n ? 0.24 : 0.36,
    r = (o, a) => Mi(i, 0, o, 0, a, 0, rt.obiL, 0.45, rt.obi, 1, rt.obiD);
  for (let o of [-1, 1])
    (i.beginPath(),
      i.moveTo(t, e),
      i.lineTo(t + o * 2.6, e + 3.6),
      i.lineTo(t + o * 1.4, e + 3.3),
      i.lineTo(t + o * 0.6, e + 4.1),
      i.closePath(),
      St(i, r(e, e + 4)),
      Pt(i, "#1c1838", s));
  for (let o of [-1, 1])
    (Gi(i, [
      t,
      e,
      t + o * 0.8,
      e - 2.4,
      t + o * 3.2,
      e - 2.9,
      t + o * 3.7,
      e - 1.4,
      t + o * 4,
      e + 0.2,
      t + o * 3.2,
      e + 1.6,
      t + o * 2.3,
      e + 1.4,
      t + o * 1.4,
      e + 1.2,
      t + o * 0.6,
      e + 0.6,
      t,
      e,
    ]),
      St(i, r(e - 2.6, e + 1.5)),
      Pt(i, "#1c1838", s),
      i.beginPath(),
      Qi(i, t + o * 0.6, e - 0.2, t + o * 1.7, e - 0.8, t + o * 2.8, e - 0.8, 0.3),
      St(i, "rgba(20,16,50,0.5)"));
  (di(i, t, e, 0.8, 0.95), St(i, rt.gold), Pt(i, "#7a3f0a", n ? 0.2 : 0.3));
}
var HERO_BOX = [30, 42, 13],
  Fx = [null, null],
  Tm = () => {
    let i = document.createElement("canvas");
    return { c: i, g: i.getContext("2d") };
  };
function LM(i, t, e, n, s) {
  // t.box: [左右, 上, 下] 顔だけ要るときは、そこだけの紙にえがく
  let [zx, Nx, kM] = t.box || HERO_BOX,
    r = Math.ceil(zx * 2 * n),
    o = Math.ceil((Nx + kM) * n),
    a = i.cv || (i.cv = Tm()),
    u = a.g;
  a.c.width !== r || a.c.height !== o
    ? ((a.c.width = r), (a.c.height = o))
    : (u.setTransform(1, 0, 0, 1, 0, 0), (u.globalCompositeOperation = "source-over"), (u.globalAlpha = 1), u.clearRect(0, 0, r, o));
  let l = n < 3.9 ? 0 : n < 9 ? 1 : 2,
    c = round(zx * n),
    h = round(Nx * n),
    f = [];
  ((i.ox = c),
    (i.oy = h),
    u.save(),
    u.setTransform(n, 0, 0, n, c, h),
    u.rotate(i.lean + (t.rot || 0)),
    u.scale(s / sqrt(i.sq), i.sq),
    RM(u, i, t, e, l, s, f));
  let p = u.getTransform();
  ((i.gl = f.map((M) => [(p.a * M[0] + p.c * M[1] + p.e - c) / n, (p.b * M[0] + p.d * M[1] + p.f - h) / n, M[2], M[3], M[4]])),
    u.restore(),
    u.setTransform(1, 0, 0, 1, 0, 0),
    (u.globalCompositeOperation = "source-atop"));
  let d = u.createLinearGradient(c - 12 * n, h - 26 * n, c + 10 * n, h);
  (d.addColorStop(0, "rgba(255,246,214,0.2)"),
    d.addColorStop(0.45, "rgba(255,240,214,0)"),
    d.addColorStop(1, "rgba(70,30,110,0.2)"),
    (u.fillStyle = d),
    u.fillRect(0, 0, r, o));
  let v = Fx[l > 1 ? 1 : 0] || (Fx[l > 1 ? 1 : 0] = Tm()),
    m = v.g;
  (v.c.width < r || v.c.height < o) && ((v.c.width = max(v.c.width, r)), (v.c.height = max(v.c.height, o)));
  for (let M of i.gl) {
    let y = c + M[0] * n,
      x = h + M[1] * n,
      A = M[2] * n * 1.25,
      E = u.createRadialGradient(y, x, 0, y, x, A);
    (E.addColorStop(0, $l(M[3], 0.42)),
      E.addColorStop(0.5, $l(M[3], 0.15)),
      E.addColorStop(1, $l(M[3], 0)),
      m.setTransform(1, 0, 0, 1, 0, 0),
      (m.globalCompositeOperation = "copy"),
      m.drawImage(a.c, 0, 0),
      (m.globalCompositeOperation = "source-in"),
      (m.fillStyle = E),
      m.fillRect(0, 0, r, o),
      (u.globalCompositeOperation = "screen"),
      u.drawImage(v.c, 0, 0, r, o, 0, 0, r, o));
  }
  let g = (M) => {
      (m.setTransform(1, 0, 0, 1, 0, 0),
        (m.globalCompositeOperation = "copy"),
        m.drawImage(a.c, 0, 0),
        (m.globalCompositeOperation = "source-in"),
        (m.fillStyle = M),
        m.fillRect(0, 0, r, o));
    },
    _ = max(1, n * 0.36);
  (g("#b98046"),
    (m.globalCompositeOperation = "destination-out"),
    m.drawImage(a.c, 0, 0, r, o, -_ * 0.9, _ * 0.8, r, o),
    (u.globalCompositeOperation = "screen"),
    (u.globalAlpha = 0.8),
    u.drawImage(v.c, 0, 0, r, o, 0, 0, r, o),
    (u.globalAlpha = 1));
  let b = l ? max(1.2, n * 0.2) : 1.15;
  (g(rt.ln), (u.globalCompositeOperation = "destination-over"));
  let S = l > 1 ? 16 : 8;
  for (let M = 0; M < S; M++) u.drawImage(v.c, 0, 0, r, o, cos((M / S) * Rr) * b, sin((M / S) * Rr) * b, r, o);
  u.globalCompositeOperation = "source-over";
}
function DM(i, t, e, n, s, r) {
  t.fu || (t.fu = Tm());
  let o = t.fu,
    a = t.cv.c.width,
    u = t.cv.c.height;
  (t.fuf !== t.df || t.fuk !== t.key) &&
    ((o.c.width !== a || o.c.height !== u) && ((o.c.width = a), (o.c.height = u)),
    (o.g.globalCompositeOperation = "copy"),
    o.g.drawImage(t.cv.c, 0, 0),
    (o.g.globalCompositeOperation = "source-in"),
    (o.g.fillStyle = "#c4f0ff"),
    o.g.fillRect(0, 0, a, u),
    (t.fuf = t.df),
    (t.fuk = t.key));
  let l = i.globalAlpha,
    c = s * 1.05;
  i.globalAlpha = l * (0.62 + 0.38 * sin(r * 0.42));
  for (let h = 0; h < 8; h++) i.drawImage(o.c, e + cos((h / 8) * Rr) * c, n + sin((h / 8) * Rr) * c);
  i.globalAlpha = l;
}
function Gx(i, t, e) {
  let n = e.f || 0,
    s = e.scale || 1;
  if (t.f === null || abs(n - t.f) > 30 || n < t.f) {
    if (((t.cx = e.cx ?? 1), (t.sy = e.sy ?? 0.4), (t.x = e.x), (t.y = e.y), t.f === null)) for (let d = 0; d < 60; d++) Tx(t, e, 0, 0, n);
    ((t.f = n), (t.df = -99));
  }
  let r = min(4, floor(n - t.f));
  if (r > 0) {
    let d = (e.x - t.x) / r / s,
      v = (e.y - t.y) / r / s;
    for (let m = 0; m < r; m++) Tx(t, e, d, v, n);
    ((t.f = n), (t.x = e.x), (t.y = e.y));
  }
  let o = i.getTransform(),
    a = max(0.5, hypot(o.a, o.b) * s),
    u = t.cx >= 0 ? 1 : -1,
    l = [e.pose, e.mood, e.happy, u, a.toFixed(3), e.staff, e.rot].join(),
    c = e.pose === "slash" || e.pose === "spin";
  (!t.cv || l !== t.key || (n !== t.df && (c || n - t.df >= (e.every || 2) || n < t.df))) && (LM(t, e, n, a, u), (t.key = l), (t.df = n));
  let h = o.a * e.x + o.c * e.y + o.e,
    f = o.b * e.x + o.d * e.y + o.f,
    p = e.alpha ?? 1;
  if (
    (i.save(),
    i.setTransform(1, 0, 0, 1, 0, 0),
    (i.globalAlpha *= p),
    e.muteki && DM(i, t, round(h) - t.ox, round(f) - t.oy, a, n),
    i.drawImage(t.cv.c, round(h) - t.ox, round(f) - t.oy),
    i.restore(),
    t.gl.length && p > 0.3)
  ) {
    (i.save(), (i.globalCompositeOperation = "lighter"));
    for (let d of t.gl) wx(i, e.x + d[0] * s, e.y + d[1] * s, d[2] * s, d[3], d[4]);
    i.restore();
  }
}
