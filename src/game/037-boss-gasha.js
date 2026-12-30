/* 番外  がしゃどくろ — 彼岸の野の大骸
   場の外の土から上半身だけを出し、のしかかってくる。
   戦う相手は、地についた両の手・下りてきた頭・あばらの中の火。
   手と頭の位置は、体から見た [横, 高さ, 前] で持つ(横の負が右手)。 */
var GS_R = 14.7, // 体のある所(場の外)
  GS_ANG = [0, 2.09, -2.09], // もぐって出てくる三つの場所
  GS_HAND = [
    [-3.5, 0, 6],
    [3.5, 0, 6],
  ],
  GS_HEAD = [0, 6.3, 2.6],
  gsW = (b, s, f) => [b.x + sin(b.dir) * f + cos(b.dir) * s, b.z + cos(b.dir) * f - sin(b.dir) * s],
  gsL = (b, x, z) => {
    let dx0 = x - b.x,
      dz0 = z - b.z;
    return [dx0 * cos(b.dir) - dz0 * sin(b.dir), dx0 * sin(b.dir) + dz0 * cos(b.dir)];
  },
  gsPut = (b, q) => ((b.d.q = q), (b.x = sin(q) * GS_R), (b.z = cos(q) * GS_R), (b.dir = wrapAng(q + PI))),
  /** 体の向き。正面からあまり大きくは回れない */
  gsTurn = (b, f, rate) => {
    turnTo(b, f, rate);
    let m = b.d.q + PI;
    b.dir = m + clampN(wrapAng(b.dir - m), -0.75, 0.75);
  },
  gsTo = (h, to, k) => {
    for (let i = 0; i < 3; i++) h[i] += (to[i] - h[i]) * min(1, k);
  },
  /** ふだんの手: 相手のほうへ、かわるがわる這いよる */
  gsCrawl = (f, b, dt, v = 1) => {
    let D = b.d,
      [ps, pf] = gsL(b, f.p.x, f.p.z),
      c = D.st;
    if (!c) {
      let i = (D.si = 1 - (D.si || 0)),
        s = i ? 1 : -1,
        to = [clampN(ps * 0.7 + s * 2.6, i ? 0.6 : -7.5, i ? 7.5 : -0.6), 0, clampN(pf - 0.6, 4.6, 11.5)];
      c = D.st = { i, k: -0.35, fr: D.H[i].slice(), to };
    }
    c.k += (dt / 26) * v;
    let h = D.H[c.i],
      k = clampN(c.k, 0, 1),
      e = smooth(k);
    if (c.k > 0) {
      h[0] = lerp(c.fr[0], c.to[0], e);
      h[2] = lerp(c.fr[2], c.to[2], e);
      h[1] = lerp(c.fr[1], 0, e) + sin(k * PI) * 1.3;
    }
    let o = D.H[1 - c.i];
    o[1] = max(0, o[1] - 0.2 * dt);
    if (c.k >= 1) {
      D.st = null;
      let [x, z] = gsW(b, h[0], h[2]);
      hypot(c.to[0] - c.fr[0], c.to[2] - c.fr[2]) > 0.7 && f.emit("palm", { x, z, soft: 1 });
    }
  },
  gsHead = (b, to, k) => gsTo(b.d.h, to, k),
  GASHA = {
    id: "gasha",
    name: "がしゃどくろ",
    title: "彼岸の野の大骸",
    hp: 5600,
    poise: 200,
    rad: 2,
    anchor: 1,
    gap: [32, 20, 12],
    song: "gasha",
    stage: "higan",
    level: 8,
    note: "見あげるほどの骸。地についた手と、下りてきた頭を打つ。いちばん効くのは、あばらの中の火。",
    init: (f, b) => {
      gsPut(b, 0);
      b.d.H = GS_HAND.map((h) => h.slice());
      b.d.h = GS_HEAD.slice();
      b.d.sink = 0;
    },
    hurt: (f, b) => {
      let D = b.d,
        L = [],
        at = (s, fw, r, k, y) => {
          let [x, z] = gsW(b, s, fw);
          return { x, z, r, k, y };
        };
      if (b.st === "down") return [at(0, 7.2, 1.7, 1.35, 1.5), at(0, 3.4, 2, 1.1, 1.6)];
      D.h[1] < 2.6 && L.push(at(D.h[0], D.h[2], 1.55, 1.35, 1.6));
      L.push(at(0, 2.2, 2.1, 1.15, 2.6));
      for (let h of D.H) h[1] < 1.3 && L.push(at(h[0], h[2], 1.05, 0.8, 0.9));
      return L;
    },
    solid: (f, b) => {
      let [x, z] = gsW(b, 0, 1),
        L = [{ x, z, r: 2.1 }];
      if (b.st === "down") {
        let [u, v] = gsW(b, 0, 7);
        L.push({ x: u, z: v, r: 1.2 });
      } else
        for (let h of b.d.H)
          if (h[1] < 0.6) {
            let [u, v] = gsW(b, h[0], h[2]);
            L.push({ x: u, z: v, r: 0.6 });
          }
      return L;
    },
    idle: (f, b, dt) => {
      gsTurn(b, f, 0.02 * dt);
      gsCrawl(f, b, dt, 1 + 0.2 * b.phase);
      let [ps, pf] = gsL(b, f.p.x, f.p.z);
      gsHead(b, [clampN(ps * 0.25, -1.4, 1.4), GS_HEAD[1] - clampN((pf - 8) * 0.06, 0, 0.7), GS_HEAD[2] + clampN((pf - 7) * 0.2, 0, 1.6)], 0.05 * dt);
      b.d.sink *= 0.9;
    },
    roar: (f, b) => {
      for (let k = 0; k < b.phase; k++) f.strike({ kind: "ring", r0: 3, r: 32, v: 12, w: 0.8, delay: k * 34, dmg: 12, look: "oni", quiet: k });
    },
    moves: {
      /* 平手うち: 手のひらが頭の上に来て、落ちてくる。段が進むと左右つづけて */
      tataki: {
        w: () => 3,
        make: (f, b) => {
          let n = [2, 3, 4][b.phase - 1],
            D = [46, 41, 35][b.phase - 1],
            P = D + 10,
            i0 = gsL(b, f.p.x, f.p.z)[0] > 0 ? 1 : 0,
            d = { n, D, P, k: -1, i: i0 },
            ev = [];
          for (let k = 0; k < n; k++)
            ev.push(
              [
                6 + k * P,
                (f, b) => {
                  let i = (i0 + k) % 2;
                  Object.assign(d, { k, i, t0: b.t, fr: b.d.H[i].slice(), h: f.strike({ kind: "circle", on: "p", r: 2.5, delay: D, lock: 13, act: 4, dmg: 23, kb: 8 }) });
                },
              ],
              [
                6 + k * P + D,
                (f, b) => {
                  let i = d.i,
                    [s, w] = gsL(b, d.h.x, d.h.z);
                  b.d.H[i] = [s, 0, w];
                  f.emit("palm", { x: d.h.x, z: d.h.z, big: 1 });
                  k === n - 1 && b.phase >= 2 && f.strike({ kind: "ring", on: "", x: d.h.x, z: d.h.z, r0: 1.6, r: 10, v: 9, w: 0.8, delay: 6, dmg: 13, look: "oni" });
                  d.h = null;
                },
              ],
            );
          return {
            dur: 6 + n * P + 48,
            d,
            ev,
            step: (f, b, t, dt) => {
              gsTurn(b, f, 0.02 * dt);
              gsHead(b, [0, 6.6, 3], 0.06 * dt);
              if (d.k < 0 || !d.h) return;
              let c = clampN((t - d.t0) / D, 0, 1),
                [s, w] = gsL(b, d.h.x, d.h.z),
                h = b.d.H[d.i],
                e = smooth(c * 1.7);
              h[0] = lerp(d.fr[0], s, e);
              h[2] = lerp(d.fr[2], w, e);
              h[1] = c < 0.84 ? 5.6 * smooth(c / 0.5) + 0.5 * smooth((c - 0.6) / 0.24) : 6.1 * (1 - ((c - 0.84) / 0.16) ** 2);
            },
          };
        },
      },
      /* 腕なぎ: 地をはって、腕が場を払う */
      nagi: {
        w: () => 2.3,
        make: (f, b) => {
          let s = gsL(b, f.p.x, f.p.z)[0] > 0 ? 1 : -1, // その側の手で、外から内へ
            n = b.phase >= 2 ? 2 : 1,
            W = 48,
            A = 26,
            d = { s, W, A, n },
            L = { kind: "line", f: 0.5, len: 15, w: 2.1, act: A, dmg: 25, kb: 11, look: "tail", multi: 1 },
            ev = [
              [0, (f) => (f.emit("creak"), f.strike({ ...L, da: s * 1.2, delay: W, sweep: -s * 4.5 }))],
              [W, (f) => f.emit("swipe", { big: 1 })],
            ];
          n > 1 && ev.push([W + A + 10, (f) => f.strike({ ...L, da: -s * 1.2, delay: 30, sweep: s * 4.5 })], [W + A + 40, (f) => f.emit("swipe", { big: 1 })]);
          let E = n > 1 ? W + A * 2 + 40 : W + A;
          return {
            dur: E + 40,
            d: Object.assign(d, { E }),
            ev,
            step: (f, b, t, dt) => {
              let i = s > 0 ? 1 : 0,
                h = b.d.H[i],
                q = t < W ? 1.2 + 0.12 * smooth((t - 10) / 30) : t < W + A ? 1.2 - ((t - W) / A) * 2.4 : n < 2 ? -1.2 : t < W + A + 40 ? -1.2 - 0.12 * smooth((t - W - A) / 20) : t < E ? -1.2 + ((t - W - A - 40) / A) * 2.4 : 1.2;
              gsTo(h, [sin(q * s) * 12.4, t < W - 8 ? 0.9 : 0.35, 0.5 + cos(q * s) * 12.4], (t < W - 6 ? 0.13 : 0.75) * dt);
              gsHead(b, [-s * 0.6, 6, 2.2], 0.06 * dt);
            },
          };
        },
      },
      /* 噛みつき: 大きな頭が落ちてくる。頭が地にあるうちが打ちどき */
      kami: {
        w: (d, a, ph, f) => (gsL(f.b, f.p.x, f.p.z)[1] < 13.5 ? 3 : 0.5),
        make: (f, b) => {
          let n = b.phase >= 2 ? 2 : 1,
            T = [44, 88],
            d = { n, T };
          let ev = [[2, (f) => f.emit("rattle")]];
          for (let k = 0; k < n; k++) {
            let W = k ? 32 : 42;
            ev.push(
              [T[k] - W, (f) => (d.h = f.strike({ kind: "line", f: 3.4, len: 9.4, w: 3.5, delay: W, act: 6, dmg: 28, kb: 10, look: "bite" }))],
              [T[k], (f, b) => f.emit("chomp", { x: gsW(b, 0, 9.4)[0], z: gsW(b, 0, 9.4)[1] })],
            );
          }
          return {
            dur: T[n - 1] + 76,
            d,
            ev,
            step: (f, b, t) => {
              let k = n > 1 && t > T[0] + 20 ? 1 : 0,
                h = t - T[k];
              h < -14 && gsTurn(b, f, 0.05);
              h < -6 ? gsHead(b, [0, 7.4, 0.8], 0.11) : h < 3 ? gsHead(b, [0, 1.35, 9.2], 0.42) : h < (k < n - 1 ? 14 : 58) ? gsHead(b, [0, 1.3, 8.9], 0.3) : gsHead(b, GS_HEAD, 0.08);
              for (let i of [0, 1]) gsTo(b.d.H[i], [(i ? 1 : -1) * 4.4, 0, 6.4], 0.08);
            },
          };
        },
      },
      /* 骨針: 地に手をつくと、骨の針が列になって走る */
      hone: {
        w: (d) => (d > 6 ? 2.1 : 1),
        make: (f, b) => {
          let n = [2, 3, 3][b.phase - 1],
            m = [3, 3, 5][b.phase - 1],
            P = [46, 42, 38][b.phase - 1],
            d = { n, P, T: 26 },
            ev = [];
          for (let k = 0; k < n; k++)
            ev.push(
              [
                26 + k * P - 8,
                (f, b) => {
                  let c = f.angTo();
                  for (let j = 0; j < m; j++) {
                    let a = c + (j - (m - 1) / 2 + (k % 2 ? 0.5 : 0)) * 0.36;
                    f.strike({ kind: "line", on: "", x: b.x + sin(a) * 3, z: b.z + cos(a) * 3, a, len: 25, w: 1.7, delay: 44, act: 8, dmg: 20, kb: 6, look: "bone", quiet: j ? 1 : 0 });
                  }
                },
              ],
              [26 + k * P + 30, (f, b) => f.emit("palm", { x: gsW(b, ...((h) => [h[0], h[2]])(b.d.H[k % 2]))[0], z: gsW(b, ...((h) => [h[0], h[2]])(b.d.H[k % 2]))[1] })],
            );
          return {
            dur: 26 + n * P + 46,
            d,
            ev,
            step: (f, b, t, dt) => {
              gsTurn(b, f, 0.015 * dt);
              gsHead(b, [0, 5.9, 3.2], 0.07 * dt);
              for (let i of [0, 1]) {
                let q = (t - 26 - 30 + 24) / P,
                  k = floor(q),
                  c = (q - k) * P,
                  up = k >= 0 && k < n && k % 2 === i && c < 24 ? sin((c / 24) * PI) * 2.6 : 0;
                gsTo(b.d.H[i], [(i ? 1 : -1) * 3.9, up, 6.2], 0.3 * dt);
              }
            },
          };
        },
      },
      /* 鬼火: 口から吐いた火が、ふらふらと追ってくる。打ちかえせる */
      onibi: {
        w: (d) => (d > 5 ? 2 : 0.9),
        make: (f, b) => {
          let n = [5, 7, 9][b.phase - 1],
            ev = [[4, (f) => f.emit("rattle")]];
          for (let k = 0; k < n; k++)
            ev.push([
              34 + k * 9,
              (f, b) => {
                let a = b.dir + (k - (n - 1) / 2) * (1.7 / n) * (k % 2 ? 1 : -1),
                  [x, z] = gsW(b, b.d.h[0], b.d.h[2] + 1.4);
                f.shoot({ kind: "oni", x, z, y: 1.1, y0: b.d.h[1] - 0.6, vx: sin(a) * 6.4, vz: cos(a) * 6.4, r: 0.5, dmg: 14, life: 300, home: 1, turn: 0.028, ret: 1, i: k, quiet: k % 2 });
                f.emit("spit", { quiet: k % 2 });
              },
            ]);
          return { dur: 34 + n * 9 + 46, rest: 20, d: { E: 34 + n * 9 }, ev, step: (f, b, t, dt) => (gsTurn(b, f, 0.02 * dt), gsHead(b, t < 34 + n * 9 ? [0, 5.4, 4.2] : GS_HEAD, 0.08 * dt), gsCrawl(f, b, dt, 0.6)) };
        },
      },
      /* 両手ばさみ: 左右から手がはさむ。はさんだ衝撃が横へ走る */
      hasami: {
        w: () => 2,
        make: (f, b) => {
          let d = { W: 54, h: null };
          return {
            dur: 54 + 54,
            d,
            ev: [
              [0, (f) => ((d.h = f.strike({ kind: "circle", on: "p", r: 2.6, delay: 54, lock: 14, act: 4, dmg: 26, kb: 8 })), f.emit("creak"))],
              [36, (f, b) => f.strike({ kind: "line", on: "", x: d.h.x - cos(b.dir) * 11, z: d.h.z + sin(b.dir) * 11, a: atan2(cos(b.dir), -sin(b.dir)), len: 22, w: 1.7, delay: 18, act: 5, dmg: 18, kb: 6, look: "crack" })],
              [54, (f) => f.emit("clap", { x: d.h.x, z: d.h.z, a: b.dir })],
            ],
            step: (f, b, t, dt) => {
              gsTurn(b, f, (t < 34 ? 0.02 : 0) * dt);
              gsHead(b, [0, 6.8, 2.6], 0.06 * dt);
              let [s, w] = gsL(b, d.h.x, d.h.z),
                g = t < 44 ? 5.2 : t < 54 ? lerp(5.2, 0.75, ((t - 44) / 10) ** 2) : t < 84 ? 0.75 : 3;
              for (let i of [0, 1]) gsTo(b.d.H[i], [s + (i ? g : -g), t < 84 ? (t < 44 ? 1.6 : 0.7) : 0, w], (t < 43 ? 0.14 : t < 84 ? 0.9 : 0.12) * dt);
            },
          };
        },
      },
      /* ふところ払い: あごの下に長くいると、両腕でかきだす */
      kakae: {
        w: (d) => (d < 6 ? 4.5 : 0),
        make: () => ({
          dur: 96,
          d: {},
          ev: [
            [0, (f) => (f.emit("creak"), f.strike({ kind: "circle", f: 1.5, r: 6.2, delay: 42, act: 5, dmg: 22, kb: 17, look: "claw" }))],
            [42, (f) => f.emit("swipe", { big: 1 })],
          ],
          step: (f, b, t, dt) => {
            gsHead(b, t < 38 ? [0, 6.9, 1.6] : [0, 5.4, 3.4], 0.1 * dt);
            for (let i of [0, 1]) {
              let s = i ? 1 : -1;
              gsTo(b.d.H[i], t < 35 ? [s * 6.6, 1.4, 1.6] : t < 50 ? [-s * 0.8, 0.5, 7.2] : [s * 3.4, 0, 6], (t < 35 ? 0.12 : t < 50 ? 0.34 : 0.1) * dt);
            }
          },
        }),
      },
      /* 土もぐり: 土に沈み、亡者の手が足をつかむ。べつの所から出てくる */
      moguri: {
        ph: 2,
        w: (d, a, ph, f) => ((f.b.d.mg ?? -9e3) > f.f - 1100 ? 0 : 3),
        make: (f, b) => {
          b.d.mg = f.f;
          let n = b.phase >= 3 ? 11 : 8,
            P = b.phase >= 3 ? 13 : 15,
            S = 46,
            E = S + 10 + n * P + 14,
            q = GS_ANG[(GS_ANG.findIndex((v) => abs(wrapAng(v - b.d.q)) < 0.1) + 1 + ((f.rnd() * 2) | 0)) % 3],
            d = { S, E, U: E + 52 },
            ev = [
              [2, (f) => f.emit("rattle")],
              [8, (f) => f.emit("dig")],
              [S, (f, b) => (b.gone = !0)],
              [E, (f, b) => (gsPut(b, q), f.emit("dig", { up: 1 }), f.strike({ kind: "circle", r: 7.4, delay: 52, act: 5, dmg: 24, kb: 12 }))],
              [
                E + 34,
                (f, b) => {
                  b.gone = !1;
                  b.d.H = GS_HAND.map((h) => [h[0], 0.5, 4]);
                  b.d.h = [0, 2.7, 2];
                },
              ],
              [E + 52, (f) => (f.emit("roar"), f.emit("palm", { x: gsW(b, 0, 5)[0], z: gsW(b, 0, 5)[1], big: 1 }))],
            ];
          for (let k = 0; k < n; k++) ev.push([S + 10 + k * P, (f) => f.strike({ kind: "circle", on: "p", r: 1.35, delay: 40, lock: 24, act: 6, dmg: 15, kb: 4, look: "grab", quiet: k % 2 })]);
          return {
            dur: E + 96,
            d,
            ev,
            step: (f, b, t, dt) => {
              b.d.sink = t < S ? smooth((t - 8) / (S - 10)) : t < E + 34 ? 1 : 1 - smooth((t - E - 34) / 20);
              t < S && [0, 1].forEach((i) => gsTo(b.d.H[i], [(i ? 1 : -1) * 2.6, 0.4, 3.2], 0.09 * dt));
              t < S && gsHead(b, [0, 3.6, 1.6], 0.07 * dt);
              t > E + 34 && (gsHead(b, [0, 7, 1.6], 0.14 * dt), [0, 1].forEach((i) => gsTo(b.d.H[i], GS_HAND[i], 0.14 * dt)));
            },
          };
        },
      },
      /* 冥府の息: 大きく息を吸い、場いちめんを焼く。あごの下だけが安全 */
      ibuki: {
        ph: 3,
        w: (d, a, ph, f) => ((f.b.d.ib ?? -9e3) > f.f - 1500 ? 0 : 4),
        make: (f, b) => {
          b.d.ib = f.f;
          let A = 24,
            B = A + 196;
          return {
            dur: B + 96,
            rest: 30,
            d: { A, B, E: B + 44 },
            ev: [
              [2, (f) => f.emit("roar")],
              [A, (f) => (f.emit("inhale", { oni: 1 }), f.strike({ kind: "sector", r0: 7.6, r: 32, h: PI, delay: B - A, act: 12, dmg: 40, kb: 9, look: "breath" }))],
              [A + 90, (f) => f.emit("inhale", { oni: 1 })],
              [B, (f) => f.emit("gouka", { oni: 1 })],
            ],
            step: (f, b, t, dt) => {
              gsHead(b, t < A ? [0, 6.2, 2] : t < B - 10 ? [0, 7.2, 1.2] : t < B + 44 ? [0, 5.2, 4.6] : GS_HEAD, (t > B - 10 && t < B ? 0.3 : 0.07) * dt);
              for (let i of [0, 1]) gsTo(b.d.H[i], [(i ? 1 : -1) * 5.2, 0, 5.4], 0.09 * dt);
              if (t > A + 60 && t < B) {
                let x = f.p.x - b.x,
                  z = f.p.z - b.z,
                  r = hypot(x, z) || 1;
                r > 7 && windPush(f, (x / r) * 1.1, (z / r) * 1.1, dt);
              }
            },
          };
        },
      },
    },
  };
