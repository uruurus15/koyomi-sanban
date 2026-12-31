/* かくし相手  影こよみ — 水鏡にうつった、もう一人のこよみ
   こよみと同じ大きさ、同じ杖の技。くわえて、これまでの相手の技をうつして使う。
   姿は b.d.an = [動きの名, こま] で模型へつたえる。 */
var KG_COPY = ["ushi", "musha", "ryu", "kyubi", "tengu", "tanuki", "kappa", "gasha", "jorou", "shuten", "karakuri", "orochi", "hoo", "fura"],
  /** 打つ技の動き。ふりかぶりで止め、打つこまに合わせてふりぬく */
  KG_HIT = { a1: [8, 5], a2: [8, 5], a3: [9, 5], a4: [17, 11], thrust: [10, 7] },
  kgAn = (b, name, t, fire) => {
    let [hf, wd] = KG_HIT[name],
      go = fire - (hf - wd);
    b.d.an = [name, t < go ? wd * smooth(1 - (go - t) / 22) : wd + (t - go)];
  },
  kgBlink = (f, b, x, z) => {
    f.emit("appear", { x: b.x, z: b.z });
    let r = hypot(x, z),
      m = 12.4;
    r > m && ((x *= m / r), (z *= m / r));
    b.x = x;
    b.z = z;
    b.dir = f.angTo();
    f.emit("appear", { x, z });
  },
  KAGE = {
    id: "kage",
    name: "影こよみ",
    title: "水鏡のもう一人",
    hp: 3900,
    poise: 120,
    rad: 0.5,
    gap: [24, 16, 9],
    song: "kage",
    tick: (f, b, dt) => f.shots.forEach((s) => s.kind === "koma" && !s.own && kkRoll(f, s, dt)),
    stage: "kagami",
    level: 8,
    note: "水にうつった、もう一人の自分。杖の技も身のこなしも同じ。これまでの相手の技まで、うつして使う。",
    init: (f, b) => {
      b.z = 2.5;
      b.d.rc = 0;
    },
    hurt: (f, b) => [{ x: b.x, z: b.z, r: 0.62, k: 1, y: 1.2 + b.y }],
    solid: (f, b) => [{ x: b.x, z: b.z, r: 0.42 }],
    idle: (f, b, dt) => {
      b.d.an = null;
      stalk(f, b, dt, { near: 2.6, far: 4.4, v: 5.4, side: 3, rate: 0.12 });
      // こちらが杖をふると、ときどき身をかわす
      b.d.rc -= dt;
      let p = f.p;
      if (b.d.rc < 0 && /^a1$|thrust/.test(p.st) && p.t < 3 && f.dist() < (p.st === "thrust" ? 7 : 3.6)) {
        b.d.rc = 80;
        f.rnd() < [0.3, 0.45, 0.6][b.phase - 1] && f.begin("sakeru");
      }
    },
    roar: (f, b) => {
      f.strike({ kind: "ring", r0: 1, r: 15, v: 11, w: 0.8, delay: 0, dmg: 12, look: "foxring" });
      b.phase >= 2 && f.strike({ kind: "ring", r0: 1, r: 15, v: 11, w: 0.8, delay: 30, dmg: 12, look: "foxring", quiet: 1 });
    },
    moves: {
      sakeru: {
        w: () => 0,
        make: (f, b) => {
          let s = f.rnd() < 0.5 ? -1 : 1,
            a = f.angTo() + s * 1.75;
          return {
            dur: 24,
            rest: 4,
            d: {},
            ev: [
              [0, (f) => f.emit("kdodge")],
              [1, (f, b) => (b.gone = !0)],
              [15, (f, b) => (b.gone = !1)],
            ],
            step: (f, b, t, dt) => {
              let v = t < 16 ? 15 * (1.4 - t / 14) : 0;
              b.x += ((sin(a) * v) / 60) * dt;
              b.z += ((cos(a) * v) / 60) * dt;
              b.d.an = ["dodge", t];
              b.d.da = a;
              t > 12 && turnTo(b, f, 0.3 * dt);
            },
          };
        },
      },
      /* 杖の連ね: こちらと同じ、右・左・ひとまわり・打ちおろし */
      renda: {
        w: (d) => (d < 5 ? 3.4 : 1.4),
        make: (f, b) => {
          let n = [3, 4, 5][b.phase - 1],
            g = [24, 21, 18][b.phase - 1],
            S = [],
            t0 = 30,
            ev = [];
          for (let k = 0; k < n; k++) {
            let last = k === n - 1,
              nm = last ? "a4" : ["a1", "a2", "a3", "a1"][k],
              wd = k ? (last ? g + 8 : g) : 30;
            t0 += k ? wd : 0;
            S.push([nm, t0]);
            ev.push(
              [t0 - wd, (f) => f.strike(last ? { kind: "sector", r: 3.7, h: 0.95, delay: wd, act: 4, dmg: 24, kb: 10, look: "blade" } : nm === "a3" ? { kind: "circle", r: 3, delay: wd, act: 4, dmg: 16, kb: 5, look: "claw" } : { kind: "sector", r: 3.2, h: 1.15, delay: wd, act: 4, dmg: 16, kb: 4, look: "blade" })],
              [t0 - 3, (f) => f.emit("kswing", { n: nm })],
            );
          }
          return {
            dur: t0 + 36,
            d: { S },
            ev,
            step: (f, b, t, dt) => {
              let k = S.findIndex((s) => t < s[1] + 5);
              k < 0 && (k = n - 1);
              let to = S[k][1] - t;
              to > 7 && turnTo(b, f, 0.13 * dt);
              to > 2 && to < 24 && f.dist() > 1.7 && advance(b, k ? 6.4 : 9, dt);
              kgAn(b, S[k][0], t, S[k][1]);
            },
          };
        },
      },
      /* 突き: 光ってから、まっすぐ突きぬける */
      tsuki: {
        w: (d) => (d > 4 ? 3 : 1),
        make: (f, b) => {
          let n = b.phase,
            W = [34, 30, 26][b.phase - 1],
            P = W + 18,
            ev = [];
          for (let k = 0; k < n; k++)
            ev.push(
              [k * P, (f) => f.strike({ kind: "line", f: 0.3, len: 9.6, w: 1.5, delay: W, lock: 9, act: 7, dmg: 21, kb: 8, look: "dash" })],
              [k * P + W - 12, (f) => f.emit("glint")],
              [k * P + W, (f, b) => f.emit("kthrust", { x0: b.x, z0: b.z, x1: b.x + sin(b.dir) * 9, z1: b.z + cos(b.dir) * 9 })],
            );
          return {
            dur: n * P + 22,
            d: { P, W },
            ev,
            step: (f, b, t, dt) => {
              let k = min(n - 1, floor(t / P)),
                u = t - k * P;
              u < W - 10 && turnTo(b, f, 0.2 * dt);
              u >= W && u < W + 9 && advance(b, 58, dt);
              kgAn(b, "thrust", u, W);
            },
          };
        },
      },
      /* 狐火: ためてから、大きな火と小さな火の扇。大きいほうは打ちかえせる */
      tame: {
        w: (d) => (d > 4.5 ? 3 : 0.8),
        make: (f, b) => {
          let n = b.phase >= 3 ? 2 : 1,
            m = [3, 5, 5][b.phase - 1],
            ev = [];
          for (let k = 0; k < n; k++)
            ev.push(
              [10 + k * 46, (f) => f.emit("kcharge")],
              [
                44 + k * 46,
                (f, b) => {
                  let a = b.dir,
                    x = b.x + sin(a) * 0.9,
                    z = b.z + cos(a) * 0.9;
                  f.shoot({ kind: "orb", x, z, vx: sin(a) * 13, vz: cos(a) * 13, r: 0.6, dmg: 18, life: 90, ret: 1 });
                  for (let j = 0; j < m; j++) {
                    let q = a + (j - (m - 1) / 2) * 0.42 + (m % 2 && j === (m - 1) / 2 ? 0.2 * (k ? -1 : 1) : 0);
                    foxfire(f, x, z, { vx: sin(q) * 7.4, vz: cos(q) * 7.4, r: 0.4, dmg: 11, life: 150, i: j });
                  }
                  f.emit("foxshot");
                },
              ],
            );
          return {
            dur: 44 + (n - 1) * 46 + 34,
            d: {},
            ev,
            step: (f, b, t, dt) => {
              let k = min(n - 1, floor(t / 46)),
                u = t - k * 46;
              turnTo(b, f, 0.14 * dt);
              b.d.an = u < 40 && t < 44 + (n - 1) * 46 ? ["charge", u] : ["shoot", (t - 40) % 46];
              b.d.chg = u < 40 ? u / 40 : 0;
              u < 38 && (advance(b, f.dist() < 5 ? -3 : 1, dt), (b.strafe = b.side));
            },
          };
        },
      },
      /* 影ぬけ: 水に消え、うしろから打ちおろす */
      nuke: {
        w: (d) => (d > 3 ? 2 : 1.4),
        make: (f, b) => {
          let n = b.phase,
            ev = [],
            P = 58;
          for (let k = 0; k < n; k++)
            ev.push(
              [k * P + 4, (f) => f.emit("vanish")],
              [k * P + 9, (f, b) => ((b.gone = !0), (b.vis = 0))],
              [
                k * P + 24,
                (f, b) => {
                  let a = f.p.dir + PI + (f.rnd() - 0.5) * 1.2,
                    x = f.p.x + sin(a) * 2.3,
                    z = f.p.z + cos(a) * 2.3,
                    r = hypot(x, z);
                  r > 12.6 && ((x *= 12.6 / r), (z *= 12.6 / r));
                  b.x = x;
                  b.z = z;
                  b.dir = f.angTo();
                  b.gone = !1;
                  b.vis = 1;
                  f.emit("appear", { x, z });
                  f.strike({ kind: "sector", r: 4, h: 0.95, delay: 30 - b.phase * 2, act: 4, dmg: 23, kb: 9, look: "blade" });
                },
              ],
              [k * P + 51 - b.phase * 2, (f) => f.emit("kswing", { n: "a4" })],
            );
          let hit = 54 - b.phase * 2;
          return {
            dur: n * P + 22,
            d: {},
            ev,
            step: (f, b, t, dt) => {
              let k = min(n - 1, floor(t / P)),
                u = t - k * P;
              u > 24 && u < hit - 14 && turnTo(b, f, 0.2 * dt);
              u >= 24 ? kgAn(b, "a4", u, hit) : (b.d.an = ["dodge", 14 + u * 0.2]);
            },
          };
        },
      },
      /* 水鏡のかまえ: 打つと、打ちかえされる */
      kagami: {
        w: (d) => (d < 6 ? 1.6 : 0.4),
        make: (f, b) => {
          let d = { hit: 0 };
          return {
            dur: 92,
            rest: 14,
            d,
            ev: [
              [0, (f) => f.emit("stance")],
              [
                12,
                (f, b) => {
                  b.guard = (f) => {
                    b.guard = null;
                    f.emit("parry");
                    f.stop = 9;
                    b.mv.then = () => "kaeshi";
                    b.t = 999;
                  };
                },
              ],
              [74, (f, b) => (b.guard = null)],
            ],
            step: (f, b, t, dt) => {
              turnTo(b, f, 0.1 * dt);
              b.d.an = ["charge", 20];
            },
          };
        },
      },
      kaeshi: {
        w: () => 0,
        make: (f, b) => ({
          dur: 60,
          d: {},
          ev: [
            [0, (f) => f.strike({ kind: "circle", r: 4.2, delay: 24, act: 4, dmg: 22, kb: 9, look: "claw" })],
            [21, (f) => f.emit("kswing", { n: "a3" })],
          ],
          step: (f, b, t, dt) => (turnTo(b, f, 0.1 * dt), kgAn(b, "a3", t, 24)),
        }),
      },
      /* おにぎり: 食べおわるまえに打てば、落とす */
      nigiri: {
        ph: 2,
        w: (d, a, ph, f) => {
          let b = f.b;
          return (b.d.eat || 0) < ph - 1 && b.hp < f.def.hp * ((4 - ph) / 3 - 0.12) ? 9 : 0;
        },
        make: (f, b) => {
          b.d.eat = (b.d.eat || 0) + 1;
          let d = { hp: b.hp };
          return {
            dur: 100,
            d,
            ev: [
              [0, (f) => f.emit("kdodge")],
              [18, (f) => f.emit("eat")],
              [
                84,
                (f, b) => {
                  d.ok = 1;
                  b.hp = min(b.phase < 3 ? f.def.hp * ((4 - b.phase) / 3) : f.def.hp / 3, b.hp + f.def.hp * 0.07);
                  f.emit("kheal");
                },
              ],
            ],
            step: (f, b, t, dt) => {
              if (t < 14) {
                let a = f.angTo() + PI;
                b.x += ((sin(a) * 15 * (1.3 - t / 14)) / 60) * dt;
                b.z += ((cos(a) * 15 * (1.3 - t / 14)) / 60) * dt;
                b.d.an = ["back", t];
              } else b.d.an = ["heal", min(58, (t - 14) * 0.66)];
              turnTo(b, f, 0.1 * dt);
              if (t > 16 && !d.ok && b.hp < d.hp) {
                f.emit("kdrop");
                f.topple(120);
              }
            },
          };
        },
      },
      /* 影うつし: 頭の上に字がうかび、その相手の技が来る */
      utsushi: {
        ph: 2,
        w: () => 3,
        make: (f, b) => {
          let L = KG_COPY.filter((x) => x !== b.d.cp),
            c = (b.d.cp = L[(f.rnd() * L.length) | 0]),
            hard = b.phase >= 3,
            T = 34,
            ev = [[2, (f) => f.emit("utsushi", { who: c })]],
            E = 150;
          if (c === "ushi") {
            let n = hard ? 4 : 3;
            for (let k = 0; k < n; k++) ev.push([T + k * 30, (f) => (f.strike({ kind: "ring", r0: 1.4, r: 17, v: 10, w: 0.8, delay: 12, dmg: 17, look: "wave", quiet: k ? 1 : 0 }), f.emit("slam"))]);
            E = T + n * 30 + 30;
          } else if (c === "musha") {
            let n = hard ? 5 : 3,
              a0 = f.rnd() * 6.28;
            for (let k = 0; k < n; k++) {
              let q = {};
              ev.push(
                [
                  T + k * 17,
                  (f) => {
                    let a = a0 + k * 2.2;
                    q.x = f.p.x + sin(a) * 7;
                    q.z = f.p.z + cos(a) * 7;
                    q.a = a + PI;
                    f.strike({ kind: "line", on: "", x: q.x, z: q.z, a: q.a, len: 14, w: 1.5, delay: 42, act: 5, dmg: 20, kb: 5, look: "iai" });
                    f.emit("clone", { x: q.x, z: q.z });
                  },
                ],
                [T + k * 17 + 42, (f) => f.emit("iai", { x0: q.x, z0: q.z, x1: q.x + sin(q.a) * 13, z1: q.z + cos(q.a) * 13 })],
              );
            }
            E = T + n * 17 + 60;
          } else if (c === "ryu") {
            let n = hard ? 11 : 8;
            for (let k = 0; k < n; k++) ev.push([T + k * 12, (f) => f.strike({ kind: "circle", on: "p", ox: k % 3 ? (f.rnd() - 0.5) * 5 : 0, oz: k % 3 ? (f.rnd() - 0.5) * 5 : 0, r: 1.8, delay: 38, lock: 22, act: 4, dmg: 17, kb: 4, look: "bolt", quiet: k % 2 })]);
            E = T + n * 12 + 44;
          } else if (c === "kyubi") {
            for (let k = 0; k < (hard ? 3 : 2); k++)
              ev.push([
                T + k * 40,
                (f) => {
                  let a = f.rnd() * 6.28;
                  for (let j = 0; j < 8; j++) {
                    let q = a + (j / 8) * TAU,
                      r = j % 2 ? 3 : 5.6;
                    f.strike({ kind: "circle", on: "", x: f.p.x + sin(q) * r * (k % 2 ? 0.9 : 1), z: f.p.z + cos(q) * r, r: 1.75, delay: 44, act: 5, dmg: 18, look: "fox", quiet: j ? 1 : 0 });
                  }
                  f.strike({ kind: "circle", on: "p", r: 1.6, delay: 58, lock: 40, act: 5, dmg: 18, look: "fox" });
                },
              ]);
            E = T + (hard ? 3 : 2) * 40 + 44;
          } else if (c === "tengu") {
            ev.push([
              T,
              (f, b) => {
                let n = hard ? 4 : 3;
                for (let k = 0; k < n; k++) whirl(f, b.x, b.z, b.dir + (k - (n - 1) / 2) * 0.9, 5.2, { home: 1, turn: 0.016 });
                f.emit("gust", { a: b.dir });
              },
            ]);
            E = T + 60;
          } else if (c === "jorou") {
            let n = hard ? 3 : 2,
              a0 = f.rnd() * PI;
            for (let k = 0; k < n; k++) ev.push([T + k * 46, (f) => (jrBlind(f, a0 + k * (n > 2 ? PI / 3 : PI / 2), 46, 16), f.emit("spin"))]);
            E = T + n * 46 + 40;
          } else if (c === "karakuri") {
            // こまが、舞台をころげまわる
            let n = hard ? 5 : 3;
            for (let k = 0; k < n; k++)
              ev.push([
                T + k * 12,
                (f, b) => {
                  let a = b.dir + (k - (n - 1) / 2) * 0.6;
                  f.shoot({ kind: "koma", x: b.x + sin(a), z: b.z + cos(a), y: 0.5, vx: sin(a) * 7.4, vz: cos(a) * 7.4, r: 0.5, dmg: 13, life: 330, ret: 1, cv: 0, i: k });
                  f.emit("foxshot");
                },
              ]);
            E = T + n * 12 + 40;
          } else if (c === "orochi") {
            // 影の大蛇が、足もとから食らいつく
            let n = hard ? 7 : 5;
            for (let k = 0; k < n; k++) ev.push([T + k * 22, (f) => f.strike({ kind: "circle", on: "p", r: 1.9, delay: 44, lock: 15, act: 4, dmg: 16, kb: 5, look: "kagehebi", quiet: k % 2 })]);
            E = T + n * 22 + 50;
          } else if (c === "tanuki") {
            // 影の木の葉: うずを巻いて、順にはじける。二度めは、すじになって走る
            let n = hard ? 16 : 12;
            ev.push([
              T,
              (f) => {
                let q = f.rnd() * TAU,
                  s = f.rnd() < 0.5 ? 1 : -1;
                for (let k = 0; k < n; k++) {
                  let r = 1 + 7.6 * sqrt((k + 0.3) / n),
                    a = q + s * k * 2.4,
                    [x, z] = tnIn(f.p.x + sin(a) * r, f.p.z + cos(a) * r, 12);
                  f.strike({ kind: "circle", on: "", x, z, r: 1.8, delay: 54 + k * 6, act: 3, dmg: 14, kb: 6, look: "koban", quiet: k ? 1 : 0, i: k });
                }
              },
            ]);
            ev.push([
              T + 66,
              (f, b) => {
                let a = f.angTo();
                for (let k = 0; k < 8; k++) f.strike({ kind: "line", on: "", x: b.x, z: b.z, a: a + (k / 8) * TAU, len: 24, w: 1.5, delay: 46, act: 6, dmg: 14, kb: 5, look: "konoha", quiet: k ? 1 : 0 });
              },
            ]);
            E = T + 150;
          } else if (c === "kappa") {
            // 影の四股: 踏むたびに水の輪が走り、足もとから水柱が立つ
            let n = hard ? 4 : 3;
            for (let k = 0; k < n; k++)
              ev.push([
                T + k * 40,
                (f, b) => {
                  f.strike({ kind: "ring", r0: 1.4, r: 14, v: 9.6, w: 0.85, delay: 30, dmg: 12, look: "mizu" });
                  for (let j = 0; j < (hard ? 3 : 2); j++) {
                    let a = f.rnd() * TAU,
                      r = j ? 2.4 + f.rnd() * 2 : 0,
                      [x, z] = tnIn(f.p.x + sin(a) * r, f.p.z + cos(a) * r, 12.4);
                    f.strike({ kind: "circle", on: "", x, z, r: 1.75, delay: 46 + j * 5, act: 6, dmg: 15, kb: 5, look: "funsui", quiet: j });
                  }
                },
              ]);
            E = T + n * 40 + 40;
          } else if (c === "fura") {
            // 影の風と雷: つむじ風が三すじ追い、同じ間で、かみなりが足もとをねらう
            let n = hard ? 5 : 4;
            for (let j = 0; j < (hard ? 4 : 3); j++)
              ev.push([
                T + j * 5,
                (f, b) => {
                  let a = f.angTo() + (j - (hard ? 1.5 : 1)) * 0.62;
                  whirl(f, b.x + sin(a) * 1.2, b.z + cos(a) * 1.2, a, 6.4, { r: 0.8, dmg: 12, life: 200, cv: (f.rnd() - 0.5) * 0.02 });
                },
              ]);
            for (let k = 0; k < n; k++) ev.push([T + 16 + k * 25, (f) => f.strike({ kind: "circle", on: "p", r: 1.8, delay: 44, lock: 16, act: 4, dmg: 14, kb: 6, look: "raku", quiet: k })]);
            E = T + 16 + n * 25 + 44;
          } else if (c === "hoo") {
            // 影の火の鳥が、三方から順に飛びこむ
            let n = hard ? 3 : 2;
            for (let k = 0; k < n; k++)
              ev.push([
                T + k * 52,
                (f) => {
                  let q = f.rnd() * TAU;
                  for (let i = 0; i < 3; i++) {
                    let a = q + (i / 3) * TAU,
                      [x, z] = hoOut(f.p.x, f.p.z, a + PI, 15);
                    f.strike({ kind: "line", on: "", x, z, a, len: 27, w: 1.6, delay: 46 + i * 12, act: 7, dmg: 16, kb: 6, look: "maboroshi", quiet: i ? 1 : 0 });
                  }
                },
              ]);
            E = T + n * 52 + 44;
          } else if (c === "shuten") {
            // 足あとに酒がたまり、ふんだ順に火がつく
            let n = hard ? 11 : 8;
            for (let k = 0; k < n; k++) ev.push([T + k * 13, (f) => f.strike({ kind: "circle", on: "", x: f.p.x, z: f.p.z, r: 1.9, delay: 50, act: 6, dmg: 17, kb: 4, look: "sake", quiet: k % 2 })]);
            E = T + n * 13 + 54;
          } else {
            let n = hard ? 8 : 5;
            for (let k = 0; k < n; k++)
              ev.push([
                T + k * 8,
                (f, b) => {
                  let a = b.dir + (k - (n - 1) / 2) * 0.5 * (k % 2 ? 1 : -1);
                  f.shoot({ kind: "oni", x: b.x + sin(a), z: b.z + cos(a), y: 1.1, y0: 2.4, vx: sin(a) * 6, vz: cos(a) * 6, r: 0.48, dmg: 14, life: 260, home: 1, turn: 0.026, ret: 1, i: k });
                  f.emit("foxshot");
                },
              ]);
            E = T + n * 8 + 44;
          }
          return {
            dur: E,
            rest: 14,
            d: { T },
            ev,
            step: (f, b, t, dt) => {
              turnTo(b, f, 0.05 * dt);
              b.d.an = t < T - 6 ? ["charge", t] : t < T + 26 ? ["shoot", t - T + 6] : null;
              t > T + 26 && stalk(f, b, dt, { near: 4, far: 6, v: 4, side: 2.4, rate: 0.06 });
            },
          };
        },
      },
      /* 九つの影火: こちらの大技のうつし */
      kokono: {
        ph: 2,
        w: (d, a, ph, f) => ((f.b.d.sp ?? -9e3) > f.f - 1300 ? 0 : 2.6),
        make: (f, b) => {
          b.d.sp = f.f;
          let ev = [
            [0, (f) => f.emit("kspecial")],
            [6, (f) => f.strike({ kind: "circle", r: 4.6, delay: 40, act: 5, dmg: 22, kb: 12, look: "fox" })],
          ];
          for (let k = 0; k < 9; k++)
            ev.push([
              50 + k * 6,
              (f, b) => {
                let a = b.dir + (k % 2 ? 1 : -1) * (0.5 + (k >> 1) * 0.3);
                foxfire(f, b.x, b.z, { y: 1.1, vx: sin(a) * 8.6, vz: cos(a) * 8.6, r: 0.46, dmg: 14, life: 210, home: 1, turn: 0.024 + 0.004 * b.phase, ret: k % 3 === 0 ? 1 : 0, i: k });
                f.emit("foxshot");
              },
            ]);
          return { dur: 142, d: {}, ev, step: (f, b, t, dt) => (turnTo(b, f, 0.03 * dt), (b.d.an = ["special", min(90, t * 0.8)])) };
        },
      },
      /* 水月: 場が闇にしずむ。水にうつった月(自分と向かいあう所)だけが安全 */
      suigetsu: {
        ph: 3,
        w: (d, a, ph, f) => ((f.b.d.sg ?? -9e3) > f.f - 1500 ? 0 : 3.4),
        make: (f, b) => {
          b.d.sg = f.f;
          let n = 2,
            D = [118, 92],
            d = { at: [], t1: 0 },
            t0 = 26,
            ev = [[0, (f) => (f.emit("vanish"), f.emit("kspecial"))], [12, (f, b) => ((b.x = 0), (b.z = 0), f.emit("appear", { x: 0, z: 0 }))]];
          for (let k = 0; k < n; k++) {
            let T = t0;
            ev.push(
              [
                T,
                (f) => {
                  let x = -f.p.x,
                    z = -f.p.z,
                    r = hypot(x, z);
                  r < 4 && ((x = r > 0.3 ? (x / r) * 6.5 : 6.5), (z = r > 0.3 ? (z / r) * 6.5 : 0));
                  r > 9.6 && ((x *= 9.6 / r), (z *= 9.6 / r));
                  d.at.push([x, z, 2.7, T, D[k]]);
                  f.strike({ kind: "safe", on: "", x: 0, z: 0, safe: [[x, z, 2.7]], delay: D[k], act: 6, dmg: 34, kb: 4, look: "moon" });
                  f.emit("moon", { x, z });
                },
              ],
            );
            t0 += D[k] + 8;
          }
          return { dur: t0 + 50, rest: 20, d, ev, step: (f, b, t, dt) => (turnTo(b, f, 0.06 * dt), (b.d.an = ["special", t < 26 ? t : 30 + 3 * sin(t * 0.08)]), (b.d.chg = 1)) };
        },
      },
    },
  };
