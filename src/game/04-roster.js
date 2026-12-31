var BOSSES = { ushi: USHI, musha: MUSHA, ryu: RYU, kyubi: KYUBI, tengu: TENGU, tanuki: TANUKI, kappa: KAPPA, gasha: GASHA, jorou: JOROU, shuten: SHUTEN, karakuri: KARAKURI, orochi: OROCHI, hoo: HOO, fura: FURA, kage: KAGE },
  /** 三番勝負の順 */
  ORDER = ["ushi", "musha", "ryu"],
  /** 番外。題字の札にはならぶが、三番勝負には入らない */
  EXTRA = ["kyubi", "tengu", "tanuki", "kappa", "gasha", "jorou", "shuten", "karakuri", "orochi", "hoo", "fura"],
  /** かくし相手。ほかの十四体に勝つと出てくる */
  HIDDEN = "kage";
var TAU = Math.PI * 2,
  { sign: sign, floor: floor, pow: pow } = Math,
  clamp = (i, t = 0, e = 1) => (i < t ? t : i > e ? e : i),
  lerp = (i, t, e) => i + (t - i) * e,
  smooth = (i) => ((i = clamp(i)), i * i * (3 - 2 * i)),
  rng = (i) => {
    let t = i | 0;
    return () => {
      t = (t + 1831565813) | 0;
      let e = Math.imul(t ^ (t >>> 15), t | 1);
      return ((e ^= e + Math.imul(e ^ (e >>> 7), e | 61)), ((e ^ (e >>> 14)) >>> 0) / 4294967296);
    };
  };
