var { sin: sin, cos: cos, abs: abs, min: min, max: max, hypot: hypot, atan2: atan2, PI: PI, sqrt: sqrt } = Math,
  dx = PI * 2,
  wrapAng = (i) => ((i = (i + PI) % dx), (i < 0 ? i + dx : i) - PI),
  bump1 = (o, k) => (o[k] = (o[k] || 0) + 1),
  clampN = (i, t, e) => (i < t ? t : i > e ? e : i),
  turn = (i, t, e) => i + clampN(wrapAng(t - i), -e, e),
  BS = (i) => {
    let t = i | 0;
    return () => {
      t = (t + 1831565813) | 0;
      let e = Math.imul(t ^ (t >>> 15), t | 1);
      return ((e ^= e + Math.imul(e ^ (e >>> 7), e | 61)), ((e ^ (e >>> 14)) >>> 0) / 4294967296);
    };
  };
function inHazard(i, t, e) {
  let n = t - i.x,
    s = e - i.z,
    r = hypot(n, s);
  switch (i.kind) {
    case "circle":
      return r < i.r + 0.38;
    case "sector":
      return r < i.r + 0.38 && r > (i.r0 || 0) - 0.38 && (r < 0.6 || abs(wrapAng(atan2(n, s) - i.a)) < i.h + 0.38 / max(r, 0.6));
    case "line": {
      let o = n * sin(i.a) + s * cos(i.a),
        a = n * cos(i.a) - s * sin(i.a);
      return o > -0.38 && o < i.len + 0.38 && abs(a) < i.w / 2 + 0.38 * 0.8;
    }
    case "ring":
      return abs(r - i.rr) < i.w / 2 + 0.38 * 0.5 && i.rr < i.r;
    case "safe":
      return !i.safe.some((o) => hypot(t - o[0], e - o[1]) < o[2]);
  }
  return !1;
}
var COMBO = {
    a1: { dur: 24, hit: [[8, 13, 2.7, 1.25]], next: 15, step: 1.1 },
    a2: { dur: 24, hit: [[8, 13, 2.7, 1.25]], next: 15, step: 0.9 },
    a3: {
      dur: 32,
      hit: [
        [9, 9, 2.7, PI],
        [17, 11, 2.7, PI],
      ],
      next: 24,
      step: 1.2,
    },
    a4: { dur: 42, hit: [[17, 34, 3, 1.1]], next: 36, step: 1.9 },
  },
  DODGE = { dur: 24, i0: 1, i1: 17, just: 11, len: 4.1 },
  CHARGE = [34, 82],
  HS = 270,
  Ld = 100,
  Fight = class {
    constructor(t, { seed: e = 1, hp: n = 100, heals: s, gauge: r = 0, phase: o = 1, ease: lv = 1, drill: dr = "", charm: ch = "", foe: fo = null, saved: sv = 0, aid = 0, ok = "kyubi" } = {}) {
      /* foe: 百鬼の道での、相手の手ごわさ {hp, hurt, rest} */
      fo && (t = { ...t, hp: Math.round(t.hp * fo.hp), poise: Math.round(t.poise * sqrt(fo.hp)) });
      ((this.def = t),
        (this.c = typeof ch === "object" ? ch : CHARMS[ch] || CHARMS.none),
        /* ひとつの技だけをくり返す練習。n: 出た数 / ok: 傷を受けずにすんだ数 / run: つづけて */
        (this.drill = dr && t.moves[dr] ? { id: dr, n: 0, ok: 0, run: 0, best: 0, on: 0, hit: 0 } : null),
        /* つよさ: 0 やさしい・1 ふつう・2 きびしい。受ける傷と、相手の休む間だけが変わる */
        (this.hard = ([0.6, 1, 1.35][lv] ?? 1) * (fo ? fo.hurt : 1) * (1 - aid)),
        /* 加護: 負けがつづいたときの助け。受ける傷がこの割合だけへる */
        (this.aid = aid),
        (this.rest = ([1.3, 1, 0.7][lv] ?? 1) * (fo ? fo.rest : 1)),
        (this.by = ""),
        (this.rnd = BS(e)),
        (this.f = 0),
        (this.ev = []),
        (this.haz = []),
        (this.shots = []),
        (this.over = ""),
        (this.slow = 0),
        (this.ok = OKUGI[ok] ? ok : "kyubi"),
        (this.toki = this.wake = 0),
        (this.wq = []),
        (this.stop = 0),
        (this.stats = { dmg: 0, just: 0, hits: 0, dealt: 0, ev: {}, jm: {}, hm: {}, mv: {}, last: "" }),
        (this.p = {
          x: 0,
          z: -7,
          dir: 0,
          st: "idle",
          t: 0,
          hp: n,
          hpMax: 100 + (this.c.hp || 0),
          saved: sv,
          inv: 0,
          combo: 0,
          hold: 0,
          chg: 0,
          gauge: r,
          heals: s ?? 3 + (this.c.heals || 0),
          healMax: 3 + (this.c.heals || 0),
          cd: 0,
          dodges: 2 + (this.c.dod || 0),
          dcd: 0,
          buf: "",
          bufT: 0,
          vx: 0,
          vz: 0,
          kx: 0,
          kz: 0,
          move: 0,
          back: 0,
        }),
        (this.b = {
          x: 0,
          z: 2.5,
          y: 0,
          dir: PI,
          hp: t.hp,
          hpMax: t.hp,
          phase: o,
          st: "idle",
          t: 0,
          mv: null,
          gap: 70,
          poise: 0,
          poiseMax: t.poise,
          last: "",
          walk: 0,
          side: 1,
          sideT: 0,
          hx: 0,
          hz: 0,
          vis: 1,
          d: {},
        }),
        o > 1 && (this.b.hp = t.hp * (1 - (o - 1) / 3)),
        t.init && t.init(this, this.b));
    }
    emit(t, e = {}) {
      bump1(this.stats.ev, t);
      this.ev.push({ type: t, ...e });
    }
    dist() {
      return hypot(this.p.x - this.b.x, this.p.z - this.b.z);
    }
    angTo() {
      return atan2(this.p.x - this.b.x, this.p.z - this.b.z);
    }
    strike(t) {
      let e = this.b;
      return (
        (t = { kind: "circle", delay: 30, act: 3, dmg: 20, kb: 6, a: e.dir, f: 0, s: 0, da: 0, on: "b", mv: e.mv, hit: !1, look: "red", ...t }),
        (t.t = -t.delay),
        t.kind === "ring" && ((t.rr = t.r0 || 0), (t.act = ((t.r - t.rr) / t.v) * 60)),
        this.place(t),
        this.haz.push(t),
        t
      );
    }
    place(t) {
      let e = this.b;
      t.on === "b"
        ? ((t.a = e.dir + t.da), (t.x = e.x + sin(e.dir) * t.f + cos(e.dir) * t.s), (t.z = e.z + cos(e.dir) * t.f - sin(e.dir) * t.s))
        : t.on === "p" && t.t < -(t.lock ?? 20) && ((t.x = this.p.x + (t.ox || 0)), (t.z = this.p.z + (t.oz || 0)));
    }
    shoot(t) {
      this.shots.push({ y: 1.1, r: 0.5, life: 240, dmg: 16, t: 0, ...t });
    }
    clear(t) {
      ((this.haz = this.haz.filter((e) => (t ? e.mv !== t : !1))), t || (this.shots = this.shots.filter((e) => e.own)));
    }
    step(t) {
      if ((this.f++, (this.ev.length = 0), this.stop > 0)) {
        (this.stop--, this.latch(t));
        return;
      }
      if (this.over) {
        if (((this.overT = (this.overT || 0) + 1), this.over === "lose")) {
          let n = this.b;
          (this.p.t++,
            this.overT === 34 &&
              n.st === "move" &&
              !n.air &&
              !n.free &&
              !n.gone &&
              !(n.y > 0.1) &&
              ((n.mv = null), (n.guard = null), (n.st = "idle"), (n.t = 0)),
            this.boss(0.5));
          let s = hypot(n.x, n.z),
            r = 13.5 - this.def.rad;
          s > r && !n.free && !this.def.anchor && ((n.x *= r / s), (n.z *= r / s));
        } else (this.p.t++, this.b.t++);
        return;
      }
      (this.latch(t), this.player(t));
      this.echo();
      let e = this.slow > 0 ? 0.22 : this.toki > 0 ? TOKI : 1;
      (this.slow > 0 ? this.slow-- : this.toki > 0 && --this.toki === 0 && this.emit("tokiend"), this.boss(e), this.hazards(e), this.missiles(e), this.body());
    }
    latch(t) {
      let e = this.p;
      for (let n of ["dodge", "thrust", "special", "heal", "attack"]) t[n] && ((e.buf = n), (e.bufT = n === "dodge" ? 12 : 14));
    }
    set(t) {
      ((this.p.st = t), (this.p.t = 0));
    }
    player(t) {
      let e = this.p,
        n = this.b;
      (e.t++,
        e.inv > 0 && e.inv--,
        e.cd > 0 && e.cd--,
        e.back > 0 && e.back--,
        e.dcd > 0 && --e.dcd === 0 && (e.dodges = 2 + (this.c.dod || 0)),
        e.bufT > 0 && --e.bufT === 0 && (e.buf = ""));
      let s = t.mx || 0,
        r = t.mz || 0,
        o = hypot(s, r);
      o > 1 && ((s /= o), (r /= o));
      let a = min(1, o);
      e.move = 0;
      let u = 0,
        l = 0,
        c = COMBO[e.st],
        p0 = e.buf,
        h = e.st === "idle" || e.st === "charge",
        f =
          h ||
          (c && !(e.t >= c.hit[0][0] - 2 && e.t <= c.hit[0][0] + 2)) ||
          (e.st === "shoot" && e.t > 8) ||
          (e.st === "thrust" && e.t > 22) ||
          (e.st === "heal" && e.t < 34) ||
          (e.st === "dodge" && e.t > DODGE.i1 + 1) ||
          (e.st === "special" && e.t > OKUGI[this.ok].free) ||
          // 受け身: たおれても、よければすぐ起きる
          (p0 === "dodge" && ((e.st === "down" && e.t > 20) || (e.st === "hurt" && e.t > 10))),
        p = e.buf;
      if (p === "dodge" && f && e.dodges > 0) {
        e.buf = "";
        let d = a > 0.2 ? atan2(s, r) : e.dir + PI;
        (e.dodges--,
          (e.dcd = 46),
          (e.da = d),
          a > 0.2 && (e.dir = d),
          (e.back2 = a <= 0.2),
          (e.just = !1),
          (e.chg = 0),
          this.set("dodge"),
          this.emit("dodge"));
      } else if (p === "special" && f && e.gauge >= Ld)
        ((e.buf = ""), (e.gauge = 0), (e.dir = this.aimDir()), this.set("special"), (e.inv = OKUGI[this.ok].inv), (e.chg = 0), this.emit("special", { ok: this.ok }));
      else if (p === "thrust" && f && e.st !== "heal" && e.cd <= 0)
        ((e.buf = ""),
          (e.cd = HS * (this.c.cd || 1)),
          (e.dir = a > 0.2 ? atan2(s, r) : this.aimDir()),
          a > 0.2 && abs(wrapAng(e.dir - this.aimDir())) < 0.6 && (e.dir = this.aimDir()),
          (e.thit = !1),
          (e.chg = 0),
          this.set("thrust"),
          this.emit("thrust"));
      else if (p === "heal" && h && e.heals > 0 && e.hp < e.hpMax) ((e.buf = ""), this.set("heal"), (e.chg = 0), this.emit("eat"));
      else if (
        p === "attack" &&
        (e.st === "idle" ||
          (c && e.t >= c.next) ||
          (e.st === "dodge" && e.t > DODGE.i1 + 2) ||
          (e.st === "shoot" && e.t > 14) ||
          (e.st === "thrust" && e.t > 28))
      ) {
        e.buf = "";
        let d = c ? { a1: "a2", a2: "a3", a3: "a4", a4: "a1" }[e.st] : "a1";
        (this.set(d),
          (e.hold = 1),
          this.near() < 5.2 ? (e.dir = this.aimDir()) : a > 0.2 && (e.dir = atan2(s, r)),
          (e.adir = e.dir),
          // 少し遠いときは、ふみこみをのばして届かせる
          (e.lunge = clamp(this.near() - 2.2, 0, 1.3) * (this.near() < 4.6)),
          this.emit("swing", { n: d }));
      }
      e.held = !!t.hold;
      switch ((t.hold || (e.hold = 0), e.st)) {
        case "idle":
          (a > 0.1 && ((u = s * 6 * (this.c.speed || 1)), (l = r * 6 * (this.c.speed || 1)), (e.dir = turn(e.dir, atan2(s, r), 0.3)), (e.move = a)),
            t.hold && e.hold && (this.set("charge"), (e.chg = 0)));
          break;
        case "charge":
          ((u = s * 3.1),
            (l = r * 3.1),
            (e.move = a * 0.5),
            (e.dir = turn(e.dir, this.aimDir(), 0.25)),
            CHARGE.forEach((q, i) => e.chg < q && e.chg + (this.c.chg || 1) >= q && this.emit("charged", { lv: i + 1 })),
            (e.chg += this.c.chg || 1),
            t.hold || (e.chg >= CHARGE[0] ? ((e.lv = e.chg >= CHARGE[1] ? 2 : 1), this.set("shoot")) : this.set("idle"), (e.chg = 0)));
          break;
        case "shoot":
          if (e.t === 4) {
            let d = this.aimDir();
            ((e.dir = d),
              this.shots.push({
                own: 1,
                x: e.x + sin(d) * 0.9,
                z: e.z + cos(d) * 0.9,
                y: 1.1,
                vx: sin(d) * 25,
                vz: cos(d) * 25,
                r: e.lv > 1 ? 0.8 : 0.45,
                dmg: e.lv > 1 ? 74 : 30,
                po: e.lv > 1 ? 22 : 8,
                lv: e.lv,
                life: 80,
                t: 0,
              }),
              this.c.mitsu && e.lv > 1 && [-0.26, 0.26].forEach((q) => this.wisp(d + q, 34, 0)),
              this.emit("fire", { lv: e.lv }));
          }
          e.t > 22 && this.set("idle");
          break;
        case "a1":
        case "a2":
        case "a3":
        case "a4": {
          let d = COMBO[e.st],
            v = e.t < d.hit[0][0] + 2 ? ((d.step + (e.lunge || 0)) / (d.hit[0][0] + 2)) * 60 : 0;
          this.near() > 1.1 && ((u = sin(e.dir) * v), (l = cos(e.dir) * v));
          for (let m of d.hit) e.t === m[0] && this.swing(m, e.st);
          if (e.st === "a4" && e.t === d.hit[0][0]) for (let q = 0; q < (this.c.oibi || 0); q++) this.wisp(e.dir + (q % 2 ? 1 : -1) * (0.5 + 0.3 * q), 24, 1);
          e.t >= d.dur ? this.set("idle") : e.t > d.next && !e.hold && a > 0.3 && this.set("idle");
          break;
        }
        case "dodge": {
          let d = e.t / DODGE.dur,
            v = e.t < 18 ? (DODGE.len / 18) * 60 * (1.5 - d * 1.3) : 0;
          ((u = sin(e.da) * v), (l = cos(e.da) * v), e.t >= DODGE.dur && this.set("idle"));
          break;
        }
        case "thrust":
          (e.t > 9 &&
            e.t < 20 &&
            !e.thit &&
            ((u = sin(e.dir) * 31),
            (l = cos(e.dir) * 31),
            this.near() < 1.15 && (c = this.reach(1.6, 1.2)) && ((e.thit = !0), c.fake ? this.def.fake(this, c.fake) : e.hp > 0 && this.hurt(38, "thrust", 12), (e.t = 20))),
            e.t >= 38 && this.set("idle"));
          break;
        case "special":
          {
            let o = OKUGI[this.ok],
              v = o.step(this, e);
            v && ((u = v[0]), (l = v[1]));
            e.t >= o.dur && this.set("idle");
          }
          break;
        case "heal":
          (e.t === 44 && (e.heals--, (e.hp = min(e.hpMax, e.hp + 42 * (this.c.cure || 1))), this.emit("heal")),
            (u = s * 1.5),
            (l = r * 1.5),
            (e.move = a * 0.3),
            e.t >= 60 && this.set("idle"));
          break;
        case "hurt": {
          let d = max(0, 1 - e.t / 16);
          ((u = e.kx * d), (l = e.kz * d), e.t >= 24 && this.set("idle"));
          break;
        }
        case "down": {
          let d = max(0, 1 - e.t / 22);
          ((u = e.kx * d), (l = e.kz * d), e.t >= 58 && this.set("idle"));
          break;
        }
      }
      ((e.x += u / 60), (e.z += l / 60), (e.vx = u), (e.vz = l));
    }
    hurtSpots() {
      let t = this.b;
      return t.vis < 0.5 || t.gone ? [] : this.def.hurt(this, t);
    }
    near() {
      let t = 99;
      for (let e of this.hurtSpots()) t = min(t, hypot(e.x - this.p.x, e.z - this.p.z) - e.r);
      return t;
    }
    aimDir() {
      let t = 99,
        e = this.p.dir;
      for (let n of this.hurtSpots()) {
        let s = hypot(n.x - this.p.x, n.z - this.p.z) - n.r - (n.k - 1) * 3;
        s < t && ((t = s), (e = atan2(n.x - this.p.x, n.z - this.p.z)));
      }
      return e;
    }
    reach(t, e, n = this.p.dir) {
      let s = null;
      for (let r of this.hurtSpots()) {
        let o = r.x - this.p.x,
          a = r.z - this.p.z,
          u = hypot(o, a);
        u - r.r < t && (u < r.r + 0.6 || abs(wrapAng(atan2(o, a) - n)) < e + r.r / u) && (!s || r.k > s.k) && (s = r);
      }
      return s;
    }
    swing(t, e) {
      let n = this.reach(t[2], t[3]),
        s = !1;
      n && (n.fake ? this.def.fake(this, n.fake) : this.b.guard ? this.b.guard(this) : this.hurt(t[1] * n.k, e, e === "a4" ? 9 : 3), (s = !0));
      for (let r of this.shots)
        if (!r.own && r.ret && hypot(r.x - this.p.x, r.z - this.p.z) < t[2] + 0.5) {
          ((r.own = 1), (r.ret = 0), (r.home = 1));
          let o = this.aimDir();
          ((r.vx = sin(o) * 20),
            (r.vz = cos(o) * 20),
            (r.dmg = 34),
            (r.po = 16),
            (r.lv = 2),
            (r.life = 100),
            (r.back = 1),
            this.emit("return", { x: r.x, z: r.z }),
            this.gain(8),
            (s = !0));
        }
      this.emit(s ? "clash" : "miss", { st: e });
    }
    /** お札の狐火: 小さな火をひとつ飛ばす */
    wisp(a, dmg, home) {
      let e = this.p;
      this.shots.push({ own: 1, x: e.x + sin(a) * 0.9, z: e.z + cos(a) * 0.9, y: 1.1, vx: sin(a) * 22, vz: cos(a) * 22, r: 0.45, dmg, po: 5, lv: 1, life: home ? 110 : 80, t: 0, home });
    }
    /** お札の火の輪: 直前でよけると、まわりを焼く */
    hiwa() {
      this.emit("hiwa", { x: this.p.x, z: this.p.z });
      this.near() < 4.6 && !this.b.guard && this.hurt(34 * this.c.hiwa, "tail", 8 * this.c.hiwa);
    }
    /** 分け身の打ち: 自分の打ちに、すこしおくれてつづく */
    echo() {
      if (this.rk > 0 && --this.rk === 0) {
        let s = this.b;
        s.st === "break" || s.st === "dead" || s.vis < 0.5 || s.gone || s.guard || (this.emit("raiko", { x: s.x, z: s.z }), this.hurt(38, "tail", 14));
      }
      this.wake > 0 && --this.wake === 0 && this.emit("wakeend");
      let s = this.b,
        q = this.wq;
      for (let i = q.length; i--; )
        if (--q[i].t <= 0) {
          let w = q.splice(i, 1)[0];
          s.st === "break" || s.st === "dead" || s.vis < 0.5 || s.gone || (this.hurt(w.d, "wake", w.po), this.emit("wakehit", { k: w.k }));
        }
    }
    gain(t) {
      let e = this.p,
        n = e.gauge;
      ((e.gauge = min(Ld, e.gauge + t * (this.c.gauge || 1))), n < Ld && e.gauge >= Ld && this.emit("full"));
    }
    hurt(t, e, n = 3) {
      let s = this.b,
        r = this.p;
      if (s.st === "break" || s.st === "dead" || this.over || s.vis < 0.5 || s.gone) return (this.emit("immune"), 0);
      // 石になっているあいだは、何も通らない
      if (s.hard) return (s.guard && s.guard(this), 0);
      let o = !1,
        wk = e === "wake";
      wk ? (e = "tail") : this.c.drunk && (t *= 1 + this.c.drunk * (1 - r.hp / r.hpMax));
      (r.back > 0 && e !== "tail" && ((t *= this.c.back || 1.5), (o = !0), (r.back = 0)),
        s.st === "down" && !wk && (t *= 1.4),
        (t *= wk ? 1 : (this.c.dmg || 1) * (e === "fire" ? this.c.fire || 1 : e === "tail" ? this.c.tail || 1 : e === "thrust" ? this.c.thrust || 1 : e === "a4" && this.c.a4 ? this.c.a4 : e[0] === "a" ? this.c.staff || 1 : 1)),
        (t = Math.round(t)));
      this.wake > 0 && e !== "tail" && [0, 1].forEach((k) => this.wq.push({ k, t: 5 + 5 * k, d: t * WAKE, po: n * 0.3 }));
      n *= this.c.poise || 1;
      e === "a4" && this.c.suck && (r.hp = min(r.hpMax, r.hp + this.c.suck));
      let a = s.phase < 3 ? this.def.hp * (1 - s.phase / 3) : 0;
      ((s.hp = max(this.drill ? a + 1 : a, s.hp - t)), (this.stats.dealt += t), this.stats.hits++, (this.stats.last = e), e[0] === "a" && bump1(this.stats.ev, "hita"), e !== "tail" && this.gain(e === "fire" ? 4 : e === "thrust" ? 8 : 4.6));
      let u = e === "a4" || e === "thrust" || o || t > 60,
        l = this.reach(4, PI) || s;
      return (
        this.emit("hit", { d: t, crit: o, heavy: u, src: e, x: l.x, z: l.z, y: l.y || 1.4 }),
        this.c.raiko && e[0] === "a" && this.stats.ev.hita % this.c.raiko === 0 && (this.rk = 9),
        e !== "tail" && e !== "fire" && (this.stop = u ? 6 : 3),
        s.hp <= a
          ? s.phase >= 3
            ? ((s.st = "dead"), (s.t = 0), this.clear(), (this.shots = []), (this.over = "win"), this.emit("win"), t)
            : ((s.st = "break"),
              (s.t = 0),
              (s.mv = null),
              (s.poise = 0),
              (s.guard = null),
              (s.vis = 1),
              (s.gone = !1),
              (s.y0 = s.y),
              this.clear(),
              this.emit("break", { phase: s.phase + 1 }),
              t)
          : (s.st !== "down" && ((s.poise += n * (o ? 1.6 : 1)), s.poise >= s.poiseMax && this.topple()), t)
      );
    }
    topple(t = 190) {
      let e = this.b;
      ((e.poise = 0),
        (e.st = "down"),
        (e.t = 0),
        (e.downT = t),
        (e.guard = null),
        (e.vis = 1),
        (e.gone = !1),
        e.mv && (this.haz = this.haz.filter((n) => n.mv !== e.mv || (n.t >= 0 && n.kind === "ring"))),
        (e.mv = null),
        this.emit("down"));
    }
    strikeP(t, e) {
      let n = this.p;
      if (this.over || n.st === "dead") return !1;
      if (n.st === "dodge" && n.t >= DODGE.i0 && n.t <= DODGE.i1)
        return (
          !n.just &&
            n.t <= DODGE.just + (this.c.just || 0) &&
            ((n.just = !0), (this.slow = 44), (n.inv = 58), (n.back = 100), (n.dodges = 2 + (this.c.dod || 0)), this.gain(15), this.stats.just++, bump1(this.stats.jm, (e.mv && e.mv.id) || this.b.last), this.emit("just"), this.c.hiwa && this.hiwa()),
          !1
        );
      if (n.inv > 0) return !1;
      ((t = Math.round(t * this.hard * (this.c.hurt || 1))), (n.hp = max(this.drill ? 1 : 0, n.hp - t)), (this.stats.dmg += t));
      this.drill && (this.drill.hit = 1);
      if (n.hp <= 0 && n.saved < (this.c.save || 0)) {
        n.saved++;
        n.hp = 40;
        n.inv = 120;
        this.emit("migawari");
      }
      this.by = this.b.st === "break" ? "roar" : (e.mv && e.mv.id) || this.b.last;
      bump1(this.stats.hm, this.by);
      let s = e.push ?? atan2(n.x - e.x, n.z - e.z),
        r = e.kb ?? 6;
      ((n.kx = sin(s) * r), (n.kz = cos(s) * r), (n.chg = 0), (n.hold = 0), (n.dir = s + PI));
      let o = t >= 28;
      return (
        this.set(o ? "down" : "hurt"),
        (n.inv = max(n.inv, o ? 96 : 54)),
        (n.buf = ""),
        this.emit("ouch", { d: t, big: o }),
        (this.stop = o ? 7 : 4),
        n.hp <= 0 && (this.set("dead"), (this.over = "lose"), this.emit("lose")),
        !0
      );
    }
    hazards(t) {
      let e = this.p;
      for (let n of this.haz) {
        let s = n.t;
        ((n.t += t),
          (n.t < 0 || n.follow) && this.place(n),
          s < 0 && n.t >= 0 && (this.emit("fire0", { q: n }), n.fire && n.fire(this, n)),
          n.t >= 0 &&
            n.t <= n.act &&
            (n.kind === "ring" && (n.rr += (n.v / 60) * t),
            n.sweep && (n.a += (n.sweep / 60) * t),
            n.vz && (n.z += (n.vz / 60) * t),
            !n.hit &&
              n.dmg &&
              inHazard(n, e.x, e.z) &&
              (this.strikeP(n.dmg, n) ? (n.hit = !0) : e.st === "dodge" && n.kind !== "pool" && (n.hit = !n.multi))));
      }
      this.haz = this.haz.filter((n) => n.t <= n.act);
    }
    missiles(t) {
      let e = this.p,
        n = this.b;
      for (let s of this.shots) {
        ((s.t += t), (s.life -= t));
        let r = s.own,
          o = r ? 1 : t;
        if (s.home) {
          let a = e.x,
            u = e.z;
          if (r) {
            let p = this.hurtSpots()[0] || n;
            ((a = p.x), (u = p.z));
          }
          let l = hypot(s.vx, s.vz),
            c = atan2(s.vx, s.vz),
            h = turn(c, atan2(a - s.x, u - s.z), r ? (s.own === 2 ? 0.02 + s.t * 0.004 : 0.2) : (s.turn ?? 0.022) * t),
            f = s.own === 2 ? min(26, l + 0.35) : l;
          ((s.vx = sin(h) * f), (s.vz = cos(h) * f));
        }
        if (((s.x += (s.vx / 60) * o), (s.z += (s.vz / 60) * o), r)) {
          for (let a of this.hurtSpots())
            if (hypot(a.x - s.x, a.z - s.z) < a.r + s.r) {
              s.life = -1;
              let u = a.fake ? (this.def.fake(this, a.fake), 0) : this.hurt(s.dmg * min(1.1, a.k), s.own === 2 ? "tail" : "fire", s.po);
              this.emit("burst", { x: s.x, kd: s.kind, z: s.z, y: s.y, lv: s.lv, own: 1, d: u });
              break;
            }
        } else
          hypot(e.x - s.x, e.z - s.z) < s.r + 0.38 &&
            this.strikeP(s.dmg, { x: s.x - s.vx, z: s.z - s.vz, kb: 5 }) &&
            ((s.life = -1), this.emit("burst", { x: s.x, kd: s.kind, z: s.z, y: s.y, lv: 1 }));
        !r && hypot(s.x, s.z) > 13.5 + 5
          ? (s.life = -1)
          : s.life <= 0 && s.life > -1 && this.emit("burst", { x: s.x, kd: s.kind, z: s.z, y: s.y, lv: 1, own: r });
      }
      this.shots = this.shots.filter((s) => s.life > 0);
    }
    body() {
      let t = this.p,
        e = this.b,
        n = this.def;
      if (e.vis > 0.5 && !e.gone && !e.air)
        for (let u of n.solid(this, e)) {
          let l = t.x - u.x,
            c = t.z - u.z,
            h = hypot(l, c) || 0.01,
            f = u.r + 0.38;
          h < f && t.st !== "dodge"
            ? ((t.x = u.x + (l / h) * f), (t.z = u.z + (c / h) * f))
            : h < f * 0.6 && ((t.x += (l / h) * 0.05), (t.z += (c / h) * 0.05));
        }
      let s = hypot(t.x, t.z),
        r = 13.5 - 0.38;
      s > r && ((t.x *= r / s), (t.z *= r / s));
      let o = hypot(e.x, e.z),
        a = 13.5 - n.rad;
      o > a && !e.free && !n.anchor && ((e.x *= a / o), (e.z *= a / o));
    }
    boss(t) {
      let e = this.b,
        n = this.def;
      e.t += t;
      n.tick && n.tick(this, e, t);
      let s = e.t - t;
      if (e.st === "break") {
        (e.y > 0 && n.id !== "ryu" && (e.y = max(0, e.y - 0.12)),
          s < 70 && e.t >= 70 && (this.emit("roar"), n.roar && n.roar(this, e)),
          e.t >= 128 && (e.phase++, (e.st = "idle"), (e.t = 0), (e.gap = 20), (e.last = ""), this.emit("phase", { phase: e.phase })));
        return;
      }
      if (e.st === "down") {
        ((e.y = max(0, e.y - 0.15)), e.t >= e.downT && ((e.st = "idle"), (e.t = 0), (e.gap = 26), this.emit("up")));
        return;
      }
      if (e.st === "dead") return;
      if (e.st === "idle") {
        ((this.drill && n.id !== "gasha" && DRILL_POS[n.id] === this.drill.id) || n.idle(this, e, t), e.t >= e.gap && !this.over && (this.drill ? this.repeat() : this.choose()));
        return;
      }
      let r = e.mv;
      if (!r) {
        ((e.st = "idle"), (e.t = 0), (e.gap = 30));
        return;
      }
      for (; r.i < r.ev.length && e.t >= r.ev[r.i][0];) if ((r.ev[r.i++][1](this, e), e.mv !== r)) return;
      (r.step && r.step(this, e, e.t, t), e.mv === r && e.t >= r.dur && this.endMove());
    }
    endMove() {
      let t = this.b,
        e = t.mv;
      if (((t.mv = null), (t.guard = null), (t.hard = 0), (t.air = !1), (t.y = 0), (t.free = !1), e.then && !this.over)) {
        let n = e.then(this, t);
        if (n) {
          this.begin(n);
          return;
        }
      }
      ((t.st = "idle"), (t.t = 0), (t.gap = (e.rest ?? this.def.gap[t.phase - 1]) * this.rest * (0.8 + this.rnd() * 0.4)));
    }
    begin(t) {
      let e = this.b,
        s = { ...this.def.moves[t].make(this, e), id: t, i: 0 };
      return (
        s.ev.sort((r, o) => r[0] - o[0]),
        bump1(this.stats.mv, t),
        (e.mv = s),
        (e.st = "move"),
        (e.t = 0),
        (e.last2 = e.last),
        (e.last = t),
        this.emit("move", { id: t }),
        s
      );
    }
    /** 練習: ひとつの技をくり返す。前の技のなごりが消えてから、傷をなおして、つぎへ */
    repeat() {
      let t = this.b,
        d = this.drill;
      if (t.t < 260 && (this.haz.length || this.shots.some((s) => !s.own))) return;
      // うしろ・ふところへの技は、そこへ入るまで待つ
      if (DRILL_POS[this.def.id] === d.id && t.t < 1200 && !(this.def.moves[d.id].w(this.dist(), wrapAng(this.angTo() - t.dir), t.phase, this) > 1)) return;
      this.score();
      t.hp = this.def.hp * (1 - (t.phase - 1) / 3);
      this.p.hp = this.p.hpMax;
      this.p.heals = this.p.healMax;
      this.shots = this.shots.filter((s) => s.own);
      this.haz = [];
      d.on = 1;
      d.n++;
      this.begin(d.id);
    }
    score() {
      let d = this.drill;
      if (!d.on) return;
      d.on = 0;
      d.hit ? (d.run = 0) : (d.ok++, d.run++, (d.best = max(d.best, d.run)));
      this.emit("drill", { ok: !d.hit, run: d.run });
      d.hit = 0;
    }
    choose() {
      let t = this.b,
        e = this.def.moves,
        n = this.dist(),
        s = wrapAng(this.angTo() - t.dir),
        r = [],
        o = 0;
      for (let u in e) {
        let l = e[u];
        if (l.ph && t.phase < l.ph) continue;
        let c = l.w ? l.w(n, s, t.phase, this) : 0;
        (u === t.last ? (c *= 0.15) : u === t.last2 && (c *= 0.6), c > 0 && (r.push([u, c]), (o += c)));
      }
      let a = this.rnd() * o;
      for (let [u, l] of r) if (((a -= l), a <= 0)) return this.begin(u);
      r.length ? this.begin(r[0][0]) : ((t.t = 0), (t.gap = 20));
    }
  },
  turnTo = (i, t, e) => {
    i.dir = turn(i.dir, t.angTo(), e);
  },
  advance = (i, t, e) => {
    ((i.x += ((sin(i.dir) * t) / 60) * e), (i.z += ((cos(i.dir) * t) / 60) * e));
  };
function stalk(i, t, e, { near: n = 3, far: s = 5, v: r = 2.4, side: o = 1.4, rate: a = 0.035 }) {
  let u = i.dist();
  (i.over === "lose" && ((n = 6.2), (s = 9), (r = 7.5), (o = 0)),
    turnTo(t, i, a * e),
    (t.sideT -= e),
    t.sideT <= 0 && ((t.sideT = 70 + i.rnd() * 80), (t.side = i.rnd() < 0.5 ? -1 : 1)));
  let l = 0;
  u > s ? (advance(t, r, e), (l = 1)) : u < n && (advance(t, -r * 0.6, e), (l = -0.6));
  let c = t.side * o;
  ((t.x += ((cos(t.dir) * c) / 60) * e), (t.z -= ((sin(t.dir) * c) / 60) * e), (t.walk = l), (t.strafe = t.side * (o > 0 ? 1 : 0)));
}
