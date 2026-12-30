/* 番外  鳳凰 — 火の山の主
   火の海をわたり、羽根の雨をふらせる。通ったあとには、火のすじがのこる。
   三の段で、いちど燃えつきて灰の卵になる。孵るまえに割ってしまえば、よみがえりの火は起きない */
var /** 鳳凰の卵がかえるまで / 割るのにいる傷(体力の割合) */
  HO_EGG = 400,
  HO_WARE = 0.062,
  HO_NEST = [0, 1.5],
  hoOut = (x, z, a, D = 17) => {
    // (x,z) から a の向きへ、場の外の円に出るまで
    let b = x * sin(a) + z * cos(a),
      c = x * x + z * z - D * D,
      t = -b + sqrt(max(0, b * b - c));
    return [x + sin(a) * t, z + cos(a) * t];
  },
  /** 火のすじ。しばらく燃えのこる */
  hoObi = (f, x, z, a, len, delay, act = 150) => f.strike({ kind: "line", on: "", x, z, a, len, w: 1.5, delay, act, dmg: 9, kb: 5, look: "hoobi", multi: 1, quiet: 1 }),
  HOO = {
    id: "hoo",
    name: "鳳凰",
    title: "火の山の主",
    hp: 4850,
    poise: 190,
    rad: 1.4,
    gap: [38, 27, 19],
    song: "hoo",
    stage: "kazan",
    level: 8,
    note: "羽ばたくたびに、火の雨がふる。燃えつきて卵になったら、かえるまえに打ちわれ。",
    init: (f, b) => {
      b.z = 4;
      b.d.egg = 0;
    },
    hurt: (f, b) => {
      if (b.d.egg) return [{ x: b.x, z: b.z, r: 1.35, k: 1, y: 1.3 }];
      let c = b.st === "down" ? 2.6 : 1.5;
      return [
        { x: b.x, z: b.z, r: 1.35, k: 1, y: 2 + b.y },
        { x: b.x + sin(b.dir) * c, z: b.z + cos(b.dir) * c, r: 0.75, k: b.st === "down" ? 1.25 : 1.1, y: b.st === "down" ? 0.6 : 2.6 + b.y },
      ];
    },
    solid: (f, b) => [{ x: b.x, z: b.z, r: 1.15 }],
    idle: (f, b, dt) => stalk(f, b, dt, { near: 3.6, far: 6.4, v: 4.2, side: 1.8, rate: 0.055 }),
    roar: (f, b) => {
      f.strike({ kind: "ring", r0: 1.6, r: 15, v: 10, w: 0.8, delay: 0, dmg: 12, look: "hi" });
      if (b.phase >= 2) f.strike({ kind: "ring", r0: 1.6, r: 15, v: 10, w: 0.8, delay: 34, dmg: 12, look: "hi", quiet: 1 });
    },
    moves: {
      /* 翼打ち: 右の翼、左の翼。怒ると、しめに両の翼で火の風をおくる */
      tsuba: {
        w: (d) => (d < 6.4 ? 3.2 : 0.3),
        make: (f, b) => {
          let end = b.phase >= 2,
            s = f.rnd() < 0.5 ? 1 : -1,
            late = f.rnd() < 0.35 ? 14 : 0,
            B = 62 + late;
          return {
            dur: end ? 158 + late : 104 + late,
            d: { s, B, end },
            ev: [
              [0, (f) => f.strike({ kind: "sector", r: 5.4, h: 1.25, da: s * 0.45, delay: 34, dmg: 20, kb: 8, look: "tsuba" })],
              [34, (f) => f.emit("habataki", { s })],
              [36, (f) => f.strike({ kind: "sector", r: 5.4, h: 1.25, da: -s * 0.45, delay: B - 36, dmg: 20, kb: 8, look: "tsuba" })],
              [B, (f) => f.emit("habataki", { s: -s })],
              ...(end
                ? [
                    [B + 6, (f) => f.strike({ kind: "sector", r: 10, h: 0.55, delay: 40, act: 8, dmg: 23, kb: 14, look: "hikaze" })],
                    [B + 46, (f, b) => f.emit("hikaze", { a: b.dir })],
                  ]
                : []),
            ],
            step: (f, b, t, dt) => {
              (t < 24 || (t > 38 && t < B - 11) || (end && t > B + 5 && t < B + 32)) && turnTo(b, f, 0.075 * dt);
              ((t > 22 && t < 36) || (t > B - 13 && t < B)) && f.dist() > 2.8 && advance(b, 8, dt);
            },
          };
        },
      },
      /* ついばみ: ふみこみながら、三度つつく。しめは、くちばしの先が爆ぜる */
      tsui: {
        w: (d) => (d < 7 ? 2.8 : 0.8),
        make: (f, b) => {
          let n = b.phase >= 2 ? 4 : 3,
            P = [27, 24, 21][b.phase - 1],
            T = 34 + (n - 1) * P,
            ev = [[2, (f) => f.emit("grunt")]];
          for (let k = 0; k < n; k++)
            ev.push([k ? 34 + (k - 1) * P + 3 : 0, (f) => f.strike({ kind: "line", f: 0.6, len: 5, w: 1.5, delay: k ? P - 3 : 34, dmg: 15, kb: 5, look: "blade" })], [34 + k * P, (f) => f.emit("tsui", { k })]);
          ev.push([T, (f, b) => f.strike({ kind: "circle", on: "", x: b.x + sin(b.dir) * 3.8, z: b.z + cos(b.dir) * 3.8, r: 2.7, delay: 26, act: 4, dmg: 22, kb: 9, look: "hibashira" })]);
          return {
            dur: T + 60,
            d: { n, P, T },
            ev,
            step: (f, b, t, dt) => {
              let q = t < 34 ? 34 - t : P - ((t - 34) % P);
              if (t < T) {
                q > 7 && turnTo(b, f, 0.11 * dt);
                q < 9 && f.dist() > 3 && advance(b, 13, dt);
              }
            },
          };
        },
      },
      /* 火わたり: 舞いあがり、場を低くつっきる。通ったあとに火のすじがのこる */
      wataru: {
        w: (d) => (d > 3 ? 2.8 : 1.4),
        make: (f, b) => {
          let n = [2, 3, 4][b.phase - 1],
            W = [52, 46, 40][b.phase - 1],
            F = 28,
            P = W + F - 4,
            t0 = 40,
            E = t0 + n * P,
            d = { n, W, P, F, E, t0, k: -1, run: 0 },
            ev = [[4, (f) => f.emit("crouch")], [16, (f, b) => ((b.air = !0), f.emit("leap"), f.emit("habataki", { s: 0 }))]];
          for (let k = 0; k < n; k++) {
            let a = t0 + k * P;
            ev.push(
              [
                a,
                (f, b) => {
                  // いる所を通る。前とは、なるべく十字に
                  let q = k ? d.q + PI / 2 + (f.rnd() - 0.5) * 0.8 : f.rnd() * dx;
                  hypot(b.x, b.z) > 9 && k && (q = atan2(f.p.x - b.x, f.p.z - b.z));
                  let [x, z] = hoOut(f.p.x, f.p.z, q + PI);
                  Object.assign(d, { k, q, run: 1, x0: b.x, z0: b.z, y0: b.y, x, z });
                  b.free = !0;
                  d.h = f.strike({ kind: "line", on: "", x, z, a: q, len: 34, w: 2.7, delay: W, act: 0, dmg: 0, look: "dive" });
                },
              ],
              [a + W - 8, (f) => f.emit("dive")],
              [
                a + W,
                (f, b) => {
                  d.run = 2;
                  d.t2 = a + W;
                  b.dir = d.q;
                  f.strike({ kind: "circle", f: 0.8, r: 1.6, delay: 0, act: F - 4, dmg: 22, kb: 9, follow: 1, look: "none" });
                  // 火は、鳳凰のあとを追って燃えつく
                  for (let j = 0; j < 4; j++) hoObi(f, d.x + sin(d.q) * j * 8.5, d.z + cos(d.q) * j * 8.5, d.q, 8.5, 12 + j * 7, 120 + 20 * b.phase);
                },
              ],
            );
          }
          ev.push(
            [E, (f, b) => (Object.assign(d, { run: 4, x0: b.x, z0: b.z, y0: b.y }), (d.h = f.strike({ kind: "circle", on: "p", r: 2.8, delay: 46, lock: 18, dmg: 24, kb: 9 })))],
            [E + 46, (f, b) => ((d.run = 5), (b.y = 0), (b.air = b.free = !1), ([b.x, b.z] = inArena(d.h.x, d.h.z, 11.6)), f.emit("slam"), f.emit("hibana", { x: b.x, z: b.z }))],
          );
          return {
            dur: E + 46 + 54,
            rest: 28,
            d,
            ev,
            step: (f, b, t, dt) => {
              if (d.run === 0) {
                turnTo(b, f, 0.08 * dt);
                t > 16 && (b.y = 5.5 * smooth((t - 16) / 24));
              } else if (d.run === 1) {
                let c = clampN((t - (t0 + d.k * P)) / (W - 8), 0, 1),
                  e = smooth(c);
                b.x = lerp(d.x0, d.x, e);
                b.z = lerp(d.z0, d.z, e);
                b.y = lerp(d.y0, 5, e) + sin(c * PI) * 1.6;
                let g = c < 0.55 && hypot(d.x - b.x, d.z - b.z) > 2 ? atan2(d.x - b.x, d.z - b.z) : d.q;
                b.dir = turn(b.dir, g, 0.16 * dt);
                t > t0 + d.k * P + W - 8 && (b.y = lerp(5, 0.5, smooth((t - (t0 + d.k * P + W - 8)) / 8)));
              } else if (d.run === 2) {
                advance(b, (34 / F) * 60, dt);
                b.y = 0.5 + 4 * smooth((t - d.t2 - F * 0.7) / (F * 0.5));
              } else if (d.run === 4) {
                let c = clampN((t - E) / 46, 0, 1);
                b.x = lerp(d.x0, d.h.x, smooth(c * 1.35));
                b.z = lerp(d.z0, d.h.z, smooth(c * 1.35));
                b.y = c < 0.72 ? lerp(d.y0, 6.6, smooth(c / 0.72)) : 6.6 * (1 - ((c - 0.72) / 0.28) ** 2);
                hypot(d.h.x - b.x, d.h.z - b.z) > 0.6 ? (b.dir = turn(b.dir, atan2(d.h.x - b.x, d.h.z - b.z), 0.2 * dt)) : turnTo(b, f, 0.1 * dt);
              }
            },
          };
        },
      },
      /* 羽根の雨: 羽根が地に立ち、降った順に爆ぜる */
      ame: {
        w: (d) => (d > 4 ? 2.6 : 1.2),
        make: (f, b) => {
          let n = [8, 11, 14][b.phase - 1],
            P = [9, 8, 7][b.phase - 1],
            A = 34,
            B = A + n * P + 20,
            L = [],
            ev = [[2, (f) => f.emit("habataki", { s: 0 })], [18, (f) => f.emit("kii")]];
          for (let k = 0; k < n; k++)
            ev.push(
              [
                A + k * P,
                (f) => {
                  let me = k % 3 === 0,
                    q = f.rnd() * dx,
                    s = me ? 0 : 2 + f.rnd() * 5.5;
                  L[k] = inArena(f.p.x + sin(q) * s, f.p.z + cos(q) * s, 12.6);
                  f.strike({ kind: "circle", on: "", x: L[k][0], z: L[k][1], r: 1.15, delay: 40, act: 3, dmg: 13, kb: 4, look: "hane", quiet: me ? 0 : 1, die: B + 40 - A });
                },
              ],
              [B + k * P, (f) => f.strike({ kind: "circle", on: "", x: L[k][0], z: L[k][1], r: 2.3, delay: 40, act: 4, dmg: 19, kb: 7, look: "hibashira", quiet: k % 3 ? 1 : 0 })],
            );
          return {
            dur: B + 26,
            rest: 30,
            d: { A, B, n, P },
            ev,
            step: (f, b, t, dt) => {
              turnTo(b, f, 0.05 * dt);
              t < 30 && f.dist() < 5 && advance(b, -7, dt);
              t > B - 10 && f.dist() > 5 && advance(b, 3.4, dt);
            },
          };
        },
      },
      /* 火柱: 翼で地をうつと、火柱が扇のように走る。二の波は、すきまを通る */
      hashira: {
        w: (d) => (d > 3.4 ? 2.6 : 1),
        make: (f, b) => {
          let n = b.phase >= 2 ? 2 : 1,
            m = b.phase >= 3 ? 7 : 5,
            G = 40,
            P = 46,
            ev = [[2, (f) => f.emit("crouch")]];
          for (let k = 0; k < n; k++)
            ev.push(
              [
                G - 6 + k * P,
                (f, b) => {
                  let a = k ? b.d.ha : (b.d.ha = f.angTo());
                  for (let i = 0; i < m; i++) {
                    let q = a + (i - (m - 1) / 2 + (k ? 0.5 : 0)) * 0.44;
                    // 道すじをしめす帯(当たるのは、火柱のほう)
                    f.strike({ kind: "line", on: "", x: b.x + sin(q) * 1.6, z: b.z + cos(q) * 1.6, a: q, len: 15, w: 2.2, delay: 34, act: 0, dmg: 0, look: "dash", quiet: 1 });
                    for (let j = 0; j < 8; j++) {
                      let r = 2.6 + j * 1.9,
                        x = b.x + sin(q) * r,
                        z = b.z + cos(q) * r;
                      hypot(x, z) < 13.8 && f.strike({ kind: "circle", on: "", x, z, r: 0.85 + j * 0.09, delay: 34 + j * 5, act: 5, dmg: 19, kb: 6, look: "hibashira", hide: 1, quiet: i === (m >> 1) && j % 2 === 0 ? 0 : 1 });
                    }
                  }
                },
              ],
              [G + k * P, (f, b) => f.emit("slam", { f: 1.4 })],
            );
          return { dur: G + (n - 1) * P + 74, d: { n, G, P }, ev, step: (f, b, t, dt) => t < G - 8 && turnTo(b, f, 0.07 * dt) };
        },
      },
      /* わしづかみ: 真上へ舞いあがり、爪から落ちる */
      tsume: {
        w: (d) => (d < 9 ? 2.2 : 1.4),
        make: (f, b) => {
          let n = [1, 2, 3][b.phase - 1],
            H = [46, 42, 38][b.phase - 1],
            P = H + 20,
            d = { n, H, P, k: -1, up: !1 },
            ev = [[4, (f) => f.emit("crouch")]];
          for (let k = 0; k < n; k++) {
            let a = 20 + k * P,
              last = k === n - 1;
            ev.push(
              [a, (f, b) => (Object.assign(d, { k, t0: b.t, x0: b.x, z0: b.z, up: !0 }), (b.air = !0), (d.h = f.strike({ kind: "circle", on: "p", r: 2.7, delay: H, lock: 17, dmg: 24, kb: 8 })), f.emit("leap"), f.emit("habataki", { s: 0 }))],
              [
                a + H,
                (f, b) => {
                  d.up = !1;
                  b.air = !1;
                  b.y = 0;
                  [b.x, b.z] = inArena(d.h.x, d.h.z, 11.6);
                  f.emit("slam", { big: last ? 1 : 0 });
                  f.emit("hibana", { x: b.x, z: b.z });
                  (last || b.phase >= 3) && f.strike({ kind: "ring", r0: 1.4, r: last ? 12 : 8, v: 9.5, w: 0.8, delay: 6, dmg: 14, look: "hi" });
                },
              ],
            );
          }
          return {
            dur: 20 + n * P + 40,
            d,
            ev,
            step: (f, b, t, dt) => {
              if (!d.up) return void turnTo(b, f, 0.07 * dt);
              let c = clampN((t - d.t0) / H, 0, 1);
              b.x = lerp(d.x0, d.h.x, smooth(c * 1.2));
              b.z = lerp(d.z0, d.h.z, smooth(c * 1.2));
              b.y = c < 0.66 ? 6 * (1 - (1 - c / 0.66) ** 2) : 6 * (1 - ((c - 0.66) / 0.34) ** 2);
              turnTo(b, f, 0.12 * dt);
            },
          };
        },
      },
      /* 尾羽: うしろに回られたとき、長い尾でなぎはらう */
      o: {
        w: (d, a) => (d < 6 && abs(a) > 1.7 ? 6.5 : 0),
        make: (f, b) => {
          let s = wrapAng(f.angTo() - b.dir) > 0 ? 1 : -1;
          return {
            dur: 74,
            d: { s },
            ev: [
              [0, (f) => f.strike({ kind: "sector", r: 6.4, h: 1.5, da: PI, delay: 33, act: 5, dmg: 18, kb: 11, look: "tsuba" })],
              [33, (f) => (f.emit("swipe", { big: 1 }), f.emit("oba", { s }))],
            ],
          };
        },
      },
      /* 日輪: まん中で火の輻をめぐらせる。輻と同じ向きに回れば、相手はすぐそこで打てる */
      nichirin: {
        ph: 2,
        w: (d, a, ph, f) => ((f.b.d.ni || -9e3) > f.f - 1100 ? 0 : 3),
        make: (f, b) => {
          b.d.ni = f.f;
          let n = b.phase >= 3 ? 5 : 4,
            v = (b.phase >= 3 ? 0.66 : 0.56) * (f.rnd() < 0.5 ? 1 : -1),
            A = 44, // まん中に着く
            W = 44,
            T = 170,
            B = A + W + T,
            two = b.phase >= 3,
            E = two ? B + 40 + T : B,
            d = { A, W, B, E, n, v },
            fan = (dl, v, o) => (f, b) => {
              for (let k = 0; k < n; k++) f.strike({ kind: "line", on: "", x: b.x, z: b.z, a: b.dir + ((k + o) / n) * TAU, len: 15, w: 1.4, delay: dl, act: T, dmg: 14, kb: 7, look: "nichirin", sweep: v, quiet: k ? 1 : 0 });
            };
          return {
            dur: E + 50,
            rest: 34,
            d,
            ev: [
              [4, (f) => f.emit("kii")],
              [A, fan(W, v, 0.5)],
              [A + W, (f) => f.emit("nichirin")],
              ...(two ? [[B + 2, fan(38, -v, 0.5)], [B + 40, (f) => f.emit("nichirin")]] : []),
              [E + 6, (f) => f.strike({ kind: "ring", r0: 1.6, r: 14, v: 9.5, w: 0.8, delay: 24, dmg: 14, look: "hi" })],
            ],
            step: (f, b, t, dt) => {
              if (t < A) {
                b.x += (HO_NEST[0] - b.x) * 0.1 * dt;
                b.z += (HO_NEST[1] - b.z) * 0.1 * dt;
                b.y = 1.8 * sin(clampN(t / A, 0, 1) * PI);
                turnTo(b, f, 0.05 * dt);
              } else b.y = 0;
            },
          };
        },
      },
      /* 陽炎: 火の鳥のまぼろしが、三方から順に飛びこむ */
      kagero: {
        ph: 2,
        w: (d, a, ph, f) => ((f.b.d.kg || -9e3) > f.f - 700 ? 0 : 2.8),
        make: (f, b) => {
          b.d.kg = f.f;
          let n = b.phase >= 3 ? 4 : 3,
            P = 50,
            ev = [[4, (f) => f.emit("kii")]];
          for (let k = 0; k < n; k++)
            ev.push([
              30 + k * P,
              (f) => {
                let q = f.rnd() * TAU,
                  m = k === n - 1 ? 4 : 3;
                for (let i = 0; i < m; i++) {
                  let a = q + (i / m) * (m === 4 ? PI : TAU),
                    [x, z] = hoOut(f.p.x, f.p.z, a + PI, 15);
                  f.strike({ kind: "line", on: "", x, z, a, len: 27, w: 1.7, delay: 46 + i * 11, act: 7, dmg: 15, kb: 7, look: "maboroshi", quiet: i ? 1 : 0 });
                }
              },
            ]);
          return { dur: 30 + n * P + 44, rest: 26, d: { n, P }, ev, step: (f, b, t, dt) => turnTo(b, f, 0.05 * dt) };
        },
      },
      /* よみがえり: 燃えつきて卵になる。かえるまえに割れば、そのまま倒れこむ */
      yomi: {
        ph: 3,
        w: (d, a, ph, f) => (f.b.d.reb && !f.drill ? 0 : f.drill ? 1 : 1e6),
        make: (f, b) => {
          b.d.reb = 1;
          let A = 62, // 燃えつきる
            T = A + HO_EGG,
            X = T + 112, // かえる
            need = b.hpMax * HO_WARE,
            d = { A, T, X, need, hp0: 0, k: 0 },
            ev = [
              [2, (f) => f.emit("kii")],
              [18, (f) => f.strike({ kind: "circle", on: "", x: HO_NEST[0], z: HO_NEST[1], r: 4.4, delay: A - 18, act: 5, dmg: 22, kb: 12, look: "hibashira" })],
              [A, (f, b) => ((b.d.egg = 1), (d.hp0 = b.hp), (b.poise = 0), f.emit("moetsuki", { x: b.x, z: b.z }))],
              [T, (f) => (f.emit("kaeru0"), f.strike({ kind: "circle", on: "", x: HO_NEST[0], z: HO_NEST[1], r: 8.6, delay: X - T, act: 8, dmg: 34, kb: 12, look: "gouen" }))],
              [
                X,
                (f, b) => {
                  b.d.egg = 0;
                  d.done = 1;
                  // よみがえった火で、傷がすこし癒える
                  b.hp = min(b.hpMax / 3, b.hp + b.hpMax * 0.05);
                  f.emit("yomi", { x: b.x, z: b.z });
                },
              ],
            ];
          for (let k = 0; k < 3; k++) ev.push([A + 70 + k * 118, (f) => f.strike({ kind: "ring", on: "", x: HO_NEST[0], z: HO_NEST[1], r0: 1.6, r: 15, v: 7.5, w: 0.8, delay: 30, dmg: 13, look: "hi" })]);
          for (let k = 0; k < 7; k++) ev.push([A + 40 + k * 52, (f) => f.strike({ kind: "circle", on: "p", r: 1.7, delay: 46, lock: 18, act: 4, dmg: 15, kb: 5, look: "hibashira", quiet: k % 2 })]);
          return {
            dur: X + 56,
            rest: 30,
            d,
            ev,
            step: (f, b, t, dt) => {
              if (t < A) {
                b.x += (HO_NEST[0] - b.x) * 0.09 * dt;
                b.z += (HO_NEST[1] - b.z) * 0.09 * dt;
                b.y = t < 44 ? 2.6 * smooth(t / 44) : 2.6 * (1 - ((t - 44) / (A - 44)) ** 2);
                return void turnTo(b, f, 0.04 * dt);
              }
              b.y = 0;
              if (b.d.egg) {
                b.poise = 0;
                d.k = clampN((d.hp0 - b.hp) / need, 0, 1);
                if (d.k >= 1) {
                  b.d.egg = 0;
                  f.clear(b.mv);
                  f.emit("wareta", { x: b.x, z: b.z });
                  f.topple(230);
                }
              }
            },
          };
        },
      },
    },
  };
