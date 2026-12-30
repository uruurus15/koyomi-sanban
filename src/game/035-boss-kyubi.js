/* 番外  玉藻 — 白面金毛の九尾
   すばやい四つ足。爪・飛びつき・駆けぬけで詰め、離れると狐火と九つの尾で場をうめる。 */
var KYUBI_HEAD = 2.15,
  kyubiHead = (b, f = KYUBI_HEAD) => [b.x + sin(b.dir) * f, b.z + cos(b.dir) * f],
  /** 位置 (x,z) を場の内側 r までに収める */
  inArena = (x, z, r = 11.4) => {
    let d = hypot(x, z);
    return d > r ? [(x * r) / d, (z * r) / d] : [x, z];
  },
  /** 狐火をひとつ置く。hold フレームのあいだ浮いてから vx,vz で飛ぶ */
  foxfire = (f, x, z, o = {}) => (f.shoot({ kind: "fox", x, z, y: 1, vx: 0, vz: 0, r: 0.5, dmg: 15, life: 300, ...o }), f.shots[f.shots.length - 1]),
  KYUBI = {
    id: "kyubi",
    name: "玉藻",
    title: "白面金毛の九尾",
    hp: 5700,
    poise: 185,
    rad: 1.6,
    gap: [32, 20, 12],
    song: "kyubi",
    stage: "yuki",
    level: 7,
    note: "九つの尾は、すき間に立てば当たらない。狐火は杖で打ちかえせる。尾がすべて灯ったら、火のない所へ。",
    init: (f, b) => {
      b.z = 3.5;
    },
    hurt: (f, b) => {
      let [x, z] = kyubiHead(b);
      return [
        { x, z, r: 0.85, k: 1.25, y: 1.9 + b.y },
        { x: b.x, z: b.z, r: 1.25, k: 1, y: 1.6 + b.y },
        { x: b.x - sin(b.dir) * 1.5, z: b.z - cos(b.dir) * 1.5, r: 1, k: 0.9, y: 1.5 + b.y },
      ];
    },
    solid: (f, b) => [
      { x: b.x + sin(b.dir) * 0.9, z: b.z + cos(b.dir) * 0.9, r: 0.95 },
      { x: b.x - sin(b.dir) * 0.8, z: b.z - cos(b.dir) * 0.8, r: 1.05 },
    ],
    idle: (f, b, dt) => stalk(f, b, dt, { near: 4, far: 6, v: 4.6, side: 2.3, rate: 0.055 }),
    roar: (f, b) => {
      f.strike({ kind: "ring", r0: 2, r: 15, v: 9.5, w: 0.8, delay: 0, dmg: 12, look: "foxring" });
      if (b.phase >= 2) f.strike({ kind: "ring", r0: 2, r: 15, v: 9.5, w: 0.8, delay: 30, dmg: 12, look: "foxring", quiet: 1 });
    },
    moves: {
      /* 爪: 左・右、(二段目から)ひと呼吸おいて跳ねおろし */
      tsume: {
        w: (d, a) => (d < 6 && abs(a) < 1.7 ? 3 : 0.2),
        make: (f, b) => {
          let end = b.phase >= 2 && f.rnd() < 0.7,
            late = end && f.rnd() < 0.45 ? 20 : 0,
            T = 100 + late;
          return {
            dur: end ? T + 44 : 92,
            d: { end, T },
            ev: [
              [0, (f) => (f.strike({ kind: "sector", r: 4.6, h: 1.15, da: -0.2, delay: 32, dmg: 20, kb: 6, look: "claw" }), f.emit("grunt"))],
              [32, (f) => (f.emit("swipe"), f.strike({ kind: "sector", r: 4.6, h: 1.15, da: 0.2, delay: 22, dmg: 20, kb: 6, look: "claw" }))],
              [54, (f) => f.emit("swipe")],
              ...(end
                ? [
                    [58, (f) => f.strike({ kind: "circle", f: 2.6, r: 2.8, delay: T - 58, dmg: 29, kb: 9 })],
                    [T, (f) => f.emit("slam")],
                  ]
                : []),
            ],
            step: (f, b, t, dt) => {
              (t < 24 || (t > 36 && t < 46) || (end && t > 60 && t < T - 14)) && turnTo(b, f, 0.075 * dt);
              ((t > 24 && t < 34) || (t > 46 && t < 56)) && f.dist() > 2.6 && advance(b, 8, dt);
              end && t > T - 12 && t < T && f.dist() > 2.4 && advance(b, 9, dt);
            },
          };
        },
      },
      /* 飛びつき: 身をしずめて跳ぶ。二段目からは着地で尾をひと回し */
      tobi: {
        w: (d) => (d > 4 ? 2.4 : 0.7),
        make: (f, b) => {
          let n = b.phase >= 3 ? 2 : 1,
            spin = b.phase >= 2,
            d = { n, spin, k: 0, up: !1, S: [] },
            ev = [[6, (f) => f.emit("crouch")]],
            t0 = 28;
          for (let k = 0; k < n; k++) {
            let a = t0;
            ev.push(
              [
                a,
                (f, b) => {
                  Object.assign(d, { t0: b.t, fx: b.x, fz: b.z, up: !0 });
                  b.air = !0;
                  d.h = f.strike({ kind: "circle", on: "p", r: 2.6, delay: 44, lock: 18, dmg: 27, kb: 9 });
                  f.emit("leap");
                },
              ],
              [
                a + 44,
                (f, b) => {
                  d.up = !1;
                  b.y = 0;
                  b.air = !1;
                  [b.x, b.z] = inArena(d.h.x, d.h.z, 11.9);
                  f.emit("slam");
                  if (spin && k === n - 1) {
                    d.S = [b.t + 10, b.t + 38];
                    f.strike({ kind: "circle", r: 4.7, delay: 38, act: 5, dmg: 20, kb: 10, look: "tail" });
                  }
                },
              ],
            );
            t0 = a + 44 + 16;
          }
          let end = 28 + (n - 1) * 60 + 44;
          spin && ev.push([end + 38, (f) => f.emit("swipe", { big: 1 })]);
          return {
            dur: end + (spin ? 74 : 40),
            d,
            ev,
            step: (f, b, t, dt) => {
              if (!d.up) {
                !d.S.length && turnTo(b, f, 0.08 * dt);
                return;
              }
              let c = clampN((t - d.t0) / 44, 0, 1);
              b.x = d.fx + (d.h.x - d.fx) * c;
              b.z = d.fz + (d.h.z - d.fz) * c;
              b.y = sin(c * PI) * 4.6;
              hypot(d.h.x - d.fx, d.h.z - d.fz) > 0.6 && (b.dir = turn(b.dir, atan2(d.h.x - d.fx, d.h.z - d.fz), 0.16));
            },
          };
        },
      },
      /* 駆けぬけ: 横へ回りこんで一直線に噛む。通った跡に狐火がのこり、遅れて燃えあがる */
      kake: {
        w: (d) => (d > 3 ? 2.6 : 1),
        make: (f, b) => {
          let n = [2, 3, 4][b.phase - 1],
            W = [36, 31, 26][b.phase - 1],
            P = W + 26,
            d = { n, W, P, k: -1, run: 0 },
            ev = [];
          for (let k = 0; k < n; k++) {
            let a = k * P + 4;
            ev.push(
              [
                a,
                (f, b) => {
                  d.k = k;
                  d.run = 0;
                  d.s = f.rnd() < 0.5 ? 1 : -1;
                  d.h = f.strike({ kind: "line", f: 0.4, len: 12, w: 2.3, delay: W, act: 0, dmg: 0, look: "dash" });
                },
              ],
              [
                a + W,
                (f, b) => {
                  d.run = 1;
                  d.from = [b.x, b.z];
                  f.emit("charge");
                  f.strike({ kind: "circle", f: 1.1, r: 1.45, delay: 0, act: 16, dmg: 23, kb: 8, follow: 1, look: "none" });
                },
              ],
              [
                a + W + 16,
                (f, b) => {
                  d.run = 2;
                  if (b.phase >= 2)
                    for (let i = 0; i < 5; i++) {
                      let q = i / 4;
                      f.strike({
                        kind: "circle", on: "", x: d.from[0] + (b.x - d.from[0]) * q, z: d.from[1] + (b.z - d.from[1]) * q,
                        r: 1.15, delay: 34 + i * 4, act: 5, dmg: 13, kb: 4, look: "fox", quiet: i ? 1 : 0,
                      });
                    }
                },
              ],
            );
          }
          return {
            dur: n * P + 34,
            d,
            ev,
            step: (f, b, t, dt) => {
              if (d.run === 1) {
                advance(b, 40, dt);
                [b.x, b.z] = inArena(b.x, b.z, 11.9);
              } else {
                let q = t - (d.k * P + 4);
                if (d.k >= 0 && q < W - 11) {
                  turnTo(b, f, 0.17 * dt);
                  // 予告のあいだに、相手のまわりを横へ走る
                  let v = q < 20 ? 9 : 3;
                  b.x += ((cos(b.dir) * d.s * v) / 60) * dt;
                  b.z -= ((sin(b.dir) * d.s * v) / 60) * dt;
                  f.dist() < 5 && advance(b, -6, dt);
                } else if (d.run === 2) turnTo(b, f, 0.12 * dt);
              }
            },
          };
        },
      },
      /* 狐火: 相手を九つの火で囲み、ひとつずつ、あるいは一斉に飛びこませる */
      kitsunebi: {
        w: (d) => (d > 4.5 ? 2.5 : 0.8),
        make: (f, b) => {
          let n = [6, 7, 9][b.phase - 1],
            waves = b.phase >= 3 ? 2 : 1,
            d = { n, waves, L: [] },
            ev = [[4, (f) => f.emit("inhale")]];
          for (let w = 0; w < waves; w++) {
            let a = 24 + w * 108,
              all = w === 1;
            ev.push([
              a,
              (f, b) => {
                let r0 = f.rnd() * dx;
                d.L = [];
                for (let i = 0; i < n; i++) {
                  let q = r0 + (i / (n + 1)) * dx; // ひとつぶんの抜け道をあける
                  d.L.push([foxfire(f, f.p.x + sin(q) * 6.2, f.p.z + cos(q) * 6.2, { ret: 1, life: 260, hold: 1, i }), q]);
                }
                f.emit("foxcall");
              },
            ]);
            for (let i = 0; i < n; i++)
              ev.push([
                a + 42 + (all ? 0 : i * 8),
                (f) => {
                  let [s] = d.L[i];
                  if (s.life <= 0 || s.own) return;
                  let q = atan2(f.p.x - s.x, f.p.z - s.z),
                    v = all ? 8.5 : 12.5;
                  s.vx = sin(q) * v;
                  s.vz = cos(q) * v;
                  s.hold = 0;
                  s.life = 110;
                  i % 3 === 0 && f.emit("foxshot");
                },
              ]);
          }
          return {
            dur: 24 + (waves - 1) * 108 + 62 + (waves > 1 ? 0 : n * 8),
            rest: b.phase >= 3 ? 24 : 34,
            d,
            ev,
            step: (f, b, t, dt) => turnTo(b, f, 0.05 * dt),
          };
        },
      },
      /* 九尾の槍: 九つの尾を八方へ突きたてる。二度目は、すき間が入れかわる */
      yari: {
        w: (d) => (d < 9 ? 2 : 0.9),
        make: (f, b) => {
          let n = b.phase >= 2 ? 3 : 2,
            G = [44, 37, 31][b.phase - 1],
            T = [],
            d = { n, T, A: [] },
            ev = [[0, (f) => f.emit("grunt")]];
          for (let k = 0; k < n; k++) {
            let a = k ? T[k - 1] + 4 : 2,
              del = k ? G : 56;
            T.push(a + del);
            ev.push(
              [
                a,
                (f, b) => {
                  let base = k ? d.A[k - 1] + PI / 9 : f.angTo() - b.dir + (f.rnd() - 0.5) * 0.3;
                  d.A.push(base);
                  d.k = k;
                  for (let i = 0; i < 9; i++)
                    f.strike({ kind: "line", f: 0, len: 12.5, w: 1.25, da: base + (i / 9) * dx, delay: del, act: 5, dmg: 25, kb: 6, look: "spear", quiet: i ? 1 : 0 });
                },
              ],
              [a + del, (f) => f.emit("spear")],
            );
          }
          return { dur: T[n - 1] + 58, rest: 30, d, ev };
        },
      },
      /* 尾はらい: うしろに回られたとき */
      harai: {
        w: (d, a) => (d < 5 && abs(a) > 1.8 ? 6 : 0),
        make: () => ({
          dur: 66,
          d: {},
          ev: [
            [0, (f) => f.strike({ kind: "sector", r: 5.2, h: 1.3, da: PI, delay: 30, dmg: 18, kb: 10, look: "tail" })],
            [30, (f) => f.emit("swipe", { big: 1 })],
          ],
        }),
      },
      /* 狐の嫁入り: 提灯のような狐火の列が、すき間をひとつあけて場をわたる */
      yomeiri: {
        ph: 2,
        w: (d, a, ph, f) => ((f.b.d.yo || -9e3) > f.f - 1100 ? 0 : d > 4 ? 2.2 : 1.2),
        make: (f, b) => {
          b.d.yo = f.f;
          let n = b.phase >= 3 ? 4 : 3,
            d = { n },
            a0 = f.rnd() * dx,
            side = f.rnd() < 0.5 ? 1 : -1,
            gapAt = clampN(f.p.x * cos(a0) - f.p.z * sin(a0), -7, 7),
            ev = [[4, (f) => f.emit("roar")]];
          for (let k = 0; k < n; k++)
            ev.push([
              34 + k * 52,
              (f) => {
                // 三の段では、縦と横を交互に
                let a = f.b.phase >= 3 && k % 2 ? a0 + (PI / 2) * side : a0,
                  me = f.p.x * cos(a) - f.p.z * sin(a),
                  g = clampN((f.b.phase >= 3 && k % 2 ? me : gapAt) + (f.rnd() < 0.5 ? -1 : 1) * (2.2 + f.rnd() * 1.6), -8.5, 8.5);
                gapAt = f.b.phase >= 3 && k % 2 ? gapAt : g;
                for (let u = -13; u <= 13.01; u += 1.45) {
                  if (abs(u - g) < 1.75) continue;
                  let s = -sqrt(max(0, 14.6 * 14.6 - u * u));
                  foxfire(f, cos(a) * u + sin(a) * s, -sin(a) * u + cos(a) * s, { vx: sin(a) * 5.4, vz: cos(a) * 5.4, r: 0.46, dmg: 18, life: 330, row: 1 });
                }
                f.emit("foxcall", { big: 1 });
              },
            ]);
          return { dur: 34 + n * 52 + 30, rest: 14, d, ev, step: (f, b, t, dt) => turnTo(b, f, 0.05 * dt) };
        },
      },
      /* 化かし: けむりに消え、相手のうしろから噛みつく */
      bakashi: {
        ph: 2,
        w: (d) => (d > 3.5 ? 2.1 : 1.3),
        make: (f, b) => {
          let n = b.phase >= 3 ? 3 : 2,
            P = 64,
            d = { n, k: -1, P },
            ev = [[2, (f) => f.emit("glint")]];
          for (let k = 0; k < n; k++) {
            let a = 14 + k * P;
            ev.push(
              [a, (f, b) => ((b.gone = !0), (b.vis = 0), (d.k = k), (d.run = 0), f.emit("vanish"))],
              [
                a + 20,
                (f, b) => {
                  let q = f.p.dir + PI + (f.rnd() - 0.5) * 1.9 + (k % 2 ? PI * 0.6 : 0),
                    p = [f.p.x + sin(q) * 5.2, f.p.z + cos(q) * 5.2];
                  hypot(...p) > 11.5 && ((q += PI), (p = [f.p.x + sin(q) * 5.2, f.p.z + cos(q) * 5.2]));
                  [b.x, b.z] = inArena(...p);
                  b.dir = f.angTo();
                  b.gone = !1;
                  b.vis = 1;
                  f.emit("appear");
                  d.h = f.strike({ kind: "line", f: 0.4, len: 7.6, w: 2.3, delay: 30, act: 0, dmg: 0, look: "dash" });
                },
              ],
              [a + 50, (f) => ((d.run = 1), f.emit("bite"), f.strike({ kind: "circle", f: 1.2, r: 1.45, delay: 0, act: 10, dmg: 25, kb: 8, follow: 1, look: "none" }))],
              [a + 60, () => (d.run = 2)],
            );
          }
          return {
            dur: 14 + n * P + 24,
            d,
            ev,
            step: (f, b, t, dt) => {
              let q = t - 14 - d.k * P;
              if (d.run === 1) advance(b, 34, dt);
              else if (q > 20 && q < 38) turnTo(b, f, 0.12 * dt);
              [b.x, b.z] = inArena(b.x, b.z, 11.9);
            },
          };
        },
      },
      /* 九尾の業火: 尾がひとつずつ灯り、内と外がかわるがわる燃える */
      gouka: {
        ph: 3,
        w: (d, a, ph, f) => ((f.b.d.go || -9e3) > f.f - 1500 ? 0 : 2.8),
        make: (f, b) => {
          b.d.go = f.f;
          let T = [],
            d = { T },
            ev = [
              [2, (f) => f.emit("roar")],
              [4, (f) => f.emit("foxcall", { big: 1 })],
            ],
            first = f.dist() < 6 ? 0 : 1;
          for (let k = 0; k < 4; k++) {
            let a = 30 + k * 62;
            T.push(a + 62);
            ev.push(
              [
                a,
                (f) =>
                  (k + first) % 2
                    ? f.strike({ kind: "sector", r0: 6.1, r: 18, h: PI, delay: 62, act: 6, dmg: 34, kb: 5, look: "fox" })
                    : f.strike({ kind: "circle", r: 6.3, delay: 62, act: 6, dmg: 34, kb: 5, look: "fox" }),
              ],
              [a + 62, (f) => f.emit("gouka", { outer: (k + first) % 2 })],
            );
          }
          return {
            dur: 30 + 4 * 62 + 66,
            rest: 40,
            d,
            ev,
            step: (f, b, t, dt) => {
              // 場のまんなかへ寄りながら
              t < 26 && ((b.x *= 1 - 0.06 * dt), (b.z *= 1 - 0.06 * dt));
              turnTo(b, f, 0.02 * dt);
            },
          };
        },
      },
    },
  };
