// 画面なしで戦いを回し、勝率・時間・技ごとの被害を調べる。
//   node tools/balance.mjs [boss|all|michi|today|tegara] [回数] [つよさ 0=やさしい 1=ふつう 2=きびしい] [お守り] [奥義]
import { readFileSync, readdirSync } from "node:fs";
const dir = new URL("../src/game/", import.meta.url).pathname;
const src = readdirSync(dir).filter((f) => /^0/.test(f)).sort().map((f) => readFileSync(dir + f, "utf8")).join("\n");
const G = new Function(src + "\nreturn { Fight, BOSSES, ORDER, EXTRA, inHazard, DODGE, FUDA, fudaSum, fudaDraw, michiFoe, michiOrder, TOKU, SON, dayFight, dayOpts, dayAdd, TEGARA };")();
const { Fight, BOSSES, inHazard } = G;
const [who = "all", N = 200, ease = 1, charm = "", ok = "kyubi"] = process.argv.slice(2);

const rng = (s) => () => ((s = (s * 1664525 + 1013904223) >>> 0), s / 4294967296);
/** miss: 予告を見落とす率 / lead: よけ始めの平均(当たる何フレーム前か) / jit: そのぶれ / greed: 予告中も殴り続ける度合い */
const SKILL = {
  はじめて: { miss: 0.3, lead: 13, jit: 9, greed: 0.75, react: 20, just: 0 },
  ふつう: { miss: 0.12, lead: 9, jit: 5, greed: 0.5, react: 14, just: 0 },
  うまい: { miss: 0.03, lead: 6, jit: 2, greed: 0.35, react: 11, just: 1 },
};
function bot(sk, r) {
  const seen = new Map();
  let holdF = 0, prevIn = {};
  return (f) => {
    const p = f.p, b = f.b, o = { mx: 0, mz: 0 };
    const plan = (h) => {
      let q = seen.get(h);
      if (!q) seen.set(h, (q = { miss: r() < sk.miss, lead: Math.max(2, sk.lead + (r() * 2 - 1) * sk.jit), born: f.f }));
      return q;
    };
    const dm = f.b.mv && f.b.mv.id === "daruma" && f.b.mv.d;
    if (dm && dm.R.some(([a, u], k) => f.b.t > u - 6 && f.b.t < u + dm.L)) {
      const k = dm.R.findIndex(([a, u]) => f.b.t < u + dm.L);
      if (!plan(dm.R[k]).miss) return (prevIn = o);
    }
    // 四つ: 打ちつづけて押しかえす
    if (p.st === "kumi") return f.f % [14, 11, 8][sk.react > 20 ? 0 : sk.react > 13 ? 1 : 2] === 0 ? { ...o, attack: 1 } : o;
    // 一騎打ち: 光るまで待ち、光ったら振る
    const ik = f.b.mv && f.b.mv.id === "ikki" && f.b.mv.d;
    if (ik && !ik.st && f.b.t > 30) {
      if (!plan(ik).miss) return (prevIn = o);
    } else if (ik && ik.st === 1 && !plan(ik).miss && f.b.t >= ik.G + sk.react + 4 + (plan(ik).lead & 3)) {
      if (f.f % 5 === 0) return (prevIn = { ...o, attack: 1 });
    }
    let soon = 99, dir = null, must = null, run = null;
    for (const h of f.haz) {
      const q = plan(h);
      if (q.miss || f.f - q.born < sk.react || (!h.dmg && h.look !== "dash" && h.look !== "dive" && h.look !== "oyogi")) continue;
      const T = -h.t, k = h.kind;
      if (k === "ring") {
        if (h.t < -8) continue;
        if (h.v < 0) {
          // しまってくる輪は、外へぬける
          const d = h.rr - h.w / 2 - 0.2 - Math.hypot(p.x - h.x, p.z - h.z), eta = (d / -h.v) * 60;
          if (eta > -4 && eta < 40 && eta < soon) { soon = eta; if (eta <= Math.min(q.lead, 9)) must = Math.atan2(p.x - h.x, p.z - h.z); }
          continue;
        }
        const d = Math.hypot(p.x - h.x, p.z - h.z) - h.rr - h.w / 2 - 0.2, eta = (d / h.v) * 60;
        if (eta > -4 && eta < 40 && eta < soon) { soon = eta; if (eta <= Math.min(q.lead, 9)) must = Math.atan2(h.x - p.x, h.z - p.z); }
        continue;
      }
      if (h.t > h.act) continue;
      if (h.vz) {
        // よせてくる壁: 切れめへ走り、まにあわなければ、くぐりぬける
        const eta = Math.max(0, -h.t) + ((p.z - h.z + h.w / 2 + 0.3) / h.vz) * 60, g = f.haz.filter((o) => o.vz && o.k === h.k), gx = g.length > 1 ? (Math.min(g[0].x + g[0].len, g[1].x + g[1].len) + Math.max(g[0].x, g[1].x)) / 2 : 0;
        if (eta < -4 || p.x < h.x - 0.3 || p.x > h.x + h.len + 0.3) continue;
        if (eta < 90 && eta < soon) { soon = eta; run = Math.atan2(gx - p.x, 0); if (eta <= Math.min(q.lead, 9)) must = 0; }
        continue;
      }
      const live = h.sweep && h.t >= 0;
      const at = live ? { ...h, a: h.a + (h.sweep / 60) * 10, w: h.w + 0.8 } : !h.dmg ? { ...h, w: h.w + 0.8 } : h;
      if (!inHazard(at, p.x, p.z) && !(live && inHazard(h, p.x, p.z))) continue;
      if (T > 70 && h.look !== "breath") continue;
      const eta = Math.max(0, live ? 6 : T);
      // いちばん近い逃げ道を 16 方向からさがす
      let best = null, bd = 9;
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        for (let d = 0.5; d < (h.look === "breath" ? 26 : 8); d += 0.5) {
          const x = p.x + Math.sin(a) * d, z = p.z + Math.cos(a) * d;
          if (Math.hypot(x, z) > 13) break;
          if (!f.haz.some((g) => g.kind !== "ring" && g.dmg && -g.t < T + 14 && g.t <= g.act && inHazard(g, x, z))) { if (d < bd) (bd = d), (best = a); break; }
        }
      }
      if (eta < soon) {
        soon = eta; run = best; dir = best;
        const walk = (bd / 6) * 60 + 4;
        if (eta > walk + 24 * (1 - sk.greed)) run = null; // まだ殴れる
        if (eta <= q.lead && (sk.just || bd > 0.3)) must = best ?? Math.atan2(p.x - b.x, p.z - b.z) + 1.5;
      }
    }
    // 追ってくる回転からは、離れながら横へまわる
    const fol = f.haz.find((h) => h.follow && h.dmg && h.t > -26 && h.t < h.act && f.dist() < h.r + 3.2);
    if (fol && !plan(fol).miss) {
      const a = Math.atan2(p.x - b.x, p.z - b.z), w = Math.hypot(p.x, p.z), c = Math.sin(a) * -p.z + Math.cos(a) * p.x > 0 ? -1 : 1;
      run = a + c * (w > 10 ? 1.35 : 0.5);
      if (f.dist() < fol.r + 0.5 && fol.t > -6) must = run;
    }
    for (const s of f.shots) {
      if (s.own) continue;
      const q = plan(s), vx = s.vx, vz = s.vz, v = Math.hypot(vx, vz);
      if (q.miss || v < 1) continue;
      const rx = p.x - s.x, rz = p.z - s.z, t = (rx * vx + rz * vz) / (v * v), off = Math.hypot(rx - vx * t, rz - vz * t);
      if (t < 0 || t > 1.2 || off > s.r + 0.6) continue;
      const eta = Math.max(0, (Math.hypot(rx, rz) - s.r - 0.4) / v) * 60;
      if (eta < soon) {
        soon = eta;
        const side = rx * vz - rz * vx > 0 ? 1 : -1, a = Math.atan2(vx, vz);
        run = a + side * 1.57;
        if (eta <= Math.min(q.lead, 10)) must = a + side * 1.9;
      }
    }
    if (must !== null && f.p.dodges > 0) { o.mx = Math.sin(must); o.mz = Math.cos(must); o.dodge = !prevIn.dodge; prevIn = o; return o; }
    if (run !== null) { o.mx = Math.sin(run); o.mz = Math.cos(run); prevIn = o; return o; }
    if (p.hp < 48 && p.heals > 0 && (soon > 50) && f.dist() > 4.5 && p.st === "idle") o.heal = !prevIn.heal;
    if (p.hp < 48 && p.heals > 0 && soon > 40 && f.dist() <= 4.5) { const a = Math.atan2(p.x - b.x, p.z - b.z); o.mx = Math.sin(a); o.mz = Math.cos(a); prevIn = o; return o; }
    const n = f.near(), open = b.st !== "break" && !b.gone && b.vis > 0.5;
    if (open && p.gauge >= 100 && (f.ok !== "tsuki" || n < 7) && soon > 25 && r() < 0.1) o.special = 1;
    if (open && n < 6 && p.cd <= 0 && soon > 30 && r() < 0.05) o.thrust = 1;
    if (n < 2.4 && open) { if (f.f % 6 === 0 && (b.st === "down" || r() < 0.75)) o.attack = 1; }
    else if (n < 80) { const a = f.aimDir(), w = 0.25 * Math.sin(f.f / 60); o.mx = Math.sin(a + w); o.mz = Math.cos(a + w); if (n < 3) (o.mx *= 0.5), (o.mz *= 0.5); }
    prevIn = o;
    return o;
  };
}
/** 今日の一番を、N 日ぶん。きまりごとの勝率も出す */
if (who === "today") {
  const { TOKU, SON, dayFight, dayOpts, dayAdd } = G, U = {}, cnt = {};
  for (const [nm, sk] of Object.entries(SKILL)) {
    let w = 0;
    for (let i = 0, k = 20260101; i < +N; i++, k = dayAdd(k, 1)) {
      const q = dayFight(k), f = new Fight(BOSSES[q.id], { ...dayOpts(q), ease: +ease }), b = bot(sk, rng(i * 31 + 5));
      while (!f.over && f.f < 60 * 420) f.step(b(f));
      const v = f.over === "win" ? 1 : 0;
      w += v;
      for (const x of [TOKU[q.a].name, SON[q.b].name, BOSSES[q.id].name]) { const c = ((U[x] ||= {})[nm] ||= [0, 0]); c[0] += v; c[1]++; }
    }
    console.log(`${nm.padEnd(5, "　")} 勝率 ${((w / N) * 100).toFixed(0)}%`);
  }
  for (const [x, c] of Object.entries(U)) console.log(x.padEnd(9, "　"), Object.values(c).map(([a, b]) => `${((a / b) * 100).toFixed(0).padStart(3)}%`).join(" "), Object.values(c)[0][1]);
  process.exit();
}
/** 百鬼の道を、たおれるまで進む */
if (who === "michi") {
  const { ORDER, EXTRA, fudaSum, fudaDraw, michiFoe, michiOrder } = G;
  for (const [nm, sk] of Object.entries(SKILL)) {
    const R = [], T = [], pick = {};
    for (let s = 1; s <= +N; s++) {
      const r = rng(s * 97 + 3), got = {};
      let o = [], i = 0, t = 0, c = { hp: 100 };
      for (; i < 40; i++) {
        if (i >= o.length) o = o.concat(michiOrder([...ORDER, ...EXTRA], o[i - 1], r));
        const f = new Fight(BOSSES[o[i]], { seed: s * 7919 + i, ease: +ease, charm: fudaSum(charm, got), foe: michiFoe(i), ...c }), b = bot(sk, rng(s * 31 + i));
        while (!f.over && f.f < 60 * 420) f.step(b(f));
        t += f.f / 60;
        if (f.over !== "win") break;
        const L = fudaDraw(got, i + 1, r), k = L[(r() * L.length) | 0];
        got[k] = (got[k] || 0) + 1;
        pick[k] = (pick[k] || 0) + 1;
        const q = fudaSum(charm, got);
        c = { hp: Math.min(100 + (q.hp || 0), f.p.hp + 25 + (q.rest || 0) + (k === "inochi" ? 20 : 0)), heals: Math.min(3 + (q.heals || 0), f.p.heals + 1), gauge: f.p.gauge, saved: f.p.saved };
      }
      R.push(i), T.push(t);
    }
    R.sort((a, b) => a - b);
    console.log(`${nm.padEnd(5, "　")} 進んだ数 まん中 ${R[R.length >> 1]} (${R[0]}〜${R[R.length - 1]})  平均 ${(R.reduce((a, b) => a + b, 0) / R.length).toFixed(1)}  時間 ${(T.reduce((a, b) => a + b, 0) / T.length / 60).toFixed(1)}分`);
  }
  process.exit();
}
/** 手柄帳: うまいボットが、ふつうに勝ったときに、それぞれの目あてをどれだけ満たすか */
if (who === "tegara") {
  const U = {}, W = { oks: 0, ten: 0, hard: 0, michi: 0, day: 0 };
  for (const id of Object.keys(BOSSES))
    for (let s = 1; s <= +N; s++) {
      const f = new Fight(BOSSES[id], { seed: s * 7919, ease: +ease, charm, ok }), b = bot(SKILL.うまい, rng(s * 31 + 5));
      while (!f.over && f.f < 60 * 420) f.step(b(f));
      if (f.over !== "win") continue;
      for (const [k, q] of Object.entries(G.TEGARA)) if (!q.of || q.of === id) ((U[k] ||= [0, 0])[1]++, q.ok(f, W) && U[k][0]++);
    }
  for (const [k, [a, b]] of Object.entries(U)) console.log(G.TEGARA[k].name.padEnd(9, "　"), `${((a / b) * 100).toFixed(0).padStart(3)}%`, `${a}/${b}`);
  process.exit();
}
const avg = (a) => a.reduce((x, y) => x + y, 0) / (a.length || 1);
for (const id of who === "all" ? Object.keys(BOSSES) : [who]) {
  console.log(`\n■ ${BOSSES[id].name}`);
  for (const [nm, sk] of Object.entries(SKILL)) {
    let win = 0; const T = [], D = [], left = [], by = {}, use = {}, ph = [0, 0, 0, 0];
    for (let s = 1; s <= +N; s++) {
      const f = new Fight(BOSSES[id], { seed: s * 7919, ease: +ease, charm, ok }), b = bot(sk, rng(s * 31 + 5));
      while (!f.over && f.f < 60 * 420) {
        f.step(b(f));
        for (const e of f.ev) {
          if (e.type === "ouch") { const k = f.lastMv || "?"; by[k] = (by[k] || 0) + e.d; }
          if (e.type === "move") { f.lastMv = e.id; use[e.id] = (use[e.id] || 0) + 1; }
          if (e.type === "break") f.lastMv = "roar";
        }
        if (!isFinite(f.b.x + f.b.z + f.p.x + f.p.z)) throw new Error("NaN " + id + " " + f.lastMv);
      }
      if (f.over === "win") win++, T.push(f.f / 60); else ph[f.b.phase]++, left.push(f.b.hp / f.b.hpMax);
      D.push(f.stats.dmg);
    }
    console.log(`${nm.padEnd(5, "　")} 勝率 ${((win / N) * 100).toFixed(0).padStart(3)}%  時間 ${avg(T).toFixed(0).padStart(3)}秒  被害 ${avg(D).toFixed(0).padStart(3)}  負けの段 ${ph.slice(1).join("/")}`);
    if (nm === "ふつう") console.log("   一回あたりの被害: " + Object.entries(by).sort((a, b) => b[1] / (use[b[0]] || N) - a[1] / (use[a[0]] || N)).map(([k, v]) => `${k} ${(v / (use[k] || N)).toFixed(1)}×${((use[k] || 0) / N).toFixed(1)}`).join("  "));
  }
}
