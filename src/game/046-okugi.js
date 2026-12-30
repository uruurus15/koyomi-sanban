/** 奥義: 青い帯がたまると使える大技。ひとつだけ選んで持っていく。たおした相手の数で、ひらく。
    dur: 終わり / free: つぎの動きへ移れるとき / inv: 傷を受けないあいだ / step: 毎フレーム、動く速さ[x,z]を返す */
var OKUGI = {
  kyubi: {
    name: "九尾の狐火",
    ico: "尾",
    need: 0,
    t: "九つの火が、相手を追いかける。どこから使ってもよい。",
    dur: 92,
    free: 78,
    inv: 96,
    step(f, e) {
      if (e.t === 1) e.vol = 0;
      if (e.t > 30 && e.t <= 66 && e.t % 4 === 0) {
        let d = e.vol++,
          v = e.dir + (d % 2 ? 1 : -1) * (0.5 + (d >> 1) * 0.28);
        f.shots.push({ own: 2, x: e.x, z: e.z, y: 2.2, vx: sin(v) * 11, vz: cos(v) * 11, r: 0.6, dmg: 27, po: 4, lv: 3, life: 130, t: 0, home: 1, i: d });
        f.emit("tail", { i: d });
      }
    },
  },
  tsuki: {
    name: "三日月おとし",
    ico: "月",
    need: 2,
    t: "とび上がり、月の刃をふりおろす。とても重いが、近くでしか当たらない。はずすと、帯が半分もどる。",
    dur: 88,
    free: 72,
    inv: 90,
    step(f, e) {
      if (e.t === 31) e.ld = clamp((f.near() - 1.4) / (17 / 60), 0, 26);
      if (e.t > 31 && e.t <= 48) {
        f.near() < 40 && (e.dir = turn(e.dir, f.aimDir(), 0.2));
        if (f.near() > 1.2) return [sin(e.dir) * e.ld, cos(e.dir) * e.ld];
      }
      if (e.t === 53) {
        let ok = f.near() < 3.4 && !f.b.guard && f.b.st !== "break";
        ok && f.hurt(236, "tail", 46);
        ok || (e.gauge = max(e.gauge, 50));
        ok && (f.stop = 9);
        f.emit("tsuki", { x: e.x + sin(e.dir) * 2, z: e.z + cos(e.dir) * 2, ok });
      }
    },
  },
  toki: {
    name: "時の鈴",
    ico: "鈴",
    need: 4,
    t: "鈴を鳴らすと、しばらくのあいだ、相手の時がゆっくり流れる。",
    dur: 58,
    free: 46,
    inv: 64,
    step(f, e) {
      if (e.t === 38) {
        f.toki = f.tokiM = Math.round(390 * (f.c.tail || 1));
        f.emit("toki", { x: e.x, z: e.z });
      }
    },
  },
  wake: {
    name: "分け身",
    ico: "分",
    need: 7,
    t: "火の分け身がふたり、しばらくのあいだ、いっしょに打つ。",
    dur: 54,
    free: 42,
    inv: 60,
    step(f, e) {
      if (e.t === 34) {
        f.wake = f.wakeM = Math.round(680 * (f.c.tail || 1));
        f.emit("wake", { x: e.x, z: e.z });
      }
    },
  },
};
/** 相手の時の流れ(鈴のあいだ) */
var TOKI = 0.36,
  /** 分け身ひとりの強さ */
  WAKE = 0.35;
