/* 番外  からくり姫 — 芝居小屋の主
   ぜんまいで動く人形。段が変わるごとに、面が姫、鬼女、割れ面とかわる。
   こまと扇は杖で打ちかえせる。「だるまさんがころんだ」では、ふりむいたときに動いた者だけを射ぬく。
   背のぜんまいに打ちこむと、よく効く。 */
var KK_WALL = 11.6,
  /** だるまさんがころんだ、の十の音 */
  KK_UTA = "だるまさんがころんだ",
  kkTops = (f) => f.shots.filter((s) => s.kind === "koma" && !s.own).length,
  /** (x,z) から a のほうへ、舞台のはしまでの長さ */
  kkReach = (x, z, a, R = KK_WALL) => {
    let b = x * sin(a) + z * cos(a);
    return max(1, -b + sqrt(max(0, b * b - (x * x + z * z) + R * R)));
  },
  /** こま: ゆるく曲がり、舞台のはしではねかえる */
  kkRoll = (f, s, dt) => {
    let p = f.p;
    let v = hypot(s.vx, s.vz),
      a = atan2(s.vx, s.vz) + s.cv * dt,
      r = hypot(s.x, s.z);
    if (r > 12.4 && s.x * s.vx + s.z * s.vz > 0) {
      let n = atan2(s.x, s.z);
      a = 2 * n + PI - a;
      s.x *= 12.35 / r;
      s.z *= 12.35 / r;
      // はねるたびに、こちらへ少し寄る
      a = turn(a, atan2(p.x - s.x, p.z - s.z), 0.5);
      f.emit("kachi", { x: s.x, z: s.z });
    }
    s.vx = sin(a) * v;
    s.vz = cos(a) * v;
  },
  /** ふりむいているあいだは、飛んでいるものもみな止まる */
  kkHold = (f, on) => {
    for (let s of f.shots)
      if (on && !s.own && !s.hold) ((s.hold = [s.vx, s.vz]), (s.vx = s.vz = 0));
      else if (!on && s.hold) (s.own || ([s.vx, s.vz] = s.hold), (s.hold = null));
  },
  KARAKURI = {
    id: "karakuri",
    name: "からくり姫",
    title: "芝居小屋の主",
    hp: 5000,
    poise: 170,
    rad: 1.3,
    gap: [36, 26, 16],
    song: "karakuri",
    stage: "shibai",
    level: 8,
    note: "ぜんまいじかけの人形。こまと扇は、杖で打ちかえせる。ふりむいたときは、ぴたりと止まる。背のぜんまいが弱い。",
    init: (f, b) => {
      b.z = 3.4;
    },
    hurt: (f, b) => {
      let at = (fw, r, k, y) => {
        let [x, z] = gsW(b, 0, fw);
        return { x, z, r, k, y };
      };
      if (b.y > 2.2) return [];
      if (b.st === "down") return [at(0.4, 1.6, 1, 1)];
      return [at(0.1, 1.15, 1, 2), at(-0.95, 0.75, 1.35, 2.1)];
    },
    solid: (f, b) => (b.y > 1.5 ? [] : [{ x: b.x, z: b.z, r: 1.15 }]),
    tick: (f, b, dt) => {
      let p = f.p;
      for (let s of f.shots) {
        if (s.own || s.hold) continue;
        if (s.kind === "koma") {
          kkRoll(f, s, dt);
        } else if (s.kind === "ougi") {
          let c = cos(s.w * dt),
            q = sin(s.w * dt),
            x = s.vx;
          s.vx = x * c + s.vz * q;
          s.vz = s.vz * c - x * q;
        } else if (s.kind === "tsuru") {
          if (s.t < s.go) {
            // 飛びたつまでは、姫のまわりをまわる
            let a = b.dir + s.a0 + s.t * 0.02,
              R = 2.6 * smooth(clampN(s.t / 26, 0, 1));
            s.x = b.x + sin(a) * R;
            s.z = b.z + cos(a) * R;
            s.fa = turn(s.fa ?? a, atan2(p.x - s.x, p.z - s.z), 0.14 * dt);
          } else if (!s.gone1) {
            s.gone1 = 1;
            let a = atan2(p.x + p.vx * 0.22 - s.x, p.z + p.vz * 0.22 - s.z);
            s.vx = sin(a) * 13.5;
            s.vz = cos(a) * 13.5;
            s.fa = a;
            s.r = 0.45;
            f.emit("tobu", { x: s.x, z: s.z });
          }
        }
      }
    },
    idle: (f, b, dt) => stalk(f, b, dt, { near: 3.4, far: 5.6, v: 3.9, side: 2.3, rate: 0.055 }),
    roar: (f, b) => {
      for (let k = 0; k < b.phase; k++) f.strike({ kind: "ring", r0: 1.6, r: 30, v: 11.5, w: 0.8, delay: k * 30, dmg: 13, look: "haguruma", quiet: k });
    },
    moves: {
      /* 傘づき: とじた傘で突き、しまいにぱっと開く */
      tsuki: {
        w: (d) => (d < 8 ? 3 : 0.6),
        make: (f, b) => {
          let n = [2, 3, 4][b.phase - 1],
            W = 38,
            P = [30, 27, 24][b.phase - 1],
            O = W + (n - 1) * P + 26,
            d = { W, P, n, O },
            ev = [[0, (f) => f.emit("kiri")]];
          for (let k = 0; k < n; k++)
            ev.push([k ? W + (k - 1) * P + 5 : 0, (f) => f.strike({ kind: "line", f: 0.6, len: 7, w: 1.6, delay: k ? P - 5 : W, act: 4, dmg: 16, kb: 8, look: "kasa", quiet: k })], [W + k * P, (f) => f.emit("tsuki", { k })]);
          ev.push([W + (n - 1) * P + 4, (f) => f.strike({ kind: "sector", r: 4.6, h: 1.15, delay: 22, act: 4, dmg: 20, kb: 13, look: "hiraku" })], [O, (f) => f.emit("hiraku")]);
          return {
            dur: O + 50,
            d,
            ev,
            step: (f, b, t, dt) => {
              let q = t < W ? t : (t - W) % P;
              if (t < O - 24) {
                (t < W ? t < W - 9 : q > 5 && q < P - 8) && turnTo(b, f, 0.085 * dt);
                (t < W ? t > W - 9 : q > P - 7 || q < 3) && f.dist() > 2.8 && advance(b, 13, dt);
              } else t < O - 8 && turnTo(b, f, 0.05 * dt);
            },
          };
        },
      },
      /* 飛び手: 糸のついた手が、まっすぐ飛んでくる */
      ude: {
        w: (d) => (d > 4 ? 3 : 1.2),
        make: (f, b) => {
          let n = [2, 3, 4][b.phase - 1],
            W = 36,
            P = 30,
            X = b.phase > 1,
            E = W + (n - 1) * P,
            d = { W, P, n, L: [], E: X ? E + 48 : E },
            go = (s, dl, off) => (f, b) => {
              let [x, z] = gsW(b, s * 1.1, 0.4),
                a = atan2(f.p.x + f.p.vx * 0.12 - x, f.p.z + f.p.vz * 0.12 - z) + off,
                h = f.strike({ kind: "line", on: "", x, z, a, len: 12.5, w: 1.35, delay: dl, act: 7, dmg: 17, kb: 7, look: "ude", quiet: off > 0 ? 1 : 0 });
              d.L.push({ s, h, T: b.t + dl });
            },
            ev = [[0, (f) => f.emit("kiri")]];
          for (let k = 0; k < n; k++) ev.push([k * P + 2, go(k % 2 ? 1 : -1, W - 2, 0)], [W + k * P, (f) => f.emit("ude", { k })]);
          X && ev.push([E + 12, go(-1, 36, 0.24)], [E + 12, go(1, 36, -0.24)], [E + 48, (f) => f.emit("ude", { k: 2, big: 1 })]);
          return { dur: d.E + 50, d, ev, step: (f, b, t, dt) => t < d.E - 14 && turnTo(b, f, 0.045 * dt) };
        },
      },
      /* こま: 舞台をころげまわり、はしではねる。打てば、姫へ飛んでいく */
      koma: {
        w: (d, a, ph, f) => (kkTops(f) > 2 ? 0 : d > 4 ? 2.6 : 1.5),
        make: (f, b) => {
          let n = [2, 3, 4][b.phase - 1],
            P = 20,
            ev = [[0, (f) => f.emit("kiri")]];
          for (let k = 0; k < n; k++)
            ev.push([
              30 + k * P,
              (f, b) => {
                let s = k % 2 ? 1 : -1,
                  [x, z] = gsW(b, s * 1, 1),
                  a = b.dir + (k - (n - 1) / 2) * 0.75 + (f.rnd() - 0.5) * 0.3,
                  v = 6.4 + b.phase * 0.5;
                f.shoot({ kind: "koma", x, z, y: 0.5, vx: sin(a) * v, vz: cos(a) * v, r: 0.55, dmg: 12, life: 400, ret: 1, cv: (f.rnd() - 0.5) * 0.02, i: k });
                f.emit("nage", { k });
              },
            ]);
          return { dur: 30 + n * P + 30, rest: 16, d: { n, P }, ev, step: (f, b, t, dt) => turnTo(b, f, 0.05 * dt) };
        },
      },
      /* 扇なげ: 弧をかいて飛び、もどってくる */
      ougi: {
        w: (d) => (d > 3.5 ? 2.5 : 1.2),
        make: (f, b) => {
          let n = [2, 2, 3][b.phase - 1],
            P = 34,
            ev = [[0, (f) => f.emit("kiri")]];
          for (let k = 0; k < n; k++)
            ev.push([
              34 + k * P,
              (f, b) => {
                for (let s of b.phase > 1 || k % 2 === 0 ? [-1, 1] : [1]) {
                  let q = [0.95, 0.62, 1.2][k % 3],
                    R = clampN(f.dist() / (2 * sin(q)), 2.3, 5.4),
                    v = 11.5,
                    a = f.angTo() - s * q,
                    [x, z] = gsW(b, s * 0.5, 0.6);
                  f.shoot({ kind: "ougi", x, z, y: 1.1, vx: sin(a) * v, vz: cos(a) * v, w: (s * v) / R / 60, r: 0.62, dmg: 14, life: ((TAU * R) / v) * 60 - 4, ret: 1, i: k, s });
                }
                f.emit("ougi", { k });
              },
            ]);
          return { dur: 34 + n * P + 34, rest: 18, d: { n, P }, ev, step: (f, b, t, dt) => turnTo(b, f, 0.06 * dt) };
        },
      },
      /* からくり舞: そで、すそ、そで。近く、遠く、近くと、くり返す */
      mai: {
        w: (d) => (d < 6 ? 2.8 : 0.9),
        make: (f, b) => {
          let n = [2, 3, 4][b.phase - 1],
            W = 42,
            P = [40, 36, 32][b.phase - 1],
            far0 = f.rnd() < 0.35 ? 1 : 0,
            d = { n, W, P, far0 },
            ev = [[0, (f) => f.emit("kiri")]];
          for (let k = 0; k < n; k++) {
            let far = (k + far0) % 2;
            ev.push(
              [
                k ? W + (k - 1) * P + 3 : 0,
                (f) =>
                  f.strike({ ...(far ? { kind: "sector", r0: 3.5, r: 8, h: PI } : { kind: "circle", r: 3.7 }), delay: k ? P - 3 : W, act: 4, dmg: 18, kb: 9, look: far ? "suso" : "mai", quiet: k }),
              ],
              [W + k * P, (f) => f.emit("mawaru", { far })],
            );
          }
          return { dur: W + (n - 1) * P + 46, d, ev, step: (f, b, t, dt) => t < 22 && (turnTo(b, f, 0.06 * dt), f.dist() > 3 && advance(b, 5, dt)) };
        },
      },
      /* ねじ払い: うしろにいると、背のぜんまいが勢いよくほどける */
      neji: {
        w: (d, a) => (d < 4.8 && abs(a) > 1.9 ? 5 : 0),
        make: () => ({
          dur: 72,
          d: {},
          ev: [
            [0, (f) => (f.strike({ kind: "circle", f: -1.5, r: 3, delay: 34, act: 4, dmg: 17, kb: 12, look: "neji" }), f.emit("neji"))],
            [34, (f) => f.emit("hajike")],
          ],
        }),
      },
      /* せり: 奈落へしずみ、足もとのせり穴から、つぎつぎに仕掛けがとびだす */
      seri: {
        w: (d, a, ph, f) => ((f.b.d.sr ?? -9e3) > f.f - 700 ? 0 : d > 4 ? 2.4 : 1.5),
        make: (f, b) => {
          b.d.sr = f.f;
          let n = [3, 4, 5][b.phase - 1],
            S = 34,
            P = [26, 24, 21][b.phase - 1],
            Z = S + 16 + n * P,
            A = 46,
            d = { n, S, P, Z, A, h: null },
            ev = [
              [0, (f) => f.emit("seri", { down: 1 })],
              [S, (f, b) => ((b.vis = 0), (b.gone = !0))],
            ];
          for (let k = 0; k < n; k++) ev.push([S + 12 + k * P, (f) => f.strike({ kind: "circle", on: "", x: f.p.x + f.p.vx * 0.25, z: f.p.z + f.p.vz * 0.25, r: 1.9, delay: 36, act: 5, dmg: 15, kb: 7, look: "hako", quiet: k % 2 })]);
          ev.push(
            [Z, (f) => (d.h = f.strike({ kind: "circle", on: "p", r: 3, delay: A, lock: 16, act: 5, dmg: 22, kb: 11, look: "agaru" }))],
            [
              Z + A,
              (f, b) => {
                b.x = d.h.x;
                b.z = d.h.z;
                b.dir = f.angTo();
                b.vis = 1;
                b.gone = !1;
                d.up = 1;
                f.emit("seri", { up: 1 });
              },
            ],
          );
          return { dur: Z + A + 62, d, ev };
        },
      },
      /* 折り鶴: まわりに浮かべてから、ひとつずつ飛ばす。杖で打ちかえせる */
      tsuru: {
        ph: 2,
        w: (d) => (d > 4 ? 2.7 : 1.2),
        make: (f, b) => {
          let n = b.phase > 2 ? 9 : 6,
            G = b.phase > 2 ? 11 : 14;
          return {
            dur: 62 + n * G + 34,
            rest: 20,
            d: { n, G },
            ev: [
              [0, (f) => f.emit("kiri")],
              [16, (f, b) => { for (let k = 0; k < n; k++) f.shoot({ kind: "tsuru", x: b.x, z: b.z, y: 1.2, vx: 0, vz: 0, r: -1, dmg: 13, life: 62 + k * G + 90, ret: 1, a0: (k / n) * TAU, go: 50 + k * G, i: k }); f.emit("tsuru"); }],
            ],
            step: (f, b, t, dt) => (turnTo(b, f, 0.05 * dt), t > 50 && f.dist() < 5 && advance(b, -3, dt)),
          };
        },
      },
      /* 四つ手の刃: 背からもう二本の腕がのび、右、左と、かわるがわる斬る */
      nitou: {
        ph: 2,
        w: (d) => (d < 7 ? 3.2 : 0.7),
        make: (f, b) => {
          let n = b.phase > 2 ? 6 : 4,
            W = 44,
            P = b.phase > 2 ? 23 : 26,
            s0 = f.rnd() < 0.5 ? 1 : -1,
            X = W + (n - 1) * P + 42,
            d = { n, W, P, s0, X },
            ev = [[0, (f) => f.emit("nuku")]];
          for (let k = 0; k < n; k++) {
            let s = k % 2 ? -s0 : s0;
            ev.push([k ? W + (k - 1) * P + 2 : 0, (f) => f.strike({ kind: "sector", r: 5.4, h: 0.98, da: s * 0.88, delay: k ? P - 2 : W, act: 4, dmg: 14, kb: 5, look: "yaiba", quiet: k })], [W + k * P, (f) => f.emit("kiru", { s })]);
          }
          ev.push([X - 38, (f) => f.strike({ kind: "sector", r: 6.4, h: 1.25, delay: 38, act: 4, dmg: 24, kb: 10, look: "yaiba" })], [X, (f) => f.emit("kiru", { s: 0, big: 1 })]);
          return {
            dur: X + 54,
            d,
            ev,
            step: (f, b, t, dt) => {
              let q = t < W ? 0 : (t - W) % P;
              t < X - 12 && (t < W - 10 || q > 4) && turnTo(b, f, 0.034 * dt);
              t > W - 14 && t < X && f.dist() > 3 && advance(b, 3.6, dt);
            },
          };
        },
      },
      /* だるまさんがころんだ: 背をむけて数える。ふりむいたとき、動いた者を射ぬく。
         ひとりも射ぬけないと、くやしがって、ぜんまいがゆるむ */
      daruma: {
        ph: 2,
        w: (d, a, ph, f) => ((f.b.d.dr ?? -9e3) > f.f - 1500 ? 0 : 4),
        make: (f, b) => {
          b.d.dr = f.f;
          let n = b.phase > 2 ? 3 : 2,
            L = 50,
            R = [],
            t = 30,
            ev = [[0, (f) => f.emit("daruma", { on: 1 })]],
            d = { R, L, n, look: 0, bad: 0, shot: 0 };
          for (let k = 0; k < n; k++) {
            // 数える速さは、毎回ちがう。はじめはゆっくり、しまいに早くなることもある
            let v = [8.6, 6.4, 5][(f.rnd() * 3) | 0],
              rush = f.rnd() < 0.5 ? 0.55 : 1,
              T = [],
              u = t;
            for (let q = 0; q < 10; q++) (T.push(Math.round(u)), (u += q < 5 ? v : v * rush));
            u = Math.round(u + 4);
            R.push([t, u]);
            T.forEach((x, q) => ev.push([x, (f) => f.emit("uta", { q, k })]));
            ev.push(
              [u, (f, b) => ((d.look = 1), (d.shot = 0), (b.dir = f.angTo()), kkHold(f, 1), f.emit("mita"))],
              [u + L, (f, b) => ((d.look = 0), kkHold(f, 0), k < n - 1 ? f.emit("daruma", { again: 1 }) : 0)],
            );
            t = u + L + 12;
          }
          ev.push([
            t,
            (f) => {
              if (d.bad) return f.emit("daruma", { end: 1 });
              f.emit("yurumu");
              f.topple(150);
            },
          ]);
          return {
            dur: t + 26,
            rest: 20,
            d,
            ev,
            step: (f, b, t, dt) => {
              if (!d.look) {
                // 背をむけて、はなれる
                b.dir = turn(b.dir, f.angTo() + PI, 0.13 * dt);
                t < 34 && f.dist() < 7 && advance(b, 6, dt);
                return;
              }
              let q = t - R.find((r) => t < r[1] + L)[1],
                p = f.p;
              b.dir = turn(b.dir, f.angTo(), 0.2 * dt);
              if (q < 12 || d.shot || p.inv > 0 || p.st === "hurt" || p.st === "down") return;
              if (p.st === "idle" || p.st === "charge" ? hypot(p.vx, p.vz) > 0.9 : p.st !== "dead" && p.t < q - 1) {
                d.shot = 1;
                d.bad++;
                f.emit("mitsuke", { x: p.x, z: p.z });
                p.st === "dodge" && (p.st = "idle");
                f.strikeP(23, { x: b.x, z: b.z, kb: 10, mv: { id: "daruma" } });
              }
            },
          };
        },
      },
      /* ぜんまい暴走: 大きなこまになって、舞台を何度もよこぎる。しまいに、ぜんまいが切れて止まる */
      zenmai: {
        ph: 3,
        w: (d, a, ph, f) => ((f.b.d.zn ?? -9e3) > f.f - 1400 ? 0 : 5),
        make: (f, b) => {
          b.d.zn = f.f;
          let n = 7,
            W = 74,
            G = 34,
            T = [],
            t = W,
            d = { n, W, G, T, D: 13, E: 0, x: b.x, z: b.z, seg: [] },
            ev = [[0, (f) => f.emit("maku")]];
          for (let k = 0; k < n; k++) (T.push(t), (t += 37 - k * 1.6));
          T.forEach((t0, k) => {
            ev.push(
              [
                t0 - G,
                (f) => {
                  // つぎの道: いま向かっている所から、相手のいる所をつきぬけて、はしまで
                  let x = d.x,
                    z = d.z,
                    a = atan2(f.p.x + f.p.vx * 0.15 - x, f.p.z + f.p.vz * 0.15 - z),
                    len = kkReach(x, z, a);
                  d.seg.push({ x, z, a, len });
                  f.strike({ kind: "line", on: "", x, z, a, len, w: 2.7, delay: G, act: d.D - 2, dmg: 19, kb: 9, look: "zen", quiet: k });
                  d.x = x + sin(a) * len;
                  d.z = z + cos(a) * len;
                },
              ],
              [t0, (f) => f.emit("bun", { k })],
              [t0 + d.D, (f, b) => f.emit("gachan", { x: b.x, z: b.z })],
            );
          });
          d.E = Math.round(T[n - 1] + d.D);
          ev.push([d.E + 14, (f) => f.emit("kire")]);
          return {
            dur: d.E + 180,
            rest: 30,
            d,
            ev,
            step: (f, b, t, dt) => {
              if (t < W - G) return turnTo(b, f, 0.05 * dt);
              for (let k = n - 1; k >= 0; k--)
                if (t >= T[k]) {
                  let s = d.seg[k],
                    q = clampN((t - T[k]) / d.D, 0, 1);
                  b.x = s.x + sin(s.a) * s.len * q;
                  b.z = s.z + cos(s.a) * s.len * q;
                  break;
                }
            },
          };
        },
      },
    },
  };
