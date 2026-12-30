/* 番外  隠神刑部 — 八百八匹の狸の親分
   ものに化けて、だまし、はやし、転がる。
   茶釜は、転がりおえると目をまわす。石地蔵のあいだは打っても効かない。
   化けくらべでは、頭の葉が青いのが本物。打ちあてれば、ひっくり返る。 */
var TN_FORM = { okama: "kama", jizo: "jizo" },
  /** 場の中へおさめる */
  tnIn = (x, z, R = 11.2) => {
    let l = hypot(x, z);
    return l > R ? [(x * R) / l, (z * R) / l] : [x, z];
  },
  /** どろん */
  tnDoron = (f, b, form, r = 2.4) => {
    b.d.form = form;
    b.d.ft = 0;
    f.emit("doron", { x: b.x, z: b.z, y: b.y, r, form });
  },
  TANUKI = {
    id: "tanuki",
    name: "隠神刑部",
    title: "八百八狸の親分",
    hp: 4600,
    poise: 165,
    rad: 1.6,
    gap: [38, 27, 17],
    song: "tanuki",
    stage: "satoyama",
    level: 5,
    note: "ものに化けて、だましにくる狸の親分。茶釜は転がりおえると目をまわす。化けくらべでは、頭の葉が青いのが本物。",
    init: (f, b) => {
      b.d.form = "";
      b.d.ft = 0;
      b.d.big = 0;
      b.d.fakes = [];
      b.z = 3.4;
    },
    hurt: (f, b) => {
      let D = b.d,
        at = (fw, r, k, y) => {
          let [x, z] = gsW(b, 0, fw);
          return { x, z, r, k, y };
        };
      if (b.y > 2.2) return [];
      let L = b.st === "down" ? [at(-0.6, 1.7, 1, 1.1)] : D.form ? [at(0, 1.5, D.dizzy ? 1.35 : 0.8, 1.4)] : D.big > 0.5 ? [at(D.low ? 2.6 : 0.4, 2.5, D.low ? 1.3 : 1, 2)] : [at(0.1, 1.4, D.dizzy ? 1.3 : 1, 1.9)];
      for (let q of D.fakes) q.on && L.push({ x: q.x, z: q.z, r: 1.4, k: 1, y: 1.9, fake: q });
      return L;
    },
    solid: (f, b) => (b.y > 1.4 ? [] : [{ x: b.x, z: b.z, r: b.d.big > 0.5 ? 2 : 1.25 }]),
    /** にせものを打った: 煙になって、はじける */
    fake: (f, q) => {
      if (!q.on) return;
      q.on = 0;
      f.emit("doron", { x: q.x, z: q.z, r: 2, y: 0, fake: 1 });
      f.strike({ kind: "circle", on: "", x: q.x, z: q.z, r: 2.1, delay: 20, act: 3, dmg: 9, kb: 7, look: "kemuri", mv: f.b.mv });
    },
    tick: (f, b, dt) => {
      let D = b.d,
        p = f.p;
      D.ft += dt;
      if (b.st !== "move" && b.st !== "idle") {
        // くずれたら、化けの皮がはがれる
        D.form && tnDoron(f, b, "");
        for (let q of D.fakes) q.on && ((q.on = 0), f.emit("doron", { x: q.x, z: q.z, r: 1.8, y: 0, fake: 1 }));
        D.fakes = [];
        D.low = D.dizzy = 0;
        b.hard = 0;
      }
      let g = D.grow ? 1 : 0;
      D.big += clampN(g - D.big, -0.05 * dt, 0.035 * dt);
      b.st === "move" || (D.grow = 0);
      let c = D.coin;
      if (c) {
        c.t += dt;
        if (c.t > 40 && hypot(p.x - c.x, p.z - c.z) < 1.15 && !f.over) {
          f.gain(30);
          f.emit("koban1", { x: c.x, z: c.z });
          D.coin = null;
        } else if (c.t > 330 || f.over) D.coin = null;
      }
    },
    idle: (f, b, dt) => {
      b.d.dizzy = b.d.low = 0;
      stalk(f, b, dt, { near: 3.2, far: 5.4, v: 3.4, side: 1.5, rate: 0.05 });
    },
    roar: (f, b) => {
      // 大きなどろん。木の葉が、八方へ走る
      let n = 8,
        a = f.angTo() + PI / n;
      for (let j = 0; j < b.phase; j++) for (let k = 0; k < n; k++) f.strike({ kind: "line", on: "", x: b.x, z: b.z, a: a + ((k + j * 0.5) / n) * PI * 2, len: 24, w: 1.5, delay: 40 + j * 34, act: 6, dmg: 13, kb: 5, look: "konoha", quiet: k ? 1 : 0 });
    },
    moves: {
      /* 煙管: 大きなきせるを、右へ左へ。しまいに突いて、火玉をとばす */
      kiseru: {
        w: (d) => (d < 7 ? 3 : 0.5),
        make: (f, b) => {
          let n = [2, 3, 3][b.phase - 1],
            W = 38,
            P = [34, 32, 28][b.phase - 1],
            E = W + n * P,
            poke = b.phase > 1 || f.rnd() < 0.5,
            ev = [[0, (f) => f.emit("tngrunt")]];
          for (let k = 0; k < n; k++)
            ev.push(
              [k ? W + (k - 1) * P + 3 : 0, (f) => f.strike({ kind: "sector", r: 5.6, h: 1.25, delay: k ? P - 3 : W, act: 4, dmg: 20, kb: 8, look: "kiseru" })],
              [W + k * P, (f) => f.emit("tnswing", { k })],
            );
          poke &&
            ev.push(
              [E - P + 6, (f) => f.strike({ kind: "line", f: 0.8, len: 10.5, w: 1.7, delay: 40, act: 6, dmg: 20, kb: 9, look: "hidama" })],
              [E - P + 46, (f) => f.emit("tnpoke")],
            );
          return {
            dur: poke ? E - P + 92 : E - P + 48,
            d: { n, W, P, E, poke, K: E - P + 46 },
            ev,
            step: (f, b, t, dt) => {
              let q = t < W ? t : (t - W) % P;
              if (t < E - P + 4) {
                q < 20 && turnTo(b, f, 0.075 * dt);
                (t < W ? q > W - 12 : q > P - 12) && f.dist() > 2.8 && advance(b, 8, dt);
              } else poke && t < E - P + 26 && turnTo(b, f, 0.09 * dt);
            },
          };
        },
      },
      /* 狸ばやし: ぽん、と打った向きが光る。同じ順、同じ間で、はじける */
      hayashi: {
        w: (d) => (d > 5 ? 2.4 : 2),
        make: (f, b) => {
          let R = [
              [0, 26, 52],
              [0, 22, 44, 77],
              [0, 20, 40, 53, 66, 92],
            ][b.phase - 1],
            A = 34,
            L = R[R.length - 1],
            D = L + 46,
            two = b.phase > 1,
            h = PI / 6,
            a0 = 0,
            order = [],
            ev = [[0, (f) => f.emit("inhale")]];
          // 六つの向きから。はじめは、こよみのいる向き
          let rest = [1, 2, 3, 4, 5];
          for (let i = rest.length; i--; ) {
            let j = (f.rnd() * (i + 1)) | 0;
            [rest[i], rest[j]] = [rest[j], rest[i]];
          }
          order = [0, ...rest].slice(0, R.length);
          // 全部がうまるときは、しまいの一打を、はじめの向きへもどす
          order.length === 6 && (order[5] = 0);
          R.forEach((q, k) =>
            ev.push(
              [
                A + q,
                (f, b) => {
                  k || (a0 = f.angTo());
                  f.strike({ kind: "sector", on: "", x: b.x, z: b.z, a: a0 + order[k] * h * 2, h: h * 0.96, r: 15, r0: 0, delay: D, act: 5, dmg: 20, kb: 7, look: "pon", quiet: 1 });
                  f.emit("pon", { k, a: a0 + order[k] * h * 2 });
                },
              ],
              [A + q + D, (f) => f.emit("pon", { k, hit: 1, a: a0 + order[k] * h * 2 })],
            ),
          );
          return { dur: A + L + D + (two ? 34 : 48), rest: two ? 14 : 26, d: { R, A, D, L }, ev, step: (f, b, t, dt) => t < A - 6 && turnTo(b, f, 0.05 * dt) };
        },
      },
      /* 茶釜: 化けて、転がる。縄でははね返る。しまいに目をまわす */
      okama: {
        w: (d, a, ph, f) => ((f.b.d.kt ?? -9e3) > f.f - 420 ? 0 : d > 4 ? 3.4 : 2),
        make: (f, b) => {
          b.d.kt = f.f;
          let n = [3, 4, 5][b.phase - 1],
            W = 34,
            P = 46,
            d = { n, W, P, E: W + n * P, k: -1, a: b.dir, spin: 0 },
            ev = [[14, (f, b) => tnDoron(f, b, "kama")]];
          for (let k = 0; k < n; k++)
            ev.push([
              W + k * P,
              (f, b) => {
                let a = f.angTo(),
                  L = clampN(f.dist() + 5.5, 8, 15),
                  [x, z] = tnIn(b.x + sin(a) * L, b.z + cos(a) * L, 11.4);
                Object.assign(d, { k, a: atan2(x - b.x, z - b.z), fx: b.x, fz: b.z, tx: x, tz: z });
                f.strike({ kind: "line", on: "", x: b.x, z: b.z, a: d.a, len: hypot(x - b.x, z - b.z) + 0.8, w: 2.9, delay: 22, act: 17, dmg: 20, kb: 11, look: "korogari", quiet: k ? 1 : 0 });
                f.emit("kamago", { k });
              },
            ]);
          for (let k = 0; k < n; k++) ev.push([W + k * P + 40, (f, b) => f.emit("kamahit", { x: b.x, z: b.z, k })]);
          ev.push([d.E, (f, b) => ((b.d.dizzy = 1), f.emit("dizzy"))], [d.E + 98, (f, b) => ((b.d.dizzy = 0), tnDoron(f, b, ""))]);
          return {
            dur: d.E + 112,
            rest: 22,
            d,
            ev,
            step: (f, b, t, dt) => {
              if (t < W) return turnTo(b, f, 0.09 * dt);
              if (t >= d.E) return;
              let q = t - W - d.k * P;
              b.dir = turn(b.dir, d.a, 0.4 * dt);
              if (q > 20) {
                let c = clampN((q - 20) / 20, 0, 1);
                b.x = lerp(d.fx, d.tx, c);
                b.z = lerp(d.fz, d.tz, c);
              }
            },
          };
        },
      },
      /* 石地蔵: 高くとんで、石になって落ちてくる。石のあいだは、打ってもはじかれる */
      jizo: {
        w: (d, a, ph, f) => ((f.b.d.jt ?? -9e3) > f.f - 380 ? 0 : d > 4.5 ? 3 : 1.6),
        make: (f, b) => {
          b.d.jt = f.f;
          let n = [1, 2, 3][b.phase - 1],
            T = 24,
            A = 48,
            H = 30,
            C = A + H,
            d = { n, T, A, H, C, k: -1, h: null, E: T + n * C },
            ev = [[0, (f) => f.emit("tngrunt")]];
          for (let k = 0; k < n; k++)
            ev.push(
              [
                T + k * C,
                (f, b) => {
                  b.guard = null;
                  b.hard = 0;
                  Object.assign(d, { k, fx: b.x, fz: b.z, h: f.strike({ kind: "circle", on: "p", r: 3, delay: A, lock: 15, act: 4, dmg: 26, kb: 10, look: "slam2" }) });
                  b.air = !0;
                  f.emit("leap");
                },
              ],
              [T + k * C + 20, (f, b) => b.d.form === "jizo" || tnDoron(f, b, "jizo")],
              [
                T + k * C + A,
                (f, b) => {
                  b.air = !1;
                  b.y = 0;
                  [b.x, b.z] = tnIn(d.h.x, d.h.z, 11.6);
                  b.guard = (f) => f.emit("kan", { x: b.x, z: b.z });
                  b.hard = 1;
                  f.emit("jizo", { x: b.x, z: b.z, k });
                  b.phase > 1 && k === n - 1 && f.strike({ kind: "ring", r0: 2.4, r: 14, v: 10.5, w: 0.85, delay: 4, dmg: 13, look: "don" });
                },
              ],
            );
          ev.push([d.E + 10, (f, b) => ((b.guard = null), (b.hard = 0), tnDoron(f, b, ""), (b.d.dizzy = 1))], [d.E + 62, (f, b) => (b.d.dizzy = 0)]);
          return {
            dur: d.E + 74,
            rest: 22,
            d,
            ev,
            step: (f, b, t, dt) => {
              if (t < T) return turnTo(b, f, 0.07 * dt);
              let q = t - T - d.k * C;
              if (q < A && d.h && t < d.E) {
                let c = clampN(q / A, 0, 1),
                  m = smooth(clampN(c * 1.35, 0, 1));
                b.x = lerp(d.fx, d.h.x, m);
                b.z = lerp(d.fz, d.h.z, m);
                // 上でひと息とまって、まっすぐ落ちる
                b.y = c < 0.55 ? 7.2 * sin((c / 0.55) * PI * 0.5) : c < 0.76 ? 7.2 : 7.2 * (1 - ((c - 0.76) / 0.24) ** 2);
                b.dir = turn(b.dir, f.angTo(), 0.08 * dt);
              }
            },
          };
        },
      },
      /* 木の葉小判: 小判がちらばる。どろんと葉にもどって、はじける。一枚だけ、本物がまじる */
      koban: {
        w: (d, a, ph, f) => ((f.b.d.kb ?? -9e3) > f.f - 360 ? 0 : d > 4 ? 2.8 : 1.3),
        make: (f, b) => {
          b.d.kb = f.f;
          let n = [8, 11, 14][b.phase - 1],
            W = 34,
            d = { n, W },
            ev = [
              [0, (f) => f.emit("tngrunt")],
              [
                W,
                (f, b) => {
                  let q = f.rnd() * TAU,
                    s = f.rnd() < 0.5 ? 1 : -1,
                    P = [];
                  for (let k = 0; k < n; k++) {
                    let r = 1.2 + 6.4 * sqrt((k + 0.4) / n),
                      a = q + s * k * 2.4,
                      [x, z] = tnIn(f.p.x + sin(a) * r, f.p.z + cos(a) * r, 12);
                    P.push([x, z]);
                    f.strike({ kind: "circle", on: "", x, z, r: 1.75, delay: 62 + k * 7, act: 3, dmg: 16, kb: 6, look: "koban", quiet: k ? 1 : 0, i: k });
                  }
                  // 本物の小判: 拾うと、青い帯がたまる
                  let g = (b.dir + PI + (f.rnd() - 0.5) * 2.4) % TAU,
                    [x, z] = tnIn(f.p.x + sin(g) * 5, f.p.z + cos(g) * 5, 10.6);
                  b.d.coin = { x, z, t: 0 };
                  f.emit("koban", { x: b.x, z: b.z, P, cx: x, cz: z });
                },
              ],
            ];
          b.phase > 2 && ev.push([W + 56, (f) => f.strike({ kind: "line", f: 0.8, len: 12, w: 1.7, delay: 40, act: 6, dmg: 18, kb: 8, look: "hidama" })], [W + 96, (f) => f.emit("tnpoke")]);
          return { dur: W + (b.phase > 2 ? 136 : 66), d, ev, step: (f, b, t, dt) => t < W + 76 && turnTo(b, f, 0.055 * dt) };
        },
      },
      /* 煙の輪: ゆっくり追ってくる。杖で打ちかえせる */
      kemuri: {
        w: (d) => (d > 4.5 ? 2.5 : 1),
        make: (f, b) => {
          let n = [2, 3, 4][b.phase - 1],
            W = 40,
            P = 26,
            ev = [[2, (f) => f.emit("inhale")]];
          for (let k = 0; k < n; k++)
            ev.push([
              W + k * P,
              (f, b) => {
                let [x, z] = gsW(b, 0, 1.9),
                  a = f.angTo() + (n > 1 ? ((k % 2 ? 1 : -1) * 0.55 * (1 + (k >> 1))) / 1.4 : 0);
                f.shoot({ kind: "kemuri", x, z, y: 1.1, y0: 2.6, vx: sin(a) * 6.4, vz: cos(a) * 6.4, r: 0.85, dmg: 15, life: 250, home: 1, turn: 0.026, ret: 1, i: k });
                f.emit("kemuri", { k });
              },
            ]);
          return { dur: W + n * P + 26, d: { n, W, P }, ev, step: (f, b, t, dt) => turnTo(b, f, 0.05 * dt) };
        },
      },
      /* しっぽ: うしろにいると、ぐるりと払う */
      shippo: {
        w: (d, a) => (d < 5.4 && abs(a) > 1.9 ? 5 : 0),
        make: () => ({
          dur: 78,
          d: {},
          ev: [
            [0, (f) => (f.emit("tngrunt"), f.strike({ kind: "sector", r: 5, h: 1.75, da: PI, delay: 32, act: 5, dmg: 17, kb: 11, look: "kiseru" }))],
            [32, (f) => f.emit("tnswing", { k: 1, o: 1 })],
          ],
        }),
      },
      /* 化けくらべ: 同じ姿がならぶ。頭の葉が青いのが本物。打ちあてれば、ひっくり返る */
      kurabe: {
        ph: 2,
        w: (d, a, ph, f) => ((f.b.d.kr ?? -9e3) > f.f - 1100 ? 0 : 5),
        make: (f, b) => {
          b.d.kr = f.f;
          let n = b.phase > 2 ? 5 : 4,
            W = 16,
            S = 44,
            G = 196,
            Q = 17,
            d = { n, W, S, G, slots: [], me: (f.rnd() * n) | 0, hp0: 1e9 },
            ev = [
              [W, (f, b) => (f.emit("doron", { x: b.x, z: b.z, y: 0, r: 3 }), (b.vis = 0), (b.gone = !0))],
              [
                S,
                (f, b) => {
                  let q = f.rnd() * TAU,
                    c = tnIn(f.p.x, f.p.z, 6.4);
                  b.gone = !1;
                  b.vis = 1;
                  for (let k = 0; k < n; k++) {
                    let a = q + (k / n) * TAU,
                      x = c[0] + sin(a) * 5,
                      z = c[1] + cos(a) * 5;
                    d.slots.push([x, z]);
                    f.emit("doron", { x, z, y: 0, r: 2, quiet: k });
                    k === d.me ? ((b.x = x), (b.z = z), (b.dir = f.angTo())) : b.d.fakes.push({ x, z, dir: atan2(f.p.x - x, f.p.z - z), on: 1, k, t: 0 });
                  }
                  d.hp0 = b.hp;
                },
              ],
            ];
          // 見やぶれなければ、順に飛びかかる
          for (let k = 0; k < n; k++) {
            let T = G + k * Q;
            ev.push([
              T,
              (f, b) => {
                let q = k === d.me ? b : b.d.fakes.find((o) => o.k === k && o.on);
                if (!q) return;
                let a = atan2(f.p.x - q.x, f.p.z - q.z);
                q.dir = a;
                Object.assign(q === b ? d : q, { ja: a, jx: q.x, jz: q.z, j0: T });
                f.strike({ kind: "line", on: "", x: q.x, z: q.z, a, len: 9.5, w: 2, delay: 34, act: 7, dmg: 19, kb: 8, look: "tobikakari", quiet: k ? 1 : 0 });
              },
            ]);
          }
          let E = G + n * Q + 44;
          ev.push([
            E,
            (f, b) => {
              for (let q of b.d.fakes) q.on && ((q.on = 0), f.emit("doron", { x: q.x, z: q.z, y: 0, r: 1.8, fake: 1 }));
              b.d.fakes = [];
            },
          ]);
          return {
            dur: E + 30,
            rest: 26,
            d,
            ev,
            step: (f, b, t, dt) => {
              if (t < S) return;
              if (t < G + 2 && b.hp < d.hp0) {
                f.emit("mitsuketa");
                f.topple(200);
                return;
              }
              let mv = (q, o) => {
                let u = t - o.j0;
                if (o.j0 && u > 32) {
                  let c = clampN((u - 32) / 12, 0, 1);
                  q.x = o.jx + sin(o.ja) * 8.4 * c;
                  q.z = o.jz + cos(o.ja) * 8.4 * c;
                } else if (!o.j0) q.dir = turn(q.dir, atan2(f.p.x - q.x, f.p.z - q.z), 0.07 * dt);
              };
              mv(b, d);
              for (let q of b.d.fakes) ((q.t += dt), mv(q, q));
            },
          };
        },
      },
      /* 大化け: 見あげるほど大きくなって、踏みつける。しまいに腹から落ちて、しぼむ */
      oobake: {
        ph: 3,
        w: (d, a, ph, f) => ((f.b.d.ob ?? -9e3) > f.f - 1500 ? 0 : 6),
        make: (f, b) => {
          b.d.ob = f.f;
          let W = 74,
            n = 4,
            P = 58,
            F = W + n * P,
            A = 72,
            d = { W, n, P, F, A, k: -1, s: 1 },
            ev = [
              [0, (f) => f.emit("roar")],
              [18, (f, b) => ((b.d.grow = 1), f.emit("doron", { x: b.x, z: b.z, y: 0, r: 4.4 }))],
            ];
          for (let k = 0; k < n; k++)
            ev.push(
              [
                W + k * P,
                (f, b) => {
                  let a = f.angTo(),
                    L = clampN(f.dist(), 0, 5),
                    [x, z] = tnIn(b.x + sin(a) * L, b.z + cos(a) * L, 10);
                  Object.assign(d, { k, s: k % 2 ? -1 : 1, fx: b.x, fz: b.z, tx: x, tz: z });
                  f.strike({ kind: "circle", on: "", x, z, r: 3.5, delay: 44, act: 4, dmg: 22, kb: 10, look: "stomp" });
                },
              ],
              [W + k * P + 44, (f) => (f.emit("fumi", { x: d.tx, z: d.tz }), f.strike({ kind: "ring", on: "", x: d.tx, z: d.tz, r0: 3.2, r: 9, v: 10, w: 0.8, delay: 4, dmg: 12, look: "don", quiet: 1 }))],
            );
          ev.push(
            [F, (f, b) => ((d.fall = 1), Object.assign(d, { fx: b.x, fz: b.z }), f.emit("tngrunt", { big: 1 }), f.strike({ kind: "circle", f: 2.4, r: 6.2, delay: A, act: 5, dmg: 30, kb: 13, look: "slam2" }))],
            [F + A, (f, b) => (f.emit("haraotoshi", { fw: 2.4 }), (b.d.low = 1))],
            [F + A + 100, (f, b) => ((b.d.low = 0), (b.d.grow = 0), (b.d.dizzy = 1), f.emit("doron", { x: b.x, z: b.z, y: 0, r: 4.4 }), f.emit("dizzy"))],
            [F + A + 190, (f, b) => (b.d.dizzy = 0)],
          );
          return {
            dur: F + A + 200,
            rest: 24,
            d,
            ev,
            step: (f, b, t, dt) => {
              if (t < W) return turnTo(b, f, 0.05 * dt);
              let q = t - W - d.k * P;
              if (!d.fall) {
                let c = smooth(clampN((q - 12) / 32, 0, 1));
                b.x = lerp(d.fx, d.tx, c);
                b.z = lerp(d.fz, d.tz, c);
                q < 26 && turnTo(b, f, 0.05 * dt);
              } else t < F + 34 && turnTo(b, f, 0.04 * dt);
            },
          };
        },
      },
    },
  };
