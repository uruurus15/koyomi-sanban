/* 番外  大天狗 — 紅葉の山の主
   錫杖で打ち、羽うちわで風を起こし、黒い翼で空を取る。
   風は動きを邪魔する(押す・吸う)が、羽根のつぶては杖で打ちかえせる。 */
var /** 風で相手を (vx,vz) m/s だけ流す。よけのあいだは効かない */
  windPush = (f, vx, vz, dt) => {
    let p = f.p;
    if (p.st === "dodge" || p.st === "special" || f.over) return;
    p.x += (vx / 60) * dt;
    p.z += (vz / 60) * dt;
  },
  /** たつまき。地をはってゆっくり追う */
  whirl = (f, x, z, a, v, o = {}) => f.shoot({ kind: "whirl", x, z, y: 1, vx: sin(a) * v, vz: cos(a) * v, r: 0.95, dmg: 16, life: 230, ...o }),
  /** 羽根のつぶて */
  plume = (f, x, z, a, v, o = {}) => f.shoot({ kind: "plume", x, z, y: 1.05, vx: sin(a) * v, vz: cos(a) * v, r: 0.36, dmg: 14, life: 130, ret: 1, ...o }),
  TENGU = {
    id: "tengu",
    name: "大天狗",
    title: "紅葉の山の主",
    hp: 4800,
    poise: 175,
    rad: 1.1,
    gap: [36, 25, 16],
    song: "tengu",
    stage: "yama",
    level: 7,
    note: "空を取り、風で足をさらう。羽根のつぶては杖で打ちかえせる。降りてきたところが、打ちどき。",
    init: (f, b) => {
      b.z = 3.5;
    },
    hurt: (f, b) => [{ x: b.x, z: b.z, r: 1.05, k: 1, y: 2.1 + b.y }],
    solid: (f, b) => [{ x: b.x, z: b.z, r: 0.9 }],
    idle: (f, b, dt) => stalk(f, b, dt, { near: 3.2, far: 5.2, v: 4, side: 2, rate: 0.06 }),
    roar: (f, b) => {
      f.strike({ kind: "ring", r0: 1.5, r: 15, v: 10, w: 0.8, delay: 0, dmg: 12, look: "gale" });
      if (b.phase >= 2) f.strike({ kind: "ring", r0: 1.5, r: 15, v: 10, w: 0.8, delay: 34, dmg: 12, look: "gale", quiet: 1 });
    },
    moves: {
      /* 錫杖: 右、左となぎ、しめは石突きを地に打ちおろす */
      shaku: {
        w: (d) => (d < 5.6 ? 3.2 : 0.3),
        make: (f, b) => {
          let end = b.phase >= 2 || f.rnd() < 0.6,
            late = f.rnd() < 0.4 ? 18 : 0,
            T = 106 + late;
          return {
            dur: end ? T + 48 : 96,
            d: { end, T },
            ev: [
              [0, (f) => (f.strike({ kind: "sector", r: 4.7, h: 1.2, delay: 34, dmg: 19, look: "blade" }), f.emit("grunt"))],
              [34, (f) => (f.emit("swipe"), f.strike({ kind: "sector", r: 4.7, h: 1.2, delay: 25, dmg: 19, look: "blade" }))],
              [59, (f) => f.emit("swipe")],
              ...(end
                ? [
                    [66, (f) => f.strike({ kind: "circle", f: 2.7, r: 2.5, delay: T - 66, dmg: 27, kb: 9 })],
                    [
                      T,
                      (f, b) => {
                        f.emit("slam");
                        f.emit("jingle");
                        b.phase >= 2 &&
                          f.strike({ kind: "ring", on: "", x: b.x + sin(b.dir) * 2.7, z: b.z + cos(b.dir) * 2.7, r0: 1, r: 9, v: 9, w: 0.8, delay: 8, dmg: 14, look: "gale" });
                      },
                    ],
                  ]
                : []),
            ],
            step: (f, b, t, dt) => {
              (t < 25 || (t > 38 && t < 50) || (end && t > 66 && t < T - 14)) && turnTo(b, f, 0.085 * dt);
              ((t > 24 && t < 36) || (t > 48 && t < 60)) && f.dist() > 2.4 && advance(b, 8.5, dt);
              end && t > T - 12 && t < T && f.dist() > 2.8 && advance(b, 8, dt);
            },
          };
        },
      },
      /* 羽うちわ: 前いっぱいに突風。二段目からは、追いかけてたつまきが走る */
      uchiwa: {
        w: (d) => (d > 3.6 ? 2.6 : 0.9),
        make: (f, b) => {
          let n = b.phase >= 2 ? 2 : 1,
            P = 46,
            d = { n, P },
            ev = [[2, (f) => f.emit("inhale", { wind: 1 })]];
          for (let k = 0; k < n; k++) {
            let a = 44 + k * P;
            ev.push(
              [k ? a - P + 4 : 0, (f) => f.strike({ kind: "sector", r: 11.5, h: 0.62, delay: k ? P - 4 : 44, act: 8, dmg: 21, kb: 15, look: "gust" })],
              [
                a,
                (f, b) => {
                  f.emit("gust", { a: b.dir });
                  if (b.phase >= 2 && k === n - 1)
                    for (let i of b.phase >= 3 ? [-1, 0, 1] : [-1, 1])
                      whirl(f, b.x + sin(b.dir + i * 0.8) * 2, b.z + cos(b.dir + i * 0.8) * 2, b.dir + i * 0.8, 5.2, { home: 1, turn: 0.016, life: 210 });
                },
              ],
            );
          }
          return {
            dur: 44 + (n - 1) * P + 46,
            d,
            ev,
            step: (f, b, t, dt) => {
              let q = t < 44 ? 44 - t : (P - ((t - 44) % P)) * (t < 44 + (n - 1) * P ? 1 : 0);
              q > 13 && q < P - 12 && turnTo(b, f, 0.07 * dt);
            },
          };
        },
      },
      /* 羽つぶて: 空にとどまり、羽根を扇に投げる。打ちかえせば、そのまま刺さる */
      hane: {
        w: (d) => (d > 4 ? 2.6 : 0.9),
        make: (f, b) => {
          let n = [3, 4, 5][b.phase - 1],
            m = [5, 7, 9][b.phase - 1],
            P = [30, 27, 24][b.phase - 1],
            d = { n, P },
            ev = [[2, (f) => f.emit("flap")]];
          for (let k = 0; k < n; k++)
            ev.push([
              40 + k * P,
              (f, b) => {
                // ねらう扇と、すき間をねらう扇をかわるがわる
                let c = f.angTo(),
                  w = 0.23,
                  o = k % 2 ? w / 2 : 0;
                for (let i = 0; i < m; i++) {
                  let q = c + (i - (m - 1) / 2) * w + o;
                  plume(f, b.x + sin(q) * 1.2, b.z + cos(q) * 1.2, q, 11.5, { i, quiet: i ? 1 : 0 });
                }
                f.emit("plume");
              },
            ]);
          return {
            dur: 40 + n * P + 44,
            rest: 30,
            d,
            ev,
            step: (f, b, t, dt) => {
              let E = 40 + n * P;
              b.y = 1.5 * smooth(clampN(t / 26, 0, 1)) * (1 - smooth(clampN((t - E) / 18, 0, 1))) + (t > 26 && t < E ? 0.12 * sin(t * 0.2) : 0);
              turnTo(b, f, 0.09 * dt);
              t < 30 && f.dist() < 6 && advance(b, -7, dt);
            },
          };
        },
      },
      /* 急降下: 高く舞いあがり、場をななめに切りさく。つづけて向きをかえてくる */
      kakko: {
        w: (d) => (d > 3 ? 2.6 : 1.4),
        make: (f, b) => {
          let n = [2, 3, 4][b.phase - 1],
            W = [48, 42, 36][b.phase - 1],
            P = W + 24,
            d = { n, W, P, k: -1, run: 0 },
            ev = [[3, (f) => f.emit("crouch")], [18, (f, b) => ((b.air = !0), f.emit("leap"), f.emit("flap"))]],
            t0 = 46;
          for (let k = 0; k < n; k++) {
            let a = t0 + k * P;
            ev.push(
              [
                a,
                (f, b) => {
                  // いまの相手をはさんで、場の外がわから入る
                  let q = k ? d.q + PI + (f.rnd() - 0.5) * 1.5 : f.rnd() * dx,
                    s = 8.5,
                    x = f.p.x + sin(q) * s,
                    z = f.p.z + cos(q) * s;
                  [x, z] = inArena(x, z, 12.6);
                  Object.assign(d, { k, q, run: 1, x0: b.x, z0: b.z, y0: b.y, x, z });
                  b.free = !0;
                  b.dir = atan2(f.p.x - x, f.p.z - z);
                  d.h = f.strike({ kind: "line", on: "", x, z, a: b.dir, len: 17, w: 2.5, delay: W, act: 0, dmg: 0, look: "dive" });
                },
              ],
              [a + W - 9, (f) => f.emit("dive")],
              [
                a + W,
                (f, b) => {
                  d.run = 2;
                  f.strike({ kind: "circle", f: 0.6, r: 1.35, delay: 0, act: 18, dmg: 21, kb: 9, follow: 1, look: "none" });
                },
              ],
              [a + W + 19, () => (d.run = 3)],
            );
          }
          let E = t0 + n * P;
          ev.push(
            [
              E,
              (f, b) => {
                Object.assign(d, { run: 4, x0: b.x, z0: b.z, y0: b.y });
                d.h = f.strike({ kind: "circle", on: "p", r: 2.7, delay: 40, lock: 16, dmg: 23, kb: 9 });
              },
            ],
            [
              E + 40,
              (f, b) => {
                d.run = 5;
                b.y = 0;
                b.air = b.free = !1;
                [b.x, b.z] = inArena(d.h.x, d.h.z, 11.9);
                f.emit("slam");
              },
            ],
          );
          return {
            dur: E + 40 + 52,
            rest: 26,
            d: Object.assign(d, { E }),
            ev,
            step: (f, b, t, dt) => {
              if (d.run === 0) {
                turnTo(b, f, 0.08 * dt);
                t > 18 && (b.y = 6.5 * smooth(clampN((t - 18) / 24, 0, 1)));
              } else if (d.run === 1) {
                // 予告の帯の根もとへまわりこみ、低くかまえる
                let c = clampN((t - (t0 + d.k * P)) / (W - 9), 0, 1),
                  e = smooth(c);
                b.x = lerp(d.x0, d.x, e);
                b.z = lerp(d.z0, d.z, e);
                b.y = lerp(d.y0, 4.6, e) + sin(c * PI) * 1.6;
                if (t > t0 + d.k * P + W - 9) b.y = lerp(4.6, 0.7, smooth((t - (t0 + d.k * P + W - 9)) / 9));
              } else if (d.run === 2) {
                advance(b, 52, dt);
                b.y = 0.7;
              } else if (d.run === 3) {
                b.y = min(6, b.y + 0.42 * dt);
                hypot(b.x, b.z) < 15 && advance(b, 12, dt);
              } else if (d.run === 4) {
                let c = clampN((t - E) / 40, 0, 1);
                b.x = lerp(d.x0, d.h.x, smooth(c * 1.35));
                b.z = lerp(d.z0, d.h.z, smooth(c * 1.35));
                b.y = c < 0.72 ? lerp(d.y0, 6.4, smooth(c / 0.72)) : 6.4 * (1 - ((c - 0.72) / 0.28) ** 2);
                hypot(d.h.x - b.x, d.h.z - b.z) > 0.5 ? (b.dir = turn(b.dir, atan2(d.h.x - b.x, d.h.z - b.z), 0.2 * dt)) : turnTo(b, f, 0.1 * dt);
              }
            },
          };
        },
      },
      /* 天狗倒し: 一本歯の下駄で三度ふむ。ふむたびに輪がひろがる */
      geta: {
        w: (d) => (d < 8 ? 2.2 : 1),
        make: (f, b) => {
          let n = b.phase >= 2 ? 3 : 2,
            H = [43, 39, 35][b.phase - 1],
            P = H + 18,
            d = { n, H, P, k: -1, up: !1 },
            ev = [[4, (f) => f.emit("crouch")]];
          for (let k = 0; k < n; k++) {
            let a = 20 + k * P,
              last = k === n - 1;
            ev.push(
              [
                a,
                (f, b) => {
                  Object.assign(d, { k, t0: b.t, x0: b.x, z0: b.z, up: !0 });
                  b.air = !0;
                  d.h = f.strike({ kind: "circle", on: "p", r: last ? 3 : 2.3, delay: H, lock: 16, dmg: last ? 25 : 18, kb: 8 });
                  f.emit("leap");
                },
              ],
              [
                a + H,
                (f, b) => {
                  d.up = !1;
                  b.air = !1;
                  b.y = 0;
                  [b.x, b.z] = inArena(d.h.x, d.h.z, 11.9);
                  f.emit("slam", { big: last ? 1 : 0 });
                  (last || b.phase >= 3) && f.strike({ kind: "ring", r0: 1.2, r: last ? 11 : 7, v: 9, w: 0.8, delay: 6, dmg: 14, look: "gale" });
                },
              ],
            );
          }
          return {
            dur: 20 + n * P + 38,
            d,
            ev,
            step: (f, b, t, dt) => {
              if (!d.up) return void turnTo(b, f, 0.07 * dt);
              let c = clampN((t - d.t0) / H, 0, 1);
              b.x = lerp(d.x0, d.h.x, smooth(c * 1.2));
              b.z = lerp(d.z0, d.h.z, smooth(c * 1.2));
              b.y = c < 0.6 ? 4.4 * (1 - (1 - c / 0.6) ** 2) : 4.4 * (1 - ((c - 0.6) / 0.4) ** 2);
              turnTo(b, f, 0.12 * dt);
            },
          };
        },
      },
      /* 翼はらい: うしろに回られたとき */
      tsubasa: {
        w: (d, a) => (d < 5 && abs(a) > 1.8 ? 6 : 0),
        make: () => ({
          dur: 66,
          d: {},
          ev: [
            [0, (f) => f.strike({ kind: "circle", r: 4.3, delay: 32, act: 5, dmg: 17, kb: 13, look: "gust" })],
            [32, (f) => (f.emit("flap", { big: 1 }), f.emit("swipe", { big: 1 }))],
          ],
        }),
      },
      /* 天狗つぶて: 錫杖を鳴らすと、空から岩がふる */
      tsubute: {
        ph: 2,
        w: (d, a, ph, f) => ((f.b.d.tb || -9e3) > f.f - 800 ? 0 : 2.3),
        make: (f, b) => {
          b.d.tb = f.f;
          let n = b.phase >= 3 ? 16 : 12,
            P = b.phase >= 3 ? 11 : 13,
            ev = [
              [16, (f) => f.emit("jingle", { big: 1 })],
              [18, (f) => f.emit("roar")],
            ];
          for (let k = 0; k < n; k++)
            ev.push([
              34 + k * P,
              (f) => {
                let me = k % 3 === 0,
                  q = f.rnd() * dx,
                  s = me ? 0 : 2.6 + f.rnd() * 5,
                  [x, z] = inArena(f.p.x + sin(q) * s, f.p.z + cos(q) * s, 12.6);
                f.strike({ kind: "circle", on: "", x, z, r: me ? 1.9 : 1.6, delay: 50, act: 4, dmg: 16, kb: 6, look: "stone", quiet: me ? 0 : 1 });
              },
            ]);
          return { dur: 34 + n * P + 24, rest: 14, d: { E: 34 + n * P, P }, ev, step: (f, b, t, dt) => turnTo(b, f, 0.05 * dt) };
        },
      },
      /* 神隠しの風: まん中へ吸いこみ、荒れくるってから、外へ吹きとばす */
      kamikaze: {
        ph: 3,
        w: (d, a, ph, f) => ((f.b.d.ka || -9e3) > f.f - 1500 ? 0 : 3),
        make: (f, b) => {
          b.d.ka = f.f;
          let A = 40, // 吸いはじめ
            B = 210, // 内が爆ぜる
            C = B + 74, // 外が荒れる
            ev = [
              [2, (f) => f.emit("roar")],
              [A, (f) => (f.emit("vortex"), f.strike({ kind: "circle", on: "", x: 0, z: 0, r: 7.2, delay: B - A, act: 6, dmg: 32, kb: 14, look: "storm2" }))],
              [B, (f) => f.emit("gouka", { wind: 1 })],
              [B + 8, (f) => f.strike({ kind: "sector", on: "", x: 0, z: 0, r0: 5.4, r: 18, h: PI, delay: C - B - 8, act: 6, dmg: 28, kb: 4, look: "storm2" })],
              [C, (f) => f.emit("gouka", { wind: 1, outer: 1 })],
            ];
          for (let k = 0; k < 3; k++)
            ev.push([
              A + 24 + k * 48,
              (f) => {
                let c = f.angTo();
                for (let i = -1; i <= 1; i++) plume(f, sin(c + i * 0.5) * 1.4, cos(c + i * 0.5) * 1.4, c + i * 0.5, 8.5, { i, r: 0.36 });
                f.emit("plume");
              },
            ]);
          return {
            dur: C + 70,
            rest: 40,
            d: { A, B, C },
            ev,
            step: (f, b, t, dt) => {
              t < A && ((b.x *= 1 - 0.09 * dt), (b.z *= 1 - 0.09 * dt));
              b.y = 1.7 * smooth(clampN(t / A, 0, 1)) * (1 - smooth(clampN((t - C - 10) / 22, 0, 1)));
              turnTo(b, f, 0.05 * dt);
              let r = hypot(f.p.x, f.p.z) || 1;
              if (t > A && t < B) {
                let v = r > 1.8 ? 2.6 * smooth((t - A) / 40) : 0;
                windPush(f, (-f.p.x / r) * v + (f.p.z / r) * 0.9, (-f.p.z / r) * v - (f.p.x / r) * 0.9, dt);
              } else if (t > B + 4 && t < C) {
                let v = 2 * smooth((t - B) / 20);
                windPush(f, (f.p.x / r) * v, (f.p.z / r) * v, dt);
              }
            },
          };
        },
      },
    },
  };
