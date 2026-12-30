var Nd = [2.9, 0, 3.9],
  nr = (i, t, e, n, s) => {
    let r = i.d.h;
    ((r[0] += (t - r[0]) * s), (r[1] += (e - r[1]) * s), (r[2] += (n - r[2]) * s));
  },
  xx = (i) => {
    let t = i.d.h;
    return [i.x + sin(i.dir) * t[0] + cos(i.dir) * t[1], i.z + cos(i.dir) * t[0] - sin(i.dir) * t[1]];
  },
  RYU = {
    id: "ryu",
    name: "雷龍",
    title: "嵐の主",
    hp: 3900,
    poise: 165,
    rad: 2.2,
    gap: [46, 36, 28],
    song: "ryu",
    stage: "kumo",
    level: 7,
    note: "頭が下りてきたら打ちどき。雷の玉は、杖で打ちかえせる。大嵐が来たら、光る輪の中へ。",
    init: (i, t) => {
      ((t.d.h = Nd.slice()), (t.z = 4));
    },
    hurt: (i, t) => {
      let [e, n] = xx(t),
        s = [{ x: t.x, z: t.z, r: 1.9, k: 0.8, y: 1.6 }];
      return ((t.d.h[2] < 2.3 || t.st === "down") && s.unshift({ x: e, z: n, r: 1.15, k: 1.35, y: t.d.h[2] + 0.3 }), s);
    },
    solid: (i, t) => [{ x: t.x, z: t.z, r: 1.7 }],
    idle: (i, t, e) => {
      (stalk(i, t, e, { near: 4, far: 6, v: 3.2, side: 1.6, rate: 0.045 }), nr(t, ...Nd, 0.08 * e));
    },
    roar: (i) => {
      for (let t = 0; t < 3; t++) i.strike({ kind: "ring", r0: 2, r: 16, v: 10, w: 0.8, delay: t * 26, dmg: 13, look: "bolt", quiet: 1 });
    },
    moves: {
      kami: {
        w: (i, t) => (i < 9 ? 3 : 0.8),
        make: (i, t) => {
          let e = t.phase,
            n = [48, 98, 140],
            s = [],
            r = { n: e, T: n };
          for (let o = 0; o < e; o++) {
            let a = o ? (o === 1 ? 34 : 28) : 46;
            s.push(
              [n[o] - a, (u) => u.strike({ kind: "line", f: 1.5, len: 7.6, w: 2.4, delay: a, act: 6, dmg: 25, kb: 9, look: "bite" })],
              [n[o] - 14, (u) => u.emit("hiss")],
              [n[o], (u) => u.emit("bite")],
            );
          }
          return {
            dur: n[e - 1] + 66,
            d: r,
            ev: s,
            step: (o, a, u, l) => {
              let c = 0;
              for (; c < e - 1 && u > n[c] + 16;) c++;
              let h = u - n[c];
              (h < -12 && turnTo(a, o, 0.075 * l),
                h < 0
                  ? nr(a, 0.9, 0, 4.4, 0.12 * l)
                  : h < 6
                    ? nr(a, 7.2, 0, 0.75, 0.5 * l)
                    : c === e - 1 && h < 50
                      ? nr(a, 7, 0, 0.7, 0.3 * l)
                      : nr(a, ...Nd, 0.1 * l));
            },
          };
        },
      },
      tsume: {
        w: (i) => (i < 6.4 ? 2.6 : 0.2),
        make: (i, t) => {
          let e = t.phase >= 2;
          return {
            dur: e ? 128 : 100,
            d: { three: e },
            ev: [
              [0, (n) => n.strike({ kind: "sector", r: 6, h: 1.2, da: -0.35, delay: 36, dmg: 20, look: "claw" })],
              [
                36,
                (n) => {
                  (n.emit("swipe"), n.strike({ kind: "sector", r: 6, h: 1.2, da: 0.35, delay: 27, dmg: 20, look: "claw" }));
                },
              ],
              [
                63,
                (n) => {
                  (n.emit("swipe"), e && n.strike({ kind: "circle", f: 3, r: 3.6, delay: 33, dmg: 26, kb: 9 }));
                },
              ],
              ...(e
                ? [
                    [
                      96,
                      (n) => {
                        n.emit("slam");
                      },
                    ],
                  ]
                : []),
            ],
            step: (n, s, r, o) => {
              ((r < 26 || (r > 40 && r < 54)) && turnTo(s, n, 0.06 * o), nr(s, 2.4, 0, r > 60 && e ? 1.6 : 2.2, 0.1 * o));
            },
          };
        },
      },
      rakurai: {
        w: (i) => 1.9,
        make: (i, t) => {
          let e = [6, 8, 10][t.phase - 1],
            n = [[14, (s) => s.emit("roar")]];
          for (let s = 0; s < e; s++) {
            let r = s === e - 1;
            n.push([
              26 + s * (t.phase >= 3 ? 14 : 17),
              (o) =>
                o.strike({
                  kind: "circle",
                  on: "p",
                  r: r ? 3.2 : 1.8,
                  delay: r ? 60 : 42,
                  lock: r ? 26 : 32,
                  act: 5,
                  dmg: r ? 28 : 20,
                  kb: 5,
                  look: "bolt",
                  mv: null,
                }),
            ]);
          }
          return {
            dur: 40 + e * 12,
            rest: 18,
            ev: n,
            step: (s, r, o, a) => {
              (turnTo(r, s, 0.03 * a), nr(r, 1, 0, 5, 0.08 * a));
            },
          };
        },
      },
      ibuki: {
        w: (i) => (i > 4 ? 2.1 : 0.7),
        make: (i, t) => {
          let e = i.rnd() < 0.5 ? 1 : -1,
            n = t.phase >= 2;
          return {
            dur: n ? 222 : 156,
            d: { s: e, two: n },
            ev: [
              [0, (s) => s.emit("inhale")],
              [
                4,
                (s) =>
                  s.strike({
                    kind: "line",
                    f: 2.4,
                    len: 26,
                    w: 1.5,
                    da: -e * 1.35,
                    delay: 50,
                    act: 62,
                    sweep: e * 2.65,
                    dmg: 20,
                    kb: 6,
                    look: "beam",
                    multi: 1,
                  }),
              ],
              [54, (s) => s.emit("beam")],
              ...(n
                ? [
                    [
                      120,
                      (s) =>
                        s.strike({
                          kind: "line",
                          f: 2.4,
                          len: 26,
                          w: 1.5,
                          da: e * 1.35,
                          delay: 30,
                          act: 42,
                          sweep: -e * 3.1,
                          dmg: 20,
                          kb: 6,
                          look: "beam",
                          multi: 1,
                        }),
                    ],
                    [150, (s) => s.emit("beam")],
                  ]
                : []),
            ],
            step: (s, r, o, a) => {
              (o < 40 && turnTo(r, s, 0.05 * a), nr(r, 2.4, 0, 1.4, 0.1 * a));
            },
          };
        },
      },
      o: {
        w: (i) => (i < 9 ? 2.2 : 0.6),
        make: (i, t) => {
          let e = i.rnd() < 0.5 ? 1 : -1,
            n = t.phase >= 3;
          return {
            dur: n ? 150 : 104,
            d: { s: e, two: n },
            ev: [
              [
                0,
                (s) =>
                  s.strike({
                    kind: "line",
                    f: 0,
                    len: 9.2,
                    w: 1.7,
                    da: -e * 2.1,
                    delay: 42,
                    act: 26,
                    sweep: e * 9.7,
                    dmg: 21,
                    kb: 10,
                    look: "tail",
                    multi: 1,
                  }),
              ],
              [42, (s) => s.emit("swipe", { big: 1 })],
              ...(n
                ? [
                    [
                      74,
                      (s) =>
                        s.strike({
                          kind: "line",
                          f: 0,
                          len: 9.2,
                          w: 1.7,
                          da: e * 2.1,
                          delay: 28,
                          act: 26,
                          sweep: -e * 9.7,
                          dmg: 21,
                          kb: 10,
                          look: "tail",
                          multi: 1,
                        }),
                    ],
                    [102, (s) => s.emit("swipe", { big: 1 })],
                  ]
                : []),
            ],
            step: (s, r, o, a) => {
              (o < 26 && turnTo(r, s, 0.05 * a), nr(r, 1.4, -e * 0.8, 3.8, 0.08 * a));
            },
          };
        },
      },
      tenshou: {
        w: (i, t, e) => 1.7,
        make: (i, t) => {
          let e = t.phase + 2,
            n = [60, 54, 48][t.phase - 1],
            s = { n: e, P: n, k: -1, L: [] },
            r = [
              [6, (a) => a.emit("roar")],
              [
                30,
                (a, u) => {
                  ((u.gone = !0), (s.up = !0), (u.free = !0), a.emit("leap"));
                },
              ],
            ];
          for (let a = 0; a < e; a++) {
            let u = 66 + a * n;
            r.push(
              [
                u,
                (l, c) => {
                  let h = (s.a = (s.a ?? l.rnd() * 6.28) + 2 + l.rnd() * 0.9),
                    f = l.p.x - sin(h) * 17,
                    p = l.p.z - cos(h) * 17;
                  (s.L.push([f, p, h]),
                    l.strike({
                      kind: "line",
                      on: "",
                      x: f,
                      z: p,
                      a: h,
                      len: 34,
                      w: 3,
                      delay: 50,
                      act: 26,
                      dmg: 21,
                      kb: 10,
                      look: "dive",
                      push: void 0,
                    }));
                },
              ],
              [
                u + 50,
                (l, c) => {
                  ((s.k = a), (s.t0 = c.t), l.emit("dive"));
                },
              ],
            );
          }
          let o = 66 + (e - 1) * n + 50;
          return (
            r.push(
              [
                o + 34,
                (a, u) => {
                  ((s.k = -1), (s.up = !1), (s.land = !0));
                  let l = a.rnd() * 6.28;
                  ((u.x = sin(l) * 5), (u.z = cos(l) * 5), (u.dir = a.angTo()), (u.free = !1));
                },
              ],
              [
                o + 60,
                (a, u) => {
                  u.gone = !1;
                },
              ],
            ),
            {
              dur: o + 78,
              d: s,
              ev: r,
              step: (a, u, l, c) => {
                if (s.k >= 0) {
                  let [h, f, p] = s.L[s.k],
                    d = (l - s.t0) / 26;
                  ((u.x = h + sin(p) * d * 34), (u.z = f + cos(p) * d * 34), (u.dir = p));
                }
                s.land && nr(u, ...Nd, 0.06 * c);
              },
            }
          );
        },
      },
      raigyoku: {
        w: (i) => (i > 4 ? 2 : 0.8),
        make: (i, t) => {
          let e = [3, 4, 5][t.phase - 1],
            n = [[8, (s) => s.emit("inhale")]];
          for (let s = 0; s < e; s++)
            n.push([
              40 + s * 13,
              (r, o) => {
                let [a, u] = xx(o),
                  l = o.dir + (s - (e - 1) / 2) * 0.62;
                (r.shoot({ kind: "orb", x: a, z: u, vx: sin(l) * 5.2, vz: cos(l) * 5.2, home: 1, turn: 0.024, r: 0.6, dmg: 16, life: 380, ret: 1 }),
                  r.emit("orb"));
              },
            ]);
          return {
            dur: 62 + e * 13,
            ev: n,
            rest: 40,
            step: (s, r, o, a) => {
              (turnTo(r, s, 0.04 * a), nr(r, 2.6, 0, 1.9, 0.1 * a));
            },
          };
        },
      },
      arashi: {
        ph: 2,
        w: (i, t, e, n) => ((n.b.d.ar || 0) > n.f - 1500 ? 0 : e >= 3 ? 2.6 : 1.4),
        make: (i, t) => {
          t.d.ar = i.f;
          let e = t.phase >= 3 ? 3 : 2,
            n = [[6, (a) => a.emit("roar")]],
            s = { n: e },
            r = i.p.x,
            o = i.p.z;
          for (let a = 0; a < e; a++) {
            let u = a ? 88 : 118,
              l = a ? 142 + (a - 1) * 92 + 4 : 24;
            n.push([
              l,
              (c) => {
                let h = atan2(r, o) + 1.4 + c.rnd() * 3,
                  f = 3.5 + c.rnd() * 5,
                  p = [sin(h) * f, cos(h) * f, 1.9];
                for (let d = 0; d < 20 && hypot(p[0] - c.p.x, p[1] - c.p.z) > 8.4; d++)
                  ((p[0] += (c.p.x - p[0]) * 0.1), (p[1] += (c.p.z - p[1]) * 0.1));
                ((r = p[0]),
                  (o = p[1]),
                  c.strike({ kind: "safe", on: "", x: 0, z: 0, safe: [p], delay: u, act: 6, dmg: 38, kb: 3, look: "storm" }),
                  c.emit("storm"));
              },
            ]);
          }
          return {
            dur: 142 + (e - 1) * 92 + 40,
            d: s,
            ev: n,
            step: (a, u, l, c) => {
              ((u.x *= 1 - 0.02 * c), (u.z *= 1 - 0.02 * c), turnTo(u, a, 0.03 * c), nr(u, 0.6, 0, 6.2, 0.05 * c));
            },
          };
        },
      },
    },
  };
