/* 番外  九千坊 — 蓮池の横綱、河童の大将
   頭の皿の水が、力のみなもと。直前でよけられたり、縁にぶつかったりするたびに、水がこぼれる。
   からになると、へたりこんで長くくずれる。池へもぐって、汲みなおそうとする。
   「はっけよい」で組みついてきたら、打ちつづけて押し出せる。 */
var KP_MIZU = 3,
  /** 皿の水をこぼす */
  kpSpill = (f, b, n = 1) => {
    let D = b.d;
    if (D.sara <= 0 || f.over || b.st === "break" || b.st === "dead") return;
    D.sara = max(0, D.sara - n);
    f.emit("spill", { n, left: D.sara });
    D.sara || (D.dry = D.pend = 1);
  },
  KAPPA = {
    id: "kappa",
    name: "九千坊",
    title: "蓮池の横綱",
    hp: 4700,
    poise: 175,
    rad: 1.45,
    gap: [36, 26, 16],
    song: "kappa",
    stage: "hasuike",
    level: 4,
    note: "九千匹の河童をしたがえる、相撲ずきの大将。頭の皿の水がこぼれるほど弱る。直前でよけるか、土俵のきわへさそう。",
    init: (f, b) => {
      Object.assign(b.d, { sara: KP_MIZU, dry: 0, pend: 0, jn: 0, tilt: 0 });
      b.z = 3;
    },
    hurt: (f, b) => {
      if (b.y > 2.2) return [];
      let D = b.d,
        q = D.dry || D.dizzy ? 1.25 : 1,
        at = (fw, r, k, y) => {
          let [x, z] = gsW(b, 0, fw);
          return { x, z, r, k, y };
        };
      return b.st === "down" ? [at(-0.7, 1.6, 1, 1)] : [at(0.1, 1.3, q, 1.7)];
    },
    solid: (f, b) => (b.y > 1.2 ? [] : [{ x: b.x, z: b.z, r: 1.12 }]),
    tick: (f, b, dt) => {
      let D = b.d,
        p = f.p;
      if (b.st !== "move" || b.mv.id !== "kumi") p.st === "kumi" && f.set("idle");
      if (b.st !== "move" && b.st !== "idle") {
        D.dizzy = D.spin = 0;
        b.hard = 0;
        // くずれたときも、すこしこぼれる
        b.st === "down" && !D.fell && !D.dry && ((D.fell = 1), D.sara > 1 && kpSpill(f, b));
      } else D.fell = 0;
      if (b.st === "break") ((D.sara = KP_MIZU), (D.dry = D.pend = 0));
      if (f.stats.just > D.jn) ((D.jn = f.stats.just), kpSpill(f, b));
      // 三の段は雨。皿に、ひとりでにたまる
      if (b.phase > 2 && D.sara && D.sara < KP_MIZU && (D.rain = (D.rain || 0) + dt) > 780) ((D.rain = 0), D.sara++, f.emit("refill", { rain: 1 }));
      // からになった: 地に足がついてから、へたりこむ
      if (D.pend && (b.st === "idle" || b.st === "move") && b.y < 0.4 && !b.gone && !b.air) {
        D.pend = 0;
        f.emit("karappo");
        f.shots = f.shots.filter((s) => s.own);
        f.topple(210);
      }
    },
    idle: (f, b, dt) => {
      b.d.dizzy = b.d.spin = 0;
      stalk(f, b, dt, { near: 2.7, far: 4.6, v: 3.7, side: 1.6, rate: 0.06 });
    },
    roar: (f, b) => {
      // 四股をひとつ。池の水が、輪になって走る
      for (let j = 0; j < b.phase; j++) f.strike({ kind: "ring", r0: 1.2, r: 15, v: 10.5, w: 0.85, delay: 6 + j * 34, dmg: 13, look: "ike" });
    },
    moves: {
      /* つっぱり: 右、左、右。しまいは、もろ手 */
      harite: {
        w: (d) => (d < 6.5 ? 3 : 0.6),
        make: (f, b) => {
          let n = [4, 5, 7][b.phase - 1],
            W = 34,
            P = [17, 16, 14][b.phase - 1],
            s = f.rnd() < 0.5 ? 1 : -1,
            E = W + n * P + 34,
            ev = [[0, (f) => f.emit("kpgrunt")]];
          for (let k = 0; k < n; k++) {
            let da = (k % 2 ? 1 : -1) * s * 0.34;
            ev.push([W + k * P - (k ? P : W), (f) => f.strike({ kind: "sector", r: 4.7, h: 0.6, da, delay: k ? P : W, act: 3, dmg: 13, kb: 5, look: "harite", quiet: k ? 1 : 0 })], [W + k * P, (f) => f.emit("harite", { k, s: (k % 2 ? 1 : -1) * s })]);
          }
          ev.push([E - 36, (f) => f.strike({ kind: "sector", r: 5.6, h: 0.85, delay: 36, act: 4, dmg: 22, kb: 13, look: "morote" })], [E, (f) => f.emit("morote")]);
          return {
            dur: E + 40,
            d: { n, W, P, E, s },
            ev,
            step: (f, b, t, dt) => {
              if (t < E - 14) turnTo(b, f, (t < W ? 0.09 : 0.035) * dt);
              if (t > W - 8 && t < E - 40 && f.dist() > 2.5) advance(b, 5.2, dt);
              t > E - 6 && t < E + 4 && f.dist() > 2.3 && advance(b, 13, dt);
            },
          };
        },
      },
      /* ぶちかまし: 手をついて、まっすぐ当たる。俵にぶつかると、皿の水がこぼれる */
      buchi: {
        w: (d) => (d > 5 ? 3.6 : 1.2),
        make: (f, b) => {
          let n = [1, 2, 3][b.phase - 1],
            d = { n, k: 0, run: 0, s: 0, w0: 54 },
            line = (f, q) => (d.h = f.strike({ kind: "line", f: 0.8, len: 27, w: 2.7, delay: q, act: 0, dmg: 0, look: "dash" }));
          return {
            dur: 9999,
            rest: 20,
            d,
            ev: [[0, (f) => (line(f, 54), f.emit("shikiri"))]],
            step: (f, b, t, dt) => {
              d.s += dt;
              if (d.stun) return void (d.s > d.stun && ((b.d.dizzy = 0), f.endMove()));
              if (!d.run) {
                d.s < d.w0 - 15 && turnTo(b, f, 0.08 * dt);
                if (d.s >= d.w0) {
                  d.run = 1;
                  d.s = 0;
                  f.emit("buchi");
                  f.strike({ kind: "circle", f: 1, r: 1.85, delay: 0, act: 200, dmg: 23, kb: 12, follow: 1, look: "none", push: b.dir });
                }
                return;
              }
              advance(b, 20, dt);
              if (hypot(b.x, b.z) > 13.5 - 1.6 && d.s > 7) {
                f.haz = f.haz.filter((u) => u.mv !== b.mv);
                d.k++;
                d.run = d.s = 0;
                f.emit("tawara", { x: b.x + sin(b.dir) * 1.6, z: b.z + cos(b.dir) * 1.6 });
                kpSpill(f, b);
                if (b.mv && d.k >= n) ((d.stun = 74), (b.d.dizzy = 1), f.emit("dizzy"));
                else if (b.mv) ((d.w0 = 38), (b.dir = f.angTo()), line(f, 38));
              }
            },
          };
        },
      },
      /* 四股: 右足、左足。踏むたびに、水が輪になり、足もとから吹きあがる */
      shiko: {
        w: (d, a, ph, f) => ((f.b.d.st ?? -9e3) > f.f - 420 ? 0 : 2.6),
        make: (f, b) => {
          b.d.st = f.f;
          let n = [2, 3, 4][b.phase - 1],
            W = 48,
            P = 50,
            d = { n, W, P },
            ev = [[0, (f) => f.emit("kpgrunt", { lo: 1 })]];
          for (let k = 0; k < n; k++) {
            let s = k % 2 ? 1 : -1;
            ev.push(
              [k ? W + (k - 1) * P + 10 : 6, (f) => f.strike({ kind: "circle", f: 0.5, s: s * 0.9, r: 3.1, delay: k ? P - 10 : W - 6, act: 4, dmg: 20, kb: 9, look: "shiko" })],
              [
                W + k * P,
                (f, b) => {
                  let [x, z] = gsW(b, s * 0.9, 0.5);
                  f.emit("shiko", { x, z, k });
                  f.strike({ kind: "ring", on: "", x, z, r0: 2.8, r: 13, v: 9.6, w: 0.85, delay: 5, dmg: 12, look: "ike" });
                  for (let j = 0; j < b.phase; j++) {
                    let a = f.rnd() * TAU,
                      r = j ? 2.6 + f.rnd() * 2 : 0,
                      [px, pz] = tnIn(f.p.x + sin(a) * r, f.p.z + cos(a) * r, 12.4);
                    f.strike({ kind: "circle", on: "", x: px, z: pz, r: 1.75, delay: 46 + j * 5, act: 6, dmg: 15, kb: 5, look: "funsui", quiet: j });
                  }
                },
              ],
            );
          }
          return { dur: W + n * P + 24, d, ev, step: (f, b, t, dt) => (t % P < 18 || t < 30) && turnTo(b, f, 0.05 * dt) };
        },
      },
      /* 水でっぽう: 皿の水を口にふくんで、扇に吹く */
      mizu: {
        w: (d, a, ph, f) => ((f.b.d.mt ?? -9e3) > f.f - 340 ? 0 : d > 4.5 ? 3 : 1),
        make: (f, b) => {
          b.d.mt = f.f;
          let n = [3, 4, 5][b.phase - 1],
            m = [3, 4, 5][b.phase - 1],
            W = 42,
            P = 25,
            ev = [[2, (f) => f.emit("inhale")]];
          for (let k = 0; k < n; k++)
            ev.push([
              W + k * P,
              (f, b) => {
                let [x, z] = gsW(b, 0, 1.3),
                  q = m - (k % 2),
                  a = f.angTo();
                for (let j = 0; j < q; j++) {
                  let e = a + (j - (q - 1) / 2) * 0.3;
                  f.shoot({ kind: "mizu", x, z, y: 1, y0: 2.5, vx: sin(e) * 11.5, vz: cos(e) * 11.5, r: 0.5, dmg: 13, life: 170 });
                }
                f.emit("mizu", { k });
              },
            ]);
          return { dur: W + n * P + 22, d: { n, W, P }, ev, step: (f, b, t, dt) => turnTo(b, f, 0.06 * dt) };
        },
      },
      /* 猫だまし: ぱん、と手を打つ。ひるんだところへ、つぎの技がつづく */
      neko: {
        w: (d, a, ph, f) => (d < 5.5 && (f.b.d.nk ?? -9e3) < f.f - 500 ? 2.4 : 0),
        make: (f, b) => {
          b.d.nk = f.f;
          return {
            dur: 46,
            d: {},
            ev: [
              [0, (f) => f.strike({ kind: "circle", f: 1.7, r: 3.3, delay: 28, act: 3, dmg: 8, kb: 3, look: "neko" })],
              [28, (f) => f.emit("neko")],
            ],
            then: (f) => (f.dist() < 5.5 && f.rnd() < 0.6 ? "harite" : "buchi"),
            step: (f, b, t, dt) => (t < 20 && turnTo(b, f, 0.1 * dt), t < 26 && f.dist() > 3 && advance(b, 5, dt)),
          };
        },
      },
      /* のび腕: 河童の腕は、左右でつながっている。片方をのばして突き、横へなぐ */
      nobi: {
        w: (d) => (d > 6 ? 3.4 : 0.8),
        make: (f, b) => {
          let sw = b.phase > 1,
            s = f.rnd() < 0.5 ? 1 : -1,
            W = 40,
            S = W + 34,
            w = s * (b.phase > 2 ? 2.1 : 1.8),
            d = { W, S, sw, s, w, L: 48 };
          return {
            dur: sw ? S + 48 + 44 : W + 56,
            d,
            ev: [
              [0, (f) => (f.emit("kpgrunt"), f.strike({ kind: "line", f: 0.6, len: 13, w: 1.7, delay: W, act: 5, dmg: 18, kb: 8, look: "nobi" }))],
              [W, (f) => f.emit("nobi")],
              ...(sw ? [[W + 6, (f, b) => f.strike({ kind: "line", f: 0.4, len: 12.6, w: 1.3, delay: 28, act: 48, dmg: 17, kb: 8, sweep: w, look: "nagi" })], [S, (f) => f.emit("nagi")]] : []),
            ],
            step: (f, b, t, dt) => t < W - 14 && turnTo(b, f, 0.1 * dt),
          };
        },
      },
      /* 甲羅まわし: 手足をひっこめて、こまのようにまわる。まわっているあいだは、打っても効かない */
      koura: {
        w: (d, a, ph, f) => (d < 5 && abs(a) > 1.9 ? 6 : ph > 1 && (f.b.d.kr ?? -9e3) < f.f - 700 ? 1.6 : 0),
        make: (f, b) => {
          b.d.kr = f.f;
          let L = [54, 96, 130][b.phase - 1],
            W = 30,
            d = { W, L };
          return {
            dur: W + L + 62,
            rest: 18,
            d,
            ev: [
              [0, (f) => f.strike({ kind: "circle", r: 3.2, delay: W, act: 3, dmg: 16, kb: 10, look: "koura" })],
              [14, (f, b) => ((b.d.spin = 1), f.emit("koura"))],
              [
                W,
                (f, b) => {
                  b.guard = (f) => f.emit("kan", { x: b.x, z: b.z });
                  b.hard = 1;
                  f.strike({ kind: "circle", r: 2.1, delay: 0, act: L, dmg: 16, kb: 11, follow: 1, look: "none" });
                },
              ],
              [W + L, (f, b) => ((b.guard = null), (b.hard = b.d.spin = 0), (b.d.dizzy = 1), f.emit("dizzy"))],
              [W + L + 52, (f, b) => (b.d.dizzy = 0)],
            ],
            step: (f, b, t, dt) => {
              if (t < W || t > W + L) return;
              b.dir = turn(b.dir, f.angTo(), 0.045 * dt);
              advance(b, b.phase > 1 ? 6.6 : 3.4, dt);
            },
          };
        },
      },
      /* もぐり: 池へとびこんで、皿に水を汲む。水ぎわから水ぎわへ、矢のように泳ぎぬける */
      moguri: {
        w: (d, a, ph, f) => (f.b.d.dry ? 12 : (f.b.d.mg ?? -9e3) > f.f - 1000 ? 0 : 1.2),
        make: (f, b) => {
          b.d.mg = f.f;
          let n = [2, 3, 4][b.phase - 1],
            W = 20,
            J = 48,
            P = 54,
            G = J + 20 + n * P,
            a0 = hypot(b.x, b.z) > 2 ? atan2(b.x, b.z) : f.rnd() * TAU,
            d = { n, W, J, P, G, k: -1, a: a0, fx: b.x, fz: b.z },
            ev = [
              [0, (f) => f.emit("kpgrunt")],
              [W, (f, b) => ((b.air = b.free = !0), f.emit("leap"))],
              [J, (f, b) => ((b.gone = !0), (b.vis = 0), (b.d.sara = KP_MIZU), (b.d.dry = 0), f.emit("dobon", { x: sin(d.a) * 16.5, z: cos(d.a) * 16.5 }), f.emit("refill"))],
            ];
          for (let k = 0; k < n; k++)
            ev.push(
              [
                J + 20 + k * P,
                (f) => {
                  // 水ぎわの一点から、こよみを通りぬける
                  let q = f.rnd() * TAU,
                    x = sin(q) * 16,
                    z = cos(q) * 16,
                    a = atan2(f.p.x - x, f.p.z - z);
                  Object.assign(d, { k, sx: x, sz: z, da: a });
                  f.strike({ kind: "line", on: "", x, z, a, len: 32, w: 2.5, delay: 40, act: 20, dmg: 0, look: "oyogi" });
                },
              ],
              [
                J + 60 + k * P,
                (f, b) => {
                  Object.assign(b, { x: d.sx, z: d.sz, dir: d.da, gone: !1, vis: 1 });
                  f.emit("oyogi", { x: d.sx, z: d.sz, a: d.da });
                  d.fly = 1;
                  f.strike({ kind: "circle", f: 0.6, r: 1.7, delay: 0, act: 20, dmg: 19, kb: 9, follow: 1, look: "none", push: d.da });
                },
              ],
              [J + 60 + k * P + 20, (f, b) => ((d.fly = 0), (b.gone = !0), (b.vis = 0), f.emit("dobon", { x: b.x, z: b.z, s: 1 }))],
            );
          ev.push(
            [
              G + 22,
              (f, b) => {
                let a = f.angTo();
                Object.assign(d, { up: 1, fx: sin(a + PI) * 15.5, fz: cos(a + PI) * 15.5, h: f.strike({ kind: "circle", on: "p", r: 3.2, delay: 56, lock: 18, act: 4, dmg: 25, kb: 11, look: "slam2" }) });
              },
            ],
            [G + 40, (f, b) => ((b.gone = !1), (b.vis = 1), f.emit("dobon", { x: d.fx, z: d.fz }))],
            [
              G + 78,
              (f, b) => {
                Object.assign(b, { x: d.h.x, z: d.h.z, y: 0, air: !1, free: !1 });
                f.emit("chakuchi", { x: b.x, z: b.z });
                f.strike({ kind: "ring", r0: 2.8, r: 14, v: 10.5, w: 0.85, delay: 4, dmg: 13, look: "ike" });
              },
            ],
          );
          return {
            dur: G + 126,
            rest: 24,
            d,
            ev,
            step: (f, b, t, dt) => {
              if (t < W) return void (b.dir = turn(b.dir, d.a, 0.2 * dt));
              if (t < J) {
                let c = (t - W) / (J - W);
                b.x = lerp(d.fx, sin(d.a) * 16.5, c);
                b.z = lerp(d.fz, cos(d.a) * 16.5, c);
                b.y = 4.4 * sin(PI * min(1, c * 0.94 + 0.03)) - 1.2 * c * c;
              } else if (d.fly) {
                b.x += (sin(d.da) * 96 * dt) / 60;
                b.z += (cos(d.da) * 96 * dt) / 60;
                b.y = 0.45;
              } else if (d.up && t > G + 40 && t < G + 78) {
                let c = (t - G - 40) / 38;
                b.x = lerp(d.fx, d.h.x, c);
                b.z = lerp(d.fz, d.h.z, c);
                b.y = 7.4 * sin(PI * c) * (1 - 0.1 * c);
                b.dir = f.angTo();
              }
            },
          };
        },
      },
      /* はっけよい: がっぷり四つ。つかまったら、打ちつづけて押しかえす。押し出せば、皿の水はみなこぼれる */
      kumi: {
        ph: 2,
        w: (d, a, ph, f) => ((f.b.d.km ?? -9e3) > f.f - 1250 ? 0 : d < 8 ? 6 : 2),
        make: (f, b) => {
          b.d.km = f.f;
          let W = 66,
            T = 300,
            R = 4.2,
            d = { W, T, R, s: 0, g: 0, n: 0, hold: 0 },
            free = (f) => f.p.st === "kumi" && f.set("idle");
          return {
            dur: W + 78,
            rest: 26,
            d,
            ev: [
              [0, (f) => f.emit("hakkeyoi")],
              [W - 34, (f) => (d.q = f.strike({ kind: "sector", r: 4.8, h: 0.95, delay: 34, act: 2, dmg: 0, look: "tsukami" }))],
              [
                W,
                (f, b) => {
                  let p = f.p;
                  if (!inHazard(d.q, p.x, p.z) || p.st === "dodge" || p.st === "special" || p.inv > 0 || f.over) return ((b.d.dizzy = 1), f.emit("karaburi"));
                  Object.assign(d, { g: 1, x: b.x, z: b.z, a: b.dir, t0: b.t });
                  b.mv.dur = 9999;
                  p.chg = p.hold = 0;
                  p.buf = "";
                  f.set("kumi");
                  f.emit("kumi");
                },
              ],
            ],
            step: (f, b, t, dt) => {
              let p = f.p;
              if (t < W - 12) (turnTo(b, f, 0.1 * dt), t > 24 && f.dist() > 3 && advance(b, 5.4, dt));
              if (t > W + 74) b.d.dizzy = 0;
              if (d.g !== 1) return;
              p.st === "kumi" || f.set("kumi");
              let u = t - d.t0,
                push = 0;
              // 打つたびに、押しかえす。押しっぱなしでもよい
              if (p.buf === "attack") ((push = 1), (d.hold = 0));
              else if (p.held && (d.hold += dt) >= 13) ((push = 1), (d.hold = 0));
              p.buf = "";
              push && (d.oj = f.f);
              u < 24 ? (push = 0) : (d.s += ((b.phase > 2 ? 2.7 : 2.3) / 60) * dt);
              if (push) ((d.s -= 0.74), d.n++, f.emit("oshi", { k: d.n }));
              let x = d.x + sin(d.a) * d.s,
                z = d.z + cos(d.a) * d.s;
              b.x = x;
              b.z = z;
              b.dir = d.a;
              p.x = x + sin(d.a) * 1.9;
              p.z = z + cos(d.a) * 1.9;
              p.dir = d.a + PI;
              let out = hypot(x, z) > 11.9 && d.s < -0.6,
                lose = hypot(p.x, p.z) > 12.9 && d.s > 0.6;
              if (d.s < -R || out) {
                d.g = 2;
                free(f);
                p.inv = 60;
                f.emit("oshidashi", { x: b.x, z: b.z });
                f.gain(25);
                b.d.sara = 0;
                b.d.dry = 1;
                b.d.pend = 0;
                f.topple(230);
              } else if (d.s > R || lose) {
                d.g = 3;
                free(f);
                p.inv = 0;
                f.emit("kpnage");
                f.strikeP(24, { x: b.x, z: b.z, mv: b.mv, kb: 13, push: d.a });
                b.mv && ((b.mv.dur = t + 46), (d.t1 = t));
              } else if (u > T) {
                // 水入り: 引きわけて、はなれる
                d.g = 4;
                free(f);
                p.inv = 50;
                f.emit("mizuiri");
                b.mv.dur = t + 40;
                d.t1 = t;
              }
            },
          };
        },
      },
      /* 大水: 池があふれて、土俵をのむ。浮いてきた蓮の葉に乗る */
      oomizu: {
        ph: 3,
        w: (d, a, ph, f) => ((f.b.d.om ?? -9e3) > f.f - 1500 ? 0 : 6),
        make: (f, b) => {
          b.d.om = f.f;
          let W = 40,
            T = [128, 100, 92],
            L = [[0, T[0]], [1, T[1]], [2, T[2]]],
            at = W,
            d = { W, F: [], on: [] },
            ev = [[0, (f) => f.emit("roar")], [16, (f) => f.emit("ooshiko")]];
          for (let [k, D] of L) {
            let t0 = at;
            d.F.push(t0 + D);
            ev.push(
              [
                t0,
                (f) => {
                  let n = 3 - k,
                    q = f.rnd() * TAU,
                    safe = [];
                  for (let j = 0; j < n; j++) {
                    let r = 4.6 + f.rnd() * 3.4,
                      a = q + (j / n) * TAU + (f.rnd() - 0.5) * 0.6;
                    // こよみから、歩いてとどく所にひとつは浮かべる
                    let [x, z] = j ? [sin(a) * r * 1.2, cos(a) * r * 1.2] : tnIn(f.p.x + sin(a) * r, f.p.z + cos(a) * r, 10);
                    safe.push([x, z, 2]);
                  }
                  d.on = safe;
                  d.t0 = t0;
                  d.D = D;
                  f.strike({ kind: "safe", on: "", x: 0, z: 0, safe, delay: D, act: 5, dmg: 26, kb: 4, look: "oomizu" });
                  f.emit("hasu", { P: safe, k });
                },
              ],
              [t0 + D, (f) => f.emit("oomizu", { P: d.on, k })],
            );
            at = t0 + D + 18;
          }
          return { dur: at + 60, rest: 30, d, ev, step: (f, b, t, dt) => turnTo(b, f, 0.03 * dt) };
        },
      },
    },
  };
