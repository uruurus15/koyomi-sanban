/* 絵巻: 相手をぐるりとながめ、技をひとつずつ見る。戦いの仕組みをそのまま動かし、こよみは絵の外へ出る */
var LORE = {
  ushi: "磯に流れついた注連縄を、よだれかけと思っている。縄をほどこうとすると怒るが、締めなおしてやると、しばらくおとなしい。",
  musha: "名を忘れた武者。兜の三日月だけが、仕えた城のしるしだという。月の出ない夜は、すすきの中でじっと待っている。",
  ryu: "雲の上の社に巻きついて眠る、嵐の主。あごの下の玉をなくしてから、近づく者をみな盗人だと思っている。",
  kyubi: "千の鳥居を、ひと晩でかけぬける。胸の鏡にうつった者の、いちばん会いたい姿に化けるが、尾の数だけは、いつもかくせない。",
  tengu: "滝の上から、弟子になれそうな者を見ている。勝負をしかけるのは、気に入ったしるし。下駄は、自分で彫っている。",
  tanuki: "八百八匹の子分に、月のよい晩だけ太鼓をゆるす。帳面には、化かした相手の名と、あとで返すつもりのおにぎりの数が書いてある。",
  fura: "生まれたときから、風が先か、雷が先かでもめている。千年たっても、まだきまらない。けんかのあとは、かならず同じ雲で昼寝をする。",
  kappa: "九千匹の子分と、毎朝けいこをかかさない。胡瓜には目がない。負けた相手にはかならず一礼するので、そのたびに、皿の水をこぼしている。",
  gasha: "川岸に置いていかれた骨が、ひとつに集まったもの。首の数珠は、とむらいに来た者がかけた。それからは、泣くかわりに歯を鳴らす。",
  jorou: "竹の里で、糸をつむぐ。てまりの腹の柄は、毎年、自分で縫いなおす。ほめると、頭のかんざしが少しゆれる。",
  shuten: "桜の下で、三百年つづく宴の主。つぶれた者には羽織をかけてやるが、朝になると、だれに貸したかを忘れている。",
  karakuri: "客のいなくなった芝居小屋で、毎晩ひとり、幕をあけている。ねじを巻く人をさがしているのだと、鼠たちは言う。",
  orochi: "八つの谷にまたがって、うたた寝をしている。首どうしはよくけんかをするが、酒の樽がとどくと、だまって順番を待つ。",
  hoo: "百年に一度、灰の中から生まれなおす。前の世のことは忘れているが、いちど聞いた歌だけは、なぜか覚えているという。",
  kage: "水鏡の中の、もう一人のこよみ。同じ日に生まれ、同じだけ背がのびた。おにぎりの具だけは、こちらと好みがちがうらしい。",
};
var view = null,
  Orb = { yaw: 0, pit: 0, d: 1, x: 0, y: 1, z: 0, idle: 0 },
  /** 相手ごとの、ちょうどよい引きぐあいと、見る高さ */
  ORB_D = { ushi: 8.6, musha: 6.6, ryu: 10.5, kyubi: 7.4, tengu: 7, tanuki: 8, kappa: 8.4, gasha: 12, jorou: 9.6, shuten: 8, karakuri: 7.2, orochi: 24, hoo: 13, fura: 10.4, kage: 4 },
  ORB_Y = { ushi: 1.5, musha: 1.6, ryu: 2.2, kyubi: 1.6, tengu: 1.6, tanuki: 1.7, kappa: 1.75, gasha: 3.1, jorou: 1.9, shuten: 1.7, karakuri: 1.8, orochi: 3.6, hoo: 2.9, fura: 1.9, kage: 0.85 };
/** 左右に回れる幅(ないものは、ぐるりと回れる) */
var ORB_LIM = { orochi: 0.55 };
/** id の絵巻をひらく。mv: 見る技("" なら立ち姿) / ph: 段 */
function openView(id, mv = "", ph = 1) {
  let same = view && view.id === id,
    go = () => {
      ((sel = id), (tour = null), (practice = 0), showSet(id));
      fx.dots.L.forEach((e) => {
        e.t = e.life;
      });
      fight = new Fight(BOSSES[id], { seed: ++J3, phase: max(ph, mv ? BOSSES[id].moves[mv].ph || 1 : 1), drill: mv });
      fight.b.gap = mv ? 46 : 1e9;
      ((fight.b.x = 0), (fight.b.z = 1), (fight.p.z = -4.6), (fight.b.dir = PI));
      view = { id, mv, ph: fight.b.phase };
      ng();
      _2();
      Input.clear();
      ((overT = 0), (Uc = 0), (introT = 9), (paused = !1), (Input.playing = !1), (Input.viewing = !0));
      same || ((Orb.yaw = 0.5), (Orb.pit = 0.12), (Orb.d = 1), (Orb.idle = 0), Object.assign(Orb, { x: 0, y: ORB_Y[id], z: 1 }));
      ((mode = "fight"), (panel = "emaki"));
      document.body.classList.remove("pr");
      show("emaki");
      refreshView();
      playSong(BOSSES[id].song, fight.b.phase - 1, { fade: 0.5 });
    };
  curtain(go);
}
function closeView() {
  let id = view.id;
  curtain(() => {
    ((view = null), (Input.viewing = !1), slowly(0), (sel = id));
    toTitle(!0);
  });
}
function refreshView() {
  let { id, mv, ph } = view,
    B = BOSSES[id],
    q = record(id),
    E = UI.emaki;
  E.querySelector(".en").innerHTML = `<h2><small>${B.title}</small>${B.name}</h2><p>${mv ? `<b>${MOVES[id][mv]}</b>${TIPS[id][mv] || ""}` : LORE[id]}</p>${mv ? "" : `<div class="tg vt${Save.teg[id] ? " on" : ""}"><i class="han">${TEGARA[id].s}</i><p><b>${TEGARA[id].name}</b>${TEGARA[id].t}</p></div>` + `<div class="rec">${q.w ? `勝った回数 ${q.w}　いちばん早い勝ち ${fmtTime(q.t)}` : q.n ? `挑んだ回数 ${q.n}` : "まだ戦っていない"}</div>`}`;
  E.querySelector(".es").innerHTML =
    ["一の段", "二の段", "三の段"].map((n, i) => `<button data-a="vph" data-n="${i + 1}"${ph === i + 1 ? ' class="on"' : ""}>${n}</button>`).join("") + `<button data-a="vslow"${tempo ? ' class="on"' : ""}>ゆっくり</button>`;
  E.querySelector(".em").innerHTML =
    `<button class="btn${mv ? "" : " on main"}" data-a="vmv" data-n="">立ち姿</button>` + Object.keys(MOVES[id]).map((k) => `<button class="btn${k === mv ? " on main" : ""}" data-a="vmv" data-n="${k}">${MOVES[id][k]}</button>`).join("");
  let on = E.querySelector(".em .on");
  on && on.scrollIntoView({ block: "nearest", inline: "center" });
  focusOn(on);
}
/** 絵の外のこよみを、技がとどく所へ立たせておく */
function viewStep() {
  let p = fight.p,
    b = fight.b,
    m = view.mv;
  ((p.inv = 99), (p.hp = p.hpMax), (p.st = "idle"), (p.t = 0), (fight.slow = 0));
  if (!m || b.st === "move") return {};
  let behind = DRILL_POS[view.id] === m && !fight.def.anchor,
    r = DRILL_POS[view.id] === m ? 2.6 : 5.6,
    a = behind ? b.dir + PI : Math.hypot(b.x, b.z) > 6 ? Math.atan2(-b.x, -b.z) : Math.atan2(p.x - b.x, p.z - b.z);
  (behind || abs(fight.dist() - r) > 2.5) && ((p.x = damp(p.x, b.x + sin(a) * r, 4, 1 / 60)), (p.z = damp(p.z, b.z + cos(a) * r, 4, 1 / 60)));
  return {};
}
function viewCam(dt) {
  let b = fight.b,
    tall = scrW < scrH * 0.9,
    k = Save.opt.look * 62e-5;
  if (Input.look[0] || Input.look[1]) ((Orb.yaw -= Input.look[0] * k), (Orb.pit += Input.look[1] * k * 0.8 * (Save.opt.inv ? -1 : 1)), (Orb.idle = 0));
  Input.look = [0, 0];
  Orb.idle += dt;
  // 大きな相手は、場の中からだけながめる。端まで来たら、折りかえす
  let lim = ORB_LIM[view.id];
  Orb.s = lim && abs(Orb.yaw) >= lim ? -Math.sign(Orb.yaw) : lim ? Orb.s || 1 : 1;
  view.mv || (Orb.yaw += Orb.s * dt * 0.16 * smooth((Orb.idle - 1.5) / 2));
  lim && (Orb.yaw = clamp(wrapAng(Orb.yaw), -lim, lim));
  Orb.pit = clamp(Orb.pit, -0.12, 1.15);
  Orb.d = clamp(Orb.d * (1 + (Input.zoom || 0)), 0.55, 1.7);
  Input.zoom = 0;
  let far = view.mv ? 1.25 : 1,
    up = min(b.y || 0, 5) * 0.5,
    d = (Orb.dd = damp(Orb.dd || 9, ORB_D[view.id] * Orb.d * far * (tall ? 1.45 : 1), 7, dt));
  ((Orb.x = damp(Orb.x, b.gone ? 0 : b.x, 4, dt)), (Orb.z = damp(Orb.z, b.gone ? 0 : b.z, 4, dt)), (Orb.y = damp(Orb.y, ORB_Y[view.id] + up, 4, dt)));
  let a = PI + Orb.yaw,
    c = cos(Orb.pit),
    side = tall ? 0 : d * 0.17;
  Je.set(Orb.x + sin(a) * d * c, max(0.35, Orb.y + 0.2 + sin(Orb.pit) * d), Orb.z + cos(a) * d * c);
  ln.set(Orb.x - cos(a) * side, Orb.y - (tall ? d * 0.03 : 0), Orb.z + sin(a) * side);
  Je.x -= cos(a) * side;
  Je.z += sin(a) * side;
  if (lim) {
    // 場の外へ出るぶんは、近よって広くうつす
    let D = Je.distanceTo(ln),
      k = 1;
    for (; k > 0.3 && hypot(lerp(ln.x, Je.x, k), lerp(ln.z, Je.z, k)) > 13.4; ) k -= 0.02;
    Je.lerp(ln, 1 - k);
    camera.fov = clamp((2 * Math.atan(Math.tan((camera.fov * PI) / 360) / k ** 0.8) * 180) / PI, 30, tall ? 92 : 76);
  }
  Cam.p.copy(Je);
  Cam.l.copy(ln);
}
