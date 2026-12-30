var STAGES = { iso: stageIso, susuki: stageSusuki, kumo: stageKumo, yuki: stageYuki, yama: stageYama, higan: stageHigan },
  lT = (i) => new Color(i),
  CALM = {
    higan: { uTop: "#3a5aa8", uMid: "#f0a89c", uLow: "#ffe8b8", uCl: "#ffd8c8", uCl2: "#a88cb8", uGk: 1.2, uCk: 0.55, uStar: 0.2, sun: "#ffe8c8", sunI: 3, hi: 1.8 },
    yama: {
      uTop: "#4a5cb0",
      uMid: "#f0a478",
      uLow: "#ffe2a0",
      uCl: "#ffe4c0",
      uCl2: "#c88a9c",
      uGk: 1.2,
      uCk: 0.6,
      uStar: 0,
      sun: "#ffd8a0",
      sunI: 3,
      hi: 1.6,
    },
    yuki: {
      uTop: "#3a4aa0",
      uMid: "#d08cb8",
      uLow: "#ffdcb0",
      uCl: "#ffdccc",
      uCl2: "#9a80c0",
      uGk: 0.9,
      uCk: 0.45,
      uStar: 0.4,
      sun: "#ffe8cc",
      sunI: 2.9,
      hi: 1.75,
    },
    iso: {
      uTop: "#3a3a78",
      uMid: "#e8788a",
      uLow: "#ffd08a",
      uCl: "#ffd0a4",
      uCl2: "#8a4a7a",
      uGk: 1.25,
      uCk: 0.55,
      uStar: 0.8,
      sun: "#ffdcae",
      sunI: 2.9,
      hi: 1.7,
    },
    susuki: {
      uTop: "#0c1640",
      uMid: "#2c4a8e",
      uLow: "#8ea6de",
      uCl: "#b4c4f0",
      uCl2: "#34447e",
      uGk: 1.05,
      uCk: 0.3,
      uStar: 1.6,
      sun: "#e6eeff",
      sunI: 2.9,
      hi: 1.75,
    },
    kumo: {
      uTop: "#2c4a9c",
      uMid: "#c98cb4",
      uLow: "#ffd6a0",
      uCl: "#ffd8c4",
      uCl2: "#8a7ab8",
      uGk: 1.1,
      uCk: 0.55,
      uStar: 0.5,
      sun: "#ffe2ba",
      sunI: 2.9,
      hi: 1.75,
      fog: "#c79cb8",
      wa: 1,
    },
  },
  v2 = new Color(),
  Stage = class {
    constructor(t, e, n = 1) {
      ((this.id = t),
        (this.root = new Group()),
        e.add(this.root),
        (this.scene = e),
        Object.assign(this, STAGES[t](this.root, n)),
        (this.t = 0),
        (this.S.uNear.value = 9));
    }
    show(t) {
      if (((this.root.visible = t), t)) {
        k0.value = (CALM[this.id].wa || 0) * (this.cu || 0);
        let e = this.fog;
        ((this.scene.fog = new Fog(e[0], e[1], e[2])), (this.scene.background = null));
      }
    }
    calm(t) {
      if (t === (this.cu || 0)) return;
      let e = this.sky,
        n = CALM[this.id];
      if (!this.c0) {
        this.c0 = { sun: this.L.color.clone(), sunI: this.L.intensity, hi: this.H.intensity, fog: lT(this.fog[0]) };
        for (let r in n) e[r] && (this.c0[r] = e[r].value.isColor ? e[r].value.clone() : e[r].value);
      }
      let s = this.c0;
      ((this.cu = t), (k0.value = (n.wa || 0) * t));
      for (let r in n) e[r] && (e[r].value.isColor ? e[r].value.copy(s[r]).lerp(v2.set(n[r]), t) : (e[r].value = s[r] + (n[r] - s[r]) * t));
      (this.L.color.copy(s.sun).lerp(v2.set(n.sun), t),
        (this.L.intensity = s.sunI + (n.sunI - s.sunI) * t),
        (this.H.intensity = s.hi + (n.hi - s.hi) * t),
        n.fog && this.scene.fog && this.scene.fog.color.copy(s.fog).lerp(v2.set(n.fog), t));
    }
    tick(t, e) {
      ((this.t += t), (this.sky.uT.value = this.t), this.update(t, this.t, e));
    }
  };
