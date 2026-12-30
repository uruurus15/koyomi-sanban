var zd = 1.95,
  USHI = {
    id: "ushi",
    name: "牛鬼",
    title: "磯の大妖",
    hp: 3900,
    poise: 150,
    rad: zd,
    gap: [48, 36, 26],
    song: "ushi",
    stage: "iso",
    level: 4,
    note: "重い腕と角でおそってくる。振りおろしのあと、地を走る波にも気をつけて。",
    hurt: (i, t) => [
      { x: t.x, z: t.z, r: zd, k: 1, y: 1.7 },
      { x: t.x + sin(t.dir) * 2.1, z: t.z + cos(t.dir) * 2.1, r: 1, k: 1.15, y: 1.9 },
    ],
    solid: (i, t) => [
      { x: t.x, z: t.z, r: zd },
      { x: t.x + sin(t.dir) * 1.6, z: t.z + cos(t.dir) * 1.6, r: 1.1 },
    ],
    idle: (i, t, e) => stalk(i, t, e, { near: 3.2, far: 4.6, v: 3.4, side: 0.9, rate: 0.04 }),
    roar: (i, t) => {
      i.strike({ kind: "ring", r0: 2, r: 15, v: 10, w: 0.9, delay: 0, dmg: 12, look: "wave" });
    },
    moves: {
      nagi: {
        w: (i, t) => (i < 6 && abs(t) < 1.6 ? 3 : 0.3),
        make: (i, t) => {
          let e = t.phase >= 2 && i.rnd() < 0.65,
            n = i.rnd() < 0.4 ? 18 : 0;
          return {
            dur: e ? 152 + n : 96,
            step: (s, r, o, a) => {
              (o < 32
                ? turnTo(r, s, 0.06 * a)
                : o > 46 && o < 62
                  ? (turnTo(r, s, 0.05 * a), advance(r, 5, a))
                  : e && o > 76 && o < 104 + n && turnTo(r, s, 0.05 * a),
                o > 34 && o < 42 && advance(r, 7, a));
            },
            d: { three: e, late: n },
            ev: [
              [
                0,
                (s) => {
                  (s.strike({ kind: "sector", r: 5, h: 1.25, da: -0.2, delay: 40, dmg: 20, kb: 7, look: "claw" }), s.emit("grunt"));
                },
              ],
              [
                40,
                (s) => {
                  (s.strike({ kind: "sector", r: 5, h: 1.25, da: 0.2, delay: 28, dmg: 20, kb: 7, look: "claw" }), s.emit("swipe"));
                },
              ],
              [68, (s) => s.emit("swipe")],
              ...(e
                ? [
                    [72, (s) => s.strike({ kind: "circle", f: 3.2, r: 2.6, delay: 40 + n, dmg: 28, kb: 9 })],
                    [
                      112 + n,
                      (s) => {
                        (s.emit("slam"),
                          s.strike({
                            kind: "ring",
                            f: 3.2,
                            on: "",
                            x: s.b.x + sin(s.b.dir) * 3.2,
                            z: s.b.z + cos(s.b.dir) * 3.2,
                            r0: 1.5,
                            r: 14,
                            v: 9.5,
                            w: 0.8,
                            delay: 0,
                            dmg: 14,
                            look: "wave",
                          }));
                      },
                    ],
                  ]
                : []),
            ],
          };
        },
      },
      tataki: {
        w: (i) => (i < 7 ? 2 : 0.8),
        make: (i, t) => {
          let e = t.phase >= 3 ? 2 : 1,
            n = [];
          for (let s = 0; s < e; s++) {
            let r = s * 46;
            n.push(
              [r + (s ? 0 : 6), (o) => o.strike({ kind: "circle", f: 3.2, r: 2.9, delay: 46, dmg: 30, kb: 9 })],
              [
                52 + r - (s ? 6 : 0),
                (o) => {
                  (o.emit("slam"),
                    o.strike({
                      kind: "ring",
                      on: "",
                      x: o.b.x + sin(o.b.dir) * 3.2,
                      z: o.b.z + cos(o.b.dir) * 3.2,
                      r0: 1.5,
                      r: 15,
                      v: 9,
                      w: 0.85,
                      delay: 0,
                      dmg: 16,
                      look: "wave",
                    }));
                },
              ],
            );
          }
          return {
            dur: 100 + (e - 1) * 40,
            d: { n: e },
            ev: n,
            step: (s, r, o, a) => {
              (o < 40 || (e > 1 && o > 56 && o < 84)) && (turnTo(r, s, 0.05 * a), s.dist() > 4 && o < 40 && advance(r, 4, a));
            },
          };
        },
      },
      tsuno: {
        w: (i, t) => (i < 5.2 && abs(t) < 0.7 ? 2.4 : 0),
        make: () => ({
          dur: 62,
          step: (i, t, e, n) => {
            (e < 14 && turnTo(t, i, 0.09 * n), e > 22 && e < 31 && advance(t, 13, n));
          },
          ev: [
            [0, (i) => i.strike({ kind: "line", f: 0.6, len: 5.6, w: 2.3, delay: 25, act: 6, dmg: 18, kb: 8, follow: 1 })],
            [24, (i) => i.emit("swipe")],
          ],
        }),
      },
      tosshin: {
        w: (i) => (i > 6.5 ? 3.5 : 0.7),
        make: (i, t) => {
          let e = t.phase >= 3 ? 3 : t.phase === 2 ? 2 : 1,
            n = { n: e, k: 0, run: !1, w0: 58 };
          return {
            dur: 9999,
            d: n,
            ev: [
              [
                0,
                (s) => {
                  ((n.h = s.strike({ kind: "line", f: 1, len: 27, w: 3.1, delay: 58, act: 0, dmg: 0, look: "dash" })), s.emit("scrape"));
                },
              ],
            ],
            step: (s, r, o, a) => {
              if (((n.s = (n.s ?? 0) + a), n.stun)) {
                n.s > 100 && s.endMove();
                return;
              }
              if (!n.run) {
                (n.s < n.w0 - 14 && turnTo(r, s, 0.075 * a),
                  n.s >= n.w0 &&
                    ((n.run = !0),
                    (n.s = 0),
                    s.emit("charge"),
                    s.strike({ kind: "circle", f: 1.2, r: 2, delay: 0, act: 200, dmg: 26, kb: 11, follow: 1, look: "none", push: r.dir })));
                return;
              }
              (advance(r, 19, a),
                hypot(r.x, r.z) > 13.5 - zd - 0.15 &&
                  n.s > 8 &&
                  ((s.haz = s.haz.filter((u) => u.mv !== r.mv)),
                  n.k++,
                  (n.run = !1),
                  (n.s = 0),
                  s.emit("crash", { x: r.x + sin(r.dir) * 2, z: r.z + cos(r.dir) * 2 }),
                  n.k >= e
                    ? ((n.stun = !0), (r.poise = Math.min(r.poiseMax - 1, r.poise + 30)), s.emit("dizzy"))
                    : ((n.w0 = 40),
                      (r.dir = s.angTo()),
                      (n.h = s.strike({ kind: "line", f: 1, len: 27, w: 3.1, delay: 40, act: 0, dmg: 0, look: "dash" })))));
            },
          };
        },
      },
      tobi: {
        w: (i) => (i > 4.5 ? 2.2 : 0.8),
        make: (i, t) => {
          let e = t.phase >= 3 ? 3 : 1,
            n = { k: 0, n: e },
            s = 96,
            r = [];
          for (let o = 0; o < e; o++) {
            let a = o ? 34 + o * (s - 34) : 0;
            r.push(
              [
                a + (o ? 0 : 34),
                (u, l) => {
                  ((n.t0 = l.t),
                    (n.fx = l.x),
                    (n.fz = l.z),
                    (n.up = !0),
                    (l.air = !0),
                    (n.h = u.strike({ kind: "circle", on: "p", r: 3.1, delay: 58, lock: 22, dmg: 32, kb: 10 })),
                    u.emit("leap"));
                },
              ],
              [
                a + (o ? 58 : 92),
                (u, l) => {
                  ((n.up = !1),
                    (l.y = 0),
                    (l.air = !1),
                    (l.x = n.h.x),
                    (l.z = n.h.z),
                    u.emit("slam", { big: 1 }),
                    l.phase >= 2 &&
                      u.strike({ kind: "ring", on: "", x: l.x, z: l.z, r0: 2, r: 15, v: 10, w: 0.85, delay: 0, dmg: 15, look: "wave" }));
                },
              ],
            );
          }
          return {
            dur: 34 + e * 62 + 36,
            d: n,
            ev: r,
            step: (o, a, u, l) => {
              if (!n.up) {
                turnTo(a, o, 0.05 * l);
                return;
              }
              let c = clampN((u - n.t0) / 58, 0, 1);
              ((a.x = n.fx + (n.h.x - n.fx) * c),
                (a.z = n.fz + (n.h.z - n.fz) * c),
                (a.y = sin(c * PI) * 7),
                (a.dir += wrapAng(atan2(n.h.x - n.fx, n.h.z - n.fz) - a.dir) * 0.1));
            },
          };
        },
      },
      ushiro: {
        w: (i, t) => (i < 5 && abs(t) > 1.7 ? 6 : 0),
        make: () => ({
          dur: 64,
          ev: [
            [0, (i) => i.strike({ kind: "sector", r: 4.8, h: 1.15, da: PI, delay: 28, dmg: 20, kb: 10, look: "claw" })],
            [28, (i) => i.emit("swipe")],
          ],
        }),
      },
      shio: {
        ph: 1,
        w: (i) => (i > 3.5 ? 1.8 : 0.4),
        make: (i, t) => {
          let e = i.rnd() < 0.5 ? 1 : -1,
            n = t.phase >= 3;
          return {
            dur: n ? 210 : 142,
            d: { s: e, twice: n },
            ev: [
              [
                4,
                (s) => {
                  s.strike({
                    kind: "line",
                    f: 1.6,
                    len: 16,
                    w: 1.7,
                    da: -e * 1.05,
                    delay: 46,
                    act: 58,
                    sweep: e * 2.15,
                    dmg: 20,
                    kb: 6,
                    look: "water",
                    multi: 1,
                  });
                },
              ],
              [50, (s) => s.emit("water")],
              ...(n
                ? [
                    [
                      112,
                      (s) =>
                        s.strike({
                          kind: "line",
                          f: 1.6,
                          len: 16,
                          w: 1.7,
                          da: e * 1.05,
                          delay: 24,
                          act: 44,
                          sweep: -e * 2.8,
                          dmg: 20,
                          kb: 6,
                          look: "water",
                          multi: 1,
                        }),
                    ],
                    [136, (s) => s.emit("water")],
                  ]
                : []),
            ],
            step: (s, r, o, a) => {
              o < 34 && turnTo(r, s, 0.06 * a);
            },
          };
        },
      },
      jishin: {
        ph: 2,
        w: (i, t, e) => (e >= 3 ? 1.7 : 1.1),
        make: (i, t) => {
          let e = t.phase >= 3 ? [44, 76, 100, 146, 164] : [44, 80, 122],
            n = [];
          return (
            e.forEach((s, r) =>
              n.push([
                s,
                (o) => {
                  (o.emit("slam", { i: r }), o.strike({ kind: "ring", r0: 1.6, r: 15, v: 10.5, w: 0.75, delay: 0, dmg: 14, look: "wave" }));
                },
              ]),
            ),
            { dur: e[e.length - 1] + 54, d: { T: e }, ev: n }
          );
        },
      },
      shiobashira: {
        ph: 2,
        w: () => 1.2,
        make: (i, t) => {
          let e = t.phase >= 3 ? 9 : 6,
            n = [[30, (s) => s.emit("roar")]];
          for (let s = 0; s < e; s++)
            n.push([
              34 + s * 15,
              (r) =>
                r.strike({
                  kind: "circle",
                  on: "p",
                  r: s === e - 1 ? 2.9 : 1.75,
                  delay: s === e - 1 ? 62 : 44,
                  lock: s === e - 1 ? 30 : 36,
                  act: 10,
                  dmg: 19,
                  kb: 4,
                  look: "pillar",
                  mv: null,
                }),
            ]);
          return { dur: 60 + e * 9, rest: 16, ev: n };
        },
      },
    },
  };
