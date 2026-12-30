/* 鳳凰の紙(羽根・尾の目玉・くちばし・卵) */
function hooTex() {
  let t = new Atlas(2048),
    R = rng(131),
    glow = (g, w, h, x, y, r, c) => {
      let G = g.createRadialGradient(x, y, 1, x, y, r);
      G.addColorStop(0, c);
      G.addColorStop(1, c.slice(0, 7) + "00");
      g.fillStyle = G;
      g.fillRect(0, 0, w, h);
    },
    // 羽根: 上がつけ根。先へ向かって色がかわり、ふちが明るい
    quill = (cs, edge, dk, eye) => (g, w, h) => {
      fillAll(g, w, h, lgrad(g, 0, 0, 0, h, ...cs));
      g.fillStyle = lgrad(g, 0, 0, w, 0, 0, edge + "d0", 0.2, edge + "00", 0.8, edge + "00", 1, edge + "d0");
      g.fillRect(0, h * 0.2, w, h);
      let A = [],
        B = [];
      for (let k = 0; k < 40; k++) {
        let y = (k / 40) * h * 1.06 - 8;
        for (let s of [-1, 1]) (k % 3 ? A : B).push([w / 2, y, w / 2 + s * w * 0.28, y + 10, w / 2 + s * w * 0.56, y + 28 + (k % 5) * 2, 2.8]);
      }
      strokes(g, dk + "50", A);
      strokes(g, edge + "70", B);
      if (eye) {
        for (let [r, c] of [[0.36, "#fff0a0"], [0.31, "#18a094"], [0.22, "#123c7c"], [0.12, "#0a1238"]]) {
          g.fillStyle = c;
          g.beginPath();
          g.ellipse(w / 2, h * eye, w * r, w * r * 1.35, 0, 0, 7);
          g.fill();
        }
        g.fillStyle = "#b8fff0";
        g.beginPath();
        g.ellipse(w * 0.44, h * eye - w * 0.14, w * 0.05, w * 0.07, 0, 0, 7);
        g.fill();
      }
      g.beginPath();
      g.moveTo(w / 2, -4);
      g.lineTo(w / 2, h * 0.94);
      line(g, dk, 7);
      g.beginPath();
      g.moveTo(w / 2, -4);
      g.lineTo(w / 2, h * 0.9);
      line(g, "#fff4c0", 3);
    },
    i = {
      T: t,
      map: null,
      // 風切り: 深い赤 → 朱 → 金
      pri: t.add(120, 480, quill([0, "#7c1030", 0.35, "#c8202c", 0.7, "#ff7420", 1, "#ffd84c"], "#ffc850", "#4c0820")),
      sec: t.add(120, 400, quill([0, "#8c1430", 0.45, "#d82c28", 0.8, "#ff8c24", 1, "#ffe068"], "#ffd060", "#50081c")),
      // 雨おおい: 青緑をさす
      cov: t.add(110, 240, quill([0, "#b41c2c", 0.5, "#f05420", 0.85, "#ffb038", 1, "#fff0a0"], "#ffe080", "#5c0c1c")),
      cov2: t.add(100, 180, quill([0, "#0c5c74", 0.5, "#14988c", 0.85, "#50d8a4", 1, "#f0ffb0"], "#c8ffc8", "#04283c")),
      red: t.add(110, 220, quill([0, "#7c102c", 0.5, "#c4202c", 0.85, "#f05820", 1, "#ffb040"], "#ff9c40", "#48081c")),
      ora: t.add(110, 220, quill([0, "#c02c20", 0.5, "#f46c1c", 0.85, "#ffb030", 1, "#fff090"], "#ffe07c", "#641418")),
      gol: t.add(110, 220, quill([0, "#e0701c", 0.5, "#ffb42c", 0.85, "#ffe068", 1, "#fffbd0"], "#fff8c0", "#7c3014")),
      // 尾羽: ながい軸の先に、目玉
      tail: t.add(200, 1100, (g, w, h) => {
        fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#8c1430", 0.3, "#d83024", 0.55, "#ff8420", 0.75, "#ffc83c", 0.9, "#ff7c20", 1, "#e02c24"));
        for (let k = 0; k < 130; k++)
          for (let s of [-1, 1]) {
            let y = (k / 130) * h * 1.02 - 10;
            taper(g, [[w / 2, y], [w / 2 + s * w * 0.3, y + 14], [w / 2 + s * w * 0.55, y + 44]], 6, ["#7c102880", "#fff09c70", "#ffb84060"][k % 3]);
          }
        for (let [r, c] of [[0.44, "#fff4b0"], [0.4, "#0c6c6c"], [0.34, "#1cb09c"], [0.25, "#143c94"], [0.14, "#0a1038"]]) {
          g.fillStyle = c;
          g.beginPath();
          g.ellipse(w / 2, h * 0.8, w * r, w * r * 1.5, 0, 0, 7);
          g.fill();
        }
        g.fillStyle = "#c8fff0";
        g.beginPath();
        g.ellipse(w * 0.42, h * 0.775, w * 0.055, w * 0.09, 0, 0, 7);
        g.fill();
        g.beginPath();
        g.moveTo(w / 2, 0);
        g.lineTo(w / 2, h * 0.73);
        line(g, "#5c0c1c", 12);
        g.beginPath();
        g.moveTo(w / 2, 0);
        g.lineTo(w / 2, h * 0.73);
        line(g, "#fff0b0", 5);
      }),
      // 胴: うろこのように重なる小羽
      body: t.add(420, 420, (g, w, h) => {
        fillAll(g, w, h, "#a81c2c");
        for (let l = -1; l < 13; l++)
          for (let k = -1; k < 12; k++) {
            let q = l / 12,
              x = (k + (l % 2 ? 0.5 : 0)) * (w / 10),
              y = h - (l + 1) * (h / 12);
            Zm(g, x, y, w / 9, h / 7.6, mixHex(mixHex("#ffb030", "#e84820", clamp(q * 1.8)), "#a81830", clamp(q * 1.8 - 0.8)), { dk: "#5c0c1c", hi: "rgba(255,240,170,0.7)", o: 2.4 });
          }
      }),
      face: t.add(200, 200, (g, w, h) => {
        fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#d8242c", 0.5, "#ff6a24", 1, "#ffc040"));
        streaksV(g, R, w, h, 60, "#7c102860", 50, 4);
        streaksV(g, R, w, h, 40, "#ffe48c80", 40, 3);
      }),
      beak: t.add(160, 200, (g, w, h) => {
        fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#c87820", 0.4, "#ffc440", 0.8, "#fff0a8", 1, "#5c2c20"));
        streaksV(g, R, w, h, 24, "#7c401840", 90, 4);
      }),
      eye: t.add(200, 170, (g, w, h) => {
        fillAll(g, w, h, "#ffb01c");
        glow(g, w, h, w / 2, h / 2, w * 0.42, "#fff490ff");
        g.beginPath();
        g.ellipse(w / 2, h / 2, w * 0.36, h * 0.4, 0, 0, 7);
        line(g, "#c83c14", 9);
        g.fillStyle = "#1c0814";
        g.beginPath();
        g.ellipse(w / 2, h / 2, w * 0.14, h * 0.17, 0, 0, 7);
        g.fill();
        g.fillStyle = "#ffffff";
        g.beginPath();
        g.ellipse(w * 0.43, h * 0.38, 12, 11, 0, 0, 7);
        g.fill();
      }),
      gold: goldTex(t),
      leg: t.add(140, 260, (g, w, h) => {
        fillAll(g, w, h, lgrad(g, 0, 0, w, 0, 0, "#b05c18", 0.5, "#ffc848", 1, "#c87420"));
        for (let k = 0; k < 13; k++) {
          let y = (k / 13) * h;
          g.beginPath();
          g.moveTo(0, y);
          g.quadraticCurveTo(w / 2, y + 15, w, y);
          line(g, "#6c2c14b0", 5);
        }
      }),
      claw: t.ramp(0, "#1c1020", 0.6, "#5c3440", 1, "#c89c8c"),
      mouth: t.ramp(0, "#4c0820", 0.6, "#9c1c30", 1, "#ec5058"),
      dark: t.ramp(0, "#0c0610", 1, "#2c1420"),
      teal: t.ramp(0, "#0c4c60", 0.5, "#18a090", 1, "#b0ffd0"),
      fire: t.ramp(0, "#ff5a14", 0.5, "#ffb42c", 1, "#fffbd0"),
      ash: t.add(300, 300, (g, w, h) => {
        fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#8c8088", 0.5, "#5c505c", 1, "#2c2430"));
        specks(g, R, w, h, 500, "#c8bcc080", 2, 8);
        specks(g, R, w, h, 400, "#1c141c90", 2, 9);
        for (let k = 0; k < 9; k++) { cracks(g, R, R() * w, R() * h, R() * 6, 90, 5, "#ff7a1c", "#ffe06080"); }
      }),
    };
  // 卵: 灰のからに、火のひび。ひびは三だんかいで深くなる
  i.egg = [0, 1, 2].map((q) =>
    t.add(420, 420, (g, w, h) => {
      let r = rng(77);
      fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#7c6470", 0.45, "#5c4450", 0.8, "#8c3420", 1, "#ff7a24"));
      for (let k = 0; k < 220; k++) { g.fillStyle = ["#a88c9030", "#2c1c2840", "#c8a49c28"][k % 3]; g.beginPath(); g.ellipse(r() * w, r() * h, 8 + r() * 26, 5 + r() * 14, r() * 3, 0, 7); g.fill(); }
      for (let k = 0; k < 7; k++) { // 火の紋
        let x = (k + 0.5) * (w / 7);
        taper(g, [[x, h * 0.98], [x + 12, h * 0.8], [x - 8, h * 0.64], [x + 6, h * 0.5]], (v) => 18 * (1 - v), "#ffb84470");
      }
      for (let k = 0; k < 5 + q * 7; k++) {
        let x = r() * w,
          y = r() * h,
          a = r() * 6,
          l = 90 + q * 60;
        cracks(g, r, x, y, a, l, 12 + q * 7, "#ff5a14", "#ff5a1460");
      }
      r = rng(77);
      for (let k = 0; k < 660; k++) r();
      for (let k = 0; k < 26 * (q + 1); k++) glow(g, w, h, R() * w, R() * h, 14 + R() * 22, "#ffd040a0");
    }),
  );
  i.map = t.texture();
  return i;
}
