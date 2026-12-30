/* 写し絵: ひと休みのあいだ、とまった場を好きな向きからながめ、一枚の絵にのこす */
var snap = null,
  SNAP_AT = ["ふたり", "こよみ", "相手"],
  SNAP_YAW = [PI * 0.62, 0.5, PI - 0.5],
  SNAP_FR = ["なし", "掛け軸", "細い縁"];
function snapOpen() {
  let e = fight.p,
    b = fight.b;
  cur.b.head3(Je0);
  snap = { g: clamp(Je0.y / (ORB_Y[fight.def.id] * 2.1), 1, 2.6), at: snapAt.at, fr: snapAt.fr, yaw: Cam.yaw + SNAP_YAW[snapAt.at], pit: 0.16, d: 1, roll: 0, x: Cam.l.x, y: Cam.l.y, z: Cam.l.z, dd: Cam.p.distanceTo(Cam.l), dist: hypot(e.x - b.x, e.z - b.z), id: fight.def.id, p0: Cam.p.clone(), l0: Cam.l.clone() };
  Input.clear();
  Input.viewing = !0;
  Input.zoom = 0;
  panel = "snap";
  document.body.classList.add("sn");
  show("snap");
  snapRefresh();
  focusOn(UI.snap.querySelector(".main"));
}
var snapAt = { at: 0, fr: 1 },
  /** 戦いの目線の向き(写し絵のあいだは動かない) */
  Cam0Yaw = () => Cam.yaw;
function snapClose() {
  document.body.classList.remove("sn");
  Cam.p.copy(snap.p0);
  Cam.l.copy(snap.l0);
  snap = null;
  Input.viewing = !1;
  Input.clear();
}
function snapRefresh() {
  UI.snap.querySelector("[data-a=snapat]").textContent = "写すもの　" + SNAP_AT[snap.at];
  UI.snap.querySelector("[data-a=snapfr]").textContent = "ふち　" + SNAP_FR[snap.fr];
  UI.snap.dataset.fr = snap.fr;
  UI.snap.querySelector(".cap b").textContent = BOSSES[snap.id].name;
  UI.snap.querySelector(".cap small").textContent = BOSSES[snap.id].title;
}
function snapCam(dt) {
  let e = fight.p,
    b = fight.b,
    k = Save.opt.look * 62e-5,
    tall = scrW < scrH * 0.9;
  ((snap.yaw -= Input.look[0] * k), (snap.pit = clamp(snap.pit + Input.look[1] * k * 0.8 * (Save.opt.inv ? -1 : 1), -0.2, 1.25)));
  Input.look = [0, 0];
  snap.d = clamp(snap.d * (1 + (Input.zoom || 0)), 0.4, 2);
  Input.zoom = 0;
  let c = cos(snap.pit),
    q = snap.at,
    far = [snap.dist * 0.8 + ORB_D[snap.id] * 0.75 * snap.g, 3.2, ORB_D[snap.id] * snap.g][q] * snap.d * (tall ? 1.4 : 1),
    T = q === 1 ? [e.x, 0.95, e.z] : q === 2 ? [b.x, ORB_Y[snap.id] * snap.g + (b.y || 0) * 0.6, b.z] : [(e.x + b.x) / 2, 0.5 + ORB_Y[snap.id] * 0.5 * snap.g + (b.y || 0) * 0.3, (e.z + b.z) / 2];
  dt = min(dt, 0.05);
  ((snap.x = damp(snap.x, T[0], 6, dt)), (snap.y = damp(snap.y, T[1], 6, dt)), (snap.z = damp(snap.z, T[2], 6, dt)), (snap.dd = damp(snap.dd, far, 7, dt)));
  ln.set(snap.x, snap.y, snap.z);
  Je.set(snap.x + sin(snap.yaw) * snap.dd * c, max(0.25, snap.y + sin(snap.pit) * snap.dd), snap.z + cos(snap.yaw) * snap.dd * c);
  camera.fov = tall ? 56 : 42;
  // 場の外の飾りの中へは出ない
  let k2 = 1;
  for (; k2 > 0.3 && hypot(lerp(ln.x, Je.x, k2), lerp(ln.z, Je.z, k2)) > 14.2; ) k2 -= 0.02;
  if (k2 < 1) {
    Je.lerp(ln, 1 - k2);
    camera.fov = clamp((2 * Math.atan(Math.tan((camera.fov * PI) / 360) / k2 ** 0.8) * 180) / PI, 30, 88);
  }
  ((cur.b.S.uNear.value = q === 1 ? 2.2 : 0.01), (Hero.S.uNear.value = 0.01), (cur.stage.S.uNear.value = 3));
  Cam.p.copy(Je);
  Cam.l.copy(ln);
}
/** いまの絵に、ふちと名を書きそえて PNG にする */
function snapTake() {
  frame(0);
  let W = $3.width,
    H = $3.height,
    fr = snap.fr,
    m = fr === 1 ? Math.round(min(W, H) * 0.055) : 0,
    side = fr === 1 ? Math.round(min(W, H) * 0.17) : 0,
    c = document.createElement("canvas"),
    g = c.getContext("2d"),
    u = min(W, H) / 100;
  c.width = W + m * 2 + side;
  c.height = H + m * 2;
  if (fr === 1) {
    g.fillStyle = "#efe4cc";
    g.fillRect(0, 0, c.width, c.height);
    let r = rng(5);
    for (let i = 0; i < 900; i++) {
      g.fillStyle = i % 2 ? "#cdb98e44" : "#fffaf066";
      g.fillRect(r() * c.width, r() * c.height, u * (0.2 + r() * 1.6), u * 0.12);
    }
  }
  g.drawImage($3, m, m);
  if (fr) {
    g.strokeStyle = fr === 1 ? "#5a2a24" : "#ffe8b8";
    g.lineWidth = u * (fr === 1 ? 0.5 : 0.35);
    let q = fr === 1 ? 0 : u * 2.2;
    g.strokeRect(m + q, m + q, W - q * 2, H - q * 2);
  }
  if (fr === 1) {
    // 右の余白に、縦書きの名と、朱の判
    let B = BOSSES[snap.id],
      x = m * 1.5 + W + side / 2,
      put = (t, px, x, y, col) => {
        g.font = `800 ${px}px 'KB Mincho', serif`;
        g.fillStyle = col;
        g.textAlign = "center";
        g.textBaseline = "middle";
        for (let ch of t) ((y += px * 1.16), g.fillText(ch === "ー" ? "｜" : ch, x, y - px * 0.58));
        return y;
      };
    put(B.name, u * min(7.2, 62 / B.name.length), x - u * 2, m + u * 1.5, "#2a1620");
    put("小狐こよみの三番勝負", u * 2.3, x + u * 5, m + u * 2, "#6a4a40");
    let s = u * 8.4,
      y = H + m - s - u;
    g.fillStyle = "#c22f26";
    g.fillRect(x - s / 2 - u * 1.4, y, s, s);
    put(KG_SIGN[snap.id] || "影", s * 0.72, x - u * 1.4, y + s * 0.09, "#fff3e4");
  }
  return c;
}
function snapSave(btn) {
  let say = (t) => ((btn.textContent = t), setTimeout(() => (btn.textContent = "写す"), 1500)),
    c;
  try {
    c = snapTake();
  } catch {
    return say("写せなかった");
  }
  sfx("hyosi", 0.7);
  UI.snap.classList.remove("fl");
  UI.snap.offsetWidth;
  UI.snap.classList.add("fl");
  c.toBlob((b) => {
    if (!b) return say("写せなかった");
    let name = `koyomi-${snap ? snap.id : "e"}-${Date.now() % 1e8}.png`,
      f = Input.mode === "touch" && window.File && new File([b], name, { type: "image/png" });
    if (f && navigator.canShare && navigator.canShare({ files: [f] })) return navigator.share({ files: [f] }).then(() => say("のこした"), () => say("写す"));
    let a = document.createElement("a");
    a.href = URL.createObjectURL(b);
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4e3);
    say("のこした");
  }, "image/png");
}
