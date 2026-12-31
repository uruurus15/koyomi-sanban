/* 番外  酒呑童子 — 大江の山の鬼の王
   夜桜の下で飲みつづける。こぼれた酒には火がつく。狐火で先に燃やせば、鬼のほうが焼ける。
   盃をかたむけているあいだに打ちこむと、むせて倒れる。 */
var ST_CAP = 8,
  ST_FIRE = 170,
  /** 酒だまりをひとつ */
  stPool = (f, b, x, z, r = 2) => {
    let P = b.d.pools,
      l = hypot(x, z);
    l > 12 && ((x *= 12 / l), (z *= 12 / l));
    let free = P.filter((p) => !p.lit);
    free.length >= ST_CAP && (free[0].life = min(free[0].life, free[0].t + 12));
    let p = { x, z, r, t: 0, life: 1200, lit: 0, own: 0, id: (b.d.pn = (b.d.pn || 0) + 1) };
    P.push(p);
    f.emit("pool", { x, z, r });
    return p;
  },
  /** 火をつける。own=1 は、こよみの狐火。鬼だけが焼ける */
  stLight = (f, p, own = 0, delay = 30) => {
    if (p.lit || p.t > p.life - 12) return;
    p.lit = 1;
    p.own = own;
    p.lt = own ? -4 : -delay;
    own || f.strike({ kind: "circle", on: "", x: p.x, z: p.z, r: p.r, delay, act: 2, dmg: 12, kb: 5, look: "sake", quiet: 1 });
  },
  SHUTEN = {
    id: "shuten",
    name: "酒呑童子",
    title: "大江の山の鬼の王",
    hp: 5200,
    poise: 185,
    rad: 1.7,
    gap: [36, 25, 15],
    song: "shuten",
    stage: "sakura",
    level: 8,
    note: "酒に酔った鬼の王。こぼれた酒には火がつくが、狐火で先に燃やすと、鬼のほうが焼ける。飲んでいるすきに打ちこむ。",
    init: (f, b) => {
      b.d.pools = [];
      b.d.yoi = 0;
      b.z = 3.4;
    },
    hurt: (f, b) => {
      let D = b.d,
        at = (fw, r, k, y) => {
          let [x, z] = gsW(b, 0, fw);
          return { x, z, r, k, y };
        };
      if (b.y > 2.4) return [];
      if (b.st === "down") return [at(-0.9, 1.7, 1, 1.2)];
      return D.low ? [at(1.9, 1.35, 1.3, 1.6), at(0, 1.4, 1, 2)] : [at(0, 1.45, 1, 2.3)];
    },
    solid: (f, b) => (b.y > 1.5 ? [] : [{ x: b.x, z: b.z, r: 1.3 }]),
    tick: (f, b, dt) => {
      let D = b.d,
        p = f.p;
      D.yoi > 0 && (D.yoi -= dt);
      for (let s of f.shots) {
        if (s.kind === "tsubo" && !s.own && !s.done && s.life <= 1.01) {
          s.done = 1;
          f.emit("shard", { x: s.x, z: s.z });
          stPool(f, b, s.x, s.z, s.pool);
        }
        // こよみの狐火が酒の上を通ると、燃えあがる
        if (s.own && !s.back) for (let q of D.pools) !q.lit && q.t > 8 && hypot(q.x - s.x, q.z - s.z) < q.r && stLight(f, q, 1);
      }
      for (let q of D.pools) {
        q.t += dt;
        if (!q.lit) continue;
        let was = q.lt;
        q.lt += dt;
        if (was < 0 && q.lt >= 0) {
          q.life = q.t + ST_FIRE;
          f.emit("flare", { x: q.x, z: q.z, r: q.r, own: q.own });
          // となりの酒へ、火がうつる
          for (let o of D.pools) o !== q && !o.lit && hypot(o.x - q.x, o.z - q.z) < o.r + q.r && stLight(f, o, q.own, 22);
        }
        if (q.lt < 0 || q.t > q.life - 14) continue;
        if (q.own) {
          if (!q.bit && b.y < 1 && hypot(b.x - q.x, b.z - q.z) < q.r + 1.1) {
            q.bit = 1;
            f.hurt(46, "fire", 34);
          }
        } else if (hypot(p.x - q.x, p.z - q.z) < q.r * 0.86 && p.st !== "dodge" && p.st !== "thrust" && p.st !== "special" && !(p.inv > 0)) f.strikeP(11, { x: q.x, z: q.z, kb: 6, mv: { id: "sake" } });
      }
      D.pools = f.over ? [] : D.pools.filter((q) => q.t < q.life);
    },
    idle: (f, b, dt) => {
      b.d.low = 0;
      stalk(f, b, dt, { near: 3.4, far: 5.6, v: 3.6, side: 1.7, rate: 0.055 });
    },
    roar: (f, b) => {
      for (let k = 0; k < b.phase; k++) f.strike({ kind: "ring", r0: 1.8, r: 30, v: 11, w: 0.85, delay: k * 32, dmg: 13, look: "don", quiet: k });
    },
    moves: {
      /* 金棒ふり: 大きく横へ。段が進むと、返してもう一度 */
      furi: {
        w: (d) => (d < 7 ? 3.1 : 0.4),
        make: (f, b) => {
          let n = [1, 2, 3][b.phase - 1],
            W = 40,
            P = 38,
            ev = [[0, (f) => f.emit("grunt")]];
          for (let k = 0; k < n; k++)
            ev.push(
              [k ? W + (k - 1) * P + 4 : 0, (f) => f.strike({ kind: "sector", r: 6, h: 1.4, delay: k ? P - 4 : W, act: 4, dmg: 22, kb: 11, look: "club" })],
              [W + k * P, (f) => f.emit("swipe", { big: 1 })],
            );
          return {
            dur: W + (n - 1) * P + 48,
            d: { n, W, P },
            ev,
            step: (f, b, t, dt) => {
              let q = t < W ? t : (t - W) % P;
              t < W + (n - 1) * P && q < 20 && turnTo(b, f, 0.075 * dt);
              t < W + (n - 1) * P + 4 && (t < W ? q > W - 14 : q > P - 14) && f.dist() > 3 && advance(b, 8, dt);
            },
          };
        },
      },
      /* 叩きつけ: 金棒が地にめりこむ。抜けるまでが打ちどき */
      oroshi: {
        w: (d) => (d < 8 ? 2.8 : 0.8),
        make: (f, b) => {
          let late = f.rnd() < 0.4 ? 16 : 0,
            T = 46 + late,
            two = b.phase > 1,
            d = { T, two, U: T + 56 },
            hit = (f, b, big) => {
              let [x, z] = gsW(b, 0, 3.6);
              f.emit("slam", { big, fw: 3.6 });
              f.strike({ kind: "line", f: 3.6, len: 12, w: 1.7, delay: 14, act: 6, dmg: 17, kb: 6, look: "crack" });
              if (big) for (let s of [-0.55, 0.55]) f.strike({ kind: "line", on: "", x, z, a: b.dir + s, len: 10, w: 1.5, delay: 18, act: 6, dmg: 15, kb: 6, look: "crack", quiet: 1 });
              f.b.d.yoi > 0 && stLight(f, stPool(f, b, x, z, 1.9), 0, 26);
            };
          return {
            dur: (two ? d.U : T) + 78,
            d,
            ev: [
              [0, (f) => (f.emit("grunt"), f.strike({ kind: "circle", f: 3.6, r: 2.7, delay: T, act: 4, dmg: 28, kb: 9, look: "slam2" }))],
              [T, (f, b) => hit(f, b, b.phase > 2)],
              ...(two
                ? [
                    [T + 12, (f) => f.strike({ kind: "circle", f: 3.6, r: 2.9, delay: 44, act: 4, dmg: 28, kb: 9, look: "slam2" })],
                    [d.U, (f, b) => hit(f, b, 1)],
                  ]
                : []),
              [(two ? d.U : T) + 4, (f, b) => (b.d.low = 1)],
              [(two ? d.U : T) + 60, (f, b) => (b.d.low = 0)],
            ],
            step: (f, b, t, dt) => {
              (t < T - 14 || (two && t > T + 12 && t < d.U - 13)) && turnTo(b, f, 0.07 * dt);
              ((t > T - 12 && t < T) || (two && t > d.U - 12 && t < d.U)) && f.dist() > 4 && advance(b, 9, dt);
            },
          };
        },
      },
      /* 千鳥足: 右へ左へよろけながら踏みよせ、しまいに前へ倒れこむ */
      chidori: {
        w: (d) => (d > 5 ? 3 : 1.4),
        make: (f, b) => {
          let n = [3, 4, 5][b.phase - 1],
            P = [30, 27, 24][b.phase - 1],
            s0 = f.rnd() < 0.5 ? 1 : -1,
            d = { n, P, E: 14 + n * P, A: 44, k: -1, s: s0, fx: b.x, fz: b.z, tx: b.x, tz: b.z },
            ev = [[0, (f) => f.emit("hic")]];
          for (let k = 0; k < n; k++)
            ev.push(
              [
                14 + k * P,
                (f, b) => {
                  let a = f.angTo(),
                    s = (d.s = k % 2 ? -s0 : s0),
                    L = clampN(f.dist() - 1.6, 1.4, 4.4),
                    x = b.x + sin(a) * L + cos(a) * s * 2.1,
                    z = b.z + cos(a) * L - sin(a) * s * 2.1,
                    l = hypot(x, z);
                  l > 11.4 && ((x *= 11.4 / l), (z *= 11.4 / l));
                  Object.assign(d, { k, fx: b.x, fz: b.z, tx: x, tz: z });
                  f.strike({ kind: "circle", on: "", x, z, r: 2.3, delay: P - 3, act: 3, dmg: 16, kb: 8, look: "stomp" });
                },
              ],
              [14 + k * P + P - 3, (f, b) => (f.emit("stomp", { x: d.tx, z: d.tz }), k % 2 === 1 && b.d.yoi > 0 && stPool(f, b, d.tx, d.tz, 1.7))],
            );
          ev.push(
            [d.E, (f, b) => (Object.assign(d, { k: n, fx: b.x, fz: b.z }), (d.h = f.strike({ kind: "circle", f: 3.2, r: 3, delay: d.A, act: 4, dmg: 26, kb: 10, look: "slam2" })), f.emit("hic", { big: 1 }))],
            [d.E + d.A, (f, b) => (f.emit("slam", { big: 1, fw: 2.6 }), (b.d.low = 1))],
            [d.E + d.A + 62, (f, b) => (b.d.low = 0)],
          );
          return {
            dur: d.E + d.A + 84,
            d,
            ev,
            step: (f, b, t, dt) => {
              if (t < 14) return turnTo(b, f, 0.08 * dt);
              if (t < d.E) {
                let q = clampN((t - 14 - d.k * P) / (P - 3), 0, 1),
                  c = smooth(clampN(q * 1.25 - 0.1, 0, 1));
                b.x = lerp(d.fx, d.tx, c);
                b.z = lerp(d.fz, d.tz, c);
                turnTo(b, f, 0.06 * dt);
              } else t < d.E + 26 && turnTo(b, f, 0.06 * dt);
            },
          };
        },
      },
      /* 腹つづみ: ドン、ドン、ドドン。輪は、とどく直前によける */
      tsuzumi: {
        w: (d) => (d > 4 ? 2.2 : 1.6),
        make: (f, b) => {
          let R = [
              [0, 46, 72],
              [0, 40, 60, 100],
              [0, 34, 52, 86, 104, 138],
            ][b.phase - 1],
            A = 40,
            ev = [[4, (f) => f.emit("inhale")]];
          R.forEach((q, k) => {
            ev.push([A + q - 24, (f) => f.strike({ kind: "ring", r0: 1.6, r: 16, v: 11.5, w: 0.85, delay: 24, dmg: 14, kb: 6, look: "don", quiet: k })], [A + q, (f) => f.emit("don", { k })]);
          });
          return { dur: A + R[R.length - 1] + 58, d: { R, A }, ev, step: (f, b, t, dt) => turnTo(b, f, 0.03 * dt) };
        },
      },
      /* 火吹き: 口にふくんだ酒を、火にして吹く。酒だまりにも燃えうつる */
      hifuki: {
        w: (d) => (d > 3 ? 2.6 : 1),
        make: (f, b) => {
          let s = f.rnd() < 0.5 ? 1 : -1,
            W = 50,
            T = [64, 74, 84][b.phase - 1],
            two = b.phase > 2,
            v = 1.15,
            d = { W, T, s, two, E: W + T + (two ? T + 16 : 0), h: null },
            go = (s, dl) => (f) => {
              d.s = s;
              d.h = f.strike({ kind: "sector", r: 9.6, r0: 0.8, h: 0.27, da: (-s * v * (T / 60)) / 2, delay: dl, act: T, sweep: s * v, dmg: 20, kb: 7, look: "sakefire", multi: 1 });
            };
          return {
            dur: d.E + 50,
            d,
            ev: [
              [0, (f) => f.emit("gulp")],
              [14, go(s, W - 14)],
              [W, (f) => f.emit("blaze")],
              ...(two
                ? [
                    [W + T, go(-s, 16)],
                    [W + T + 16, (f) => f.emit("blaze")],
                  ]
                : []),
            ],
            step: (f, b, t, dt) => {
              t < W - 12 && turnTo(b, f, 0.06 * dt);
              let h = d.h;
              if (h && h.t >= 0 && h.t < h.act) {
                d.a = wrapAng(h.a - b.dir);
                for (let q of b.d.pools) !q.lit && inHazard({ ...h, r: h.r + q.r * 0.5 }, q.x, q.z) && stLight(f, q, 0, 20);
              } else h && (d.a = h.da);
            },
          };
        },
      },
      /* 酒つぼ: 割れると酒だまりになる。杖で打ちかえせる */
      tsubo: {
        w: (d, a, ph, f) => (f.b.d.pools.length > 5 ? 0.6 : d > 4.5 ? 2.7 : 1.3),
        make: (f, b) => {
          let n = [3, 4, 5][b.phase - 1],
            P = 19,
            W = 34,
            E = W + n * P,
            snap = b.phase > 1,
            ev = [[2, (f) => f.emit("grunt")]];
          for (let k = 0; k < n; k++)
            ev.push([
              W + k * P,
              (f, b) => {
                let lead = 0.3 + f.rnd() * 0.35,
                  j = k ? 4.5 : 0,
                  tx = f.p.x + f.p.vx * lead + (f.rnd() - 0.5) * j,
                  tz = f.p.z + f.p.vz * lead + (f.rnd() - 0.5) * j,
                  [x, z] = gsW(b, k % 2 ? 1 : -1, 1.4),
                  l = max(3, hypot(tx - x, tz - z)),
                  a = atan2(tx - x, tz - z),
                  v = 10;
                f.shoot({ kind: "tsubo", x, z, y: 1.1, y0: 2.6, vx: sin(a) * v, vz: cos(a) * v, r: 0.55, dmg: 13, life: (l / v) * 60, L: (l / v) * 60, ret: 1, pool: 1.9 + 0.15 * b.phase, i: k });
                f.emit("toss", { k });
              },
            ]);
          snap && ev.push([E + 24, (f, b) => (f.emit("snap"), b.d.pools.forEach((q, i) => stLight(f, q, 0, 34 + i * 5)))]);
          return { dur: E + (snap ? 76 : 40), rest: 18, d: { n, P, W, E, snap }, ev, step: (f, b, t, dt) => (turnTo(b, f, 0.055 * dt), t < E && f.dist() < 4 && advance(b, -3.4, dt)) };
        },
      },
      /* 大盃: ごくごくと飲む。打ちこめば、むせて倒れる。飲みほされると、しばらく火をまとう */
      nomi: {
        w: (d, a, ph, f) => ((f.b.d.nm ?? -600) > f.f - 1100 || f.b.d.yoi > 0 ? 0 : 3.4),
        make: (f, b) => {
          b.d.nm = f.f;
          let d = { a: 34, z: 128, hp0: b.hp, lim: 90 };
          return {
            dur: 176,
            d,
            ev: [
              [0, (f) => f.emit("hic")],
              [34, (f, b) => ((d.hp0 = b.hp), f.emit("drink"))],
              [58, (f) => f.emit("drink")],
              [82, (f) => f.emit("drink")],
              [106, (f) => f.emit("drink")],
              [128, (f, b) => ((d.done = 1), (b.d.yoi = 1000), f.emit("yoi"), f.strike({ kind: "ring", r0: 1.8, r: 13, v: 11, w: 0.85, delay: 14, dmg: 13, look: "don" }))],
            ],
            step: (f, b, t, dt) => {
              t < 30 && turnTo(b, f, 0.05 * dt);
              if (t > 34 && !d.done && d.hp0 - b.hp >= d.lim) {
                d.done = 1;
                let [x, z] = gsW(b, 0, 1.8);
                stPool(f, b, x, z, 2.2);
                f.emit("choke");
                f.topple(170);
              }
            },
          };
        },
      },
      /* 尻もち: うしろに長くいると、どすんと座る */
      shiri: {
        w: (d, a) => (d < 5.4 && abs(a) > 1.9 ? 5 : 0),
        make: () => ({
          dur: 82,
          d: {},
          ev: [
            [0, (f) => f.strike({ kind: "circle", f: -2, r: 3.2, delay: 34, act: 4, dmg: 19, kb: 12, look: "slam2" })],
            [34, (f) => f.emit("slam", { big: 1, fw: -1.6 })],
          ],
        }),
      },
      /* 金棒なげ: 投げた金棒が、同じ道をもどってくる */
      nage: {
        ph: 2,
        w: (d) => (d > 4.5 ? 3 : 0.9),
        make: (f, b) => {
          let n = b.phase > 2 ? 2 : 1,
            W = 40,
            G = 46,
            C = W + G + 34,
            d = { n, W, G, C, k: 0, h: null, r: null },
            ev = [];
          for (let k = 0; k < n; k++)
            ev.push(
              [k * C, (f) => ((d.k = k), (d.r = null), (d.h = f.strike({ kind: "line", f: 1.2, len: 13.5, w: 2.3, delay: W, act: 16, dmg: 24, kb: 9, look: "nage" })), f.emit("grunt"))],
              [k * C + W, (f) => f.emit("throw")],
              [
                k * C + W + 18,
                (f, b) => {
                  let h = d.h,
                    x = h.x + sin(h.a) * h.len,
                    z = h.z + cos(h.a) * h.len;
                  // もどりは、いまの相手のいる所をよこぎる
                  let a = atan2(b.x - x, b.z - z);
                  d.r = f.strike({ kind: "line", on: "", x, z, a, len: hypot(b.x - x, b.z - z), w: 2.3, delay: G - 18, act: 15, dmg: 22, kb: 9, look: "nage", quiet: 1 });
                },
              ],
              [k * C + W + G + 14, (f) => f.emit("catch")],
            );
          return {
            dur: n * C + 34,
            d,
            ev,
            step: (f, b, t, dt) => {
              let q = t - d.k * C;
              q < W - 12 && turnTo(b, f, 0.075 * dt);
              // 投げているあいだに、よろよろと横へ動く。もどる道がかわる
              if (q > W + 4 && q < W + 18) {
                let s = d.k % 2 ? -1 : 1;
                b.x += (cos(b.dir) * s * 6 * dt) / 60;
                b.z -= (sin(b.dir) * s * 6 * dt) / 60;
              }
            },
          };
        },
      },
      /* 大跳び: 空から尻で落ちる。酒がとびちる */
      tobi: {
        ph: 2,
        w: (d, a, ph, f) => ((f.b.d.tb ?? -9e3) > f.f - 500 ? 0 : d > 5 ? 2.8 : 1.6),
        make: (f, b) => {
          b.d.tb = f.f;
          let T = 28,
            A = 48,
            d = { T, A, h: null };
          return {
            dur: T + A + 82,
            d,
            ev: [
              [0, (f) => f.emit("grunt")],
              [T, (f, b) => (Object.assign(d, { fx: b.x, fz: b.z, h: f.strike({ kind: "circle", on: "p", r: 3.8, delay: A, lock: 16, act: 4, dmg: 28, kb: 11, look: "slam2" }) }), (b.air = !0), f.emit("leap"))],
              [
                T + A,
                (f, b) => {
                  b.air = !1;
                  b.y = 0;
                  b.x = d.h.x;
                  b.z = d.h.z;
                  f.emit("slam", { big: 1, fw: 0 });
                  f.strike({ kind: "ring", r0: 2.6, r: 13, v: 10.5, w: 0.85, delay: 4, dmg: 13, look: "don" });
                  let m = b.phase > 2 ? 4 : 3,
                    a0 = f.rnd() * PI * 2;
                  for (let k = 0; k < m; k++) stPool(f, b, b.x + sin(a0 + (k / m) * PI * 2) * 4.2, b.z + cos(a0 + (k / m) * PI * 2) * 4.2, 1.7);
                  d.done = 1;
                },
              ],
            ],
            step: (f, b, t, dt) => {
              if (t < T) return turnTo(b, f, 0.07 * dt);
              if (d.done) return;
              let c = clampN((t - T) / A, 0, 1);
              b.x = lerp(d.fx, d.h.x, smooth(c));
              b.z = lerp(d.fz, d.h.z, smooth(c));
              b.y = sin(PI * c ** 0.8) * 6;
              turnTo(b, f, 0.03 * dt);
            },
          };
        },
      },
      /* 大車輪: 金棒ごと、ぐるぐる回って追ってくる。通ったあとが燃える。しまいに目を回す */
      guruma: {
        ph: 3,
        w: (d, a, ph, f) => ((f.b.d.gr ?? -9e3) > f.f - 1500 ? 0 : 5),
        make: (f, b) => {
          b.d.gr = f.f;
          let W = 56,
            T = 250,
            d = { W, T, E: W + T, v: 0, h: null },
            ev = [
              [0, (f) => f.emit("roar")],
              [10, (f) => (d.h = f.strike({ kind: "circle", r: 3.7, delay: W - 10, act: T, follow: 1, dmg: 20, kb: 12, look: "wheel", multi: 1 }))],
              [W, (f) => f.emit("whirl")],
            ];
          for (let k = 0; k < 6; k++)
            ev.push([
              W + 20 + k * 38,
              (f, b) => {
                stLight(f, stPool(f, b, b.x, b.z, 1.8), 0, 62);
                f.emit("whirl", { k });
              },
            ]);
          ev.push([W + T, (f) => f.emit("dizzy")]);
          return {
            dur: W + T + 150,
            rest: 30,
            d,
            ev,
            step: (f, b, t, dt) => {
              if (t < W) return turnTo(b, f, 0.05 * dt);
              if (t < W + T) {
                let u = t - W,
                  sp = (f.p.st === "hurt" || f.p.st === "down" || f.p.inv > 0 ? 2.2 : 4.7) * smooth(clampN(u / 40, 0, 1)) * smooth(clampN((T - u) / 30, 0, 1)),
                  a = f.angTo() + sin(u * 0.055) * 0.55;
                d.ma = d.ma === undefined ? a : turn(d.ma, a, 0.045 * dt);
                b.x += (sin(d.ma) * sp * dt) / 60;
                b.z += (cos(d.ma) * sp * dt) / 60;
                // 当たったあとも、しばらくしてまた当たる
                d.h && d.h.hit && !(f.p.inv > 0) && f.p.st !== "down" && f.p.st !== "hurt" && (d.h.hit = !1);
              } else t > W + T + 128 && turnTo(b, f, 0.05 * dt);
            },
          };
        },
      },
    },
  };
