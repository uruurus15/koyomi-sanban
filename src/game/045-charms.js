/** お守り: ひとつだけ身につける。得がひとつ、損がひとつ。相手に「地」か「天」で勝つと、もらえる */
var CHARMS = {
  none: { name: "なし", t: "お守りを、つけない。" },
  taberu: { name: "大食い", of: "ushi", ico: "食", t: "おにぎりが五つになる。そのかわり、青い帯がたまりにくい。", heals: 2, gauge: 0.6 },
  mikiri: { name: "見切り", of: "musha", ico: "見", t: "直前でよけやすくなり、返しの一撃がさらに重い。そのかわり、受ける傷がすこしふえる。", just: 5, back: 1.9, hurt: 1.15 },
  idaten: { name: "韋駄天", of: "ryu", ico: "走", t: "足がはやくなる。そのかわり、与える傷がすこしへる。", speed: 1.2, dmg: 0.93 },
  hayabi: { name: "早火", of: "kyubi", ico: "火", t: "狐火が、倍のはやさでたまり、よく効く。そのかわり、杖の力が落ちる。", chg: 2, fire: 1.3, staff: 0.86 },
  yotsume: { name: "四つ目", of: "tengu", ico: "四", t: "四つ目の大ぶりが、とても重い。そのかわり、ほかの打ちは軽くなる。", a4: 1.65, staff: 0.86 },
  konoha: { name: "木の葉", of: "tanuki", ico: "葉", t: "よけるのが、三回つづけられる。そのかわり、青い帯がたまりにくい。", dod: 1, gauge: 0.7 },
  myoyaku: { name: "妙薬", of: "kappa", ico: "薬", t: "四つ目の大ぶりが当たるたびに、体力がすこしもどる。そのかわり、おにぎりは一つ。", suck: 5, heals: -2 },
  migawari: { name: "身代わり", of: "gasha", ico: "身", t: "一度だけ、たおれずに持ちこたえる。そのかわり、おにぎりは二つ。", save: 1, heals: -1 },
  kyubi: { name: "九尾", of: "jorou", ico: "尾", t: "青い帯が、はやくたまる。そのかわり、おにぎりは二つ。", gauge: 1.6, heals: -1 },
  yoi: { name: "酔いどれ", of: "shuten", ico: "酔", t: "傷を受けるほど、与える傷がふえる。そのかわり、おにぎりの治りが半分。", drunk: 0.9, cure: 0.5 },
  neji: { name: "ねじ巻き", of: "karakuri", ico: "巻", t: "突きの待つ間が、半分になる。そのかわり、おにぎりの治りがへる。", cd: 0.5, thrust: 1.2, cure: 0.65 },
  kusanagi: { name: "草薙", of: "orochi", ico: "薙", t: "四つ目の大ぶりから、剣の火がふたつ飛ぶ。そのかわり、突きの待つ間がのびる。", oibi: 2, cd: 1.5 },
  hinowa: { name: "鳳の羽", of: "hoo", ico: "鳳", t: "直前でよけると、火の輪がひろがり、相手を焼く。そのかわり、杖の力がすこし落ちる。", hiwa: 1.4, staff: 0.92 },
  raiko: { name: "雷鼓", of: "fura", ico: "鼓", t: "杖が八つ当たるたびに、相手に雷がおちる。そのかわり、突きの待つ間がのびる。", raiko: 8, cd: 1.4 },
  kage: { name: "影", of: "kage", ico: "影", t: "与える傷も、受ける傷も、大きくふえる。", dmg: 1.5, hurt: 1.5 },
};
