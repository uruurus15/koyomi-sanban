var XS = (i, t, e) => atan2(i.p.x - t, i.p.z - e),
  MUSHA = {
    id: "musha",
    name: "朧武者",
    title: "月夜の亡霊",
    hp: 4100,
    poise: 140,
    rad: 1,
    gap: [42, 30, 20],
    song: "musha",
    stage: "susuki",
    level: 5,
    note: "大太刀の居合が速い。刃が光ったら避ける。青く構えているときに、杖で打ってはいけない。",
    hurt: (i, t) => [{ x: t.x, z: t.z, r: 0.95, k: 1, y: 1.9 }],
    solid: (i, t) => [{ x: t.x, z: t.z, r: 0.85 }],
    idle: (i, t, e) => stalk(i, t, e, { near: 3, far: 4.6, v: 3.8, side: 1.9, rate: 0.07 }),
    roar: (i, t) => {
      i.strike({ kind: "ring", r0: 1, r: 15, v: 11, w: 0.8, delay: 0, dmg: 12, look: "ghost" });
    },
    moves: {
      kesa: {
        w: (i) => (i < 5.5 ? 3.2 : 0.4),
        make: (i, t) => {
          let e = i.rnd() < 0.5 ? 26 : 0,
            n = 88 + e;
          return {
            dur: n + 48,
            d: { q: e, c: n },
            step: (s, r, o, a) => {
              ((o < 28 || (o > 40 && o < 56) || (o > 64 && o < n - 12)) && turnTo(r, s, 0.09 * a),
                ((o > 26 && o < 36) || (o > 52 && o < 62)) && advance(r, 9, a),
                o > n && o < n + 9 && advance(r, 26, a));
            },
            ev: [
              [0, (s) => s.strike({ kind: "sector", r: 4.4, h: 1.15, delay: 34, dmg: 18, look: "blade" })],
              [
                34,
                (s) => {
                  (s.emit("blade"), s.strike({ kind: "sector", r: 4.4, h: 1.15, delay: 26, dmg: 18, look: "blade" }));
                },
              ],
              [60, (s) => s.emit("blade")],
              [n - 32, (s) => s.strike({ kind: "line", len: 7.4, w: 1.5, delay: 32, act: 6, dmg: 24, kb: 9, look: "blade" })],
              [n - 10, (s) => s.emit("glint")],
              [n, (s) => s.emit("blade", { big: 1 })],
            ],
          };
        },
      },
      iai: {
        w: (i) => (i > 4 ? 3.2 : 1.1),
        make: (i, t) => {
          let e = t.phase,
            n = [54, 92, 126],
            s = [],
            r = { n: e, T: n, k: -1 };
          for (let o = 0; o < e; o++) {
            let a = o ? (o === 1 ? 26 : 22) : 46;
            s.push(
              [
                n[o] - a,
                (u, l) => {
                  ((r.arm = o),
                    (r.tr = !0),
                    (l.dir = o ? u.angTo() : l.dir),
                    (r.h = u.strike({ kind: "line", len: 13, w: 1.7, delay: a, act: 5, dmg: 28, kb: 5, look: "iai" })));
                },
              ],
              [
                n[o] - 13,
                (u) => {
                  ((r.tr = !1), u.emit("glint", { big: 1 }));
                },
              ],
              [
                n[o],
                (u, l) => {
                  ((r.k = o), (r.x0 = l.x), (r.z0 = l.z));
                  let c = 12.4,
                    h = l.x + sin(l.dir) * c,
                    f = l.z + cos(l.dir) * c,
                    p = 13.5 - 1.1,
                    d = hypot(h, f),
                    v = 1;
                  if (d > p) {
                    let m = c * c,
                      g = 2 * (l.x * sin(l.dir) + l.z * cos(l.dir)) * c,
                      _ = l.x * l.x + l.z * l.z - p * p;
                    v = clampN((-g + Math.sqrt(Math.max(0, g * g - 4 * m * _))) / (2 * m), 0, 1);
                  }
                  ((r.h.on = ""),
                    (r.x1 = l.x + sin(l.dir) * c * v),
                    (r.z1 = l.z + cos(l.dir) * c * v),
                    u.emit("iai", { x0: r.x0, z0: r.z0, x1: r.x1, z1: r.z1 }));
                },
              ],
            );
          }
          return {
            dur: n[e - 1] + 56,
            d: r,
            ev: s,
            step: (o, a, u, l) => {
              if ((r.tr && turnTo(a, o, 0.1 * l), r.k >= 0)) {
                let c = clampN((u - n[r.k]) / 5, 0, 1);
                (c < 1 || !r["e" + r.k]) &&
                  ((a.x = r.x0 + (r.x1 - r.x0) * c), (a.z = r.z0 + (r.z1 - r.z0) * c), (a.air = c < 1), c >= 1 && (r["e" + r.k] = 1));
              }
            },
          };
        },
      },
      kabuto: {
        w: (i) => (i > 3 && i < 9 ? 2 : 0.6),
        make: () => {
          let i = {};
          return {
            dur: 108,
            d: i,
            ev: [
              [
                18,
                (t, e) => {
                  ((i.x = e.x),
                    (i.z = e.z),
                    (e.air = !0),
                    t.emit("leap"),
                    (i.h = t.strike({ kind: "circle", on: "p", r: 2, delay: 36, lock: 14, dmg: 30, kb: 8, look: "blade" })));
                },
              ],
              [
                54,
                (t, e) => {
                  if (
                    ((e.x = i.h.x - sin(e.dir) * 1.6),
                    (e.z = i.h.z - cos(e.dir) * 1.6),
                    (e.y = 0),
                    (e.air = !1),
                    t.emit("slam"),
                    t.strike({ kind: "line", on: "", x: e.x, z: e.z, a: e.dir, len: 14, w: 1.5, delay: 12, act: 8, dmg: 20, look: "crack" }),
                    e.phase >= 2)
                  )
                    for (let n of [-0.55, 0.55])
                      t.strike({ kind: "line", on: "", x: e.x, z: e.z, a: e.dir + n, len: 14, w: 1.3, delay: 20, act: 8, dmg: 20, look: "crack" });
                },
              ],
            ],
            step: (t, e, n, s) => {
              if ((n < 40 && turnTo(e, t, 0.1 * s), n > 18 && n < 54)) {
                let r = (n - 18) / 36;
                ((e.x = i.x + (i.h.x - sin(e.dir) * 1.6 - i.x) * r), (e.z = i.z + (i.h.z - cos(e.dir) * 1.6 - i.z) * r), (e.y = sin(r * PI) * 4.4));
              }
            },
          };
        },
      },
      mawari: {
        w: (i) => (i < 4.4 ? 2.4 : 0.3),
        make: (i, t) => {
          let e = t.phase >= 2;
          return {
            dur: e ? 126 : 86,
            d: { two: e },
            ev: [
              [0, (n) => n.strike({ kind: "circle", r: 4.5, delay: 34, dmg: 22, kb: 9, look: "blade" })],
              [34, (n) => n.emit("blade", { big: 1 })],
              ...(e
                ? [
                    [42, (n) => n.strike({ kind: "sector", r: 8, r0: 3.4, h: PI, delay: 32, dmg: 22, kb: 6, look: "blade" })],
                    [74, (n) => n.emit("blade", { big: 1 })],
                  ]
                : []),
            ],
            step: (n, s, r, o) => {
              r < 22 && (turnTo(s, n, 0.06 * o), advance(s, 3, o));
            },
          };
        },
      },
      zanpa: {
        w: (i) => (i > 5 ? 2.6 : 0.5),
        make: (i, t) => {
          let e = t.phase >= 3 ? [34, 52, 66, 100] : t.phase === 2 ? [34, 54, 88] : [34, 56, 78],
            n = [];
          return (
            e.forEach((s, r) =>
              n.push([
                s,
                (o, a) => {
                  let u = r === e.length - 1,
                    l = u && a.phase >= 2 ? [-0.5, -0.25, 0, 0.25, 0.5] : [0],
                    c = o.angTo();
                  for (let h of l)
                    o.shoot({
                      kind: "wave",
                      x: a.x + sin(c + h) * 1.4,
                      z: a.z + cos(c + h) * 1.4,
                      vx: sin(c + h) * 14.5,
                      vz: cos(c + h) * 14.5,
                      r: 0.72,
                      dmg: 17,
                      life: 130,
                    });
                  o.emit("blade");
                },
              ]),
            ),
            { dur: e[e.length - 1] + 42, d: { T: e }, ev: n, step: (s, r, o, a) => turnTo(r, s, 0.1 * a) }
          );
        },
      },
      kasumi: {
        ph: 1,
        w: () => 2,
        make: (i, t) => {
          let e = t.phase,
            n = [],
            s = { n: e, w: [] };
          for (let r = 0; r < e; r++) {
            let o = r * 78;
            n.push(
              [o + 4, (a) => a.emit("vanish")],
              [
                o + 14,
                (a, u) => {
                  ((u.gone = !0), (u.vis = 0));
                },
              ],
              [
                o + 36,
                (a, u) => {
                  let l = a.p.dir + PI + (a.rnd() - 0.5) * 1.6,
                    c = a.p.x + sin(l) * 2.7,
                    h = a.p.z + cos(l) * 2.7,
                    f = hypot(c, h),
                    p = 13.5 - 1.2;
                  (f > p && ((c *= p / f), (h *= p / f)),
                    (u.x = c),
                    (u.z = h),
                    (u.dir = XS(a, c, h)),
                    (u.gone = !1),
                    (u.vis = 1),
                    a.emit("appear"),
                    a.strike({ kind: "sector", r: 4.5, h: 1.2, delay: 27, dmg: 22, kb: 7, look: "blade" }),
                    s.w.push(u.t));
                },
              ],
              [o + 50, (a) => a.emit("glint")],
              [o + 63, (a) => a.emit("blade")],
            );
          }
          return {
            dur: (e - 1) * 78 + 104,
            d: s,
            ev: n,
            step: (r, o, a, u) => {
              let l = a % 78;
              l > 36 && l < 54 && turnTo(o, r, 0.07 * u);
            },
          };
        },
      },
      kamae: {
        ph: 1,
        w: (i) => (i < 5 ? 1.5 : 0.2),
        make: () => {
          let i = { hit: 0 };
          return {
            dur: 138,
            d: i,
            ev: [
              [
                14,
                (t, e) => {
                  (t.emit("stance"),
                    (e.guard = (n) => {
                      ((e.guard = null),
                        (i.hit = e.t),
                        n.emit("parry"),
                        (e.dir = n.angTo()),
                        (n.p.t = 0),
                        (n.p.st = "hurt"),
                        (n.p.kx = sin(e.dir) * 5),
                        (n.p.kz = cos(e.dir) * 5),
                        n.strike({ kind: "sector", r: 5.4, h: 1.3, delay: 30, dmg: 30, kb: 9, look: "blade" }));
                    }));
                },
              ],
              [
                86,
                (t, e) => {
                  i.hit || ((e.guard = null), t.strike({ kind: "sector", r: 5, h: 1.2, delay: 24, dmg: 20, kb: 7, look: "blade" }));
                },
              ],
              [
                110,
                (t) => {
                  i.hit || t.emit("blade");
                },
              ],
            ],
            step: (t, e, n, s) => {
              (!i.hit && n < 98 && turnTo(e, t, 0.06 * s),
                i.hit && n > i.hit + 30 && !i.s && ((i.s = 1), t.emit("blade", { big: 1 })),
                i.hit && n > i.hit + 62 && t.endMove());
            },
          };
        },
      },
      /* 一騎打ち: 刀を納めて、にらみ合う。刃が光ってから斬るまでのあいだに杖を振れば、打ちかえせる。
         光るまえに振ると、お手つき。すぐに斬られる */
      ikki: {
        ph: 2,
        w: (d, a, ph, f) => ((f.b.d.ik ?? -9e3) > f.f - 1700 ? 0 : d < 9 ? 5 : 1.5),
        make: (f, b) => {
          b.d.ik = f.f;
          let A = 44,
            G = A + 40 + ((f.rnd() * 86) | 0),
            Q = b.phase > 2 ? 24 : 28,
            d = { G, C: G + Q, st: 0, k: -1 },
            cut = (f, b, q) => {
              let w = f.angTo();
              b.dir = w;
              d.C = b.t + q;
              d.h = f.strike({ kind: "line", len: 14, w: 2.1, delay: q, act: 5, dmg: 30, kb: 8, look: "iai" });
            };
          return {
            dur: G + Q + 60,
            rest: 22,
            d,
            ev: [
              [4, (f) => f.emit("ikki")],
              [A, (f, b) => ((b.guard = () => 0), f.emit("stance"))],
            ],
            step: (f, b, t, dt) => {
              let p = f.p,
                sw = p.st[0] === "a" && p.st.length === 2 && p.t <= 2;
              if (t < A || (!d.st && t < G)) turnTo(b, f, 0.12 * dt);
              if (t < A) {
                let q = f.dist();
                q > 5.2 && advance(b, 6, dt);
                q < 3.6 && advance(b, -4, dt);
                return;
              }
              if (d.st === 0 && t < G && sw) {
                // お手つき
                d.st = 3;
                b.guard = null;
                f.emit("glint", { big: 1 });
                f.emit("otetsuki");
                cut(f, b, 19);
              } else if (d.st === 0 && t >= G) {
                d.st = 1;
                f.emit("glint", { big: 1 });
                f.emit("hirameki");
                cut(f, b, Q);
              } else if (d.st === 1 && t < d.C && sw) {
                // 打ちかえした
                d.st = 2;
                b.guard = null;
                f.haz = f.haz.filter((h) => h !== d.h);
                f.emit("tsubaze", { x: (p.x + b.x) / 2, z: (p.z + b.z) / 2 });
                f.gain(20);
                p.inv = max(p.inv, 40);
                f.slow = max(f.slow, 30);
                f.hurt(60, "a4", 0);
                b.st === "move" && f.topple(130);
                return;
              }
              if (d.st && t >= d.C && d.k < 0) {
                d.k = t;
                b.guard = null;
                d.h.on = "";
                ((d.x0 = b.x), (d.z0 = b.z));
                let c = 12;
                for (; c > 0 && hypot(b.x + sin(b.dir) * c, b.z + cos(b.dir) * c) > 12.3; ) c -= 0.25;
                ((d.x1 = b.x + sin(b.dir) * c), (d.z1 = b.z + cos(b.dir) * c));
                f.emit("iai", { x0: d.x0, z0: d.z0, x1: d.x1, z1: d.z1 });
              }
              if (d.k >= 0) {
                let c = clampN((t - d.k) / 5, 0, 1);
                if (c < 1 || !d.e) ((b.x = d.x0 + (d.x1 - d.x0) * c), (b.z = d.z0 + (d.z1 - d.z0) * c), (b.air = c < 1), c >= 1 && (d.e = 1));
                t > d.k + 52 && f.endMove();
              }
            },
          };
        },
      },
      bunshin: {
        ph: 3,
        w: () => 2.6,
        make: () => {
          let i = { c: [] },
            t = [
              [2, (s) => s.emit("vanish")],
              [
                14,
                (s, r) => {
                  ((r.gone = !0), (r.vis = 0));
                },
              ],
            ],
            e = 5,
            n = Math.random;
          for (let s = 0; s < e; s++)
            t.push(
              [
                30 + s * 21,
                (r, o) => {
                  let a = (i.a = (i.a ?? r.rnd() * 6.28) + 2.2 + r.rnd() * 0.5),
                    u = 6.2,
                    l = r.p.x + sin(a) * u,
                    c = r.p.z + cos(a) * u,
                    h = r.strike({ kind: "line", on: "", x: l, z: c, a: a + PI, len: 13, w: 1.6, delay: 44, act: 5, dmg: 22, kb: 5, look: "iai" }),
                    f = { x: l, z: c, a: a + PI, t0: o.t, hit: o.t + 44, real: s === e - 1 };
                  (i.c.push(f), r.emit("clone", { x: l, z: c }));
                },
              ],
              [30 + s * 21 + 32, (r) => r.emit("glint")],
              [
                30 + s * 21 + 44,
                (r, o) => {
                  let a = i.c[s];
                  if ((r.emit("iai", { x0: a.x, z0: a.z, x1: a.x + sin(a.a) * 12, z1: a.z + cos(a.a) * 12 }), a.real)) {
                    let u = a.x + sin(a.a) * 9.5,
                      l = a.z + cos(a.a) * 9.5,
                      c = hypot(u, l),
                      h = 13.5 - 1.2;
                    (c > h && ((u *= h / c), (l *= h / c)), (o.x = u), (o.z = l), (o.dir = a.a), (o.gone = !1), (o.vis = 1));
                  }
                },
              ],
            );
          return { dur: 236, d: i, ev: t, rest: 14 };
        },
      },
    },
  };
