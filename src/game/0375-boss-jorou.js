/* 番外  女郎蜘蛛 — 竹の里の糸つむぎ
   ちょこちょこと走っては止まる。糸の床は足をとる。杖で打てば切れ、よけるあいだはかからない。 */
var JR_CAP = 7,
  /** 糸の床をひとつ張る */
  jrWeb = (f, b, x, z, r = 2.2) => {
    let W = b.d.webs,
      l = hypot(x, z);
    l > 12.2 && ((x *= 12.2 / l), (z *= 12.2 / l));
    W.length >= JR_CAP && (W[0].life = min(W[0].life, W[0].t + 12));
    W.push({ x, z, r, t: 0, life: 1100, id: (b.d.wn = (b.d.wn || 0) + 1) });
    f.emit("web", { x, z, r });
  },
  /** 相手の横へまわる、つぎの行き先 */
  jrSpot = (f, b, r0, r1) => {
    let a = atan2(b.x - f.p.x, b.z - f.p.z) + (f.rnd() - 0.5) * 2.1,
      r = r0 + f.rnd() * (r1 - r0),
      x = f.p.x + sin(a) * r,
      z = f.p.z + cos(a) * r,
      l = hypot(x, z);
    return l > 11 ? [(x * 11) / l, (z * 11) / l] : [x, z];
  },
  /** 平行に張った糸を、場いっぱいに。一本は、かならず相手のいる所を通る */
  jrBlind = (f, a, delay, dmg, gap = 3.7) => {
    let o = f.p.x * cos(a) - f.p.z * sin(a),
      o0 = ((o % gap) + gap) % gap;
    for (let j = -4; j <= 4; j++) {
      let q = o0 + j * gap;
      if (abs(q) > 12.6) continue;
      let L = sqrt(13.6 * 13.6 - q * q);
      f.strike({ kind: "line", on: "", x: cos(a) * q - sin(a) * L, z: -sin(a) * q - cos(a) * L, a, len: L * 2, w: 1.15, delay, act: 7, dmg, kb: 5, look: "silk", quiet: j ? 1 : 0 });
    }
  },
  jrRun = (b, x, z, v, dt) => {
    let ex = x - b.x,
      ez = z - b.z,
      l = hypot(ex, ez),
      s = min(l, (v / 60) * dt);
    l > 0.05 && ((b.x += (ex / l) * s), (b.z += (ez / l) * s));
    return l;
  },
  JOROU = {
    id: "jorou",
    name: "女郎蜘蛛",
    title: "竹の里の糸つむぎ",
    hp: 4900,
    poise: 170,
    rad: 2.2,
    gap: [34, 23, 14],
    song: "jorou",
    stage: "take",
    level: 7,
    note: "てまりの腹に帯をしめた大蜘蛛。床の糸は足をとる。杖で打って切り、かみついたあとの頭をねらう。",
    init: (f, b) => {
      b.d.webs = [];
      b.d.sc = 30;
    },
    hurt: (f, b) => {
      let D = b.d,
        at = (s, fw, r, k, y) => {
          let [x, z] = gsW(b, s, fw);
          return { x, z, r, k, y };
        };
      if (b.y > 2.4) return [];
      if (b.st === "down") return [at(0, 1.9, 1.4, 1.35, 1.2), at(0, -2.6, 1.9, 1.15, 1.6)];
      return [at(0, D.low ? 2.9 : 1.9, 1.3, D.low ? 1.35 : 1.15, 1.8), at(0, 0, 1.4, 1, 1.8), at(0, -2.9, 1.7, 1, 2.2)];
    },
    solid: (f, b) => {
      let at = (fw, r) => {
        let [x, z] = gsW(b, 0, fw);
        return { x, z, r };
      };
      return b.y > 1.5 ? [] : [at(1.2, 1.15), at(-0.9, 1.05), at(-3, 1.4)];
    },
    /** いつも: 糸の床と、落ちた糸玉 */
    tick: (f, b, dt) => {
      let W = b.d.webs,
        p = f.p;
      for (let s of f.shots)
        if (s.kind === "silk" && !s.own && !s.done && s.life <= 1.01) {
          s.done = 1;
          s.web && jrWeb(f, b, s.x, s.z, s.web);
        }
      let on = 0,
        c = COMBO[p.st],
        cut = c && c.hit.some((h) => h[0] === p.t) ? 2.6 : p.st === "special" && p.t === 34 ? 9 : p.st === "thrust" && p.t > 9 && p.t < 20 ? 1.1 : 0;
      for (let w of W) {
        w.t += dt;
        let d = hypot(w.x - p.x, w.z - p.z);
        if (w.t > 10 && w.t < w.life - 12) {
          if (cut && d < cut + w.r * 0.6 && (c ? d < w.r || abs(wrapAng(atan2(w.x - p.x, w.z - p.z) - p.dir)) < 1.5 : 1)) {
            w.life = w.t + 12;
            f.emit("webcut", { x: w.x, z: w.z, r: w.r });
          } else if (d < w.r * 0.92 && p.st !== "dodge" && p.st !== "thrust" && p.st !== "special") on = 1;
        }
      }
      on && ((p.x -= (p.vx / 60) * 0.55), (p.z -= (p.vz / 60) * 0.55), f.f % 14 === 0 && hypot(p.vx, p.vz) > 2 && f.emit("stick"));
      p.stuck = on;
      b.d.webs = f.over ? [] : W.filter((w) => w.t < w.life);
    },
    idle: (f, b, dt) => {
      let D = b.d;
      D.low = 0;
      turnTo(b, f, 0.065 * dt);
      if (f.over === "lose") return;
      D.sc -= dt;
      if (D.sc <= 0) {
        D.run = !D.run;
        D.sc = D.run ? 20 + f.rnd() * 16 : 12 + f.rnd() * 14;
        D.run && ((D.to = jrSpot(f, b, 4.6, 6.4)), f.emit("scuttle"));
      }
      D.run && D.to && jrRun(b, D.to[0], D.to[1], 8.5, dt) < 0.3 && ((D.run = 0), (D.sc = 14));
    },
    roar: (f, b) => {
      for (let k = 0; k < b.phase; k++) f.strike({ kind: "ring", r0: 2.4, r: 30, v: 11.5, w: 0.8, delay: k * 34, dmg: 12, look: "ito", quiet: k });
    },
    moves: {
      /* 脚づき: 前の二本が、足もとをつぎつぎに突く */
      tsuki: {
        w: (d) => (d < 9 ? 3.2 : 1.2),
        make: (f, b) => {
          let n = [3, 4, 6][b.phase - 1],
            P = [27, 23, 20][b.phase - 1],
            D = [36, 33, 30][b.phase - 1],
            d = { n, P, D, H: [] },
            ev = [];
          for (let k = 0; k < n; k++) {
            let big = k === n - 1,
              at = 10 + k * P + (big ? 12 : 0);
            ev.push([at, (f) => (d.H[k] = Object.assign(f.strike({ kind: "circle", on: "p", r: big ? 2 : 1.3, delay: D, lock: 13, act: 3, dmg: big ? 22 : 14, kb: big ? 8 : 4, look: "stab" }), { at }))], [at + D, (f) => f.emit("stab", { x: d.H[k].x, z: d.H[k].z, big })]);
          }
          return {
            dur: 10 + (n - 1) * P + 12 + D + 34,
            d,
            ev,
            step: (f, b, t, dt) => {
              turnTo(b, f, 0.045 * dt);
              f.dist() > 5.4 && t < 10 + (n - 1) * P ? advance(b, 6.5, dt) : f.dist() < 3 && advance(b, -3, dt);
            },
          };
        },
      },
      /* 脚なぎ: 前脚をひろげて、正面を払う。段が進むと、そのままひとまわり */
      nagi: {
        w: (d) => (d < 6.8 ? 2.5 : 0),
        make: (f, b) => {
          let W = 42,
            two = b.phase >= 2,
            ev = [
              [0, (f) => (f.emit("hiss"), f.strike({ kind: "sector", r: 7, h: 1.3, delay: W, act: 5, dmg: 21, kb: 10, look: "claw" }))],
              [W, (f) => f.emit("swipe", { big: 1 })],
            ];
          two && ev.push([W + 16, (f) => f.strike({ kind: "circle", r: 6.8, delay: 34, act: 6, dmg: 20, kb: 11, look: "claw" })], [W + 50, (f) => f.emit("swipe", { big: 1 })]);
          return {
            dur: (two ? W + 50 : W) + 40,
            d: { W, two },
            ev,
            step: (f, b, t, dt) => {
              t < 16 && turnTo(b, f, 0.08 * dt);
              two && t > W + 50 && t < W + 66 && (b.dir += (TAU / 16) * dt);
            },
          };
        },
      },
      /* 毒牙: 立ちあがって、ふかぶかと噛む。頭が下がっているあいだが打ちどき */
      kami: {
        w: (d) => (d < 7 ? 3 : 0.4),
        make: (f, b) => ({
          dur: 108,
          d: { W: 46 },
          ev: [
            [0, (f) => f.emit("hiss")],
            [6, (f) => f.strike({ kind: "line", f: 0.8, len: 6.6, w: 3.3, delay: 40, act: 5, dmg: 27, kb: 9, look: "bite" })],
            [46, (f, b) => ((b.d.low = 1), f.emit("fang"))],
            [94, (f, b) => (b.d.low = 0)],
          ],
          step: (f, b, t, dt) => {
            t < 30 && turnTo(b, f, 0.05 * dt);
            t > 38 && t < 48 && advance(b, 9, dt);
          },
        }),
      },
      /* 跳びかかり: 影の円へ落ちてくる */
      tobi: {
        w: (d) => (d > 5.5 ? 2.6 : 1.3),
        make: (f, b) => {
          let n = [1, 2, 3][b.phase - 1],
            T = 24,
            A = [40, 37, 33][b.phase - 1],
            C = T + A + 12,
            d = { n, T, A, C, k: 0, h: null },
            ev = [];
          for (let k = 0; k < n; k++)
            ev.push(
              [k * C + T, (f, b) => (Object.assign(d, { k, fx: b.x, fz: b.z, h: f.strike({ kind: "circle", on: "p", r: 3.1, delay: A, lock: 14, act: 3, dmg: 24, kb: 9, look: "slam2" }) }), (b.air = !0), f.emit("leap"))],
              [
                k * C + T + A,
                (f, b) => {
                  b.air = !1;
                  b.y = 0;
                  b.x = d.h.x;
                  b.z = d.h.z;
                  d.h = null;
                  f.emit("slam", { big: 1 });
                  b.phase >= 2 && k === n - 1 && f.strike({ kind: "ring", r0: 2.4, r: 11, v: 10, w: 0.8, delay: 4, dmg: 12, look: "ito" });
                },
              ],
            );
          return {
            dur: n * C + 40,
            d,
            ev,
            step: (f, b, t, dt) => {
              if (!d.h) return turnTo(b, f, 0.07 * dt);
              let c = clampN((t - d.k * C - T) / A, 0, 1);
              b.x = lerp(d.fx, d.h.x, smooth(c));
              b.z = lerp(d.fz, d.h.z, smooth(c));
              b.y = sin(PI * c ** 0.86) * 5.4;
              turnTo(b, f, 0.04 * dt);
            },
          };
        },
      },
      /* 糸玉: 落ちた所に、足をとる糸の床が張る。打ちかえせる */
      itodama: {
        w: (d, a, ph, f) => (f.b.d.webs.length > 4 ? 0.7 : d > 5 ? 2.6 : 1.2),
        make: (f, b) => {
          let n = [3, 4, 6][b.phase - 1],
            ev = [[2, (f) => f.emit("spin")]];
          for (let k = 0; k < n; k++)
            ev.push([
              26 + k * 13,
              (f, b) => {
                let lead = 0.35 + f.rnd() * 0.3,
                  tx = f.p.x + f.p.vx * lead + (k ? (f.rnd() - 0.5) * 5 : 0),
                  tz = f.p.z + f.p.vz * lead + (k ? (f.rnd() - 0.5) * 5 : 0),
                  [x, z] = gsW(b, 0, 2.6),
                  l = max(3, hypot(tx - x, tz - z)),
                  a = atan2(tx - x, tz - z),
                  v = 10.5;
                f.shoot({ kind: "silk", x, z, y: 1.1, y0: 1.7, vx: sin(a) * v, vz: cos(a) * v, r: 0.55, dmg: 11, life: (l / v) * 60, L: (l / v) * 60, ret: 1, web: 2 + 0.15 * b.phase, i: k });
                f.emit("silk");
              },
            ]);
          return { dur: 26 + n * 13 + 34, rest: 18, d: { E: 26 + n * 13 }, ev, step: (f, b, t, dt) => (turnTo(b, f, 0.05 * dt), f.dist() < 4.4 && advance(b, -4, dt)) };
        },
      },
      /* 糸すだれ: 張った糸が、場をよこぎって何本も走る */
      sudare: {
        w: () => 1.7,
        make: (f, b) => {
          let n = [2, 2, 3][b.phase - 1],
            P = [58, 50, 44][b.phase - 1],
            a0 = f.rnd() * PI,
            ev = [[2, (f) => f.emit("spin")]];
          for (let k = 0; k < n; k++)
            ev.push([
              22 + k * P,
              (f, b) => {
                jrBlind(f, a0 + k * (n > 2 ? PI / 3 : PI / 2), 48, 17);
              },
            ]);
          return { dur: 22 + n * P + 46, d: { n, P }, ev, step: (f, b, t, dt) => turnTo(b, f, 0.03 * dt) };
        },
      },
      /* 糸引き: 糸が当たると、手もとへ引きよせて噛む。はずれると、大きなすき */
      hiki: {
        w: (d) => (d > 6 ? 2.8 : 0.5),
        make: (f, b) => {
          let d = { T: 14, W: 34, got: 0, h: null };
          return {
            dur: 122,
            d,
            ev: [
              [2, (f) => f.emit("spin")],
              [14, (f) => (d.h = f.strike({ kind: "line", f: 1.6, len: 16, w: 1.15, delay: 34, act: 7, dmg: 8, kb: 0, look: "pull" }))],
            ],
            step: (f, b, t, dt) => {
              t < 34 && turnTo(b, f, 0.06 * dt);
              let p = f.p;
              if (d.h && d.h.hit && !d.got && p.st !== "dead") {
                d.got = t;
                f.emit("pulled");
                f.b.mv.dur = t + 26 + 34 + 46;
              }
              if (d.got && t < d.got + 26 && (p.st === "hurt" || p.st === "down")) {
                let [x, z] = gsW(b, 0, 3.6);
                p.x += (x - p.x) * 0.13 * dt;
                p.z += (z - p.z) * 0.13 * dt;
                p.kx = p.kz = 0;
                p.st === "hurt" && t < d.got + 18 && (p.t = min(p.t, 8));
              }
              if (d.got && !d.bit && t >= d.got + 26) {
                d.bit = t;
                f.strike({ kind: "line", f: 0.8, len: 6, w: 3.2, delay: 34, act: 5, dmg: 24, kb: 9, look: "bite" });
              }
              d.bit && !d.dn && t >= d.bit + 34 && ((d.dn = 1), (b.d.low = 1), f.emit("fang"));
            },
          };
        },
      },
      /* 尻うち: うしろに長くいると、てまりの腹が落ちてくる */
      harai: {
        w: (d, a) => (d < 6.6 && abs(a) > 1.9 ? 5 : 0),
        make: () => ({
          dur: 74,
          d: {},
          ev: [
            [0, (f) => f.strike({ kind: "circle", f: -3.8, r: 3.6, delay: 34, act: 4, dmg: 19, kb: 12, look: "slam2" })],
            [34, (f, b) => f.emit("stab", { x: gsW(b, 0, -3.8)[0], z: gsW(b, 0, -3.8)[1], big: 1 })],
          ],
        }),
      },
      /* 子蜘蛛: 腹から、てまりの子がわき出て追ってくる。打ちかえせる */
      kogumo: {
        ph: 2,
        w: (d, a, ph, f) => ((f.b.d.kg ?? -9e3) > f.f - 700 ? 0 : 2.8),
        make: (f, b) => {
          b.d.kg = f.f;
          let n = b.phase > 2 ? 8 : 6,
            ev = [[2, (f) => f.emit("hiss")]];
          for (let k = 0; k < n; k++)
            ev.push([
              24 + k * 7,
              (f, b) => {
                let a = b.dir + PI + (k - (n - 1) / 2) * 0.5,
                  [x, z] = gsW(b, 0, -3.4);
                f.shoot({ kind: "ko", x: x + sin(a), z: z + cos(a), y: 0.6, vx: sin(a) * 5, vz: cos(a) * 5, r: 0.42, dmg: 10, life: 380 + k * 14, home: 1, turn: 0.052, ret: 1, i: k });
                f.emit("hatch", { x, z });
              },
            ]);
          return { dur: 24 + n * 7 + 40, d: { E: 24 + n * 7 }, ev, step: (f, b, t, dt) => turnTo(b, f, 0.03 * dt) };
        },
      },
      /* 天つり: 糸をつたって上へ消え、毒のしずくのあとに落ちてくる */
      tenjo: {
        ph: 2,
        w: (d, a, ph, f) => ((f.b.d.tj ?? -9e3) > f.f - 1000 ? 0 : 2.8),
        make: (f, b) => {
          b.d.tj = f.f;
          let S = 40,
            n = b.phase > 2 ? 9 : 6,
            P = b.phase > 2 ? 15 : 18,
            E = S + 12 + n * P + 10,
            A = 52,
            d = { S, E, A, h: null },
            ev = [
              [2, (f) => f.emit("spin")],
              [14, (f, b) => ((b.air = !0), f.emit("rise"))],
              [S, (f, b) => (b.gone = !0)],
              [E, (f) => ((d.h = f.strike({ kind: "circle", on: "p", r: 4, delay: A, lock: 15, act: 4, dmg: 28, kb: 11, look: "slam2" })), f.emit("drop"))],
              [E + A - 16, (f, b) => (b.gone = !1)],
              [
                E + A,
                (f, b) => {
                  b.y = 0;
                  b.air = !1;
                  f.emit("slam", { big: 1 });
                  f.strike({ kind: "ring", r0: 3, r: 14, v: 10.5, w: 0.8, delay: 4, dmg: 13, look: "ito" });
                },
              ],
            ];
          for (let k = 0; k < n; k++) ev.push([S + 8 + k * P, (f) => f.strike({ kind: "circle", on: "p", r: 1.5, delay: 40, lock: 26, act: 5, dmg: 12, kb: 3, look: "drip", quiet: k % 2 })]);
          return {
            dur: E + A + 76,
            d,
            ev,
            step: (f, b, t, dt) => {
              if (t > 14 && t <= S) b.y = 17 * ((t - 14) / (S - 14)) ** 1.7;
              if (t > S && t < E + A) {
                let h = d.h;
                h && ((b.x = h.x), (b.z = h.z), (b.dir = f.angTo()));
                b.y = h && t > E + A - 16 ? 17 * (1 - ((t - E - A + 16) / 16) ** 1.5) : 17;
              }
            },
          };
        },
      },
      /* 糸車: まん中で、張りつめた糸がぐるぐる回る。糸といっしょに走り、向きがかわるときに気をつける */
      itoguruma: {
        ph: 3,
        w: (d, a, ph, f) => ((f.b.d.ig ?? -9e3) > f.f - 1500 ? 0 : 5),
        make: (f, b) => {
          b.d.ig = f.f;
          let A = 40,
            W = 58,
            T = 150,
            s = f.rnd() < 0.5 ? -1 : 1,
            m = 5,
            B = A + W,
            d = { A, B, E: B + T * 2, T, s, H: [], q: 0 },
            ev = [
              [2, (f) => f.emit("roar")],
              [A, (f, b) => { for (let k = 0; k < m; k++) d.H.push(f.strike({ kind: "line", f: 0, da: (k / m) * TAU + PI / m, len: 14.4, w: 0.95, delay: W, act: T * 2, sweep: s * 0.01, dmg: 18, kb: 6, look: "silk", multi: 1, quiet: k })); f.emit("spin", { big: 1 }); }],
              [B, (f) => f.emit("wheel")],
              [B + T, (f) => f.emit("wheel", { rev: 1 })],
            ];
          for (let k = 0; k < 5; k++)
            ev.push([
              B + 26 + k * 52,
              (f, b) => {
                let a = f.angTo();
                f.shoot({ kind: "silk", x: b.x + sin(a) * 2.6, z: b.z + cos(a) * 2.6, y: 1.1, y0: 2, vx: sin(a) * 7.5, vz: cos(a) * 7.5, r: 0.55, dmg: 11, life: 140, L: 140, ret: 1, i: k });
                f.emit("silk");
              },
            ]);
          return {
            dur: B + T * 2 + 84,
            rest: 30,
            d,
            ev,
            step: (f, b, t, dt) => {
              if (t < A) return void (jrRun(b, 0, 0, 13, dt), turnTo(b, f, 0.05 * dt));
              b.x *= 0.8;
              b.z *= 0.8;
              let u = (t - B) % T,
                w = t < B || t > d.E ? 0 : (t < B + T ? 1 : -1) * s * 0.56 * smooth(u / 24) * smooth((T - u) / 24);
              for (let h of d.H) h.sweep = w || 1e-4;
              d.q += (w / 60) * dt;
              d.w = w;
              b.dir += (w / 60) * dt;
            },
          };
        },
      },
    },
  };
