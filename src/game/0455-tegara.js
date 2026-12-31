/* 手柄帳: 勝ちかたの目あて。勝ったときの戦いの控え(f.stats)を見て、判を押す。
   s: 判の一字 / of: 相手がきまっているもの / ok(f, w): f は終わった戦い、w は外の記録 */
var TEGARA = {
    // 相手ごと
    ushi: { of: "ushi", s: "角", name: "角くぐり", t: "突進か、角の突きを、直前によけて勝つ。", ok: (f) => f.jst("tosshin") + f.jst("tsuno") > 0 },
    musha: { of: "musha", s: "刃", name: "一騎打ち", t: "一騎打ちで、刃が光った瞬間に打ちかえして勝つ。", ok: (f) => f.cnt("tsubaze") > 0 },
    ryu: { of: "ryu", s: "雷", name: "雷がえし", t: "雷の玉を、4つ打ちかえして勝つ。", ok: (f) => f.cnt("return") > 3 },
    kyubi: { of: "kyubi", s: "火", name: "狐火くらべ", t: "狐火を、5つ打ちかえして勝つ。", ok: (f) => f.cnt("return") > 4 },
    tengu: { of: "tengu", s: "風", name: "神風しのぎ", t: "神風に吸われても、傷を受けずに勝つ。", ok: (f) => f.clean("kamikaze") },
    tanuki: { of: "tanuki", s: "葉", name: "化けの皮", t: "化けくらべで、本物を見やぶって勝つ。", ok: (f) => f.cnt("mitsuketa") > 0 },
    kappa: { of: "kappa", s: "皿", name: "押し出し", t: "はっけよいで組みあって、河童を押し出して勝つ。", ok: (f) => f.cnt("oshidashi") > 0 },
    gasha: { of: "gasha", s: "骸", name: "あごの下", t: "大きな息を、傷を受けずにしのいで勝つ。", ok: (f) => f.clean("ibuki") },
    jorou: { of: "jorou", s: "糸", name: "糸切り", t: "床に張った糸を、4つ切って勝つ。", ok: (f) => f.cnt("webcut") > 3 },
    shuten: { of: "shuten", s: "酒", name: "酒のじゃま", t: "酒を飲んでいる鬼を打ち、むせさせて勝つ。", ok: (f) => f.cnt("choke") > 0 },
    karakuri: { of: "karakuri", s: "止", name: "ぴたり", t: "数えうたのあと、一度も見つからずに勝つ。", ok: (f) => f.cnt("mita") > 0 && !f.cnt("mitsuke") },
    orochi: { of: "orochi", s: "樽", name: "酔いつぶし", t: "酒樽で、首を2つ酔わせて勝つ。", ok: (f) => f.cnt("nomu") > 1 },
    hoo: { of: "hoo", s: "卵", name: "卵わり", t: "卵に返ったところを、打ちわって勝つ。", ok: (f) => f.cnt("wareta") > 0 },
    fura: { of: "fura", s: "鼓", name: "けんか両成敗", t: "ふたりに、兄弟げんかを三回させて勝つ。", ok: (f) => f.cnt("kenka") > 2 },
    kage: { of: "kage", s: "飯", name: "つまみ食い", t: "影の食べるおにぎりを、打ちおとして勝つ。", ok: (f) => f.cnt("kdrop") > 0 },
    // 腕だめし
    hatsu: { s: "初", name: "初陣", t: "だれかに勝つ。", ok: () => !0 },
    mikiri: { s: "見", name: "見切り", t: "一戦のうちに、直前によけるのを8回きめて勝つ。", ok: (f) => f.stats.just > 7 },
    hane: { s: "返", name: "はねかえし", t: "一戦のうちに、12回打ちかえして勝つ。", ok: (f) => f.cnt("return") > 11 },
    hayate: { s: "疾", name: "はやて", t: "75秒かからずに勝つ。", ok: (f) => f.f < 4500 },
    hara: { s: "空", name: "腹ぺこ", t: "おにぎりを食べずに勝つ。", ok: (f) => !f.cnt("heal") },
    kawa: { s: "皮", name: "首の皮", t: "のこりの体力10より下で勝つ。", ok: (f) => f.p.hp < 10 },
    tsue: { s: "杖", name: "杖ひとすじ", t: "狐火も、突きも、奥義も使わずに勝つ。", ok: (f) => !(f.cnt("fire") + f.cnt("thrust") + f.cnt("special")) },
    hibi: { s: "狐", name: "狐火ひとすじ", t: "杖でも、突きでも、奥義でも打たずに勝つ。", ok: (f) => !(f.cnt("hita") + f.cnt("thrust") + f.cnt("special")) },
    todome: { s: "奥", name: "奥義でしめる", t: "奥義で、とどめをさす。", ok: (f) => f.stats.last === "tail" },
    yottsu: { s: "四", name: "四つの奥義", t: "四つの奥義の、どれを使っても勝ったことがある。", ok: (f, w) => w.oks > 3 },
    mukizu: { s: "無", name: "無傷", t: "一度も傷を受けずに勝つ。", ok: (f) => !f.stats.dmg },
    ten: { s: "天", name: "天のしるし", t: "「天」の勝ちぶりを、6体の相手から取る。", ok: (f, w) => w.ten > 5 },
    tenall: { s: "極", name: "天の十二", t: "「天」の勝ちぶりを、12体の相手から取る。", ok: (f, w) => w.ten > 11 },
    kibi: { s: "鬼", name: "きびしい道", t: "「きびしい」で勝つ。", ok: (f) => f.ease > 1 },
    kibiall: { s: "修", name: "きびしい十二", t: "「きびしい」で、12体の相手に勝つ。", ok: (f, w) => w.hard > 11 },
    michi: { s: "道", name: "百鬼の道づれ", t: "「百鬼の道」で、10体しずめる。", ok: (f, w) => w.michi > 9 },
    hima: { s: "暦", name: "こよみの日々", t: "「今日の一番」に、3日勝つ。", ok: (f, w) => w.day > 2 },
  },
  TEGARA_N = Object.keys(TEGARA).length;
Object.assign(Fight.prototype, {
  /** 出来事の数 */
  cnt(k) {
    return this.stats.ev[k] || 0;
  },
  /** 技 k を直前によけた数 */
  jst(k) {
    return this.stats.jm[k] || 0;
  },
  /** 技 k を出させて、しかも当たっていない */
  clean(k) {
    return (this.stats.mv[k] || 0) > 0 && !this.stats.hm[k];
  },
});
