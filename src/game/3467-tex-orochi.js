/* 八岐大蛇の絵。うろこは苔むした深い緑、腹は血のような赤。とさかの色が、首ごとにちがう */
var OR_COL = ["#ffc93c", "#ff4a3c", "#3cb8ff", "#b06aff", "#5ae08a", "#ffb0d0", "#ff8a2c", "#e8f0ff"],
  orBodyTex = () => {
    let [c, g] = Rw(1024, 512),
      W = 1024,
      H = 512,
      ramp = [
        [0, "#12302c"],
        [0.2, "#1c4a3c"],
        [0.42, "#2c7050"],
        [0.6, "#5a9c58"],
        [0.74, "#a8b85c"],
        [1, "#c8c070"],
      ],
      sy = H / 8,
      sx = W / 16;
    g.fillStyle = "#1c4a3c";
    g.fillRect(0, 0, W, H);
    for (let l = 8; l >= -2; l--)
      for (let k = -1; k <= 16; k++) {
        let x = (k + (((l % 2) + 2) % 2 ? 0.5 : 0)) * sx,
          f = abs(x / W - 0.5) * 2;
        if (f > 0.82) continue;
        let m = (((l * 7 + k * 5) % 5) + 5) % 5;
        Zm(g, x, l * sy, sx * 1.08, sy * 1.95, mixHex(Km(ramp, f), m > 3 ? "#8cb04c" : "#0c2028", m > 3 ? 0.35 : m * 0.05), { dk: "#071a1c", hi: "rgba(210,255,190,0.6)" });
      }
    // 腹板: 赤くただれた蛇腹
    for (let l = 4; l >= -1; l--)
      for (let x0 of [0, W]) {
        let y = (l * H) / 4,
          h = (H / 4) * 1.12,
          p = W * 0.132;
        g.beginPath();
        g.moveTo(x0 - p * 1.02, y);
        g.quadraticCurveTo(x0 - p * 1.12, y + h * 0.7, x0 - p * 0.86, y + h * 0.92);
        g.quadraticCurveTo(x0, y + h * 1.12, x0 + p * 0.86, y + h * 0.92);
        g.quadraticCurveTo(x0 + p * 1.12, y + h * 0.7, x0 + p * 1.02, y);
        g.closePath();
        g.fillStyle = lgrad(g, 0, y + h * 0.1, 0, y + h, 0, "#7c1c24", 0.4, "#c83c30", 0.85, "#f07848", 1, "#ffb070");
        g.fill();
        line(g, "#4c0c1c", 4);
      }
    return Pw(c);
  };
function orochiTex() {
  let glow = (g, w, h, x, y, r, c) => {
    let G = g.createRadialGradient(x, y, 1, x, y, r);
    G.addColorStop(0, c);
    G.addColorStop(1, c.slice(0, 7) + "00");
    g.fillStyle = G;
    g.fillRect(-6, -6, w + 12, h + 12);
  };
  let t = new Atlas(2048),
    R = rng(83),
    o = {
      map: null,
      body: orBodyTex(),
      // 頭: 展開図は横が一周(0.25 が上、0.75 が下)、縦が後ろ→鼻先
      skull: t.add(600, 600, (g, w, h) => {
        fillAll(g, w, h, lgrad(g, 0, 0, w, 0, 0, "#7cac58", 0.06, "#3c8454", 0.16, "#1c5040", 0.25, "#103830", 0.34, "#1c5040", 0.44, "#3c8454", 0.5, "#7cac58", 0.54, "#e07c4c", 0.75, "#c04434", 0.96, "#e07c4c", 1, "#7cac58"));
        for (let l = 15; l >= -1; l--)
          for (let k = 0; k < 14; k++) {
            let x = ((k + (l % 2 ? 0.5 : 0)) / 14) * w * 0.52,
              y = (l / 15) * h * 0.86,
              s = 1 - (l / 15) * 0.35;
            Zm(g, x, y, (w / 27) * 1.05, h * 0.095 * s, mixHex(["#1c5444", "#2c6c4c", "#184438"][(k + l * 2) % 3 | 0], "#8cb85c", R() * 0.25), { dk: "#08201c", hi: "rgba(220,255,180,0.5)", o: 2 });
          }
        // 頭のまん中の、金のすじ
        taper(g, [[w * 0.25, h * 0.1], [w * 0.25, h * 0.5], [w * 0.25, h * 0.86]], (v) => 26 * sin(v * PI) + 4, "#d8b04cc0");
        streaksV(g, R, w, h, 40, "#0c201820", 160, 3);
      }),
      jaw: t.add(300, 300, (g, w, h) => {
        fillAll(g, w, h, lgrad(g, 0, 0, w, 0, 0, "#8c2434", 0.5, "#8c2434", 0.56, "#e0805c", 0.75, "#c84838", 0.94, "#e0805c", 1, "#8c2434"));
        for (let k = 0; k < 12; k++) {
          let y = (k / 12) * h;
          g.beginPath();
          g.moveTo(w * 0.56, y);
          g.quadraticCurveTo(w * 0.75, y + 16, w * 0.94, y);
          line(g, "#6c1424a0", 4);
        }
      }),
      eye: t.add(200, 150, (g, w, h) => {
        fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#c8101c", 0.5, "#ff4a2c", 1, "#ff9a3c"));
        glow(g, w, h, w / 2, h * 0.55, w * 0.3, "#ffd860ff");
        g.fillStyle = "#28040c";
        g.beginPath();
        g.ellipse(w / 2, h / 2, w * 0.045, h * 0.42, 0, 0, 7);
        g.fill();
        g.fillStyle = "#fffbe8";
        g.beginPath();
        g.ellipse(w * 0.41, h * 0.3, 12, 9, 0, 0, 7);
        g.fill();
      }),
      scale: t.ramp(0, "#12342c", 0.5, "#2c6c4c", 1, "#8cb85c"),
      gold: goldTex(t),
      horn: t.add(120, 260, (g, w, h) => {
        fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#4c2c2c", 0.4, "#a87c54", 1, "#fff0c8"));
        for (let k = 0; k < 11; k++) {
          g.beginPath();
          g.moveTo(0, h * (0.05 + k * 0.08));
          g.quadraticCurveTo(w / 2, h * (0.05 + k * 0.08) + 9, w, h * (0.05 + k * 0.08));
          line(g, "#3c1c2080", 4);
        }
      }),
      tooth: t.ramp(0, "#f0d8b0", 0.5, "#fff8e8", 1, "#ffffff"),
      mouth: t.ramp(0, "#4c0820", 0.6, "#8c1c34", 1, "#d8485c"),
      tongue: t.ramp(0, "#7c0c28", 0.5, "#d42444", 1, "#ff6a7c"),
      dark: t.ramp(0, "#08060c", 1, "#241c2c"),
      moss: t.add(200, 200, (g, w, h) => {
        fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#8cac48", 0.5, "#4c8040", 1, "#244c34"));
        specks(g, R, w, h, 420, "#c0d86890", 2, 7);
        for (let k = 0; k < 60; k++) { let x = R() * w, y = R() * h; taper(g, [[x, y], [x + 6, y - 16 - R() * 16]], 5, k % 2 ? "#cce47c90" : "#1c442c90"); }
        specks(g, R, w, h, 260, "#1c402c80", 2, 6);
      }),
      bark: t.add(140, 300, (g, w, h) => {
        fillAll(g, w, h, lgrad(g, 0, 0, w, 0, 0, "#3c2028", 0.5, "#8c5444", 1, "#4c2830"));
        streaksV(g, R, w, h, 60, "#24101880", 200, 4);
      }),
      sugi: t.add(200, 260, (g, w, h) => {
        fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#5c9c50", 0.6, "#2c6444", 1, "#143c38"));
        for (let k = 0; k < 120; k++) {
          let x = R() * w,
            y = R() * h;
          taper(g, [[x, y], [x + (R() - 0.5) * 10, y + 34 + R() * 26]], (v) => 7 * (1 - v), k % 3 ? "#8cc05c90" : "#0c302c90");
        }
      }),
      rock: t.add(200, 200, (g, w, h) => {
        fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#8c8c84", 1, "#3c4454"));
        specks(g, R, w, h, 260, "#c8c8b050", 2, 8);
        specks(g, R, w, h, 200, "#242c3c60", 2, 8);
      }),
      // とさか: 根もとが濃く、先がその首の色
      fin: OR_COL.map((c) =>
        t.add(130, 260, (g, w, h) => {
          fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, mixHex(c, "#0c1c28", 0.72), 0.45, mixHex(c, "#2c1c3c", 0.22), 0.85, c, 1, mixHex(c, "#ffffff", 0.6)));
          for (let k = 0; k < 6; k++) taper(g, [[w * (0.1 + k * 0.16), 0], [w * (0.3 + k * 0.08), h * 0.9]], (v) => 6 * (1 - v * 0.6), k % 2 ? "#ffffff30" : "#0c081c40");
        }),
      ),
    };
  // 酒樽のこも(わら)と、ふた
  o.komo = t.add(520, 260, (g, w, h) => {
    fillAll(g, w, h, lgrad(g, 0, 0, 0, h, 0, "#f0dca4", 0.5, "#e0c07c", 1, "#a88050"));
    streaksV(g, R, w, h, 200, "#8c643c50", 90, 3);
    streaksV(g, R, w, h, 120, "#fff4d080", 70, 3);
    for (let y of [0.12, 0.88]) {
      g.fillStyle = "#c8283c";
      g.fillRect(0, h * y - 11, w, 22);
      for (let k = 0; k < 40; k++) taper(g, [[(k / 40) * w, h * y - 11], [(k / 40) * w + 14, h * y + 11]], 5, "#ffd0a0a0");
    }
    for (let q of [0.25, 0.75]) {
      g.fillStyle = "#fff8e8";
      g.beginPath();
      g.ellipse(w * q, h / 2, h * 0.17, h * 0.33, 0, 0, 7);
      g.fill();
      line(g, "#c8283c", 9);
      g.fillStyle = "#28141c";
      g.font = `900 ${h * 0.48}px "KB Mincho",serif`;
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.save();
      g.translate(w * q, h * 0.52);
      g.scale(0.5, 1);
      g.fillText("酒", 0, 0);
      g.restore();
    }
  });
  o.rope = ropeTex(t, R);
  o.wood = woodTex(t, R, "#c89058", { hi: "#ffdca0", dk: "#6c3c28" });
  o.sake = t.ramp(0, "#fff8ec", 1, "#e8d0b8");
  o.doku = t.ramp(0, "#4c1c7c", 0.5, "#9c40c8", 1, "#e0a0ff");
  o.map = t.texture();
  return o;
}
