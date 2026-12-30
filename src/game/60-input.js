var KEYMAP = {
    KeyW: "u",
    ArrowUp: "u",
    KeyS: "d",
    ArrowDown: "d",
    KeyA: "l",
    ArrowLeft: "l",
    KeyD: "r",
    ArrowRight: "r",
    Space: "attack",
    KeyJ: "attack",
    KeyQ: "dodge",
    KeyK: "dodge",
    ShiftLeft: "dodge",
    ShiftRight: "dodge",
    KeyE: "thrust",
    KeyL: "thrust",
    KeyF: "special",
    KeyI: "special",
    KeyR: "heal",
    KeyH: "heal",
  },
  PADMAP = { 0: "dodge", 2: "attack", 3: "thrust", 1: "heal", 5: "special", 7: "special", 4: "dodge", 6: "thrust" },
  Input = {
    held: {},
    hit: {},
    look: [0, 0],
    stick: [0, 0],
    pad: [0, 0],
    mode: "key",
    on: { any() {}, pause() {}, nav() {}, ok() {}, back() {} },
    playing: !1,
    /** 真にすると、マウスの左で打ち、右でよけ、まん中で突く */
    mouse: 0,
    press(i) {
      ((this.held[i] = !0), (this.hit[i] = !0));
    },
    lift(i) {
      this.held[i] = !1;
    },
    clear() {
      ((this.held = {}), (this.hit = {}), (this.stick = [0, 0]), (this.look = [0, 0]));
    },
    move() {
      let i = this.held,
        t = (i.r ? 1 : 0) - (i.l ? 1 : 0),
        e = (i.u ? 1 : 0) - (i.d ? 1 : 0);
      !t && !e && ((t = this.stick[0] || this.pad[0]), (e = this.stick[1] || this.pad[1]));
      let n = Math.hypot(t, e);
      return n > 1 ? [t / n, e / n] : [t, e];
    },
    take() {
      let i = this.hit;
      return ((this.hit = {}), i);
    },
    setMode(i) {
      this.mode !== i && ((this.mode = i), (document.body.dataset.mode = i));
    },
  },
  Input2 = Input,
  isField = (i) => i.target && /INPUT|SELECT|TEXTAREA/.test(i.target.tagName);
addEventListener("keydown", (i) => {
  if (i.ctrlKey || i.metaKey || i.altKey) return;
  if (Input2.grab) {
    (i.preventDefault(), i.repeat || Input2.grab.key(i));
    return;
  }
  Input2.setMode("key");
  let t = KEYMAP[i.code];
  if (i.repeat) {
    t && Input2.playing && i.preventDefault();
    return;
  }
  let e = Input2.playing;
  if ((Input2.on.any(), !e && Input2.playing)) {
    (i.preventDefault(), t && t.length === 1 && Input2.press(t));
    return;
  }
  if (i.code === "Escape" || i.code === "KeyP") {
    (i.preventDefault(), Input2.on.pause());
    return;
  }
  if (Input2.playing) {
    t && (i.preventDefault(), Input2.press(t));
    return;
  }
  if (isField(i) && /^Arrow(Left|Right)$/.test(i.code)) return;
  let n = { u: [0, -1], d: [0, 1], l: [-1, 0], r: [1, 0] }[t];
  n ? (i.preventDefault(), Input2.on.nav(n[0], n[1])) : (i.code === "Space" || i.code === "Enter") && (i.preventDefault(), Input2.on.ok());
});
addEventListener("keyup", (i) => {
  let t = KEYMAP[i.code];
  t && Input2.lift(t);
});
addEventListener("blur", () => {
  Input2.clear();
});
var VIB = { on: 1 },
  mouseDown = 0,
  /** マウスのボタンの押し下げを、しるしの差で見る(左を押したままの右も、これで取れる) */
  mouseSync = (now) => {
    for (let [bit, act] of [
      [1, "attack"],
      [2, "dodge"],
      [4, "thrust"],
    ])
      (now ^ mouseDown) & bit && (now & bit ? Input2.press(act) : Input2.lift(act));
    mouseDown = now;
  };
function bindCanvas(i, t, e) {
  let n = null,
    s = new Map();
  /* 絵巻: 一本指でまわし、二本指かホイールで寄る */
  let gap = 0,
    span = () => {
      let q = [...s.values()];
      return q.length > 1 ? Math.hypot(q[0][0] - q[1][0], q[0][1] - q[1][1]) : 0;
    };
  i.addEventListener("wheel", (o) => Input2.viewing && (o.preventDefault(), (Input2.zoom = (Input2.zoom || 0) + Math.sign(o.deltaY) * 0.08)), { passive: !1 });
  (i.addEventListener("pointerdown", (o) => {
    if (Input2.viewing) {
      (o.pointerType === "touch" && Input2.setMode("touch"), i.setPointerCapture(o.pointerId), s.set(o.pointerId, [o.clientX, o.clientY]), (gap = span()));
      return;
    }
    (Input2.on.any(),
      o.pointerType === "touch" && Input2.setMode("touch"),
      Input2.playing &&
        (i.setPointerCapture(o.pointerId),
        o.preventDefault(),
        o.pointerType === "mouse" && Input2.mouse
          ? (Input2.setMode("key"), mouseSync(o.buttons))
          : o.pointerType === "touch" && !n && (Input2.lefty ? innerWidth - o.clientX : o.clientX) < innerWidth * 0.46 && o.clientY > innerHeight * 0.28
          ? ((n = { id: o.pointerId, x: o.clientX, y: o.clientY }),
            (t.style.left = o.clientX + "px"),
            (t.style.top = o.clientY + "px"),
            t.classList.add("on"))
          : s.set(o.pointerId, [o.clientX, o.clientY])));
  }),
    i.addEventListener("pointermove", (o) => {
      if (o.pointerType === "mouse" && Input2.mouse && !Input2.viewing) {
        o.buttons !== mouseDown && Input2.playing && mouseSync(o.buttons);
        return;
      }
      if (n && n.id === o.pointerId) {
        let a = o.clientX - n.x,
          u = o.clientY - n.y,
          l = 52,
          c = Math.hypot(a, u);
        (c > l && ((a *= l / c), (u *= l / c)), (e.style.transform = `translate(${a}px,${u}px)`));
        let h = Math.max(0, c / l - 0.16) / 0.84,
          f = Math.min(1, h) / (Math.hypot(a, u) || 1);
        Input2.stick = [a * f, -u * f];
      } else if (s.has(o.pointerId)) {
        let a = s.get(o.pointerId);
        if (Input2.viewing && s.size > 1) {
          ((a[0] = o.clientX), (a[1] = o.clientY));
          let g = span();
          (gap && (Input2.zoom = (Input2.zoom || 0) + (gap - g) / 260), (gap = g));
          return;
        }
        ((Input2.look[0] += o.clientX - a[0]), (Input2.look[1] += o.clientY - a[1]), (a[0] = o.clientX), (a[1] = o.clientY));
      }
    }));
  let r = (o) => {
    o.pointerType === "mouse" && mouseDown && mouseSync(o.buttons);
    (n && n.id === o.pointerId && ((n = null), (Input2.stick = [0, 0]), (e.style.transform = ""), t.classList.remove("on")), s.delete(o.pointerId));
  };
  (i.addEventListener("pointerup", r), i.addEventListener("pointercancel", r), i.addEventListener("contextmenu", (o) => o.preventDefault()));
}
function bindButton(i, t) {
  let e = (s) => {
      (s.preventDefault(),
        s.stopPropagation(),
        Input2.on.any(),
        s.pointerType === "touch" && Input2.setMode("touch"),
        Input2.playing && (Input2.press(t), i.classList.add("dn")));
    },
    n = (s) => {
      (s.preventDefault(), Input2.lift(t), i.classList.remove("dn"));
    };
  i.addEventListener("pointerdown", e);
  for (let s of ["pointerup", "pointercancel", "pointerleave"]) i.addEventListener(s, n);
  i.addEventListener("contextmenu", (s) => s.preventDefault());
}
var i3 = {},
  Ep = 0,
  x2 = [0, 0];
function pollPad(i) {
  let t = navigator.getGamepads ? [...navigator.getGamepads()].find((o) => o && o.connected) : null;
  if (!t) {
    Input2.pad = [0, 0];
    return;
  }
  let e = (o) => (Math.abs(o) < 0.2 ? 0 : (o - Math.sign(o) * 0.2) / 0.8),
    n = (o) => !!(t.buttons[o] && t.buttons[o].pressed),
    s = e(t.axes[0] || 0),
    r = -e(t.axes[1] || 0);
  (n(14) && (s = -1),
    n(15) && (s = 1),
    n(12) && (r = 1),
    n(13) && (r = -1),
    (s || r) && Input2.setMode("pad"),
    (Input2.pad = [s, r]),
    (x2 = [e(t.axes[2] || 0), e(t.axes[3] || 0)]),
    (Input2.look[0] += x2[0] * i * 620),
    (Input2.look[1] += x2[1] * i * 420));
  for (let o = 0; o < 16; o++) {
    let a = n(o),
      u = i3[o];
    if (((i3[o] = a), a !== !!u)) {
      if (Input2.grab) {
        a && Input2.grab.btn(o);
        continue;
      }
      if (a) {
        Input2.setMode("pad");
        let l = Input2.playing;
        if ((Input2.on.any(), !l && Input2.playing)) continue;
      }
      (Input2.playing
        ? PADMAP[o] && (a ? Input2.press(PADMAP[o]) : Input2.lift(PADMAP[o]))
        : a
          ? o === 0
            ? Input2.on.ok()
            : o === 1 && Input2.on.back()
          : PADMAP[o] && Input2.lift(PADMAP[o]),
        a && o === 9 && Input2.on.pause());
    }
  }
  ((Ep -= i),
    !Input2.playing && (Math.abs(s) > 0.5 || Math.abs(r) > 0.5)
      ? Ep <= 0 && ((Ep = 0.22), Math.abs(s) > Math.abs(r) ? Input2.on.nav(Math.sign(s), 0) : Input2.on.nav(0, -Math.sign(r)))
      : !s && !r && (Ep = 0));
}
function rumble(i, t) {
  if (!VIB.on) return;
  try {
    Input2.mode === "touch" && navigator.vibrate && navigator.vibrate(Math.min(60, i * t * 0.6));
    let e = [...navigator.getGamepads()].find((n) => n && n.vibrationActuator);
    e && Input2.mode === "pad" && e.vibrationActuator.playEffect("dual-rumble", { duration: i, strongMagnitude: t, weakMagnitude: t * 0.7 });
  } catch {}
}
