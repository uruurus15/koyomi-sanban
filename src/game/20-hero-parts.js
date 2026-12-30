function $x() {
  let i = new Atlas(2048),
    {
      hair: t,
      hairD: e,
      hairDD: n,
      hairL: s,
      cream: r,
      creamD: o,
      red: a,
      redL: u,
      redD: l,
      redDD: c,
      gold: h,
      goldD: f,
      obi: p,
      obiL: d,
      obiD: v,
      white: m,
      whiteD: g,
      whiteDD: _,
    } = rt,
    b = { A: i };
  ((b.bang = Ku(i, [0, "#ffb45c", 0.34, "#ffa64a", 0.55, t, 0.8, "#f28a34", 1, e], { sd: 2 })),
    (b.back = Ku(i, [0, "#ffb65e", 0.24, t, 0.6, "#f79238", 0.76, s, 0.9, "#ffdfa6", 1, r], { cel: 0.3, d: "rgba(176,80,30,0.36)" })),
    (b.under = Ku(i, [0, n, 0.5, "#cc5c22", 0.76, "#ec8a3a", 0.92, s, 1, r], { side: 0.5, sd: 3 })),
    (b.lock = Ku(i, [0, "#ffae54", 0.4, t, 1, "#e87a30"], { sd: 4 })),
    (b.tuft = Ku(i, [0, e, 0.22, t, 0.5, s, 0.8, "#ffe6bc", 1, r])),
    (b.furC = UM(i, "#f0cfa6", "#ffeed2", "#fffdf6", "#cf935f")));
  let S = new Atlas(1024),
    M = rng(5);
  ((b.tail = S.add(980, 1e3, (E, w, T) => {
    fillAll(E, w, T, lgrad(E, 0, 0, 0, T, 0, "#a8441a", 0.12, "#cf6622", 0.27, "#ec8430", 0.42, t, 0.56, "#ffad50", 0.64, "#ffbb66", 1, "#ffbb66"));
    let R = (L, I, N, D, B, H, W) => {
      for (let Q = 0; Q < L; Q++) {
        let V = M() * (w + 40) - 20,
          Y = mix(I, N, M()) * T,
          st = mix(B, H, M() * M()),
          bt = (M() - 0.5) * st * 0.34,
          vt = (M() - 0.5) * st * 0.2;
        strokes(E, D[(M() * D.length) | 0], [[V, Y, V + bt * 0.5 + vt, Y + st * 0.55, V + bt, Y + st, W * (0.5 + M())]]);
      }
    };
    R(54, -0.05, 0.3, ["rgba(255,200,118,0.2)", "rgba(186,78,24,0.13)", "rgba(255,206,128,0.18)"], 90, 210, 40);
    for (let L = 0; L < 46; L++) {
      let I = ((L + M()) / 46) * w,
        N = mix(0.48, 0.502, M()) * T,
        D = mix(12, 26, M()),
        B = (M() - 0.5) * 5;
      strokes(E, L % 5 < 3 ? "rgba(176,72,18,0.27)" : "rgba(255,218,146,0.42)", [[I, N, I + B * 0.4, N + D * 0.5, I + B, N + D, 5 + M() * M() * 13]]);
    }
    let C = (L, I, N, D, B, H, W) => {
      ((E.fillStyle = B), E.beginPath());
      for (let Q = 0; Q < N; Q++)
        for (let V = 0; V < D; V++) {
          let Y = ((V + 0.5 + (Q % 2) * 0.5 + (M() - 0.5) * 0.5) / D) * w,
            st = mix(L, I, (Q + 0.5 + (M() - 0.5) * 0.5) / N) * T,
            bt = 1 + ((M() * 2.4) | 0),
            vt = M() < 0.5 ? -1 : 1;
          for (let ot = 0; ot < bt; ot++) {
            let Z = W * (1 - ot * 0.24) * (0.8 + M() * 0.5),
              j = Y + vt * ot * 21,
              lt = st - ot * 16;
            Cm(E, j, lt, j + vt * Z * 0.2, lt + Z * 0.5, j + vt * Z * 0.1, lt + Z, H * (1 - ot * 0.2));
          }
        }
      E.fill();
    };
    (C(0.03, 0.37, 5, 6, "rgba(146,52,14,0.44)", 9, 50), C(0.06, 0.36, 3, 5, "rgba(255,226,160,0.46)", 8, 46));
    let P = T * 0.635;
    ((E.fillStyle = lgrad(E, 0, P - T * 0.1, 0, T, 0, "#ffd9a0", 0.24, "#ffe9c8", 0.5, r, 1, "#fffdf8")),
      E.beginPath(),
      E.moveTo(-9, T + 9),
      E.lineTo(-9, P));
    let z = 13;
    for (let L = 0; L < z; L++) {
      let I = mix(-9, w + 9, L / z),
        N = mix(-9, w + 9, (L + 1) / z),
        D = mix(I, N, 0.35 + M() * 0.3),
        B = T * (0.05 + M() * 0.07);
      (E.quadraticCurveTo(mix(I, D, 0.7), P - B * 0.3, D, P - B), E.quadraticCurveTo(mix(D, N, 0.3), P - B * 0.3, N, P + (M() - 0.4) * T * 0.03));
    }
    (E.lineTo(w + 9, T + 9),
      E.fill(),
      R(34, 0.62, 0.92, ["rgba(255,255,255,0.55)", "rgba(244,212,168,0.24)"], 120, 260, 24),
      C(0.74, 0.92, 2, 5, "rgba(206,150,104,0.5)", 8, 60));
  })),
    (b.tmap = S.texture()));
  let y = (E, w, T, R) => {
    (fillAll(E, w, T, lgrad(E, 0, 0, 0, T, 0, t, 0.55, t, 1, e)),
      (E.fillStyle = lgrad(E, 0, 0, 0, T * 0.42, 0, "#33110a", 1, rt.ear)),
      E.beginPath(),
      E.moveTo(-8, -8),
      E.lineTo(-8, T * 0.36));
    for (let [C, P] of [
      [0.14, 0.31],
      [0.26, 0.46],
      [0.4, 0.3],
      [0.52, 0.44],
      [0.64, 0.29],
      [0.78, 0.43],
      [0.9, 0.31],
    ])
      E.lineTo(C * w, P * T);
    (E.lineTo(w + 8, T * 0.37), E.lineTo(w + 8, -8), E.closePath(), E.fill(), (E.fillStyle = "rgba(140,60,26,0.5)"), E.beginPath());
    for (let [C, P] of [
      [0.26, 0.46],
      [0.52, 0.44],
      [0.78, 0.43],
    ])
      Cm(E, C * w, P * T - 14, C * w, P * T, C * w, P * T + 26, 3);
    (E.fill(),
      R
        ? ((E.fillStyle = lgrad(E, 0, T * 0.2, 0, T, 0, "#c8705c", 0.4, "#f6a48e", 0.85, "#ffd2bd")),
          E.beginPath(),
          E.moveTo(w * 0.19, T + 8),
          E.bezierCurveTo(w * 0.1, T * 0.62, w * 0.3, T * 0.34, w * 0.5, T * 0.17),
          E.bezierCurveTo(w * 0.7, T * 0.34, w * 0.9, T * 0.62, w * 0.81, T + 8),
          E.closePath(),
          E.fill(),
          line(E, "rgba(150,52,30,0.55)", 4),
          strokes(E, "rgba(190,84,70,0.5)", [
            [w * 0.5, T * 0.24, w * 0.44, T * 0.5, w * 0.42, T * 0.8, 7],
            [w * 0.56, T * 0.3, w * 0.62, T * 0.5, w * 0.62, T * 0.74, 5],
          ]))
        : strokes(E, "rgba(158,56,18,0.45)", [
            [w * 0.36, T * 0.5, w * 0.34, T * 0.75, w * 0.36, T, 3],
            [w * 0.64, T * 0.52, w * 0.66, T * 0.75, w * 0.62, T * 0.98, 3],
          ]));
  };
  ((b.earF = i.add(220, 320, (E, w, T) => y(E, w, T, 1))),
    (b.earB = i.add(220, 320, (E, w, T) => y(E, w, T, 0))),
    (b.pleat = i.add(210, 330, (E, w, T) => {
      (fillAll(E, w, T, lgrad(E, 0, 0, 0, T, 0, l, 0.12, u, 0.34, a, 1, "#c92438")),
        (E.fillStyle = "rgba(116,8,38,0.5)"),
        E.beginPath(),
        E.moveTo(-8, -8),
        E.lineTo(w * 0.1, -8),
        E.quadraticCurveTo(w * 0.17, T * 0.5, w * 0.29, T + 8),
        E.lineTo(-8, T + 8),
        E.closePath(),
        E.fill(),
        (E.fillStyle = lgrad(E, w * 0.8, 0, w, 0, 0, "rgba(116,8,38,0)", 1, "rgba(116,8,38,0.4)")),
        E.fillRect(w * 0.8, -8, w * 0.2 + 8, T + 16),
        strokes(E, "rgba(255,176,140,0.7)", [[w * 0.2, T * 0.1, w * 0.27, T * 0.5, w * 0.38, T * 0.8, 3.5]]),
        strokes(E, "rgba(116,8,38,0.4)", [[w * 0.6, T * 0.02, w * 0.62, T * 0.3, w * 0.68, T * 0.56, 4]]),
        OM(E, w * 0.6, T * 0.62, w * 0.125, "#ffd873"),
        (E.fillStyle = l),
        E.fillRect(-8, T * 0.95, w + 16, T),
        (E.fillStyle = f),
        E.fillRect(-8, T * 0.8, w + 16, T * 0.085),
        (E.fillStyle = h),
        E.fillRect(-8, T * 0.8, w + 16, T * 0.064),
        (E.fillStyle = "#fff0a8"),
        E.fillRect(w * 0.34, T * 0.81, w * 0.36, T * 0.018));
    })),
    (b.petti = i.add(150, 110, (E, w, T) => {
      (fillAll(E, w, T, lgrad(E, 0, 0, 0, T, 0, _, 0.45, g, 0.75, m, 1, "#ffffff")),
        (E.fillStyle = "rgba(132,113,159,0.55)"),
        E.fillRect(-8, T * 0.66, w + 16, 4));
      for (let R = 0; R < 5; R++) (E.beginPath(), E.arc(w * (0.1 + R * 0.2), T * 0.83, 5, 0, 7), E.fill());
      ((E.fillStyle = lgrad(E, 0, 0, w * 0.25, 0, 0, "rgba(132,113,159,0.45)", 1, "rgba(132,113,159,0)")), E.fillRect(-8, -8, w * 0.25 + 8, T + 16));
    })),
    (b.top = i.add(680, 300, (E, w, T) => {
      (fillAll(E, w, T, m),
        E.scale(w / 22, T / 5.4),
        E.translate(11, 0),
        (E.fillStyle = lgrad(E, 0, 2.6, 0, 5.4, 0, "rgba(150,132,190,0)", 1, "rgba(150,132,190,0.45)")),
        E.fillRect(-12, 2.6, 24, 3.2));
      for (let R of [-1, 1])
        ((E.fillStyle = lgrad(E, R * 3.4, 0, R * 6.4, 0, 0, "rgba(150,132,190,0)", 1, "rgba(150,132,190,0.38)")),
          E.fillRect(R > 0 ? 3.4 : -11.4, -1, 8, 8));
      (strokes(E, "rgba(120,102,164,0.55)", [
        [-4.6, 1.5, -3.6, 2.8, -3.1, 4.6, 0.16],
        [4.6, 1.5, 3.7, 2.8, 3.2, 4.4, 0.16],
        [-3.4, 2, -2.9, 3.2, -2.6, 5, 0.1],
        [9, 1.4, 8.4, 3, 8, 5, 0.14],
        [-9, 1.4, -8.4, 3, -8, 5, 0.14],
      ]),
        (E.lineCap = "round"));
      for (let [R, C] of [
        [2.5, 0.14],
        [2.1, 0.16],
        [1.7, 0.2],
      ])
        (E.beginPath(),
          E.moveTo(2.9, -0.6),
          E.quadraticCurveTo(1.05, 2.1, -1.6, 5.8),
          (E.lineWidth = R),
          (E.strokeStyle = `rgba(112,92,160,${C})`),
          E.stroke(),
          E.beginPath(),
          E.moveTo(-2.9, -0.6),
          E.quadraticCurveTo(-1.5, 1.4, -0.4, 2.4),
          E.stroke());
      ((E.fillStyle = lgrad(E, 0, -0.2, 0, 1.7, 0, "rgba(120,84,150,0.62)", 1, "rgba(120,84,150,0)")), E.fillRect(-12, -1, 24, 2.7));
    })),
    (b.obi = i.add(680, 110, (E, w, T) => {
      fillAll(E, w, T, lgrad(E, 0, 0, 0, T, 0, v, 0.08, d, 0.45, p, 1, v));
      for (let R = 0; R < 26; R++) {
        let C = ((R + 0.5) / 26) * w;
        ((E.fillStyle = "rgba(190,188,248,0.85)"),
          E.beginPath(),
          E.moveTo(C, T * 0.13),
          E.lineTo(C + 8, T * 0.27),
          E.lineTo(C, T * 0.41),
          E.lineTo(C - 8, T * 0.27),
          E.closePath(),
          E.fill(),
          (E.fillStyle = p),
          E.beginPath(),
          E.moveTo(C, T * 0.21),
          E.lineTo(C + 3.4, T * 0.27),
          E.lineTo(C, T * 0.33),
          E.lineTo(C - 3.4, T * 0.27),
          E.fill());
      }
      ((E.fillStyle = "rgba(190,188,248,0.4)"), E.fillRect(-8, T * 0.9, w + 16, 3));
    })),
    (b.sleeve = i.add(380, 380, (E, w, T) => {
      (fillAll(E, w, T, lgrad(E, 0, 0, w, 0, 0, "#ffffff", 0.5, m, 0.8, "#ece4f4", 1, g)),
        (E.fillStyle = lgrad(E, 0, 0, 0, T * 0.2, 0, "rgba(120,100,168,0.55)", 1, "rgba(120,100,168,0)")),
        E.fillRect(-8, -8, w + 16, T * 0.2 + 8),
        strokes(E, "rgba(120,102,164,0.5)", [
          [w * 0.08, T * 0.02, w * 0.1, T * 0.14, w * 0.17, T * 0.27, 6],
          [w * 0.3, T * 0.02, w * 0.31, T * 0.12, w * 0.28, T * 0.23, 5],
          [w * 0.52, T * 0.52, w * 0.4, T * 0.5, w * 0.24, T * 0.57, 5],
          [w * 0.5, T * 0.44, w * 0.42, T * 0.41, w * 0.32, T * 0.43, 4],
        ]),
        (E.fillStyle = "rgba(150,132,190,0.42)"),
        E.beginPath(),
        E.moveTo(w + 8, -8),
        E.lineTo(w * 0.62, -8),
        E.quadraticCurveTo(w * 0.72, T * 0.4, w * 0.78, T * 0.62),
        E.quadraticCurveTo(w * 0.86, T * 0.8, w + 8, T * 0.84),
        E.closePath(),
        E.fill(),
        strokes(E, "rgba(120,102,164,0.6)", [
          [w * 0.42, T * 0.04, w * 0.46, T * 0.34, w * 0.66, T * 0.62, 6],
          [w * 0.2, T * 0.12, w * 0.24, T * 0.4, w * 0.34, T * 0.62, 4],
          [w * 0.62, T * 0.1, w * 0.68, T * 0.4, w * 0.84, T * 0.66, 5],
        ]));
      let R = w * 0.54,
        C = T * 0.58;
      (E.beginPath(),
        E.arc(R, C, 40, 0, 7),
        line(E, "rgba(160,138,206,0.85)", 7),
        E.beginPath(),
        E.arc(R, C, 23, 0.4, 5.9),
        line(E, "rgba(160,138,206,0.85)", 5.5),
        E.beginPath(),
        E.arc(R, C, 9, 0.6, 5.4),
        line(E, "rgba(160,138,206,0.9)", 5),
        (E.fillStyle = "rgba(132,113,159,0.5)"),
        E.fillRect(-8, T * 0.955, w + 16, 5),
        (E.fillStyle = "#8a1430"),
        E.fillRect(-8, T * 0.815, w + 16, T * 0.074),
        (E.fillStyle = a),
        E.fillRect(-8, T * 0.82, w + 16, T * 0.056));
      for (let P = 0; P < 6; P++) {
        let z = ((P + 0.5) / 6) * w;
        (E.beginPath(), E.arc(z, T * 0.848, 13, 0, 7), (E.fillStyle = "#fffdf8"), E.fill(), line(E, a, 6));
      }
    })));
  let x = (E, w, T, R, C, P) =>
    i.add(260, 200, (z, L, I) => {
      (fillAll(z, L, I, lgrad(z, 0, 0, 0, I, 0, E, 0.4, w, 1, T)),
        (z.fillStyle = lgrad(z, 0, 0, L * 0.4, 0, 0, R + "b0", 1, R + "00")),
        fillAll(z, L, I, z.fillStyle),
        strokes(z, R + "a0", [
          [0, I * 0.44, L * 0.32, I * 0.3, L * 0.68, I * 0.25, 9],
          [0, I * 0.55, L * 0.3, I * 0.66, L * 0.6, I * 0.76, 7],
          [0, I * 0.5, L * 0.25, I * 0.5, L * 0.44, I * 0.5, 5],
        ]),
        strokes(z, P, [[L * 0.36, I * 0.13, L * 0.6, I * 0.08, L * 0.84, I * 0.18, 5]]),
        C &&
          (z.beginPath(),
          z.moveTo(L * 0.72, -8),
          z.quadraticCurveTo(L * 0.79, I * 0.5, L * 0.72, I + 8),
          line(z, f, 10),
          z.beginPath(),
          z.moveTo(L * 0.715, -8),
          z.quadraticCurveTo(L * 0.785, I * 0.5, L * 0.715, I + 8),
          line(z, h, 6.5)));
    });
  ((b.bow = x("#ff7a62", a, "#b81e34", "#6e0a24", 1, "rgba(255,206,180,0.8)")), (b.obow = x(d, p, v, "#141030", 0, "rgba(170,168,240,0.7)")));
  let A = (E, w, T, R, C) =>
    i.add(110, 300, (P, z, L) => {
      (fillAll(P, z, L, lgrad(P, 0, 0, 0, L, 0, E, 0.4, w, 1, T)),
        strokes(P, R, [
          [z * 0.36, 0, z * 0.4, L * 0.4, z * 0.3, L * 0.86, 4],
          [z * 0.68, 0, z * 0.66, L * 0.3, z * 0.72, L * 0.7, 3],
        ]),
        C && ((P.fillStyle = h), P.fillRect(-8, L * 0.8, z + 16, 9)));
    });
  return (
    (b.rib = A("#9c1830", a, u, "rgba(110,10,36,0.45)", 1)),
    (b.otail = A(v, p, d, "rgba(14,10,40,0.5)", 0)),
    (b.gold = i.ramp(0, "#fff6c8", 0.35, h, 0.7, "#f0b03a", 1, f)),
    (b.bell = i.add(128, 128, (E, w, T) => {
      (fillAll(E, w, T, lgrad(E, 0, 0, w * 0.5, T, 0, "#fff6c4", 0.45, h, 1, "#c07a14")),
        (E.fillStyle = "#8a4a0c"),
        E.fillRect(-8, T * 0.52, w + 16, 5),
        (E.fillStyle = "#fff0a8"),
        E.fillRect(-8, T * 0.46, w + 16, 4),
        (E.fillStyle = "#7a3a08"),
        E.fillRect(w * 0.47, T * 0.62, w * 0.06, T * 0.3),
        E.beginPath(),
        E.arc(w * 0.5, T * 0.64, 8, 0, 7),
        E.fill());
    })),
    (b.pad = i.add(170, 200, (E, w, T) => {
      (fillAll(E, w, T, "#fffaf0"),
        (E.fillStyle = a),
        E.fillRect(-8, -8, w + 16, T * 0.25 + 8),
        (E.fillStyle = "#ff8a76"),
        E.fillRect(-8, 6, w + 16, 5),
        (E.fillStyle = "#8a1430"),
        E.fillRect(-8, T * 0.25, w + 16, 4),
        (E.fillStyle = "#4a2430"),
        (E.font = `700 ${T * 0.56}px "Yu Mincho","Hiragino Mincho ProN",serif`),
        (E.textAlign = "center"),
        (E.textBaseline = "middle"),
        E.fillText("暦", w / 2, T * 0.63),
        (E.fillStyle = "#c9b8a8"),
        E.fillRect(8, T * 0.94, w - 16, 3));
    })),
    (b.wood = i.add(60, 400, (E, w, T) => {
      (fillAll(E, w, T, lgrad(E, 0, 0, w, 0, 0, "#e8ad6c", 0.4, "#cf8a4c", 1, "#9a5a2a")),
        strokes(
          E,
          "rgba(110,56,20,0.45)",
          Array.from({ length: 9 }, (R, C) => [
            w * (0.2 + ((C * 37) % 60) / 100),
            (T * C) / 9,
            w * 0.5,
            (T * (C + 0.5)) / 9,
            w * (0.3 + ((C * 23) % 40) / 100),
            (T * (C + 1)) / 9,
            2,
          ]),
        ));
    })),
    (b.grip = i.add(60, 200, (E, w, T) => {
      fillAll(E, w, T, a);
      for (let R = -1; R < 7; R++)
        (E.beginPath(),
          E.moveTo(-8, T * (R / 6)),
          E.lineTo(w + 8, T * ((R + 1) / 6)),
          line(E, c, 5),
          E.beginPath(),
          E.moveTo(-8, T * (R / 6) + 9),
          E.lineTo(w + 8, T * ((R + 1) / 6) + 9),
          line(E, "#ff7a62", 3));
    })),
    (b.tabi = i.ramp(0, g, 0.3, "#ffffff", 0.8, m, 1, g)),
    (b.sole = i.add(40, 60, (E, w, T) => {
      (fillAll(E, w, T, lgrad(E, 0, 0, 0, T, 0, "#cf5444", 0.4, "#96283a", 1, "#5a1220")), (E.fillStyle = h), E.fillRect(-8, T * 0.24, w + 16, 6));
    })),
    (b.skin = i.ramp(0, "#ffe8d6", 0.62, "#ffe8d6", 1, "#fdd3ba")),
    (b.leg = i.ramp(0, rt.skinDD, 0.5, rt.skinD, 1, "#ffe6d6")),
    (b.neck = i.ramp(0, rt.skinDD, 1, rt.skinD)),
    (b.redc = i.ramp(0, u, 0.5, a, 1, l)),
    (b.lining = i.ramp(0, "#6a5488", 0.55, "#a292c2", 0.82, "#cfc2de", 0.86, l, 1, a)),
    (b.redf = i.flat(a)),
    (b.paper = i.ramp(0, "#ffffff", 0.6, "#f2f3ff", 1, "#d3dbf8")),
    (b.paper2 = i.ramp(0, "#c3cdf2", 1, "#dfe5fb")),
    (b.rice = i.ramp(0, "#ffffff", 0.6, "#fffaf0", 1, "#e4dcec")),
    (b.nori = i.flat("#223028")),
    (b.whitef = i.flat("#ffffff")),
    (b.eriR = i.ramp(0, l, 0.1, a, 0.5, a, 0.76, "#ee4650", 0.8, u, 0.86, u, 0.9, a, 1, l)),
    (b.eriW = i.ramp(0, g, 0.16, "#ffffff", 0.7, "#ffffff", 1, "#cdbfe0")),
    (b.purse = i.flat(c)),
    (b.map = i.texture()),
    b
  );
}
function Kx(i, t, e, n) {
  (i.beginPath(), i.moveTo(7.5, -8), i.lineTo(7.5, 1.6 + e));
  let s = 6.9,
    r = 0.9 + e;
  i.lineTo(s, r);
  for (let o = 0; o < t.length; o += 2) {
    let a = t[o],
      u = t[o + 1] + e,
      l = o % 4 === 0;
    (i.quadraticCurveTo(mix(s, a, l ? 0.25 : 0.7), mix(r, u, l ? 0.7 : 0.3), a, u), (s = a), (r = u));
  }
  (i.lineTo(-7.5, 2 + e), i.lineTo(-7.5, -8), i.closePath(), (i.fillStyle = n), i.fill());
}
var e5 = [
    [6.5, 0, 0, 0, 0],
    [5.9, 2.7, 2.5, -2.4, 0],
    [4.6, 4.65, 4.3, -4, 0],
    [2.6, 5.75, 5.02, -5.2, 0],
    [0.8, 6, 5.18, -5.6, 0],
    [-0.7, 5.76, 5.04, -5.5, 0],
    [-1.7, 5.64, 4.98, -5.1, 0.05],
    [-2.7, 5.46, 5.04, -4.4, 0.2],
    [-3.5, 5.14, 5.12, -3.1, 0.5],
    [-4.35, 4.4, 5.1, -1.4, 1.2],
    [-4.97, 3.46, 4.96, 0, 2],
    [-5.48, 2.34, 4.62, 1.3, 2.7],
    [-5.83, 1.2, 4.1, 2.6, 3.2],
    [-5.96, 0, 3.5, 3.5, 3.5],
  ],
  ju = 208,
  ba = spline(
    e5.map((i) => [i[0], i[1], i[2]]),
    ju,
  ),
  Zx = spline(
    e5.map((i) => [i[0], i[3], i[4]]),
    ju,
  ),
  Qu = 6.5,
  tc = -5.96,
  Jx = Array.from({ length: 257 }, (i, t) => {
    let e = lerp(Qu, tc, t / 256),
      n = 0;
    for (; n < ju - 1 && ba[n + 1][0] > e;) n++;
    let s = clamp((ba[n][0] - e) / (ba[n][0] - ba[n + 1][0] || 1)),
      r = (o, a) => lerp(o[n][a], o[n + 1][a], s);
    return [max(0, r(ba, 1)), r(ba, 2), r(Zx, 1), r(Zx, 2)];
  }),
  $d = (i, t = []) => {
    let e = clamp((Qu - i) / (Qu - tc)) * 256,
      n = min(255, e | 0),
      s = e - n,
      r = Jx[n],
      o = Jx[n + 1];
    for (let a = 0; a < 4; a++) t[a] = r[a] + (o[a] - r[a]) * s;
    return t;
  },
  ds = (i, t) => Math.exp(-(i / t) * (i / t)),
  hn = 2.42,
  kr = -2.56,
  b0 = 0.73,
  y0 = 0.665,
  ai = 1.5,
  ti = 1.85,
  BM = 0.88,
  Yd = 0.84,
  GM = (i, t) => {
    let e = abs(i),
      n = Math.exp(-(((e - hn) / (2.1 * b0 + 0.15)) ** 4) - ((t - kr - 0.81 * y0) / (2.3 * y0 + 0.15)) ** 4),
      s = smooth((0.1 - t) / 2.9) * smooth((t + 3.75) / 0.5);
    return (
      -0.44 * n +
      0.2 * ds(e - 2.9, 2.1) * ds(t - 1.8, 0.85) +
      0.3 * s * ds(i, 0.44) +
      0.4 * ds(i, 0.48) * ds(t + 3.2, t < -3.2 ? 0.3 : 0.52) +
      0.4 * ds(e - hn - 0.85, 1.2) * ds(t + 3.8, 0.95) +
      0.18 * ds(i, 1.7) * ds(t + 4.5, 0.8) +
      0.12 * ds(i, 0.62) * ds(t + 5.12, 0.17) -
      0.15 * ds(i, 0.8) * ds(t + 5.34, 0.15) +
      0.18 * ds(i, 0.9) * ds(t + 5.62, 0.22)
    );
  },
  HM = [],
  i5 = (i, t) => {
    let [e, n, , s] = $d(t, HM),
      r = min(1, abs(i) / max(e, 0.001));
    return s + (n - s) * max(0, 1 - r ** 3) ** 0.49 + GM(i, t) * smooth((1 - r) / 0.2);
  },
  Oo = 220,
  th = 232,
  Kd = -6.2,
  Zu = new Float32Array((Oo + 1) * (th + 1));
for (let i = 0; i <= th; i++) for (let t = 0; t <= Oo; t++) Zu[i * (Oo + 1) + t] = i5(lerp(Kd, -Kd, t / Oo), lerp(tc, Qu, i / th));
var zn = (i, t) => {
    let e = clamp((i - Kd) / (-2 * Kd)) * Oo,
      n = clamp((t - tc) / (Qu - tc)) * th,
      s = min(Oo - 1, e | 0),
      r = min(th - 1, n | 0),
      o = e - s,
      a = n - r,
      u = r * (Oo + 1) + s;
    return (Zu[u] * (1 - o) + Zu[u + 1] * o) * (1 - a) + (Zu[u + Oo + 1] * (1 - o) + Zu[u + Oo + 2] * o) * a;
  },
  n5 = (i, t, e = 0.09) => {
    let n = (zn(i + e, t) - zn(i - e, t)) / (2 * e),
      s = (zn(i, t + e) - zn(i, t - e)) / (2 * e),
      r = hypot(n, s, 1);
    return [-n / r, -s / r, 1 / r];
  },
  jx = -0.02,
  Qx = (i, t, e, n, s = 0.68) => {
    let r = t / 38,
      o = (e + 0.6) / 46,
      a = (n + 0.4) / 34,
      u = hypot(r, o, a) || 1;
    return [lerp(i[0], r / u, s), lerp(i[1], o / u, s), lerp(i[2], a / u, s)];
  },
  g0 = -4.62,
  En = 48,
  Ts = En / 2,
  Ju = [0.08, -0.1, 2.02, 2.28],
  ws = Ju.map((i, t) => i * (t % 2 ? y0 : b0)),
  Rm = hn + 1.04 * ai * b0,
  ao = [0, -0.2, 1.75, 0.87],
  VM = (i, t) => {
    let e = 1 - t,
      n = i.length,
      s = n === 4 ? [e * e * e, 3 * e * e * t, 3 * e * t * t, t * t * t] : n === 3 ? [e * e, 2 * e * t, t * t] : [e, t],
      r = 0,
      o = 0;
    for (let a = 0; a < n; a++) ((r += i[a][0] * s[a]), (o += i[a][1] * s[a]));
    return [r, o];
  },
  Pi = (i, t) => {
    let e = i.reduce((s, r) => s + r[1], 0),
      n = [];
    for (let s = 0; s < t; s++) {
      let r = (s / (t - 1)) * e,
        o = 0;
      for (; o < i.length - 1 && r > i[o][1];) r -= i[o++][1];
      n.push(VM(i[o][0], min(1, r / i[o][1])));
    }
    return n;
  },
  v0 = (i, t) => {
    let e = i.length,
      n = [],
      s = [];
    return (
      i.forEach((r, o) => {
        let a = i[max(0, o - 1)],
          u = i[min(e - 1, o + 1)],
          l = -(u[1] - a[1]),
          c = u[0] - a[0],
          h = hypot(l, c) || 1,
          f = t(o / (e - 1));
        (n.push([r[0] - (l / h) * f, r[1] - (c / h) * f]), s.push([r[0] + (l / h) * f, r[1] + (c / h) * f]));
      }),
      [n, s]
    );
  },
  Jl = (i, t, e, n, s) => {
    let r = -(e[1] - i[1]),
      o = e[0] - i[0],
      a = hypot(r, o) || 1;
    return [-1, 1].map((u) => Pi([[[i, [t[0] + ((u * r) / a) * n, t[1] + ((u * o) / a) * n], e], 1]], s));
  },
  jl = (i, t, e, n, s, r = 1) =>
    [-1, 1].map((o) =>
      Array.from({ length: s }, (a, u) => {
        let l = (u / (s - 1)) * PI;
        return [i + o * sin(l) * e * (r === 1 ? 1 : lerp(r, 1, smooth((u / (s - 1)) * 1.6))), t + cos(l) * n];
      }),
    ),
  ya = (i) => [0, 1].map(() => Array.from({ length: i }, () => [0, 0])),
  Pm = (i) => i.slice().reverse(),
  lo = { lash: 72, wisp: 20, crease: 18, low: 18, dropO: 14, drop: 14, brow: 18, line: 40, lip: 24, fang: 8, tong: 18 };
function s5(i, t) {
  let e = lo,
    n = { iris: i === "wow" ? 0.8 : 1, shut: 0 },
    s = (w, T) => {
      n.C = w.concat(Pm(T || w));
    };
  ((n.wisp = ya(e.wisp)), (n.crease = ya(e.crease)), (n.low = ya(e.low)), (n.drop = ya(e.drop)), (n.dropO = ya(e.dropO)));
  let r = (w, T, R, C) => {
    ((n.drop = jl(w, T, R, C, e.drop, 0.55)), (n.dropO = jl(w, T + 0.02, R + 0.1, C + 0.12, e.dropO, 0.55)));
  };
  if (i === "happy" || i === "eat" || i === "smile") {
    let w = [
        [-1.56, -0.86],
        [-1.12, 0.02],
        [-0.56, 0.6],
        [0.04, 0.58],
      ],
      T = [
        [0.04, 0.58],
        [0.72, 0.55],
        [1.22, -0.08],
        [1.58, -0.78],
      ];
    return (
      s(
        Pi(
          [
            [w, 1],
            [T, 1],
          ],
          Ts,
        ),
      ),
      (n.shut = 1),
      (n.lash = [
        Pi(
          [
            [w, 1],
            [T, 0.9],
            [
              [
                [1.58, -0.78],
                [1.8, -0.24],
                [2.3, 0.26],
              ],
              0.4,
            ],
          ],
          e.lash,
        ),
        Pi(
          [
            [
              [
                [-1.56, -0.86],
                [-1.24, 0.5],
                [-0.62, 1.16],
                [0.06, 1.14],
              ],
              1,
            ],
            [
              [
                [0.06, 1.14],
                [0.84, 1.12],
                [1.34, 0.55],
                [1.62, -0.02],
              ],
              0.9,
            ],
            [
              [
                [1.62, -0.02],
                [1.88, -0.04],
                [2.3, 0.26],
              ],
              0.4,
            ],
          ],
          e.lash,
        ),
      ]),
      (n.wisp = Jl([1.56, -0.56], [1.9, -0.62], [2.2, -0.42], 0.12, e.wisp)),
      (n.crease = Jl([-0.95, 1.36], [0.1, 2.08], [1.2, 1.2], 0.1, e.crease)),
      (n.low = Jl([-0.72, -0.72], [0.12, -0.3], [1.02, -0.86], 0.06, e.low)),
      n
    );
  }
  if (i === "hurt") {
    (s(
      Pi(
        [
          [
            [
              [-1.3, -0.12],
              [0, -0.2],
              [1.45, -0.02],
            ],
            1,
          ],
        ],
        Ts,
      ),
    ),
      (n.shut = 1));
    let w = (T) => 0.31 * sqrt(max(0, 1 - (1 - min(1, T * 9)) ** 2)) * (1 - 0.42 * T * T);
    return (
      (n.lash = v0(
        Pi(
          [
            [
              [
                [-1.16, -0.1],
                [0.1, 0.62],
                [1.32, 1.22],
              ],
              1,
            ],
          ],
          e.lash,
        ),
        w,
      )),
      (n.wisp = v0(
        Pi(
          [
            [
              [
                [-1.16, -0.1],
                [0.1, -0.74],
                [1.32, -1.2],
              ],
              1,
            ],
          ],
          e.wisp,
        ),
        w,
      )),
      r(1.42, -1.62, 0.36, 0.55),
      n
    );
  }
  if (i === "down") {
    (s(
      Pi(
        [
          [
            [
              [-1.3, -0.1],
              [0, -0.16],
              [1.4, 0],
            ],
            1,
          ],
        ],
        Ts,
      ),
    ),
      (n.shut = 1));
    let w = Array.from({ length: e.lash }, (T, R) => {
      let C = R / (e.lash - 1),
        P = -C * TAU * 2.1,
        z = 1.5 * (0.06 + 0.94 * C);
      return [cos(P) * z, sin(P) * z * 1.06];
    });
    return ((n.lash = v0(w, (T) => 0.21 * min(1, 0.4 + T * 6) * min(1, (1.02 - T) * 14))), r(1.2, -2.12, 0.38, 0.58), n);
  }
  let o = i === "fierce" ? 0.36 : i === "sad" || i === "worry" ? -0.3 : 0,
    a = i === "fierce" || i === "sad" ? 0.84 : i === "wow" ? 1 : i === "joy" ? 0.98 : BM,
    u = lerp(a, -0.66, t),
    l = 1 - t * 0.5,
    c = -0.95 * ai,
    h = lerp(ti * (0.46 - o * 0.75), -ti * 0.2, t),
    f = ai * 1.04,
    p = lerp(ti * (0.14 + o * 0.7), -ti * 0.16, t),
    d = ti * (1.04 * u - o * 0.5),
    v = ti * (1.2 * u + o * 0.3),
    m = [c, h],
    g = [f, p],
    _ = Pi([[[m, [c + 0.12 * ai, d], [0.56 * ai, v], g], 1]], Ts),
    b = Pi(
      [
        [[g, [f, -0.58 * ti], [0.62 * ai, -ti], [0, -ti]], 1],
        [[[0, -ti], [-0.62 * ai, -ti], [c - 0.05 * ai, -0.5 * ti], m], 1],
      ],
      Ts,
    ),
    S = smooth((t - 0.25) / 0.75),
    M = Pm(_);
  ((n.C = _.concat(b.map((w, T) => [lerp(w[0], M[T][0], S), lerp(w[1], M[T][1], S)]))), (n.shut = t));
  let y = [c - 0.08 * ai, h - 0.03 * ti],
    x = [f + 0.5 * ai, p + 0.15 * ti],
    A = [f + 0.02 * ai, p - 0.12 * ti],
    E = [f + 0.16 * ai, p + 0.2 * ti * l];
  return (
    (n.lash = [
      Pi(
        [
          [[y, [c + 0.24 * ai, d - 0.05 * ti], [0.52 * ai, v - 0.05 * ti], A], 1],
          [[A, [f + 0.24 * ai, p - 0.05 * ti], x], 0.24],
        ],
        e.lash,
      ),
      Pi(
        [
          [[y, [c + 0.2 * ai, d + 0.2 * ti * l], [0.62 * ai, v + 0.4 * ti * l], E], 1],
          [[E, x], 0.24],
        ],
        e.lash,
      ),
    ]),
    (n.wisp = Jl([f, p - 0.1 * ti], [f + 0.22 * ai, p - 0.21 * ti], [f + 0.42 * ai, p - 0.12 * ti], 0.12, e.wisp)),
    (n.crease = Jl([c + 0.35 * ai, d + 0.2 * ti], [0.5 * ai, v + 0.46 * ti], [f + 0.02 * ai, p + 0.6 * ti], 0.12 * max(0, 1 - t * 2), e.crease)),
    (n.low = Jl([-0.3 * ai, -1.04 * ti], [0.6 * ai, -1.06 * ti], [1.02 * ai, -0.46 * ti], 0.13 * (1 - t), e.low)),
    i === "sad" && r(1.05, -2, 0.36, 0.5),
    n
  );
}
function WM(i) {
  let t =
      i === "fierce"
        ? [0.86, -0.34, 0.1]
        : i === "hurt"
          ? [0.5, 0.05, 0]
          : i === "sad" || i === "worry" || i === "down"
            ? [-0.62, 0.42, 0]
            : i === "happy" || i === "eat" || i === "smile"
              ? [-0.38, -0.34, 0.08]
              : i === "wow" || i === "joy"
                ? [-0.72, -0.62, 0.08]
                : [0.02, 0.06, 0],
    e = [hn - 1, 0.98 - t[0] * 0.8],
    n = [hn + 1, 0.86 - t[1] * 0.8],
    s = i ? 0.18 : 0.15;
  return v0(
    Pi([[[e, [hn - 0.06, (e[1] + n[1]) / 2 + 0.4 + t[2]], n], 1]], lo.brow),
    (r) => s * sqrt(max(0, 1 - (1 - min(1, 0.1 + r * 6)) ** 2)) * (1.05 - 0.98 * r ** 1.8),
  );
}
function qM(i, t) {
  let e = lo,
    n = { fz: -0.1 },
    s = (a, u = 0.108) => {
      let l = (h) => a[Math.round((h / (Ts - 1)) * (a.length - 1))],
        c = Array.from({ length: Ts }, (h, f) => l(f));
      ((n.C = c.concat(Pm(c))), (n.line = v0(a, (h) => u * (0.2 + 0.8 * smooth(min(h, 1 - h) * 7)))), (n.lip = ya(e.lip)));
    },
    r = (a, u, l = 0.09) => {
      ((n.C = a(Ts).concat(u(Ts))),
        (n.line = v0(a(e.line), (c) => l * (0.25 + 0.75 * smooth(min(c, 1 - c) * 7)))),
        (n.lip = v0(u(e.lip), () => 0.045)));
    };
  ((n.fang = ya(e.fang)), (n.tong = ya(e.tong)));
  let o = (a, u, l) =>
    r(
      (c) =>
        Array.from({ length: c }, (h, f) => {
          let p = PI * (1 - f / (c - 1));
          return [cos(p) * u, a + sin(p) * l];
        }),
      (c) =>
        Array.from({ length: c }, (h, f) => {
          let p = (-PI * f) / (c - 1);
          return [cos(p) * u, a + sin(p) * l];
        }),
      0.08,
    );
  if (i === "happy" || i === "joy" || i === "wink")
    (r(
      (a) =>
        Pi(
          [
            [
              [
                [-1.24, 0.34],
                [0, 0],
                [1.24, 0.34],
              ],
              1,
            ],
          ],
          a,
        ),
      (a) =>
        Pi(
          [
            [
              [
                [1.24, 0.34],
                [1.12, -1.44],
                [-1.12, -1.44],
                [-1.24, 0.34],
              ],
              1,
            ],
          ],
          a,
        ),
      0.1,
    ),
      (n.fang = [
        Pi(
          [
            [
              [
                [0.42, 0.24],
                [0.52, -0.1],
                [0.64, -0.4],
              ],
              1,
            ],
          ],
          e.fang,
        ),
        Pi(
          [
            [
              [
                [0.86, 0.3],
                [0.8, -0.06],
                [0.64, -0.4],
              ],
              1,
            ],
          ],
          e.fang,
        ),
      ]),
      (n.tong = jl(0, -0.82, 0.74, 0.4, e.tong)));
  else if (i === "hurt") (o(-0.28, 0.76, 0.62), (n.tong = jl(0, -0.74, 0.5, 0.24, e.tong)));
  else if (i === "shout")
    (r(
      (a) =>
        Pi(
          [
            [
              [
                [-1, 0.12],
                [-0.3, 0.1],
                [0.4, 0.3],
                [1.2, 0.46],
              ],
              1,
            ],
          ],
          a,
        ),
      (a) =>
        Pi(
          [
            [
              [
                [1.2, 0.46],
                [1.22, -0.36],
                [0.94, -0.94],
                [0.3, -1],
              ],
              1,
            ],
            [
              [
                [0.3, -1],
                [-0.4, -1.05],
                [-0.92, -0.62],
                [-1, 0.12],
              ],
              1,
            ],
          ],
          a,
        ),
      0.12,
    ),
      (n.fang = [
        Pi(
          [
            [
              [
                [0.5, 0.26],
                [0.62, -0.08],
                [0.76, -0.4],
              ],
              1,
            ],
          ],
          e.fang,
        ),
        Pi(
          [
            [
              [
                [0.98, 0.4],
                [0.94, 0.02],
                [0.76, -0.4],
              ],
              1,
            ],
          ],
          e.fang,
        ),
      ]),
      (n.tong = jl(0.1, -0.76, 0.64, 0.28, e.tong)));
  else if (i === "wow") o(-0.3, 0.55, 0.7);
  else if (i === "eat") {
    let a = sin(t * 24) * 0.3;
    (o(-0.18, 0.72 + a * 0.4, 0.4 - a * 0.3), (n.tong = jl(0, -0.44, 0.4, 0.16, e.tong)));
  } else
    i === "down"
      ? s(
          Array.from({ length: e.line }, (a, u) => {
            let l = u / (e.line - 1);
            return [-1.3 + 2.6 * l, -0.34 - sin(l * PI * 5) * 0.25];
          }),
        )
      : i === "sad" || i === "worry"
        ? s(
            Pi(
              [
                [
                  [
                    [-0.95, -0.5],
                    [-0.45, 0.12],
                    [0, -0.2],
                  ],
                  1,
                ],
                [
                  [
                    [0, -0.2],
                    [0.45, -0.46],
                    [0.95, -0.34],
                  ],
                  1,
                ],
              ],
              e.line,
            ),
          )
        : i === "fierce"
          ? (r(
              (a) =>
                Pi(
                  [
                    [
                      [
                        [-1, -0.18],
                        [-0.2, -0.4],
                        [0.5, -0.12],
                        [1.16, 0.38],
                      ],
                      1,
                    ],
                  ],
                  a,
                ),
              (a) =>
                Pi(
                  [
                    [
                      [
                        [1.16, 0.38],
                        [1.14, -0.36],
                        [0.76, -0.9],
                        [0.2, -0.76],
                      ],
                      1.1,
                    ],
                    [
                      [
                        [0.2, -0.76],
                        [-0.3, -0.62],
                        [-0.7, -0.36],
                        [-1, -0.18],
                      ],
                      0.9,
                    ],
                  ],
                  a,
                ),
              0.125,
            ),
            (n.fang = [
              Pi(
                [
                  [
                    [
                      [0.4, -0.12],
                      [0.5, -0.36],
                      [0.64, -0.6],
                    ],
                    1,
                  ],
                ],
                e.fang,
              ),
              Pi(
                [
                  [
                    [
                      [0.9, 0.12],
                      [0.84, -0.2],
                      [0.64, -0.6],
                    ],
                    1,
                  ],
                ],
                e.fang,
              ),
            ]))
          : s(
              Pi(
                [
                  [
                    [
                      [-1.05, 0.22],
                      [-0.55, -0.62],
                      [0, 0],
                    ],
                    1,
                  ],
                  [
                    [
                      [0, 0],
                      [0.55, -0.62],
                      [1.05, 0.22],
                    ],
                    1,
                  ],
                ],
                e.line,
              ),
            );
  return n;
}
var r5 = ["lash", "wisp", "crease", "low", "dropO", "drop", "brow", "line", "lip", "fang", "tong"],
  Zd = {},
  x0 = En * 4;
for (let i of r5) ((Zd[i] = x0), (x0 += lo[i] * 4));
var Ql = x0;
x0 += 3;
function XM(i, t, e, n) {
  let s = t === "shout" ? "fierce" : t,
    r = s5(s, e),
    o = qM(t, n);
  ((r.brow = WM(s)),
    r.C.forEach((a, u) => {
      ((i[u * 2] = a[0] * b0), (i[u * 2 + 1] = a[1] * y0));
    }),
    o.C.forEach((a, u) => {
      ((i[En * 2 + u * 2] = a[0] * Yd), (i[En * 2 + u * 2 + 1] = a[1] * Yd));
    }));
  for (let a of r5) {
    let u = r[a] || o[a],
      l = Zd[a],
      c = lo[a],
      h = a === "brow" ? 0 : r[a] ? 1 : 2,
      f = [1, b0, Yd][h],
      p = [1, y0, Yd][h];
    for (let d = 0; d < 2; d++)
      for (let v = 0; v < c; v++) ((i[l + (d * c + v) * 2] = u[d][v][0] * f), (i[l + (d * c + v) * 2 + 1] = u[d][v][1] * p));
  }
  return ((i[Ql] = r.iris), (i[Ql + 1] = r.shut), (i[Ql + 2] = o.fz), i);
}
var Uo = (i) => [
    [0, 0.02],
    [0.22, i * 0.75],
    [0.5, i],
    [0.78, i * 0.75],
    [1, 0.02],
  ],
  YM = [
    [0, 0.02],
    [0.02, 0.26],
    [0.34, 0.24],
    [0.7, 0.15],
    [1, 0.015],
  ],
  t5 = {
    lash: [YM, rt.lash],
    wisp: [Uo(0.14), rt.lash],
    crease: [Uo(0.03), "#a4523c"],
    low: [Uo(0.04), "#a85a48"],
    dropO: [Uo(0.1), "#5a9ad0"],
    drop: [
      [
        [0, 0.13],
        [0.2, 0.32],
        [0.5, 0.4],
        [0.8, 0.32],
        [1, 0.13],
      ],
      "#b8e6ff",
    ],
    line: [Uo(0.06), "#8c2430"],
    lip: [Uo(0.04), "#a8404a"],
    fang: [Uo(0.16), "#ffffff"],
    tong: [Uo(0.26), "#ff8a8a"],
    brow: [Uo(0.16), "#70260e"],
  };
function $M(i) {
  let n = document.createElement("canvas");
  n.width = n.height = 1024;
  let s = n.getContext("2d"),
    r = s.createLinearGradient(0, 0, 0, 1024);
  (r.addColorStop(0, "#ffe9d8"), r.addColorStop(0.66, "#ffe9d8"), r.addColorStop(0.95, "#fdd6bf"), (s.fillStyle = r), s.fillRect(0, 0, 1024, 1024));
  let o = 200,
    a = document.createElement("canvas");
  a.width = a.height = o;
  let u = a.getContext("2d"),
    l = u.createImageData(o, o),
    c = [-0.2, 0.52, 0.83];
  for (let d = 0; d < o; d++)
    for (let v = 0; v < o; v++) {
      let m = clamp(5.9 - ((d + 0.5) / o) * 12.8, tc + 0.15, 6),
        g = $d(m)[0] * 0.95,
        _ = clamp(-6.4 + ((v + 0.5) / o) * 12.8, -g, g),
        b = n5(_, m),
        S = b[0] * c[0] + b[1] * c[1] + b[2] * c[2],
        M = zn(_, m),
        y = 0.5,
        x = (zn(_ + y, m) + zn(_ - y, m) + zn(_, m + y) + zn(_, m - y)) / 4 - M,
        A = clamp(0.62 * smooth((0.8 - S) / 0.62) + 1.7 * max(0, x) - 0.5 * max(0, -x)),
        E = (d * o + v) * 4;
      ((l.data[E] = 236), (l.data[E + 1] = 126), (l.data[E + 2] = 98), (l.data[E + 3] = 255 * min(0.62, A * 0.8)));
    }
  (u.putImageData(l, 0, 0), (s.imageSmoothingQuality = "high"), s.drawImage(a, 0, 0, 1024, 1024), s.setTransform(80, 0, 0, 80, 6.4 * 80, 5.9 * 80));
  let h = (d, v, m, g, _, b) => {
    let S = s.createRadialGradient(0, 0, 0, 0, 0, 1);
    (S.addColorStop(0, `rgba(${_},${b})`),
      S.addColorStop(0.5, `rgba(${_},${b * 0.55})`),
      S.addColorStop(1, `rgba(${_},0)`),
      s.save(),
      s.translate(d, v),
      s.scale(m, g),
      (s.fillStyle = S),
      s.beginPath(),
      s.arc(0, 0, 1, 0, 7),
      s.fill(),
      s.restore());
  };
  Kx(s, i, 1, "rgba(238,140,108,0.4)");
  for (let d of [-1, 1]) {
    (h(d * 4.7, 1.2, 1.2, 1.1, "244,112,92", 0.2),
      h(d * (hn + 0.8), 4.1, 1.55, 0.98, "255,100,92", 0.5),
      h(d * (hn + 0.25), 3.94, 0.38, 0.18, "255,255,255", 0.7),
      s.beginPath());
    for (let v of [-0.37, 0, 0.37]) (s.moveTo(d * (hn + 0.95) + v + 0.11, 3.96), s.lineTo(d * (hn + 0.95) + v - 0.11, 4.42));
    ((s.lineWidth = 0.1), (s.lineCap = "round"), (s.strokeStyle = "rgba(226,72,76,0.45)"), s.stroke());
  }
  (h(0, 3.56, 0.29, 0.14, "206,92,70", 0.78),
    h(-0.05, 3.02, 0.22, 0.2, "255,255,255", 0.6),
    h(0, 5.06, 0.5, 0.13, "255,255,255", 0.55),
    h(0, 5.36, 0.75, 0.18, "226,120,96", 0.4),
    s.setTransform(1, 0, 0, 1, 0, 0));
  let f = s.createLinearGradient(0, 0, 0, 72);
  (f.addColorStop(0, "#ff6a55"), f.addColorStop(0.45, rt.red), f.addColorStop(1, "#9c1230"), (s.fillStyle = f), s.fillRect(0, 0, 80, 80));
  let p = new CanvasTexture(n);
  return ((p.colorSpace = qi), (p.anisotropy = 8), p);
}
function KM() {
  let i = document.createElement("canvas");
  ((i.width = 1024), (i.height = 512));
  let t = i.getContext("2d"),
    e = 512 / 3.8,
    n = (l, c, h, f, p = 0) => {
      (t.beginPath(), t.ellipse(l, c, h, f, p, 0, TAU));
    },
    s = 1.245,
    r = 1.7;
  t.setTransform(e, 0, 0, e, 256, 256);
  let o = t.createLinearGradient(0, -r, 0, r);
  ([
    [0, "#4a0e1e"],
    [0.28, "#96261e"],
    [0.55, "#ee6f20"],
    [0.8, "#ffb53c"],
    [1, "#ffe78a"],
  ].forEach((l) => o.addColorStop(...l)),
    n(0, 0, s, r),
    (t.fillStyle = o),
    t.fill(),
    t.save(),
    n(0, 0, s, r),
    t.clip(),
    n(0, r * 0.76, s * 0.74, r * 0.44),
    (t.fillStyle = "rgba(255,244,170,0.6)"),
    t.fill(),
    t.beginPath());
  for (let l = 0; l < 9; l++) {
    let c = PI * (0.08 + (l / 8) * 0.84);
    (t.moveTo(cos(c) * s * 0.45, sin(c) * r * 0.5), t.lineTo(cos(c) * s * 0.88, sin(c) * r * 0.9));
  }
  ((t.lineWidth = 0.075), (t.strokeStyle = "rgba(160,40,20,0.4)"), t.stroke(), t.beginPath());
  for (let l = 0; l < 26; l++) {
    let c = PI * (1.02 + (l / 25) * 0.96);
    (t.moveTo(cos(c) * s * 0.46, sin(c) * r * 0.48), t.lineTo(cos(c) * s * 0.8, sin(c) * r * 0.82));
  }
  ((t.lineWidth = 0.035), (t.strokeStyle = "rgba(255,150,70,0.32)"), t.stroke());
  let a = t.createRadialGradient(0, 0, 0.3, 0, 0, 1);
  (a.addColorStop(0, "rgba(46,8,22,0.55)"),
    a.addColorStop(1, "rgba(46,8,22,0)"),
    t.save(),
    t.scale(s * 0.62, r * 0.62),
    (t.fillStyle = a),
    t.beginPath(),
    t.arc(0, -0.06, 1, 0, 7),
    t.fill(),
    t.restore(),
    n(0, -r * 0.06, s * 0.36, r * 0.4),
    (t.fillStyle = "#2a0614"),
    t.fill(),
    t.restore(),
    n(0, 0, s, r),
    (t.lineWidth = 0.19),
    (t.strokeStyle = "#3d0c1a"),
    t.stroke(),
    t.setTransform(e, 0, 0, e, 768, 256),
    (t.fillStyle = "#fff"),
    n(-0.31 * ai, -0.33 * ti, 0.38 * ai, 0.28 * ti, -0.35),
    t.fill(),
    n(0.4 * ai, 0.46 * ti, 0.2 * ai, 0.14 * ti),
    t.fill(),
    n(0.16 * ai, -0.62 * ti, 0.1 * ai, 0.1 * ai),
    t.fill(),
    n(-0.5 * ai, 0.26 * ti, 0.08 * ai, 0.08 * ai),
    t.fill());
  let u = new CanvasTexture(i);
  return ((u.anisotropy = 8), (u.premultiplyAlpha = !0), u);
}
