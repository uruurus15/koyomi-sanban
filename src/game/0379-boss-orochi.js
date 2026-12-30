/* 番外  八岐大蛇 — 八つの谷の主
   体は場の外の谷にうずくまり、八つの首だけがのびてくる。
   首はどれでも打てる。酒樽のそばで噛みつきをさそうと、首が酒をのんで酔いつぶれる。
   首の位置は、体から見た [横, 高さ, 前] で持つ(体は -z を向いたまま動かない)。 */
var OR_R = 15.6, // 体のある所(場の外)
  /** 八つの首の、ふだんの位置。0 から順に、まん中から外へ */
  OR_BASE = [
    [-1.7, 7.6, 3.6],
    [1.7, 6.7, 4.2],
    [-4.7, 6.3, 4.4],
    [4.7, 7.4, 3.6],
    [-7.6, 5.4, 4.2],
    [7.6, 5.8, 4.2],
    [-10.4, 4.3, 5],
    [10.4, 4, 5],
  ],
  /** 酒樽の置き場 */
  OR_TARU = [
    [-7.8, -3.4],
    [7.8, -3.4],
    [4, -10.4],
  ],
  OR_YOI = 330, // 酔っている長さ
  orFree = (b) => b.d.h.filter((h) => !(h.yoi > 0)),
  /** 横の位置 s に近い、酔っていない首をえらぶ。not は使わない首 */
  orPick = (b, s, not = []) => {
    let L = orFree(b).filter((h) => !not.includes(h.i));
    L.length || (L = b.d.h.filter((h) => !not.includes(h.i)));
    L.length || (L = b.d.h);
    return L.sort((p, q) => abs(OR_BASE[p.i][0] - s) - abs(OR_BASE[q.i][0] - s))[0];
  },
  /** 首をひとつ、いまの技が動かす */
  orMove = (b, h, to, r) => ((h.own = b.mv), (h.to = to), (h.r = r)),
  /** 噛みつきをひとつ始める */
  orBite = (f, b, d, h, o = {}) => {
    let z = f.strike({ kind: "circle", on: "p", r: 2.1, delay: 44, lock: 14, act: 4, dmg: 22, kb: 8, look: "kamu", ...o });
    h.yoi = 0;
    (d.B ||= []).push({ i: h.i, z, t0: b.t, W: z.delay, land: -1, fr: h.p.slice() });
    return z;
  },
  /** 噛みつきの首を動かす。地についたら、酒樽をたしかめる */
  orBites = (f, b, d, t, stay = 40) => {
    for (let q of d.B || []) {
      let h = b.d.h[q.i],
        [s, w] = gsL(b, q.z.x, q.z.z),
        u = t - q.t0 - q.W;
      if (h.yoi > 0) continue;
      if (u < -9) orMove(b, h, [lerp(q.fr[0], s, 0.72), 5.2 + min(1, (u + q.W) / 20) * 1.1, max(3.4, w - 5.2)], 0.12);
      else if (u < 0) orMove(b, h, [s, 0.75, w - 0.4], 0.34);
      else if (q.land < 0) {
        q.land = t;
        h.p = [s, 0.75, w - 0.4];
        let v = b.d.v.find((v) => v.on && hypot(v.x - q.z.x, v.z - q.z.z) < q.z.r + 0.75);
        v ? orDrink(f, b, h, v) : f.emit("kamu", { x: q.z.x, z: q.z.z, i: q.i });
      } else if (t - q.land < stay) orMove(b, h, [s, 0.75, w - 0.4], 0.5);
      else h.own = null;
    }
  },
  /** 酒をのんだ首は、その場で酔いつぶれる */
  orDrink = (f, b, h, v) => {
    v.on = 0;
    v.t = 900;
    h.yoi = OR_YOI;
    h.own = null;
    let [s, w] = gsL(b, v.x, v.z);
    h.at = [s, 0.7, w - 0.9];
    f.emit("nomu", { x: v.x, z: v.z, i: h.i });
    if (b.st === "move" || b.st === "idle") {
      b.poise += b.poiseMax * 0.45;
      b.poise >= b.poiseMax && f.topple();
    }
  },
  /** 息の通り道。八つにわけた谷すじ */
  orLane = (i) => (i - 3.5) * 3.375,
  OROCHI = {
    id: "orochi",
    name: "八岐大蛇",
    title: "八つの谷の主",
    hp: 5700,
    poise: 220,
    rad: 2.4,
    anchor: 1,
    gap: [34, 22, 14],
    song: "orochi",
    stage: "tani",
    level: 8,
    note: "八つの首が、かわるがわる食らいつく。酒樽のそばで待ちかまえて、酒をのませると酔いつぶれる。",
    init: (f, b) => {
      b.x = 0;
      b.z = OR_R;
      b.dir = PI;
      b.d.h = OR_BASE.map((p, i) => ({ i, p: p.slice(), to: p, r: 0.05, own: null, yoi: 0, at: null }));
      b.d.v = OR_TARU.map(([x, z]) => ({ x, z, on: 1, t: 0 }));
      b.d.g = 0; // のぞきこむ首
      b.d.gt = 0;
    },
    hurt: (f, b) => {
      let D = b.d,
        at = (s, w, r, k, y, i) => {
          let [x, z] = gsW(b, s, w);
          return { x, z, r, k, y, i };
        },
        L = [at(0, 2.7, 2.4, 1, 2.6, -1), at(-5, 1.7, 2.5, 0.9, 2, -1), at(5, 1.7, 2.5, 0.9, 2, -1), at(-9.4, -0.4, 2.5, 0.8, 1.8, -1), at(9.4, -0.4, 2.5, 0.8, 1.8, -1)];
      for (let h of D.h) h.p[1] < 2.1 && L.push(at(h.p[0], h.p[2] + 0.3, 1.45, h.yoi > 0 ? 1.5 : b.st === "down" ? 1.2 : 1.15, 1, h.i));
      return L;
    },
    solid: (f, b) => {
      // とぐろの前がわを、丸でつらねる
      let L = [-12, -9, -6, -3, 0, 3, 6, 9, 12].map((s) => {
          let [x, z] = gsW(b, s, 7.7 * sqrt(1 - (s / 13.4) ** 2) - 6);
          return { x, z, r: 2.6 };
        });
      for (let h of b.d.h)
        if (h.p[1] < 1.2) {
          let [u, v] = gsW(b, h.p[0], h.p[2]);
          L.push({ x: u, z: v, r: 0.8 });
        }
      for (let v of b.d.v) v.on && L.push({ x: v.x, z: v.z, r: 0.75 });
      return L;
    },
    idle: () => {},
    /** 首と酒樽は、いつも動いている */
    tick: (f, b, dt) => {
      let D = b.d,
        [ps, pf] = gsL(b, f.p.x, f.p.z);
      b.dir = PI;
      for (let v of D.v) !v.on && b.st !== "dead" && (v.t -= dt) <= 0 && hypot(f.p.x - v.x, f.p.z - v.z) > 1.6 && ((v.on = 1), f.emit("taru", { x: v.x, z: v.z }));
      let calm = b.st === "idle" || (b.mv && b.mv.d.calm);
      if ((D.gt -= dt) <= 0 || D.h[D.g].yoi > 0) {
        D.gt = 150 + f.rnd() * 90;
        D.g = orPick(b, ps + (f.rnd() - 0.5) * 5, [D.g]).i;
      }
      for (let h of D.h) {
        let to = OR_BASE[h.i],
          r = 0.055;
        if (h.yoi > 0) {
          to = h.at;
          r = 0.3;
          if (b.st !== "break" && b.st !== "dead" && (h.yoi -= dt) <= 0) f.emit("sameru", { i: h.i });
        } else if (h.own && h.own === b.mv) {
          to = h.to;
          r = h.r;
        } else if (b.st === "down") {
          to = [OR_BASE[h.i][0] * 0.92, 0.7, 8.4 - abs(OR_BASE[h.i][0]) * 0.12 + (h.i % 3) * 0.9];
          r = 0.13;
        } else if (calm && h.i === D.g) {
          // のぞきこむ首は、相手のすこし前まで下りてくる
          let q = max(4.4, pf - 3.3);
          to = [clampN(ps * 0.86, -11, 11), 1.45, q];
          r = 0.045;
        }
        gsTo(h.p, to, r * dt);
      }
    },
    roar: (f, b) => {
      for (let k = 0; k < b.phase; k++) f.strike({ kind: "ring", r0: 3, r: 33, v: 12, w: 0.8, delay: k * 34, dmg: 12, look: "mizu", quiet: k });
    },
    moves: {
      /* 噛みつき: 首がつぎつぎに食らいつく */
      kami: {
        w: () => 3.6,
        make: (f, b) => {
          let n = [2, 3, 4][b.phase - 1],
            W = [48, 42, 37][b.phase - 1],
            P = W + 6,
            d = { n, W, P, B: [], last: -1 },
            ev = [];
          for (let k = 0; k < n; k++)
            ev.push([
              4 + k * P,
              (f, b) => {
                let h = orPick(b, gsL(b, f.p.x, f.p.z)[0] + (f.rnd() - 0.5) * 6, [d.last]);
                d.last = h.i;
                orBite(f, b, d, h, { delay: W });
                f.emit("shaa", { i: h.i });
              },
            ]);
          return { dur: 4 + n * P + 40, d, ev, step: (f, b, t) => orBites(f, b, d, t, 42) };
        },
      },
      /* 首なぎ: ひとつの首が、地をはって谷を払う */
      nagi: {
        w: () => 2.2,
        make: (f, b) => {
          let s = gsL(b, f.p.x, f.p.z)[0] > 0 ? 1 : -1,
            n = b.phase >= 2 ? 2 : 1,
            W = 52,
            A = 46,
            Q = 0.98,
            d = { s, n, W, A, h: -1 },
            L = { kind: "line", f: 1, len: 27, w: 2.2, act: A, dmg: 20, kb: 11, look: "tail", multi: 1 },
            E = n > 1 ? W + A * 2 + 34 : W + A;
          return {
            dur: E + 42,
            d,
            ev: [
              [0, (f, b) => ((d.h = orPick(b, s * 8).i), f.emit("shaa", { i: d.h }), f.strike({ ...L, da: s * Q, delay: W, sweep: (-s * 2 * Q * 60) / A }))],
              [W, (f) => f.emit("swipe", { big: 1 })],
              ...(n > 1 ? [[W + A + 6, (f) => f.strike({ ...L, da: -s * Q, delay: 28, sweep: (s * 2 * Q * 60) / A })], [W + A + 34, (f) => f.emit("swipe", { big: 1 })]] : []),
            ],
            step: (f, b, t, dt) => {
              t += 3.4; // 赤い帯の少し先を、頭がゆく
              let q = t < W ? Q + 0.08 * smooth((t - 10) / 30) : t < W + A ? Q - ((t - W) / A) * 2 * Q : n < 2 ? -Q : t < W + A + 34 ? -Q - 0.08 * smooth((t - W - A) / 20) : t < E ? -Q + ((t - W - A - 34) / A) * 2 * Q : Q,
                h = b.d.h[d.h];
              t < E + 14 ? orMove(b, h, [sin(q * s) * 21, t < W - 10 ? 2.6 : 0.75, 1 + cos(q * s) * 21], t < W - 6 ? 0.11 * dt : 1) : (h.own = null);
            },
          };
        },
      },
      /* 毒の玉: 首が、毒を山なりに吐く。落ちた所に、毒がたまる */
      doku: {
        w: (d) => (d > 6 ? 2.2 : 1),
        make: (f, b) => {
          let n = [5, 7, 9][b.phase - 1],
            P = 11,
            d = { n, P, calm: 1, H: [], E: 24 + n * P },
            ev = [[2, (f, b) => ((d.H = [orPick(b, -5, [b.d.g]).i, orPick(b, 5, [b.d.g]).i]), f.emit("shaa", { i: d.H[0] }))]];
          for (let k = 0; k < n; k++)
            ev.push([
              24 + k * P,
              (f, b) => {
                let a = f.rnd() * TAU,
                  r = k % 3 ? 2.6 + f.rnd() * 3.4 : 0,
                  h = b.d.h[d.H[k % 2]],
                  [x, z] = gsW(b, h.p[0], h.p[2] + 1),
                  q = f.strike({
                    kind: "circle",
                    on: "",
                    x: f.p.x + sin(a) * r,
                    z: f.p.z + cos(a) * r,
                    r: 1.7,
                    delay: 54,
                    act: 4,
                    dmg: 15,
                    kb: 4,
                    look: "doku",
                    quiet: k % 2,
                    fire: (f, q) => f.strike({ kind: "circle", on: "", x: q.x, z: q.z, r: 1.55, delay: 0, act: 210, dmg: 7, kb: 0, look: "numa", quiet: 1, multi: 1, mv: null }),
                  });
                f.emit("haku", { i: h.i, x, z, y: h.p[1], q });
              },
            ]);
          return {
            dur: d.E + 46,
            rest: 24,
            d,
            ev,
            step: (f, b, t, dt) => {
              let [ps] = gsL(b, f.p.x, f.p.z);
              d.H.forEach((i, k) => {
                let p = OR_BASE[i];
                t < d.E + 10 ? orMove(b, b.d.h[i], [p[0] * 0.8 + ps * 0.15, 5.6 + 0.6 * sin(t * 0.28 + k * PI), 6.4], 0.12 * dt) : (b.d.h[i].own = null);
              });
            },
          };
        },
      },
      /* 火炎: 谷の両わきから、火の帯がゆっくりよせてくる */
      hono: {
        w: (d) => (d > 5 ? 2.3 : 1),
        make: (f, b) => {
          let n = b.phase >= 2 ? 2 : 1,
            s0 = gsL(b, f.p.x, f.p.z)[0] > 0 ? 1 : -1,
            W = 52,
            A = [92, 92, 80][b.phase - 1],
            d = { n, W, A, s0, H: [] },
            S = (k) => (k ? -s0 : s0);
          return {
            dur: W + A + 40,
            d,
            ev: [
              [
                0,
                (f, b) => {
                  for (let k = 0; k < n; k++) {
                    d.H.push(orPick(b, S(k) * 9.5, d.H).i);
                    let [x, z] = gsW(b, S(k) * 9.4, 5.2);
                    f.strike({ kind: "line", on: "", x, z, a: PI + S(k) * 0.3, len: 27, w: 1.8, delay: W, act: A, sweep: (-S(k) * 1.5 * 60) / A, dmg: 20, kb: 6, look: "hinoiki", multi: 1, quiet: k });
                  }
                  f.emit("inhale", { fire: 1 });
                },
              ],
              [W, (f) => f.emit("hono")],
            ],
            step: (f, b, t, dt) => {
              d.H.forEach((i, k) => {
                let h = b.d.h[i];
                t < W + A + 6 ? orMove(b, h, [S(k) * 9.8, t < W - 12 ? 3.4 : 1.6, 4.6], 0.12 * dt) : (h.own = null);
              });
            },
          };
        },
      },
      /* 鉄砲水: 水の壁がよせてくる。切れめを抜ける */
      oshi: {
        w: (d) => (d > 5 ? 2.1 : 1),
        make: (f, b) => {
          let n = [2, 3, 4][b.phase - 1],
            P = [74, 64, 56][b.phase - 1],
            v = [8.2, 9, 10][b.phase - 1],
            G = 3.8,
            d = { n, P, g: [] },
            c = clampN(f.p.x, -7, 7),
            ev = [[2, (f) => f.emit("roar")]];
          for (let k = 0; k < n; k++)
            ev.push([
              12 + k * P,
              (f) => {
                // 切れめは、前の切れめから届くところに
                c = clampN(c + (f.rnd() < 0.5 ? -1 : 1) * (3.4 + f.rnd() * 3), -8.5, 8.5);
                let o = { kind: "line", on: "", z: 13, a: PI / 2, w: 1.5, delay: 44, act: (27 / v) * 60, vz: -v, dmg: 18, kb: 9, look: "nami" };
                f.strike({ ...o, x: -14, len: 14 + c - G / 2, k });
                f.strike({ ...o, x: c + G / 2, len: 14 - c - G / 2, k, quiet: 1 });
                f.emit("nami", { g: c });
              },
            ]);
          return {
            dur: 12 + n * P + 60,
            d,
            ev,
            step: (f, b, t, dt) => {
              // 八つの首が、いっせいに谷川へ頭をつっこむ
              let q = (t - 12) % P,
                on = t > 12 && t < 12 + n * P;
              for (let h of b.d.h)
                if (!(h.yoi > 0)) {
                  let p = OR_BASE[h.i];
                  t < 12 + n * P + 8 ? orMove(b, h, on && q > 30 && q < 52 ? [p[0], 2.4, 4.6] : [p[0], p[1] + 0.8, 2.6], 0.14 * dt) : (h.own = null);
                }
            },
          };
        },
      },
      /* 尾打ち: うしろの谷川から、尾がふりおろされる */
      o: {
        w: () => 2,
        make: (f, b) => {
          let n = [1, 2, 3][b.phase - 1],
            W = [52, 46, 42][b.phase - 1],
            P = W + 14,
            d = { n, W, P, calm: 1, L: [] },
            ev = [];
          for (let k = 0; k < n; k++)
            ev.push(
              [
                4 + k * P,
                (f) => {
                  let q = PI + (k % 2 ? 1 : -1) * (0.35 + f.rnd() * 1.35) * (f.rnd() < 0.5 && !k ? -1 : 1),
                    x = sin(q) * 15.5,
                    z = cos(q) * 15.5,
                    a = atan2(f.p.x - x, f.p.z - z);
                  d.L.push({ x, z, a, t0: 4 + k * P });
                  f.strike({ kind: "line", on: "", x, z, a, len: 25, w: 2.5, delay: W, act: 5, dmg: 26, kb: 9, look: "o" });
                  f.emit("mizuoto", { x, z });
                },
              ],
              [4 + k * P + W, (f) => f.emit("ouchi", d.L[k])],
            );
          return { dur: 4 + n * P + 34, d, ev };
        },
      },
      /* 腹打ち: 胸もとに長くいると、体ごとのしかかる */
      hara: {
        w: (d) => (d < 7.4 ? 4.5 : 0),
        make: () => ({
          dur: 100,
          d: {},
          ev: [
            [0, (f) => (f.emit("creak"), f.strike({ kind: "circle", f: 2, r: 6.4, delay: 46, act: 5, dmg: 22, kb: 17, look: "mizu" }))],
            [46, (f, b) => f.emit("hara", { x: b.x, z: b.z - 3 })],
          ],
        }),
      },
      /* 八色の息: 八つの首が、谷すじをひとつおきに焼く */
      yairo: {
        ph: 2,
        w: (d, a, ph, f) => ((f.b.d.ya ?? -9e3) > f.f - 900 ? 0 : 3),
        make: (f, b) => {
          b.d.ya = f.f;
          let n = b.phase >= 3 ? 4 : 3,
            P = b.phase >= 3 ? 46 : 52,
            A = 60,
            c = f.rnd() < 0.5 ? 0 : 1,
            d = { n, P, A, c },
            ev = [[2, (f) => f.emit("roar")]];
          for (let k = 0; k < n; k++)
            ev.push(
              [
                k ? A + k * P - P + 8 : 8,
                (f) => {
                  for (let i = (c + k) % 2; i < 8; i += 2) f.strike({ kind: "line", on: "", x: orLane(i), z: 13.2, a: PI, len: 27, w: 3.2, delay: k ? P - 8 : A - 8, act: 12, dmg: 22, kb: 8, look: "iki", ci: i, quiet: i > 1 ? 1 : 0 });
                },
              ],
              [A + k * P, (f) => f.emit("iki", { c: (c + k) % 2 })],
            );
          return {
            dur: A + (n - 1) * P + 62,
            rest: 34,
            d,
            ev,
            step: (f, b, t, dt) => {
              let k = floor((t - A + P) / P),
                q = t - A - (k - 1) * P;
              for (let h of b.d.h) {
                if (h.yoi > 0) continue;
                // 谷すじは、場の左から。首も左から順にならぶ
                let i = OR_LANE[h.i],
                  me = k > 0 && k <= n && (c + k - 1) % 2 === i % 2 && q < 16;
                t < A + (n - 1) * P + 24 ? orMove(b, h, [-orLane(i), me ? 2.3 : 3.5, me ? 4.4 : 3], (me ? 0.4 : 0.13) * dt) : (h.own = null);
              }
            },
          };
        },
      },
      /* とぐろ: 長い胴が場のふちをかこみ、しめてくる */
      maki: {
        ph: 2,
        w: (d, a, ph, f) => ((f.b.d.mk ?? -9e3) > f.f - 700 ? 0 : 2.4),
        make: (f, b) => {
          b.d.mk = f.f;
          let n = b.phase >= 3 ? 2 : 1,
            A = 62,
            v = 7.6,
            T = (12.4 / v) * 60,
            P = T + 26,
            d = { n, A, T, P, R: 15 },
            ev = [[2, (f) => f.emit("mizuoto", { big: 1, x: 0, z: 0 })]];
          for (let k = 0; k < n; k++)
            ev.push(
              [
                k ? A + k * P - 34 : 6,
                (f) => {
                  let h = f.strike({ kind: "ring", on: "", x: 0, z: 0, r0: 14.4, r: 40, v: -v, w: 1.05, delay: k ? 34 : A - 6, dmg: 24, kb: 9, look: "toguro" });
                  h.act = T;
                  d.z = h;
                },
              ],
              [A + k * P, (f) => f.emit("swipe", { big: 1 })],
            );
          ev.push([A + T * 0.5, (f, b) => (orBite(f, b, d, orPick(b, gsL(b, f.p.x, f.p.z)[0]), { delay: 50 }), f.emit("shaa", { i: 0 }))]);
          return { dur: A + n * P + 34, d, ev, step: (f, b, t) => orBites(f, b, d, t, 40) };
        },
      },
      /* 八つ噛み: 八つの首が、つづけざまに食らいつく。かわしきれば、みな地に伏せている */
      yatsu: {
        ph: 3,
        w: (d, a, ph, f) => ((f.b.d.yt ?? -9e3) > f.f - 1500 ? 0 : 4),
        make: (f, b) => {
          b.d.yt = f.f;
          let P = 21,
            W = 42,
            S = 40,
            d = { P, W, S, B: [] },
            // 内と外から、かわるがわる
            O = [0, 7, 2, 5, 1, 6, 3, 4],
            ev = [[2, (f) => f.emit("roar", { big: 1 })]];
          O.forEach((i, k) => ev.push([S + k * P, (f, b) => (orBite(f, b, d, b.d.h[i], { delay: W, r: 1.95, dmg: 18, quiet: k % 2 }), k % 2 || f.emit("shaa", { i }))]));
          return {
            dur: S + 8 * P + W + 104,
            rest: 30,
            d,
            ev,
            step: (f, b, t, dt) => {
              if (t < S) for (let h of b.d.h) h.yoi > 0 || orMove(b, h, [OR_BASE[h.i][0], OR_BASE[h.i][1] + 1.6, 1.4], 0.12 * dt);
              orBites(f, b, d, t, 999);
            },
          };
        },
      },
    },
  },
  /** 首の番号 → 谷すじ(場の x の小さいほうから)。体は手前を向くので、横の + は場の − */
  OR_LANE = [4, 3, 5, 2, 6, 1, 7, 0];
