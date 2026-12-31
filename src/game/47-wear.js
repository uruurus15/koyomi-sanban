/* 着物: こよみの色を着がえる。もとの絵を取っておき、赤い布・白い布・毛の色を塗りかえる。
   相手に勝つと、ひとつずつふえる。 */
var WEAR = {
    beni: { name: "紅", c: ["#e8344a", "#ffffff", "#f0802c"] },
    ai: { name: "藍", of: "ushi", red: [222, 0.92, 0.86], c: ["#2c58c8", "#ffffff", "#f0802c"] },
    fuji: { name: "藤", of: "musha", red: [268, 0.62, 1.12], c: ["#9468d8", "#ffffff", "#f0802c"] },
    yama: { name: "山吹", of: "ryu", red: [41, 1, 1.02], c: ["#f0a81c", "#ffffff", "#f0802c"] },
    sakura: { name: "桜", of: "kyubi", red: [338, 0.86, 1.36], c: ["#ff9cc0", "#ffffff", "#f0802c"] },
    moegi: { name: "萌黄", of: "tengu", red: [152, 0.62, 0.8], c: ["#2c9468", "#ffffff", "#f0802c"] },
    kuchiba: { name: "朽葉", of: "tanuki", red: [29, 0.74, 0.86], white: [188, 0.46, 0.4], c: ["#b87434", "#1c5a6c", "#f0802c"] },
    yanagi: { name: "柳", of: "kappa", red: [92, 0.6, 0.92], white: [338, 0.2, 1], c: ["#7cb83c", "#ffc8dc", "#f0802c"] },
    kuro: { name: "黒紅", of: "gasha", white: [262, 0.16, 0.24], c: ["#c81c3c", "#38304a", "#f0802c"] },
    asagi: { name: "浅葱", of: "jorou", red: [186, 0.78, 1.02], c: ["#18a0b0", "#ffffff", "#f0802c"] },
    yozakura: { name: "夜桜", of: "shuten", red: [336, 0.84, 1.3], white: [246, 0.42, 0.42], c: ["#ff9cc0", "#38387c", "#f0802c"] },
    akane: { name: "茜", of: "karakuri", red: [14, 1, 1.0], white: [208, 0.5, 0.5], c: ["#f0602c", "#4a6ca4", "#f0802c"] },
    orochi: { name: "翡翠", of: "orochi", red: [166, 0.86, 0.62], white: [46, 0.5, 0.98], c: ["#0c7c60", "#f8e8b0", "#f0802c"] },
    homura: { name: "焔", of: "hoo", red: [24, 1, 1.16], white: [348, 0.62, 0.44], c: ["#ff8a1c", "#8c2440", "#f0802c"] },
    kinun: { name: "金雲", of: "fura", red: [43, 0.94, 1.36], white: [258, 0.44, 0.46], c: ["#f4c43c", "#4a3c88", "#f0802c"] },
    byakko: { name: "白狐", tour: 1, hair: [36, 0.3, 1], c: ["#e8344a", "#ffffff", "#fff0dc"] },
    hiyori: { name: "日和", day: 7, red: [203, 0.72, 1.42], white: [48, 0.72, 1], c: ["#6cb8f0", "#fff0b0", "#f0802c"] },
    kinran: { name: "金襴", way: 8, red: [352, 0.95, 0.62], white: [44, 0.86, 0.9], c: ["#a01c34", "#f4c04c", "#f0802c"] },
    sumi: { name: "墨染", feat: 10, red: [262, 0.13, 0.36], c: ["#3a3446", "#ffffff", "#f0802c"] },
    tama: { name: "玉虫", feat: 20, red: [168, 0.95, 0.66], white: [288, 0.42, 0.62], c: ["#0c8c78", "#a058b8", "#f0802c"] },
    hago: { name: "羽衣", feat: 30, red: [44, 0.72, 1.5], hair: [36, 0.3, 1], c: ["#f4d88c", "#ffffff", "#fff0dc"] },
    kage: { name: "影", of: "kage", all: 1, c: ["#4038a8", "#28243c", "#c8c4e0"] },
  },
  wearFn = (w) => (r, g, b) => {
    if (w.all) return kgShade(r, g, b);
    let [h, s, l] = kgHue(r, g, b),
      c = max(r, g, b) - min(r, g, b);
    if (w.red && c > 0.16 && (h < 11 || h > 332)) {
      let [H, S, L] = w.red;
      return kgRgb(H, clamp(s * S), clamp(l * L, 0, 0.93));
    }
    if (w.white && (c < 0.07 || (h > 190 && h < 300 && l > 0.6)) && l > 0.42) {
      let [H, S, L] = w.white;
      return kgRgb(H, S, 0.04 + L * l * l);
    }
    if (w.hair && h >= 11 && h < 40 && c > 0.12) {
      // 橙の毛 → 白銀。影は、うすい桃色をのこす
      let k = smooth((l - 0.12) / 0.5);
      return kgRgb(lerp(338, 392, k), lerp(0.22, 0.5, k), lerp(0.2, 0.93, k ** 0.7) + 0.05 * (l - 0.5));
    }
    return [r, g, b];
  },
  wearNow = "beni",
  wearOrig = null;
/** 影の色(st)と、ふちの色(lc)も、布に合わせる */
function putOn(H, id) {
  let w = WEAR[id] || WEAR.beni;
  if (wearNow === id || (!wearOrig && w === WEAR.beni)) return;
  wearNow = id;
  UI.face.dataset.w = id;
  let T = [H.T0.map, H.T0.tmap];
  if (!wearOrig) {
    wearOrig = { t: T.map((t) => t.image.getContext("2d").getImageData(0, 0, t.image.width, t.image.height)), g: [] };
    let seen = new Set();
    H.root.traverse((o) => {
      let A = o.geometry && o.geometry.attributes;
      if (!A || !A.lc || !A.st || seen.has(o.geometry) || !o.userData.ink) return;
      if (o.material.map && !T.includes(o.material.map)) return;
      seen.add(o.geometry);
      wearOrig.g.push([A, A.lc.array.slice(), A.st.array.slice()]);
    });
  }
  let plain = w === WEAR.beni,
    f = wearFn(w);
  T.forEach((t, i) => {
    t.image.getContext("2d").putImageData(wearOrig.t[i], 0, 0);
    plain ? (t.needsUpdate = !0) : kgPaint(t, f);
  });
  let lc = new Color();
  for (let [A, L, S] of wearOrig.g) {
    A.lc.array.set(L);
    A.st.array.set(S);
    if (!plain) {
      let n = A.lc.count,
        a = A.lc.array,
        s = A.st.array;
      for (let i = 0; i < n * 3; i += 3) {
        lc.setRGB(a[i], a[i + 1], a[i + 2]);
        let red = abs(s[i] - p5.red[0]) + abs(s[i + 1] - p5.red[1]) + abs(s[i + 2] - p5.red[2]) < 0.02,
          hair = abs(s[i] - p5.hair[0]) + abs(s[i + 1] - p5.hair[1]) < 0.02;
        if (w.all) {
          let q = (s[i] + s[i + 1] + s[i + 2]) / 3;
          a[i] = 0.045;
          a[i + 1] = 0.03;
          a[i + 2] = 0.11;
          s[i] = q * 0.86;
          s[i + 1] = q * 0.82;
          s[i + 2] = min(1, q * 1.3);
        } else if (red && w.red) {
          let q = kgRgb(w.red[0], 0.55, 0.13);
          lc.setRGB(...q, "srgb").toArray(a, i);
          let m = kgRgb(w.red[0] + (w.red[0] > 180 ? 12 : -14), 0.36, 0.56);
          s[i] = m[0];
          s[i + 1] = m[1];
          s[i + 2] = m[2];
        } else if (hair && w.hair) {
          s[i] = 0.78;
          s[i + 1] = 0.7;
          s[i + 2] = 0.84;
        }
      }
    }
    A.lc.needsUpdate = A.st.needsUpdate = !0;
  }
}
