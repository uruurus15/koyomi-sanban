var X3 = "koyomi-boss",
  rnd = Math.random,
  damp = (i, t, e, n) => i + (t - i) * (1 - Math.exp(-e * n)),
  dampAng = (i, t, e, n) => i + wrapAng(t - i) * (1 - Math.exp(-e * n)),
  Save = { opt: { shake: 6, look: 10, inv: 0, q: -1, ease: 1, mouse: 0, vib: 1, aid: 1, kata: 1, line: 0 }, rec: {}, all: 0, all0: 0, all2: 0, run: null, day: { n: 0, b: 0, L: {} }, seen: 0, last: "ushi", wear: "beni", charm: "none", ok: "kyubi", got: {}, teg: {}, okw: {} };
try {
  let i = JSON.parse(localStorage.getItem(X3) || "{}");
  (Object.assign(Save.opt, i.opt),
    Object.assign(Save.rec, i.rec),
    ["all", "six", "michi"].forEach((k) => ["", 0, 2].forEach((e) => (Save[k + e] = i[k + e] || 0))),
    WEAR[i.wear] && (Save.wear = i.wear),
    CHARMS[i.charm] && (Save.charm = i.charm),
    OKUGI[i.ok] && (Save.ok = i.ok),
    (Save.got = i.got || {}),
    (Save.teg = i.teg || {}),
    (Save.okw = i.okw || {}),
    (Save.seen = i.seen || 0),
    i.day && i.day.L && (Save.day = { n: i.day.n || 0, b: i.day.b || 0, L: i.day.L }),
    i.auto && Date.now() - i.auto[2] < 6e8 && (Save.auto = i.auto),
    i.run && i.run.o && i.run.o.every((b) => BOSSES[b]) && Object.keys(i.run.got || {}).every((k) => FUDA[k]) && (Save.run = i.run),
    BOSSES[i.last] && (Save.last = i.last));
} catch {}
var store = () => {
    try {
      localStorage.setItem(X3, JSON.stringify(Save));
    } catch {}
  },
  /** 記録は、つよさごとに分ける。「ふつう」は前からの名まえのまま */
  recKey = (i, e = Save.opt.ease) => (e === 1 ? i : i + e),
  record = (i, e) => Save.rec[recKey(i, e)] || (Save.rec[recKey(i, e)] = { n: 0, w: 0, t: 0, d: 0 }),
  /** 狐の加護: 同じ相手に二回つづけて負けると、受ける傷がへりはじめる。勝つと消える(きびしいでは、つかない) */
  aidOf = (i) => (Save.opt.aid && Save.opt.ease < 2 ? min(4, max(0, (record(i).l || 0) - 1)) : 0),
  AID = 0.08,
  allKey = (k = "all") => (Save.opt.ease === 1 ? k : k + Save.opt.ease),
  /** どのつよさでもよいので、勝ったことがあるか */
  beaten = (i) => [0, 1, 2].some((e) => (Save.rec[recKey(i, e)] || {}).w > 0),
  EVERY = [...ORDER, ...EXTRA],
  /** かくし相手は、ほかの全員に勝つとひらく */
  leftFor = () => EVERY.filter((i) => !beaten(i)).length,
  // いちど開いたとびらは、相手がふえても閉じない
  locked = (i) => i === HIDDEN && !(Save.got.door || beaten(HIDDEN)) && leftFor() > 0,
  tegaN = () => Object.keys(TEGARA).filter((k) => Save.teg[k]).length,
  wearOpen = (k) => {
    let w = WEAR[k];
    return w.feat ? tegaN() >= w.feat : w.day ? Save.day.n >= w.day : w.way ? max(Save.michi, Save.michi0, Save.michi2) >= w.way : w.of ? beaten(w.of) : w.tour ? !!(Save.six || Save.six0 || Save.six2) : !0;
  },
  /** お守りは、その相手に「地」か「天」で勝つともらえる */
  charmOpen = (k) => k === "none" || [0, 1, 2].some((e) => (Save.rec[recKey(CHARMS[k].of, e)] || {}).r > 1),
  /** 奥義: 勝った相手の数で、ひらく */
  okLeft = (k) => max(0, OKUGI[k].need - Object.keys(BOSSES).filter(beaten).length),
  okNow = () => (okLeft(Save.ok) ? "kyubi" : Save.ok),
  charmNow = () => (charmOpen(Save.charm) ? Save.charm : "none"),
  TOURS = {
    all: { name: "三番つづけて", won: "三番とも勝った", again: "はじめから三番", list: () => ORDER },
    six: { name: "全員つづけて", won: "ひとり残らず勝った", again: "はじめから全員", list: () => (locked(HIDDEN) ? EVERY : [...EVERY, HIDDEN]) },
  },
  EASE = ["やさしい", "ふつう", "きびしい"],
  lineText = () => (Save.opt.line === 1 || (!Save.opt.line && Save.opt.ease === 0) ? "攻撃の来る所が、床に赤く出る" : "予測線なし。構えと床の前ぶれを見てよける"),
  RANKS = ["", "人", "地", "天"],
  /** 勝ちぶり。受けた傷と、食べたおにぎりで決まる */
  rankOf = (f) => {
    let c = f.stats.dmg + (f.p.healMax - f.p.heals) * 15;
    return c <= 30 && !f.aid ? 3 : c <= 90 ? 2 : 1;
  };
Input.mouse = Save.opt.mouse;
VIB.on = Save.opt.vib;
buildUI();
var Y3 = matchMedia("(pointer:coarse)").matches;
Input.mode = "";
Input.setMode(Y3 ? "touch" : "key");
var s8 = ["軽い", "ふつう", "きれい"],
  quality = () => (Save.opt.q < 0 ? autoQ : Save.opt.q),
  autoQ = Y3 ? 1 : 2,
  _h = 0,
  $3 = document.getElementById("gl"),
  renderer;
try {
  renderer = new Ad({ canvas: $3, antialias: !0, stencil: !0, powerPreference: "high-performance" });
} catch (i) {
  throw ((document.querySelector("#cur span").textContent = "この端末では3Dの画面を出せませんでした"), i);
}
renderer.shadowMap.enabled = !0;
renderer.shadowMap.type = ja;
var scene = new au(),
  camera = new Yn(50, 1, 0.15, 700),
  Hero = new ep(scene),
  fx = new FxRoot(scene, UI.nums),
  heroTrail = new Trail(scene, "#2f7dff", "#e4f8ff", 22, 0.17),
  tails = new sp(fx.root),
  afterimage = null,
  okFx = null,
  Sh = -9,
  heroGhost = {
    list: [],
    set visible(i) {
      if (i !== this.v) {
        this.v = i;
        for (let t of this.list) t.visible = i;
      }
    },
  };
Hero.S.uNear.value = 1.6;
{
  let i = [],
    t = new Map();
  (Hero.root.traverse((e) => {
    e.userData.ink && i.push(e);
  }),
    (afterimage = new Afterimage(scene, i)),
    (okFx = new OkugiFx(fx.root, scene, i)),
    (Hero.S.uMk.value = 0.5));
  for (let e of i) {
    let n = e.userData.ink,
      s = t.get(n);
    s || t.set(n, (s = Vx(n)));
    let r = new Mesh(e.geometry, s);
    ((r.renderOrder = 1), (r.frustumCulled = !1), (r.userData.gh = 1), e.add(r), heroGhost.list.push(r));
  }
  Hero.root.traverse((e) => {
    e.isMesh &&
      !e.userData.gh &&
      ((e.renderOrder = e.renderOrder ? 4 : 2),
      e.material.transparent || Object.assign(e.material, { stencilWrite: !0, stencilRef: 1, stencilZPass: j1 }));
  });
}
var Js = null,
  qp = null,
  ig = null,
  scrW = 1,
  scrH = 1,
  r8 = {
    uniforms: { tDiffuse: { value: null }, uSlow: { value: 0 }, uV: { value: 0.32 }, uW: { value: 0 } },
    vertexShader: "varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",
    fragmentShader: `uniform sampler2D tDiffuse; uniform float uSlow, uV, uW; varying vec2 v; void main(){ vec2 d = v - 0.5; vec3 c; if (uSlow > 0.01) { vec2 o = d * dot(d, d) * 0.045 * uSlow; c = vec3(texture2D(tDiffuse, v + o).r, texture2D(tDiffuse, v).g, texture2D(tDiffuse, v - o).b); } else c = texture2D(tDiffuse, v).rgb; if (uSlow > 0.01) { float l = dot(c, vec3(0.3, 0.59, 0.11)), me = 1.0 - smoothstep(0.55, 0.95, texture2D(tDiffuse, v).a); c = mix(c, mix(vec3(0.03, 0.05, 0.16), vec3(0.62, 0.84, 1.3), l) * (0.35 + 0.75 * l), uSlow * 0.82 * (1.0 - me)); } c *= 1.0 - uV * smoothstep(0.22, 0.78, length(d)); c = mix(c, vec3(1.0), uW); gl_FragColor = vec4(c, 1.0);
#include <colorspace_fragment>
}`,
  };
/** 自動のとき、重ければまず解像度を下げ、それでも重ければ画質の段を下げる。
    つぎに開いたときは、覚えておいた所から(一週間たてば、はじめから) */
var resK = 1;
Save.auto && ((autoQ = min(autoQ, Save.auto[0])), (resK = min(1, Save.auto[1])));
function lighten() {
  resK > 0.75 ? (resK -= 0.14) : autoQ > 0 && ((resK = 1), autoQ--);
  Save.auto = [autoQ, resK, Date.now()];
  store();
  resize();
}
function resize() {
  ((scrW = innerWidth), (scrH = innerHeight));
  let i = quality(),
    t = min(devicePixelRatio || 1, [1, 1.5, 2][i]) * (Save.opt.q < 0 ? resK : 1);
  if (
    (renderer.setPixelRatio(t),
    renderer.setSize(scrW, scrH, !1),
    (camera.aspect = scrW / scrH),
    (fx.dots.u.uH.value = scrH * t * 0.95),
    Js && (Js.dispose(), qp.dispose(), (Js = null)),
    i > 0)
  ) {
    let e = new sn(scrW * t, scrH * t, { type: xn, samples: i > 1 ? 4 : 2, stencilBuffer: !0 });
    ((Js = new Id(renderer, e)),
      Js.setPixelRatio(1),
      Js.setSize(scrW * t, scrH * t),
      Js.addPass(new kd(scene, camera)),
      (qp = new Gl(new Vector2((scrW * t) / 2, (scrH * t) / 2), 0.36, 0.5, 1)),
      Object.assign(qp.blendMaterial, { blending: CustomBlending, blendSrc: t0, blendDst: OneFactor, blendSrcAlpha: Ll, blendDstAlpha: OneFactor }),
      Js.addPass(qp),
      (ig = new Bl(r8)),
      Js.addPass(ig));
  }
  for (let e in sets)
    sets[e].stage.L.shadow.mapSize.width !== (i > 1 ? 2048 : 1024) &&
      (sets[e].stage.L.shadow.mapSize.set(i > 1 ? 2048 : 1024, i > 1 ? 2048 : 1024),
      sets[e].stage.L.shadow.map && (sets[e].stage.L.shadow.map.dispose(), (sets[e].stage.L.shadow.map = null)));
}
addEventListener("resize", resize);
var sets = {},
  setN = 0,
  MODELS = { ushi: UshiModel, musha: MushaModel, ryu: RyuModel, kyubi: KyubiModel, tengu: TenguModel, tanuki: TanukiModel, kappa: KappaModel, fura: FuraModel, gasha: GashaModel, jorou: JorouModel, shuten: ShutenModel, karakuri: KarakuriModel, orochi: OrochiModel, hoo: HooModel, kage: KageModel },
  cur = null,
  sel = Save.last;
function warmUp(i) {
  let t = [];
  for (let e of [fx.root, heroTrail.m, ...i.tr.map((n) => n.m), ...i.gh.map((n) => n.root)])
    e.traverse((n) => {
      (t.push([n, n.visible, n.frustumCulled]), (n.visible = !0), (n.frustumCulled = !1));
    });
  try {
    Js ? Js.render(0) : renderer.render(scene, camera);
  } catch {}
  for (let [e, n, s] of t) ((e.visible = n), (e.frustumCulled = s));
}
/** しばらく出番のない相手と舞台を、しまう。絵も形も大きいので、ためておくとメモリが足りなくなる */
function freeSets(next) {
  let keep = quality() > 1 ? 4 : 3,
    L = Object.keys(sets).filter((k) => k !== next && sets[k] !== cur && sets[k].kids);
  L.sort((a, b) => (sets[a].at || 0) - (sets[b].at || 0));
  while (L.length > keep - 1) freeSet(L.shift());
}
function freeSet(id) {
  let t = sets[id],
    T = new Set(),
    tex = (v) => {
      if (v && v.isTexture) T.add(v);
      else if (Array.isArray(v)) v.forEach(tex);
    };
  delete sets[id];
  for (let k of t.kids) {
    k.traverse((o) => {
      o.geometry && o.geometry.dispose();
      o.isInstancedMesh && o.dispose();
      o.shadow && o.shadow.map && (o.shadow.map.dispose(), (o.shadow.map = null));
      for (let m of [].concat(o.material || [], o.customDepthMaterial || [])) {
        for (let q in m) tex(m[q]);
        // 地面のように、あとから足した絵は、描く側だけが知っている
        for (let U of [m.uniforms, (renderer.properties.get(m) || {}).uniforms]) for (let q in U || {}) U[q] && tex(U[q].value);
        m.dispose();
      }
    });
    scene.remove(k);
  }
  t.stage.free && t.stage.free();
  for (let v of T) v.dispose();
}
function loadSet(i) {
  if (sets[i]) return sets[i];
  freeSets(i);
  let had = new Set(scene.children),
    t = (sets[i] = { id: i, stage: new Stage(BOSSES[i].stage, scene, quality()) });
  return (
    (t.stage.fx = fx),
    (t.b = new MODELS[i](scene)),
    (t.b.S.uNear.value = t.nr = { ryu: 4.4, ushi: 3.4, kyubi: 3, tengu: 2.6, tanuki: 3.2, kappa: 3.4, gasha: 7, jorou: 4, shuten: 3.2, karakuri: 2.8, orochi: 7, hoo: 4, fura: 3.4, kage: 1.4 }[i] || 2.4),
    (t.tr =
      i === "musha" || i === "kage"
        ? [new Trail(scene, i === "kage" ? "#9a3cff" : "#4a78ff", "#f0f8ff", i === "kage" ? 20 : 26, 0.15)]
        : [0, 1].map(() => new Trail(scene, { ryu: "#4ab8ff", kyubi: "#c45cff", tengu: "#7ad8c8", tanuki: "#ffb85c", kappa: "#7ae8c0", gasha: "#e8dcc0", jorou: "#ff4a6a", shuten: "#ff7a2c", karakuri: "#ff5a7a", orochi: "#5cd0a0", hoo: "#ff8a2c", fura: "#ffd84c" }[i] || "#ff6a3a", "#fff2dc", 16, 0.14, 0.6))),
    (t.gh = i === "musha" ? [0, 1, 2].map(() => new MushaModel(scene, !0)) : []),
    (t.ps = [vec(), vec()]),
    (t.kids = scene.children.filter((o) => !had.has(o))),
    t
  );
}
function showSet(i) {
  let t = loadSet(i);
  t.at = ++setN;
  for (let e in sets) {
    let n = sets[e],
      s = n === t;
    if ((n.stage.show(!1), (n.on = s), !s)) {
      n.b.root.visible = !1;
      n.b.fx && n.b.fx.root && (n.b.fx.root.visible = !1);
      for (let r of n.gh) r.root.visible = !1;
      for (let r of n.tr) r.m.visible = !1;
    }
  }
  (t.stage.show(!0), (t.b.root.visible = !0));
  for (let e of t.gh) e.root.visible = !1;
  return ((cur = t), t.warm || ((t.warm = 1), warmUp(t)), t);
}
var U3 = null,
  mode = "title",
  fight = null,
  Uc = 0,
  clock = 0,
  introT = 0,
  Yp = 0,
  Oc = 0,
  tour = null,
  overT = 0,
  panel = "",
  paused = !1,
  W2 = 0,
  whiteOut = 0,
  bossFlash = 0,
  O3 = null,
  J3 = (Date.now() % 1e6) | 0,
  prev = { px: 0, pz: 0, bx: 0, bz: 0, by: 0, bd: 0 },
  Cam = { yaw: 0, oy: 0, op: 0, ot: 0, d: 7, h: 3, p: vec(0, 3, -14), l: vec(0, 2, 0), ih: vec(), dir: 0 },
  ng = () => {
    let { p: i, b: t } = fight;
    ((prev.px = i.x), (prev.pz = i.z), (prev.bx = t.x), (prev.bz = t.z), (prev.by = t.y), (prev.bd = t.dir));
  },
  curtain = (i) => {
    let t = document.getElementById("cur");
    (t.classList.remove("off"),
      setTimeout(() => {
        (i(), requestAnimationFrame(() => requestAnimationFrame(() => t.classList.add("off"))));
      }, 360));
  },
  playSong = (i, t = 0, e = {}) => Music.want({ id: i, lv: t, ...e });
function refreshInfo() {
  let i = BOSSES[sel],
    t = record(sel),
    lk = locked(sel);
  UI.title.classList.toggle("lock", lk);
  UI.title.querySelector("[data-a=tour]").classList.toggle("nb", !Save.day.L[dayKey()] && EVERY.some(beaten));
  if (lk) UI.info.innerHTML = `<h2><small>${i.title}</small>？？？</h2><p>水鏡に、だれもうつっていない。<br>十四体すべてに勝つと、ひらく。</p><div class="rec">のこり ${leftFor()}体</div>`;
  else UI.info.innerHTML = `<h2${i.name.length > 5 ? ' class="ln"' : ""}><small>${i.title}</small>${i.name}</h2><div class="lv">手ごわさ ${"◆".repeat(i.level)}<b>${"◆".repeat(8 - i.level)}</b><button data-a="emaki">絵巻</button></div><p>${i.note}</p><div class="rec">${t.n ? `挑んだ回数 ${t.n}　勝った回数 ${t.w}${t.w ? `<br>いちばん早い勝ち ${fmtTime(t.t)}` : ""}` : "まだ戦っていない"}</div><div class="seg"><span>つよさ</span>${EASE.map((e, n) => `<button data-a="ease" data-n="${n}"${n === Save.opt.ease ? ' class="on"' : ""}>${e}</button>`).join("")}</div><div class="ln2">${lineText()}</div>`;
  for (let e of UI.cards) {
    let n = record(e.dataset.b);
    let q = locked(e.dataset.b);
    e.classList.toggle("lk", q);
    e.querySelector("b").textContent = q ? "？？？" : BOSSES[e.dataset.b].name;
    e.querySelector("em").textContent = q ? "？" : KG_SIGN[e.dataset.b] || "影";
    q && ((e.title = "？？？"), e.setAttribute("aria-label", "まだひらいていない相手"));
    (e.classList.toggle("sel", e.dataset.b === sel), (e.querySelector("i").textContent = n.w ? RANKS[n.r] || "勝" : ""));
  }
}
function choose(i, t) {
  if (i === sel && cur && !t) return;
  ((sel = i), (Save.last = i), store(), refreshInfo());
  let e = () => {
    (showSet(i),
      (fight = new Fight(BOSSES[i], { seed: ++J3, ease: Save.opt.ease })),
      (fight.b.gap = 1e9),
      (fight.b.x = 0),
      (fight.b.z = 3),
      ng(),
      (introT = 0),
      Music.prep(BOSSES[i].song));
  };
  t ? e() : curtain(e);
}
function toTitle(i) {
  let t = () => {
    ((mode = "title"),
      (tour = null),
      (paused = !1),
      (Input.playing = !1),
      (panel = ""),
      show("title"),
      fx.dots.L.forEach((e) => {
        e.t = e.life;
      }),
      choose(sel, !0),
      playSong("title", 0, { fade: 1 }),
      focusOn(UI.title.querySelector(".go")));
  };
  i ? t() : curtain(t);
}
var practice = 0,
  CUTIN_T = 31,
  inCutin = () => mode === "fight" && !fight.over && fight.p.st === "special" && fight.p.t < CUTIN_T,
  CUTIN = 1.5;
/** 百鬼の道: いまの一体に挑む。とちゅうでやめても、ここから続けられる */
var isMichi = () => !!tour && tour.k === "michi",
  isDay = () => !!tour && tour.k === "day",
  KAN = ["", "一", "二", "三", "四", "五"],
  fudaList = () => Object.keys(tour.got).map((k) => FUDA[k].ico + (tour.got[k] > 1 ? `<sup>${tour.got[k]}</sup>` : "")).join(" ");
function michiGo(fast) {
  let list = locked(HIDDEN) ? EVERY : [...EVERY, HIDDEN];
  while (tour.i + 1 >= tour.o.length) tour.o.push(...michiOrder(list, tour.o[tour.o.length - 1]));
  Save.run = JSON.parse(JSON.stringify({ ...tour, ease: Save.opt.ease }));
  startFight(tour.o[tour.i], { fast, carry: { ...tour.c, charm: fudaSum(charmNow(), tour.got), foe: michiFoe(tour.i) } });
}
/** 今日の一番 */
var dayTitle = (k) => `${((k / 100) | 0) % 100}月${k % 100}日`,
  dayRules = (q) => [TOKU[q.a], SON[q.b]].map((r, i) => `<u class="ru${i}"><b>${r.name}</b>${r.t}</u>`).join(""),
  /** この七日の、はんこ */
  dayStamps = (k) =>
    `<span class="st">${[6, 5, 4, 3, 2, 1, 0]
      .map((i) => {
        let d = dayAdd(k, -i),
          w = Save.day.L[d];
        return `<i class="${w ? "r" + w[0] : ""}${i ? "" : " now"}">${w ? RANKS[w[0]] : ""}<small>${d % 100}</small></i>`;
      })
      .join("")}</span>`;
function dayGo(q, fast) {
  tour = { k: "day", q };
  startFight(q.id, { fast, carry: dayOpts(q) });
}
function dayResult(won) {
  let q = tour.q,
    D = Save.day,
    e = fight.f / 60,
    nm = BOSSES[q.id].name,
    old = D.L[q.k],
    news = [],
    tip = !won && (TIPS[q.id] || {})[fight.by],
    rk = won ? rankOf(fight) : 0,
    nr = won && (!old || e < old[1]);
  if (won) {
    old || D.n++;
    D.L[q.k] = [max(rk, old ? old[0] : 0), old ? min(old[1], e) : e];
    // ひと月より前のはんこは、しまう
    for (let k of Object.keys(D.L)) +k < dayAdd(q.k, -40) && delete D.L[k];
    let n = dayRun(D.L, q.k);
    !old && n > 1 && news.push(`${n}日つづけて勝っている`);
    D.b = max(D.b, n);
    for (let k in WEAR) WEAR[k].day && !Save.got[k] && (wearOpen(k) ? ((Save.got[k] = 1), news.push(`着物「${WEAR[k].name}」がふえた`)) : old || news.push(`あと${WEAR[k].day - D.n}日勝つと、着物がふえる`));
    store();
  }
  return `<div class="big sm">${won ? "今日の一番　勝ち" : "たおれた"}</div>${won ? `<div class="rank r${rk}">${RANKS[rk]}</div>` : tip ? `<p class="tip"><b>つぎは</b>${tip}</p>` : ""}<p class="pk nwr"><span>${dayTitle(q.k)}　${nm}</span>　<span>${TOKU[q.a].name}・${SON[q.b].name}</span></p><dl>${won ? "" : `<dt>相手の残り</dt><dd>${max(1, Math.round((fight.b.hp / fight.b.hpMax) * 100))}%</dd>`}<dt>かかった時間</dt><dd>${fmtTime(e)}${nr ? ' <span class="new">いちばん早い</span>' : ""}</dd><dt>受けた傷</dt><dd>${fight.stats.dmg}</dd></dl>${dayStamps(q.k)}${news.map((x) => `<p class="news">${x}</p>`).join("")}<div class="row"><button class="btn${won ? "" : " main"}" data-a="retry">もう一度</button>${won ? `<button class="btn" data-a="tell">結果を書きうつす</button>` : ""}<button class="btn${won ? " main" : ""}" data-a="title">相手をえらぶ</button></div>`;
}
function michiResult(won) {
  let e = fight.f / 60,
    id = fight.def.id,
    key = allKey("michi");
  tour.t += e;
  if (won) {
    tour.i++;
    let best = tour.i > Save[key],
      kin = Object.keys(WEAR).find((k) => WEAR[k].way),
      had = wearOpen(kin);
    best && (Save[key] = tour.i);
    let nw = !had && wearOpen(kin) && !Save.got[kin] && (Save.got[kin] = 1);
    tour.pick = fudaDraw(tour.got, tour.i);
    tour.c = { hp: fight.p.hp, heals: fight.p.heals, gauge: fight.p.gauge, saved: fight.p.saved };
    while (tour.i >= tour.o.length) tour.o.push(...michiOrder(EVERY, tour.o[tour.o.length - 1]));
    Save.run = JSON.parse(JSON.stringify({ ...tour, ease: Save.opt.ease }));
    store();
    return `<div class="big sm">${tour.i}体め　${BOSSES[id].name}をしずめた</div>${nw ? `<p class="news">着物「${WEAR[kin].name}」がふえた</p>` : ""}` + michiPick();
  }
  Save.run = null;
  store();
  let tip = (TIPS[id] || {})[fight.by],
    n = tour.i;
  return `<div class="big sm">${n ? `${n}体しずめて、たおれた` : "たおれた"}</div>${tip ? `<p class="tip"><b>${BOSSES[id].name}</b>${tip}</p>` : ""}<dl><dt>しずめた数</dt><dd>${n}体</dd><dt>いちばん遠くまで</dt><dd>${Save[key]}体</dd><dt>あわせた時間</dt><dd>${fmtTime(tour.t)}</dd></dl>${Object.keys(tour.got).length ? `<p class="got">${fudaList()}</p>` : ""}<div class="row"><button class="btn main" data-a="run" data-n="michi">はじめから</button><button class="btn" data-a="title">相手をえらぶ</button></div>`;
}
/** お札えらびの札三枚 */
function michiPick() {
  tour.at = performance.now();
  return `<p class="pk">お札を一枚えらぶ</p><div class="fd">${tour.pick
      .map((k, i) => {
        let q = FUDA[k],
          n = tour.got[k] || 0;
        return `<button class="${q.kin ? "kin" : ""}${i === 0 ? " main" : ""}" data-a="fuda" data-n="${k}"><i>${q.ico}</i><b>${q.name}${n ? `<small>${KAN[n + 1]}枚め</small>` : ""}</b><span>${q.t}</span></button>`;
      })
      .join("")}</div><p class="nx">つぎは <b>${BOSSES[tour.o[tour.i]].name}</b><button class="btn" data-a="title">ひと休みする</button></p>`;
}
function startFight(i, { fast: t = !1, carry: e = null, from: pr = 0, drill: dr = "" } = {}) {
  curtain(() => {
    practice = pr;
    pr && ((tour = null), (e = { phase: pr, gauge: 50, drill: dr }));
    ((sel = i), showSet(i));
    let s = BOSSES[i];
    ((fight = new Fight(s, { seed: ++J3, ease: Save.opt.ease, charm: charmNow(), ok: isDay() ? "kyubi" : okNow(), aid: e ? 0 : aidOf(i) * AID, ...(e || {}) })),
      okButton(fight.ok),
      ng(),
      _2(),
      Input.clear(),
      document.body.classList.toggle("pr", !!pr),
      UI.tell.classList.remove("on"),
      (UI.om.innerHTML = isDay() ? `<b>${TOKU[tour.q.a].name}</b><br>${SON[tour.q.b].name}` : (isMichi() ? `<b>${tour.i + 1}体め</b>　` : "") + (charmNow() === "none" ? "" : (isMichi() ? "" : "お守り　") + CHARMS[charmNow()].name + "　") + (isMichi() ? fudaList() : "") + (fight.aid ? `狐の加護 <b>${"一二三四"[aidOf(i) - 1]}</b>` : "")),
      UI.om.classList.remove("used"),
      (UI.dr.hidden = !dr),
      dr && drillInfo(),
      pr || isMichi() || isDay() || record(i).n++,
      store(),
      (UI.bn.textContent = s.name),
      (UI.bt.textContent = s.title),
      (UI.name.querySelector("b").textContent = s.name),
      (UI.name.querySelector("small").textContent = (isDay() ? "今日の一番　" : isMichi() ? `${tour.i + 1}体め　` : "") + s.title),
      (overT = 0),
      (paused = !1),
      (panel = ""),
      (Uc = 0),
      (introT = 0),
      (Cam.yaw = 0),
      (Cam.oy = Cam.op = 0),
      (Hero.P.roll = 0),
      (mode = "intro"),
      show("intro"),
      y2(!0),
      fx.num.warm(!0),
      (Input.playing = !1),
      playSong(s.song, pr ? pr - 1 : 0, { hard: 1, fade: 0.4 }),
      t ? beginFight() : ((introT = -CUTIN), Cam.p.set(3.5, 0.9, -3.5), sfx("taiko", 0.8)));
  });
}
function beginFight() {
  mode === "intro" &&
    ((mode = "fight"),
    UI.name.classList.remove("on"),
    y2(!1),
    fx.num.warm(!1),
    show("hud"),
    Input.clear(),
    (Input.playing = !0),
    document.activeElement && document.activeElement.blur(),
    Save.seen ||
      ((Save.seen = 1),
      store(),
      tell(
        Input.mode === "touch"
          ? (lineOn() ? "床が赤くなったら、そこから離れるか、当たる直前によける" : "相手が大きく構えたら、離れるか、当たる直前によける")
          : (lineOn() ? "床が赤くなったら" : "相手が大きく構えたら") + "、離れるか、当たる直前に " + ACTIONS[4][Input.mode === "pad" ? 3 : 2] + " でよける",
        6,
      )));
}
/** 練習の札: 技の名まえと、よけた数 */
function drillInfo() {
  let d = fight.drill,
    n = d.n - d.on;
  UI.dr.innerHTML = `<b>${MOVES[fight.def.id][d.id]}</b>${n ? `かわした <em>${d.ok}</em>／${n}${d.run > 1 ? `　つづけて <em>${d.run}</em>` : ""}` : DRILL_POS[fight.def.id] === d.id ? (fight.def.anchor ? "ふところに立つと来る" : "うしろへまわると来る") : "くり返し練習"}`;
}
function tell(i, t) {
  if (view) return;
  ((UI.tell.textContent = i), UI.tell.classList.add("on"), clearTimeout(O3), (O3 = setTimeout(() => UI.tell.classList.remove("on"), t * 1e3)));
}
function setPaused(i) {
  (mode === "intro" && beginFight(),
    !(mode !== "fight" || fight.over) &&
      ((paused = i),
      (Input.playing = !i),
      Input.clear(),
      show("hud", ...(i ? ["pause"] : [])),
      i && focusOn(UI.pause.querySelector(".main")),
      uiSfx(i ? "page" : "back")));
}
/** 勝ちを手柄帳とつきあわせ、あたらしい判を押す。出す札の文を返す */
function tegaCheck() {
  if (practice || fight.drill || fight.over !== "win") return "";
  Save.okw[fight.ok] = 1;
  let any = (f) => Object.keys(BOSSES).filter(f).length,
    w = {
      oks: Object.keys(Save.okw).length,
      ten: any((b) => [0, 1, 2].some((e) => (Save.rec[recKey(b, e)] || {}).r > 2)),
      hard: any((b) => (Save.rec[recKey(b, 2)] || {}).w > 0),
      michi: max(Save.michi, Save.michi0, Save.michi2, isMichi() ? tour.i : 0),
      day: Save.day.n,
    },
    had = tegaN(),
    L = Object.keys(TEGARA).filter((k) => !Save.teg[k] && (!TEGARA[k].of || TEGARA[k].of === fight.def.id) && TEGARA[k].ok(fight, w));
  if (!L.length) return "";
  for (let k of L) Save.teg[k] = 1;
  let nw = Object.keys(WEAR).filter((k) => WEAR[k].feat && !Save.got[k] && wearOpen(k) && (Save.got[k] = 1)),
    nx = Object.values(WEAR).find((q) => q.feat > tegaN());
  store();
  L.forEach((k, i) => setTimeout(() => sfx("pon", 0.6, 1 + i * 0.06), 500 + i * 160));
  return `<div class="tgn">${L.slice(0, 5).map((k, i) => `<span><i class="han on" style="animation-delay:${0.45 + i * 0.16}s">${TEGARA[k].s}</i>${TEGARA[k].name}</span>`).join("")}${L.length > 5 ? `<span>ほか${L.length - 5}</span>` : ""}</div>${nw[0] ? `<p class="news">着物「${WEAR[nw[0]].name}」がふえた</p>` : nx && Math.floor(had / 5) < Math.floor(tegaN() / 5) ? `<p class="news">手柄 ${tegaN()}。あと${nx.feat - tegaN()}で、着物がふえる</p>` : ""}`;
}
function showResult(i) {
  let t = BOSSES[fight.def.id],
    e = fight.f / 60,
    n = record(t.id),
    s;
  if (((Input.playing = !1), Input.clear(), isMichi())) s = michiResult(i);
  else if (isDay()) s = dayResult(i);
  else if (i) {
    let r = !practice && (!n.w || e < n.t),
      rk = rankOf(fight),
      seal = `<div class="rank r${rk}">${RANKS[rk]}</div>`;
    practice || (n.w++, (n.l = 0), (n.r = max(n.r || 0, rk)), r && (n.t = e));
    (tour && ((tour.t += e), (tour.d += fight.stats.dmg), tour.i++));
    let o = tour && tour.i >= tour.o.length,
      ak = o && allKey(tour.k),
      a = o && (!Save[ak] || tour.t < Save[ak]);
    a && (Save[ak] = tour.t);
    // あたらしくひらいたもの
    let news = [];
    let nw = Object.keys(WEAR).filter((k) => k !== "beni" && !Save.got[k] && wearOpen(k) && (Save.got[k] = 1)),
      no = Object.keys(CHARMS).filter((k) => k !== "none" && !Save.got["o" + k] && charmOpen(k) && (Save.got["o" + k] = 1));
    nw[0] && news.push(`着物${nw.map((k) => `「${WEAR[k].name}」`).join("")}がふえた`);
    let nk = Object.keys(OKUGI).filter((k) => OKUGI[k].need && !Save.got["k" + k] && !okLeft(k) && (Save.got["k" + k] = 1));
    nk[0] && news.push(`奥義${nk.map((k) => `「${OKUGI[k].name}」`).join("")}をおぼえた`);
    no[0] && news.push(`お守り${no.map((k) => `「${CHARMS[k].name}」`).join("")}をもらった`);
    let om = Object.keys(CHARMS).find((k) => CHARMS[k].of === t.id);
    !practice && !tour && om && !charmOpen(om) && news.push("「地」より上で勝つと、お守りがもらえる");
    let open = !Save.got.door && !leftFor();
    open && ((Save.got.door = 1), news.unshift("水鏡がひらいた。だれかが、こちらを見ている"));
    store();
    let line = locked(HIDDEN) ? EVERY : [...EVERY, HIDDEN],
      u = open && !tour ? HIDDEN : line[(line.indexOf(t.id) + 1) % line.length];
    s = `<div class="big">${o ? TOURS[tour.k].won : practice ? "練習おわり" : t.name + "に勝った"}</div>${practice || o ? "" : seal}<dl>${o ? `<dt>あわせて</dt><dd>${fmtTime(tour.t)}${a ? ' <span class="new">いちばん早い</span>' : ""}</dd><dt>受けた傷</dt><dd>${tour.d}</dd>` : `<dt>かかった時間</dt><dd>${fmtTime(e)}${r ? ' <span class="new">いちばん早い</span>' : ""}</dd><dt>受けた傷</dt><dd>${fight.stats.dmg}</dd><dt>直前でよけた</dt><dd>${fight.stats.just}回</dd>`}</dl>${news.map((x) => `<p class="news">${x}</p>`).join("")}<div class="row">${tour && !o ? `<button class="btn main" data-a="next">つぎは${BOSSES[tour.o[tour.i]].name}</button>` : o ? "" : `<button class="btn main" data-a="other" data-n="${u}">${BOSSES[u].name}に挑む</button><button class="btn" data-a="retry">もう一度</button>`}<button class="btn" data-a="title">相手をえらぶ</button></div>`;
  } else {
    let tip = (TIPS[t.id] || {})[fight.by],
      ph = fight.b.phase,
      a0 = aidOf(t.id),
      a1 = practice || tour ? 0 : ((n.l = (n.l || 0) + 1), store(), aidOf(t.id)),
      dk = tour ? "" : (MOVES[t.id][fight.by] ? fight.by : fight.by === "kaeshi" ? "kagami" : "");
    s = `<div class="big">たおれた</div>${tip ? `<p class="tip"><b>つぎは</b>${tip}</p>` : ""}<dl><dt>相手の残り</dt><dd>${Math.max(1, Math.round((fight.b.hp / fight.b.hpMax) * 100))}%</dd><dt>戦った時間</dt><dd>${fmtTime(e)}</dd></dl>${a1 > a0 ? `<p class="news">狐の加護が、${a0 ? "すこし強くなった" : "ついた"}。受ける傷が${Math.round(a1 * AID * 100)}%へる</p>` : ""}<div class="row"><button class="btn main" data-a="retry">${tour ? TOURS[tour.k].again : "もう一度"}</button>${!tour && ph > 1 && !practice ? `<button class="btn" data-a="from" data-n="${ph}">${["", "一", "二", "三"][ph]}の段を練習</button>` : ""}${practice ? `<button class="btn" data-a="go">はじめから挑む</button>` : ""}${dk ? `<button class="btn" data-a="drill" data-n="${dk}" data-p="${ph}">「${MOVES[t.id][dk]}」だけ練習</button>` : ""}<button class="btn" data-a="title">相手をえらぶ</button></div>`;
  }
  if (i) {
    let g = tegaCheck();
    g && (s = s.replace(/<div class="row">|<p class="pk">お札/, (m) => g + m));
  }
  ((UI.res.innerHTML = s),
    show("won"),
    (UI.won.style.background = i ? "" : "radial-gradient(#1a081000,#0c0008c8)"),
    setTimeout(() => focusOn(UI.res.querySelector(".main") || UI.res.querySelector(".btn")), 60));
}
var COMMANDS = {
  go: () => (locked(sel) ? (uiSfx("back"), UI.info.classList.remove("nudge"), UI.info.offsetWidth, UI.info.classList.add("nudge")) : startFight(sel)),
  tour: () => {
    panel = "tour";
    let q = dayFight(dayKey()),
      dw = Save.day.L[q.k];
    UI.tour.querySelector(".two").innerHTML = `<button class="btn day main" data-a="run" data-n="day"><b>今日の一番<small>${dayTitle(q.k)}</small></b><strong>${BOSSES[q.id].name}</strong><span>${dayRules(q)}</span>${dayStamps(q.k)}<em>${dw ? `今日は勝った　${fmtTime(dw[1])}` : "日づけがかわると、相手もきまりもかわる"}${Save.day.n ? `　勝った日 ${Save.day.n}` : ""}</em></button>` + Object.entries(TOURS)
      .map(([k, w]) => {
        let L = w.list(),
          b = Save[allKey(k)];
        return `<button class="btn" data-a="run" data-n="${k}"><b>${w.name}</b><span>${L.map((x) => BOSSES[x].name).join("・")}</span><em>${b ? `いちばん早い ${fmtTime(b)}` : "まだ勝ちぬいていない"}</em></button>`;
      })
      .join("");
    let R = Save.run,
      mk = Save[allKey("michi")];
    UI.tour.querySelector(".two").innerHTML += `<button class="btn way" data-a="run" data-n="michi"><b>百鬼の道</b><span>相手は順不同。勝つたびに、お札を一枚えらんで強くなる。相手も、一体ごとに手ごわくなる。どこまで行けるか。</span><em>${mk ? `いちばん遠くまで ${mk}体` : "まだ歩いていない"}</em></button>${R ? `<button class="btn cont" data-a="cont"><b>百鬼の道のつづき</b><span>${EASE[R.ease]}　${R.i + 1}体め　${BOSSES[R.o[R.i]].name}から</span></button>` : ""}`;
    show("title", "tour");
    focusOn(UI.tour.querySelector(".btn"));
    UI.tour.querySelector(".pan").scrollTop = 0;
  },
  run: (i) => {
    practice = 0;
    slowly(0);
    let k = i.dataset.n;
    if (k === "day") return dayGo(dayFight(dayKey()));
    if (k === "michi") {
      tour = { k, o: [], i: 0, t: 0, d: 0, got: {}, c: {} };
      return michiGo();
    }
    tour = { k, o: TOURS[k].list(), i: 0, t: 0, d: 0 };
    startFight(tour.o[0]);
  },
  /** 百鬼の道を、とちゅうから */
  cont: () => {
    practice = 0;
    slowly(0);
    Save.opt.ease = Save.run.ease;
    tour = JSON.parse(JSON.stringify(Save.run));
    if (!tour.pick) return michiGo();
    // お札をえらぶところで、やめていた
    UI.res.innerHTML = `<div class="big sm">百鬼の道　${tour.i + 1}体めへ</div>` + michiPick();
    panel = "won";
    show("title", "won");
    focusOn(UI.res.querySelector(".main"));
  },
  /** お札を一枚とって、つぎへ。勝ったいきおいの連打では、えらばれない */
  fuda: (i) => {
    let k = i.dataset.n;
    if (!isMichi() || !tour.pick || performance.now() - tour.at < 700) return;
    tour.pick = null;
    tour.got[k] = (tour.got[k] || 0) + 1;
    let q = fudaSum(charmNow(), tour.got);
    tour.c.hp = min(100 + (q.hp || 0), tour.c.hp + 25 + (q.rest || 0) + (k === "inochi" ? 20 : 0));
    tour.c.heals = min(3 + (q.heals || 0), tour.c.heals + 1);
    i.classList.add("got1");
    sfx("full", 0.8);
    michiGo();
  },
  wear: () => {
    panel = "wear";
    refreshWear();
    show("title", "wear");
    focusOn(UI.wear.querySelector(".sw .on"));
  },
  tgx: () => {},
  snap: () => snapOpen(),
  snapgo: (i) => snapSave(i),
  snapat: () => ((snapAt.at = snap.at = (snap.at + 1) % 3), (snap.d = 1), (snap.yaw = Cam0Yaw() + SNAP_YAW[snap.at]), (snap.pit = 0.16), snapRefresh()),
  snapfr: () => ((snapAt.fr = snap.fr = (snap.fr + 1) % 3), snapRefresh()),
  tega: () => {
    panel = "tega";
    let n = tegaN(),
      nx = Object.values(WEAR).find((q) => q.feat > n),
      cell = (k) => {
        let q = TEGARA[k],
          on = Save.teg[k],
          lk = q.of && locked(q.of);
        return `<button data-a="tgx" class="tg${on ? " on" : ""}"><i class="han">${lk ? "？" : q.s}</i><p><b>${lk ? "？？？" : q.name}</b>${lk ? "水鏡が、まだひらいていない。" : (q.of ? BOSSES[q.of].name + "。" : "") + q.t}</p></button>`;
      },
      K = Object.keys(TEGARA);
    UI.tega.querySelector("h3 small").textContent = `${n}／${TEGARA_N}`;
    UI.tega.querySelector(".hint").textContent = nx ? `勝ちかたの目あて。あと${nx.feat - n}で、着物がふえる。` : "すべての判がそろった。みごと。";
    UI.tega.querySelector(".tgl").innerHTML = `<h4>腕だめし</h4>${K.filter((k) => !TEGARA[k].of).map(cell).join("")}<h4>相手ごと</h4>${K.filter((k) => TEGARA[k].of).map(cell).join("")}`;
    show("title", "tega");
    focusOn(UI.tega.querySelector(".tg"));
    UI.tega.querySelector(".pan").scrollTop = 0;
  },
  put: (i) => {
    let k = i.dataset.n;
    if (!wearOpen(k)) {
      uiSfx("back");
      UI.wear.querySelector(".hint").textContent = WEAR[k].feat ? `「手柄帳」の判が${WEAR[k].feat}そろうと、ひらく。` : WEAR[k].day ? `「今日の一番」に${WEAR[k].day}日勝つと、ひらく。` : WEAR[k].way ? `「百鬼の道」で${WEAR[k].way}体しずめると、ひらく。` : WEAR[k].tour ? "「全員つづけて」を勝ちぬくと、ひらく。" : `${locked(WEAR[k].of) ? "かくれた相手" : BOSSES[WEAR[k].of].name}に勝つと、ひらく。`;
      return;
    }
    Save.wear = k;
    store();
    putOn(Hero, k);
    refreshWear();
    focusOn(UI.wear.querySelector(".sw .on"));
  },
  tab: (i) => {
    wearTab = +i.dataset.n;
    refreshWear();
    focusOn(UI.wear.querySelector(".on"));
  },
  tie: (i) => {
    let k = i.dataset.n;
    if (!charmOpen(k)) {
      uiSfx("back");
      UI.wear.querySelector(".hint").textContent = `${locked(CHARMS[k].of) ? "かくれた相手" : BOSSES[CHARMS[k].of].name}に「地」か「天」で勝つと、もらえる。`;
      return;
    }
    Save.charm = k;
    store();
    refreshWear();
    focusOn(UI.wear.querySelector(".sw .on"));
  },
  oku: (i) => {
    let k = i.dataset.n,
      n = okLeft(k);
    if (n) {
      uiSfx("back");
      UI.wear.querySelector(".hint").textContent = `あと${n}体、ちがう相手に勝つと、ひらく。`;
      return;
    }
    Save.ok = k;
    store();
    refreshWear();
    focusOn(UI.wear.querySelector(".sw .on"));
  },
  how: () => {
    ((panel = "how"),
      (UI.how.querySelector(".tb").innerHTML = howTable(Input.mode)),
      show(...(paused ? ["hud"] : [mode === "title" ? "title" : "won"]), "how"),
      focusOn(UI.how.querySelector(".main")),
      (UI.how.querySelector(".pan").scrollTop = 0));
  },
  keys: () => {
    ((panel = "keys"), grabEnd(), show(...(paused ? ["hud"] : ["title"]), "keys"), focusOn(UI.keys.querySelector(".main")));
  },
  grab: (i) => grabStart(i.dataset.n, +i.dataset.p),
  keys0: () => {
    (delete Save.opt.keys, delete Save.opt.pads, store(), applyKeys(), grabEnd("はじめのわりあてに戻した。"));
  },
  btn: () => {
    ((Save.opt.btn = ((Save.opt.btn ?? 1) + 1) % 3), store(), applyTouch(), refreshOpts());
  },
  lefty: () => {
    ((Save.opt.lefty = Save.opt.lefty ? 0 : 1), store(), applyTouch(), refreshOpts());
  },
  opt: () => {
    ((panel = "opt"), refreshOpts(), show(...(paused ? ["hud"] : ["title"]), "opt"), focusOn(UI.opt.querySelector(".main")));
  },
  emaki: () => openView(sel),
  vgo: (i) => {
    let L = locked(HIDDEN) ? EVERY : [...EVERY, HIDDEN];
    openView(L[(L.indexOf(view.id) + +i.dataset.n + L.length) % L.length]);
  },
  vmv: (i) => openView(view.id, i.dataset.n, i.dataset.n ? 1 : view.ph),
  vph: (i) => openView(view.id, view.mv, +i.dataset.n),
  vslow: () => {
    (slowly(!tempo), refreshView());
  },
  prac: () => {
    ((panel = "prac"), refreshPrac(), show("title", "prac"), focusOn(UI.prac.querySelector(".main")));
  },
  from: (i) => startFight(sel, { fast: !0, from: +i.dataset.n }),
  ease: (i) => {
    ((Save.opt.ease = +i.dataset.n), store(), refreshInfo(), focusOn(UI.info.querySelector(".seg .on")));
  },
  mouse: () => {
    ((Save.opt.mouse = Input.mouse = Input.mouse ? 0 : 1), store(), refreshOpts());
  },
  aid: () => {
    ((Save.opt.aid = Save.opt.aid ? 0 : 1), store(), refreshOpts());
  },
  vib: () => {
    ((Save.opt.vib = VIB.on = VIB.on ? 0 : 1), store(), refreshOpts(), rumble(120, 0.6));
  },
  close: () => {
    if (view) return closeView();
    snap && snapClose();
    ((Input.grab = null), (panel = ""),
      paused ? (show("hud", "pause"), focusOn(UI.pause.querySelector(".main"))) : (show("title"), focusOn(UI.title.querySelector(".go"))));
  },
  resume: () => setPaused(!1),
  pause: () => setPaused(!0),
  retry: () => {
    isDay() ? dayGo(tour.q, !0) : isMichi() ? COMMANDS.run({ dataset: { n: "michi" } }) : tour ? ((tour = { ...tour, i: 0, t: 0, d: 0 }), startFight(tour.o[0], { fast: !0 })) : startFight(fight.def.id, { fast: !0, from: practice, drill: fight.drill ? fight.drill.id : "" });
  },
  tell: (i) => {
    let q = tour && tour.q,
      w = q && Save.day.L[q.k];
    if (!w) return;
    let ok = () => (i.textContent = "書きうつした"),
      no = () => (i.textContent = "うつせなかった");
    try {
      navigator.clipboard.writeText(`小狐こよみの三番勝負\n${dayTitle(q.k)} 今日の一番\n${BOSSES[q.id].name}(${TOKU[q.a].name}・${SON[q.b].name})\n【${RANKS[w[0]]}】 ${fmtTime(w[1])}`).then(ok, no);
    } catch {
      no();
    }
  },
  slow: () => (slowly(!tempo), uiSfx("page"), focusOn(UI.pause.querySelector("[data-a=slow]"))),
  drill: (i) => startFight(fight.def.id === sel || mode === "title" ? sel : fight.def.id, { fast: !0, from: +i.dataset.p, drill: i.dataset.n }),
  title: () => toTitle(),
  next: () => startFight(tour.o[tour.i], { carry: { hp: min(100, fight.p.hp + 45), heals: min(fight.p.healMax, fight.p.heals + 1), gauge: fight.p.gauge } }),
  other: (i) => startFight(i.dataset.n),
  q: () => {
    ((Save.opt.q = (quality() + 1) % 3), store(), resize(), refreshOpts());
  },
  line: () => {
    ((Save.opt.line = ((Save.opt.line || 0) + 1) % 3), store(), refreshOpts(), refreshInfo());
  },
  kata: () => {
    ((Save.opt.kata = Save.opt.kata ? 0 : 1), store(), refreshOpts());
  },
  inv: () => {
    ((Save.opt.inv = Save.opt.inv ? 0 : 1), store(), refreshOpts());
  },
};
/** ゆっくり(練習のときだけ) */
var tempo = 0;
function slowly(on) {
  tempo = on ? 1 : 0;
  UI.pause.querySelector("[data-a=slow]").textContent = "ゆっくり " + (tempo ? "入" : "切");
}
function refreshPrac() {
  let lk = locked(sel),
    m = BOSSES[sel].moves,
    N = lk ? {} : MOVES[sel];
  UI.prac.querySelector("h3").textContent = "練習　" + (lk ? "？？？" : BOSSES[sel].name);
  UI.prac.querySelector(".mv").innerHTML = Object.keys(N)
    .map((k) => `<button class="btn" data-a="drill" data-n="${k}" data-p="${max(m[k].ph || 1, 1)}">${N[k]}</button>`)
    .join("");
  for (let b of UI.prac.querySelectorAll("[data-a=from]")) b.disabled = lk;
}
var wearTab = 0;
function refreshWear() {
  UI.wear.querySelectorAll(".tabs button").forEach((b, i) => b.classList.toggle("on", i === wearTab));
  UI.wear.querySelector(".sw").classList.toggle("oks", wearTab === 2);
  if (wearTab === 2) {
    UI.wear.querySelector(".sw").innerHTML = Object.entries(OKUGI)
      .map(([k, c]) => {
        let n = okLeft(k);
        return `<button class="ok ${k === okNow() ? "on" : ""}${n ? " no" : ""}" data-a="oku" data-n="${k}"><i style="color:${OK_COL[k]}">${n ? "" : okIcon(k)}</i><span>${n ? `あと${n}体` : c.name}</span></button>`;
      })
      .join("");
    UI.wear.querySelector(".hint").textContent = OKUGI[okNow()].t;
    return;
  }
  if (wearTab) {
    UI.wear.querySelector(".sw").innerHTML = Object.entries(CHARMS)
      .map(([k, c]) => {
        let o = charmOpen(k);
        return `<button class="${k === charmNow() ? "on" : ""}${o ? "" : " no"}" data-a="tie" data-n="${k}"><i class="om${k === "none" ? " na" : ""}">${o ? c.ico || "" : ""}</i><span>${o ? c.name : "？"}</span></button>`;
      })
      .join("");
    UI.wear.querySelector(".hint").textContent = CHARMS[charmNow()].t;
    return;
  }
  UI.wear.querySelector(".sw").innerHTML = Object.entries(WEAR)
    .map(([k, w]) => {
      let o = wearOpen(k);
      return `<button class="${k === Save.wear ? "on" : ""}${o ? "" : " no"}" data-a="put" data-n="${k}"><i style="background:linear-gradient(135deg,${w.c[2]} 0 34%,${w.c[1]} 34% 58%,${w.c[0]} 58%)"></i><span>${o ? w.name : "？"}</span></button>`;
    })
    .join("");
  UI.wear.querySelector(".hint").textContent = "相手に勝つと、着物がふえる。";
}
function refreshOpts() {
  let i = { mus: Cp(), se: y3(), shake: Save.opt.shake, look: Save.opt.look };
  for (let t of UI.opt.querySelectorAll("input")) ((t.value = i[t.dataset.o]), (t.nextElementSibling.textContent = t.value));
  ((UI.opt.querySelector("[data-a=q]").textContent = s8[quality()]),
    (UI.opt.querySelector("[data-a=line]").textContent = ["おまかせ", "いつも出す", "出さない"][Save.opt.line || 0]),
    (UI.opt.querySelector("[data-a=kata]").textContent = Save.opt.kata ? "肩ごし" : "まうしろ"),
    (UI.opt.querySelector("[data-a=inv]").textContent = Save.opt.inv ? "逆にする" : "ふつう"),
    (UI.opt.querySelector("[data-a=mouse]").textContent = Save.opt.mouse ? "左で打つ・右でよける" : "見まわす"),
    (UI.opt.querySelector("[data-a=btn]").textContent = BTNSIZE[Save.opt.btn ?? 1]),
    (UI.opt.querySelector("[data-a=lefty]").textContent = Save.opt.lefty ? "左がわ" : "右がわ"),
    (UI.opt.querySelector("[data-a=vib]").textContent = Save.opt.vib ? "あり" : "なし"),
    (UI.opt.querySelector("[data-a=aid]").textContent = Save.opt.aid ? "あり" : "なし"));
}
UI.opt.addEventListener("input", (i) => {
  let t = i.target,
    e = +t.value;
  ((t.nextElementSibling.textContent = e),
    t.dataset.o === "mus" ? (b3(e), Music.setLevel(e)) : t.dataset.o === "se" ? (_3(e), uiSfx("ok")) : ((Save.opt[t.dataset.o] = e), store()));
});
document.getElementById("ui").addEventListener("click", (i) => {
  let t = i.target.closest("button");
  !t ||
    t.classList.contains("act") ||
    (V2(),
    t.dataset.b
      ? (uiSfx("move"), choose(t.dataset.b))
      : COMMANDS[t.dataset.a] && (uiSfx(t.dataset.a === "go" || t.classList.contains("main") ? "ok" : "click"), COMMANDS[t.dataset.a](t)));
});
var focused = null;
function focusOn(i) {
  (focused && focused.classList.remove("foc"),
    (focused = i),
    i && Input.mode !== "touch" && (i.classList.add("foc"), i.scrollIntoView && i.scrollIntoView({ block: "nearest" })));
}
var B3 = () => (panel ? UI[panel] : paused ? UI.pause : mode === "title" ? UI.title : overT > 1 ? UI.won : null);
Input.on = {
  any: () => {
    (V2(), mode === "intro" && introT > -CUTIN + 0.4 && beginFight());
  },
  pause: () => {
    panel ? COMMANDS.close() : setPaused(!paused);
  },
  back: () => {
    panel ? COMMANDS.close() : paused && setPaused(!1);
  },
  ok: () => {
    let i = B3();
    i && (focused && i.contains(focused) ? focused.click() : focusOn(i.querySelector(".main,.go")));
  },
  nav: (i, t) => {
    let e = B3();
    if (!e) return;
    if (!focused || !e.contains(focused)) {
      focusOn(e.querySelector(".main,.go"));
      return;
    }
    if (focused.tagName === "INPUT" && i) {
      ((focused.value = +focused.value + i), focused.dispatchEvent(new Event("input", { bubbles: !0 })));
      return;
    }
    let n = focused.getBoundingClientRect(),
      s = n.x + n.width / 2,
      r = n.y + n.height / 2,
      o = null,
      a = 1e9;
    for (let u of e.querySelectorAll("button,input")) {
      if (u === focused) continue;
      let l = u.getBoundingClientRect(),
        c = l.x + l.width / 2 - s,
        h = l.y + l.height / 2 - r,
        f = c * i + h * t,
        p = abs(c * t) + abs(h * i);
      if (f < 6) continue;
      let d = f + p * 2.2;
      d < a && ((a = d), (o = u));
    }
    o && (focusOn(o), uiSfx("move"), o.dataset.b && choose(o.dataset.b));
  },
};
bindCanvas($3, UI.base, UI.nub);
for (let i in UI.act) bindButton(UI.act[i], i);
new MutationObserver(() => labelKeys(Input.mode)).observe(document.body, { attributes: !0, attributeFilter: ["data-mode"] });
applyKeys();
applyTouch();
document.addEventListener("visibilitychange", () => {
  document.hidden && mode === "fight" && !paused && setPaused(!0);
});
var Je = vec(),
  ln = vec(),
  G3 = vec();
function onEvent(i) {
  let t = fight.p,
    e = fight.b,
    n = cur.id,
    s = cur.stage;
  F3(i, n);
  let r = (o, a = 0) => [e.x + sin(e.dir) * o + cos(e.dir) * a, e.z + cos(e.dir) * o - sin(e.dir) * a];
  n === "orochi" && OR_EV[i.type] && OR_EV[i.type](i, s, cur.b);
  n === "hoo" && HO_EV[i.type] && HO_EV[i.type](i, s, cur.b);
  n === "kappa" && KP_EV[i.type] && KP_EV[i.type](i, s, cur.b);
  n === "fura" && FR_EV[i.type] && FR_EV[i.type](i, s, cur.b);
  n === "tanuki" ? TN_EV[i.type] && TN_EV[i.type](i, s, cur.b) : n === "kage" && i.type === "fire0" && (tnFire(i.q, s, 1), kpFire(i.q, s, 1), frFire(i.q, s, 1));
  switch (i.type) {
    case "raiko":
      frRaku(i.x, i.z, 1.7);
      break;
    case "hiwa":
      (fx.ring(i.x, i.z, "#8ad0ff", 4.6, 0.4), fx.ring(i.x, i.z, "#3a7cff", 3.4, 0.3), fx.burst(22, { y: 0.5 }, (o, a) => ({ x: i.x + sin(a) * 0.8, z: i.z + cos(a) * 0.8, vx: sin(a) * 9, vy: 1.6 + rnd() * 2, vz: cos(a) * 9, dr: 2.2, r0: 0.6, r1: 0.1, life: 0.5, k: 4, c: STBLUE[floor(rnd() * 3)] })));
      break;
    case "migawari":
      isMichi() || UI.om.classList.add("used");
      fx.kick(0.7);
      whiteOut = 0.3;
      fx.ring(t.x, t.z, "#ffe08a", 4, 0.5);
      fx.burst(22, { y: 1.1 }, (o, a) => ({ x: t.x, z: t.z, vx: sin(a) * (2 + rnd() * 5), vy: 2 + rnd() * 5, vz: cos(a) * (2 + rnd() * 5), g: 7, dr: 1.6, r0: 0.2, r1: 0.08, life: 0.9, k: 11, vr: 5, c: rnd() < 0.5 ? "#ffe08a" : "#ff6a5a" }));
      tell("お守りが、身代わりに割れた", 3);
      break;
    case "drill":
      if (view) break;
      drillInfo();
      UI.dr.classList.remove("ok", "ng");
      UI.dr.offsetWidth;
      UI.dr.classList.add(i.ok ? "ok" : "ng");
      i.ok ? sfx("full", 0.5, 1 + min(i.run, 8) * 0.05) : tell((TIPS[n] || {})[fight.drill.id] || "", 5);
      break;
    case "hit": {
      bossFlash = max(bossFlash, i.heavy ? 0.3 : 0.2);
      let o = t.x - i.x,
        a = t.z - i.z,
        u = hypot(o, a) || 1,
        l = i.src === "tail" || i.src === "fire" ? 0.2 : 0.9,
        c = i.x + (o / u) * l,
        h = i.z + (a / u) * l,
        f = i.src === "a4" ? 1.7 : 1.2;
      // 打たれたほうへ、びくりとずれる
      cur.jt = [-o / u, -a / u, (i.heavy ? 0.2 : i.src === "tail" || i.src === "fire" ? 0.05 : 0.09) * (BOSSES[cur.id].anchor ? 0.6 : 1), 0];
      (fx.spark(c, f, h, i.heavy ? 1.3 : i.src === "tail" ? 0.55 : 0.9, i.src === "thrust" || i.crit ? "#ffd050" : "#8fd4ff"),
        i.heavy && (fx.kick(0.22), fx.flash(c, f, h, 0.16, "#ffdca0"), rumble(90, 0.5)),
        fx.num.add(i.x, i.y + 0.6, i.z, i.d, i.crit ? "crit" : i.heavy ? "big" : ""));
      break;
    }
    case "burst":
      if (!i.own && (i.kd === "silk" || i.kd === "ko")) {
        silkPuff(i.x, i.y, i.z, 12, 5, 0.4);
        break;
      }
      if (i.kd === "tsubo") {
        (sakeSplash(i.x, i.y, i.z, 12, 5), fx.chips(i.x, i.z, 8, "#8c5a4c", 5));
        if (!i.own) break;
      }
      (fx.spark(i.x, i.y, i.z, i.lv > 1 ? 1.6 : 1, i.own ? "#4a9cff" : "#8fc4ff"),
        fx.burst(i.lv > 1 ? 14 : 7, { x: i.x, y: i.y, z: i.z }, () => ({
          vx: (rnd() - 0.5) * 7,
          vy: rnd() * 4,
          vz: (rnd() - 0.5) * 7,
          dr: 2.4,
          r0: 0.5,
          r1: 0.22,
          life: 0.42 + rnd() * 0.16,
          k: 4,
          c: rnd() < 0.6 ? "#3f8cff" : "#7fd0ff",
        })));
      break;
    case "dodge":
      fx.jet(t.x, t.z, t.da, 6, s.dust, 4);
      break;
    case "just":
      ((whiteOut = 0.22),
        fx.ring(t.x, t.z, "#bfe8ff", 5, 0.5),
        fx.burst(18, { y: 1 }, (o, a) => ({
          x: t.x + sin(a),
          z: t.z + cos(a),
          vx: sin(a) * 8,
          vz: cos(a) * 8,
          vy: rnd() * 2,
          dr: 3,
          r0: 0.3,
          r1: 0.05,
          k: o % 3 ? 1 : 5,
          ro: 0,
          c: "#a8dcff",
          life: 0.7,
        })),
        (Oc = 1),
        rumble(120, 0.4));
      break;
    case "charged":
      (fx.dot({ x: Hero.tip.x, y: Hero.tip.y, z: Hero.tip.z, r0: 0.4, r1: i.lv > 1 ? 2 : 1.2, life: 0.35, c: "#7fd0ff", k: 2 }),
        fx.dot({ x: Hero.tip.x, y: Hero.tip.y, z: Hero.tip.z, r0: i.lv > 1 ? 1.8 : 1.1, r1: 0.2, life: 0.25, c: "#dff6ff", k: 5 }));
      break;
    case "fire":
      fx.kick(i.lv > 1 ? 0.18 : 0.06);
      break;
    case "thrust":
      (fx.jet(t.x, t.z, t.dir, 9, s.dust, 6),
        fx.burst(10, {}, () => ({
          x: t.x + (rnd() - 0.5) * 1.6,
          y: 0.3 + rnd() * 1.7,
          z: t.z + (rnd() - 0.5) * 1.6,
          vx: sin(t.dir) * (9 + rnd() * 9),
          vz: cos(t.dir) * (9 + rnd() * 9),
          dr: 2,
          wait: 0.12 + rnd() * 0.12,
          r0: 0.2,
          r1: 0.06,
          life: 0.26,
          k: 1,
          c: rnd() < 0.5 ? "#9fe0ff" : "#e4f6ff",
        })));
      break;
    case "special":
      okName(fight.ok);
      if (i.ok !== "kyubi") {
        fx.ring(t.x, t.z, OK_COL[i.ok], 5, 0.7);
        break;
      }
      (fx.ring(t.x, t.z, "#7fc0ff", 6, 0.7),
        fx.burst(20, { y: 0.3 }, (o, a) => ({
          x: t.x + sin(a) * 2.7,
          z: t.z + cos(a) * 2.7,
          vx: -sin(a) * 1.2 + cos(a) * 3,
          vy: 2.4 + rnd() * 4,
          vz: -cos(a) * 1.2 - sin(a) * 3,
          r0: 0.3 + rnd() * 0.12,
          r1: 0.12,
          life: 0.7,
          wait: rnd() * 0.4,
          k: 4,
          c: o % 5 === 0 ? "#ffa03a" : o % 2 ? "#5ab4ff" : "#3f8cff",
        })),
        s.kick(0.6, t.x, t.z));
      break;
    case "tail": {
      fx.kick(0.07);
      let o = fight.shots[fight.shots.length - 1];
      (o && o.own === 2 && (tails.tip(i.i, Je), (o.off = [Je.x - o.x, Je.y - o.y, Je.z - o.z])), tails.fire(i.i));
      break;
    }
    case "tsuki": {
      let { x: q, z: w } = i;
      okFx.tsuki(q, w);
      fx.kick(i.ok ? 1.1 : 0.6);
      rumble(i.ok ? 260 : 120, 0.9);
      fx.flash(q, 1.6, w, 1, "#ffd88a");
      i.ok && (whiteOut = max(whiteOut, 0.14));
      fx.ring(q, w, "#ffe9a8", 7, 0.5);
      s.kick(0.9, q, w);
      fx.burst(26, { y: 0.2 }, (o, a) => ({ x: q + sin(a) * 1.2, z: w + cos(a) * 1.2, vx: sin(a) * (4 + rnd() * 6), vy: 2 + rnd() * 7, vz: cos(a) * (4 + rnd() * 6), g: 15, dr: 0.5, r0: 0.12 + rnd() * 0.16, r1: 0.04, life: 0.8, k: o % 3 ? 4 : 2, c: ["#ffe08a", "#fff6d0", "#ffb03a"][o % 3] }));
      fx.chips(q, w, 8, s.dust);
      break;
    }
    case "toki":
      fx.ring(i.x, i.z, "#c8f4ff", 11, 0.9);
      fx.flash(i.x, 1.6, i.z, 0.7, "#a8e8ff");
      fx.kick(0.2);
      break;
    case "tokiend":
      fx.ring(e.x, e.z, "#8fd8ff", 5, 0.5);
      break;
    case "wake":
      fx.flash(i.x, 1.4, i.z, 0.7, "#5aa4ff");
      fx.ring(i.x, i.z, "#7fc0ff", 4.5, 0.5);
      break;
    case "wakehit":
      okFx.hit(i.k);
      break;
    case "full":
      fx.ring(t.x, t.z, "#7fc8ff", 2.4, 0.5);
      break;
    case "heal":
      ((Oc = 1),
        fx.ring(t.x, t.z, "#8fe88a", 2.2, 0.6),
        fx.burst(20, {}, (o, a) => ({
          x: t.x + sin(a) * (0.75 + rnd() * 0.35),
          y: 0.2 + rnd() * 0.9,
          z: t.z + cos(a) * (0.75 + rnd() * 0.35),
          vy: 1.1 + rnd() * 1.5,
          dr: 0.6,
          r0: o % 3 ? 0.2 : 0.3,
          r1: 0.05,
          life: 0.85 + rnd() * 0.4,
          wait: rnd() * 0.3,
          k: o % 4 === 3 ? 3 : 5,
          vr: o % 4 === 3 ? 3 : 0,
          ro: 0,
          c: o % 4 === 3 ? "#ffc0d4" : o % 2 ? "#a4f59a" : "#ffe89a",
        })));
      break;
    case "ouch":
      ((Yp = 0.7),
        (UI.hurt.style.opacity = i.big ? 1 : 0.7),
        fx.spark(t.x, 1, t.z, i.big ? 1.5 : 1, "#ff7a5a"),
        fx.num.add(t.x + 0.9, 1.2, t.z, i.d, "me"),
        fx.kick(i.big ? 0.55 : 0.3),
        rumble(i.big ? 260 : 130, i.big ? 1 : 0.6));
      break;
    case "return":
      (fx.spark(i.x, 1.1, i.z, 1.4, "#ffc060"), fx.kick(0.15));
      break;
    case "slam": {
      let o = n === "ushi" ? (e.mv && /tobi|jishin/.test(e.mv.id) ? 0 : 3.2) : n === "musha" ? 1.4 : n === "tengu" ? (e.mv && e.mv.id === "shaku" ? 2.7 : 0) : n === "kyubi" ? (e.mv && e.mv.id === "tobi" ? 0.6 : 2.4) : n === "jorou" ? 0 : n === "shuten" ? (i.fw ?? 3.6) : 3,
        [a, u] = r(o);
      (fx.kick(i.big ? 0.6 : 0.42),
        fx.dust(a, u, 20, 1.6, s.dust, 6),
        fx.chips(a, u, 12, { ryu: "#8f9ac0", musha: "#6c7086", kyubi: "#cfd6f4", tengu: "#9a8c84", tanuki: "#9c7a58", kappa: "#c8a880", gasha: "#7c5c58", jorou: "#7c9460", shuten: "#8c6a78", karakuri: "#c8905c", orochi: "#6c8c8c", hoo: "#5c3c44", fura: "#e8b850", kage: "#c8d4f8" }[n] || "#7d6a74", 6),
        s.kick(0.8, a, u));
      break;
    }
    case "crash":
      (fx.kick(0.8),
        fx.chips(i.x, i.z, 26, "#7a6472", 8),
        fx.dust(i.x, i.z, 24, 1, s.dust, 6),
        n === "ushi" && fx.str.column(sin(e.dir) * 15, cos(e.dir) * 15, 2.2, "#5a78c0", "#fff0ea", 9),
        s.kick(1, i.x, i.z));
      break;
    case "charge":
    case "leap": {
      let [o, a] = r(n === "ushi" ? -2 : 0);
      (fx.kick(0.25), fx.dust(o, a, 18, 1, s.dust, 5));
      break;
    }
    case "scrape":
      for (let o = 0; o < 3; o++) {
        let [a, u] = r(-1.6, o - 1);
        fx.burst(4, { x: a, y: 0.2, z: u }, () => ({
          vx: -sin(e.dir) * 5 + (rnd() - 0.5) * 3,
          vy: 1 + rnd() * 2,
          vz: -cos(e.dir) * 5 + (rnd() - 0.5) * 3,
          dr: 2,
          r0: 0.3,
          r1: 0.95,
          life: 0.7,
          wait: o * 0.24,
          c: s.dust,
          a: 0.92,
          k: 6,
        }));
      }
      break;
    case "dizzy":
      fx.dust(e.x, e.z, 14, 2, s.dust, 2);
      break;
    case "glint": {
      let o = cur.b.tip || cur.b.mouth;
      e.vis > 0.5 && fx.dot({ x: o.x, y: o.y, z: o.z, r0: i.big ? 2.6 : 1.9, r1: 0.3, life: 0.24, c: "#dff0ff", k: 5, ro: 0.4, vr: 5 });
      break;
    }
    case "iai":
      (fx.sl.add(i.x0, i.z0, i.x1, i.z1, { w: 1.6, y: 1.25 }),
        fx.kick(0.24),
        fx.burst(16, { y: 1 }, (o) => {
          let a = o / 16;
          return {
            x: lerp(i.x0, i.x1, a),
            z: lerp(i.z0, i.z1, a),
            vx: (rnd() - 0.5) * 4,
            vy: rnd() * 4,
            vz: (rnd() - 0.5) * 4,
            r0: 0.3,
            r1: 0,
            k: 1,
            life: 0.45,
            c: "#a8c8ff",
          };
        }),
        s.kick(0.5, i.x1, i.z1));
      break;
    case "spear":
      (fx.kick(0.5), s.kick(0.9, e.x, e.z), fx.dust(e.x, e.z, 16, 1.6, s.dust, 5));
      break;
    case "crouch":
      fx.dust(e.x, e.z, 8, 1.4, s.dust, 2);
      break;
    case "foxcall": {
      let o = cur.b.head3(Je);
      fx.ring(e.x, e.z, "#c45cff", i.big ? 6 : 3.5, 0.6);
      fx.dot({ x: o.x, y: o.y, z: o.z, r0: 0.4, r1: 3, life: 0.5, c: "#e0a8ff", k: 2, a: 0.4 });
      break;
    }
    case "gust":
      (fx.kick(0.4), gustFx(e.x, e.z, i.a, 0.62, 11.5), rumble(120, 0.4));
      break;
    case "flap": {
      fx.dust(e.x, e.z, i.big ? 20 : 12, 1.4, s.dust, i.big ? 7 : 4);
      i.big ? gustFx(e.x, e.z, 0, PI, 4.6) : fx.ring(e.x, e.z, "#9ae0cc", 3.4, 0.4);
      break;
    }
    case "plume":
      fx.burst(6, {}, () => ({ x: cur.b.hands[1].x, y: cur.b.hands[1].y, z: cur.b.hands[1].z, vx: (rnd() - 0.5) * 5, vy: rnd() * 2, vz: (rnd() - 0.5) * 5, g: 2, r0: 0.14, life: 0.7, k: 11, vr: 8, c: leaf() }));
      break;
    case "jingle": {
      let o = cur.b.hands[0];
      fx.dot({ x: o.x, y: o.y, z: o.z, r0: i.big ? 2.2 : 1.3, r1: 0.3, life: 0.3, c: "#ffe8a8", k: 5, ro: 0.4, vr: 4 });
      fx.dot({ x: o.x, y: o.y, z: o.z, r0: 0.4, r1: i.big ? 6 : 3, life: 0.6, c: "#ffe0a0", k: 2, a: 0.7 });
      break;
    }
    case "vortex":
      (fx.kick(0.4), fx.ring(0, 0, "#9ae0cc", 9, 0.9));
      break;
    case "palm":
      (palmFx(i), i.big && rumble(160, 0.6));
      break;
    case "chomp":
      (palmFx({ ...i, big: 1 }), fx.kick(0.3), fx.chips(i.x, i.z, 10, "#f0e0c0", 7));
      break;
    case "clap":
      fx.kick(0.6);
      fx.ring(i.x, i.z, "#fff0d0", 5, 0.4);
      fx.dust(i.x, i.z, 22, 0.8, s.dust, 7);
      petalPuff(i.x, i.z, 16, 6);
      for (let o of [-1, 1]) fx.sl.add(i.x, i.z, i.x + cos(i.a) * o * 11, i.z - sin(i.a) * o * 11, { w: 1.5, y: 0.8, c: "#a8ffd0", life: 0.36 });
      s.kick(0.9, i.x, i.z);
      break;
    case "dig":
      fx.kick(i.up ? 0.5 : 0.35);
      for (let o = 0; o < 7; o++) {
        let a = (o / 7) * TAU;
        fx.dust(e.x + sin(a) * 2.6, e.z + cos(a) * 2.6, 5, 0.9, s.dust, 4);
        fx.chips(e.x + sin(a) * 2.2, e.z + cos(a) * 2.2, 4, "#6c4c50", 6);
      }
      s.kick(0.8, e.x, e.z);
      break;
    case "pool":
      fx.ring(i.x, i.z, "#ffe0e8", i.r, 0.35);
      sakeSplash(i.x, 0.3, i.z, 8, 4);
      break;
    case "shard":
      (sakeSplash(i.x, 0.5, i.z, 12, 5), fx.chips(i.x, i.z, 9, "#8c5a4c", 5));
      break;
    case "flare":
      (fx.kick(i.own ? 0.35 : 0.16), fx.ring(i.x, i.z, i.own ? "#8ad0ff" : "#ffb050", i.r * 1.3, 0.35), fx.dots.add({ x: i.x, y: 0.8, z: i.z, r0: i.r * 2.4, life: 0.12, c: i.own ? "#9ad8ff" : "#ffc060", a: 0.7 }));
      i.own && tell("酒が燃えて、鬼を焼く", 2.2);
      break;
    case "hic":
      fx.dot({ x: cur.b.mouth.x, y: cur.b.mouth.y + 0.3, z: cur.b.mouth.z, vy: 0.9, r0: 0.16, r1: 0.4, life: 1, k: 6, c: "#ffd0dc" });
      break;
    case "stomp":
      (fx.kick(0.28), fx.dust(i.x, i.z, 12, 1.2, s.dust, 5), s.kick(0.45, i.x, i.z));
      break;
    case "don":
      (fx.kick(0.34), fx.ring(e.x, e.z, "#ffd890", 3.4, 0.3), rumble(60, 0.35));
      break;
    case "gulp":
    case "drink":
      sakeSplash(cur.b.mouth.x, cur.b.mouth.y - 0.2, cur.b.mouth.z, 5, 1.6);
      break;
    case "yoi":
      (fx.kick(0.4), fx.burst(26, { y: 1.6 }, (o, a) => ({ x: e.x + sin(a), z: e.z + cos(a), vx: sin(a) * (3 + rnd() * 4), vy: 2 + rnd() * 4, vz: cos(a) * (3 + rnd() * 4), dr: 1.4, r0: 0.7, r1: 0.1, life: 0.7, k: 4, c: STFIRE[floor(rnd() * 3)] })), tell("飲みほして、火をまとった", 2.4));
      break;
    case "choke":
      (fx.kick(0.5), sakeSplash(cur.b.mouth.x, cur.b.mouth.y, cur.b.mouth.z, 34, 6), tell("酒にむせて、ひっくり返った", 2.6));
      break;
    case "blaze":
      (fx.kick(0.35), fx.dots.add({ x: cur.b.mouth.x, y: cur.b.mouth.y, z: cur.b.mouth.z, r0: 3.4, life: 0.14, c: "#ffd080", a: 0.8 }));
      break;
    case "toss":
      sakeSplash(cur.b.hands[1].x, cur.b.hands[1].y, cur.b.hands[1].z, 4, 2);
      break;
    case "snap":
      (fx.flash(cur.b.hands[1].x, cur.b.hands[1].y, cur.b.hands[1].z, 0.2, "#ffc060"), fx.kick(0.2));
      break;
    case "catch":
      (fx.kick(0.2), fx.spark(cur.b.hands[0].x, 1.6, cur.b.hands[0].z, 0.8, "#ffd890"));
      break;
    case "throw":
      (fx.kick(0.25), fx.dust(e.x, e.z, 10, 1.4, s.dust, 5));
      break;
    case "dizzy":
      tell("目を回している。いまだ", 2.4);
      break;
    case "whirl":
      (fx.dust(e.x, e.z, 14, 2.6, s.dust, 6), i.k === undefined && fx.kick(0.4));
      break;
    case "web":
      fx.ring(i.x, i.z, "#fff0f8", i.r, 0.35);
      silkPuff(i.x, 0.3, i.z, 6, 3);
      break;
    case "webcut":
      silkPuff(i.x, 0.35, i.z, 16, 5, 0.15);
      fx.spark(i.x, 0.6, i.z, 0.8, "#ffd0e0");
      break;
    case "stick":
      silkPuff(t.x, 0.2, t.z, 3, 2, 0);
      break;
    case "scuttle":
      fx.dust(e.x, e.z, 7, 2.2, s.dust, 3);
      break;
    case "stab":
      (fx.kick(i.big ? 0.4 : 0.2), fx.dust(i.x, i.z, i.big ? 16 : 7, i.big ? 1 : 0.5, s.dust, i.big ? 6 : 4), fx.chips(i.x, i.z, i.big ? 10 : 5, "#7c9460", 6), i.big && s.kick(0.5, i.x, i.z));
      break;
    case "fang": {
      let [o, a] = r(3.6);
      (fx.kick(0.42), fx.dust(o, a, 14, 1, s.dust, 5), fx.chips(o, a, 8, "#7c9460", 6), fx.sl.add(o - cos(e.dir) * 2, a + sin(e.dir) * 2, o + cos(e.dir) * 2, a - sin(e.dir) * 2, { w: 1.6, y: 0.9, c: "#ff5a78", life: 0.3 }));
      break;
    }
    case "spin":
      silkPuff(cur.b.mouth.x, cur.b.mouth.y, cur.b.mouth.z, i.big ? 24 : 9, 4);
      break;
    case "silk":
      silkPuff(cur.b.mouth.x, cur.b.mouth.y, cur.b.mouth.z, 5, 3, 0);
      break;
    case "pulled":
      (fx.kick(0.4), silkPuff(t.x, 1, t.z, 14, 4), rumble(180, 0.6));
      break;
    case "hatch":
      (fx.dust(i.x, i.z, 5, 0.4, s.dust, 3), silkPuff(i.x, 1.2, i.z, 5, 3, 0.6));
      break;
    case "rise":
      (fx.kick(0.3), fx.dust(e.x, e.z, 20, 2, s.dust, 5), silkPuff(e.x, 1, e.z, 14, 5));
      break;
    case "wheel":
      (fx.kick(0.35), fx.ring(e.x, e.z, "#ff7a98", 7, 0.5), silkPuff(e.x, 1.4, e.z, 18, 6));
      break;
    case "spit": {
      let o = cur.b.mouth;
      fx.burst(8, {}, () => ({ x: o.x, y: o.y, z: o.z, vx: sin(e.dir) * 4 + (rnd() - 0.5) * 4, vy: (rnd() - 0.5) * 3, vz: cos(e.dir) * 4 + (rnd() - 0.5) * 4, dr: 2, r0: 0.5, r1: 0.05, life: 0.4, k: 4, c: oniC() }));
      break;
    }
    case "gouka":
      if (i.oni) {
        (fx.kick(1), (whiteOut = 0.16), s.kick(1), rumble(700, 0.8));
        let [o, a] = r(7.6);
        fx.str.column(o, a, 2.4, "#12a070", "#e8ffd8", 7);
        petalPuff(0, 0, 60, 13);
        break;
      }
      if (i.wind) {
        i.outer
          ? fx.burst(70, {}, () => {
              let a = rnd() * TAU,
                r = 6 + rnd() * 7;
              return { x: sin(a) * r, y: rnd() * 3, z: cos(a) * r, vx: cos(a) * 16, vy: 3 + rnd() * 4, vz: -sin(a) * 16, dr: 1.4, g: 2, r0: 0.14 + rnd() * 0.12, life: 0.9, k: rnd() < 0.6 ? 11 : 1, vr: 12, c: rnd() < 0.7 ? leaf() : "#dcfff0" };
            })
          : (gustFx(0, 0, 0, PI, 8), fx.str.column(0, 0, 3.2, "#3c9484", "#e8fff0", 8), fx.ring(0, 0, "#c8f4e4", 9, 0.5));
        for (let o = 0; o < 10; o++) {
          let a = (o / 10) * TAU,
            r = i.outer ? 9 : 4;
          fx.dust(sin(a) * r, cos(a) * r, 5, 1, s.dust, 6);
        }
      }
      (fx.kick(0.9), (whiteOut = 0.12), s.kick(1), rumble(200, 0.6));
      break;
    case "vanish":
    case "appear":
    case "clone": {
      let o = i.x ?? e.x,
        a = i.z ?? e.z;
      fx.burst(18, { y: 0.4 }, () => ({
        x: o + (rnd() - 0.5) * 1.4,
        y: 0.3 + rnd() * 2.8,
        z: a + (rnd() - 0.5) * 1.4,
        vx: (rnd() - 0.5) * 2,
        vy: 0.6 + rnd() * 1.5,
        vz: (rnd() - 0.5) * 2,
        r0: 0.72,
        r1: 0.35,
        life: 0.62,
        k: 4,
        c: n === "kyubi" || n === "kage" ? FOXC[floor(rnd() * 3)] : rnd() < 0.5 ? "#3a62e0" : "#7fa8ff",
      }));
      n === "kyubi" && fx.dust(o, a, 12, 1.2, "#e8dcf4", 3);
      break;
    }
    case "kdodge":
      fx.dust(e.x, e.z, 7, 0.8, s.dust, 4);
      s.ripple && s.ripple(e.x, e.z, 1.2);
      break;
    case "kthrust":
      fx.sl.add(i.x0, i.z0, i.x1, i.z1, { w: 1.3, y: 1, c: "#c87aff", life: 0.3 });
      fx.jet(e.x, e.z, e.dir, 9, s.dust, 6);
      fx.kick(0.16);
      s.kick(0.6, e.x, e.z);
      break;
    case "kcharge": {
      let o = cur.b.tip;
      fx.dot({ x: o.x, y: o.y, z: o.z, r0: 1.6, r1: 0.2, life: 0.5, c: "#d08aff", k: 2 });
      break;
    }
    case "kspecial":
      fx.kick(0.3);
      fx.ring(e.x, e.z, "#c45cff", 6, 0.7);
      fx.burst(22, { y: 0.3 }, (o, a) => ({ x: e.x + sin(a) * 2.6, z: e.z + cos(a) * 2.6, vx: -sin(a) * 1.2 + cos(a) * 3, vy: 2.4 + rnd() * 4, vz: -cos(a) * 1.2 - sin(a) * 3, r0: 0.34, r1: 0.12, life: 0.75, wait: rnd() * 0.4, k: 4, c: FOXC[o % 3] }));
      s.kick(0.6, e.x, e.z);
      break;
    case "kheal":
      fx.ring(e.x, e.z, "#c0ff9a", 2.2, 0.6);
      fx.burst(16, {}, (o, a) => ({ x: e.x + sin(a) * 0.9, y: 0.2 + rnd(), z: e.z + cos(a) * 0.9, vy: 1.1 + rnd() * 1.5, dr: 0.6, r0: 0.22, r1: 0.05, life: 1, k: 5, ro: 0, c: o % 2 ? "#c8f59a" : "#e8c8ff" }));
      break;
    case "kdrop":
      fx.burst(12, { y: 1.2 }, (o, a) => ({ x: e.x, z: e.z, vx: sin(a) * 3, vy: 3 + rnd() * 2, vz: cos(a) * 3, g: 12, r0: 0.16, r1: 0.1, life: 0.8, k: 9, c: o % 3 ? "#ffffff" : "#28243c" }));
      break;
    case "tsuki":
      (fx.kick(0.2), fx.sl.add(e.x, e.z, e.x + sin(e.dir) * 7.6, e.z + cos(e.dir) * 7.6, { w: 0.9, y: 1.7, c: "#ff8a9c", life: 0.2 }));
      break;
    case "hiraku": {
      let [o, a] = r(1.8);
      (fx.kick(0.4), fx.ring(o, a, "#ffd0d8", 4, 0.3), kamiFubuki(o, 1.8, a, 26, 6, 3), fx.dot({ x: o, y: 1.9, z: a, r0: 0.8, r1: 4.4, life: 0.24, k: 2, c: "#ff8a9c", a: 0.8 }));
      break;
    }
    case "ude":
      (fx.kick(i.big ? 0.34 : 0.2), fx.dust(e.x, e.z, 6, 1.2, s.dust, 3));
      break;
    case "nage":
    case "ougi":
      fx.kick(0.08);
      break;
    case "kachi":
      fx.spark(i.x, 0.6, i.z, 0.5, "#ffd890");
      break;
    case "mawaru":
      fx.kick(0.24);
      for (let q = 0; q < 3; q++) fx.ring(e.x, e.z, q % 2 ? "#ffd890" : "#ff9cac", i.far ? 5 + q * 1.4 : 1.8 + q * 0.95, 0.24 + q * 0.05);
      kamiFubuki(e.x, 1.6, e.z, 16, i.far ? 10 : 5, 2.6);
      break;
    case "hajike": {
      let [o, a] = r(-1.5);
      (fx.kick(0.4), fx.ring(o, a, "#ffd070", 3.2, 0.3), fx.spark(o, 1.6, a, 1.4, "#ffd070"), fx.chips(o, a, 8, "#d8963a", 6));
      break;
    }
    case "seri":
      i.up ? (fx.kick(0.55), fx.dust(e.x, e.z, 18, 1.4, s.dust, 6), kamiFubuki(e.x, 1, e.z, 40, 5, 8), s.kick(0.8, e.x, e.z)) : fx.dust(e.x, e.z, 10, 1.6, s.dust, 3);
      break;
    case "tsuru":
      kamiFubuki(e.x, 2, e.z, 18, 4, 4);
      break;
    case "tobu":
      fx.dot({ x: i.x, y: 1.2, z: i.z, r0: 0.3, r1: 1.3, life: 0.2, k: 2, c: "#ffd0dc", a: 0.8 });
      break;
    case "nuku":
      cur.b.tips.forEach((q) => fx.dot({ x: q.x, y: q.y, z: q.z, r0: 1.8, r1: 0.2, life: 0.35, wait: 0.2, k: 5, ro: 0.4, vr: 5, c: "#ffe4ec" }));
      break;
    case "kiru": {
      fx.kick(i.big ? 0.42 : 0.16);
      let c = i.big ? "#ff8a9c" : "#ffd0dc";
      for (let q of i.s ? [i.s] : [-1, 1]) {
        let [o, a] = r(1.2, q * 3.6),
          [u, l] = r(4.6, -q * 0.6);
        fx.sl.add(o, a, u, l, { w: i.big ? 1.5 : 1.1, y: 1.2, c, life: 0.24 });
      }
      i.big && (fx.dust(...r(3.4), 14, 1.4, s.dust, 5), s.kick(0.6, e.x, e.z));
      break;
    }
    case "daruma":
      cur.b.fx.song && cur.b.fx.song(i.end ? "" : "sing");
      i.on && tell("数えているあいだに打て。ふりむいたら、動くな", 3);
      break;
    case "uta":
      cur.b.fx.song && cur.b.fx.song("sing", i.q);
      break;
    case "mita":
      (cur.b.fx.song && cur.b.fx.song("look", 9), fx.kick(0.3), fx.dot({ ...cur.b.head3(Je), r0: 0.6, r1: 6, life: 0.4, k: 2, c: "#ff5a4a", a: 0.8 }));
      break;
    case "mitsuke":
      (cur.b.head3(Je), fx.bolts.add(Je.clone(), vec(i.x, 0.9, i.z), { w: 0.2, amp: 0.3, life: 0.25, c: "#ff4a3a" }), fx.flash(i.x, 1, i.z, 0.5, "#ff6a5a"), tell("見つかった", 1.6));
      break;
    case "yurumu":
      (cur.b.fx.song && cur.b.fx.song(""), tell("だれも動かない。くやしくて、ぜんまいがゆるんだ", 2.8));
      break;
    case "bun":
      (fx.kick(0.26), fx.dust(e.x, e.z, 10, 1.6, s.dust, 5));
      break;
    case "gachan":
      (fx.kick(0.42), fx.spark(i.x, 1.4, i.z, 1, "#ffd070"), fx.chips(i.x, i.z, 8, "#c8905c", 6), kamiFubuki(i.x, 1.5, i.z, 12, 5, 4), s.kick(0.6, i.x, i.z));
      break;
    case "kire":
      (fx.dust(e.x, e.z, 14, 2, s.dust, 4), tell("ぜんまいが切れた。いまだ", 2.4));
      break;
    case "utsushi":
      fx.ring(e.x, e.z, KG_COL[i.who], 4, 0.6);
      fx.dot({ x: e.x, y: 3.1, z: e.z, r0: 0.4, r1: 3.4, life: 0.5, c: KG_COL[i.who], k: 2, a: 0.7 });
      break;
    case "moon":
      fx.ring(i.x, i.z, "#fff6d8", 3.6, 0.8);
      s.ripple && s.ripple(i.x, i.z, 2);
      break;
    case "stance":
      fx.ring(e.x, e.z, "#6fb8ff", 3, 0.6);
      break;
    case "ikki":
      (fx.ring(e.x, e.z, "#9fd0ff", 5, 0.9), tell("刃が光るまで、振るな", 3));
      break;
    case "hirameki":
      (fx.kick(0.16), rumble(60, 0.5), fx.ring(e.x, e.z, "#ffffff", 3.4, 0.3), (whiteOut = 0.1));
      break;
    case "otetsuki":
      tell("お手つき", 1.2);
      break;
    case "tsubaze":
      (fx.spark(i.x, 1.6, i.z, 3.2, "#fff0c0"), fx.ring(i.x, i.z, "#ffe6a0", 6, 0.5), fx.kick(0.9), (whiteOut = 0.3), rumble(260, 1));
      for (let k = 0; k < 16; k++) {
        let a = rnd() * 6.283;
        fx.dot({ x: i.x, y: 1.6, z: i.z, vx: cos(a) * (5 + rnd() * 9), vy: (rnd() - 0.2) * 9, vz: sin(a) * (5 + rnd() * 9), dr: 2.4, r0: 0.16, r1: 0.03, life: 0.6, k: 1, c: k % 3 ? "#ffd070" : "#ffffff" });
      }
      tell("みごと。はじき返した", 1.8);
      break;
    case "parry":
      (fx.spark((t.x + e.x) / 2, 1.5, (t.z + e.z) / 2, 1.9, "#9fd0ff"), fx.kick(0.4), (whiteOut = 0.12));
      break;
    case "bite":
      fx.kick(0.4);
      {
        let [o, a] = r(7.2);
        (fx.dust(o, a, 18, 1.2, s.dust, 5), fx.chips(o, a, 10, "#8f9ac0", 5));
      }
      break;
    case "beam":
    case "water":
      fx.kick(0.25);
      break;
    case "dive":
      fx.kick(0.5);
      break;
    case "inhale":
      if (i.wind || i.oni || i.fire) break;
      fx.burst(26, {}, () => {
        let o = rnd() * 6.28,
          a = cur.b.mouth,
          u = 2 + rnd() * 2;
        return {
          x: a.x + sin(o) * u,
          y: a.y + (rnd() - 0.5) * 3,
          z: a.z + cos(o) * u,
          vx: -sin(o) * u * 1.7,
          vz: -cos(o) * u * 1.7,
          dr: 0,
          r0: 0.3,
          r1: 0.08,
          life: 0.55,
          wait: rnd() * 0.35,
          c: "#8fc8ff",
          k: 1,
        };
      });
      break;
    case "roar": {
      let o = cur.b.head3(Je);
      fx.kick(0.4);
      for (let a = 0; a < 3; a++)
        fx.dot({ x: o.x, y: o.y, z: o.z, r0: 0.6, r1: 7, life: 0.7, wait: a * 0.13, c: { ushi: "#ffb890", kyubi: "#e0a8ff", tengu: "#ffd8a0", tanuki: "#ffd070", kappa: "#a8ffd8", gasha: "#a8ffc8", jorou: "#ffb0c0", shuten: "#ffb070", karakuri: "#ffc0c8", orochi: "#c0ffd8", hoo: "#ffc87c", fura: "#ffe890", kage: "#d8a8ff" }[n] || "#a8d0ff", k: 2, a: 0.6 });
      s.kick(0.8, e.x, e.z);
      break;
    }
    case "down":
      (fx.kick(0.6),
        fx.dust(e.x, e.z, 26, 1.6, s.dust, 5),
        fx.burst(16, { y: 1.8 }, (o, a) => ({
          x: e.x,
          z: e.z,
          vx: sin(a) * 7,
          vy: 1 + rnd() * 3,
          vz: cos(a) * 7,
          r0: 0.4,
          r1: 0,
          k: 1,
          life: 0.6,
          c: "#ffe08a",
        })));
      break;
    case "break":
      (fx.kick(0.9), (whiteOut = 0.4), (fight.stop = 16), (bossFlash = 0.8));
      for (let o = 0; o < 3; o++) fx.dot({ x: e.x, y: 1.6, z: e.z, r0: 0.5, r1: 9 + o * 3, life: 0.8, wait: o * 0.1, c: "#ffd8a0", k: 2 });
      (fx.burst(50, { y: 1.8 }, (o, a) => ({
        x: e.x,
        z: e.z,
        vx: sin(a) * (4 + rnd() * 9),
        vy: rnd() * 8,
        vz: cos(a) * (4 + rnd() * 9),
        g: 5,
        dr: 2,
        r0: 0.4,
        r1: 0,
        k: 1,
        life: 1,
        c: rnd() < 0.5 ? "#ffd070" : "#ff8a5a",
      })),
        s.kick(1, e.x, e.z),
        rumble(300, 0.9));
      break;
    case "phase":
      playSong(fight.def.song, i.phase - 1);
      break;
    case "win":
      ((whiteOut = 0.6), fx.kick(1), (bossFlash = 0.9), Music.want({ id: null, fade: 0.3 }), rumble(400, 1));
      break;
    case "lose":
      (Music.want({ id: null, fade: 0.6 }), fx.kick(0.6));
      break;
    case "fire0": {
      let o = i.q,
        a = o.look;
      if (a === "bolt" && o.kind === "circle") lightning(o.x, o.z, o.r);
      else if (a === "moon") {
        let [q] = o.safe;
        for (let u = 0; u < 26; u++) {
          let l = rnd() * TAU,
            c = Math.sqrt(rnd()) * 13,
            h = sin(l) * c,
            f = cos(l) * c;
          if (hypot(h - q[0], f - q[1]) < q[2] + 0.9) continue;
          u % 4 ? fx.burst(3, {}, () => ({ x: h + rnd() - 0.5, y: 0.5, z: f + rnd() - 0.5, vy: 5 + rnd() * 6, dr: 1.2, r0: 1, r1: 0.3, life: 0.5 + rnd() * 0.2, k: 4, c: FOXC[floor(rnd() * 2.4)] })) : fx.str.column(h, f, 1.1, "#5a18c0", "#f0c8ff", 6);
        }
        fx.kick(1);
        whiteOut = 0.3;
        s.kick(1, 0, 0);
        rumble(260, 0.8);
      } else if (a === "storm") {
        for (let u = 0; u < 9; u++) {
          let l = rnd() * 6.28,
            c = Math.sqrt(rnd()) * 12,
            h = sin(l) * c,
            f = cos(l) * c;
          hypot(h - o.safe[0][0], f - o.safe[0][1]) > o.safe[0][2] + 0.6 && lightning(h, f, 1.6, !0);
        }
        (fx.kick(1), (whiteOut = 0.45), s.kick(1));
      } else if (a === "pillar")
        (fx.str.column(o.x, o.z, o.r, "#3f7cc8", "#e4f3ff", o.r > 2.5 ? 7 : 5),
          fx.kick(0.16),
          fx.burst(12, { y: 0.4 }, (u, l) => ({
            x: o.x + sin(l) * o.r * 0.6,
            z: o.z + cos(l) * o.r * 0.6,
            vx: sin(l) * 3,
            vy: 5 + rnd() * 6,
            vz: cos(l) * 3,
            g: 14,
            r0: 0.24,
            r1: 0.14,
            life: 0.8,
            c: "#bcd8f8",
            k: 9,
          })));
      else if (a === "crack" && n === "shuten") {
        // 地が割れ、すきまから炎がのぞく
        for (let u = 0; u < 12; u++) {
          let l = ((u + rnd()) / 12) * o.len,
            c = (rnd() - 0.5) * o.w * 0.5;
          fx.dot({ x: o.x + sin(o.a) * l + cos(o.a) * c, y: 0.15, z: o.z + cos(o.a) * l - sin(o.a) * c, vy: 3 + rnd() * 3, r0: 0.75, r1: 0.1, life: 0.32 + rnd() * 0.2, wait: l * 0.012, k: 4, c: STFIRE[floor(rnd() * 3)] });
        }
        fx.chips(o.x + sin(o.a) * 3, o.z + cos(o.a) * 3, 10, "#8c6a78", 7);
      } else if (a === "crack") {
        fx.kick(0.25);
        for (let u = 1; u < 10; u++) {
          let l = (u / 10) * o.len;
          fx.burst(3, { y: 0.1 }, () => ({
            x: o.x + sin(o.a) * l + (rnd() - 0.5) * o.w,
            z: o.z + cos(o.a) * l + (rnd() - 0.5) * o.w,
            vy: 5 + rnd() * 5,
            r0: 0.68,
            r1: 0.3,
            life: 0.44,
            wait: u * 0.008,
            k: 4,
            c: n === "gasha" ? oniC() : rnd() < 0.6 ? "#4a7cff" : "#8fb8ff",
          }));
        }
      } else if (a === "hako") {
        (fx.kick(0.2), fx.dust(o.x, o.z, 8, o.r * 0.5, s.dust, 5), kamiFubuki(o.x, 1, o.z, 12, 3, 6));
      } else if (a === "stone") {
        fx.kick(0.18);
        fx.dust(o.x, o.z, 9, o.r * 0.5, s.dust, 5);
        fx.chips(o.x, o.z, 8, "#9a7f6c", 6);
        fx.ring(o.x, o.z, "#ffe0b8", o.r * 1.1, 0.3);
      } else if (a === "bone") {
        cur.b.bones && cur.b.bones.row(o);
        for (let u = 1; u < 6; u++) {
          let l = u * 3.4,
            [c, h] = [o.x + sin(o.a) * l, o.z + cos(o.a) * l];
          hypot(c, h) < 14 && fx.dust(c, h, 3, 0.6, s.dust, 3);
        }
        o.quiet || (fx.kick(0.3), s.kick(0.6, o.x, o.z));
      } else if (a === "grab") {
        cur.b.bones && cur.b.bones.grab(o);
        fx.dust(o.x, o.z, 8, 0.7, s.dust, 3);
        fx.chips(o.x, o.z, 5, "#6c4c50", 5);
      } else if (a === "fox") foxBlast(o);
      else if (a === "spear") {
        for (let u = 0; u < 4; u++) {
          let l = 3.4 + u * 2.8,
            [c, h] = [o.x + sin(o.a) * l, o.z + cos(o.a) * l];
          hypot(c, h) < 14 && (fx.dust(c, h, 3, 0.5, s.dust, 3), fx.chips(c, h, 2, "#cfd6f4", 5));
        }
      } else if (a === "drip") dripFx(o);
      else if (a === "silk" && !o.sweep) {
        o.quiet || fx.kick(0.22);
        n === "kage" && fx.sl.add(o.x, o.z, o.x + sin(o.a) * o.len, o.z + cos(o.a) * o.len, { w: 0.5, y: 0.8, c: "#ff7a9c", life: 0.3 });
        for (let u = 1; u < 6; u++) {
          let l = (u + rnd() - 0.5) * (o.len / 6);
          silkPuff(o.x + sin(o.a) * l, 0.8, o.z + cos(o.a) * l, 2, 2.4, 0.5);
        }
      } else if (a === "tail") fx.dust(o.x, o.z, 14, o.r * 0.6, s.dust, 5);
      else if (a === "red" && o.dmg) fx.kick(0.12);
      else if (a === "claw") {
        let [u, l] = [o.x + sin(o.a) * o.r * 0.6, o.z + cos(o.a) * o.r * 0.6];
        fx.dust(u, l, 8, 1, s.dust, 3);
      }
      break;
    }
  }
}
/** 紫の狐火が、予告の円(または輪)いっぱいに燃えあがる */
function foxBlast(q) {
  let big = q.r > 4,
    n = big ? 30 : 8;
  fx.kick(big ? 0.5 : 0.1);
  fx.flash(q.x, 1.4, q.z, big ? 0.8 : 0.3, "#d08aff");
  !q.r0 && fx.ring(q.x, q.z, "#d890ff", q.r * 1.1, 0.4);
  for (let i = 0; i < n; i++) {
    let a = rnd() * TAU,
      R = min(q.r, 13.5),
      r0 = q.r0 || 0,
      r = Math.sqrt(lerp(r0 * r0, R * R, rnd())),
      s = big ? 0.9 + rnd() * 0.7 : 0.5 + rnd() * 0.35;
    fx.dot({ x: q.x + sin(a) * r, y: s * 0.6, z: q.z + cos(a) * r, vy: 1.6 + rnd() * 2.6, dr: 1.4, r0: s, r1: s * 0.25, life: (big ? 0.3 : 0.4) + rnd() * 0.26, wait: rnd() * 0.06, k: 4, c: FOXC[floor(rnd() * 2.4)] });
    i % 3 === 0 && fx.dot({ x: q.x + sin(a) * r, y: 0.4, z: q.z + cos(a) * r, vy: 5 + rnd() * 5, g: 6, r0: 0.16, r1: 0.03, life: 0.7, k: 1, c: "#ffd0ff" });
  }
}
function lightning(i, t, e, n) {
  (Je.set(i + (rnd() - 0.5) * 5, 24, t + (rnd() - 0.5) * 5),
    ln.set(i, 0, t),
    fx.bolts.add(Je, ln, { w: 0.16 + e * 0.06, amp: 1.7, life: 0.3, c: "#5aa4ff" }),
    fx.flash(i, 1.5, t, 0.75),
    fx.ring(i, t, "#a8d8ff", e * 1.4, 0.3),
    fx.dot({ x: i, y: 0.5, z: t, r0: e * 0.7, r1: e * 1.25, life: 0.17, c: "#7fc0ff", k: 7 }),
    fx.burst(9, { x: i, y: 0.2, z: t }, (s, r) => ({
      vx: sin(r) * 6,
      vy: 2 + rnd() * 5,
      vz: cos(r) * 6,
      g: 9,
      r0: 0.28,
      r1: 0.06,
      k: 1,
      life: 0.5,
      c: "#9fd4ff",
    })),
    n || (fx.kick(0.26), cur.stage.kick(0.35)));
}
function f8(i, t) {
  if (i.p) {
    let s = i.p[floor(rnd() * i.p.length)];
    return t.set(s[0] + (rnd() - 0.5) * 1.3, max(0.1, s[1] + (rnd() - 0.5) * 1.3), s[2] + (rnd() - 0.5) * 1.3);
  }
  i.bm ||
    ((i.bm = []),
    i.root.traverse((s) => {
      s.isMesh && s.material.isMeshToonMaterial && s.geometry.attributes.position.count > 60 && i.bm.push(s);
    }));
  let e = i.bm[floor(rnd() * i.bm.length)],
    n = e.geometry.attributes.position;
  return t.fromBufferAttribute(n, floor(rnd() * n.count)).applyMatrix4(e.matrixWorld);
}
var PETALS = { ushi: ["#ffb8a8", "#ffd9c0", "#ff9aa8"], musha: ["#ffd6e6", "#f4ecff", "#ffb4cc"], ryu: ["#ffc4d8", "#ffe6ee", "#ff9fc0"], kyubi: ["#ffd0dc", "#fff4f8", "#f7a8c4"], tengu: ["#f2683a", "#ffb04a", "#d83a34"], tanuki: ["#ffc850", "#8cd84a", "#f07830"], kappa: ["#ffb8d0", "#ffe0ea", "#ff94b8"], gasha: ["#e02c40", "#ff7a68", "#c01838"], jorou: ["#b8e070", "#f0f0a0", "#ff6a80"], shuten: ["#ffb8d4", "#ffe4ee", "#ff8ab4"], karakuri: ["#ff5a6c", "#ffd060", "#ffffff"], orochi: ["#ffe8a0", "#a8e0c0", "#ffffff"], hoo: ["#ff7a24", "#ffc850", "#ff4a1c"], fura: ["#ffe08a", "#fff8d8", "#a8f0dc"], kage: ["#d8d0ff", "#ffffff", "#a890f0"] },
  X2 = 0,
  Y2 = 0;
function winFx(i) {
  let t = cur.b,
    e = t.S.uDis.value,
    n = PETALS[cur.id];
  if (e > 0 && e < 0.95)
    for (Y2 += i * 190; Y2 > 1;) {
      Y2--;
      let s = f8(t, Je),
        r = rnd();
      r < 0.5
        ? fx.dot({
            x: s.x,
            y: s.y,
            z: s.z,
            vx: (rnd() - 0.5) * 0.8,
            vy: 1 + rnd() * 2,
            vz: (rnd() - 0.5) * 0.8,
            dr: 0.3,
            r0: 0.2 + rnd() * 0.26,
            r1: 0.04,
            life: 0.6 + rnd() * 0.8,
            c: rnd() < 0.3 ? "#9fd8ff" : "#3f98ff",
            k: 4,
          })
        : r < 0.72
          ? fx.dot({
              x: s.x,
              y: s.y,
              z: s.z,
              vy: 1.4 + rnd() * 2.4,
              dr: 0.4,
              r0: 0.07 + rnd() * 0.06,
              r1: 0.02,
              life: 1 + rnd(),
              c: "#cfeaff",
              fl: 0.9,
            })
          : fx.dot({
              x: s.x,
              y: s.y,
              z: s.z,
              vx: (rnd() - 0.5) * 1.4,
              vy: 1.2 + rnd() * 2,
              vz: (rnd() - 0.5) * 1.4,
              dr: 0.5,
              g: 0.35,
              r0: 0.12 + rnd() * 0.08,
              life: 1.8 + rnd() * 1.4,
              c: n[floor(rnd() * 3)],
              k: 3,
              fl: 0.9,
              vr: 2 + rnd() * 3,
            });
    }
  if (overT > 1.5) {
    X2 += i * 34;
    let s = camera.position,
      r = sin(Cam.yaw),
      o = cos(Cam.yaw);
    for (; X2 > 1;) {
      X2--;
      let a = 1.6 + rnd() * 11,
        u = (rnd() - 0.5) * (a * 1.9 + 2);
      fx.dot({
        x: s.x + r * a + o * u,
        y: 2.4 + rnd() * 4,
        z: s.z + o * a - r * u,
        vx: 0.5 + rnd() * 0.7,
        vy: -0.45 - rnd() * 0.5,
        vz: (rnd() - 0.5) * 0.4,
        dr: 0,
        r0: 0.09 + rnd() * 0.06,
        life: 4 + rnd() * 2,
        c: n[floor(rnd() * 3)],
        k: 3,
        fl: 0.8,
        vr: 1 + rnd() * 2.4,
      });
    }
  }
}
var Xp = 0,
  $2 = 0;
function loseFx(i) {
  let t = fight.p.t;
  if (!i || fight.p.st !== "dead") {
    Xp = $2 = 0;
    return;
  }
  if (t > 40) {
    Xp += i;
    let e = smooth(Xp / 0.5),
      n = 3;
    for (let s = 0; s < n; s++) {
      let r = Xp * 3.1 + (s / n) * PI * 2;
      (Hero.head.localToWorld(Je.set(cos(r) * 6.6 * e, 12.2 + sin(r * 2 + 1) * 0.5, sin(r) * 6.6 * e - 0.6)),
        fx.dot({ x: Je.x, y: Je.y, z: Je.z, dr: 0, r0: 0.15 * e, r1: 0.12 * e, life: max(0.06, i * 1.6), c: s % 2 ? "#d8a038" : "#d8862a", k: 5 }),
        rnd() < i * 16 && fx.dot({ x: Je.x, y: Je.y, z: Je.z, vy: -0.15, dr: 0, r0: 0.045, r1: 0.01, life: 0.45, c: "#ffd980", fl: 0.6 }));
    }
  }
  if (t > 38 && t < 110 && ($2 -= i) < 0) {
    $2 = 0.11;
    let e = Hero.tip;
    fx.dot({
      x: e.x,
      y: e.y + 0.08,
      z: e.z,
      vx: (rnd() - 0.5) * 0.14,
      vy: 0.55 + rnd() * 0.25,
      vz: (rnd() - 0.5) * 0.14,
      dr: 0.2,
      r0: 0.07,
      r1: 0.26,
      life: 0.9 + rnd() * 0.4,
      c: "#aab4cc",
      a: 0.5,
      k: 6,
    });
  }
}
var K2 = 0;
function ambient(i) {
  (fight.over === "win" && winFx(i), loseFx(i));
  let t = cur.stage.cu || 0;
  K2 += i * (cur.id === "ryu" ? 26 * (1 - t) : cur.id === "kyubi" ? 34 : 11 + t * 14);
  let e = camera.position;
  for (; K2 > 1;) {
    K2--;
    let n = rnd() * 6.28,
      s = 3 + rnd() * 13,
      r = sin(n) * s,
      o = cos(n) * s;
    cur.id === "ushi"
      ? fx.dot({
          x: r,
          y: rnd() * 3,
          z: o,
          vx: 0.6 + rnd(),
          vy: 0.3 + rnd() * 0.4,
          dr: 0,
          r0: 0.05 + rnd() * 0.06,
          life: 3 + rnd() * 2,
          c: "#ffc890",
          fl: 0.8,
          a: 0.9,
        })
      : cur.id === "musha"
        ? rnd() < 0.35
          ? fx.dot({ x: r, y: 0.4 + rnd() * 2, z: o, vy: 0.25, dr: 0, r0: 0.2, r1: 0.17, life: 3 + rnd() * 2, c: "#4a90ff", fl: 0.7, k: 4 })
          : fx.dot({ x: r, y: 1 + rnd() * 3, z: o, vx: 1.6, vy: -0.1, dr: 0, r0: 0.045, life: 4, c: "#e8ecff", fl: 0.9, a: 0.7 })
        : cur.id === "tengu"
          ? // もみじ。山の風にのって横へ流れる
            fx.dot({ x: e.x + sin(Cam.yaw) * 7 + (rnd() - 0.5) * 22, y: e.y + rnd() * 4.5, z: e.z + cos(Cam.yaw) * 7 + (rnd() - 0.5) * 20, vx: 1.6 + rnd() * 1.4, vy: -0.7 - rnd() * 0.5, vz: (rnd() - 0.5) * 0.7, dr: 0, r0: 0.09 + rnd() * 0.06, life: 4 + rnd(), c: leaf(), k: 11, vr: (rnd() - 0.5) * 5, fl: 0.9 })
        : cur.id === "jorou"
          ? // 竹の葉が、くるくると落ちてくる
            fx.dot({ x: e.x + sin(Cam.yaw) * 7 + (rnd() - 0.5) * 22, y: e.y + 0.6 + rnd() * 4.5, z: e.z + cos(Cam.yaw) * 7 + (rnd() - 0.5) * 20, vx: 0.4 + rnd() * 0.7, vy: -0.8 - rnd() * 0.5, vz: (rnd() - 0.5) * 0.7, dr: 0, r0: 0.07 + rnd() * 0.05, life: 4 + rnd(), c: ["#b8dc6c", "#e8eca0", "#7cb85c", "#d8c870"][floor(rnd() * 4)], k: 3, vr: (rnd() - 0.5) * 7, fl: 0.95 })
        : cur.id === "gasha"
          ? // 彼岸花の花びらと、たましいの灯
            rnd() < 0.7
            ? fx.dot({ x: e.x + sin(Cam.yaw) * 7 + (rnd() - 0.5) * 22, y: e.y + rnd() * 4, z: e.z + cos(Cam.yaw) * 7 + (rnd() - 0.5) * 20, vx: 0.9 + rnd(), vy: -0.4 - rnd() * 0.4, vz: (rnd() - 0.5) * 0.7, dr: 0, r0: 0.06 + rnd() * 0.05, life: 4 + rnd(), c: rnd() < 0.7 ? "#e02c40" : "#ff7a68", k: 3, vr: (rnd() - 0.5) * 4, fl: 0.9 })
            : fx.dot({ x: e.x + sin(Cam.yaw) * 8 + (rnd() - 0.5) * 22, y: 0.3 + rnd() * 2, z: e.z + cos(Cam.yaw) * 8 + (rnd() - 0.5) * 20, vy: 0.3, dr: 0, r0: 0.13, r1: 0.05, life: 3 + rnd() * 2, c: "#7dffc0", fl: 0.7, k: 4 })
        : cur.id === "kyubi"
          ? // 雪。カメラのまわりに降らせる
            fx.dot({
              x: e.x + sin(Cam.yaw) * 7 + (rnd() - 0.5) * 20,
              y: e.y + 1 + rnd() * 5,
              z: e.z + cos(Cam.yaw) * 7 + (rnd() - 0.5) * 20,
              vx: -0.7 - rnd() * 0.7,
              vy: -1.3 - rnd() * 0.8,
              vz: (rnd() - 0.5) * 0.5,
              dr: 0,
              r0: 0.05 + rnd() * 0.05,
              r1: 0.05,
              life: 3.4 + rnd(),
              c: "#fff6ff",
              fl: 0.4,
              a: 0.95,
            })
        : fx.dot({
            x: e.x + (rnd() - 0.5) * 16,
            y: e.y + 5 + rnd() * 3,
            z: e.z + sin(Cam.yaw) * 0 + 4 + rnd() * 12,
            vx: -3,
            vy: -19,
            dr: 0,
            r0: 0.11,
            r1: 0.11,
            life: 0.6,
            k: 1,
            c: "#a8c4ee",
            a: 0.5,
          });
  }
}
var Ua = { x: 0, y: 0, r: 60, v: vec(), on: !0 },
  v8 = vec(0, -99, 0),
  isTall = () => scrW < scrH * 0.9,
  tb = () => (cur.id === "ryu" ? -13.2 : cur.id === "musha" ? -10.2 : -12),
  TITLE_POSE = { ushi: "AB", musha: "BA", ryu: "CA", kyubi: "BC", tengu: "AC", tanuki: "CB", kappa: "AC", gasha: "CB", jorou: "AB", shuten: "BA", karakuri: "AC", orochi: "CB", hoo: "AC", fura: "BA", kage: "BA" },
  titleMood = (i, t) =>
    i > 2.2 && i < 3.9
      ? { eye: [1, 0.15], look: [-0.03, 0.2] }
      : i > 5.3 && i < 6.7
        ? { mood: "smile", look: [0.05, -0.03] }
        : i > 12.4 && i < 15.3
          ? t === "musha"
            ? { mood: "smile", look: [0.03, 0] }
            : { mood: "fierce", look: [0.03, 0] }
          : t === "musha" && i > 0.3 && i < 1.8
            ? { mood: "fierce" }
            : null;
/** こよみが何かのかげに入りうるときだけ、すかしの姿を重ねる(ふだんは描かない) */
function maybeHidden(b, x, z) {
  let cx = camera.position.x,
    cz = camera.position.z,
    dx = x - cx,
    dz = z - cz,
    l = hypot(dx, dz) || 1,
    t = ((b.x - cx) * dx + (b.z - cz) * dz) / l,
    R = cur.nr + 2.4;
  return cur.id === "ryu" || BOSSES[cur.id].anchor || hypot(cx, cz) > 13 || (t > -R && t < l + R * 0.5 && abs((b.x - cx) * dz - (b.z - cz) * dx) / l < R + 1);
}
function updateActors(i, t) {
  let e = fight.p,
    n = fight.b,
    s = cur,
    r = lerp(prev.px, e.x, t),
    o = lerp(prev.pz, e.z, t),
    a = mode === "title",
    u = n.mv && n.mv.d,
    l = e.st,
    c = e.t;
  l === "idle" && (l = "");
  l === "special" && fight.ok !== "kyubi" && (l = fight.ok);
  let h = e.st === "dodge" && e.back2;
  (h && (l = "back"), e.st === "heal" && e.t < 3 && (Cam.hs = sin(Cam.dir - Cam.yaw) < 0 ? -1 : 1));
  let f = e.st === "dodge" && !h ? e.da : e.st === "heal" && e.t < 55 ? Cam.yaw + Cam.hs * (PI - 0.55) : e.dir;
  a
    ? ((r = isTall() ? 0.36 : 1.1), (o = isTall() ? tb() + 4.4 : -5.6), (f = PI + (isTall() ? 0.12 : 0.02)), (l = ""))
    : mode === "intro" && ((f = 0), (l = introT > 1.2 && introT < 2 ? "charge" : ""));
  let p = mode === "intro" && introT < 0,
    d = fight.over === "win" && overT > 0.9;
  if (
    (fight.over === "win" && (l = ""),
    (Cam.dir = a
      ? f
      : dampAng(
          Cam.dir,
          d ? Cam.yaw + PI + (isTall() ? 0.2 : 0.38) : fight.over === "lose" && !a ? Cam.yaw + PI + (isTall() ? 0.3 : 0.5) : f,
          fight.over === "lose" ? 5 : e.st === "dodge" ? 40 : e.st === "heal" ? 13 : 26,
          i,
        )),
    (heroGhost.visible = e.st !== "dead" && e.st !== "down" && maybeHidden(n, r, o)),
    Hero.update({
      x: r,
      z: o,
      y: 0,
      dir: Cam.dir,
      anim: l,
      t: l === "kumi" ? min(30, fight.f - ((u && u.oj) || 0)) : c,
      move: a ? 0 : (e.st === "idle" && !fight.over) || e.st === "charge" || e.st === "heal" ? e.move : 0,
      dt: i,
      win: d,
      wave: a && clock % 16 > 7.4 && clock % 16 < 9.6,
      show: a ? (isTall() ? "A" : TITLE_POSE[s.id][clock % 16 < 11 ? 0 : 1]) : "",
      vs: a || d ? 0 : sin(Cam.yaw + (Cam.oy || 0) - Cam.dir),
      breeze: a || d ? 1 : s.id === "ryu" ? 0.7 : 0.35,
      low: e.hp <= 30 && !a,
      ...(a && titleMood(clock % 16, s.id)),
      ...(p && {
        show: "B",
        breeze: 1.2,
        chg: introT > -CUTIN + 0.62 ? 1.5 : 0,
        ...(introT > -CUTIN + 0.55 ? { mood: "fierce" } : { shut: 1, look: [0.08, 0] }),
      }),
      ...(mode === "fight" &&
        !fight.over && {
          guard: 1,
          look: inCutin() ? [-0.1 + 0.5 * smooth((e.t - 13) / 8), 0.36] : [-0.3 * clamp(3.4 / (Math.hypot(n.x - r, n.z - o) + 1.5)), 0],
        }),
      chg: e.st === "charge" ? clamp(e.chg / 82) * 2.4 : 0,
    }),
    e.st === "dodge" && !paused && mode === "fight"
      ? (e.t < Sh && (Sh = -9),
        e.t >= 2 &&
          e.t - Sh >= (fight.slow > 0 ? 3 : 6) &&
          e.t < 20 &&
          ((Sh = e.t), Hero.root.updateMatrixWorld(!0), afterimage.shot(fight.slow > 0 ? 0.85 : 0.3)))
      : (Sh = -9),
    afterimage.update(mode === "fight" ? i : 9),
    okFx.update(fight, i, mode === "fight" && !view, Hero, camera, inCutin(), isTall()),
    tails.update(i, mode === "fight" && !fight.over && fight.ok === "kyubi" ? e.st : "", c, r, o, Cam.dir, inCutin()) &&
      i &&
      ((heroGhost.visible = !1),
      fx.flash(r + sin(Cam.dir) * 1.6, 1.5, o + cos(Cam.dir) * 1.6, 0.16, "#5aa4ff"),
      e.st === "special" && e.t < 30 && rnd() < 0.7))
  ) {
    let _ = rnd() * 6.283,
      b = 1.6 + rnd() * 1.2;
    fx.dot({
      x: r + sin(_) * b,
      y: 0.1 + rnd() * 0.5,
      z: o + cos(_) * b,
      vx: -sin(_) * 2.6,
      vy: 1.6 + rnd() * 2,
      vz: -cos(_) * 2.6,
      dr: 0.6,
      r0: 0.1 + rnd() * 0.14,
      r1: 0.04,
      life: 0.5,
      c: "#5ab0ff",
      k: 4,
    });
  }
  if (
    ((Hero.S.uFlash.value = e.st === "hurt" && c < 5 ? 0.55 : 0),
    (Hero.S.uFade.value = e.inv > 0 && e.st === "idle" && !fight.over && fight.slow <= 0 && e.just === !1 && (fight.f >> 2) % 2 ? 0.55 : 1),
    a || (p && introT > -CUTIN + 0.55))
  )
    for (let _ = 0; _ < 3; _++) {
      let b = clock * 0.7 + _ * 2.1,
        S = 0.95 + 0.12 * sin(clock * 1.3 + _ * 2),
        M = 0.55 + _ * 0.5 + 0.12 * sin(clock * 1.9 + _ * 3);
      (fx.dot({
        x: r + cos(b) * S,
        y: M,
        z: o + sin(b) * S * 0.8,
        r0: 0.17,
        life: 0.017,
        c: "#3f8cff",
        k: 4,
        ro: 0.12 * sin(clock * 2 + _),
        sd: 0.2 + _ * 0.27,
      }),
        fx.dot({ x: r + cos(b) * S, y: M, z: o + sin(b) * S * 0.8, r0: 0.42, life: 0.017, c: "#2f6cff", a: 0.3 }));
    }
  if (e.st === "charge" && !paused && rnd() < 0.7) {
    let _ = rnd() * 6.28;
    fx.dot({
      x: Hero.tip.x + sin(_) * 1.1,
      y: Hero.tip.y + (rnd() - 0.5),
      z: Hero.tip.z + cos(_) * 1.1,
      vx: -sin(_) * 3,
      vz: -cos(_) * 3,
      dr: 0,
      r0: 0.24,
      r1: 0.1,
      life: 0.33,
      c: "#5ab4ff",
      k: 10,
    });
  }
  if (Hero.foot === 2 && !paused && mode === "fight")
    for (let _ of [-1, 1]) fx.step(r + cos(Cam.dir) * 0.17 * _, o - sin(Cam.dir) * 0.17 * _, s.stage.dust, 1.2);
  e.st === "idle" &&
    e.move > 0.45 &&
    !fight.over &&
    !paused &&
    mode === "fight" &&
    Hero.foot &&
    fx.step(r + sin(e.dir) * 0.12 + cos(e.dir) * 0.1 * Hero.foot, o + cos(e.dir) * 0.12 - sin(e.dir) * 0.1 * Hero.foot, s.stage.dust, 0.85);
  let v = { a1: [6, 14], a2: [6, 14], a3: [6, 23], a4: [12, 22], thrust: [8, 24], shoot: [2, 9] }[e.st];
  heroTrail.update(
    fight.stop ? i * 0.2 : i,
    !!v && e.t >= v[0] && e.t <= v[1] && !paused,
    Je.copy(Hero.tip).lerp(Hero.tip0, 1.9),
    ln.copy(Hero.tip).lerp(Hero.tip0, -0.3),
  );
  let m = Object.create(n);
  if (
    ((m.x = lerp(prev.bx, n.x, t)),
    (m.z = lerp(prev.bz, n.z, t)),
    (m.y = lerp(prev.by, n.y, t)),
    (m.dir = prev.bd + wrapAng(n.dir - prev.bd) * t),
    hypot(n.x - prev.bx, n.z - prev.bz) > 3 && ((m.x = n.x), (m.z = n.z)),
    a &&
      ((m.x = isTall() ? (s.id === "musha" ? -1.1 : s.id === "gasha" ? -0.6 : s.id === "orochi" ? 0 : s.id === "hoo" ? -1.7 : s.id === "fura" ? -0.9 : s.id === "jorou" ? -0.7 : s.id === "shuten" ? -0.9 : s.id === "tanuki" ? -1 : s.id === "kappa" ? -0.9 : s.id === "kage" ? -0.95 : -1.3) : s.id === "ryu" ? -3.5 : s.id === "gasha" ? -3.6 : s.id === "orochi" ? -4.6 : s.id === "hoo" ? -3.9 : s.id === "fura" ? -3.3 : s.id === "jorou" ? -3.4 : s.id === "shuten" ? -2.9 : s.id === "tanuki" || s.id === "kappa" ? -2.9 : s.id === "kage" ? -1.35 : -2.5),
      (m.z = s.id === "musha" ? (isTall() ? 0.4 : 1.5) : s.id === "ryu" ? 6.2 : s.id === "gasha" ? (isTall() ? 9 : 10.5) : s.id === "orochi" ? (isTall() ? 27 : 16) : s.id === "hoo" ? (isTall() ? 12 : 9) : s.id === "fura" ? (isTall() ? 8 : 6.4) : s.id === "jorou" ? (isTall() ? 7 : 6) : s.id === "shuten" || s.id === "tanuki" || s.id === "kappa" ? (isTall() ? 5 : 4) : s.id === "kage" ? (isTall() ? tb() + 6.6 : -3.2) : 3),
      (m.dir = PI + 0.1)),
    n.st === "dead" && fight.over === "win")
  ) {
    if (!s.kb) {
      let b = n.x - e.x,
        S = n.z - e.z,
        M = hypot(b, S) || 1,
        y = max(0, { ushi: 5.4, musha: 3.7, ryu: 7.4, kyubi: 4.8, tengu: 4.2, tanuki: 4.8, kappa: 4.9, gasha: 5, jorou: 6.4, shuten: 5.0, karakuri: 4.7, orochi: 8, hoo: 7, fura: 5.4, kage: 2.6 }[s.id] - M),
        x = n.x + (b / M) * y,
        A = n.z + (S / M) * y,
        E = max(1, hypot(x, A) / 10.5);
      ((x /= E), (A /= E), (s.kb = [x - n.x, A - n.z]));
    }
    let _ = 1 - (1 - clamp(n.t / 44)) ** 3;
    ((m.x += s.kb[0] * _), (m.z += s.kb[1] * _), s.id !== "ryu" && (m.y += sin(PI * clamp(n.t / 26)) * 0.5));
  } else s.kb = null;
  if (s.jt && !a && n.st !== "dead") {
    let J = s.jt,
      k = (J[3] += i);
    k > 0.35 ? (s.jt = null) : ((k = J[2] * Math.exp(-k * 13) * cos(k * 34)), (m.x += J[0] * k), (m.z += J[1] * k));
  }
  if (
    (s.b.update(fight, m, i, mode === "intro" ? "intro" : n.st, mode === "intro" ? max(0, introT) * 60 : n.t),
    (bossFlash *= Math.exp(-i * 13)),
    (s.b.S.uFlash.value = min(0.75, bossFlash) + (n.guard ? 0.12 + 0.08 * sin(clock * 12) : 0)),
    s.b.S.uFlashC.value.set(n.guard ? "#6fb8ff" : "#ffffff"),
    (s.em = damp(s.em ?? 1, n.st === "dead" ? -0.4 : n.st === "down" ? 0.3 : 1 + (n.phase - 1) * 0.35 + (n.st === "break" ? 1 : 0), 7, i)),
    (s.b.S.uEm.value = s.em),
    fight.b.phase > 1 && !paused && !fight.over && n.vis > 0.5 && !s.b.tails && !s.b.wings && rnd() < 0.12 * fight.b.phase)
  ) {
    // 顔にはかからないよう、左右のわきと背から立ちのぼる
    let _ = s.b.head3(Je),
      q = n.dir + (rnd() < 0.5 ? 1 : -1) * (1.25 + rnd() * 1.8),
      w = 1 + rnd() * 0.5;
    fx.dot({
      x: _.x + sin(q) * w,
      y: _.y - rnd() * 1.6,
      z: _.z + cos(q) * w,
      vy: 1.4,
      r0: 0.42,
      r1: 0.2,
      life: 0.7,
      k: 4,
      c: { ushi: "#ff4a2a", musha: "#4a78ff", kyubi: "#c050ff", tengu: "#ff8a3a", tanuki: "#5ce06a", kappa: "#5cd0ff", gasha: "#4cf0a0", jorou: "#ff4a78", shuten: "#ff6a3a", karakuri: "#ff6a7a", orochi: "#ff8a3a", hoo: "#4ae0d0", fura: "#ffe070", kage: "#a860ff" }[s.id] || "#4ab0ff",
    });
  }
  s.b.tails && !paused && !fight.over && tailFire(s.b, n);
  !paused && !fight.over && gankou(s, n, i, camera);
  s.id === "gasha" && !paused && !fight.over && gashaAura(s.b, n);
  s.id === "tengu" && !paused && !fight.over && tenguWind(s.b, n);
  n.guard &&
    rnd() < 0.5 &&
    fx.dot({ x: m.x + (rnd() - 0.5) * 2, y: rnd() * 3, z: m.z + (rnd() - 0.5) * 2, vy: 1.6, r0: 0.3, r1: 0, life: 0.5, k: 1, c: "#8fd0ff" });
  let g =
    s.id === "musha" || s.id === "kage"
      ? [[s.b.tip0, s.b.tip]]
      : s.b.edges || (s.b.hands || []).map((_) => [
          Je.copy(_)
            .setY(_.y + 0.7)
            .clone(),
          ln
            .copy(_)
            .setY(_.y - 0.35)
            .clone(),
        ]);
  if (
    (s.tr.forEach((_, b) => {
      let [S, M] = g[b],
        y = M.distanceTo(s.ps[b]) / max(i, 0.004);
      (s.ps[b].copy(M), _.update(i, mode === "fight" && n.st === "move" && !n.air && !(s.b.kama && s.b.kama.visible) && y > (s.id === "musha" ? 11 : 13) && y < 160, S, M));
    }),
    s.gh.length)
  ) {
    let _ = u && u.c && n.mv.id === "bunshin" ? u.c.filter((b) => !(b.real && n.t > b.hit) && n.t - b.hit < 26) : [];
    s.gh.forEach((b, S) => {
      let M = _[S];
      if (!M) {
        b.root.visible = !1;
        return;
      }
      let y = n.t - M.hit,
        x = clamp(y / 5) * 11,
        A = Object.create(n);
      ((A.x = M.x + sin(M.a) * x),
        (A.z = M.z + cos(M.a) * x),
        (A.y = 0),
        (A.dir = M.a),
        (A.vis = clamp((n.t - M.t0) / 10) * clamp(1 - (y - 8) / 16)),
        (A.gone = !1),
        b.update(fight, A, i, "clone", y));
    });
  }
  n.gone ? (s.b.root.visible = s.id === "ryu" || !n.gone) : s.id !== "musha" && (s.b.root.visible = s.b.S.uDis.value < 1);
  a && locked(s.id) && (s.b.root.visible = !1);
  Hero.root.visible = !view;
  view && (heroGhost.visible = !1);
}
function updateCamera(i, t) {
  ((cur.b.S.uNear.value = mode === "fight" && !view ? cur.nr : 0.01),
    (cur.stage.S.uNear.value = (mode === "intro" && introT < 0) || inCutin() ? 0.5 : fight.over && overT > 1 && mode === "fight" ? 4.6 : 9),
    (U3 ??= Hero.S.uNear.value),
    (Hero.S.uNear.value = inCutin() ? 0.01 : U3));
  let e = fight.p,
    n = fight.b,
    s = scrW / scrH,
    r = s < 0.9;
  camera.fov = (r ? 66 : 50) - (fight.over === "win" ? 9 * smooth(min(overT / 0.2, (1.4 - overT) / 0.6)) : 0);
  let o = lerp(prev.px, e.x, t),
    a = lerp(prev.pz, e.z, t),
    u = 8;
  if (snap) snapCam(i);
  else if (view) viewCam(i);
  else if (mode === "title") {
    let c = sin(clock * 0.13) * (r ? 0.05 : 0.09),
      h = 3.8;
    if (r) {
      let f = tb();
      (Je.set(sin(c) * 6, 1.25 + sin(clock * 0.21) * 0.06, f), ln.set(0, -1.35, f + 10));
    } else (Je.set(1.1 + sin(c) * h, 1.32 + sin(clock * 0.21) * 0.07, -5.6 - cos(c) * h), ln.set(1.1 - sin(c) * h + 0.1, 1.1, -5.6 + cos(c) * h));
    (Cam.p.lerp(Je, introT < 0.1 ? 1 : 1 - Math.exp(-3 * i)), Cam.l.copy(ln));
  } else if (mode === "intro" && introT < 0) {
    let c = smooth((introT + CUTIN) / CUTIN);
    (Je.set(o + lerp(1.15, 0.62, c), lerp(0.72, 0.92, c), a + (r ? 3.1 : lerp(2.5, 2.05, c))),
      ln.set(o + (r ? 0 : lerp(0.3, 0.38, c)), r ? 1.05 : 1.12, a),
      Cam.p.copy(Je),
      Cam.l.copy(ln),
      (Cam.yaw = 0));
  } else if (mode === "intro") {
    let c = smooth((introT - 1.55) / 1.1),
      h = smooth(introT / 1.5),
      f = Cam.ih;
    (cur.b.head3(Je), cur.id === "gasha" ? (Je.y = max(Je.y, 3.6)) : cur.id === "orochi" && ((Je.x *= 0.3), (Je.y = max(Je.y, 4.4))), introT < 0.06 ? f.copy(Je) : f.lerp(Je, 1 - Math.exp(-5.5 * i)));
    let p = lerp({ ushi: 5.2, musha: 3.6, ryu: 6.4, kyubi: 4.4, tengu: 4.2, tanuki: 4.8, kappa: 5, gasha: 6.5, jorou: 5.6, shuten: 5, karakuri: 4.2, orochi: 9, hoo: 6.4, fura: 8.4, kage: 2.6 }[cur.id], { ushi: 9.4, musha: 7.4, ryu: 10.8, kyubi: 8.8, tengu: 8.6, tanuki: 9.2, kappa: 9.6, gasha: 13, jorou: 11.4, shuten: 9.4, karakuri: 8.4, orochi: 17, hoo: 13, fura: 12, kage: 5.4 }[cur.id], h) * (r ? 1.45 : 1),
      d = r ? 0 : p * 0.13;
    (Je.set(f.x + p * lerp(0.56, 0.34, h), max(0.75, lerp(f.y - 0.5, 1.5, h)), f.z - p * 0.84),
      ln.set(f.x + d, lerp(f.y, f.y * 0.56, h) - (r ? p * 0.1 : 0), f.z),
      Je.lerp(G3.set(0, 3, -13.4), c),
      ln.lerp(G3.set(0, 1.7, -1), c),
      Cam.p.copy(Je),
      Cam.l.copy(ln),
      (Cam.yaw = 0));
  } else if (fight.over && (fight.over === "win" || overT > 0.7)) {
    let c = fight.over === "win";
    !c && fight.dist() > 0.3 && (Cam.yaw = dampAng(Cam.yaw, Math.atan2(n.x - e.x, n.z - e.z), 9, i));
    let h = Cam.yaw + (c && overT > 1.3 ? (r ? 0.2 : 0.38) : 0),
      f = sin(h),
      p = cos(h),
      d = r ? 0 : c ? 1.05 : 1.15,
      v = c ? 4.3 : { ushi: 4.3, musha: 5, ryu: 5.6, kyubi: 5, tengu: 5, tanuki: 5.3, kappa: 5.4, gasha: 5.6, jorou: 5.6, shuten: 5.4, karakuri: 5, orochi: 6.2, hoo: 5.6, fura: 6, kage: 4.3 }[cur.id] + (r ? 0.5 : 0),
      m = { ushi: 0.92, musha: 1.18, ryu: 1.5, kyubi: 1.2, tengu: 1.2, tanuki: 1.3, kappa: 1.35, gasha: 1.7, jorou: 1.3, shuten: 1.3, karakuri: 1.25, orochi: 1.9, hoo: 1.55, fura: 1.5, kage: 0.92 }[cur.id];
    (!c || overT > 1.3
      ? (Je.set(o - f * v, c ? 1.35 : 1.25, a - p * v), ln.set(o - p * d, r ? (c ? 0.1 : m - 0.7) : c ? 0.95 : m, a + f * d))
      : (Je.copy(Cam.p), ln.set(n.x, 1.8, n.z)),
      Cam.p.lerp(Je, 1 - Math.exp(-2.6 * i)),
      Cam.l.lerp(ln, 1 - Math.exp(-4 * i)));
  } else if (inCutin()) {
    Cam.cs || ((Cam.cs = 1), (Cam.kp = Cam.p.clone()), (Cam.kl = Cam.l.clone()));
    let c = smooth((e.t - 3) / 25),
      h = e.dir + 0.5 - 0.12 * c,
      f = lerp(1.65, 2.95, c) * (r ? 1.3 : 1);
    (ln.setFromMatrixPosition(Hero.neck.matrixWorld),
      (ln.y += lerp(0.34, 0.2, c)),
      Je.set(o + sin(h) * f, ln.y - lerp(0.2, 0.42, c), a + cos(h) * f),
      Cam.p.copy(Je),
      Cam.l.copy(ln),
      (cur.b.root.visible = !1));
  } else {
    (Cam.cs && ((Cam.cs = 0), Cam.p.copy(Cam.kp), Cam.l.copy(Cam.kl), (cur.b.root.visible = !0)),
      (Cam.sp = damp(Cam.sp || 0, e.st === "special" && e.t < 34 ? 1 : 0, e.st === "special" && e.t < 34 ? 7 : 4, i)));
    let c = Save.opt.look * 52e-5;
    ((Input.look[0] || Input.look[1]) &&
      ((Cam.oy -= Input.look[0] * c), (Cam.op += Input.look[1] * c * (Save.opt.inv ? -1 : 1) * 0.8), (Cam.ot = 1.1)),
      (Input.look = [0, 0]),
      (Cam.oy = clamp(Cam.oy, -PI, PI)),
      (Cam.op = clamp(Cam.op, -0.35, 0.75)),
      (Cam.ot -= i),
      Cam.ot < 0 && ((Cam.oy = damp(Cam.oy, 0, 2.6, i)), (Cam.op = damp(Cam.op, 0, 2.6, i))));
    let h = fight.dist(),
      f = n.gone || n.air;
    // かこまれる技では、うえから輪ごと見わたす。向きも変えない(本物がばれるので)
    let ov = !fight.over && n.d && n.d.fakes && n.d.fakes.length ? 1 : 0;
    Cam.ov = damp(Cam.ov || 0, ov, 4.5, i);
    h > 0.8 && !ov && (Cam.yaw = dampAng(Cam.yaw, Math.atan2(n.x - e.x, n.z - e.z), (f ? 1.2 : 5.5) * clamp((h - 0.6) / 3, 0.12, 1), i));
    let big = BOSSES[cur.id].anchor && !n.gone ? 1 : 0,
      p = cur.id === "musha" ? 0 : 0.8 + big * 2 + (cur.id === "jorou" ? 0.9 : 0);
    // 相手が立ちあがったら、頭が切れないように引いて見あげる
    cur.b.head3(Je);
    Cam.up = damp(Cam.up || 0, f || cur.id === "ryu" || big || n.st === "dead" ? 0 : clamp((Je.y - (cur.id === "musha" ? 2.1 : 2.9)) / 2.3) * clamp(1.5 - h / 9), 5, i);
    // 山のように大きくなったら、もっと引く
    Cam.gi = damp(Cam.gi || 0, big || f || n.st === "dead" || cur.id === "ryu" ? 0 : clamp((Je.y - 4.9) / 2.4), 3, i);
    ((Cam.d = damp(Cam.d, 6.4 + p + (f ? 2 : 0) + (r ? (cur.id === "fura" ? 3.4 : 1.6) : cur.id === "fura" ? 0.6 : 0) + clamp((h - 6) * 0.14, 0, 1.3) + Cam.up * 2 + Cam.gi * 3.2 + Cam.ov * (r ? 4.4 : 3), 4, i)),
      (Cam.h = damp(Cam.h, 2.9 + (cur.id === "kage" ? 1.5 : 0) + p * 0.5 + (f ? 1.6 : 0) + clamp((4.5 - h) * 0.32, 0, 1.2) + Cam.ov * (r ? 6.4 : 5.4), 3 + Cam.ov * 2, i)));
    // 相手が自分と同じ背たけのとき、かさならないように肩ごしに見おろす
    // ほかの相手も、近いほど少しだけ横へまわり、ふりかぶりが頭でかくれないようにする
    let sm = cur.id === "kage" ? 1 : big || f || ov || n.st === "dead" || !Save.opt.kata ? 0 : (SHO[cur.id] || 0) * (r ? 0.7 : 1) * (1 - Cam.gi);
    Cam.so = damp(Cam.so || 0, sm * (0.16 + 0.26 * clamp((6 - h) / 4)), 3, i);
    let d = Cam.yaw + Cam.oy + Cam.so,
      v = Cam.op,
      m = Cam.d * (1 - 0.2 * Cam.sp) * cos(v),
      // 注視点は、ふたりのあいだへ寄せる
      dl = d - (cur.id === "kage" ? 0 : Cam.so * 0.8);
    Je.set(o - sin(d) * m, max(0.7, Cam.h * (1 - 0.3 * Cam.sp) + Cam.d * sin(v)), a - cos(d) * m);
    let g = (clamp(h * 0.42, 1.4, 4.2) + big * 0.8) * (1 - Cam.ov * 0.9);
    big && cur.b.head3(Je0);
    (ln.set(o + sin(dl) * g, lerp(1.35, cur.id === "ryu" ? 2.1 : 1.8, clamp(h / 8)) + (n.y || 0) * 0.12 + big * clamp(Je0.y * 0.2 - 0.15, 0, 1.25) + Cam.up * 1.15 + Cam.gi * 1.3 - (r ? 0.7 : 0), a + cos(dl) * g),
      Cam.p.lerp(Je, 1 - Math.exp(-13 * i)),
      Cam.l.lerp(ln, 1 - Math.exp(-11 * i)),
      (u = 1));
  }
  let l = ((fx.shake * Save.opt.shake) / 6) * 0.42;
  (camera.position.copy(Cam.p),
    (camera.position.x += (rnd() - 0.5) * l),
    (camera.position.y += (rnd() - 0.5) * l),
    (camera.position.z += (rnd() - 0.5) * l),
    camera.lookAt(Cam.l),
    l > 0.01 && camera.rotateZ((rnd() - 0.5) * l * 0.1),
    camera.updateProjectionMatrix(),
    camera.updateMatrixWorld(),
    Je.set(o, 1.35, a).project(camera),
    (Ua.x = ((Je.x + 1) / 2) * scrW),
    (Ua.y = ((1 - Je.y) / 2) * scrH),
    (Ua.r = scrH * 0.075),
    Ua.v.setFromMatrixPosition(Hero.neck.matrixWorld),
    (Ua.v.y += 0.42),
    Ua.v.applyMatrix4(camera.matrixWorldInverse),
    (Ua.k = inCutin() || (mode === "intro" && introT < 0) ? 1.7 : 1));
}
/** 玉藻の尾の先の火。業火のまえは、ひとつずつ灯っていく */
function tailFire(m, b) {
  let mv = b.st === "move" && b.mv,
    lit = mv && mv.id === "gouka" ? (b.t > mv.d.T[3] ? 0 : (b.t / mv.d.T[0]) * 9.2) : 0;
  m.tails.forEach((T, i) => {
    let on = i < lit;
    if (on) {
      let r = 0.5 + 0.06 * sin(clock * 9 + i * 2);
      fx.dot({ x: T.tip.x, y: T.tip.y + 0.3, z: T.tip.z, vy: 0.6, dr: 0, r0: r, life: 0.02, c: FOXC[1], k: 4, ro: 0, sd: (i * 0.23) % 1 });
      fx.dot({ x: T.tip.x, y: T.tip.y + 0.2, z: T.tip.z, r0: 1.3, life: 0.02, c: FOXC[0], a: 0.3 });
    } else if (b.phase > 1 && b.vis > 0.5 && !b.gone && rnd() < 0.022 * b.phase)
      fx.dot({ x: T.tip.x, y: T.tip.y, z: T.tip.z, vy: 1.3, r0: 0.34, r1: 0.12, life: 0.6, k: 4, c: FOXC[floor(rnd() * 2.3)] });
  });
}
/** 肩ごしにまわりこむ量。背の低い相手、足もとで技を出す相手ほど大きい */
var SHO = { musha: 0.75, kyubi: 0.9, tengu: 0.75, tanuki: 0.8, kappa: 0.8, shuten: 0.85, karakuri: 0.7, hoo: 0.7, ushi: 0.5, fura: 0.75 },
  W3 = 0,
  Z2 = 1,
  Mh = { n: 0, ms: 0 };
function readInput() {
  let [i, t] = Input.move(),
    // 肩ごしのときも、上をたおせば、ほぼ相手のほうへ進む
    e = Cam.yaw + Cam.oy + (Cam.so || 0) * (cur.id === "kage" ? 1 : 0.4),
    n = Input.take();
  return {
    mx: sin(e) * t - cos(e) * i,
    mz: cos(e) * t + sin(e) * i,
    attack: n.attack,
    hold: !!Input.held.attack,
    dodge: n.dodge,
    thrust: n.thrust,
    special: n.special,
    heal: n.heal,
  };
}
function loop(i) {
  requestAnimationFrame(loop);
  let t = min(0.1, (i - W3) / 1e3 || 0.016);
  ((W3 = i), window.__hold || frame(t));
}
function frame(i) {
  let t = performance.now();
  (pollPad(i),
    mode === "fight" &&
      !paused &&
      Save.opt.q < 0 &&
      (autoQ > 0 || resK > 0.75) &&
      ((_h = i > 0.0215 ? _h + i : max(0, _h - i * 1.5)), _h > 1.8 && ((_h = 0), lighten())));
  let e = i;
  if (((clock += e), (introT += paused ? 0 : e), mode === "intro")) {
    let u = introT - e;
    (introT > 0.3 && u <= 0.3 && UI.name.classList.add("on"), introT >= 0 && u < 0 && sfx("taiko", 0.8), introT > 2.7 && beginFight());
  }
  if (mode === "fight" && !paused) {
    if (((Z2 = fight.over && overT < 0.9 ? 0.3 : 1), fight.over)) {
      ((overT += e),
        fight.over === "win" && overT > 0.9 && overT - e <= 0.9 && (playSong("win", 0, { fade: 0.1 }), (Oc = 9), show()),
        fight.over === "lose" && overT > 0.8 && overT - e <= 0.8 && (playSong("lose", 0, { fade: 0.1 }), show()));
      let l = fight.over === "win" ? 3.4 : 1.7;
      overT > l && overT - e <= l && showResult(fight.over === "win");
    }
    tempo && (practice || view) && (e *= 0.65);
    Uc += e * 60 * Z2;
    let u = 0;
    for (; Uc >= 1 && u < 7;) {
      (Uc--, u++);
      let l = view ? viewStep() : window.__bot ? window.__bot(fight, readInput()) : readInput();
      (ng(), fight.step(l));
      for (let c of fight.ev.slice()) onEvent(c);
    }
    (u >= 7 && (Uc = 0), (e *= Z2));
  } else mode === "title" && ((fight.b.t += e * 60), fight.f++);
  paused && (e = 0);
  let n = mode === "fight" ? clamp(Uc) : 1,
    s = max(e, 1e-5),
    r = fight.slow > 0 && mode === "fight" ? e * 0.4 : e;
  (e > 0 || !Mh.n
    ? (updateActors(s, n),
      cur.stage.calm(fight.over === "win" && mode === "fight" ? smooth((overT - 1.4) / 1.7) : 0),
      cur.stage.tick(r, () => {
        mode !== "title" && sfx("farthunder", 0.35);
      }),
      updateCamera(i, n),
      ambient(r),
      fx.update(fight, r, camera, cur.b.mouth || v8, scrW, scrH, Ua, cur.stage))
    : updateCamera(i, n),
    (Yp = max(0, Yp - e)),
    (Oc = max(0, Oc - e)),
    mode === "fight" && !view && updateHud(fight, e, Yp > 0, Oc > 0),
    (whiteOut *= Math.exp(-i * 7)));
  if (cur.stage.mirror) {
    cur.stage.foot(0, Hero.root.position, Hero.root.visible);
    cur.stage.foot(1, cur.b.root.position, cur.b.root.visible && (fight.b.vis ?? 1) > 0.5);
    cur.stage.mirror(renderer, scene, camera, scrW * renderer.getPixelRatio(), scrH * renderer.getPixelRatio(), [...heroGhost.list, ...afterimage.S.map((u) => u.g)]);
  }
  let o = +UI.hurt.style.opacity || 0,
    a = mode === "fight" && fight.p.hp <= 30 && !fight.over ? 0.35 + 0.12 * sin(clock * 5) : 0;
  if (
    ((o > 0.01 || a) && (UI.hurt.style.opacity = max(a, o * Math.exp(-i * 3.4)).toFixed(3)),
    (W2 = damp(W2, mode === "fight" && !fight.over ? (fight.slow > 0 ? 1 : fight.toki > 0 ? 0.42 : fight.b.mv && fight.b.mv.id === "ikki" && !fight.b.mv.d.st ? 0.62 : 0) : 0, 12, i)),
    Js)
  ) {
    let u = ig.uniforms;
    ((u.uSlow.value = W2), (u.uW.value = whiteOut > 0.01 ? whiteOut : 0), Js.render(i));
  } else renderer.render(scene, camera);
  (Mh.n++, (Mh.ms = Mh.ms * 0.95 + (performance.now() - t) * 0.05));
}
WEAR[Save.wear] && wearOpen(Save.wear) && putOn(Hero, Save.wear);
resize();
show();
choose(sel, !0);
toTitle(!0);
frame(0.016);
document.getElementById("cur").classList.add("off");
requestAnimationFrame(loop);
window.__game = {
  get F() {
    return fight;
  },
  get mode() {
    return mode;
  },
  get over() {
    return overT;
  },
  start: startFight,
  begin: beginFight,
  toTitle: toTitle,
  choose: choose,
  step: frame,
  stat: Mh,
  R: renderer,
  cam: camera,
  C: Cam,
  fx: fx,
  save: Save,
  onEv: onEvent,
  I: Input,
  hero: Hero,
  get cur() {
    return cur;
  },
  result: showResult,
  music: Music,
  DODGE: DODGE,
  ARENA: 13.5,
};
