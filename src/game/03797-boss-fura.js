/* 番外  風神雷神 — 雲の上の、けんか仲間
   ふたりでひとつの体力。前に立つほう(b)と、雲に乗ってまわりこむほう(b.d.o)が、いれかわりながら来る。
   片方の技に、もう片方を巻きこむと、頭にくる。二度つづくと、けんかになって、ふたりともくずれる。
   はさみうちを直前でよけると、正面からぶつかる。 */
var FR_KEN = 2,
  /** 0: 風神 / 1: 雷神 */
  frAt = (b, i) => (i === b.d.who ? b : b.d.o),
  frDist = (f, i) => {
    let q = frAt(f.b, i);
    return hypot(f.p.x - q.x, f.p.z - q.z);
  },
  /** 前に立つほうをかえる。ふたりのいる場所は、そのまま */
  frLead = (f, b, i) => {
    let D = b.d,
      o = D.o;
    if (D.who === i) return void D.run++;
    for (let k of ["x", "y", "z", "dir"]) [b[k], o[k]] = [o[k], b[k]];
    D.who = i;
    D.run = 0;
    D.sw = f.f;
    f.emit("frlead", { i, x: b.x, z: b.z });
  },
  frW = (f, i, w) => {
    let D = f.b.d;
    return w * (D.who === i ? (D.run < 1 ? 2 : 0.35) : D.run > 0 ? 2.4 : 0.3);
  },
  /** 巻きぞえをくった。n: いかりの数 */
  frKen = (f, b, i, n = 1) => {
    let D = b.d,
      q = frAt(b, i);
    if (f.over || D.kcd > 0 || b.st === "break" || b.st === "down" || b.st === "dead") return;
    D.ken += n;
    D.kcd = 80;
    D.itai[i] = 70;
    f.emit("makizoe", { i, n: D.ken, x: q.x, z: q.z });
    if (D.ken < FR_KEN) return;
    D.ken = 0;
    D.fight = 1;
    f.shots = f.shots.filter((s) => s.own);
    f.haz = f.haz.filter((h) => h.kind === "ring" && h.t >= 0);
    f.emit("kenka", { x: (b.x + D.o.x) / 2, z: (b.z + D.o.z) / 2 });
    f.topple(250);
  },
  frIn = (x, z, r = 12.3) => inArena(x, z, r),
  /** 雷ひとすじ。よけた先に相棒がいれば、当たる */
  frBolt = (f, k = 0, o = {}) => f.strike({ kind: "circle", on: "p", r: 1.85, delay: 45, lock: 17, act: 4, dmg: 14, kb: 6, look: "raku", own: 1, ff: 1, quiet: k, ...o }),
  frWind = (f, q, a, v, o = {}) => f.shoot({ kind: "tsumuji", x: q.x + sin(a) * 1.1, z: q.z + cos(a) * 1.1, y: 0.7, vx: sin(a) * v, vz: cos(a) * v, r: 0.72, dmg: 13, life: 300, cv: 0, sk: f.rnd(), ...o }),
  /** 雲から雲へ、ひとっとび */
  frHop = (q, d, u, h) => {
    let k = clampN(u, 0, 1);
    q.x = d[0] + (d[2] - d[0]) * k;
    q.z = d[1] + (d[3] - d[1]) * k;
    q.y = h * 4 * k * (1 - k);
  },
  FURA = {
    id: "fura",
    name: "風神雷神",
    title: "雲の上のけんか仲間",
    hp: 4900,
    poise: 210,
    rad: 1.15,
    gap: [38, 28, 18],
    song: "fura",
    stage: "kinun",
    level: 7,
    note: "ふたりでひと組の、嵐の神。片方の技に、もう片方を巻きこむと、けんかを始める。雷は、相棒のそばへさそおう。",
    init: (f, b) => {
      b.x = -1.9;
      b.z = 3;
      Object.assign(b.d, { who: 0, run: 0, sw: 0, ken: 0, kcd: 0, itai: [0, 0], fight: 0, duo: 0, sup: 200, side: 1, sideT: 300, act: null, o: { x: 1.9, z: 3, y: 0, dir: PI } });
    },
    hurt: (f, b) => {
      let L = [],
        o = b.d.o;
      b.y < 1.7 && L.push({ x: b.x, z: b.z, r: 0.95, k: 1, y: 1.4 });
      o.y < 1.7 && L.push({ x: o.x, z: o.z, r: 0.95, k: 1, y: 1.4 });
      return L;
    },
    solid: (f, b) => [b, b.d.o].filter((q) => q.y < 1).map((q) => ({ x: q.x, z: q.z, r: 0.8 })),
    tick: (f, b, dt) => {
      let D = b.d,
        o = D.o,
        p = f.p;
      D.kcd > 0 && (D.kcd -= dt);
      D.itai = D.itai.map((v) => max(0, v - dt));
      D.act && (D.act.t += dt) > 60 && (D.act = null);
      // 風の玉は、ゆれながらよってくる
      for (let s of f.shots)
        if (s.kind === "tsumuji" && !s.own) {
          let v = hypot(s.vx, s.vz),
            a = turn(atan2(s.vx, s.vz), atan2(p.x - s.x, p.z - s.z), 0.013 * dt) + 0.02 * sin(s.t * 0.07 + s.sk * 6) * dt;
          s.vx = sin(a) * v;
          s.vz = cos(a) * v;
        }
      if (b.st === "down" || b.st === "break" || b.st === "dead") {
        D.duo = 0;
        o.y = max(0, o.y - 0.15 * dt);
        // けんかは、つかみあい。しきりなおしは、肩をならべて
        let gap = b.st === "down" && D.fight ? 1.7 : 2.6,
          a = atan2(o.x - b.x, o.z - b.z),
          l = hypot(o.x - b.x, o.z - b.z);
        if (l > gap || b.st === "break") {
          let [x, z] = frIn(b.x + sin(a) * gap, b.z + cos(a) * gap);
          o.x += (x - o.x) * 0.09 * dt;
          o.z += (z - o.z) * 0.09 * dt;
        }
        if (b.st === "down" && D.fight) ((b.dir = turn(b.dir, a, 0.2 * dt)), (o.dir = turn(o.dir, a + PI, 0.2 * dt)));
        else o.dir = turn(o.dir, atan2(p.x - o.x, p.z - o.z), 0.06 * dt);
        return;
      }
      D.fight = 0;
      // 巻きぞえ: いま当たっている技の中に、相棒がいるか
      for (let n of f.haz) {
        if (!n.ff || n.fd || n.t < 0 || n.t > n.act) continue;
        let i = 1 - n.own,
          q = frAt(b, i);
        if (q.y < 1.5 && inHazard(n, q.x, q.z)) {
          n.fd = 1;
          frKen(f, b, i);
          if (b.st === "down") return;
        }
      }
      if (D.duo) return;
      // 相棒: こよみをはさんで、まわりこむ
      (D.sideT -= dt) < 0 && ((D.sideT = 240 + f.rnd() * 200), (D.side = f.rnd() < 0.5 ? -1 : 1));
      let a = atan2(b.x - p.x, b.z - p.z) + D.side * 2.05,
        [x, z] = frIn(p.x + sin(a) * 6.6, p.z + cos(a) * 6.6, 11.4),
        dx1 = x - o.x,
        dz1 = z - o.z,
        l = hypot(dx1, dz1),
        v = (D.itai[1 - D.who] > 0 ? 0 : f.over ? 1.2 : min(l * 1.4, 3.1)) / 60;
      l > 0.1 && ((o.x += (dx1 / l) * v * dt), (o.z += (dz1 / l) * v * dt));
      // ふたりが、かさならないように
      let ex = o.x - b.x,
        ez = o.z - b.z,
        e = hypot(ex, ez) || 0.01;
      e < 2.3 && ((o.x += (ex / e) * 0.06 * dt), (o.z += (ez / e) * 0.06 * dt));
      o.y += (0.35 - o.y) * 0.08 * dt;
      o.dir = turn(o.dir, atan2(p.x - o.x, p.z - o.z), 0.05 * dt);
      // 二の段からは、うしろから手を出す
      if (b.phase > 1 && !f.over && b.st === "move" && !f.drill && !D.itai[1 - D.who] && (D.sup -= dt) < 0) {
        D.sup = [0, 250, 190][b.phase - 1] * (0.8 + f.rnd() * 0.4);
        D.act = { t: 0 };
        f.emit("frsup", { i: 1 - D.who });
        if (D.who === 0) frBolt(f, 1, { delay: 54, dmg: 13 });
        else frWind(f, o, o.dir, 5.2, { dmg: 11 });
      }
    },
    idle: (f, b, dt) => {
      b.y += (0.35 - b.y) * 0.1 * dt;
      b.d.duo = 0;
      stalk(f, b, dt, { near: 3.4, far: 5.6, v: 3.6, side: 1.8, rate: 0.06 });
    },
    roar: (f, b) => {
      for (let j = 0; j < b.phase; j++) f.strike({ kind: "ring", r0: 1.2, r: 15, v: 10.5, w: 0.85, delay: 6 + j * 34, dmg: 13, look: "gale" });
    },
    moves: {
      /* つむじ風: 袋の口から、風の玉がつぎつぎに */
      tsumuji: {
        w: (d, a, ph, f) => frW(f, 0, f.shots.length > 3 ? 0 : frDist(f, 0) > 4 ? 2.4 : 1),
        make: (f, b) => {
          frLead(f, b, 0);
          let n = [3, 4, 6][b.phase - 1],
            P = [17, 15, 12][b.phase - 1],
            d = { n, P, W: 36 },
            ev = [[0, (f) => f.emit("fukuro", { s: 0 })]];
          for (let k = 0; k < n; k++)
            ev.push([
              d.W + k * P,
              (f, b) => {
                let a = b.dir + (k - (n - 1) / 2) * 0.34 * (k % 2 ? 1 : -1);
                frWind(f, b, a, 6 + b.phase * 0.5, { i: k });
                f.emit("tsumuji", { k });
              },
            ]);
          return { dur: d.W + n * P + 30, rest: 18, d, ev, step: (f, b, t, dt) => turnTo(b, f, 0.05 * dt) };
        },
      },
      /* 風袋: 口をしぼって、いっきに吹く。風下に立つと、おし流される */
      fukuro: {
        w: (d, a, ph, f) => frW(f, 0, frDist(f, 0) < 8 ? 2.4 : 1),
        make: (f, b) => {
          frLead(f, b, 0);
          let two = b.phase > 1,
            W = [50, 46, 42][b.phase - 1],
            T = 54,
            d = { W, T, C: W + T + 20, n: two ? 2 : 1 },
            ev = [];
          for (let k = 0; k < d.n; k++)
            ev.push(
              [k * d.C, (f) => (f.emit("fukuro", { s: 1 }), (d.h = f.strike({ kind: "sector", r: 9.4, h: 0.5, delay: W, act: T, dmg: 17, kb: 13, follow: 1, look: "toppu", own: 0, ff: 1 })))],
              [k * d.C + W, (f) => f.emit("toppu")],
            );
          return {
            dur: d.n * d.C + 14,
            rest: 26,
            d,
            ev,
            step: (f, b, t, dt) => {
              let c = t % d.C;
              if (c < W - 10) turnTo(b, f, 0.075 * dt);
              else if (c < W + T) turnTo(b, f, (b.phase > 2 ? 0.013 : 0.009) * dt);
              else turnTo(b, f, 0.05 * dt);
              let h = d.h,
                p = f.p;
              // 風下
              if (h && h.t >= 0 && h.t <= h.act && p.st !== "dodge" && inHazard(h, p.x, p.z)) ((p.x += (sin(h.a) * 4.2 * dt) / 60), (p.z += (cos(h.a) * 4.2 * dt) / 60));
            },
          };
        },
      },
      /* 風のり: 雲ごと、まっすぐ通りぬける */
      kazenori: {
        w: (d, a, ph, f) => frW(f, 0, frDist(f, 0) > 4.5 ? 2.8 : 1.2),
        make: (f, b) => {
          frLead(f, b, 0);
          let n = [1, 2, 3][b.phase - 1],
            d = { n, k: 0, run: 0, s: 0, w0: 44, L: 17 },
            line = (f, q) => f.strike({ kind: "line", f: 0.4, len: d.L, w: 2.3, delay: q, act: 0, dmg: 0, look: "dash" });
          return {
            dur: 9999,
            rest: 26,
            d,
            ev: [[0, (f) => (line(f, 44), f.emit("fukuro", { s: 2 }))]],
            step: (f, b, t, dt) => {
              d.s += dt;
              if (!d.run) {
                d.s < d.w0 - 13 && turnTo(b, f, 0.09 * dt);
                if (d.s >= d.w0) {
                  d.run = 1;
                  d.s = 0;
                  f.emit("kazenori");
                  f.strike({ kind: "circle", f: 0.6, r: 1.45, delay: 0, act: 80, dmg: 19, kb: 9, follow: 1, look: "none", push: b.dir, own: 0, ff: 1 });
                }
                return;
              }
              if (d.run === 1) {
                advance(b, 27, dt);
                if (d.s * (27 / 60) > d.L || (hypot(b.x, b.z) > 11.6 && d.s > 8)) {
                  f.haz = f.haz.filter((u) => u.mv !== b.mv);
                  d.k++;
                  d.run = d.k >= n ? 2 : 0;
                  d.s = 0;
                  if (!d.run) ((d.w0 = 32), (b.dir = f.angTo()), line(f, 32));
                }
              } else if (d.s > 22) f.endMove();
            },
          };
        },
      },
      /* 撥打ち: 右、左。しまいに、二本そろえて地を打つ */
      bachi: {
        w: (d, a, ph, f) => frW(f, 1, frDist(f, 1) < 5 ? 3.4 : 0.5),
        make: (f, b) => {
          frLead(f, b, 1);
          let n = [2, 3, 5][b.phase - 1],
            W = 34,
            P = [22, 19, 16][b.phase - 1],
            s = f.rnd() < 0.5 ? 1 : -1,
            E = W + n * P + 30,
            ev = [[0, (f) => f.emit("frgrunt", { i: 1 })]];
          for (let k = 0; k < n; k++) ev.push([W + k * P - (k ? P : W), (f) => f.strike({ kind: "sector", r: 4.1, h: 0.85, da: (k % 2 ? 1 : -1) * s * 0.3, delay: k ? P : W, act: 3, dmg: 14, kb: 5, look: "bachi", quiet: k ? 1 : 0 })], [W + k * P, (f) => f.emit("bachi", { k })]);
          ev.push([E - 34, (f) => f.strike({ kind: "circle", f: 2, r: 2.7, delay: 34, act: 4, dmg: 23, kb: 10, look: "raku", own: 1, ff: 1 })], [E, (f, b) => (f.emit("bachi", { k: 9 }), b.phase > 1 && f.strike({ kind: "ring", f: 2, r0: 1.6, r: 12, v: 10, w: 0.8, delay: 8, dmg: 12, look: "bolt" }))]);
          return {
            dur: E + 42,
            d: { n, W, P, E, s },
            ev,
            step: (f, b, t, dt) => {
              if (t < E - 16) turnTo(b, f, (t < W ? 0.09 : 0.045) * dt);
              if (t > W - 10 && t < E - 20 && f.dist() > 2.3) advance(b, 6, dt);
            },
          };
        },
      },
      /* 雷太鼓: ひと打ちごとに、足もとへ落ちる。間は、太鼓のとおり */
      taiko: {
        w: (d, a, ph, f) => frW(f, 1, frDist(f, 1) > 4 ? 3 : 1.6),
        make: (f, b) => {
          frLead(f, b, 1);
          let R = [
              [0, 32, 64, 96],
              [0, 30, 60, 76, 106, 122],
              [0, 26, 52, 66, 80, 106, 120, 134],
            ][b.phase - 1],
            W = 30,
            d = { R, W },
            ev = [[0, (f) => f.emit("frgrunt", { i: 1 })]];
          R.forEach((x, k) => ev.push([W + x, (f) => (f.emit("frdon", { k }), frBolt(f, k))]));
          return { dur: W + R[R.length - 1] + 66, rest: 24, d, ev, step: (f, b, t, dt) => turnTo(b, f, 0.05 * dt) };
        },
      },
      /* 稲妻: 地をはしる、いくすじもの光。二度めは、すきまを打つ */
      inazuma: {
        w: (d, a, ph, f) => frW(f, 1, frDist(f, 1) > 3.4 ? 2.4 : 1.2),
        make: (f, b) => {
          frLead(f, b, 1);
          let m = [2, 2, 3][b.phase - 1],
            W = 46,
            P = [44, 40, 34][b.phase - 1],
            d = { m, W, P },
            ev = [[0, (f) => f.emit("frgrunt", { i: 1 })]];
          for (let k = 0; k < m; k++)
            ev.push(
              [
                4 + k * P,
                (f, b) => {
                  k || (d.a = f.angTo());
                  let n = (b.phase > 1 ? 7 : 5) - (k % 2);
                  for (let j = 0; j < n; j++) f.strike({ kind: "line", on: "", x: b.x, z: b.z, a: d.a + (j - (n - 1) / 2) * 0.4, len: 18, w: 1.25, delay: W, act: 6, dmg: 16, kb: 6, look: "inazuma", own: 1, ff: 1, quiet: j ? 1 : 0, i: j });
                },
              ],
              [4 + k * P + W, (f) => f.emit("inazuma", { k })],
            );
          return { dur: 4 + m * P + W + 26, rest: 24, d, ev, step: (f, b, t, dt) => t < 4 && turnTo(b, f, 0.4 * dt) };
        },
      },
      /* いれかわり: 前のほうがさがり、うしろのほうが、とびおりて来る */
      kawari: {
        w: (d, a, ph, f) => (f.f - f.b.d.sw > 420 ? 2.6 : 0.7),
        make: (f, b) => {
          let D = b.d;
          frLead(f, b, 1 - D.who);
          D.duo = 1;
          let A = 42,
            two = b.phase > 1,
            d = { T: 16, A, two, i: D.who, j: null, B: 16 + A + 14 };
          return {
            dur: 16 + A + (two ? 78 : 44),
            rest: 22,
            d,
            ev: [
              [2, (f) => f.emit("kawari", { i: d.i })],
              [
                16,
                (f, b) => {
                  let [x, z] = frIn(f.p.x, f.p.z, 11.6),
                    o = D.o,
                    a = atan2(o.x - f.p.x, o.z - f.p.z),
                    [x2, z2] = frIn(f.p.x + sin(a) * 6.4, f.p.z + cos(a) * 6.4, 11.2);
                  d.q = [b.x, b.z, x, z];
                  d.r = [o.x, o.z, x2, z2];
                  f.strike({ kind: "circle", on: "", x, z, r: 2.9, delay: A, act: 4, dmg: 22, kb: 9, look: d.i ? "raku" : "oroshi" });
                },
              ],
              [16 + A, (f, b) => (f.emit("chakuchi", { i: d.i, x: b.x, z: b.z }), f.strike({ kind: "ring", r0: 2, r: 12, v: 9.5, w: 0.8, delay: 8, dmg: 12, look: d.i ? "bolt" : "gale" }))],
              ...(two ? [[16 + A + 6, (f) => (d.i ? frWind(f, D.o, D.o.dir, 6.5) : frBolt(f, 0, { delay: 40 }), (D.act = { t: 0 }), f.emit("frsup", { i: 1 - d.i }))]] : []),
            ],
            step: (f, b, t, dt) => {
              if (t < 16) turnTo(b, f, 0.2 * dt);
              else if (t < 16 + A) {
                let u = (t - 16) / A;
                b.air = u < 0.96;
                frHop(b, d.q, u, 5.2);
                frHop(D.o, d.r, u * 1.15, 1.6);
              } else ((b.y = 0), (b.air = !1), (D.duo = 0));
            },
          };
        },
      },
      /* はさみうち: ふた手から、いっしょにつっこむ。直前でよければ、はちあわせ */
      hasami: {
        w: (d, a, ph, f) => ((f.b.d.hs ?? -9e3) > f.f - 520 ? 0 : 2.8),
        make: (f, b) => {
          let D = b.d;
          D.hs = f.f;
          D.duo = 1;
          let n = [1, 2, 2][b.phase - 1],
            G = 38, // 位置につく
            W = [48, 44, 38][b.phase - 1],
            V = 30,
            L = 15,
            R = (L / V) * 60,
            C = G + W + R + 16,
            d = { n, G, W, R, C, k: -1, j0: 0, hit: 0 };
          return {
            dur: n * C + 24,
            rest: 30,
            d,
            ev: [[0, (f) => f.emit("hasami")]],
            step: (f, b, t, dt) => {
              let o = D.o,
                p = f.p,
                k = min(n - 1, floor(t / C)),
                c = t - k * C;
              if (k !== d.k) {
                // 左右、同じ遠さに立つ
                d.k = k;
                d.on = 0;
                let m = atan2(-p.x, -p.z) + (hypot(p.x, p.z) < 1 ? f.rnd() * TAU : 0),
                  s = f.rnd() < 0.5 ? 1 : -1;
                d.a = [m + s * 0.85, m - s * 0.85];
              }
              [b, o].forEach((q, i) => {
                if (c < G) {
                  let [x, z] = frIn(p.x + sin(d.a[i]) * 7, p.z + cos(d.a[i]) * 7, 12);
                  q.x += (x - q.x) * 0.13 * dt;
                  q.z += (z - q.z) * 0.13 * dt;
                  q.y += (0.5 - q.y) * 0.1 * dt;
                  q.dir = turn(q.dir, atan2(p.x - q.x, p.z - q.z), 0.2 * dt);
                } else if (c < G + W - 14) q.dir = turn(q.dir, atan2(p.x - q.x, p.z - q.z), 0.1 * dt);
              });
              if (c >= G && !d.on) {
                d.on = 1;
                d.H = [b, o].map((q, i) => f.strike({ kind: "line", on: "", x: q.x, z: q.z, a: q.dir, len: L, w: 2, delay: W, act: 0, dmg: 0, look: "dash", quiet: i }));
              }
              if (d.on === 1 && c < G + W) d.H.forEach((h, i) => ((h.a = [b, o][i].dir), (h.x = [b, o][i].x), (h.z = [b, o][i].z)));
              if (d.on === 1 && c >= G + W) {
                d.on = 2;
                d.j0 = f.stats.just;
                f.emit("kazenori", { duo: 1 });
                d.J = [b, o].map((q, i) => f.strike({ kind: "circle", on: "", x: q.x, z: q.z, r: 1.4, delay: 0, act: R, dmg: 18, kb: 9, look: "none", push: q.dir }));
              }
              if (d.on === 2) {
                [b, o].forEach((q, i) => {
                  let v = (V / 60) * dt;
                  if (c < G + W + R) {
                    let [x, z] = frIn(q.x + sin(q.dir) * v, q.z + cos(q.dir) * v, 12);
                    q.x = x;
                    q.z = z;
                  }
                  d.J[i].x = q.x + sin(q.dir) * 0.6;
                  d.J[i].z = q.z + cos(q.dir) * 0.6;
                });
                // 直前でよけられたら、鼻と鼻
                if (f.stats.just > d.j0) {
                  f.haz = f.haz.filter((h) => h.mv !== b.mv);
                  D.duo = 0;
                  D.kcd = 0;
                  let [x, z] = [(b.x + o.x) / 2, (b.z + o.z) / 2],
                    a = atan2(o.x - b.x, o.z - b.z);
                  b.x = x - sin(a) * 0.8;
                  b.z = z - cos(a) * 0.8;
                  o.x = x + sin(a) * 0.8;
                  o.z = z + cos(a) * 0.8;
                  f.emit("hachiawase", { x, z });
                  frKen(f, b, 1 - D.who, FR_KEN);
                }
              }
            },
          };
        },
      },
      /* 風雷陣: 風神が吸いよせ、雷神がまん中で、大太鼓を打つ */
      suiyose: {
        ph: 2,
        w: (d, a, ph, f) => ((f.b.d.sy ?? -9e3) > f.f - 1100 ? 0 : 3),
        make: (f, b) => {
          frLead(f, b, 1);
          let D = b.d,
            A = 40,
            W = 112,
            n = b.phase > 2 ? 2 : 1,
            d = { A, W, E: A + W, n };
          D.sy = f.f;
          D.duo = 1;
          return {
            dur: A + W + (n > 1 ? 74 : 0) + 56,
            rest: 40,
            d,
            ev: [
              [0, (f) => f.emit("kawari", { i: 1 })],
              [A, (f) => (f.emit("suiyose"), f.strike({ kind: "circle", on: "", x: 0, z: 0, r: 6.2, delay: W, act: 6, dmg: 32, kb: 12, look: "oodaiko" }))],
              ...[0, 28, 52, 72, 88, 100].map((x, k) => [A + x, (f) => f.emit("frdon", { k, big: 1 })]),
              [A + W, (f) => (f.emit("oodaiko"), f.strike({ kind: "ring", on: "", x: 0, z: 0, r0: 5.6, r: 15, v: 10, w: 0.85, delay: 10, dmg: 13, look: "bolt" }))],
              ...(n > 1 ? [[A + W + 14, (f) => f.strike({ kind: "sector", on: "", x: 0, z: 0, r0: 5, r: 14, h: PI, delay: 60, act: 6, dmg: 26, kb: 6, look: "oodaiko" })], [A + W + 74, (f) => f.emit("oodaiko", { out: 1 })]] : []),
            ],
            step: (f, b, t, dt) => {
              let o = D.o,
                p = f.p;
              b.x += (0 - b.x) * 0.12 * dt;
              b.z += (0 - b.z) * 0.12 * dt;
              b.y += ((t < A ? 1.2 : t < A + W + 74 * (n - 1) ? 0.9 : 0.2) - b.y) * 0.1 * dt;
              turnTo(b, f, 0.06 * dt);
              // 風神は、こよみのむかいで口をあける
              t < 12 && (d.oa = atan2(-p.x, -p.z));
              let ox = sin(d.oa) * 10.4,
                oz = cos(d.oa) * 10.4;
              o.x += (ox - o.x) * 0.09 * dt;
              o.z += (oz - o.z) * 0.09 * dt;
              o.y += (1 - o.y) * 0.1 * dt;
              o.dir = turn(o.dir, d.oa + PI, 0.1 * dt);
              if (t > A && t < A + W - 4) {
                let l = hypot(p.x, p.z) || 1,
                  v = (2.9 * smoothN((t - A) / 20) * min(1, l / 1.5) * dt) / 60;
                p.x -= (p.x / l) * v;
                p.z -= (p.z / l) * v;
              }
            },
          };
        },
      },
      /* 大嵐: ふたりとも雲の上へ。風の壁がまわり、雷がふる。しまいに、つづけて落ちてくる */
      ran: {
        ph: 3,
        w: (d, a, ph, f) => ((f.b.d.rn ?? -9e3) > f.f - 1500 ? 0 : 3.4),
        make: (f, b) => {
          let D = b.d,
            U = 40,
            T = 236,
            A = 40,
            v = 0.62 * (f.rnd() < 0.5 ? 1 : -1),
            L = U + T + 8,
            d = { U, T, L, A, v, f: [0, 0] },
            ev = [
              [0, (f) => f.emit("kawari", { i: 2 })],
              [U - 24, (f) => [0, 1].forEach((k) => f.strike({ kind: "line", on: "", x: 0, z: 0, a: d.v + k * PI, len: 14, w: 1.5, delay: 56, act: T - 40, dmg: 12, kb: 7, look: "kazekabe", sweep: v, quiet: k }))],
              [U + 32, (f) => f.emit("oarashi")],
            ];
          D.rn = f.f;
          D.duo = 1;
          for (let k = 0; k < 6; k++) ev.push([U + 20 + k * 32, (f) => (f.emit("frdon", { k }), frBolt(f, k, { ff: 0, r: 1.7, dmg: 11 }))]);
          [0, 1].forEach((i) =>
            ev.push(
              [
                L + i * 34,
                (f) => {
                  let [x, z] = frIn(f.p.x, f.p.z, 11.6);
                  (d.q ||= [])[i] = [x, z];
                  f.strike({ kind: "circle", on: "", x, z, r: 2.9, delay: A, act: 4, dmg: 18, kb: 8, look: i ? "oroshi" : "raku", quiet: i });
                },
              ],
              [L + i * 34 + A, (f) => (f.emit("chakuchi", { i: 1 - i, x: d.q[i][0], z: d.q[i][1] }), f.strike({ kind: "ring", on: "", x: d.q[i][0], z: d.q[i][1], r0: 2, r: 12, v: 9.5, w: 0.8, delay: 8, dmg: 12, look: i ? "gale" : "bolt" }))],
            ),
          );
          return {
            dur: L + 34 + A + 54,
            rest: 50,
            d,
            ev,
            step: (f, b, t, dt) => {
              [frAt(b, 1), frAt(b, 0)].forEach((q, i) => {
                let u = t - L - i * 34;
                if (u < 0) {
                  q.y += ((t < 14 ? 0 : 10.5) - q.y) * 0.09 * dt;
                  q.dir = turn(q.dir, atan2(f.p.x - q.x, f.p.z - q.z), 0.05 * dt);
                } else if (u < A) {
                  let [x, z] = d.q[i];
                  q.x += (x - q.x) * 0.2 * dt;
                  q.z += (z - q.z) * 0.2 * dt;
                  q.y = 10.5 * (1 - (u / A) ** 2.4);
                } else q.y = 0;
              });
              b.air = b.y > 1;
              t > L + 34 + A + 6 && (D.duo = 0);
            },
          };
        },
      },
    },
  };
function smoothN(i) {
  i = clampN(i, 0, 1);
  return i * i * (3 - 2 * i);
}
