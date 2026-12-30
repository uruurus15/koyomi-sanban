/* 百鬼の道: 相手が順不同でつぎつぎにあらわれる。勝つたびに、お札を一枚えらんで強くなる。
   相手も、一体ごとに手ごわくなる。たおれるまで、どこまでも続く */
var mul = (c, k, v) => (c[k] = (c[k] ?? 1) * v),
  add = (c, k, v) => (c[k] = (c[k] || 0) + v),
  /** n: 重ねられる枚数 / kin: 金の札(めずらしい) */
  FUDA = {
    chikara: { ico: "力", name: "力", n: 5, t: "与える傷が、一割五分ふえる。", f: (c) => mul(c, "dmg", 1.15) },
    mamori: { ico: "守", name: "守り", n: 4, t: "受ける傷が、一割へる。", f: (c) => mul(c, "hurt", 0.9) },
    inochi: { ico: "命", name: "命", n: 4, t: "体力の上限が二十ふえ、そのぶん治る。", f: (c) => add(c, "hp", 20) },
    meshi: { ico: "飯", name: "握り飯", n: 3, t: "おにぎりを持てる数が、一つふえる。", f: (c) => add(c, "heals", 1) },
    hayate: { ico: "疾", name: "はやて", n: 3, t: "足が、八分はやくなる。", f: (c) => mul(c, "speed", 1.08) },
    tame: { ico: "溜", name: "早ため", n: 3, t: "狐火が、三割はやくたまる。", f: (c) => mul(c, "chg", 1.3) },
    hono: { ico: "炎", name: "ほのお", n: 3, t: "狐火の傷が、四割ふえる。", f: (c) => mul(c, "fire", 1.4) },
    tsue: { ico: "杖", name: "大ぶり", n: 3, t: "四つ目の大ぶりが、四割重くなる。", f: (c) => (c.a4 = (c.a4 || c.staff || 1) * 1.4) },
    obi: { ico: "尾", name: "青い帯", n: 3, t: "青い帯が、三割はやくたまる。", f: (c) => mul(c, "gauge", 1.3) },
    kokono: { ico: "九", name: "九つ火", n: 3, t: "九尾の狐火の傷が、五割ふえる。", f: (c) => mul(c, "tail", 1.5) },
    tobi: { ico: "突", name: "とびこみ", n: 3, t: "突きの傷が五割ふえ、待つ間が三割みじかくなる。", f: (c) => (mul(c, "thrust", 1.5), mul(c, "cd", 0.7)) },
    kudaki: { ico: "砕", name: "くだき", n: 3, t: "相手の構えが、三割くずれやすくなる。", f: (c) => mul(c, "poise", 1.3) },
    kaeshi: { ico: "返", name: "返し", n: 3, t: "直前でよけたあとの一撃が、さらに重くなる。", f: (c) => (c.back = (c.back || 1.5) + 0.45) },
    kagami: { ico: "見", name: "見切り", n: 2, t: "直前でよけられる間が、長くなる。", f: (c) => add(c, "just", 3) },
    iyashi: { ico: "癒", name: "いやし", n: 3, t: "相手をしずめるたび、体力がさらに十五もどる。", f: (c) => add(c, "rest", 15) },
    suu: { ico: "吸", name: "すいとり", n: 2, t: "四つ目の大ぶりが当たると、体力が三もどる。", f: (c) => add(c, "suck", 3) },
    oibi: { ico: "追", name: "追い火", n: 3, kin: 1, t: "四つ目の大ぶりから、相手を追う狐火が一つ飛ぶ。", f: (c) => add(c, "oibi", 1) },
    mitsu: { ico: "三", name: "三つ火", n: 1, kin: 1, t: "大きくためた狐火が、三つになって飛ぶ。", f: (c) => add(c, "mitsu", 1) },
    hiwa: { ico: "輪", name: "火の輪", n: 3, kin: 1, t: "直前でよけると、青い火の輪がひろがり、相手を焼く。", f: (c) => add(c, "hiwa", 1) },
    karami: { ico: "軽", name: "身がる", n: 1, kin: 1, t: "つづけて、三回までよけられる。", f: (c) => add(c, "dod", 1) },
    migawari: { ico: "身", name: "身代わり", n: 3, kin: 1, t: "一度だけ、たおれずに持ちこたえる。", f: (c) => add(c, "save", 1) },
  },
  /** お守りと、集めたお札をひとつに合わせる */
  fudaSum = (charm, got) => {
    let c = { ...(CHARMS[charm] || CHARMS.none) };
    for (let k in got) for (let i = 0; i < got[k]; i++) FUDA[k].f(c);
    return c;
  },
  /** i 体め(0 から)の、相手の手ごわさ */
  michiFoe = (i) => ({ hp: 0.46 + 0.06 * i, hurt: 0.68 + 0.055 * i, rest: max(0.62, 1.12 - 0.035 * i) }),
  /** 出てくる順。はじめのうちは、手ごわさの低い相手が出やすい */
  michiOrder = (list, last, rnd = Math.random) => {
    let o = list.map((id) => [id, BOSSES[id].level + rnd() * 5]).sort((a, b) => a[1] - b[1]).map((q) => q[0]);
    o[0] === last && o.push(o.shift());
    return o;
  },
  /** お札を三枚ひく。同じ札は出ない。金の札は、多くて一枚(五体ごとに、かならず一枚) */
  fudaDraw = (got, i, rnd = Math.random) => {
    let P = Object.keys(FUDA).filter((k) => (got[k] || 0) < FUDA[k].n),
      take = (L) => (L.length ? L.splice((rnd() * L.length) | 0, 1)[0] : null),
      kin = P.filter((k) => FUDA[k].kin),
      nor = P.filter((k) => !FUDA[k].kin),
      out = [];
    (i % 5 === 0 || rnd() < 0.34) && kin.length && out.push(take(kin));
    while (out.length < 3 && nor.length) out.push(take(nor));
    while (out.length < 3 && kin.length) out.push(take(kin));
    out.length > 1 && out.push(...out.splice(0, (rnd() * out.length) | 0));
    return out;
  };
