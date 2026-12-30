/* キーとパッドのわりあて。技ごとに、おもな一つを変えられる(よびのキーは、そのまま残る)。
   Save.opt.keys = {技: [code, 見出し]} / Save.opt.pads = {技: 番号} */
var KEY0 = { ...KEYMAP },
  PAD0 = { ...PADMAP },
  KEYMAIN = { attack: ["Space", "SPACE"], dodge: ["KeyQ", "Q"], thrust: ["KeyE", "E"], special: ["KeyF", "F"], heal: ["KeyR", "R"] },
  PADMAIN = { attack: 2, dodge: 0, thrust: 3, special: 5, heal: 1 },
  PADNAME = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "SELECT", "", "L3", "R3"],
  keyOf = (a) => (Save.opt.keys || {})[a] || KEYMAIN[a],
  padOf = (a) => (Save.opt.pads || {})[a] ?? PADMAIN[a],
  /** キーの見出し。文字のキーは、その人の配列の文字を出す */
  keyLabel = (e) =>
    ({ Space: "SPACE", ShiftLeft: "左SHIFT", ShiftRight: "右SHIFT", Tab: "TAB", Backspace: "BS", CapsLock: "CAPS" })[e.code] ||
    (e.key && e.key.length === 1 && e.key.charCodeAt(0) < 128 ? e.key.toUpperCase() : e.code.replace(/^(Key|Digit|Numpad)/, "").slice(0, 6));
/** わりあてを、入力の表と画面の文字にうつす */
function applyKeys() {
  let put = (map, base, main, of) => {
    for (let k in map) delete map[k];
    Object.assign(map, base);
    let A = Object.keys(main);
    A.forEach((a) => delete map[main[a]]);
    A.forEach((a) => (map[of(a)] = a));
  };
  put(KEYMAP, KEY0, Object.fromEntries(Object.keys(KEYMAIN).map((a) => [a, KEYMAIN[a][0]])), (a) => keyOf(a)[0]);
  put(PADMAP, PAD0, PADMAIN, padOf);
  for (let q of ACTIONS) ((q[2] = keyOf(q[0])[1]), (q[3] = PADNAME[padOf(q[0])]));
  let K = KEYNAMES.key,
    P = KEYNAMES.pad,
    k = (a) => keyOf(a)[1],
    b = (a) => PADNAME[padOf(a)];
  [[1, "attack"], [3, "dodge"], [4, "thrust"], [5, "special"], [6, "heal"]].forEach(([i, a]) => ((K[i] = k(a)), (P[i] = b(a))));
  ((K[2] = k("attack") + " を長押しして放す"), (P[2] = b("attack") + " を長押しして放す"));
  Object.assign(MOUSENAMES, { 1: k("attack") + " ／ 左ボタン", 2: k("attack") + " ／ 左ボタンを長押しして放す", 3: k("dodge") + " ／ 右ボタン", 4: k("thrust") + " ／ まん中のボタン" });
  Input.clear();
  labelKeys(Input.mode);
}
/** わりあてる。ほかの技が使っていたら、入れかえる */
function bindKey(a, pad, v) {
  let store0 = pad ? "pads" : "keys",
    of = pad ? padOf : (x) => keyOf(x)[0],
    raw = pad ? padOf : keyOf,
    was = raw(a),
    o = { ...(Save.opt[store0] || {}) },
    hit = Object.keys(KEYMAIN).find((x) => x !== a && of(x) === (pad ? v : v[0]));
  hit && (o[hit] = was);
  o[a] = v;
  Save.opt[store0] = o;
  store();
  applyKeys();
}
function refreshKeys(wait) {
  UI.keys.querySelector(".kt").innerHTML =
    `<span></span><b>キー</b><b>パッド</b>` +
    ACTIONS.map(([a, n]) => [0, 1].reduce((h, p) => h + `<button class="btn${wait === a + p ? " wait" : ""}" data-a="grab" data-n="${a}" data-p="${p}">${wait === a + p ? "押す…" : p ? PADNAME[padOf(a)] : keyOf(a)[1]}</button>`, `<span>${n}</span>`)).join("");
}
function grabEnd(msg) {
  let g = Input.grab;
  Input.grab = null;
  refreshKeys();
  UI.keys.querySelector(".hint").textContent = msg || KEYHINT;
  g && focusOn(UI.keys.querySelector(`[data-n=${g.a}][data-p="${g.pad}"]`));
}
var KEYHINT = "変えたい所をえらび、使いたいキーやボタンを押す。ほかの技と重なったら、入れかわる。";
function grabStart(a, pad) {
  refreshKeys(a + pad);
  UI.keys.querySelector(".hint").textContent = pad ? "パッドのボタンを押す。やめるときは ESC か START。" : "キーを押す。やめるときは ESC。";
  Input.grab = {
    a,
    pad,
    key(e) {
      if (e.code === "Escape") return grabEnd();
      if (pad) return;
      if (/^(Arrow|Enter|Meta|Control|Alt|F\d|KeyP$)/.test(e.code) || !e.code || (KEY0[e.code] || "").length === 1) return (UI.keys.querySelector(".hint").textContent = "そのキーは、歩く・とめる・えらぶに使っている。ほかのキーを。");
      bindKey(a, 0, [e.code, keyLabel(e)]);
      grabEnd();
      uiSfx("ok");
    },
    btn(i) {
      if (i === 9) return grabEnd();
      if (!pad || !PADNAME[i]) return;
      bindKey(a, 1, i);
      grabEnd();
      uiSfx("ok");
    },
  };
  focusOn(UI.keys.querySelector(".wait"));
}
/** 指で遊ぶときの、ボタンの大きさと向き */
var BTNSIZE = ["小さい", "ふつう", "大きい"];
function applyTouch() {
  let s = document.body.style;
  s.setProperty("--bs", [0.86, 1, 1.16][Save.opt.btn ?? 1]);
  document.body.classList.toggle("lefty", !!Save.opt.lefty);
  Input.lefty = Save.opt.lefty;
}
