var Atlas = class {
    constructor(t = 2048, e = 1) {
      ((this.n = t),
        (this.c = document.createElement("canvas")),
        (this.c.width = this.c.height = t),
        (this.g = this.c.getContext("2d")),
        (this.g.fillStyle = "#c86a34"),
        this.g.fillRect(0, 0, t, t),
        (this.x = this.y = this.h = 0),
        (this.k = e),
        (this.F = new Map()));
    }
    add(t, e, n) {
      let r = t + 12,
        o = e + 12;
      this.x + r > this.n && ((this.x = 0), (this.y += this.h), (this.h = 0));
      let a = this.x + 6,
        u = this.y + 6,
        l = this.g;
      ((this.x += r),
        (this.h = max(this.h, o)),
        this.y + o > this.n && console.error("紙が足りない"),
        l.save(),
        l.beginPath(),
        l.rect(a - 6, u - 6, r, o),
        l.clip(),
        l.translate(a, u),
        n(l, t, e),
        l.restore());
      let c = this.n;
      return { w: t, h: e, at: (h, f) => [(a + clamp(h) * t) / c, 1 - (u + clamp(f) * e) / c] };
    }
    flat(t) {
      let e = this.F.get(t);
      return (
        e ||
          this.F.set(
            t,
            (e = this.add(8, 8, (n) => {
              ((n.fillStyle = t), n.fillRect(-6, -6, 20, 20));
            })),
          ),
        e
      );
    }
    ramp(...t) {
      let e = t.join(),
        n = this.F.get(e);
      return (
        n ||
          this.F.set(
            e,
            (n = this.add(10, 96, (s, r, o) => {
              let a = s.createLinearGradient(0, 0, 0, o);
              for (let u = 0; u < t.length; u += 2) a.addColorStop(t[u], t[u + 1]);
              ((s.fillStyle = a), s.fillRect(-6, -6, r + 12, o + 12));
            })),
          ),
        n
      );
    }
    texture() {
      let t = new CanvasTexture(this.c);
      return ((t.colorSpace = qi), (t.anisotropy = 8), t);
    }
  },
  /** 高い絵から順につめる紙。えがくのは texture() のとき */
  LazyAtlas = class extends Atlas {
    add(t, e, n) {
      let o = { w: t, h: e };
      (this.Q ||= []).push([o, n]);
      return o;
    }
    texture() {
      for (let [o, n] of this.Q.sort((a, b) => b[0].h - a[0].h)) Object.assign(o, super.add(o.w, o.h, n));
      return super.texture();
    }
  },
  Vd = vec(),
  Wd = new Color(),
  Am = (i) => (Array.isArray(i) ? i : (Wd.set(i), [Wd.r, Wd.g, Wd.b])),
  Pr = (i, t, e, n) => (typeof i == "function" ? i(t, e, n) : i),
  Builder = class {
    constructor(t = {}) {
      ((this.P = []),
        (this.N = []),
        (this.T = []),
        (this.L = []),
        (this.S = []),
        (this.A = []),
        (this.R = []),
        (this.Q = []),
        (this.I = []),
        (this.d = { ln: "#7c2c10", st: [1, 1, 1], lw: 1, b: 0, g: 0, w: 0, rg: 0, sp: 0, ...t }),
        (this.M = null));
    }
    set(t) {
      return (Object.assign(this.d, t), this);
    }
    at(t = 0, e = 0, n = 0, s = 0, r = 0, o = 0, a = 1) {
      return (
        (this.M = new Matrix4().compose(
          vec(t, e, n),
          new Quaternion().setFromEuler(new Euler(s, r, o, "YXZ")),
          Array.isArray(a) ? vec(...a) : vec(a, a, a),
        )),
        this
      );
    }
    off() {
      return ((this.M = null), this);
    }
    surf(t, e, n, s = {}) {
      if (globalThis.INKDBG) {
        let g = [];
        for (let _ = 0; _ <= e; _++) for (let b = 0; b <= t; b++) g = g.concat(n(b / t, _ / e));
        g.some(Number.isNaN) &&
          console.error(
            "NaN",
            new Error().stack
              .split(
                `
`,
              )
              .slice(2, 5)
              .join(" | "),
          );
      }
      let r = { ...this.d, ...s },
        o = t + 1,
        a = [],
        u = this.P.length / 3,
        l = this.M && this.M.determinant() < 0,
        c = !!r.flip != !!l,
        h = [],
        f = [];
      for (let g = 0; g <= e; g++)
        for (let _ = 0; _ <= t; _++) {
          let b = n(_ / t, g / e);
          (this.M && (Vd.set(b[0], b[1], b[2]).applyMatrix4(this.M), (b = [Vd.x, Vd.y, Vd.z])), a.push(b), h.push([0, 0, 0]));
        }
      let p = (g, _, b) => {
        let S = a[g],
          M = a[_],
          y = a[b],
          x = M[0] - S[0],
          A = M[1] - S[1],
          E = M[2] - S[2],
          w = y[0] - S[0],
          T = y[1] - S[1],
          R = y[2] - S[2],
          C = A * R - E * T,
          P = E * w - x * R,
          z = x * T - A * w;
        if (!(C * C + P * P + z * z < 1e-14)) {
          f.push(g, _, b);
          for (let L of [g, _, b]) ((h[L][0] += C), (h[L][1] += P), (h[L][2] += z));
        }
      };
      for (let g = 0; g < e; g++)
        for (let _ = 0; _ < t; _++) {
          if (r.skip && r.skip((_ + 0.5) / t, (g + 0.5) / e)) continue;
          let b = g * o + _,
            S = b + 1,
            M = b + o,
            y = M + 1;
          c ? (p(b, M, S), p(S, M, y)) : (p(b, S, M), p(S, y, M));
        }
      let d = (g) => {
        let _ = [0, 0, 0];
        for (let b of g) for (let S = 0; S < 3; S++) _[S] += h[b][S];
        for (let b of g) h[b] = _.slice();
      };
      if (r.wrap) for (let g = 0; g <= e; g++) d([g * o, g * o + t]);
      for (let g of [0, e]) {
        let _ = a[g * o],
          b = a[g * o + (t >> 1)],
          S = a[g * o + (t >> 2)];
        hypot(_[0] - b[0], _[1] - b[1], _[2] - b[2]) + hypot(_[0] - S[0], _[1] - S[1], _[2] - S[2]) < 1e-5 &&
          d(Array.from({ length: o }, (M, y) => g * o + y));
      }
      let v = Am(r.ln),
        m = r.st;
      for (let g = 0, _ = 0; g <= e; g++)
        for (let b = 0; b <= t; b++, _++) {
          let S = b / t,
            M = g / e,
            y = a[_],
            x = h[_],
            A = hypot(...x) || 1;
          if (((x = [x[0] / A, x[1] / A, x[2] / A]), r.nrm)) {
            x = r.nrm(y, x, S, M);
            let T = hypot(...x) || 1;
            x = [x[0] / T, x[1] / T, x[2] / T];
          }
          (this.P.push(y[0], y[1], r.L ? 0 : y[2]), this.N.push(x[0], x[1], x[2]));
          let E = r.uv ? r.uv(S, M, y) : [S, M],
            w = r.r.at(E[0], E[1]);
          (this.T.push(w[0], w[1]),
            this.L.push(v[0], v[1], v[2]),
            this.S.push(m[0], m[1], m[2]),
            this.A.push(Pr(r.lw, S, M, y), Pr(r.b, S, M, y), Pr(r.g, S, M, y), Pr(r.w, S, M, y)),
            this.R.push(Pr(r.rg, S, M, y)),
            this.Q.push(r.L ? y[2] / r.L : Pr(r.sp, S, M, y)));
        }
      for (let g of f) this.I.push(g + u);
      return this;
    }
    ball(t, e, n, s, r, o, a = {}) {
      let { f: u, n: l = 16, m: c = 20 } = a;
      return this.surf(
        c,
        l,
        (h, f) => {
          let p = h * TAU,
            d = (1 - f) * Math.PI,
            v = sin(d) * sin(p),
            m = cos(d),
            g = sin(d) * cos(p),
            _ = u ? u(v, m, g) : 1;
          return [t + v * s * _, e + m * r * _, n + g * o * _];
        },
        {
          wrap: !0,
          uv: (h, f) => {
            let p = h * TAU,
              d = (1 - f) * Math.PI;
            return [0.5 + 0.5 * sin(d) * sin(p), 0.5 - 0.5 * cos(d)];
          },
          ...a,
        },
      );
    }
    tube(t, e, n = {}) {
      let { n: s = 14, m: r = 12, up: o = [0, 0, 1], shape: a } = n,
        u = spline(t, s),
        l = frames2(u, o),
        c = typeof e == "function" ? e : typeof e == "number" ? () => [e, e] : (h) => curve2(e, h);
      return this.surf(
        r,
        s,
        (h, f) => {
          let p = Math.round(f * s),
            d = u[p],
            v = l[p],
            [m, g] = c(f),
            _ = h * TAU,
            [b, S] = a ? a(_, f) : [cos(_), sin(_)];
          return [0, 1, 2].map((M) => d[M] + v[M] * b * m + v[M + 3] * S * g);
        },
        { wrap: !0, uv: (h, f) => [0.5 + 0.5 * cos(h * TAU), f], ...n },
      );
    }
    cap(t, e, n, s = {}) {
      let { n: r = 14, m: o = 12, up: a = [0, 0, 1] } = s,
        u = 60,
        l = spline(t, u),
        c = [0];
      for (let _ = 1; _ <= u; _++) c[_] = c[_ - 1] + hypot(l[_][0] - l[_ - 1][0], l[_][1] - l[_ - 1][1], l[_][2] - l[_ - 1][2]);
      let h = c[u],
        f = Array.from({ length: r + 1 }, (_, b) => (h * (1 - cos((Math.PI * b) / r))) / 2),
        p = f.map((_) => {
          let b = 1;
          for (; b < u && c[b] < _;) b++;
          let S = clamp((_ - c[b - 1]) / (c[b] - c[b - 1] || 1));
          return [0, 1, 2].map((M) => l[b - 1][M] + (l[b][M] - l[b - 1][M]) * S);
        }),
        d = frames2(p, a),
        v = min(h / 2, max(...e)),
        m = min(h / 2, max(...n)),
        g = f.map((_) => {
          let b = _ / h,
            S = _ < v ? sqrt(max(0, 1 - (1 - _ / v) ** 2)) : h - _ < m ? sqrt(max(0, 1 - (1 - (h - _) / m) ** 2)) : 1;
          return [(e[0] + (n[0] - e[0]) * b) * S, (e[1] + (n[1] - e[1]) * b) * S];
        });
      return this.surf(
        o,
        r,
        (_, b) => {
          let S = Math.round(b * r),
            M = p[S],
            y = d[S],
            x = _ * TAU;
          return [0, 1, 2].map((A) => M[A] + y[A] * cos(x) * g[S][0] + y[A + 3] * sin(x) * g[S][1]);
        },
        { wrap: !0, uv: (_, b) => [0.5 + 0.5 * cos(_ * TAU), b], ...s },
      );
    }
    plate(t, e, n = {}) {
      let s = t.length / 2,
        r = 0,
        o = 0;
      for (let d = 0; d < s; d++) ((r += t[d * 2] / s), (o += t[d * 2 + 1] / s));
      let a = n.rings || 3,
        u = n.bulge ?? 0.3,
        l = [[0, 1]];
      for (let d = 1; d <= a; d++) {
        let v = d / a;
        l.push([v * 0.94, sqrt(1 - v * v * (1 - (1 - u) ** 2))]);
      }
      l.push([1, 0.55 * (1 - u) + 0.2], [1, -0.55 * (1 - u) - 0.2]);
      for (let d = a; d >= 1; d--) {
        let v = d / a;
        l.push([v * 0.94, -sqrt(1 - v * v * (1 - (1 - u) ** 2))]);
      }
      l.push([0, -1]);
      let c = 1e9,
        h = -1e9,
        f = 1e9,
        p = -1e9;
      for (let d = 0; d < s; d++) ((c = min(c, t[d * 2])), (h = max(h, t[d * 2])), (f = min(f, t[d * 2 + 1])), (p = max(p, t[d * 2 + 1])));
      return this.surf(
        s,
        l.length - 1,
        (d, v) => {
          let m = Math.round(d * s) % s,
            [g, _] = l[Math.round(v * (l.length - 1))];
          return [r + (t[m * 2] - r) * g, o + (t[m * 2 + 1] - o) * g, (_ * e) / 2];
        },
        {
          wrap: !0,
          flip: !0,
          uv: (d, v) => {
            let m = Math.round(d * s) % s,
              g = l[Math.round(v * (l.length - 1))][0];
            return [(r + (t[m * 2] - r) * g - c) / (h - c), (p - o - (t[m * 2 + 1] - o) * g) / (p - f)];
          },
          ...n,
        },
      );
    }
    clump(t, e, n = {}) {
      let { n: s = 10, m: r = 8, cv: o = 0, k: a = 0.5, out: u = (d) => d, lens: l = 0.4 } = n,
        c = spline(t, s),
        h = (d) => {
          let v = hypot(d[0], d[1], d[2]) || 1;
          return [d[0] / v, d[1] / v, d[2] / v];
        },
        f = c.map((d, v) => {
          let m = c[max(0, v - 1)],
            g = c[min(s, v + 1)],
            _ = h([g[0] - m[0], g[1] - m[1], g[2] - m[2]]),
            b = h(u(d)),
            S = b[0] * _[0] + b[1] * _[1] + b[2] * _[2],
            M = h([b[0] - _[0] * S, b[1] - _[1] * S, b[2] - _[2] * S]);
          return [[M[1] * _[2] - M[2] * _[1], M[2] * _[0] - M[0] * _[2], M[0] * _[1] - M[1] * _[0]], M];
        }),
        p = [0];
      for (let d = 1; d <= s; d++) p[d] = p[d - 1] + hypot(c[d][0] - c[d - 1][0], c[d][1] - c[d - 1][1], c[d][2] - c[d - 1][2]);
      return this.surf(
        r,
        s,
        (d, v) => {
          let m = Math.round(v * s),
            g = c[m],
            [_, b] = f[m],
            [S, M] = curve2(e, v),
            y = d * TAU,
            x = cos(y),
            A = sin(y),
            E = x * S,
            w = (A > 0 ? A * A : -l * A * A) * M - E * E * o;
          return [0, 1, 2].map((T) => g[T] + _[T] * E + b[T] * w);
        },
        {
          wrap: !0,
          uv: (d, v) => [0.5 + 0.5 * cos(d * TAU), p[Math.round(v * s)] / p[s]],
          nrm: (d, v, m, g) => {
            if (sin(m * TAU) < -0.02) return v;
            let _ = f[Math.round(g * s)][1];
            return [0, 1, 2].map((b) => lerp(v[b], _[b], a));
          },
          b: (d) => (sin(d * TAU) < -0.02 ? -0.6 : 0),
          ...n,
        },
      );
    }
    build() {
      let t = new BufferGeometry(),
        // 値のはばに合わせて、小さな入れ物につめる(ぜんぶ 0 なら、持たない)
        e = (a, u, l, T) => {
          let lo = 0,
            hi = 0;
          for (let q = 0; q < u.length; q++) (u[q] < lo && (lo = u[q]), u[q] > hi && (hi = u[q]));
          if (T === 0) {
            if (!lo && !hi) return;
          } else if (T && lo >= (T === Int16Array || T === Int8Array ? -1.0001 : 0) && hi <= 1.0001) {
            let K = T === Int16Array ? 32767 : T === Int8Array ? 127 : T === Uint16Array ? 65535 : 255,
              m = l === 3 ? 4 : l,
              c = u.length / l,
              v = new T(c * m);
            for (let q = 0; q < c; q++) for (let j = 0; j < l; j++) v[q * m + j] = Math.round(max(-1, min(1, u[q * l + j])) * K);
            return t.setAttribute(a, new Ei(v, m, !0));
          }
          t.setAttribute(a, new Float32Attr(u, l));
        },
        n = this.P.length / 3,
        s = new Map(),
        r = new Float32Array(n * 3),
        o = (a) =>
          `${Math.round(this.P[a * 3] * 400)},${Math.round(this.P[a * 3 + 1] * 400)},${Math.round(this.P[a * 3 + 2] * 400)},${Math.round(this.Q[a] * 2e3)}`;
      for (let a = 0; a < n; a++) {
        let u = o(a),
          l = s.get(u);
        l || s.set(u, (l = [0, 0, 0]));
        for (let c = 0; c < 3; c++) l[c] += this.N[a * 3 + c];
      }
      for (let a = 0; a < n; a++) {
        let u = s.get(o(a)),
          l = hypot(...u);
        for (let c = 0; c < 3; c++) r[a * 3 + c] = l > 0.2 ? u[c] / l : this.N[a * 3 + c];
      }
      return (
        e("position", this.P, 3),
        e("normal", this.N, 3, Int16Array),
        e("on", r, 3, Int8Array),
        e("uv", this.T, 2, Uint16Array),
        e("lc", this.L, 3, Uint16Array),
        e("st", this.S, 3, Uint8Array),
        e("aux", this.A, 4),
        e("rg", this.R, 1, 0),
        e("sp", this.Q, 1, 0),
        t.setIndex(this.I),
        t.computeBoundingSphere(),
        t
      );
    }
  },
  curve2 = (i, t) => {
    let e = i.length - 1,
      n = clamp(t) * e,
      s = min(e - 1, floor(n)),
      r = n - s,
      o = (h) => (Array.isArray(h) ? h : [h, h]),
      a = o(i[max(0, s - 1)]),
      u = o(i[s]),
      l = o(i[s + 1]),
      c = o(i[min(e, s + 2)]);
    return [0, 1].map((h) =>
      max(
        0,
        0.5 * (2 * u[h] + (l[h] - a[h]) * r + (2 * a[h] - 5 * u[h] + 4 * l[h] - c[h]) * r * r + (3 * u[h] - a[h] - 3 * l[h] + c[h]) * r * r * r),
      ),
    );
  };
function frames2(i, t = [0, 0, 1], e = []) {
  let n = i.length - 1,
    s = (a, u) => [a[1] * u[2] - a[2] * u[1], a[2] * u[0] - a[0] * u[2], a[0] * u[1] - a[1] * u[0]],
    r = (a) => {
      let u = hypot(a[0], a[1], a[2]);
      return u < 1e-7 ? null : [a[0] / u, a[1] / u, a[2] / u];
    },
    o = t;
  for (let a = 0; a <= n; a++) {
    let u = i[max(0, a - 1)],
      l = i[min(n, a + 1)],
      c = r([l[0] - u[0], l[1] - u[1], l[2] - u[2]]) || [0, -1, 0],
      h = o[0] * c[0] + o[1] * c[1] + o[2] * c[2],
      f = r([o[0] - c[0] * h, o[1] - c[1] * h, o[2] - c[2] * h]) || r(s(c, [0.3, 0.1, 1])),
      p = s(f, c);
    ((o = f), (e[a] = [p[0], p[1], p[2], f[0], f[1], f[2], c[0], c[1], c[2]]));
  }
  return e;
}
