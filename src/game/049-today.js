/* 今日の一番: 日づけで、相手と、ふたつの「きまり」(得がひとつ・損がひとつ)が決まる。
   その日のうちは何度でも挑める。だれが遊んでも、同じ日は同じ勝負 */
var /** c: こよみのほう(お守りと同じ名まえ) / foe: 相手の手ごわさ / o: 始まりかた */
  TOKU = {
    hi: { name: "火の日", t: "狐火が倍の重さ。はやくたまる。", c: { fire: 2, chg: 1.8 } },
    tsue: { name: "大ぶりの日", t: "四つ目の大ぶりが、倍の重さ。", c: { a4: 2 } },
    obi: { name: "九尾の日", t: "青い帯が、三倍のはやさでたまる。", c: { gauge: 3 } },
    tsuki: { name: "とびこみの日", t: "突きが倍の重さ。すぐに、また出せる。", c: { thrust: 2, cd: 0.3 } },
    kaeshi: { name: "返しの日", t: "直前でよけたあとの一撃が、とても重い。", c: { back: 3.4, just: 3 } },
    kaze: { name: "追い風の日", t: "足がはやく、つづけて三回よけられる。", c: { speed: 1.25, dod: 1 } },
    wa: { name: "火の輪の日", t: "直前でよけると、青い火の輪がひろがる。", c: { hiwa: 2, just: 2 } },
    tsurugi: { name: "追い火の日", t: "四つ目の大ぶりから、狐火がふたつ飛ぶ。", c: { oibi: 2 } },
    kudaki: { name: "くだきの日", t: "相手の構えが、とてもくずれやすい。", c: { poise: 1.9 } },
    suu: { name: "すいとりの日", t: "大ぶりが当たると、体力がもどる。", c: { suck: 5 } },
  },
  SON = {
    isogi: { name: "休みなし", t: "相手が、ほとんど休まない。", foe: { rest: 0.62 } },
    kata: { name: "しぶとい", t: "相手の体力が、三割おおい。", foe: { hp: 1.3 } },
    omoi: { name: "重い打ち", t: "受ける傷が、三割ふえる。", foe: { hurt: 1.3 } },
    hitotsu: { name: "おにぎり一つ", t: "おにぎりは、一つだけ。", c: { heals: -2 } },
    kara: { name: "二の段から", t: "相手が、はじめから怒っている。", o: { phase: 2 }, foe: { hp: 1.24, hurt: 1.12 } },
    hanbun: { name: "体力七十", t: "体力の上限が、三十すくない。", c: { hp: -30 } },
    ichido: { name: "身がおもい", t: "つづけては、よけられない。", c: { dod: -1 } },
  },
  dayKey = (d = new Date()) => d.getFullYear() * 1e4 + (d.getMonth() + 1) * 100 + d.getDate(),
  keyDay = (k) => new Date((k / 1e4) | 0, (((k / 100) | 0) % 100) - 1, k % 100),
  /** k から n 日ずらした日 */
  dayAdd = (k, n) => {
    let d = keyDay(k);
    d.setDate(d.getDate() + n);
    return dayKey(d);
  },
  /** 何日めか(日づけだけで決まる通し番号) */
  dayNo = (k) => Math.round(Date.UTC((k / 1e4) | 0, (((k / 100) | 0) % 100) - 1, k % 100) / 864e5),
  /** その日の勝負。相手は、十日でひとまわりして、かたよらない */
  dayFight = (k, list = [...ORDER, ...EXTRA]) => {
    let n = dayNo(k),
      R = BS(((n / list.length) | 0) * 7919 + 13),
      L = [...list],
      r = BS(n * 104729 + 7);
    for (let i = L.length - 1; i > 0; i--) {
      let j = (R() * (i + 1)) | 0;
      [L[i], L[j]] = [L[j], L[i]];
    }
    r();
    let a = Object.keys(TOKU),
      b = Object.keys(SON);
    return { k, id: L[n % list.length], a: a[(r() * a.length) | 0], b: b[(r() * b.length) | 0], seed: n };
  },
  dayOpts = (q) => {
    let A = TOKU[q.a],
      B = SON[q.b];
    let c = { ...CHARMS.none, ...A.c, ...B.c };
    return { seed: q.seed * 31 + 5, charm: c, hp: 100 + (c.hp || 0), foe: { hp: 1, hurt: 1, rest: 1, ...B.foe }, ...B.o };
  },
  /** 勝った日が、きのう(か今日)まで、いくつつづいているか */
  dayRun = (L, k) => {
    let n = 0;
    L[k] || (k = dayAdd(k, -1));
    for (; L[k]; k = dayAdd(k, -1)) n++;
    return n;
  };
