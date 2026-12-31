/** 立つ所しだいで来る技 */
var DRILL_POS = { ushi: "ushiro", kyubi: "harai", tengu: "tsubasa", tanuki: "shippo", kappa: "koura", gasha: "kakae", jorou: "harai", shuten: "shiri", karakuri: "neji", orochi: "hara", hoo: "o" };
/** 技の名まえ。練習で、ひとつだけえらんでくり返すときに使う */
var MOVES = {
  ushi: { nagi: "腕なぎ", tataki: "振りおろし", tsuno: "角突き", tosshin: "突進", tobi: "跳びおり", ushiro: "足ばらい", shio: "潮吹き", jishin: "地ひびき", shiobashira: "潮柱" },
  musha: { kesa: "袈裟斬り", iai: "居合", kabuto: "兜割り", mawari: "回り斬り", zanpa: "飛ぶ斬撃", kasumi: "霞", kamae: "返しの構え", ikki: "一騎打ち", bunshin: "分身" },
  ryu: { kami: "噛みつき", tsume: "爪", rakurai: "落雷", ibuki: "水の息", o: "尾", tenshou: "天落とし", raigyoku: "雷玉", arashi: "大嵐" },
  kyubi: { tsume: "狐の爪", tobi: "跳びかかり", kake: "火渡り", kitsunebi: "狐火", yari: "尾の槍", harai: "尾ばらい", yomeiri: "狐の嫁入り", bakashi: "化かし", gouka: "業火" },
  tengu: { shaku: "錫杖", uchiwa: "羽団扇", hane: "羽根ふぶき", kakko: "滑空", geta: "下駄ふみ", tsubasa: "翼ばらい", tsubute: "つぶて", kamikaze: "神風" },
  gasha: { tataki: "手おとし", nagi: "腕なぎ", kami: "大噛み", hone: "骨の針", onibi: "鬼火", hasami: "はさみ手", kakae: "かきだし", moguri: "亡者の手", ibuki: "冥府の息" },
  jorou: { tsuki: "脚づき", nagi: "脚なぎ", kami: "毒牙", tobi: "跳びかかり", itodama: "糸玉", sudare: "糸すだれ", hiki: "糸引き", harai: "腹おとし", kogumo: "子蜘蛛", tenjo: "天つり", itoguruma: "糸車" },
  shuten: { furi: "金棒ふり", oroshi: "たたきつけ", chidori: "千鳥足", tsuzumi: "腹つづみ", hifuki: "火吹き", tsubo: "酒つぼ", nomi: "大盃", shiri: "尻もち", nage: "金棒なげ", tobi: "大跳び", guruma: "大車輪" },
  karakuri: { tsuki: "傘づき", ude: "飛び手", koma: "こま", ougi: "扇なげ", mai: "からくり舞", neji: "ねじ払い", seri: "せり", tsuru: "折り鶴", nitou: "四つ手の刃", daruma: "だるまさんがころんだ", zenmai: "ぜんまい暴走" },
  orochi: { kami: "噛みつき", nagi: "首なぎ", doku: "毒の玉", hono: "火の帯", oshi: "鉄砲水", o: "尾打ち", hara: "腹打ち", yairo: "八色の息", maki: "とぐろ", yatsu: "八つ噛み" },
  tanuki: { kiseru: "煙管ふり", hayashi: "狸ばやし", okama: "ころがり茶釜", jizo: "石地蔵", koban: "木の葉小判", kemuri: "煙の輪", shippo: "しっぽ", kurabe: "化けくらべ", oobake: "大化け" },
  kappa: { harite: "張り手", buchi: "ぶちかまし", shiko: "四股", mizu: "水でっぽう", neko: "猫だまし", nobi: "のび腕", koura: "甲羅まわし", moguri: "もぐり", kumi: "はっけよい", oomizu: "大水" },
  hoo: { tsuba: "翼打ち", tsui: "ついばみ", wataru: "火わたり", ame: "羽根の雨", hashira: "火柱", tsume: "わしづかみ", o: "尾ばらい", nichirin: "日輪", kagero: "陽炎", yomi: "よみがえり" },
  fura: { tsumuji: "つむじ風", fukuro: "風袋", kazenori: "風のり", bachi: "撥打ち", taiko: "雷太鼓", inazuma: "稲妻", kawari: "いれかわり", hasami: "はさみうち", suiyose: "風雷陣", ran: "大嵐" },
  kage: { renda: "四つ打ち", tsuki: "突き", tame: "大狐火", nuke: "うしろ取り", kagami: "水の構え", nigiri: "おにぎり", utsushi: "影うつし", kokono: "九つの影火", suigetsu: "水月" },
};
