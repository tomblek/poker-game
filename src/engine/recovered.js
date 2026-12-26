// Recovered from the last compiled build (2026-12-19-0008): the original source was not in this repo.
// Names are the minifier's; ./index.js gives the useful ones real names. Lines marked "story:" are additions.
var In = Object.defineProperty;
var Ln = (e, t, s) => (t in e ? In(e, t, { enumerable: !0, configurable: !0, writable: !0, value: s }) : (e[t] = s));
var Ls = (e, t, s) => Ln(e, typeof t != "symbol" ? t + "" : t, s);
const we = {
    bots: 5,
    archetypes: Array.from({ length: 8 }, () => "mix"),
    startingStack: 1e4,
    depthBB: 200,
    blindSpeed: "standard",
    anteFrom: 1,
    edgeCases: !0,
    difficulty: "hard",
    botSpeed: "normal",
    volume: 0.7,
  },
  Fe = 8,
  rs = 8,
  Ra = [1, 3, 5, null],
  Oa = [50, 100, 200, 400],
  ze = ["nit", "tag", "lag", "station", "maniac"],
  ct = { mix: "Mix", nit: "Nit", tag: "TAG", lag: "LAG", station: "Station", maniac: "Maniac" },
  oe = 0,
  Ce = (e) => (e.botsOnly ? -1 : oe),
  dt = (e) => (e.archetype === "mix" && e.profile ? e.profile.name : ct[e.archetype]),
  de = (e) => e >> 2,
  Te = (e) => e & 3,
  Nn = () => Array.from({ length: 52 }, (e, t) => t);
function Pn(e, t) {
  for (let s = e.length - 1; s > 0; s--) {
    const a = t.int(s + 1);
    [e[s], e[a]] = [e[a], e[s]];
  }
  return e;
}
function Re(e) {
  let t = e >>> 0;
  const s = () => {
    t = (t + 1831565813) >>> 0;
    let a = t;
    return ((a = Math.imul(a ^ (a >>> 15), a | 1)), (a ^= a + Math.imul(a ^ (a >>> 7), a | 61)), ((a ^ (a >>> 14)) >>> 0) / 4294967296);
  };
  return { next: s, int: (a) => Math.floor(s() * a) };
}
function Fn(e, t) {
  let s = (e ^ Math.imul(t + 1, 2654435761)) >>> 0;
  return ((s = Math.imul(s ^ (s >>> 16), 2246822507) >>> 0), (s = Math.imul(s ^ (s >>> 13), 3266489909) >>> 0), (s ^ (s >>> 16)) >>> 0);
}
function xa(e, t, s, a) {
  if (e >= s) return s;
  if (e <= t) return t;
  const n = Math.max(1, Math.round(a)),
    o = Math.round(e / n) * n;
  return o < t ? t : o > s ? s : o;
}
function f(e, t, ...s) {
  const a = document.createElement(e);
  if (t)
    for (const [n, o] of Object.entries(t))
      o == null ||
        o === !1 ||
        (n === "class"
          ? (a.className = Array.isArray(o) ? o.filter(Boolean).join(" ") : String(o))
          : n.startsWith("on") && typeof o == "function"
            ? a.addEventListener(n.slice(2), o)
            : o === !0
              ? a.setAttribute(n, "")
              : a.setAttribute(n, String(o)));
  for (const n of s) n == null || n === !1 || a.append(typeof n == "number" ? String(n) : n);
  return a;
}
const G = (e) => "$" + Math.round(e).toLocaleString("en-US"),
  zn = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"],
  Hn = ["♣", "♦", "♥", "♠"],
  Dt = (e) => zn[de(e)] + Hn[Te(e)];
function rt(e) {
  const t = e % 100,
    s = ["th", "st", "nd", "rd"];
  return e + (s[(t - 20) % 10] ?? s[t] ?? s[0]);
}
function Ms(e, t) {
  if (t === Ce(e.settings)) return "You";
  const s = e.bots[t];
  return s ? `Seat ${t + 1} · ${dt(s)}${s.profile ? ` (${s.profile.tag})` : ""}` : `Seat ${t + 1}`;
}
const Wn = (e, t) => {
    var s;
    return t === Ce(e.settings) ? "seat__label--human" : `seat__label--${((s = e.bots[t]) == null ? void 0 : s.archetype) ?? "tag"}`;
  },
  Ia = (e) => e.pots.reduce((t, s) => t + s.amount, 0);
function Dn(e) {
  const t = Ia(e);
  if (!e.seats.some((i) => i.inHand && !i.folded && i.allIn) || e.pots.length <= 1) return { main: t, side: [] };
  const a = new Map();
  for (const i of e.pots) {
    if (i.eligible.length < 2) continue;
    const r = [...i.eligible].sort((l, c) => l - c).join(",");
    a.set(r, (a.get(r) ?? 0) + i.amount);
  }
  const [n, ...o] = [...a.values()];
  return { main: n ?? t, side: o };
}
function Kn(e) {
  const t = e.tournament,
    { levels: s, handsPerLevel: a } = t.config.schedule,
    n = t.hand,
    o = n ? n.handNumber : t.handsPlayed + 1,
    i = Math.min(Math.floor((o - 1) / a), s.length - 1),
    r = s[i],
    l = `Level ${i + 1} · ${r.sb}/${r.bb}${(r.bbAnte ?? 0) > 0 ? " +ante" : ""}`;
  if (i >= s.length - 1) return `${l} · final level`;
  const c = a - ((o - 1) % a);
  return `${l} · next in ${c} hand${c === 1 ? "" : "s"}`;
}
const Gn = "23456789TJQKA",
  Un = "cdhs",
  Jn = ["Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Jack", "Queen", "King", "Ace"],
  Vn = ["clubs", "diamonds", "hearts", "spades"],
  Qn = (e) => ({
    "data-rank": de(e) === 8 ? "10" : Gn[de(e)],
    "data-suit": Un[Te(e)],
    role: "img",
    "aria-label": `${Jn[de(e)]} of ${Vn[Te(e)]}`,
  }),
  ls = (e, t, s = 1) => xa(t, e.minRaiseTo, e.maxRaiseTo, s);
function Yn(e) {
  const { legal: t } = e,
    s = e.currentBet === 0 ? "Bet" : "Raise to",
    a = Math.max(1, t.maxRaiseTo - t.minRaiseTo),
    n = f("button", {
      class: "btn btn--act btn--primary",
      "data-action": "raise",
      "data-tip": "Raise (R, then Enter)",
      onclick: () => e.onAct({ type: e.currentBet === 0 ? "bet" : "raise", amount: e.raiseTo }),
    }),
    o = f("div", { class: "slider__thumb" }),
    i = f("input", {
      class: "slider__value",
      type: "text",
      inputmode: "numeric",
      "aria-label": `${s} amount`,
      "data-tip": "Type an amount, Enter to confirm",
    }),
    r = f("div", { class: "slider__track" }, o),
    l = (m = !1) => {
      ((o.style.left = `${((e.raiseTo - t.minRaiseTo) / a) * 100}%`),
        r.style.setProperty("--slider-pos", o.style.left),
        m || (i.value = String(e.raiseTo)),
        n.replaceChildren(f("span", { class: "icon icon-raise", "aria-hidden": "true" }), `${s} ${G(e.raiseTo)}`));
    },
    c = () => Number(i.value.replace(/[^0-9.]/g, ""));
  (i.addEventListener("input", () => {
    const m = c();
    !Number.isFinite(m) || i.value.trim() === "" || ((e.raiseTo = ls(t, m, e.step)), e.onRaiseTo(e.raiseTo), l(!0));
  }),
    i.addEventListener("change", () => {
      const m = c();
      u(Number.isFinite(m) && i.value.trim() !== "" ? m : e.raiseTo);
    }),
    i.addEventListener("keydown", (m) => {
      if (m.key !== "Enter") return;
      const p = c();
      (u(Number.isFinite(p) && i.value.trim() !== "" ? p : e.raiseTo),
        e.onAct({ type: e.currentBet === 0 ? "bet" : "raise", amount: e.raiseTo }));
    }),
    i.addEventListener("focus", () => i.select()));
  const u = (m) => {
      ((e.raiseTo = ls(t, m, e.step)), e.onRaiseTo(e.raiseTo), l());
    },
    h = (m) => {
      const p = r.getBoundingClientRect();
      u(t.minRaiseTo + ((m.clientX - p.left) / p.width) * a);
    };
  (r.addEventListener("pointerdown", (m) => {
    (r.setPointerCapture(m.pointerId), h(m));
    const p = (k) => h(k),
      g = () => {
        (r.removeEventListener("pointermove", p), r.removeEventListener("pointerup", g));
      };
    (r.addEventListener("pointermove", p), r.addEventListener("pointerup", g));
  }),
    l());
  const d = (m, p) => f("button", { class: "btn", "aria-label": m, onclick: () => u(p()) }, m),
    b = (m) => () => e.currentBet + m * (e.pot + t.callAmount);
  return f(
    "div",
    { class: "action-bar" },
    f(
      "button",
      {
        class: "btn btn--act btn--danger",
        "data-action": "fold",
        "data-tip": "Fold (F)",
        disabled: t.canCheck,
        onclick: () => e.onAct({ type: "fold", amount: 0 }),
      },
      f("span", { class: "icon icon-fold", "aria-hidden": "true" }),
      "Fold",
    ),
    t.canCheck
      ? f(
          "button",
          { class: "btn btn--act", "data-action": "call", "data-tip": "Check (C)", onclick: () => e.onAct({ type: "check", amount: 0 }) },
          f("span", { class: "icon icon-check", "aria-hidden": "true" }),
          "Check",
        )
      : f(
          "button",
          {
            class: "btn btn--act",
            "data-action": "call",
            "data-tip": "Call (C)",
            onclick: () => e.onAct({ type: "call", amount: t.callAmount }),
          },
          f("span", { class: "icon icon-call", "aria-hidden": "true" }),
          `Call ${G(t.callAmount)}`,
        ),
    t.canRaise
      ? f(
          "div",
          { class: "action-bar__raise" },
          n,
          f("div", { class: "slider" }, r, i),
          f(
            "div",
            { class: "action-bar__presets" },
            d("Min", () => t.minRaiseTo),
            d("½", b(0.5)),
            d("¾", b(0.75)),
            d("Pot", b(1)),
            d("All-in", () => t.maxRaiseTo),
          ),
        )
      : null,
  );
}
const As = {
    nit: {
      id: "nit",
      quirks: ["folds-3bet", "river-fold", "no-river-bluff"],
      vpip: 10,
      pfr: 7,
      aggression: 0.35,
      bluff: 0.03,
      stickiness: 0.02,
      slowplay: 0.2,
      sizeWeights: [0.1, 0.4, 0.4, 0.08, 0.02],
      tiltSensitivity: 0.6,
      tiltDecay: 0.15,
      tiltFloor: 0,
      targetAF: 1.5,
      tilted: { stickiness: 0.15, aggression: -0.1, bluff: 0, bluffMul: 1, openWidthMul: 1.6, sizeMul: 1, openWidthMin: 0 },
    },
    tag: {
      id: "tag",
      quirks: ["cbet-always", "overvalues-overpair"],
      vpip: 17,
      pfr: 14,
      aggression: 0.6,
      bluff: 0.1,
      stickiness: 0.05,
      slowplay: 0.15,
      sizeWeights: [0.1, 0.4, 0.4, 0.08, 0.02],
      tiltSensitivity: 0.4,
      tiltDecay: 0.05,
      tiltFloor: 0,
      targetAF: 2.8,
      tilted: { stickiness: 0.1, aggression: 0.25, bluff: 0.15, bluffMul: 1, openWidthMul: 2, sizeMul: 1, openWidthMin: 0 },
    },
    lag: {
      id: "lag",
      quirks: ["double-barrel", "over-3bet-button"],
      vpip: 30,
      pfr: 27,
      aggression: 0.75,
      bluff: 0.2,
      stickiness: 0.06,
      slowplay: 0.1,
      sizeWeights: [0.05, 0.15, 0.4, 0.35, 0.05],
      tiltSensitivity: 0.7,
      tiltDecay: 0.12,
      tiltFloor: 0,
      targetAF: 3.5,
      tilted: { stickiness: 0, aggression: 0, bluff: 0, bluffMul: 2, openWidthMul: 1.4, sizeMul: 1.5, openWidthMin: 0 },
    },
    station: {
      id: "station",
      quirks: ["never-folds-top-pair", "passive-raiser"],
      vpip: 45,
      pfr: 7,
      aggression: 0.15,
      bluff: 0.02,
      stickiness: 0.2,
      slowplay: 0,
      sizeWeights: [0.7, 0.2, 0.07, 0.02, 0.01],
      tiltSensitivity: 0.3,
      tiltDecay: 0.2,
      tiltFloor: 0,
      targetAF: 0.7,
      tilted: { stickiness: 0.05, aggression: 0, bluff: 0, bluffMul: 1, openWidthMul: 1, sizeMul: 1, openWidthMin: 0 },
    },
    maniac: {
      id: "maniac",
      quirks: ["light-allin-call", "wild-sizing"],
      vpip: 65,
      pfr: 45,
      aggression: 0.9,
      bluff: 0.35,
      stickiness: 0.1,
      slowplay: 0,
      sizeWeights: [0.05, 0.1, 0.15, 0.4, 0.3],
      tiltSensitivity: 0.8,
      tiltDecay: 0.1,
      tiltFloor: 0.3,
      targetAF: 5,
      tilted: { stickiness: 0, aggression: 0, bluff: 0, bluffMul: 1, openWidthMul: 1, sizeMul: 2, openWidthMin: 85 },
    },
  },
  jt = ["nit", "tag", "lag", "station", "maniac"],
  cs = () => ({ tilt: 0, lastBeatenBy: null, lossStreak: 0, peakTilt: 0 }),
  Xn = 1,
  Zn = 2.3,
  eo = [1, 1.2, 1.5],
  to = 0.45,
  so = 0.5,
  ao = 0.7,
  no = 0.55,
  Ns = 0.06,
  oo = 0.45,
  io = 0.1,
  ro = 0.025,
  lo = 2,
  co = 0.5,
  ho = 1.5,
  uo = 0.3,
  Ps = 0.97,
  fo = 0.65,
  bo = 0.3,
  po = 0.08,
  mo = 0.1,
  go = 1.5,
  yo = 0.8,
  wo = 0.2,
  ko = 5,
  vo = 0.85,
  So = 0.75,
  _o = 1.6,
  Mo = 1,
  Ao = 0.78,
  To = 0.6,
  jo = 0.25,
  Eo = 2.5,
  Fs = 0.25,
  Bo = 0.25,
  qo = [1.5, 3],
  X = {
    badBeat: 0.4,
    badBeatEquity: 0.7,
    badBeatPotBB: 15,
    bigLoss: 0.2,
    bigLossShare: 0.3,
    caughtBluff: 0.15,
    streakStep: 0.05,
    streakFree: 2,
    lostPotMinBB: 1,
    shortStackBB: 10,
    shortStackFloor: 0.25,
    halfStackShare: 0.5,
    halfStackFloor: 0.1,
    reliefWin: 0.1,
    reliefBigWin: 0.25,
    bigWinBB: 20,
    beatenByBB: 15,
  },
  Kt = { sizeNoise: 0.35, bigBetStickiness: 0.06, revenge: 1.3 },
  _e = { window: 30, minHands: 5, aggressiveAF: 3, bluffRecent: 20, aggressiveStick: 0.05, nitVpip: 15, nitStick: -0.05, afCap: 10 },
  $o = { easy: 0.3, normal: 0.6, hard: 0.9 },
  Co = 0.15,
  zs = (e) => e / (1 + 2 * e),
  bt = { small: 0.4, mid: 0.75, big: 1, allin: 1.6 },
  Ro = 0.8,
  Oo = 0.8,
  xo = 1.4,
  Io = 0.6,
  Lo = 0.4,
  No = 1.4,
  Po = 0.25,
  Hs = [0, 88.3, 44.8, 33.7, 27.6, 23.7, 20.9, 18.3, 16.6],
  Ws = [0, 87.9, 41, 31.4, 25.6, 21.9, 19.3, 17, 15.7],
  Fo = [0, 72, 46, 32.1, 24.2, 19.3, 16.9, 14.7, 13.2],
  zo = 92,
  Ho = 90,
  Wo = 0.45,
  Ye = { short: 0.3, deep: 0.75 },
  Do = {
    1: { 5: 86, 8: 79, 10: 75, 12: 70, 15: 65, 20: 56 },
    2: { 5: 58, 8: 47, 10: 43, 12: 39, 15: 37, 20: 32 },
    3: { 5: 50, 8: 35, 10: 33, 12: 31, 15: 27, 20: 22 },
    4: { 5: 47, 8: 30.5, 10: 27, 12: 25, 15: 21, 20: 16.5 },
    5: { 5: 44, 8: 26, 10: 21, 12: 19, 15: 15, 20: 11 },
    6: { 5: 42, 8: 23, 10: 18, 12: 15, 15: 12, 20: 10 },
    7: { 5: 41.5, 8: 21.5, 10: 16.5, 12: 13.5, 15: 11, 20: 9 },
    8: { 5: 41, 8: 20, 10: 15, 12: 12, 15: 10, 20: 8 },
  },
  Gt = [5, 8, 10, 12, 15, 20],
  Et = (e, t, s) => e + (t - e) * Math.min(1, Math.max(0, s)),
  La = (e) => Math.min(8, Math.max(1, Math.round(e)));
function Bt(e, t) {
  const s = Do[La(e)];
  if (t <= 5) return Et(s[5], 100, (5 - t) / 4);
  if (t >= 20) return s[20];
  for (let a = 0; a < Gt.length - 1; a++) {
    const n = Gt[a],
      o = Gt[a + 1];
    if (t <= o) return Et(s[n], s[o], (t - n) / (o - n));
  }
  return s[20];
}
function tt(e, t) {
  const s = La(e);
  return t <= 20 ? Ws[s] : t <= 25 ? Et(Ws[s], Hs[s], (t - 20) / 5) : Et(Hs[s], Fo[s], (t - 25) / 75);
}
const Na = { early: 5, middle: 4, cutoff: 3, button: 2, sb: 1, bb: 0 },
  Ko = 25,
  Go = 0.85,
  Ee = 12,
  Xe = 16,
  Uo = 0.5,
  Jo = [0, 0.25, 0.381, 0.449, 0.49, 0.567, 0.59, 0.6, 0.61],
  Vo = [0, 0.2, 0.2, 0.13, 0.09, 0.07, 0.06, 0.06, 0.06],
  Qo = 0.85,
  Ds = 2.3,
  Ks = 0.8,
  Yo = 0.4,
  Xo = 0.35,
  Zo = 0.5,
  ei = 0.6,
  ti = 0.6,
  si = 0.45,
  ai = 0.25,
  ni = 3,
  oi = 2.5,
  ii = 25,
  ri = 45,
  Pa = 0.35,
  li = 0.5,
  ci = 0.03,
  di = 0.75,
  hi = 30,
  ui = 12,
  fi = 45,
  st = {
    minHands: 12,
    popVpip: 28,
    looseMin: 0.6,
    looseMax: 2.2,
    limp: 0.5,
    limpCap: 0.06,
    checkCap: 0.1,
    bbDefend: 0.55,
    coldCall: 0.22,
    callCap: 0.035,
    threeBet: 0.08,
    call3bet: 0.12,
    call3betCap: 0.025,
    fourBet: 0.035,
    call4bet: 0.04,
    callJam: 0.2,
    capWeight: 0.3,
  },
  bi = 2.5,
  pi = 0.45,
  mi = 0.6,
  gi = 0.35,
  yi = 0.4,
  wi = 0.45,
  Gs = 0.55,
  ki = { flop: [0.33, 0.5, 0.75], turn: [0.5, 0.66, 1], river: [0.5, 0.75, 1.1] },
  vi = [2.5, 3, 3.6],
  Ut = 1.2,
  Us = 3,
  Js = 0.005,
  Si = 0.35,
  _i = 2.5,
  Mi = 2.2,
  Ai = 2,
  Ti = 3,
  ji = 3.7,
  Ei = 0.3,
  Bi = 0.05,
  qi = 0.6,
  Vs = 0.65,
  $i = 0.12,
  Qs = 0.12,
  Ys = { flop: 0.08, turn: 0.04 },
  Ci = 30,
  Ri = 0.03,
  Oi = 0.4,
  xi = (e) => (typeof e == "number" ? e : $o[e]), // story: difficulty may be a number 0..1
  Fa = (e) => Co * (1 - Math.min(1, Math.max(0, e))),
  pe = (e) => Math.min(100, Math.max(0, e)),
  ce = (e, t, s) => (e < t ? t : e > s ? s : e),
  Ii = (e) => 1 / (1 + Math.exp(-e));
function Jt(e, t) {
  if (t >= 100) return 1;
  if (t <= 0) return 0;
  const s = Math.max(1, t * 0.12);
  return ce((t - e) / (2 * s) + 0.5, 0, 1);
}
const Xs = (e, t, s) => (s <= 0 ? e : pe((e - 100 * t * s) / (1 - t * s)));
function za(e) {
  const t = Math.pow(Math.max(1, e.vpip) / Ko, Go) * e.widthMul,
    s = e.vpip > 0 ? e.pfr / e.vpip : 0.6,
    a = ce(1 - 1.3 * Math.max(0, 0.75 - s), 0.2, 1),
    n = ce(s / 0.63, 0.35, 1.6) * e.raiseWidthMul;
  return { loose: t, raiseShare: a, agg3: n };
}
const Zs = (e) => e.playersBehind ?? Na[e.position],
  Li = (e) => e === "sb" || e === "bb",
  Ni = (e) => (e.position === "bb" ? e.bb : e.position === "sb" ? e.bb / 2 : 0),
  Pi = (e) => e.currentBet ?? e.toCall + (e.myBet ?? Ni(e));
function Fi(e, t) {
  const s = Ha(e, t),
    a = Fa(e.skill),
    n = Xs(s.raiseWidth, 0.1, a);
  return { width: Math.max(Xs(s.width, 0.3, a), n), raiseWidth: n, spot: s.spot };
}
function Ha(e, t) {
  const s = za(t),
    a = e.effectiveBB,
    n = Zs(e),
    o = e.limpers ?? 0,
    i = (c) => pe(Math.max(c, t.widthMin));
  if (e.raisesFaced <= 0) {
    if (e.position === "bb" || (e.toCall === 0 && n === 0)) {
      const p = e.liveOpponents === 1,
        g = pe((p ? hi : ui) * Math.sqrt(s.loose) * s.raiseShare);
      return { width: g, raiseWidth: g, spot: "rfi", jamShare: a <= Ee ? 1 : a <= Xe ? 0.5 : 0, note: `bb option raise ${g.toFixed(0)}%` };
    }
    if (o > 0) {
      if (e.position === "sb") {
        const y = i(fi * s.loose),
          _ = pe(8 * s.loose * s.raiseShare);
        return { width: Math.max(y, _), raiseWidth: _, spot: "rfi", jamShare: a <= Ee ? 1 : 0, note: `sb vs ${o} limps` };
      }
      const p = tt(n, a),
        g = pe(p * di * s.loose * s.raiseShare),
        k = a <= Ee ? g : i(p * 0.9 * s.loose);
      return {
        width: Math.max(k, g),
        raiseWidth: g,
        spot: "rfi",
        jamShare: a <= Ee ? 1 : a <= Xe ? 0.5 : 0,
        note: `iso k=${n} vs ${o} limps`,
      };
    }
    if (a <= Ee && e.dealtIn === 2 && e.position === "sb") {
      const p = i(Ho * Math.sqrt(s.loose)),
        g = pe(Bt(1, a) * Wo * (0.7 + 0.3 * s.raiseShare));
      return {
        width: Math.max(p, g),
        raiseWidth: g,
        spot: "rfi",
        jamShare: 1,
        note: `hu sb ${a.toFixed(1)}bb limp/jam ${p.toFixed(0)}%/${g.toFixed(0)}%`,
      };
    }
    if (a <= Ee) {
      const p = i(Bt(n, a) * Math.sqrt(s.loose) * (0.85 + 0.15 * s.raiseShare));
      return { width: p, raiseWidth: p, spot: "rfi", jamShare: 1, note: `jam/fold k=${n} ${a.toFixed(1)}bb ${p.toFixed(0)}%` };
    }
    const c = e.dealtIn === 2 && e.position === "sb",
      u = i(c ? zo * Math.sqrt(s.loose) : tt(n, a) * s.loose),
      h = a <= 20 ? Ye.short : a >= 60 ? Ye.deep : Ye.short + ((Ye.deep - Ye.short) * (a - 20)) / 40,
      d = c ? ce((h * s.raiseShare) / 0.84, 0.15, 0.95) : n === 1 ? ce((Uo * s.raiseShare) / 0.84, 0.15, 0.95) : s.raiseShare,
      b = u * d,
      m = a <= Xe ? (Xe - a) / (Xe - Ee) : 0;
    return { width: u, raiseWidth: b, spot: "rfi", jamShare: m, note: `open k=${n} ${a.toFixed(0)}bb ${u.toFixed(0)}%/${b.toFixed(0)}%` };
  }
  const r = Pi(e);
  if (e.raisesFaced === 1) {
    const c = e.openerBehind ?? (e.aggressorPosition ? Na[e.aggressorPosition] : 3),
      u = Math.max(1, r / e.bb),
      h = ce(Math.pow(Ds / u, Ks), 0.3, 1.3),
      d = (e.anteBB ?? 1) > 0,
      b = ce(Math.round(c), 1, 8);
    let m, p;
    e.position === "bb" || e.position === "sb"
      ? ((m = (1 - Jo[b] * (d ? Qo : 1)) * 100 * h), (p = Vo[b]), e.position === "sb" && ((m *= ei), (p = ti)))
      : ((m = tt(c, a) * (n <= 2 ? Yo : Xo) * h), (p = Zo));
    const g = e.callers ?? 0;
    (g > 0 && ((m *= 1 + 0.15 * g), (p *= 0.8)), (m = i(m * s.loose)), (p = ce(p * s.agg3, 0, 1)));
    let k = a <= ii ? 1 : 0;
    return (
      a <= 14 && ((p = Math.max(p, e.position === "bb" ? 0.6 : 0.85)), (k = 1)),
      { width: m, raiseWidth: m * p, spot: "open", jamShare: k, note: `vs open k=${c} ${u.toFixed(1)}bb cont ${m.toFixed(0)}%` }
    );
  }
  if (e.raisesFaced === 2) {
    const c = e.myOpenBehind !== void 0 ? e.myOpenBehind !== null : !Li(e.position);
    let u;
    if (c) {
      const d = tt(e.myOpenBehind ?? Zs(e), a) * s.loose,
        b = Math.max(e.myBet ?? e.bb * Ds, e.bb),
        m = r / b,
        p = ce(Math.pow(3.3 / Math.max(m, 1.5), Ks), 0.4, 1.3);
      u = pe(d * si * p);
    } else u = pe(ni * s.loose);
    u = i(u);
    const h = ce(ai * s.agg3, 0, 1);
    return { width: u, raiseWidth: u * h, spot: "3bet", jamShare: a <= ri ? 1 : 0, note: `vs 3bet cont ${u.toFixed(0)}%` };
  }
  const l = pe(oi * Math.sqrt(s.loose));
  return { width: l, raiseWidth: l * 0.5, spot: "3bet", jamShare: 1, note: `vs 4bet+ cont ${l.toFixed(0)}%` };
}
function Wa(e, t) {
  const s = e.preflopPercentile * 100,
    a = e.stack > e.toCall && e.maxRaiseTo > 0,
    n = e.toCall > 0;
  if (n && (e.facingAllIn || e.toCall >= Pa * e.stack) && e.raisesFaced > 0) {
    const b = e.toCall / (e.pot + e.toCall),
      m = e.facingAllIn ? (e.playersBehind ?? 0) : 0,
      p = b - t.stickiness * li + ci * m;
    let g, k;
    if (e.rangeEquity !== void 0 && e.rangeEquity !== null) {
      const _ = e.rangeEquity * Math.pow(t.widthMul, 0.15);
      ((g = Ii((_ - p) / 0.025)), (k = `all-in E=${e.rangeEquity.toFixed(2)} need ${p.toFixed(2)}`));
    } else {
      const _ = e.openerBehind ?? 2,
        B = pe(Bt(_, e.effectiveBB) * so * ce(0.4 / Math.max(b, 0.01), 0.5, 1.6) * Math.pow(za(t).loose, 0.5));
      ((g = Jt(s, B)), (k = `all-in call ${B.toFixed(0)}%`));
    }
    const y = a && !e.facingAllIn ? g * 0.7 : 0;
    return { fold: 1 - g, check: 0, call: g - y, raise: 0, jam: y, note: k };
  }
  const i = Fi(e, t),
    r = Ha(e, t),
    l = a ? Jt(s, i.raiseWidth) : 0,
    c = Math.max(Jt(s, i.width), l),
    u = l * r.jamShare,
    h = l - u,
    d = c - l;
  return n
    ? { fold: 1 - c, check: 0, call: d, raise: h, jam: u, note: r.note }
    : { fold: 0, check: 1 - l, call: 0, raise: h, jam: u, note: r.note };
}
const he = ["fold", "check", "call", "raise-small", "raise-mid", "raise-big", "all-in"],
  Da = () => ({ fold: 0, check: 0, call: 0, "raise-small": 0, "raise-mid": 0, "raise-big": 0, "all-in": 0 }),
  je = (e, t, s) => (e < t ? t : e > s ? s : e),
  Ke = (e) => je(e, 0, 1),
  Vt = (e, t, s) => Ke((e - (t - s / 2)) / s),
  Ka = (e) => (e.toCall > 0 ? e.toCall / (e.pot + e.toCall) : 0);
function zi(e) {
  return e === void 0 || e <= Ut ? 1 : e >= Us ? Js : 1 + ((Js - 1) * (e - Ut)) / (Us - Ut);
}
function Ts(e, t) {
  const s = e.sizeWeights,
    a = zi(t),
    n = [s[0] + s[1], s[2], s[3], s[4] * a + e.allinExtra * Math.max(a, Oi)],
    o = n.reduce((i, r) => i + r, 0) || 1;
  return { small: n[0] / o, mid: n[1] / o, big: n[2] / o, allin: n[3] / o };
}
function at(e, t, s) {
  ((e["raise-small"] += t * s.small), (e["raise-mid"] += t * s.mid), (e["raise-big"] += t * s.big), (e["all-in"] += t * s.allin));
}
function Hi(e) {
  const t = (o) => zs(o) / (1 - zs(o)),
    s = { small: e.small * t(bt.small), mid: e.mid * t(bt.mid), big: e.big * t(bt.big), allin: e.allin * t(bt.allin) },
    a = s.small + s.mid + s.big + s.allin || 1,
    n = Ro;
  return {
    small: (1 - n) * e.small + (n * s.small) / a,
    mid: (1 - n) * e.mid + (n * s.mid) / a,
    big: (1 - n) * e.big + (n * s.big) / a,
    allin: (1 - n) * e.allin + (n * s.allin) / a,
  };
}
const Wi = (e) => je(xo - Io * e, Lo, No);
function lt(e) {
  let t = 0;
  for (const s of he) t += Math.max(0, e[s]);
  if (t <= 0) return e;
  for (const s of he) e[s] = Math.max(0, e[s]) / t;
  return e;
}
const js = (e) => e.stack > e.toCall && e.maxRaiseTo > 0;
function Di(e, t, s) {
  const a = Da(),
    n = Wa(e, t);
  if (((a.fold = n.fold), (a.check = n.check), (a.call = n.call), (a["all-in"] = n.jam), n.raise > 0)) {
    const o = Ts(t),
      i = o.small + o.mid + o.big || 1,
      r = Math.min(0.5, o.allin * (e.effectiveBB <= Ci ? Ei : Ri));
    ((a["raise-small"] += n.raise * (1 - r) * (o.small / i)),
      (a["raise-mid"] += n.raise * (1 - r) * (o.mid / i)),
      (a["raise-big"] += n.raise * (1 - r) * (o.big / i)),
      (a["all-in"] += n.raise * r));
  }
  return { odds: lt(a), notes: [n.note] };
}
const ea = (e, t) => Math.pow(Ke(e), 1 / Math.max(1, t)),
  Ki = (e, t) => mo * (Math.min(e, 1) + Po * Math.max(0, Math.min(e, go) - 1)) * (t === "flop" ? 0.6 : t === "turn" ? 0.85 : 1),
  ta = (e, t, s) => {
    const a = Ke((e - yo) / wo);
    return (1 + ko * a) * (s ? 1 : 1 - t.slowplay * a);
  };
function Gi(e, t) {
  return je(1 - bi * (t.stickiness - 0.02) + (e.skill - 0.6) * 0.25, pi, 1);
}
const Ui = (e) => e.stack / Math.max(1, e.pot);
function Ji(e, t, s, a) {
  const n = Da(),
    o = [],
    i = Math.max(1, e.liveOpponents),
    r = js(e),
    l = Ui(e),
    c = Ts(t, l),
    u = Hi(c),
    h = e.playersBehind !== void 0 ? e.playersBehind === 0 : e.position === "button" || e.position === "cutoff",
    d = e.street === "river",
    b = e.rangeEquity !== void 0 && e.rangeEquity !== null,
    m = a - (e.equity ?? a),
    p = b ? Gi(e, t) : 0,
    g = b ? Ke(e.rangeEquity + m) : 0;
  if (e.toCall > 0) {
    const q = Ka(e),
      v = e.toCall / Math.max(e.pot - e.toCall, 1);
    let T = t.stickiness + (v > 1 ? t.bigBetStickiness : 0);
    const w = Ke(a - Ki(v, e.street));
    let M = b ? p * g + (1 - p) * Math.min(w, g + Qs) : w;
    b && (T *= mi);
    const R = l > 1 ? (e.street === "flop" ? Ys.flop : e.street === "turn" ? Ys.turn : 0) : 0;
    ((T -= R), s.draw && !d && (M = Ke(M + Bi * je((l - 1) / 3, 0, 1))));
    const A = ea(M, i),
      O = 1 / (1 + Math.exp(-(q - T - M) / ro));
    let $ = 0,
      I = 0;
    if (r) {
      $ = Vt(A, ao, Ns) * t.aggression * ta(A, t, d);
      const se = Wi(v);
      s.draw && !d ? (I = t.bluff * se * (b ? qi : 1)) : d && M < 0.2 && (I = t.bluff * uo * se);
    }
    const P = Math.min($ + I, Ps),
      D = $ + I > 0 ? I / ($ + I) : 0;
    return (
      (n.fold = (1 - P) * O),
      (n.call = (1 - P) * (1 - O)),
      at(n, P * (1 - D), c),
      at(n, P * D, u),
      o.push(
        `facing E=${a.toFixed(2)}${b ? ` Er=${g.toFixed(2)} trust=${p.toFixed(2)}` : ""} used=${M.toFixed(2)} R=${q.toFixed(2)} stick=${T.toFixed(2)}`,
      ),
      { odds: lt(n), notes: o, Eh: A }
    );
  }
  const k = b ? p * g + (1 - p) * Math.min(a, g + Qs) : a,
    y = ea(k, i);
  let _ = 0,
    B = 0;
  if (r) {
    const q = Vt(y, no, Ns) * t.aggression * ta(y, t, d);
    let v = t.bluff * (1 - Vt(y, oo, io));
    if (
      ((v *= (h ? lo : 1) * (i > 1 ? co : 1)),
      s.draw && !d && (v = Math.max(v, t.bluff) * ho),
      d && (v *= Oo),
      (_ = Math.min(q + v, Ps)),
      (B = q + v > 0 ? v / (q + v) : 0),
      e.hasInitiative && !d)
    ) {
      let T = (gi + yi * t.aggression) * (i > 1 ? wi : 1);
      if ((e.street === "turn" && (T *= y >= 0.35 || s.draw || s.scareCard ? Gs : Gs * 0.4), (T = Math.min(T, 0.9)), _ < T)) {
        const w = T - _;
        ((B = (_ * B + w) / T), (_ = T));
      }
    }
  }
  return (
    (n.check = 1 - _),
    at(n, _ * (1 - B), c),
    at(n, _ * B, u),
    o.push(`unbet E=${a.toFixed(2)}${b ? ` Er=${g.toFixed(2)}` : ""} Ê=${y.toFixed(2)}${e.hasInitiative ? " init" : ""}`),
    { odds: lt(n), notes: o, Eh: y }
  );
}
function Vi(e) {
  return {
    vpip: e.vpip,
    pfr: e.pfr,
    aggression: e.aggression,
    bluff: e.bluff,
    stickiness: e.stickiness,
    slowplay: e.slowplay,
    widthMul: 1,
    widthMin: 0,
    raiseWidthMul: 1,
    sizeMul: 1,
    allinExtra: 0,
    sizeNoise: 0,
    bigBetStickiness: 0,
    sizeWeights: e.sizeWeights,
  };
}
function Qi(e, t, s) {
  return e.quirks.includes("overvalues-overpair") && t.overpair && t.wetBoard ? Math.min(0.99, s + po) : s;
}
function Yi(e, t) {
  const s = (o) => e.params.quirks.includes(o),
    a = { ...t },
    n = [];
  if (
    (s("no-river-bluff") && e.street === "river" && (a.bluff = 0), s("over-3bet-button") && e.street === "preflop" && e.raisesFaced === 1)
  ) {
    const o = _o,
      i = e.aggressorPosition === void 0 || e.aggressorPosition === null ? 1 + (o - 1) / 2 : e.aggressorPosition === "button" ? o : 1;
    ((a.raiseWidthMul *= i), i > 1 && n.push("leak:lag-3bet-button"));
  }
  return (
    s("light-allin-call") &&
      e.toCall > 0 &&
      e.toCall >= e.stack * To &&
      ((a.stickiness += jo), (a.widthMul *= Eo), n.push("leak:maniac-light-call")),
    { mods: a, notes: n }
  );
}
const ds = (e) => e["raise-small"] + e["raise-mid"] + e["raise-big"] + e["all-in"];
function sa(e, t, s) {
  const a = ds(e);
  if (a >= t) return;
  const n = Math.min(t - a, e.check);
  ((e.check -= n), at(e, n, Ts(s)));
}
function Xi(e, t, s, a, n) {
  const o = (h) => e.params.quirks.includes(h),
    i = { ...s },
    r = [],
    l = e.street === "preflop",
    c = e.toCall > 0;
  {
    if (o("folds-3bet") && l && e.raisesFaced >= 2 && c)
      if (t.premium) {
        for (const h of he) i[h] = 0;
        (e.stack > e.toCall ? ((i[e.raisesFaced >= 3 ? "all-in" : "raise-small"] = 0.6), (i.call = 0.4)) : (i.call = 1),
          r.push("leak:nit-premium-continues"));
      } else {
        for (const h of he) i[h] = 0;
        ((i.fold = 1), r.push("leak:nit-folds-3bet"));
      }
    if (o("river-fold") && !l && e.street === "river" && c && e.toCall / Math.max(e.pot - e.toCall, 1) >= Mo && n < Ao) {
      for (const h of he) i[h] = 0;
      ((i.fold = 1), r.push("leak:nit-river-fold"));
    }
  }
  if (
    !l &&
    (o("never-folds-top-pair") &&
      c &&
      (t.topPairOrBetter || t.draw) &&
      i.fold > 0 &&
      ((i.call += i.fold), (i.fold = 0), r.push("leak:station-never-folds")),
    o("passive-raiser") && c && !t.twoPairOrBetter && ds(i) > 0)
  ) {
    const h = ds(i);
    ((i["raise-small"] = i["raise-mid"] = i["raise-big"] = i["all-in"] = 0), (i.call += h), r.push("leak:station-no-raise"));
  }
  const u = e.lastAggressor === void 0 ? void 0 : e.lastAggressor === e.seat ? 1 : 0;
  if (o("cbet-always") && e.street === "flop" && !c && e.maxRaiseTo > 0 && e.stack > 0) {
    const h = u ?? e.params.pfr / e.params.vpip;
    (sa(i, vo * h, a), h > 0 && r.push("leak:tag-cbet"));
  }
  if (o("double-barrel") && (e.street === "turn" || e.street === "river") && !c && t.scareCard && e.stack > 0) {
    const h = u ?? 0.5;
    (sa(i, So * h, a), h > 0 && r.push("leak:lag-barrel"));
  }
  return { odds: lt(i), notes: r };
}
const xe = (e, t) => {
  const s = new Array(t).fill(0);
  for (const a of e) s[a]++;
  return s;
};
function aa(e) {
  const t = [];
  for (let s = -1; s <= 8; s++) {
    const a = [];
    for (let n = s; n < s + 5; n++) a.push(n === -1 ? 12 : n);
    t.push(a);
  }
  return t.map((s) => s.filter((a) => e[a]));
}
function Zi(e, t) {
  const s = [de(e[0]), de(e[1])],
    a = t.map(de),
    n = [...s, ...a],
    o = xe(n, 13),
    i = xe(s, 13),
    r = Math.max(s[0], s[1]),
    l = Math.min(s[0], s[1]),
    c = (s[0] === s[1] && r >= 10) || (r === 12 && l === 11),
    u = a.length ? Math.max(...a) : -1,
    h = s[0] === s[1],
    d = t.length >= 3 && h && s[0] > u,
    b = t.length >= 3 && (s[0] === u || s[1] === u),
    m = o.filter((A, O) => A >= 2 && i[O] >= 1).length,
    p = o.some((A, O) => A >= 3 && i[O] >= 1),
    g = xe([...e, ...t].map(Te), 4),
    k = xe(e.map(Te), 4),
    y = g.some((A, O) => A >= 5 && k[O] >= 1),
    _ = o.map((A) => A > 0),
    B = i.map((A) => A > 0),
    q = aa(_),
    v = q.some((A) => A.length === 5 && A.some((O) => B[O])),
    T = m >= 2 || p || y || v;
  let w = !1;
  if (t.length >= 3 && t.length < 5) {
    const A = g.some(($, I) => $ === 4 && k[I] >= 1),
      O = q.some(($) => $.length === 4 && $.some((I) => B[I]));
    w = (A || O) && !y && !v;
  }
  let M = !1;
  if (t.length >= 3) {
    const O = xe(t.map(Te), 4).some((P) => P >= 3),
      $ = xe(a, 13).map((P) => P > 0),
      I = aa($).some((P) => P.length >= 3);
    M = O || I;
  }
  let R = !1;
  if (t.length >= 4) {
    const A = t[t.length - 1],
      O = t.slice(0, -1),
      $ = de(A),
      I = $ >= 8 && $ > Math.max(...O.map(de)),
      D = O.filter((Z) => Te(Z) === Te(A)).length + 1 >= 3,
      se = O.some((Z) => de(Z) === $);
    R = I || D || se;
  }
  return { premium: c, overpair: d, topPairOrBetter: d || b || T, twoPairOrBetter: T, draw: w, wetBoard: M, scareCard: R };
}
const er = (e) => ({ seat: e, hands: 0, vpip: 0, pfr: 0, af: 0, lastShownBluff: null, window: [] });
function tr(e, t, s) {
  const a = t.length;
  let n = 0,
    o = 0,
    i = 0,
    r = 0;
  for (const c of t) (c.vpip && n++, c.pfr && o++, (i += c.bets), (r += c.calls));
  const l = r > 0 ? Math.min(_e.afCap, i / r) : i > 0 ? _e.afCap : 0;
  return { seat: e, hands: a, vpip: a ? (100 * n) / a : 0, pfr: a ? (100 * o) / a : 0, af: l, lastShownBluff: s, window: t };
}
const sr = (e, t, s) => {
  const a = new Map(),
    n = (c) => {
      let u = a.get(c);
      return (u || a.set(c, (u = { hand: s, vpip: !1, pfr: !1, bets: 0, calls: 0 })), u);
    },
    o = new Set();
  let i = "preflop";
  for (const c of t)
    if (c.type === "dealt" || c.type === "posted") n(c.seat);
    else if (c.type === "street") i = c.street;
    else if (c.type === "acted") {
      const u = n(c.seat),
        h = c.action.type;
      h === "bet" || h === "raise"
        ? (u.bets++, i === "preflop" && ((u.vpip = !0), (u.pfr = !0)), i === "river" && o.add(c.seat))
        : h === "call" && (u.calls++, i === "preflop" && (u.vpip = !0));
    }
  const r = new Set();
  for (const c of t)
    if (c.type === "showdown") for (const u of c.reveals) o.has(u.seat) && /^high card/i.test(u.rank.name) && r.add(u.seat);
  const l = { ...e };
  for (const [c, u] of a) {
    const h = e[c] ?? er(c),
      d = h.window.filter((b) => b.hand !== s);
    for (d.push(u); d.length > _e.window;) d.shift();
    l[c] = tr(c, d, r.has(c) ? s : h.lastShownBluff);
  }
  return l;
};
function ar(e) {
  const t = Object.values(e.opponents).filter((i) => i.seat !== e.seat),
    s = t.reduce((i, r) => Math.max(i, r.window.length ? r.window[r.window.length - 1].hand : 0), 0),
    a = e.lastAggressor != null ? e.opponents[e.lastAggressor] : void 0,
    n = (a ? [a] : t).filter((i) => i.hands >= _e.minHands);
  if (!n.length) return 0;
  let o = 0;
  for (const i of n) {
    const r = i.lastShownBluff !== null && s - i.lastShownBluff <= _e.bluffRecent;
    i.af > _e.aggressiveAF || r ? (o += _e.aggressiveStick) : i.vpip < _e.nitVpip && (o += _e.nitStick);
  }
  return o / n.length;
}
const Ga = (e) => e.tilt * e.tilt,
  nr = (e, t, s) => {
    const a = s,
      n = t.tiltSensitivity,
      o = Math.max(0, a.startStackBB - a.endStackBB),
      i = a.net < 0 && a.putChipsIn && o > X.lostPotMinBB,
      r = a.net > 0 && a.putChipsIn;
    let l = e.tilt - t.tiltDecay * e.tilt;
    r && (l -= a.potBB >= X.bigWinBB ? X.reliefBigWin : X.reliefWin);
    let c = e.lossStreak;
    i ? (c += 1) : r && (c = 0);
    const u = i && o >= X.bigLossShare * a.startStackBB,
      h = i && a.wentToShowdown && a.equityAtAllIn !== null && a.equityAtAllIn >= X.badBeatEquity && a.potBB >= X.badBeatPotBB;
    (h && (l += X.badBeat * n),
      u && (l += X.bigLoss * n),
      i && a.riverBluff && a.wentToShowdown && (l += X.caughtBluff * n),
      i && c > X.streakFree && (l += X.streakStep * n));
    let d = t.tiltFloor;
    (a.endStackBB < X.shortStackBB && (d = Math.max(d, X.shortStackFloor * n)),
      a.startingStackBB !== void 0 && a.endStackBB < X.halfStackShare * a.startingStackBB && (d = Math.max(d, X.halfStackFloor * n)),
      (l = je(Math.max(l, d), t.tiltFloor, 1)));
    const b = (u || h || (i && o >= X.beatenByBB)) && a.lostTo !== null ? a.lostTo : e.lastBeatenBy;
    return { tilt: l, lastBeatenBy: b, lossStreak: c, peakTilt: Math.max(e.peakTilt, l) };
  };
function or(e, t, s) {
  const a = t.tilted,
    n = [],
    o = { ...e };
  ((o.stickiness += a.stickiness),
    (o.aggression = je(o.aggression + a.aggression, 0, 1)),
    (o.bluff = je((o.bluff + a.bluff) * a.bluffMul, 0, 1)),
    (o.widthMul *= a.openWidthMul),
    (o.widthMin = Math.max(o.widthMin, a.openWidthMin)),
    (o.sizeMul *= a.sizeMul),
    (o.allinExtra += Math.max(0, bo * (a.sizeMul - 1))),
    (o.sizeNoise += Kt.sizeNoise),
    (o.bigBetStickiness += Kt.bigBetStickiness));
  const i = s.bot.lastBeatenBy;
  if (i !== null) {
    let r = 0;
    if (
      (s.lastAggressor !== void 0 && s.lastAggressor !== null
        ? (r = s.lastAggressor === i ? 1 : 0)
        : (r = 1 / Math.max(1, s.liveOpponents)),
      r > 0)
    ) {
      const l = 1 + (Kt.revenge - 1) * r;
      ((o.widthMul *= l), (o.stickiness *= l), n.push("revenge"));
    }
  }
  return { mods: o, notes: n };
}
const ir = { "raise-small": 0, "raise-mid": 1, "raise-big": 2 },
  rr = (e) => (e.position === "bb" ? e.bb : e.position === "sb" ? e.bb / 2 : 0);
function lr(e, t, s, a, n, o) {
  const i = e.maxRaiseTo,
    r = Math.min(e.minRaiseTo, i),
    l = ir[t],
    c = e.myBet ?? (e.street === "preflop" ? rr(e) : 0),
    u = e.currentBet ?? e.toCall + c;
  let h;
  if (e.street === "preflop") {
    const m = eo[l];
    if (e.raisesFaced === 0) {
      const p = e.effectiveBB,
        g = p > 40 ? _i : p > 20 ? Mi : Ai,
        k = 1.5 * e.bb + (e.anteBB ?? 0) * e.bb,
        y = e.limpers ?? Math.max(0, Math.round((e.pot - k) / e.bb));
      h = (g + Xn * y + (e.position === "bb" || e.position === "sb" ? 0.5 : 0) * (y > 0 ? 1 : 0)) * e.bb * m * a;
    } else {
      const p = e.position === "sb" || e.position === "bb",
        g = e.raisesFaced === 1 ? (p ? ji : Ti) : Zn;
      h = (u * g + (e.callers ?? 0) * u) * m * a;
    }
  } else {
    const m = e.street;
    e.toCall <= 0 ? (h = ki[m][l] * a * e.pot) : (h = u * vi[l] * a);
  }
  if (e.params.quirks.includes("wild-sizing")) {
    const m = o.next();
    if (m < Fs) h = r;
    else if (m < Fs + Bo) {
      const [p, g] = qo,
        k = p + o.next() * (g - p);
      h = e.toCall > 0 ? e.toCall + k * (e.pot + e.toCall) : k * e.pot;
    }
  }
  (n > 0 && (h *= Math.exp((o.next() * 2 - 1) * n)), (h = xa(je(h, r, i), r, i, e.bb / 2)));
  const d = i - h,
    b = e.pot + (h - c) + Math.max(0, h - e.toCall - c);
  return ((h >= (e.street === "preflop" ? to : fo) * i || d < e.bb || (e.street !== "preflop" && d < Si * b)) && (h = i), h);
}
const cr = (e) => e === "raise-small" || e === "raise-mid" || e === "raise-big";
function dr(e, t) {
  const s = { ...e };
  if (!js(t)) {
    const a = s["raise-small"] + s["raise-mid"] + s["raise-big"] + s["all-in"];
    ((s["raise-small"] = s["raise-mid"] = s["raise-big"] = s["all-in"] = 0), t.toCall > 0 ? (s.call += a) : (s.check += a));
  }
  return (
    t.toCall > 0 ? ((s.call += s.check), (s.check = 0)) : ((s.check += s.fold + s.call), (s.fold = s.call = 0)),
    lt(s),
    he.every((a) => s[a] === 0) && (s[t.toCall > 0 ? "call" : "check"] = 1),
    s
  );
}
function na(e, t, s) {
  const a = Vi(e.params);
  a.stickiness += ar(e);
  const n = [];
  let o = a;
  if (s) {
    const u = or(a, e.params, e);
    ((o = u.mods), n.push(...u.notes));
  }
  const i = Yi(e, o);
  ((o = i.mods), n.push(...i.notes));
  let r,
    l = 0;
  if (e.street === "preflop") r = Di(e, o);
  else {
    const u = Qi(e.params, t, e.equity ?? 0.5);
    ((r = Ji(e, o, t, u)), (l = r.Eh ?? Math.pow(u, 1 / Math.max(1, e.liveOpponents))));
  }
  n.push(...r.notes);
  const c = Xi(e, t, r.odds, o, l);
  return (n.push(...c.notes), { odds: dr(c.odds, e), mods: o, notes: n });
}
function hr(e) {
  const t = {};
  for (const a of he) t[a] = 0;
  const s = js(e) ? $i : 0;
  return (e.toCall > 0 ? ((t.call = (1 - s) * Vs), (t.fold = (1 - s) * (1 - Vs))) : (t.check = 1 - s), (t["raise-small"] = s), t);
}
const ur = (e, t) => {
    let s = t.next(),
      a = "check";
    for (const n of he)
      if (!(e[n] <= 0)) {
        if (((a = n), s < e[n])) return n;
        s -= e[n];
      }
    return a;
  },
  fr = (e, t) => {
    const s = e,
      a = Zi(s.hole, s.board),
      n = na(s, a, !1),
      o = Ga(s.bot);
    let i = n.odds,
      r = n.mods;
    const l = [...n.notes];
    let c = 1,
      u = 0;
    if (o > 0) {
      const g = na(s, a, !0);
      i = {};
      for (const k of he) i[k] = (1 - o) * n.odds[k] + o * g.odds[k];
      ((c = 1 + o * (g.mods.sizeMul - 1)), (u = o * g.mods.sizeNoise), (r = g.mods), l.push(`tilt t=${o.toFixed(2)}`));
      for (const k of g.notes) l.includes(k) || l.push(k);
    }
    const h = Fa(s.skill);
    let d = i;
    if (h > 0) {
      const g = hr(s);
      d = {};
      for (const k of he) d[k] = (1 - h) * i[k] + h * g[k];
    }
    const b = ur(d, t),
      m = br(s, b, r, c, u, t),
      p = {};
    for (const g of he) d[g] > 0 && (p[g] = d[g]);
    return { action: m, odds: p, debug: { equity: s.equity, potOdds: Ka(s), effectiveTilt: o, note: l.join("; ") } };
  };
function br(e, t, s, a, n, o) {
  const i = e.seat;
  switch (t) {
    case "fold":
      return { seat: i, type: "fold", amount: 0 };
    case "check":
      return { seat: i, type: "check", amount: 0 };
    case "call":
      return { seat: i, type: "call", amount: Math.min(e.toCall, e.stack) };
    default: {
      const r = e.toCall > 0 || e.street === "preflop" ? "raise" : "bet",
        l = cr(t) ? lr(e, t, s, a, n, o) : e.maxRaiseTo;
      return { seat: i, type: r, amount: l };
    }
  }
}
const pr = (e) => Math.max(0, Math.min(1, e)),
  ee = (e, t, s) => e + (t - e) * s,
  mr = [0.7, 0.2, 0.07, 0.02, 0.01],
  gr = [0.05, 0.1, 0.15, 0.4, 0.3];
function yr(e, t) {
  const s = ee(10, 60, e.looseness),
    a = s * ee(0.3, 0.85, e.aggression),
    n = mr.map((l, c) => ee(l, gr[c], e.betSize)),
    o = n.reduce((l, c) => l + c, 0),
    i = n.map((l) => l / o),
    r = Math.max(0, e.volatility - 0.8) * 1.5;
  return {
    id: "mix",
    quirks: t,
    vpip: s,
    pfr: a,
    aggression: ee(0.15, 0.9, e.aggression),
    bluff: ee(0.02, 0.35, e.bluffiness),
    stickiness: ee(0.02, 0.2, e.stubbornness),
    slowplay: ee(0.05, 0.3, 1 - e.aggression),
    sizeWeights: i,
    tiltSensitivity: ee(0.3, 0.8, e.volatility ** 2),
    tiltDecay: ee(0.2, 0.08, e.volatility ** 1.5),
    tiltFloor: r,
    targetAF: ee(0.7, 3.2, e.aggression),
    tilted: {
      stickiness: ee(0.03, 0.15, e.stubbornness),
      aggression: ee(-0.1, 0.25, e.aggression),
      bluff: ee(0, 0.15, e.bluffiness),
      bluffMul: ee(1, 2, e.bluffiness),
      openWidthMul: ee(1.3, 2, 1 - e.looseness),
      sizeMul: ee(1, 2, e.betSize),
      openWidthMin: e.volatility > 0.9 && e.looseness > 0.75 ? 85 : 0,
    },
  };
}
const Ua = {
    "folds-3bet": (e) => 1 - e.looseness,
    "river-fold": (e) => 1 - e.stubbornness,
    "no-river-bluff": (e) => 1 - e.bluffiness,
    "cbet-always": (e) => e.aggression,
    "overvalues-overpair": (e) => 0.3 + 0.4 * e.aggression,
    "double-barrel": (e) => e.bluffiness,
    "over-3bet-button": (e) => e.aggression * e.looseness,
    "never-folds-top-pair": (e) => e.stubbornness,
    "passive-raiser": (e) => 1 - e.aggression,
    "light-allin-call": (e) => e.stubbornness * e.aggression,
    "wild-sizing": (e) => e.betSize * e.aggression,
  },
  wr = Object.keys(Ua);
function kr(e, t, s) {
  const a = wr.map((o) => ({ q: o, w: Ua[o](e) + 0.05 })),
    n = [];
  for (let o = 0; o < s; o++) {
    const i = a.reduce((c, u) => c + u.w, 0);
    let r = t.next() * i,
      l = 0;
    for (; l < a.length - 1 && r >= a[l].w;) r -= a[l++].w;
    (n.push(a[l].q), a.splice(l, 1));
  }
  return n;
}
const ne = { looseness: 0.3, aggression: 0.6, bluffiness: 0.4, stubbornness: 0.4, betSize: 0.45, volatility: 0.4 },
  _t = Object.keys(ne),
  vr = 0.2,
  Sr = 0.2;
function _r(e) {
  const t = {
      looseness: ["tight", "loose"],
      aggression: ["passive", "aggressive"],
      bluffiness: ["honest", "bluffy"],
      stubbornness: ["foldy", "sticky"],
      betSize: ["small bets", "big bets"],
      volatility: ["cool", "hothead"],
    },
    a = _t
      .map((n) => ({ d: e[n] - ne[n], text: t[n][e[n] > ne[n] ? 1 : 0] }))
      .filter((n) => Math.abs(n.d) > Sr)
      .sort((n, o) => Math.abs(o.d) - Math.abs(n.d))
      .slice(0, 2);
  return a.length ? a.map((n) => n.text).join(", ") : "balanced";
}
const oa = ["Maya", "Ravi", "Jules", "Odette", "Kenji", "Bram", "Lena", "Tomas", "Priya", "Hugo", "Sana", "Dmitri"],
  ia = [0.15, 0.85];
function Mr(e, t = [], s = {}) {
  const a = (d) => pr(d + (e.next() + e.next() + e.next()) / 3 - 0.5),
    n = a(ne.looseness),
    o = a(ne.aggression + 0.3 * (n - ne.looseness)),
    i = {
      looseness: n,
      aggression: o,
      bluffiness: a(ne.bluffiness + 0.3 * (o - ne.aggression)),
      stubbornness: a(ne.stubbornness + 0.3 * (n - ne.looseness)),
      betSize: a(ne.betSize + 0.3 * (o - ne.aggression)),
      volatility: a(ne.volatility),
    },
    r = s.edgeCases !== !1,
    l = e.next() < vr && r;
  if (!r) for (const d of _t) i[d] = Math.min(ia[1], Math.max(ia[0], i[d]));
  l && (i[_t[e.int(_t.length)]] = e.next() < 0.5 ? 0.03 + 0.1 * e.next() : 0.87 + 0.1 * e.next());
  const c = l ? 2 : e.next() < 0.25 ? 0 : 1,
    u = oa.filter((d) => !t.includes(d)),
    h = u.length ? u : oa;
  return { name: h[e.int(h.length)], tag: _r(i), traits: i, quirks: kr(i, e, c) };
}
const hs = (e) => yr(e.traits, e.quirks);
function ra(e, t, s) {
  const a = s.length,
    n = s.indexOf(t),
    o = s.indexOf(e);
  if (n < 0 || o < 0) return "middle";
  const i = (o - n + a) % a;
  if (a === 2) return i === 0 ? "sb" : "bb";
  if (i === 0) return "button";
  if (i === 1) return "sb";
  if (i === 2) return "bb";
  if (i === a - 1) return "cutoff";
  const r = a - 4;
  return i - 3 < Math.ceil(r / 2) ? "early" : "middle";
}
const us = (e) => e.inHand && !e.folded;
function Ja(e) {
  const t = e.seats.filter((n) => n.inHand).map((n) => n.seat),
    s = e.seats.length,
    a = [];
  for (let n = 1; n <= s; n++) {
    const o = (e.bbSeat + n) % s;
    t.includes(o) && a.push(o);
  }
  return a;
}
function Ar(e, t) {
  const s = Ja(e),
    a = new Set(),
    n = new Set();
  for (const v of e.seats) v.inHand && v.allIn && v.committed > 0 && v.stack === 0 && n.add(v.seat);
  let o = "preflop",
    i = 0,
    r = 0,
    l = 0,
    c = null,
    u = null,
    h = null,
    d = null,
    b = null,
    m = null,
    p = null,
    g = 0;
  const k = (v, T) => {
    const w = s.indexOf(v);
    let M = 0;
    for (let R = w + 1; R < s.length; R++) {
      const A = e.seats[s[R]];
      !T.has(A.seat) && !(A.startStack <= Va(e, A.seat)) && M++;
    }
    return M;
  };
  for (const v of e.history)
    if (v.type === "street") ((o = v.street), (m = b), (b = null), (g = 0));
    else if (v.type === "acted") {
      const T = v.action;
      (T.type === "fold" && a.add(v.seat),
        o === "preflop" &&
          (T.type === "call"
            ? i === 0
              ? r++
              : l++
            : (T.type === "raise" || T.type === "bet") &&
              (i++, (l = 0), c === null && ((c = v.seat), (u = k(v.seat, a)), v.seat === t && (p = u)), (h = v.seat))),
        (T.type === "raise" || T.type === "bet") && ((d = v.seat), (b = v.seat), g++));
    }
  o === "flop" && b === null && m === null && (m = h);
  const y = e.seats[t];
  let _ = 0;
  if (e.street === "preflop") _ = k(t, a);
  else {
    const v = e.seats.length;
    for (let T = 1; T < v && t !== e.button; T++) {
      const w = (t + T) % v,
        M = e.seats[w];
      if ((us(M) && !M.allIn && _++, w === e.button)) break;
    }
  }
  const q = e.currentBet - y.bet > 0 && e.seats.some((v) => v.seat !== t && us(v) && v.allIn && v.bet > y.bet);
  return {
    playersBehind: _,
    limpers: r,
    callers: l,
    opener: c,
    openerBehind: u,
    facingAllIn: q,
    preflopAggressor: h,
    lastAggressor: d,
    hasInitiative: e.street !== "preflop" && m === t,
    currentBet: e.currentBet,
    myBet: y.bet,
    raisesThisStreet: e.street === "preflop" ? i : g,
    myOpenBehind: p,
  };
}
function Va(e, t) {
  let s = 0;
  for (const a of e.history) a.type === "posted" && a.seat === t && (s += a.amount);
  return s;
}
function Tr(e) {
  return !e || e.hands < st.minHands ? 1 : Math.min(st.looseMax, Math.max(st.looseMin, (e.vpip + 8) / (st.popVpip + 8)));
}
function la(e, t, s) {
  const a = e.blinds.bb,
    n = Ja(e),
    o = Tr(s),
    i = e.seats[t].startStack / a;
  let r = "preflop",
    l = 0,
    c = "none",
    u = 2;
  const h = new Set(),
    d = [];
  let b = 0,
    m = new Map(),
    p = 0,
    g = null,
    k = null;
  const y = new Set();
  for (let T = 0; T < e.history.length; T++) {
    const w = e.history[T];
    if (w.type === "posted")
      ((b += w.amount), w.kind !== "ante" && m.set(w.seat, (m.get(w.seat) ?? 0) + w.amount), (p = Math.max(p, m.get(w.seat) ?? 0)));
    else if (w.type === "returned") b -= w.amount;
    else if (w.type === "street") ((r = w.street), (m = new Map()), (p = 0), (g = k ?? (r === "flop" ? g : null)), (k = null));
    else if (w.type === "acted") {
      const M = w.action,
        R = m.get(w.seat) ?? 0,
        A = b;
      if ((w.allIn && y.add(w.seat), r === "preflop")) {
        if (w.seat === t) {
          if (M.type === "call")
            c =
              [...y].some(($) => $ !== t && (m.get($) ?? 0) >= p) && p >= 8 * a
                ? "callJam"
                : l === 0
                  ? "limp"
                  : l === 1
                    ? "call1"
                    : l === 2
                      ? "call2"
                      : "call3";
          else if (
            (M.type === "raise" || M.type === "bet") &&
            (w.allIn && M.amount <= 25 * a && l <= 1 ? (c = "jam") : (c = l === 0 ? "open" : l === 1 ? "raise2" : "raise3"), l === 0)
          ) {
            const O = n.indexOf(t);
            u = n.slice(O + 1).filter(($) => !h.has($)).length;
          }
        }
        (M.type === "raise" || M.type === "bet") && (l++, (k = w.seat));
      } else if (w.seat === t) {
        const O = r === "flop" ? 3 : r === "turn" ? 4 : 5;
        if (M.type === "check") {
          const $ = e.history[T + 1],
            I = !$ || $.type === "street" || $.type === "showdown" || $.type === "awarded";
          d.push({ boardLen: O, action: "check", size: 0, closing: I });
        } else if (M.type === "call") {
          const $ = p - R;
          d.push({ boardLen: O, action: "call", size: $ / Math.max(1, A - $) });
        } else
          M.type === "bet"
            ? d.push({ boardLen: O, action: "bet", size: M.amount / Math.max(1, A), initiative: g === t })
            : M.type === "raise" && d.push({ boardLen: O, action: "raise", size: (M.amount - p) / Math.max(1, A + (p - R)) });
      }
      (r !== "preflop" && (M.type === "bet" || M.type === "raise") && (k = w.seat),
        M.type === "call"
          ? ((b += M.amount), m.set(w.seat, R + M.amount))
          : (M.type === "bet" || M.type === "raise") && ((b += M.amount - R), m.set(w.seat, M.amount), (p = Math.max(p, M.amount))),
        M.type === "fold" && h.add(w.seat));
    }
  }
  const _ = st;
  let B = 1,
    q = 0,
    v = 1;
  switch (c) {
    case "none":
      ((B = 1), (q = _.checkCap), (v = _.capWeight));
      break;
    case "limp":
      ((B = _.limp * o), (q = _.limpCap), (v = _.capWeight));
      break;
    case "open":
      B = (tt(u, i) / 100) * o;
      break;
    case "jam":
      B = (Bt(u, Math.max(1, i)) / 100) * Math.sqrt(o);
      break;
    case "call1":
      ((B = (t === e.bbSeat ? _.bbDefend : _.coldCall) * o), (q = _.callCap), (v = _.capWeight));
      break;
    case "raise2":
      B = _.threeBet * Math.sqrt(o);
      break;
    case "call2":
      ((B = _.call3bet * o), (q = _.call3betCap), (v = _.capWeight));
      break;
    case "raise3":
      B = _.fourBet;
      break;
    case "call3":
      B = _.call4bet;
      break;
    case "callJam":
      B = _.callJam * Math.sqrt(o);
      break;
  }
  return { seat: t, top: Math.min(1, Math.max(0.01, B)), cap: q, capWeight: v, steps: d };
}
function Qa(e) {
  const { hand: t, legal: s, seat: a } = e,
    n = t.seats[a],
    o = n.hole,
    i = t.blinds.bb,
    r = t.street,
    l = t.seats.filter((k) => k.seat !== a && us(k)),
    c = t.seats.filter((k) => k.inHand).map((k) => k.seat),
    u = l.reduce((k, y) => Math.max(k, y.stack + y.bet), 0),
    h = Math.min(n.stack + n.bet, u > 0 ? u : n.stack + n.bet),
    d = Ar(t, a),
    b = t.seats.reduce((k, y) => k + y.committed, 0);
  let m = null,
    p = null;
  const g = () => l.map((k) => la(t, k.seat, e.opponents[k.seat]));
  if (r !== "preflop")
    (e.skipRandomEquity || (m = e.deps.equity(o, t.board, Math.max(1, l.length), e.rollouts, e.rng)),
      (p = e.deps.rangeEquity(o, t.board, g(), e.rollouts, e.rng)),
      e.skipRandomEquity && (m = p));
  else if (s.callAmount > 0 && (d.facingAllIn || s.callAmount >= Pa * n.stack)) {
    const k = l.filter((y) => y.committed > Va(t, y.seat) || y.allIn);
    p = e.deps.rangeEquity(
      o,
      [],
      (k.length ? k : l).map((y) => la(t, y.seat, e.opponents[y.seat])),
      e.rollouts,
      e.rng,
    );
  }
  return {
    seat: a,
    street: r,
    hole: o,
    board: [...t.board],
    pot: b,
    toCall: s.callAmount,
    minRaiseTo: s.minRaiseTo,
    maxRaiseTo: s.maxRaiseTo,
    canCheck: s.canCheck,
    stack: n.stack,
    bb: i,
    effectiveBB: h / i,
    position: ra(a, t.button, c),
    liveOpponents: l.length,
    raisesFaced: d.raisesThisStreet,
    equity: m,
    preflopPercentile: e.deps.preflopPercentile(o),
    opponents: e.opponents,
    bot: e.bot,
    params: e.params,
    skill: e.skill,
    lastAggressor: d.lastAggressor,
    aggressorPosition: d.lastAggressor !== null ? ra(d.lastAggressor, t.button, c) : null,
    startingStackBB: e.startingStack / i,
    rangeEquity: p,
    playersBehind: d.playersBehind,
    limpers: d.limpers,
    callers: d.callers,
    openerBehind: d.openerBehind,
    facingAllIn: d.facingAllIn,
    hasInitiative: d.hasInitiative,
    currentBet: d.currentBet,
    myBet: d.myBet,
    myOpenBehind: d.myOpenBehind,
    anteBB: (t.blinds.bbAnte ?? 0) / i + (t.blinds.ante * c.length) / i,
    dealtIn: c.length,
  };
}
const Ya = ["looseness", "aggression", "bluffiness", "stubbornness", "betSize", "volatility"],
  fs = { looseness: "Loose", aggression: "Aggr", bluffiness: "Bluff", stubbornness: "Stubb", betSize: "Size", volatility: "Volat" },
  jr = {
    "folds-3bet": "folds to 3-bets without QQ+ or AK",
    "river-fold": "folds the river to pot-sized bets",
    "no-river-bluff": "never bluffs the river",
    "cbet-always": "c-bets almost every flop",
    "overvalues-overpair": "overvalues overpairs on wet boards",
    "double-barrel": "double-barrels on scare cards",
    "over-3bet-button": "over-3-bets button opens",
    "never-folds-top-pair": "never folds top pair or a draw",
    "passive-raiser": "raises over a bet only with two pair+",
    "light-allin-call": "calls all-ins too light",
    "wild-sizing": "random min-raises and overbets",
  },
  Xa = 0.15,
  bs = 0.85;
function Za(e) {
  return Ya.filter((t) => e[t] < Xa || e[t] > bs).map((t) => ({ key: t, high: e[t] > bs }));
}
const qt = (e) =>
  Za(e)
    .map((t) => `${t.high ? "very high" : "very low"} ${fs[t.key].toLowerCase()}`)
    .join(", ");
function en(e) {
  return f(
    "div",
    { class: "traits" },
    ...Ya.map((t) => {
      const s = e[t] < Xa || e[t] > bs;
      return f(
        "div",
        { class: ["traits__item", s && "traits__item--edge"], title: `${fs[t]} ${Math.round(e[t] * 100)}%` },
        f("span", { class: "traits__name" }, fs[t]),
        f("span", { class: "traits__bar" }, f("span", { class: "traits__fill", style: `width:${Math.round(e[t] * 100)}%` })),
      );
    }),
  );
}
function Er(e) {
  const t = hs(e).slowplay;
  return f(
    "div",
    { class: "profile" },
    e.bio ? f("div", { class: "profile__bio" }, e.bio) : null,
    en(e.traits),
    f("div", { class: "profile__line" }, e.quirks.length ? `Quirks: ${e.quirks.map((s) => jr[s]).join("; ")}` : "No quirks"),
    f("div", { class: "profile__line" }, `Slowplay ${Math.round(t * 100)}% of monsters`),
  );
}
const Nt = (e) =>
    e && Za(e.traits).length
      ? f("span", { class: "edge-marker", "data-tip": `Edge case: ${qt(e.traits)}`, title: `Edge case: ${qt(e.traits)}` }, "!")
      : null,
  Br = {
    fold: "Fold",
    check: "Check",
    call: "Call",
    "raise-small": "Raise S",
    "raise-mid": "Raise M",
    "raise-big": "Raise L",
    "all-in": "All-in",
  },
  Ie = (e) => (e == null ? "–" : `${Math.round(e * 100)}%`);
function qr(e) {
  const t = Object.values(e.bots).sort((s, a) => s.seat - a.seat);
  return f(
    "div",
    { class: "panel internals-panel" },
    f("div", { class: "panel__title" }, "AI internals"),
    f(
      "div",
      { class: "internals" },
      ...t.map((s) => {
        var o;
        const a = (o = s.last) == null ? void 0 : o.decision,
          n = e.tournament.stacks[s.seat] === 0;
        return f(
          "div",
          { class: ["internals__bot", n && "internals__bot--out"] },
          f(
            "div",
            { class: "internals__row internals__row--head" },
            `Seat ${s.seat + 1} · ${dt(s)}${s.profile ? ` (${s.profile.tag})` : ""} · tilt ${Ie(s.tilt)}`,
            " ",
            Nt(s.profile),
          ),
          f("div", { class: "internals__bar", style: `width:${Math.round(s.tilt * 100)}%` }),
          s.profile ? Er(s.profile) : null,
          a && s.last
            ? f(
                "div",
                { class: "internals__detail" },
                f(
                  "div",
                  { class: "internals__row" },
                  `Hand ${s.last.handNumber} ${s.last.street}: ${a.action.type}${a.action.amount ? " " + a.action.amount : ""}`,
                ),
                f(
                  "div",
                  { class: "internals__row" },
                  `Equity ${Ie(a.debug.equity)} · pot odds ${Ie(a.debug.potOdds)} · eff. tilt ${Ie(a.debug.effectiveTilt)}`,
                ),
                f(
                  "div",
                  { class: "internals__row" },
                  `VPIP ${Math.round(s.vpip)}% · PFR ${Math.round(s.pfr)}% · AF ${s.af.toFixed(1)} · peak tilt ${Ie(s.peakTilt)}`,
                ),
                a.debug.note ? f("div", { class: "internals__row internals__row--note" }, a.debug.note) : null,
                ...Object.entries(a.odds).map(([i, r]) =>
                  f(
                    "div",
                    { class: "internals__row internals__row--odds" },
                    `${Br[i]} ${Ie(r)}`,
                    f("div", { class: "internals__bar", style: `width:${Math.round((r ?? 0) * 100)}%` }),
                  ),
                ),
              )
            : f("div", { class: "internals__row" }, "No decision yet"),
        );
      }),
    ),
  );
}
function $r(e, t, s = 0) {
  switch (e.type) {
    case "posted":
      return {
        text: `${t(e.seat)} posts ${e.kind === "sb" ? "the small blind" : e.kind === "bb" ? "the big blind" : "an ante"} ${G(e.amount)}`,
      };
    case "dealt":
      return e.seat === s ? { text: `You are dealt ${e.cards.map(Dt).join(" ")}` } : null;
    case "acted": {
      const a = t(e.seat),
        { type: n, amount: o } = e.action,
        i = e.allIn ? " (all-in)" : "";
      return n === "fold"
        ? { text: `${a} folds`, kind: "fold" }
        : n === "check"
          ? { text: `${a} checks` }
          : n === "call"
            ? { text: `${a} calls ${G(o)}${i}`, kind: e.allIn ? "allin" : void 0 }
            : { text: `${a} ${n === "bet" ? "bets" : "raises to"} ${G(o)}${i}`, kind: e.allIn ? "allin" : void 0 };
    }
    case "street":
      return e.street === "preflop" || e.street === "showdown" || e.street === "complete"
        ? null
        : { text: `— ${e.street[0].toUpperCase() + e.street.slice(1)}: ${e.board.map(Dt).join(" ")}` };
    case "returned":
      return { text: `${G(e.amount)} returned to ${t(e.seat)}` };
    case "showdown":
      return { text: "Showdown: " + e.reveals.map((a) => `${t(a.seat)} ${a.hole.map(Dt).join(" ")} (${a.rank.name})`).join(" · ") };
    case "awarded":
      return { text: `${t(e.seat)} ${e.seat === s ? "win" : "wins"} ${G(e.amount)}`, kind: "win" };
    case "busted":
      return { text: `${t(e.seat)} ${e.seat === s ? "are" : "is"} out in ${rt(e.place)} place`, kind: e.seat === s ? "fold" : void 0 };
  }
}
const Cr = 200;
class Rr {
  constructor() {
    Ls(this, "hands", []);
  }
  reset() {
    this.hands = [];
  }
  add(t, s, a) {
    if (s.length === 0 || a <= 0) return;
    const n = (i) => Ms(t, i);
    let o = this.hands[0];
    if (!o || o.handNumber !== a) {
      const i = t.tournament.hand;
      ((o = { handNumber: a, title: i ? Or(i, n, Ce(t.settings)) : `Hand ${a}`, lines: [] }),
        this.hands.unshift(o),
        this.hands.length > Cr && this.hands.pop());
    }
    for (const i of s) {
      const r = $r(i, n, Ce(t.settings));
      r && o.lines.push(r);
    }
  }
}
function Or(e, t, s) {
  const a = e.button === s ? "you are on the button" : `${t(e.button)} has the button`;
  return `Hand ${e.handNumber} · ${a} · blinds ${G(e.blinds.sb)}/${G(e.blinds.bb)}`;
}
function xr(e, t, s) {
  return f(
    "div",
    { class: "panel log-panel" },
    f("div", { class: "panel__title" }, "Hand log"),
    f(
      "div",
      { class: "log" },
      ...e.hands.map((a, n) => {
        const o = n === 0,
          i = f(
            "details",
            { class: ["log__hand", o && "log__hand--current"], open: o || t.has(a.handNumber) },
            f("summary", { class: "log-line" }, a.title),
            ...a.lines.map((r) => f("div", { class: ["log-line", r.kind && `log-line--${r.kind}`] }, r.text)),
          );
        return (o || i.addEventListener("toggle", () => s(a.handNumber, i.open)), i);
      }),
    ),
  );
}
const ca = ["#38c6ff", "#ffbd4a", "#6bf0a0", "#c9a0ff", "#ff6a58", "#f27bc4", "#b6e24b"],
  tn = (e) => (e === 0 ? "#ffffff" : ca[(e - 1) % ca.length]);
function Ir(e, t) {
  var m;
  const s = Math.max(((m = e[e.length - 1]) == null ? void 0 : m.hand) ?? 1, 1),
    a = e.flatMap((p) => t.map((g) => p.stacks[g] ?? 0)).filter((p) => p > 0),
    n = a.length ? Math.min(...a) : 0,
    o = a.length ? Math.max(...a) : 1,
    i = Math.max((o - n) / 5, o * 0.04, 1),
    r = 10 ** Math.floor(Math.log10(i)),
    l = [1, 2, 2.5, 5, 10].map((p) => p * r).find((p) => p >= i) ?? r * 10,
    c = Math.max(0, Math.floor((n - l * 0.5) / l) * l),
    u = Math.ceil((o + l * 0.5) / l) * l,
    h = [];
  for (let p = c; p <= u + 1e-6; p += l) h.push(p);
  const d = [];
  for (let p = 1; p < e.length; p++) {
    const g = e[p - 1],
      k = e[p];
    k.bb > g.bb && d.push({ after: g.hand, bb: k.bb });
  }
  const b = new Map();
  for (const p of t) {
    const g = e.find((k) => (k.stacks[p] ?? 0) === 0);
    g && b.set(p, g.hand);
  }
  return { maxHand: s, bottom: c, top: u, ticks: h, blindUps: d, outAt: b };
}
const Lr = "http://www.w3.org/2000/svg";
function te(e, t, s) {
  const a = document.createElementNS(Lr, e);
  for (const [n, o] of Object.entries(t)) a.setAttribute(n, String(o));
  return (s == null || s.appendChild(a), a);
}
const da = (e) => (e >= 1e6 ? `$${+(e / 1e6).toFixed(2)}M` : e >= 1e3 ? `$${+(e / 1e3).toFixed(1)}k` : `$${e}`);
function sn(e, t, s) {
  const a = f("div", { class: "stackchart" });
  if (e.length < 2) return (a.append(f("div", { class: "stackchart__empty" }, "Starts after the first hand.")), a);
  const n = t.map((w) => w.seat),
    o = Ir(e, n),
    i = e[e.length - 1],
    r = f("div", { class: "stackchart__legend" });
  ([...t]
    .sort((w, M) => (i.stacks[M.seat] ?? 0) - (i.stacks[w.seat] ?? 0))
    .forEach((w) => {
      const M = i.stacks[w.seat] ?? 0,
        R = f("i", {});
      ((R.style.background = w.color), r.append(f("span", {}, R, w.name + " ", f("b", {}, M ? G(M) : "Out"))));
    }),
    a.append(r));
  const l = 480,
    c = 300,
    u = 48,
    h = 12,
    d = 18,
    b = 26,
    m = (w) => u + (w / o.maxHand) * (l - u - h),
    p = (w) => d + (1 - (w - o.bottom) / (o.top - o.bottom)) * (c - d - b),
    g = (w) => Math.min(c - b, Math.max(d, p(w))),
    k = te("svg", { viewBox: `0 0 ${l} ${c}`, role: "img", "aria-label": "Each player's chips after every hand" });
  te("rect", { x: u - 4, y: d - 4, width: l - u - h + 8, height: c - d - b + 8 }, te("clipPath", { id: "stackClip" }, te("defs", {}, k)));
  for (const w of o.ticks)
    (te("line", { x1: u, x2: l - h, y1: p(w), y2: p(w), class: "stackchart__grid" }, k),
      (te("text", { x: u - 6, y: p(w) + 4, "text-anchor": "end", class: "stackchart__axis" }, k).textContent = da(w)));
  s >= o.bottom && s <= o.top && te("line", { x1: u, x2: l - h, y1: p(s), y2: p(s), class: "stackchart__start" }, k);
  let y = -99;
  for (const w of o.blindUps)
    (te("line", { x1: m(w.after), x2: m(w.after), y1: d, y2: c - b, class: "stackchart__blind" }, k),
      !(m(w.after) - y < 58) &&
        ((y = m(w.after)), (te("text", { x: m(w.after) + 3, y: d + 2, class: "stackchart__blindlab" }, k).textContent = `BB ${da(w.bb)}`)));
  let _ = -99;
  [...new Set([0, ...o.blindUps.map((w) => w.after), o.maxHand])]
    .sort((w, M) => w - M)
    .forEach((w, M, R) => {
      (m(w) - _ < 46 && M !== R.length - 1) ||
        ((_ = m(w)),
        (te("text", { x: m(w), y: c - 8, "text-anchor": "middle", class: "stackchart__axis" }, k).textContent =
          w === 0 ? "Start" : `Hand ${w}`));
    });
  const B = te("g", { "clip-path": "url(#stackClip)" }, k);
  for (const w of t) {
    const M = o.outAt.get(w.seat),
      R = M === void 0 ? e : e.filter(($) => $.hand <= M),
      A = R.map(($, I) => `${I ? "L" : "M"}${m($.hand).toFixed(1)} ${p($.stacks[w.seat] ?? 0).toFixed(1)}`).join(" ");
    te(
      "path",
      {
        d: A,
        fill: "none",
        stroke: w.color,
        "stroke-width": w.seat === 0 ? 2.5 : 1.8,
        "stroke-linejoin": "round",
        "stroke-linecap": "round",
      },
      B,
    );
    const O = R[R.length - 1];
    M === void 0
      ? te("circle", { cx: m(O.hand), cy: p(O.stacks[w.seat] ?? 0), r: 3.5, fill: w.color, class: "stackchart__dot" }, k)
      : te("circle", { cx: m(O.hand), cy: g(0), r: 3.5, fill: "none", stroke: w.color, "stroke-width": 2 }, k);
  }
  const q = te("line", { y1: d, y2: c - b, class: "stackchart__cross", visibility: "hidden" }, k),
    v = f("div", { class: "stackchart__tip" }),
    T = te("rect", { x: u, y: d, width: l - u - h, height: c - d - b, fill: "transparent" }, k);
  return (
    T.addEventListener("mousemove", (w) => {
      const M = k.getBoundingClientRect(),
        R = ((w.clientX - M.left) * l) / M.width,
        A = e.reduce(($, I) => (Math.abs(m(I.hand) - R) < Math.abs(m($.hand) - R) ? I : $));
      (q.setAttribute("x1", String(m(A.hand))),
        q.setAttribute("x2", String(m(A.hand))),
        q.setAttribute("visibility", "visible"),
        v.replaceChildren(
          f("div", {}, A.hand ? `After hand ${A.hand} · blinds ${G(A.sb)}/${G(A.bb)}` : "Start"),
          ...[...t]
            .sort(($, I) => (A.stacks[I.seat] ?? 0) - (A.stacks[$.seat] ?? 0))
            .map(($) => {
              const I = f("i", {});
              I.style.background = $.color;
              const P = o.outAt.get($.seat),
                D = A.stacks[$.seat] ?? 0;
              return f("div", {}, f("span", {}, I, $.name), f("span", {}, D ? G(D) : P !== void 0 ? `Out (hand ${P})` : "Out"));
            }),
        ),
        (v.style.display = "block"));
      const O = (m(A.hand) * M.width) / l + (M.left - a.getBoundingClientRect().left);
      ((v.style.left = `${Math.max(0, Math.min(O + 12, a.clientWidth - v.offsetWidth))}px`), (v.style.top = `${r.offsetHeight + 8}px`));
    }),
    T.addEventListener("mouseleave", () => {
      (q.setAttribute("visibility", "hidden"), (v.style.display = "none"));
    }),
    a.append(k, v),
    a
  );
}
function Nr(e, t, s) {
  const a = e.placements.length,
    n = (l) =>
      l.archetype === "human"
        ? "You"
        : `Seat ${l.seat + 1} · ${dt({ archetype: l.archetype, ...(l.profile ? { profile: l.profile } : {}) })}`,
    o = (l) => `${Math.round(l)}%`,
    i = e.placements.find((l) => l.archetype === "human"),
    r = e.settings.botsOnly;
  return f(
    "div",
    { class: "screen screen--results" },
    f(
      "div",
      { class: "panel results-panel" },
      f(
        "div",
        { class: "panel__title" },
        f("span", { class: `icon icon--sm icon-${r || e.humanPlace === 1 ? "trophy" : "skull"}`, "aria-hidden": "true" }),
        " ",
        r
          ? `${n(e.placements[0])} won the tournament`
          : e.humanPlace === 1
            ? "You won the tournament"
            : `You finished ${rt(e.humanPlace)} of ${a}`,
        e.cheat ? f("span", { class: "badge badge--cheat" }, "cheat run") : null,
      ),
      f(
        "div",
        { class: "panel__body" },
        f(
          "div",
          { class: "results__summary" },
          `${e.handsPlayed} hands · ${r ? "" : `your biggest pot ${G(e.humanBiggestPot)} · `}seed ${e.seed}`,
        ),
        i
          ? f("div", { class: "results__summary results__me" }, `Your play: VPIP ${o(i.vpip)} · PFR ${o(i.pfr)} · AF ${i.af.toFixed(1)}`)
          : null,
        f(
          "div",
          { class: "results" },
          f(
            "div",
            { class: "results__row results__row--head" },
            f("span", {}, "Place"),
            f("span", {}, "Player"),
            f("span", {}, "VPIP"),
            f("span", {}, "PFR"),
            f("span", {}, "AF"),
            f("span", {}, "Peak tilt"),
          ),
          ...e.placements.map((l) =>
            f(
              "div",
              { class: ["results__row", l.archetype === "human" && "results__row--human"] },
              f(
                "span",
                {},
                l.place === 1 ? f("span", { class: "icon icon--sm icon-crown icon--glow", role: "img", "aria-label": "Winner" }) : null,
                " ",
                rt(l.place),
              ),
              f(
                "span",
                { class: "results__player" },
                f(
                  "span",
                  {},
                  f("span", {
                    class: `icon icon--sm icon-${l.archetype} icon--${l.archetype === "mix" ? "tag" : l.archetype}`,
                    "aria-hidden": "true",
                  }),
                  " ",
                  n(l),
                  " ",
                  Nt(l.profile),
                ),
                l.profile
                  ? f("span", { class: "results__tag" }, l.profile.tag + (qt(l.profile.traits) ? ` · ${qt(l.profile.traits)}` : ""))
                  : null,
                l.profile ? en(l.profile.traits) : null,
              ),
              f("span", {}, o(l.vpip)),
              f("span", {}, o(l.pfr)),
              f("span", {}, l.af.toFixed(1)),
              f("span", {}, l.archetype === "human" ? "–" : o(l.peakTilt * 100)),
            ),
          ),
        ),
        e.stackHistory && e.stackHistory.length > 1
          ? f(
              "div",
              { class: "results__chart" },
              sn(
                e.stackHistory,
                e.placements.map((l) => ({ seat: l.seat, name: l.archetype === "human" ? "You" : l.name, color: tn(l.seat) })),
                e.settings.startingStack,
              ),
            )
          : null,
        f(
          "div",
          { class: "results__actions" },
          f("button", { class: "btn btn--primary", onclick: t }, "Play again (new seed)"),
          f("button", { class: "btn", onclick: s }, "Back to setup"),
        ),
      ),
    ),
  );
}
const ha = (e) =>
  f(
    "div",
    { class: "results__row history__row" },
    f("span", {}, `${rt(e.humanPlace)} / ${e.players}`),
    f("span", {}, e.bots.map((t) => ct[t]).join(", ") || "–"),
    f("span", {}, `${e.handsPlayed} hands`),
    f("span", {}, e.difficulty),
    f("span", {}, new Date(e.at).toLocaleDateString()),
  );
function Pr(e) {
  if (e.length === 0) return null;
  const t = e.filter((a) => !a.cheat),
    s = e.filter((a) => a.cheat);
  return f(
    "div",
    { class: "panel history" },
    f("div", { class: "panel__title" }, "Recent results"),
    f(
      "div",
      { class: "panel__body" },
      t.length ? f("div", { class: "results" }, ...t.map(ha)) : f("div", {}, "No fair runs yet."),
      s.length
        ? f(
            "div",
            { class: "history__cheat" },
            f("span", { class: "badge badge--cheat" }, "cheat runs"),
            f("div", { class: "results" }, ...s.map(ha)),
          )
        : null,
    ),
  );
}
function ke(e, t, s) {
  const a = f("select", { class: "select" }, ...t.map(([n, o]) => f("option", { value: String(n), selected: n === e }, o)));
  return (a.addEventListener("change", () => s(a.value)), a);
}
const fe = (e, t) => f("label", { class: "field" }, f("span", { class: "field__label" }, e), t);
function Fr({ settings: e, onChange: t, onStart: s, preview: a, previewSeed: n, onReroll: o }) {
  const i = (y) => t({ ...e, ...y }),
    r = [["mix", "Mix (random traits)"], ["random", "Random preset"], ...ze.map((y) => [y, ct[y]])],
    l = Array.from({ length: e.bots }, (y, _) =>
      fe(
        `Seat ${_ + 2}`,
        ke(e.archetypes[_] ?? "mix", r, (B) => {
          const q = [...e.archetypes];
          ((q[_] = B), i({ archetypes: q }));
        }),
      ),
    ),
    c = () => i({ archetypes: Array.from({ length: Fe }, (y, _) => (_ < 5 ? ze[_] : "mix")) }),
    u = () => i({ archetypes: Array.from({ length: Fe }, () => ze[Math.floor(Math.random() * ze.length)]) }),
    h = () => i({ archetypes: Array.from({ length: Fe }, () => "mix") }),
    d = matchMedia("(max-width: 600px)").matches ? rs : Fe,
    b = f("input", {
      class: "select",
      type: "text",
      inputmode: "numeric",
      placeholder: "random",
      value: e.seed ?? "",
      "aria-label": "Seed",
    }),
    m = () => {
      const y = Number.parseInt(b.value, 10);
      return Number.isFinite(y) ? y : null;
    };
  (b.addEventListener("change", () => i({ seed: m() })),
    b.addEventListener("input", () => {
      b.value.trim() === "" && e.seed !== null && i({ seed: null });
    }));
  const p = m() ?? n,
    g = a ? a(e, p) : [],
    k = g.length
      ? f(
          "div",
          { class: "panel setup-preview" },
          f(
            "div",
            { class: "panel__title" },
            `Your table · seed ${p}`,
            f(
              "button",
              { class: "btn btn--ghost", onclick: o, "data-tip": e.seed === null ? "New random table" : "Back to a random seed" },
              e.seed === null ? "Reroll" : "Random",
            ),
          ),
          f(
            "div",
            { class: "panel__body setup-preview__list" },
            ...g.map((y) => {
              var _;
              return f(
                "div",
                { class: "setup-preview__bot" },
                f(
                  "div",
                  { class: "setup-preview__head" },
                  f("span", { class: `icon icon--sm icon-${y.kind} icon--${y.kind === "mix" ? "tag" : y.kind}`, "aria-hidden": "true" }),
                  ` Seat ${y.seat + 1} · `,
                  f("b", {}, y.name),
                  y.profile ? ` · ${y.profile.tag}` : " · preset",
                  " ",
                  Nt(y.profile),
                ),
                (_ = y.profile) != null && _.bio ? f("div", { class: "profile__bio" }, y.profile.bio) : null,
              );
            }),
          ),
        )
      : null;
  return f(
    "div",
    { class: "screen screen--setup" },
    f(
      "div",
      { class: "panel setup" },
      f("div", { class: "panel__title" }, "New tournament"),
      f(
        "div",
        { class: "panel__body setup__body" },
        f(
          "div",
          { class: "setup__col" },
          fe(
            "Mode",
            ke(
              e.botsOnly ? "watch" : "play",
              [
                ["play", "Play"],
                ["watch", "Watch (bots only)"],
              ],
              (y) => i({ botsOnly: y === "watch" }),
            ),
          ),
          fe(
            "Bots",
            ke(
              Math.min(e.bots, d),
              Array.from({ length: d }, (y, _) => _ + 1).map((y) => [y, e.botsOnly ? `${y + 1} players` : `${y} (${y + 1} players)`]),
              (y) => i({ bots: Number(y) }),
            ),
          ),
          fe(
            "Starting depth",
            ke(
              e.depthBB,
              Oa.map((y) => [y, `${y} big blinds${y === 50 ? " (short)" : y === 200 ? " (deep)" : y === 400 ? " (very deep)" : ""}`]),
              (y) => i({ depthBB: Number(y) }),
            ),
          ),
          fe(
            "Blinds",
            ke(
              e.blindSpeed,
              [
                ["standard", "Standard (10 hands)"],
                ["quick", "Quick (5 hands)"],
                ["turbo", "Turbo (3 hands)"],
              ],
              (y) => i({ blindSpeed: y }),
            ),
          ),
          fe(
            "Antes",
            ke(
              String(e.anteFrom),
              Ra.map((y) => [String(y), y === null ? "Off" : y === 1 ? "Big blind ante from level 1" : `Big blind ante from level ${y}`]),
              (y) => i({ anteFrom: y === "null" ? null : Number(y) }),
            ),
          ),
          fe(
            "Edge cases",
            ke(
              e.edgeCases ? "on" : "off",
              [
                ["on", "On (some extreme bots)"],
                ["off", "Off (all bots normal range)"],
              ],
              (y) => i({ edgeCases: y === "on" }),
            ),
          ),
          fe(
            "Difficulty",
            ke(
              e.difficulty,
              [
                ["easy", "Easy"],
                ["normal", "Normal"],
                ["hard", "Hard"],
              ],
              (y) => i({ difficulty: y }),
            ),
          ),
          fe(
            "Bot speed",
            ke(
              e.botSpeed,
              [
                ["slow", "Slow"],
                ["normal", "Normal"],
                ["fast", "Fast"],
                ["veryfast", "Very fast"],
                ["instant", "Instant"],
              ],
              (y) => i({ botSpeed: y }),
            ),
          ),
          fe("Seed (optional)", b),
        ),
        f(
          "div",
          { class: "setup__col" },
          f(
            "div",
            { class: "setup__row" },
            f("button", { class: "btn", onclick: c }, "One of each"),
            f("button", { class: "btn", onclick: u }, "Randomize"),
            f("button", { class: "btn", onclick: h }, "All mix"),
          ),
          ...l,
        ),
      ),
      f(
        "div",
        { class: "setup__actions" },
        f(
          "button",
          { class: "btn btn--primary", onclick: () => s({ ...e, seed: m() }) },
          e.botsOnly ? "Watch tournament" : "Start tournament",
        ),
      ),
    ),
    k,
  );
}
const an = "poker.settings.v1",
  nn = "poker.results.v1",
  on = 20;
function zr() {
  try {
    const e = globalThis.localStorage;
    return (e.setItem("poker.probe", "1"), e);
  } catch {
    return null;
  }
}
const pt = (e, t, s) => (t.includes(e) ? e : s),
  ua = (e, t, s, a) => (typeof e == "number" && Number.isFinite(e) ? Math.min(s, Math.max(t, Math.round(e))) : a);
function rn(e) {
  const t = e && typeof e == "object" ? e : {},
    s = ["random", "mix", ...ze],
    a = Array.isArray(t.archetypes) ? t.archetypes : [];
  return {
    bots: ua(t.bots, 1, Fe, we.bots),
    archetypes: Array.from({ length: Fe }, (n, o) => pt(a[o], s, "mix")),
    startingStack: ua(t.startingStack, 100, 1e7, we.startingStack),
    depthBB: typeof t.depthBB == "number" && Oa.includes(t.depthBB) ? t.depthBB : we.depthBB,
    blindSpeed: pt(t.blindSpeed, ["standard", "quick", "turbo"], we.blindSpeed),
    botsOnly: t.botsOnly === !0,
    edgeCases: typeof t.edgeCases == "boolean" ? t.edgeCases : we.edgeCases,
    anteFrom: t.anteFrom === null ? null : typeof t.anteFrom == "number" && Ra.includes(t.anteFrom) ? t.anteFrom : we.anteFrom,
    difficulty: pt(t.difficulty, ["easy", "normal", "hard"], we.difficulty),
    botSpeed: pt(t.botSpeed, ["slow", "normal", "fast", "veryfast", "instant"], we.botSpeed),
    seed: typeof t.seed == "number" && Number.isInteger(t.seed) ? t.seed : null,
    volume: typeof t.volume == "number" && Number.isFinite(t.volume) ? Math.min(1, Math.max(0, t.volume)) : we.volume,
    muted: t.muted === !0,
  };
}
function ln(e, t) {
  if (!e) return null;
  try {
    const s = e.getItem(t);
    return s ? JSON.parse(s) : null;
  } catch {
    return null;
  }
}
function cn(e, t, s) {
  try {
    e == null || e.setItem(t, JSON.stringify(s));
  } catch {}
}
const Hr = (e) => rn(ln(e, an)),
  Le = (e, t) => cn(e, an, t);
function Wr(e) {
  if (!e || typeof e != "object") return null;
  const t = e,
    s = (c) => (typeof c == "number" && Number.isFinite(c) ? c : null),
    a = s(t.at),
    n = s(t.seed),
    o = s(t.players),
    i = s(t.humanPlace),
    r = s(t.handsPlayed);
  if (a === null || n === null || o === null || i === null || r === null) return null;
  const l = rn(t);
  return {
    at: a,
    seed: n,
    players: o,
    humanPlace: i,
    handsPlayed: r,
    humanBiggestPot: s(t.humanBiggestPot) ?? 0,
    cheat: t.cheat === !0,
    blindSpeed: l.blindSpeed,
    difficulty: l.difficulty,
    startingStack: l.startingStack,
    bots: (Array.isArray(t.bots) ? t.bots : []).filter((c) => c === "mix" || ze.includes(c)),
  };
}
function dn(e) {
  const t = ln(e, nn);
  return Array.isArray(t)
    ? t
        .map(Wr)
        .filter((s) => s !== null)
        .slice(0, on)
    : [];
}
function Dr(e, t) {
  const s = e.placements.filter((a) => a.archetype !== "human").sort((a, n) => a.seat - n.seat);
  return {
    at: t,
    seed: e.seed,
    players: e.placements.length,
    humanPlace: e.humanPlace,
    handsPlayed: e.handsPlayed,
    humanBiggestPot: e.humanBiggestPot,
    cheat: e.cheat,
    blindSpeed: e.settings.blindSpeed,
    difficulty: e.settings.difficulty,
    startingStack: e.settings.startingStack,
    bots: s.map((a) => a.archetype),
  };
}
function Kr(e, t, s = Date.now()) {
  const a = [Dr(t, s), ...dn(e)].slice(0, on);
  return (cn(e, nn, a), a);
}
const Me = [1, 5, 25, 100, 500, 1e3, 5e3, 25e3, 1e5, 5e5, 1e6],
  fa = ["d1", "d5", "d25", "d100", "d500", "d1k", "d5k", "d25k", "d100k", "d500k", "d1m"];
function Gr(e, t = {}) {
  const s = t.maxCols ?? 4,
    a = t.maxHigh ?? 8,
    n = Math.floor(e);
  if (!(n > 0)) return [];
  const o = s * a,
    i = t.ref > 0 ? Math.min(o, Math.max(1, Math.round(o * 0.5 * Math.pow(n / t.ref, 0.6)))) : 1;
  let r = 0,
    l = 1 / 0;
  for (let h = 0; h < Me.length && !(Me[h] > n); h++) {
    const d = Math.abs(Math.log(n / Me[h] / i));
    d <= l && ((l = d), (r = h));
  }
  const c = [];
  let u = n;
  for (let h = r; h >= 0 && c.length < s; h--) {
    let d = Math.floor(u / Me[h]);
    if (!(d <= 0))
      if (h === r) {
        const b = Math.min(s, Math.ceil(d / a));
        d = Math.min(d, b * a);
        const m = Math.floor(d / b),
          p = d % b;
        for (let g = 0; g < b; g++) c.push({ d: Me[h], cls: fa[h], n: m + (g < p ? 1 : 0) });
        u -= d * Me[h];
      } else ((d = Math.min(d, a)), c.push({ d: Me[h], cls: fa[h], n: d }), (u -= d * Me[h]));
  }
  return c;
}
function Ur(e, t = {}) {
  const s = t.label ?? Math.floor(e).toLocaleString("en-US"),
    a = Gr(e, t)
      .map((o) => `<i class="chips__col chips__col--${o.cls}" style="--n:${o.n}"></i>`)
      .join("");
  return `<span class="${["chips", t.size ? `chips--${t.size}` : "", t.animate ? "chips--anim" : ""].filter(Boolean).join(" ")}" role="img" aria-label="${s}" data-amount="${Math.floor(e)}">${a}</span>`;
}
const $t = (e) => Math.max(0, Math.floor(e)).toLocaleString("en-US");
function hn(e) {
  return $t(e)
    .split("")
    .map((t) => (t === "," ? { sep: "," } : { digit: Number(t) }));
}
function Jr(e) {
  return e === "coin" ? " ticker--coin" : e === "$" || e === "usd" ? " ticker--usd" : "";
}
function Vr(e, t = {}) {
  const s = hn(e);
  let a = s.filter((i) => "digit" in i).length;
  const n = s
    .map((i) =>
      i.sep ? `<span class="ticker__sep">${i.sep}</span>` : `<span class="ticker__digit" style="--d:${i.digit};--i:${--a}"></span>`,
    )
    .join("");
  return `<span class="${`ticker${Jr(t.cur)}${t.size ? ` ticker--${t.size}` : ""}${t.bare ? " ticker--bare" : ""}`}" role="img" aria-label="${$t(e)}" data-value="${Math.max(0, Math.floor(e))}"><span class="ticker__cur"></span>${n}</span>`;
}
function ba(e, t, s = {}) {
  const a = Math.max(0, Math.floor(t)),
    n = e.dataset.value === void 0 ? null : Number(e.dataset.value),
    o = hn(a),
    i = o.filter((l) => "digit" in l).length,
    r = e.querySelectorAll(".ticker__digit").length;
  if (n === null || r !== i) {
    const l = document.createElement("div");
    l.innerHTML = Vr(a, s);
    const c = l.firstElementChild;
    if ((e.classList.add(...c.className.split(" ")), (e.innerHTML = c.innerHTML), e.setAttribute("role", "img"), n === null)) {
      const u = e.querySelectorAll(".ticker__digit"),
        h = [...u].map((d) => d.style.getPropertyValue("--d"));
      (u.forEach((d) => d.style.setProperty("--d", "0")), e.offsetWidth, u.forEach((d, b) => d.style.setProperty("--d", h[b])));
    }
  } else {
    const l = e.querySelectorAll(".ticker__digit");
    let c = 0;
    for (const u of o) "digit" in u && l[c++].style.setProperty("--d", String(u.digit));
  }
  if ((e.setAttribute("aria-label", $t(a)), (e.dataset.value = String(a)), n !== null && n !== a)) {
    const l = a > n ? "up" : "down";
    if (
      (e.classList.remove("ticker--up", "ticker--down"),
      e.offsetWidth,
      e.classList.add(`ticker--${l}`),
      clearTimeout(e._tickerT),
      (e._tickerT = setTimeout(() => e.classList.remove("ticker--up", "ticker--down"), 1300)),
      s.delta)
    ) {
      const c = document.createElement("span");
      ((c.className = `ticker__delta ticker__delta--${l}`),
        (c.textContent = `${l === "up" ? "+" : "-"}${$t(Math.abs(a - n))}`),
        e.appendChild(c),
        c.addEventListener("animationend", () => c.remove()));
    }
  }
}
const ps = new Map(),
  ms = new Set();
function Qr(e, t, s = {}) {
  const a = document.createElement("span"),
    n = ps.get(e) ?? t;
  return (ps.set(e, t), ba(a, n, { bare: !0, ...s }), n !== t && requestAnimationFrame(() => ba(a, t, { bare: !0, ...s })), a);
}
function pa(e, t = {}) {
  const s = document.createElement("span");
  return ((s.innerHTML = Ur(e, t)), s.firstElementChild);
}
function gs(e) {
  return ms.has(e) ? !1 : (ms.add(e), !0);
}
function Yr() {
  (ms.clear(), ps.clear());
}
function un(e) {
  var n;
  const t = new Map();
  for (const o of e.history) if (o.type === "showdown") for (const i of o.reveals) t.set(i.seat, i);
  const s = new Set();
  for (const o of e.history) o.type === "awarded" && o.amount > 0 && s.add(o.seat);
  const a = new Set();
  for (const o of s) (n = t.get(o)) == null || n.rank.best5.forEach((i) => a.add(i));
  return { reveals: t, winners: s, winCards: a };
}
function ma(e, t) {
  for (let s = e.history.length - 1; s >= 0; s--) {
    const a = e.history[s];
    if (a.type === "acted" && a.seat === t) {
      const { type: n, amount: o } = a.action;
      return a.allIn
        ? "All-in"
        : n === "fold"
          ? "Fold"
          : n === "check"
            ? "Check"
            : n === "call"
              ? `Call ${G(o)}`
              : `${n === "bet" ? "Bet" : "Raise"} ${G(o)}`;
    }
  }
  return "";
}
function ys(e, t = {}) {
  const s = t.deal ? `--dx:${t.dx ?? 0}cqw;--dy:${t.dy ?? 0}cqh;animation-delay:${t.delay ?? 0}ms` : void 0,
    a = ["card", t.deal && "card--dealt", t.win && "card--win", t.dim && "card--dim"];
  return e === null ? f("div", { class: [...a, "card--back"], style: s }) : f("div", { class: a, style: s, ...Qn(e) });
}
const Xr = { Fold: "fold", Check: "check", Call: "call", Bet: "bet", Raise: "raise", "All-in": "allin" };
function Zr(e) {
  const t = Xr[e.split(" ")[0]];
  return f("span", { class: "seat__action" }, t ? f("span", { class: `icon icon--sm icon-${t}`, "aria-hidden": "true" }) : null, e);
}
const fn = () => typeof matchMedia == "function" && matchMedia("(max-width: 600px)").matches,
  Ct = (e, t, s) =>
    fn() ? f("span", { class: "num" }, ((s == null ? void 0 : s.cur) ?? "") + Math.round(t).toLocaleString("en-US")) : Qr(e, t, s);
function el(e, t, s, a) {
  var $, I;
  const n = e.tournament.config.startingStack,
    o = e.tournament.config.seats.length,
    i = ((90 + (360 * t.seat) / o) * Math.PI) / 180,
    r = typeof matchMedia == "function" && matchMedia("(max-width: 600px)").matches,
    l = 50 + (r ? 35 : 40) * Math.cos(i),
    c = 50 + (r ? 40 : 38) * Math.sin(i),
    u = 50 - l,
    h = 50 - c,
    d = (t.seat - s.button + o) % o,
    b = s.street === "complete",
    m = un(s),
    p = b && ((($ = s.payouts) == null ? void 0 : $[t.seat]) ?? 0) > 0,
    g = !t.inHand,
    k = t.seat === Ce(e.settings),
    y = m.reveals.get(t.seat),
    _ = k || !!y || (a && t.inHand),
    B = t.inHand && (!t.folded || k),
    q = b && m.winners.size > 0 && !!y && !p,
    v = [];
  B &&
    t.hole &&
    t.hole.forEach((P, D) => {
      const Z = { deal: gs(`${s.handNumber}:hole:${t.seat}:${D}`), dx: u, dy: h, delay: d * 70 + D * 40 };
      _
        ? v.push(ys(P, { ...Z, win: p && m.winCards.has(P), dim: t.folded || q || (p && m.winCards.size > 0 && !m.winCards.has(P)) }))
        : (k === !1 && fn()) || v.push(ys(null, Z));
    });
  const T = e.bots[t.seat],
    w = ((I = s.payouts) == null ? void 0 : I[t.seat]) ?? 0,
    M = g ? "Out" : b ? (w > 0 ? `Wins ${G(w)}` : y ? "" : ma(s, t.seat)) : ma(s, t.seat),
    R = k ? "human" : ((T == null ? void 0 : T.archetype) ?? "tag"),
    A = p && w > 0 && gs(`${s.handNumber}:prize:${t.seat}`),
    O =
      t.bet > 0
        ? f("span", { class: "seat__bet seat__bet--pile" }, pa(t.bet, { ref: n }), Ct(`bet${t.seat}`, t.bet, { size: "sm" }))
        : null;
  return f(
    "div",
    {
      class: [
        "seat",
        k && "seat--human",
        s.toAct === t.seat && "seat--acting",
        t.folded && "seat--folded",
        g && "seat--busted",
        p && "seat--winner",
      ],
      style: `left:${l}%;top:${c}%`,
      "data-seat": t.seat,
      ...(T != null && T.profile && T.profile.hook
        ? { role: "button", tabindex: 0, "aria-label": `${T.profile.name}. Open bio`, onclick: () => showBio(T.profile) }
        : {}),
    },
    f(
      "span",
      { class: "seat__id" },
      f("span", { class: `icon icon--sm icon-${R} icon--${R}`, "aria-hidden": "true" }),
      f("span", { class: ["seat__label", Wn(e, t.seat)], title: Ms(e, t.seat) }, k ? "You" : T ? dt(T) : `Seat ${t.seat + 1}`),
      T ? Nt(T.profile) : null,
    ),
    f("div", { class: "seat__cards" }, ...v),
    g ? f("span", { class: "seat__chips" }, f("span", { class: "icon icon-skull icon--lg", role: "img", "aria-label": "Out" })) : null,
    g ? null : f("span", { class: "seat__stack", "aria-label": G(t.stack) }, Ct(`stack${t.seat}`, t.stack, { size: "sm" })),
    O,
    A ? f("span", { class: "seat__prize", style: `--dx:${u}cqw;--dy:${h}cqh` }, pa(w, { ref: n, size: "sm" })) : null,
    Zr(M + (y ? ` ${y.rank.name}` : "")),
    f(
      "div",
      { class: "seat__markers" },
      s.button === t.seat ? f("span", { class: "marker marker--dealer", "data-tip": "Dealer" }, "D") : null,
      s.sbSeat === t.seat ? f("span", { class: "marker marker--sb", "data-tip": "Small blind" }, "SB") : null,
      s.bbSeat === t.seat ? f("span", { class: "marker marker--bb", "data-tip": "Big blind" }, "BB") : null,
    ),
    T
      ? f(
          "div",
          { class: "tilt-bar", title: `Tilt ${Math.round(T.tilt * 100)}%` },
          f("div", { class: "tilt-bar__fill", style: `width:${Math.round(T.tilt * 100)}%` }),
        )
      : null,
  );
}
function tl(e, t) {
  const s = e.tournament.hand,
    a = un(s),
    n = s.street === "complete";
  let o = 0;
  const i = s.board.map((c) => {
      const u = gs(`${s.handNumber}:board:${c}`);
      return ys(c, {
        deal: u,
        dx: 0,
        dy: -30,
        delay: u ? o++ * 110 : 0,
        win: n && a.winCards.has(c),
        dim: n && a.winCards.size > 0 && !a.winCards.has(c),
      });
    }),
    r = Dn(s),
    l = s.seats.length > (e.settings.botsOnly ? 6 : 7);
  return f(
    "div",
    { class: ["felt", l && "felt--crowd"] },
    ...s.seats.map((c) => el(e, c, s, t)),
    f(
      "div",
      { class: "felt__center" },
      f("div", { class: "board" }, ...i),
      f(
        "div",
        { class: "pot" },
        f(
          "span",
          { class: "pot__main", role: "img", "aria-label": `Pot ${G(r.main)}` },
          f("span", { class: "icon icon-pot", "aria-hidden": "true" }),
          Ct("pot", r.main, { size: "lg", bare: !1, cur: "$" }),
        ),
        ...r.side.map((c, u) =>
          f(
            "span",
            { class: "pot__side", "aria-label": `Side pot ${u + 1} ${G(c)}` },
            f("span", { class: "icon icon--sm icon-stack", "aria-hidden": "true" }),
            " ",
            Ct(`side${u}`, c, { size: "sm" }),
          ),
        ),
      ),
      f(
        "div",
        { class: "blind-clock" },
        f("span", { class: "icon icon--sm icon-clock", "aria-hidden": "true" }),
        ` Hand ${s.handNumber} · ${Kn(e)}`,
      ),
    ),
  );
}
const ve = 371293,
  Se = 28561,
  nt = 2197,
  bn = 169,
  Pt = 8192,
  He = new Uint8Array(Pt),
  ot = new Int8Array(Pt).fill(-1),
  Ve = [new Int32Array(0)];
for (let e = 1; e <= 5; e++) Ve.push(new Int32Array(Pt));
for (let e = 0; e < Pt; e++) {
  He[e] = (e & 1) + He[e >> 1];
  let t = e,
    s = 0;
  for (let a = 1; a <= 5; a++) {
    if (t !== 0) {
      const n = 31 - Math.clz32(t);
      ((s = s * 13 + n), (t ^= 1 << n));
    } else s *= 13;
    Ve[a][e] = s;
  }
  for (let a = 12; a >= 4; a--) {
    const n = 31 << (a - 4);
    if ((e & n) === n) {
      ot[e] = a;
      break;
    }
  }
  ot[e] < 0 && (e & 4111) === 4111 && (ot[e] = 3);
}
const ga = Ve[1],
  sl = Ve[2],
  al = Ve[3],
  ya = Ve[5],
  Ne = (e) => 31 - Math.clz32(e);
function Ge(e, t, s, a) {
  const n = e | t | s | a;
  let o = 0;
  if ((He[e] >= 5 ? (o = e) : He[t] >= 5 ? (o = t) : He[s] >= 5 ? (o = s) : He[a] >= 5 && (o = a), o !== 0)) {
    const d = ot[o];
    if (d >= 0) return 8 * ve + d * Se;
  }
  const i = e & t & s & a;
  if (i !== 0) {
    const d = Ne(i);
    return 7 * ve + d * Se + ga[n ^ (1 << d)] * nt;
  }
  const r = e & t,
    l = s & a,
    c = r | l | ((e | t) & (s | a)),
    u = (r & (s | a)) | (l & (e | t));
  if (u !== 0) {
    const d = Ne(u),
      b = c ^ (1 << d);
    if (b !== 0) return 6 * ve + d * Se + Ne(b) * nt;
  }
  if (o !== 0) return 5 * ve + ya[o];
  const h = ot[n];
  if (h >= 0) return 4 * ve + h * Se;
  if (u !== 0) {
    const d = Ne(u);
    return 3 * ve + d * Se + sl[n ^ (1 << d)] * 13 * 13;
  }
  if (c !== 0) {
    const d = Ne(c),
      b = c ^ (1 << d);
    if (b !== 0) {
      const m = Ne(b);
      return 2 * ve + d * Se + m * nt + ga[n ^ (1 << d) ^ (1 << m)] * bn;
    }
    return 1 * ve + d * Se + al[n ^ (1 << d)] * 13;
  }
  return ya[n];
}
function nl(e) {
  let t = 0,
    s = 0,
    a = 0,
    n = 0;
  for (let o = 0; o < e.length; o++) {
    const i = e[o],
      r = 1 << (i >> 2);
    switch (i & 3) {
      case 0:
        t |= r;
        break;
      case 1:
        s |= r;
        break;
      case 2:
        a |= r;
        break;
      default:
        n |= r;
    }
  }
  return Ge(t, s, a, n);
}
const mt = ["Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Jack", "Queen", "King", "Ace"],
  Be = ["Twos", "Threes", "Fours", "Fives", "Sixes", "Sevens", "Eights", "Nines", "Tens", "Jacks", "Queens", "Kings", "Aces"],
  pn = (e) => Math.floor(e / ve);
function ol(e) {
  const t = pn(e),
    s = Math.floor(e / Se) % 13,
    a = Math.floor(e / nt) % 13;
  switch (t) {
    case 8:
      return s === 12 ? "Royal Flush" : `Straight Flush, ${mt[s]} high`;
    case 7:
      return `Four of a Kind, ${Be[s]}`;
    case 6:
      return `Full House, ${Be[s]} full of ${Be[a]}`;
    case 5:
      return `Flush, ${mt[s]} high`;
    case 4:
      return `Straight, ${mt[s]} high`;
    case 3:
      return `Three of a Kind, ${Be[s]}`;
    case 2:
      return `Two Pair, ${Be[s]} and ${Be[a]}`;
    case 1:
      return `Pair of ${Be[s]}`;
    default:
      return `High Card, ${mt[s]}`;
  }
}
function ae(e, t, s, a, n) {
  for (let o = 0; o < e.length && s > 0; o++) {
    const i = e[o];
    i >> 2 === t && (a < 0 || (i & 3) === a) && (n.push(i), s--);
  }
}
function il(e, t) {
  const s = pn(t),
    a = [Math.floor(t / Se) % 13, Math.floor(t / nt) % 13, Math.floor(t / bn) % 13, Math.floor(t / 13) % 13, t % 13],
    n = [];
  let o = -1;
  if (s === 5 || s === 8) {
    const i = [0, 0, 0, 0];
    for (const r of e) i[r & 3]++;
    o = i.findIndex((r) => r >= 5);
  }
  switch (s) {
    case 8:
    case 4: {
      const i = a[0];
      for (let r = 0; r < 5; r++) ae(e, (i - r + 13) % 13, 1, s === 8 ? o : -1, n);
      break;
    }
    case 7:
      (ae(e, a[0], 4, -1, n), ae(e, a[1], 1, -1, n));
      break;
    case 6:
      (ae(e, a[0], 3, -1, n), ae(e, a[1], 2, -1, n));
      break;
    case 5:
      for (let i = 0; i < 5; i++) ae(e, a[i], 1, o, n);
      break;
    case 3:
      (ae(e, a[0], 3, -1, n), ae(e, a[1], 1, -1, n), ae(e, a[2], 1, -1, n));
      break;
    case 2:
      (ae(e, a[0], 2, -1, n), ae(e, a[1], 2, -1, n), ae(e, a[2], 1, -1, n));
      break;
    case 1:
      ae(e, a[0], 2, -1, n);
      for (let i = 1; i <= 3; i++) ae(e, a[i], 1, -1, n);
      break;
    default:
      for (let i = 0; i < 5; i++) ae(e, a[i], 1, -1, n);
  }
  return n;
}
const Rt = (e) => {
    if (e.length < 5 || e.length > 7) throw new Error(`need 5–7 cards, got ${e.length}`);
    const t = nl(e);
    return { value: t, best5: il(e, t), name: ol(t) };
  },
  Qt = (e, t) => {
    e[t & 3] |= 1 << (t >> 2);
  },
  Es = (e, t, s, a, n) => {
    if (s <= 0) return 1;
    if (t.length > 5 || t.length === 1 || t.length === 2) throw new Error(`bad board size ${t.length}`);
    const o = new Set([...e, ...t]);
    if (o.size !== e.length + t.length) throw new Error("duplicate cards");
    const i = new Uint8Array(52 - o.size);
    let r = 0;
    for (let b = 0; b < 52; b++) o.has(b) || (i[r++] = b);
    const l = 5 - t.length,
      c = l + 2 * s;
    if (c > r) throw new Error("too many opponents for the unseen deck");
    const u = new Int32Array(4);
    for (const b of t) Qt(u, b);
    const h = Int32Array.from(u);
    (Qt(h, e[0]), Qt(h, e[1]));
    let d = 0;
    for (let b = 0; b < a; b++) {
      for (let M = 0; M < c; M++) {
        const R = M + n.int(r - M),
          A = i[M];
        ((i[M] = i[R]), (i[R] = A));
      }
      let m = u[0],
        p = u[1],
        g = u[2],
        k = u[3],
        y = h[0],
        _ = h[1],
        B = h[2],
        q = h[3];
      for (let M = 0; M < l; M++) {
        const R = i[M],
          A = 1 << (R >> 2);
        switch (R & 3) {
          case 0:
            ((m |= A), (y |= A));
            break;
          case 1:
            ((p |= A), (_ |= A));
            break;
          case 2:
            ((g |= A), (B |= A));
            break;
          default:
            ((k |= A), (q |= A));
        }
      }
      const v = Ge(y, _, B, q);
      let T = !1,
        w = 1;
      for (let M = 0; M < s && !T; M++) {
        let R = m,
          A = p,
          O = g,
          $ = k;
        for (let P = 0; P < 2; P++) {
          const D = i[l + 2 * M + P],
            se = 1 << (D >> 2);
          switch (D & 3) {
            case 0:
              R |= se;
              break;
            case 1:
              A |= se;
              break;
            case 2:
              O |= se;
              break;
            default:
              $ |= se;
          }
        }
        const I = Ge(R, A, O, $);
        I > v ? (T = !0) : I === v && w++;
      }
      T || (d += 1 / w);
    }
    return a > 0 ? d / a : 0;
  },
  rl = JSON.parse(
    '[{"key":"AA","combos":6,"equity":[0.8513,0.7331,0.6383,0.5582,0.4931,0.4329,0.3868],"score":0.0045,"percentile":0.0045},{"key":"KK","combos":6,"equity":[0.8235,0.6883,0.5841,0.499,0.4295,0.3731,0.3293],"score":0.009,"percentile":0.009},{"key":"QQ","combos":6,"equity":[0.7993,0.6475,0.535,0.4475,0.38,0.326,0.2834],"score":0.0136,"percentile":0.0136},{"key":"JJ","combos":6,"equity":[0.7746,0.6114,0.4931,0.4023,0.3361,0.2859,0.246],"score":0.0185,"percentile":0.0181},{"key":"AKs","combos":4,"equity":[0.6705,0.5079,0.4135,0.3542,0.3101,0.2761,0.2498],"score":0.025,"percentile":0.0211},{"key":"TT","combos":6,"equity":[0.7498,0.577,0.4529,0.363,0.3,0.252,0.2178],"score":0.0261,"percentile":0.0256},{"key":"AQs","combos":4,"equity":[0.6616,0.494,0.398,0.3363,0.2924,0.2602,0.2329],"score":0.0312,"percentile":0.0287},{"key":"AJs","combos":4,"equity":[0.6534,0.4824,0.3848,0.3215,0.2785,0.247,0.2195],"score":0.0386,"percentile":0.0317},{"key":"KQs","combos":4,"equity":[0.6331,0.472,0.3817,0.3237,0.2835,0.2522,0.2261],"score":0.0431,"percentile":0.0347},{"key":"99","combos":6,"equity":[0.7211,0.5369,0.4107,0.3272,0.2668,0.2238,0.1929],"score":0.0452,"percentile":0.0392},{"key":"AKo","combos":12,"equity":[0.6534,0.4821,0.3845,0.3224,0.2772,0.2442,0.2167],"score":0.0465,"percentile":0.0483},{"key":"ATs","combos":4,"equity":[0.646,0.4702,0.3725,0.3099,0.2676,0.2348,0.2105],"score":0.0528,"percentile":0.0513},{"key":"KJs","combos":4,"equity":[0.6253,0.4582,0.3673,0.3099,0.2694,0.2385,0.214],"score":0.0618,"percentile":0.0543},{"key":"AQo","combos":12,"equity":[0.6447,0.4673,0.3673,0.3048,0.2602,0.2246,0.1971],"score":0.0659,"percentile":0.0633},{"key":"KTs","combos":4,"equity":[0.6172,0.448,0.3557,0.2985,0.2588,0.2284,0.204],"score":0.0733,"percentile":0.0664},{"key":"88","combos":6,"equity":[0.6904,0.4998,0.3766,0.2939,0.2407,0.2027,0.1771],"score":0.0748,"percentile":0.0709},{"key":"QJs","combos":4,"equity":[0.6028,0.4426,0.3558,0.3013,0.2637,0.2322,0.2077],"score":0.0774,"percentile":0.0739},{"key":"AJo","combos":12,"equity":[0.6355,0.4552,0.3541,0.2888,0.2431,0.2095,0.1817],"score":0.0888,"percentile":0.083},{"key":"KQo","combos":12,"equity":[0.6146,0.4432,0.3522,0.2927,0.2502,0.2168,0.191],"score":0.0907,"percentile":0.092},{"key":"A9s","combos":4,"equity":[0.6286,0.4449,0.3451,0.2822,0.2402,0.2108,0.1873],"score":0.0927,"percentile":0.095},{"key":"QTs","combos":4,"equity":[0.5951,0.431,0.3461,0.2913,0.251,0.222,0.1988],"score":0.0978,"percentile":0.098},{"key":"A8s","combos":4,"equity":[0.6194,0.4364,0.3369,0.2737,0.2324,0.2024,0.1805],"score":0.1133,"percentile":0.1011},{"key":"JTs","combos":4,"equity":[0.5749,0.42,0.3378,0.2858,0.2492,0.2207,0.1978],"score":0.1153,"percentile":0.1041},{"key":"KJo","combos":12,"equity":[0.6051,0.4311,0.3373,0.2763,0.2358,0.2031,0.1775],"score":0.1176,"percentile":0.1131},{"key":"ATo","combos":12,"equity":[0.6282,0.4423,0.34,0.2748,0.2308,0.1968,0.1724],"score":0.12,"percentile":0.1222},{"key":"K9s","combos":4,"equity":[0.601,0.4233,0.3284,0.2711,0.2323,0.2044,0.1813],"score":0.1213,"percentile":0.1252},{"key":"77","combos":6,"equity":[0.6623,0.465,0.344,0.2689,0.2167,0.186,0.1628],"score":0.128,"percentile":0.1297},{"key":"A7s","combos":4,"equity":[0.6087,0.4258,0.3236,0.2642,0.2237,0.1963,0.1731],"score":0.1381,"percentile":0.1327},{"key":"QJo","combos":12,"equity":[0.5815,0.4139,0.3261,0.2688,0.2288,0.1969,0.1723],"score":0.1513,"percentile":0.1418},{"key":"A5s","combos":4,"equity":[0.5994,0.4141,0.317,0.2583,0.2216,0.1949,0.1734],"score":0.153,"percentile":0.1448},{"key":"KTo","combos":12,"equity":[0.5981,0.4193,0.3237,0.2644,0.2236,0.1924,0.167],"score":0.1547,"percentile":0.1538},{"key":"Q9s","combos":4,"equity":[0.576,0.4055,0.3188,0.2627,0.2262,0.1971,0.1761],"score":0.156,"percentile":0.1569},{"key":"A6s","combos":4,"equity":[0.5975,0.4124,0.3131,0.2537,0.2167,0.1885,0.1669],"score":0.17,"percentile":0.1599},{"key":"A4s","combos":4,"equity":[0.5901,0.4054,0.3093,0.2528,0.2167,0.1903,0.1701],"score":0.1732,"percentile":0.1629},{"key":"66","combos":6,"equity":[0.633,0.4314,0.3154,0.2449,0.2009,0.1736,0.1539],"score":0.1756,"percentile":0.1674},{"key":"J9s","combos":4,"equity":[0.5564,0.3949,0.3116,0.2602,0.2222,0.1962,0.175],"score":0.1803,"percentile":0.1704},{"key":"K8s","combos":4,"equity":[0.5847,0.401,0.3078,0.2515,0.2139,0.1863,0.1656],"score":0.1857,"percentile":0.1735},{"key":"A3s","combos":4,"equity":[0.5828,0.3965,0.3017,0.2486,0.2113,0.1872,0.1677],"score":0.1872,"percentile":0.1765},{"key":"T9s","combos":4,"equity":[0.5405,0.3865,0.3105,0.2603,0.2245,0.1979,0.1772],"score":0.1875,"percentile":0.1795},{"key":"QTo","combos":12,"equity":[0.5729,0.4027,0.3133,0.2572,0.2171,0.186,0.1631],"score":0.1881,"percentile":0.1885},{"key":"A9o","combos":12,"equity":[0.6084,0.4157,0.3107,0.2455,0.2027,0.17,0.1469],"score":0.1946,"percentile":0.1976},{"key":"K7s","combos":4,"equity":[0.5752,0.3916,0.3003,0.2439,0.2064,0.1801,0.1595],"score":0.2129,"percentile":0.2006},{"key":"JTo","combos":12,"equity":[0.553,0.3897,0.307,0.2525,0.2148,0.1854,0.1634],"score":0.214,"percentile":0.2097},{"key":"A2s","combos":4,"equity":[0.5728,0.3882,0.2937,0.2395,0.2061,0.1815,0.1629],"score":0.2196,"percentile":0.2127},{"key":"Q8s","combos":4,"equity":[0.5607,0.3871,0.2966,0.2438,0.2066,0.1792,0.1607],"score":0.2213,"percentile":0.2157},{"key":"A8o","combos":12,"equity":[0.5996,0.4046,0.2979,0.2356,0.1926,0.161,0.1388],"score":0.2321,"percentile":0.2247},{"key":"K6s","combos":4,"equity":[0.5665,0.3823,0.291,0.2357,0.2001,0.1751,0.1541],"score":0.2336,"percentile":0.2278},{"key":"K9o","combos":12,"equity":[0.5781,0.3923,0.2946,0.234,0.1947,0.1637,0.1413],"score":0.2413,"percentile":0.2368},{"key":"J8s","combos":4,"equity":[0.5401,0.3743,0.2905,0.2406,0.2056,0.1786,0.16],"score":0.2441,"percentile":0.2398},{"key":"55","combos":6,"equity":[0.604,0.4005,0.2873,0.2247,0.1857,0.1594,0.1426],"score":0.2465,"percentile":0.2443},{"key":"K5s","combos":4,"equity":[0.5592,0.3746,0.2834,0.2286,0.1942,0.1698,0.1512],"score":0.2532,"percentile":0.2474},{"key":"T8s","combos":4,"equity":[0.5232,0.3668,0.2888,0.2396,0.2051,0.1826,0.1619],"score":0.2545,"percentile":0.2504},{"key":"98s","combos":4,"equity":[0.5101,0.3589,0.2827,0.2376,0.2035,0.1789,0.1594],"score":0.2749,"percentile":0.2534},{"key":"Q7s","combos":4,"equity":[0.5446,0.3639,0.2763,0.2253,0.1894,0.1654,0.1486],"score":0.2775,"percentile":0.2564},{"key":"A7o","combos":12,"equity":[0.5878,0.393,0.2876,0.2242,0.183,0.1528,0.1302],"score":0.279,"percentile":0.2655},{"key":"K4s","combos":4,"equity":[0.5494,0.3655,0.2749,0.2238,0.1898,0.1671,0.1478],"score":0.279,"percentile":0.2685},{"key":"Q9o","combos":12,"equity":[0.5554,0.3756,0.2851,0.2286,0.1895,0.1598,0.1379],"score":0.2825,"percentile":0.2775},{"key":"A5o","combos":12,"equity":[0.578,0.3817,0.2797,0.2194,0.1802,0.1525,0.1314],"score":0.3008,"percentile":0.2866},{"key":"K3s","combos":4,"equity":[0.5394,0.3583,0.2693,0.219,0.1855,0.1626,0.1454],"score":0.3098,"percentile":0.2896},{"key":"Q6s","combos":4,"equity":[0.5362,0.3578,0.2695,0.2185,0.1852,0.1621,0.1426],"score":0.3144,"percentile":0.2926},{"key":"J9o","combos":12,"equity":[0.5317,0.3639,0.2785,0.2231,0.1873,0.1589,0.1382],"score":0.3157,"percentile":0.3017},{"key":"J7s","combos":4,"equity":[0.5237,0.3531,0.2711,0.2212,0.188,0.1647,0.1446],"score":0.3159,"percentile":0.3047},{"key":"T9o","combos":12,"equity":[0.5134,0.3567,0.2758,0.2237,0.1884,0.1619,0.142],"score":0.3178,"percentile":0.3137},{"key":"T7s","combos":4,"equity":[0.5061,0.3472,0.2688,0.2213,0.1887,0.1661,0.1478],"score":0.3215,"percentile":0.3167},{"key":"A6o","combos":12,"equity":[0.5767,0.3782,0.275,0.2141,0.1734,0.146,0.1258],"score":0.3275,"percentile":0.3258},{"key":"44","combos":6,"equity":[0.5701,0.3676,0.2631,0.2057,0.173,0.1541,0.1383],"score":0.329,"percentile":0.3303},{"key":"87s","combos":4,"equity":[0.4792,0.337,0.2671,0.2213,0.1904,0.1681,0.1516],"score":0.3342,"percentile":0.3333},{"key":"97s","combos":4,"equity":[0.4925,0.3404,0.2659,0.2187,0.1887,0.1658,0.148],"score":0.3355,"percentile":0.3363},{"key":"A4o","combos":12,"equity":[0.5677,0.372,0.2716,0.2123,0.1747,0.1475,0.1263],"score":0.3368,"percentile":0.3454},{"key":"K2s","combos":4,"equity":[0.5313,0.349,0.2629,0.2127,0.1815,0.1598,0.144],"score":0.3383,"percentile":0.3484},{"key":"K8o","combos":12,"equity":[0.5607,0.3693,0.2721,0.2139,0.1733,0.1447,0.1246],"score":0.3478,"percentile":0.3575},{"key":"Q5s","combos":4,"equity":[0.5273,0.3481,0.262,0.2126,0.181,0.1568,0.1388],"score":0.3482,"percentile":0.3605},{"key":"Q4s","combos":4,"equity":[0.52,0.3408,0.2576,0.2073,0.1763,0.1528,0.1361],"score":0.3659,"percentile":0.3635},{"key":"A3o","combos":12,"equity":[0.5574,0.3626,0.2632,0.2061,0.1689,0.143,0.1232],"score":0.3754,"percentile":0.3725},{"key":"J6s","combos":4,"equity":[0.5059,0.3337,0.2513,0.2037,0.1728,0.1499,0.1333],"score":0.4051,"percentile":0.3756},{"key":"Q8o","combos":12,"equity":[0.5349,0.3536,0.2605,0.2048,0.1692,0.1407,0.1207],"score":0.4068,"percentile":0.3846},{"key":"Q3s","combos":4,"equity":[0.5109,0.3313,0.2486,0.2027,0.1725,0.15,0.134],"score":0.4068,"percentile":0.3876},{"key":"76s","combos":4,"equity":[0.4525,0.319,0.251,0.2075,0.1791,0.158,0.1434],"score":0.4079,"percentile":0.3906},{"key":"K7o","combos":12,"equity":[0.5515,0.3602,0.2631,0.2041,0.1662,0.1384,0.1172],"score":0.4094,"percentile":0.3997},{"key":"86s","combos":4,"equity":[0.4616,0.3192,0.2489,0.2053,0.1759,0.1556,0.1401],"score":0.4135,"percentile":0.4027},{"key":"T6s","combos":4,"equity":[0.4904,0.3272,0.2498,0.2038,0.1728,0.152,0.1348],"score":0.4159,"percentile":0.4057},{"key":"33","combos":6,"equity":[0.5364,0.3353,0.2403,0.1911,0.1631,0.1448,0.1347],"score":0.4197,"percentile":0.4103},{"key":"96s","combos":4,"equity":[0.4752,0.3211,0.2489,0.2031,0.1741,0.151,0.135],"score":0.423,"percentile":0.4133},{"key":"J8o","combos":12,"equity":[0.5159,0.3416,0.2565,0.2026,0.1685,0.1412,0.1216],"score":0.4279,"percentile":0.4223},{"key":"J5s","combos":4,"equity":[0.4986,0.3264,0.2466,0.1999,0.1697,0.1462,0.1302],"score":0.4284,"percentile":0.4253},{"key":"A2o","combos":12,"equity":[0.5485,0.3531,0.2548,0.198,0.1631,0.1386,0.1184],"score":0.4294,"percentile":0.4344},{"key":"T8o","combos":12,"equity":[0.498,0.3343,0.2541,0.2031,0.1684,0.1433,0.1243],"score":0.4368,"percentile":0.4434},{"key":"Q2s","combos":4,"equity":[0.5026,0.3229,0.2423,0.1962,0.1679,0.1464,0.1314],"score":0.437,"percentile":0.4465},{"key":"K6o","combos":12,"equity":[0.5425,0.3505,0.2527,0.1959,0.16,0.1327,0.1138],"score":0.4512,"percentile":0.4555},{"key":"98o","combos":12,"equity":[0.4807,0.3282,0.2501,0.1996,0.1666,0.1426,0.1231],"score":0.4622,"percentile":0.4646},{"key":"J4s","combos":4,"equity":[0.4897,0.3185,0.2395,0.1952,0.1647,0.1437,0.1276],"score":0.4628,"percentile":0.4676},{"key":"65s","combos":4,"equity":[0.4304,0.3027,0.2374,0.1977,0.1705,0.1514,0.1378],"score":0.4736,"percentile":0.4706},{"key":"K5o","combos":12,"equity":[0.5328,0.3404,0.2439,0.1895,0.1535,0.1273,0.1092],"score":0.4872,"percentile":0.4796},{"key":"75s","combos":4,"equity":[0.4355,0.3006,0.2339,0.1942,0.1667,0.1486,0.1339],"score":0.4889,"percentile":0.4827},{"key":"J3s","combos":4,"equity":[0.4826,0.3118,0.2335,0.1897,0.1609,0.1401,0.1246],"score":0.4902,"percentile":0.4857},{"key":"22","combos":6,"equity":[0.5028,0.306,0.2191,0.1772,0.1546,0.1418,0.132],"score":0.5044,"percentile":0.4902},{"key":"T5s","combos":4,"equity":[0.4728,0.3064,0.2331,0.1888,0.1601,0.1391,0.1243],"score":0.5057,"percentile":0.4932},{"key":"85s","combos":4,"equity":[0.4453,0.3007,0.2313,0.1901,0.1635,0.1424,0.1285],"score":0.5072,"percentile":0.4962},{"key":"Q7o","combos":12,"equity":[0.517,0.3297,0.2389,0.1862,0.1501,0.1245,0.1062],"score":0.5143,"percentile":0.5053},{"key":"95s","combos":4,"equity":[0.4561,0.3025,0.2311,0.188,0.1599,0.1391,0.125],"score":0.5189,"percentile":0.5083},{"key":"54s","combos":4,"equity":[0.4147,0.2903,0.2273,0.1894,0.1642,0.147,0.1359],"score":0.5199,"percentile":0.5113},{"key":"J2s","combos":4,"equity":[0.4745,0.303,0.2269,0.1844,0.1568,0.1377,0.1234],"score":0.5262,"percentile":0.5143},{"key":"K4o","combos":12,"equity":[0.5241,0.3292,0.2363,0.1822,0.1479,0.1228,0.1047],"score":0.5333,"percentile":0.5234},{"key":"T4s","combos":4,"equity":[0.4664,0.3014,0.2273,0.1844,0.1561,0.1361,0.1203],"score":0.5382,"percentile":0.5264},{"key":"T7o","combos":12,"equity":[0.4787,0.312,0.2326,0.1837,0.1513,0.1274,0.1096],"score":0.5473,"percentile":0.5354},{"key":"J7o","combos":12,"equity":[0.4983,0.3186,0.2346,0.1829,0.1483,0.1243,0.1055],"score":0.5495,"percentile":0.5445},{"key":"87o","combos":12,"equity":[0.4512,0.3039,0.2296,0.1838,0.1528,0.1302,0.1147],"score":0.557,"percentile":0.5535},{"key":"97o","combos":12,"equity":[0.4621,0.3074,0.2308,0.1827,0.1511,0.1283,0.1108],"score":0.5602,"percentile":0.5626},{"key":"64s","combos":4,"equity":[0.4127,0.284,0.2209,0.183,0.1582,0.1409,0.129],"score":0.5602,"percentile":0.5656},{"key":"T3s","combos":4,"equity":[0.4575,0.2939,0.22,0.1802,0.1518,0.1333,0.1188],"score":0.5639,"percentile":0.5686},{"key":"Q6o","combos":12,"equity":[0.5101,0.3226,0.231,0.18,0.1444,0.1199,0.1007],"score":0.5647,"percentile":0.5777},{"key":"K3o","combos":12,"equity":[0.5156,0.3199,0.2288,0.1769,0.1425,0.1193,0.102],"score":0.5697,"percentile":0.5867},{"key":"74s","combos":4,"equity":[0.4191,0.2828,0.2175,0.1785,0.1538,0.1362,0.1217],"score":0.5861,"percentile":0.5897},{"key":"T2s","combos":4,"equity":[0.449,0.2878,0.2144,0.175,0.1489,0.1305,0.1169],"score":0.5897,"percentile":0.5928},{"key":"53s","combos":4,"equity":[0.3981,0.2723,0.2122,0.1766,0.1521,0.1373,0.1264],"score":0.6009,"percentile":0.5958},{"key":"K2o","combos":12,"equity":[0.5059,0.3129,0.2206,0.1708,0.1373,0.117,0.0991],"score":0.602,"percentile":0.6048},{"key":"84s","combos":4,"equity":[0.4268,0.2824,0.2143,0.1741,0.1491,0.1317,0.1171],"score":0.6048,"percentile":0.6078},{"key":"Q5o","combos":12,"equity":[0.5015,0.3124,0.224,0.1717,0.139,0.1146,0.0977],"score":0.6066,"percentile":0.6169},{"key":"94s","combos":4,"equity":[0.4385,0.2832,0.2139,0.1723,0.1468,0.1275,0.1144],"score":0.6126,"percentile":0.6199},{"key":"93s","combos":4,"equity":[0.4334,0.2783,0.209,0.1692,0.1434,0.1244,0.1113],"score":0.6376,"percentile":0.6229},{"key":"76o","combos":12,"equity":[0.4235,0.2845,0.2145,0.1699,0.1417,0.1211,0.1078],"score":0.6445,"percentile":0.632},{"key":"63s","combos":4,"equity":[0.3951,0.2673,0.2058,0.1687,0.1461,0.1299,0.1172],"score":0.6501,"percentile":0.635},{"key":"Q4o","combos":12,"equity":[0.4914,0.3034,0.214,0.1647,0.1329,0.1108,0.0943],"score":0.6509,"percentile":0.644},{"key":"43s","combos":4,"equity":[0.3857,0.2629,0.2049,0.1694,0.148,0.1316,0.1203],"score":0.6535,"percentile":0.6471},{"key":"86o","combos":12,"equity":[0.4327,0.2854,0.212,0.1686,0.1384,0.1183,0.1025],"score":0.66,"percentile":0.6561},{"key":"J6o","combos":12,"equity":[0.4782,0.2967,0.2128,0.1652,0.1324,0.11,0.0931],"score":0.6656,"percentile":0.6652},{"key":"92s","combos":4,"equity":[0.4239,0.2708,0.2036,0.1638,0.1384,0.1218,0.1102],"score":0.6686,"percentile":0.6682},{"key":"T6o","combos":12,"equity":[0.4613,0.2912,0.2116,0.1642,0.1337,0.1111,0.0958],"score":0.6746,"percentile":0.6772},{"key":"96o","combos":12,"equity":[0.4447,0.2859,0.2112,0.1648,0.1342,0.113,0.0982],"score":0.6759,"percentile":0.6863},{"key":"73s","combos":4,"equity":[0.4001,0.2639,0.201,0.1646,0.1404,0.1233,0.1114],"score":0.6789,"percentile":0.6893},{"key":"Q3o","combos":12,"equity":[0.4816,0.2947,0.2082,0.1599,0.1281,0.1072,0.0911],"score":0.685,"percentile":0.6983},{"key":"52s","combos":4,"equity":[0.3784,0.254,0.1941,0.1617,0.1399,0.1262,0.115],"score":0.6945,"percentile":0.7014},{"key":"83s","combos":4,"equity":[0.409,0.264,0.1985,0.1597,0.1361,0.1196,0.107],"score":0.6966,"percentile":0.7044},{"key":"J5o","combos":12,"equity":[0.4718,0.2908,0.2083,0.1586,0.1286,0.1051,0.0901],"score":0.7014,"percentile":0.7134},{"key":"65o","combos":12,"equity":[0.4003,0.265,0.1984,0.1594,0.1336,0.1152,0.1019],"score":0.7199,"percentile":0.7225},{"key":"Q2o","combos":12,"equity":[0.4723,0.285,0.2015,0.1546,0.1248,0.1043,0.089],"score":0.7203,"percentile":0.7315},{"key":"82s","combos":4,"equity":[0.4029,0.2571,0.1942,0.1566,0.1328,0.1172,0.1055],"score":0.7225,"percentile":0.7345},{"key":"42s","combos":4,"equity":[0.3679,0.2471,0.1877,0.1554,0.1354,0.1219,0.1124],"score":0.7264,"percentile":0.7376},{"key":"J4o","combos":12,"equity":[0.4615,0.2818,0.1992,0.1531,0.1226,0.1021,0.087],"score":0.7419,"percentile":0.7466},{"key":"62s","combos":4,"equity":[0.3779,0.2484,0.189,0.1535,0.1325,0.1178,0.1062],"score":0.7457,"percentile":0.7496},{"key":"75o","combos":12,"equity":[0.4061,0.2649,0.1962,0.1559,0.1277,0.1096,0.0967],"score":0.7496,"percentile":0.7587},{"key":"72s","combos":4,"equity":[0.3822,0.246,0.1849,0.1501,0.1282,0.1133,0.1007],"score":0.772,"percentile":0.7617},{"key":"85o","combos":12,"equity":[0.4133,0.2632,0.1936,0.1512,0.1237,0.1043,0.0902],"score":0.7733,"percentile":0.7707},{"key":"32s","combos":4,"equity":[0.361,0.2385,0.1811,0.1498,0.1306,0.117,0.1077],"score":0.7738,"percentile":0.7738},{"key":"J3o","combos":12,"equity":[0.4532,0.2725,0.1917,0.1475,0.1185,0.0972,0.0835],"score":0.775,"percentile":0.7828},{"key":"54o","combos":12,"equity":[0.3803,0.2527,0.1877,0.1505,0.1266,0.1098,0.0987],"score":0.7802,"percentile":0.7919},{"key":"T5o","combos":12,"equity":[0.4425,0.2715,0.1924,0.1471,0.118,0.0992,0.0837],"score":0.7807,"percentile":0.8009},{"key":"95o","combos":12,"equity":[0.4266,0.2652,0.1904,0.1485,0.1185,0.0998,0.085],"score":0.7824,"percentile":0.81},{"key":"J2o","combos":12,"equity":[0.4435,0.2648,0.1866,0.1414,0.1137,0.095,0.0815],"score":0.8082,"percentile":0.819},{"key":"T4o","combos":12,"equity":[0.4354,0.2631,0.1868,0.1434,0.1144,0.0946,0.0801],"score":0.8138,"percentile":0.8281},{"key":"64o","combos":12,"equity":[0.3805,0.2469,0.1822,0.1437,0.1196,0.1029,0.0909],"score":0.816,"percentile":0.8371},{"key":"T3o","combos":12,"equity":[0.4254,0.2556,0.1801,0.1378,0.11,0.0918,0.0772],"score":0.8414,"percentile":0.8462},{"key":"74o","combos":12,"equity":[0.3867,0.2447,0.1786,0.1384,0.1136,0.0965,0.084],"score":0.8483,"percentile":0.8552},{"key":"53o","combos":12,"equity":[0.3631,0.2347,0.1721,0.1362,0.1135,0.0992,0.0881],"score":0.8651,"percentile":0.8643},{"key":"T2o","combos":12,"equity":[0.4156,0.247,0.1727,0.1326,0.1069,0.0879,0.0748],"score":0.8681,"percentile":0.8733},{"key":"84o","combos":12,"equity":[0.3954,0.2438,0.1753,0.1343,0.1078,0.0908,0.0782],"score":0.8711,"percentile":0.8824},{"key":"94o","combos":12,"equity":[0.408,0.2464,0.173,0.1318,0.1045,0.0862,0.0728],"score":0.8811,"percentile":0.8914},{"key":"43o","combos":12,"equity":[0.3527,0.2255,0.1647,0.1292,0.1072,0.0929,0.0822],"score":0.9005,"percentile":0.9005},{"key":"93o","combos":12,"equity":[0.3995,0.2391,0.168,0.1278,0.1003,0.0823,0.0711],"score":0.9056,"percentile":0.9095},{"key":"63o","combos":12,"equity":[0.3611,0.2276,0.165,0.1283,0.1061,0.0898,0.0794],"score":0.9065,"percentile":0.9186},{"key":"92o","combos":12,"equity":[0.3905,0.2303,0.1611,0.1221,0.0972,0.0804,0.0685],"score":0.9263,"percentile":0.9276},{"key":"73o","combos":12,"equity":[0.3662,0.2263,0.1586,0.1225,0.0995,0.0842,0.0721],"score":0.931,"percentile":0.9367},{"key":"52o","combos":12,"equity":[0.3428,0.216,0.153,0.1209,0.1,0.0862,0.0767],"score":0.9405,"percentile":0.9457},{"key":"83o","combos":12,"equity":[0.3752,0.2251,0.1572,0.1182,0.0946,0.0784,0.0668],"score":0.95,"percentile":0.9548},{"key":"42o","combos":12,"equity":[0.3325,0.2073,0.1481,0.1149,0.0957,0.0822,0.0732],"score":0.9612,"percentile":0.9638},{"key":"82o","combos":12,"equity":[0.3696,0.2172,0.1517,0.1138,0.0913,0.0757,0.0646],"score":0.9668,"percentile":0.9729},{"key":"62o","combos":12,"equity":[0.3417,0.2075,0.1463,0.1123,0.0916,0.0767,0.0665],"score":0.9793,"percentile":0.9819},{"key":"32o","combos":12,"equity":[0.3221,0.1986,0.1389,0.1088,0.0888,0.0768,0.068],"score":0.9884,"percentile":0.991},{"key":"72o","combos":12,"equity":[0.3464,0.206,0.1422,0.1079,0.0864,0.0719,0.0616],"score":0.9922,"percentile":1}]',
  ),
  Bs = { classes: rl },
  gt = "23456789TJQKA";
function ll(e, t) {
  let s = e >> 2,
    a = t >> 2;
  return (s < a && ([s, a] = [a, s]), s === a ? gt[s] + gt[a] : gt[s] + gt[a] + ((e & 3) === (t & 3) ? "s" : "o"));
}
const mn = new Map();
Bs.classes.forEach((e, t) => mn.set(e.key, t));
const qs = (e) => {
    const t = mn.get(ll(e[0], e[1]));
    if (t === void 0) throw new Error(`bad hole cards: ${e[0]} ${e[1]}`);
    return Bs.classes[t].percentile;
  },
  Ue = new Uint8Array(1326),
  Je = new Uint8Array(1326),
  gn = new Float32Array(1326);
{
  let e = 0;
  for (let t = 0; t < 52; t++) for (let s = t + 1; s < 52; s++) ((Ue[e] = t), (Je[e] = s), (gn[e] = qs([t, s])), e++);
}
const cl = Bs;
for (let e = 1; e <= 7; e++) {
  const t = [...cl.classes].sort((n, o) => o.equity[e - 1] - n.equity[e - 1] || n.key.localeCompare(o.key)),
    s = new Map();
  let a = 0;
  for (const n of t) ((a += n.combos), s.set(n.key, a / 1326));
}
const Mt = new Uint8Array(8192);
for (let e = 0; e < 8192; e++) {
  let t = (e & 4111) === 4111;
  for (let s = 0; s <= 8 && !t; s++) ((e >> s) & 31) === 31 && (t = !0);
  Mt[e] = t ? 1 : 0;
}
const Ze = { combo: 0.72, flush: 0.62, oesd: 0.55, gutshot: 0.4, turnCut: 0.1 },
  yt = new Map(),
  yn = 512;
function wn(e) {
  const t = e.join(","),
    s = yt.get(t);
  if (s) return s;
  const a = [0, 0, 0, 0],
    n = new Uint8Array(52);
  for (const h of e) ((a[h & 3] |= 1 << (h >> 2)), (n[h] = 1));
  const o = new Float64Array(1326),
    i = [];
  for (let h = 0; h < 1326; h++) {
    const d = Ue[h],
      b = Je[h];
    if (n[d] || n[b]) {
      o[h] = -1;
      continue;
    }
    const m = [...a];
    ((m[d & 3] |= 1 << (d >> 2)), (m[b & 3] |= 1 << (b >> 2)), (o[h] = Ge(m[0], m[1], m[2], m[3])), i.push(h));
  }
  i.sort((h, d) => o[h] - o[d]);
  const r = new Float32Array(1326).fill(NaN),
    l = new Uint8Array(1326),
    c = i.length;
  for (let h = 0; h < c;) {
    let d = h;
    for (; d + 1 < c && o[i[d + 1]] === o[i[h]];) d++;
    const b = (h + d) / 2 / Math.max(1, c - 1);
    for (let m = h; m <= d; m++) r[i[m]] = b;
    h = d + 1;
  }
  if (e.length === 3 || e.length === 4) {
    const h = a[0] | a[1] | a[2] | a[3],
      d = a.map((m) => dl(m)),
      b = e.length === 4 ? Ze.turnCut : 0;
    for (const m of i) {
      const p = Ue[m],
        g = Je[m],
        k = h | (1 << (p >> 2)) | (1 << (g >> 2));
      if (Mt[k]) continue;
      let y = !1;
      for (let v = 0; v < 4; v++) {
        const T = (p & 3) === v ? 1 : 0,
          w = (g & 3) === v ? 1 : 0;
        T + w > 0 && d[v] + T + w === 4 && (y = !0);
      }
      let _ = 0;
      for (let v = 0; v < 13; v++) {
        const T = 1 << v;
        k & T || (Mt[k | T] && !Mt[h | T] && _++);
      }
      const B = _ >= 2 ? Ze.oesd : _ === 1 ? Ze.gutshot : 0,
        q = y && _ >= 1 ? Ze.combo : y ? Ze.flush : B;
      q > 0 && q - b > r[m] && ((r[m] = q - b), (l[m] = 1));
    }
  }
  const u = { h: r, draw: l };
  return (yt.size >= yn && yt.clear(), yt.set(t, u), u);
}
function dl(e) {
  let t = 0;
  for (; e;) ((e &= e - 1), t++);
  return t;
}
function hl(e, t) {
  const [s, a] = e[0] < e[1] ? [e[0], e[1]] : [e[1], e[0]],
    n = ul(s, a),
    o = wn(t).h[n];
  return Number.isNaN(o) ? 0 : o;
}
function ul(e, t) {
  return e * 51 - (e * (e - 1)) / 2 + (t - e - 1);
}
const Yt = (e) => 1 / (1 + Math.exp(-e)),
  wa = (e) => (e < 0 ? 0 : e > 1 ? 1 : e);
function fl(e, t, s) {
  const a = e.boardLen - 3,
    n = Math.min(Math.max(e.size, 0), 1.5);
  switch (e.action) {
    case "bet": {
      const o = 0.58 + 0.08 * n + 0.06 * a,
        i = Yt((t - o) / 0.04),
        r = s && a < 2 ? 0.7 : 0,
        l = e.initiative ? [0.35, 0.22, 0.18 + 0.08 * n][a] : [0.12, 0.1, 0.14][a];
      return Math.max(i, r, t < 0.45 ? l : l * 0.5);
    }
    case "raise": {
      const o = 0.84 + 0.03 * n + 0.02 * a,
        i = Yt((t - o) / 0.035),
        r = s && a < 2 ? 0.3 : 0;
      return Math.max(i, r, 0.04);
    }
    case "call": {
      const o = 0.32 + 0.07 * a + 0.1 * n;
      let i = Yt((t - o) / 0.06);
      return (s && a < 2 && (i = Math.max(i, 0.85)), t > 0.93 && (i *= 0.7), Math.max(i, 0.05));
    }
    case "check":
    default:
      return e.closing ? (t > 0.8 ? 0.3 : 1) : t > 0.85 ? 0.5 : 1;
  }
}
function bl(e, t) {
  const s = wa(e.top);
  if (s >= 1) return ka(e, t);
  const a = Math.max(0.01, 0.12 * s);
  return wa((s - t) / (2 * a) + 0.5) * ka(e, t);
}
const ka = (e, t) => (e.cap > 0 && t < e.cap ? e.capWeight : 1),
  wt = new Map(),
  pl = (e, t) =>
    `${t.join(",")}|${e.top}|${e.cap}|${e.capWeight}|` +
    e.steps.map((s) => `${s.boardLen}${s.action[0]}${s.size}${s.initiative ? "i" : ""}${s.closing ? "c" : ""}`).join(",");
function ml(e, t) {
  const s = pl(e, t),
    a = wt.get(s);
  if (a) return a;
  const n = new Float64Array(1326),
    o = new Uint8Array(52);
  for (const r of t) o[r] = 1;
  const i = e.steps.map((r) => wn(t.slice(0, r.boardLen)));
  for (let r = 0; r < 1326; r++) {
    if (o[Ue[r]] || o[Je[r]]) continue;
    let l = bl(e, gn[r]);
    for (let c = 0; c < e.steps.length && l > 0; c++) {
      const u = i[c],
        h = u.h[r];
      Number.isNaN(h) || (l *= fl(e.steps[c], h, u.draw[r] === 1));
    }
    n[r] = l;
  }
  return (wt.size >= yn && wt.clear(), wt.set(s, n), n);
}
const kn = (e, t, s, a, n) => {
    if (s.length === 0) return 1;
    const o = new Int32Array(52),
      i = new Uint8Array(52);
    for (const b of e) i[b] = 1;
    for (const b of t) i[b] = 1;
    const r = s.map((b) => {
        const m = ml(b, t),
          p = [],
          g = [];
        let k = 0;
        for (let y = 0; y < 1326; y++) {
          const _ = m[y];
          _ <= 0 || i[Ue[y]] || i[Je[y]] || ((k += _), p.push(y), g.push(k));
        }
        return { idx: Int32Array.from(p), cum: Float64Array.from(g), total: k };
      }),
      l = [0, 0, 0, 0];
    for (const b of t) l[b & 3] |= 1 << (b >> 2);
    const c = 5 - t.length,
      u = new Int32Array(s.length * 2);
    let h = 0,
      d = 0;
    for (let b = 1; b <= a; b++) {
      let m = !0;
      for (let B = 0; B < r.length && m; B++) {
        const q = r[B];
        let v = !1;
        if (q.total > 0)
          for (let T = 0; T < 12 && !v; T++) {
            const w = n.next() * q.total;
            let M = 0,
              R = q.cum.length - 1;
            for (; M < R;) {
              const I = (M + R) >> 1;
              q.cum[I] > w ? (R = I) : (M = I + 1);
            }
            const A = q.idx[M],
              O = Ue[A],
              $ = Je[A];
            o[O] === b || o[$] === b || ((o[O] = b), (o[$] = b), (u[2 * B] = O), (u[2 * B + 1] = $), (v = !0));
          }
        if (!v)
          for (let T = 0; T < 2; T++) {
            let w;
            do w = n.int(52);
            while (i[w] || o[w] === b);
            ((o[w] = b), (u[2 * B + T] = w));
          }
      }
      const p = [...l];
      for (let B = 0; B < c; B++) {
        let q;
        do q = n.int(52);
        while (i[q] || o[q] === b);
        ((o[q] = b), (p[q & 3] |= 1 << (q >> 2)));
      }
      const g = [...p];
      ((g[e[0] & 3] |= 1 << (e[0] >> 2)), (g[e[1] & 3] |= 1 << (e[1] >> 2)));
      const k = Ge(g[0], g[1], g[2], g[3]);
      let y = !1,
        _ = 1;
      for (let B = 0; B < s.length && !y; B++) {
        const q = [...p],
          v = u[2 * B],
          T = u[2 * B + 1];
        ((q[v & 3] |= 1 << (v >> 2)), (q[T & 3] |= 1 << (T >> 2)));
        const w = Ge(q[0], q[1], q[2], q[3]);
        w > k ? (y = !0) : w === k && _++;
      }
      (y || (h += 1 / _), d++);
    }
    return d > 0 ? h / d : 0;
  },
  Ot = [
    [0, 2, 2, 3, 5, 8, 10, 13, 14, 12, 14, 14, 17],
    [5, 1, 3, 3, 6, 10, 16, 19, 24, 25, 25, 26, 26],
    [8, 9, 1, 5, 6, 10, 19, 26, 28, 29, 29, 30, 31],
    [12, 14, 15, 2, 6, 11, 17, 27, 33, 35, 37, 37, 38],
    [18, 20, 22, 21, 4, 10, 16, 25, 31, 40, 40, 41, 41],
    [32, 35, 36, 34, 31, 7, 17, 24, 29, 38, 47, 47, 49],
    [39, 50, 53, 48, 43, 42, 9, 21, 27, 33, 40, 53, 54],
    [45, 57, 66, 64, 59, 55, 52, 12, 25, 28, 37, 45, 56],
    [51, 60, 71, 80, 74, 68, 61, 57, 16, 27, 29, 38, 49],
    [44, 63, 75, 82, 89, 83, 73, 65, 58, 20, 28, 32, 39],
    [46, 67, 76, 85, 90, 95, 88, 78, 70, 62, 23, 36, 41],
    [49, 67, 77, 86, 92, 96, 98, 93, 81, 72, 76, 23, 46],
    [54, 69, 79, 87, 94, 97, 99, 100, 95, 84, 86, 91, 24],
  ],
  xt = "23456789TJQKA";
function gl(e, t) {
  const s = Math.max(e >> 2, t >> 2),
    a = Math.min(e >> 2, t >> 2),
    n = (e & 3) === (t & 3) && s !== a,
    o = n ? Ot[12 - s][12 - a] : Ot[12 - a][12 - s];
  return { key: xt[s] + xt[a] + (s === a ? "" : n ? "s" : "o"), score: o };
}
function yl(e) {
  return e <= 4 ? "Premium" : e <= 12 ? "Strong" : e <= 24 ? "Good" : e <= 40 ? "Playable" : e <= 60 ? "Marginal" : "Weak";
}
const Xt = [
  [0, 248, 105, 107],
  [25, 251, 170, 119],
  [50, 255, 235, 132],
  [70, 165, 217, 160],
  [100, 0, 176, 240],
];
function ws(e) {
  const t = Math.max(
      1,
      Xt.findIndex((r) => r[0] >= e),
    ),
    [s, ...a] = Xt[t - 1],
    [n, ...o] = Xt[t],
    i = (e - s) / (n - s);
  return `rgb(${a.map((r, l) => Math.round(r + (o[l] - r) * i)).join(", ")})`;
}
function wl(e) {
  let t = 0;
  return (Ot.forEach((s, a) => s.forEach((n, o) => n <= e && (t += a === o ? 6 : a < o ? 4 : 12))), t / 1326);
}
const kl = () =>
    Ot.flatMap((e, t) =>
      e.map((s, a) => {
        const [n, o] = t <= a ? [12 - t, 12 - a] : [12 - a, 12 - t];
        return { key: xt[n] + xt[o] + (t === a ? "" : t < a ? "s" : "o"), score: s };
      }),
    ),
  vl = { vpip: 25, pfr: 19, stickiness: 0, widthMul: 1, widthMin: 0, raiseWidthMul: 1, sizeWeights: As.tag.sizeWeights };
function Sl(e, t, s) {
  const a = Qa({
      hand: e,
      legal: t,
      seat: oe,
      params: As.tag,
      bot: cs(),
      opponents: {},
      skill: 1,
      startingStack: s,
      rollouts: 3e3,
      rng: Re(e.handNumber),
      deps: { equity: Es, rangeEquity: kn, preflopPercentile: qs },
      skipRandomEquity: !0,
    }),
    n = Wa(a, vl),
    { bb: o, sb: i } = e.blinds,
    r = a.limpers ?? 0,
    l = a.position === "sb" || a.position === "bb",
    c = a.raisesFaced === 0 ? (2.3 + r) * o : e.currentBet * (l ? 4 : 3),
    u = Math.min(t.maxRaiseTo, Math.max(t.minRaiseTo, Math.round(c / i) * i)),
    h = {
      fold: "Fold",
      check: "Check",
      call: `Call ${G(t.callAmount)}`,
      raise: u >= t.maxRaiseTo ? "Go all-in" : `Raise to ${G(u)}`,
      jam: "Go all-in",
    },
    d = Object.keys(h).sort((p, g) => n[g] - n[p]),
    b = h[d[0]],
    m = h[d[1]];
  return { text: b, or: n[d[1]] >= 0.3 && m !== b ? m : "" };
}
const _l = 4e3;
let qe = null,
  $e = null,
  At = !(typeof matchMedia == "function" && matchMedia("(max-width: 600px)").matches);
function Ml(e, t) {
  const s = f(
    "div",
    { class: "helper__grid", "aria-hidden": "true" },
    ...kl().map((a) =>
      f("span", {
        class: ["helper__cell", a.score <= t && "helper__cell--in", a.key === e && "helper__cell--me"],
        style: `background:${ws(a.score)}`,
        title: a.key,
      }),
    ),
  );
  return ((s.hidden = !At), s);
}
function va(e, t) {
  return f(
    "span",
    { class: "helper__bar", "aria-hidden": "true" },
    f("span", { class: "helper__fill", style: `width:${Math.round(e * 100)}%;background:${t}` }),
  );
}
function Al(e) {
  const t = e.tournament.hand,
    s = t.seats[oe],
    a = (...l) => f("div", { class: "helper", role: "status" }, ...l);
  if (!s.inHand || s.folded || !s.hole || t.street === "complete") return a();
  if (t.board.length === 0) {
    const { key: l, score: c } = gl(s.hole[0], s.hole[1]),
      u = ws(c),
      h = Ml(l, c),
      d = f(
        "button",
        { class: "btn btn--ghost helper__range", title: "Show or hide the range grid", onclick: () => ((At = !At), (h.hidden = !At)) },
        "Grid",
      );
    let b = null;
    if (e.awaiting === "human" && e.legal) {
      const m = `${t.handNumber}|${t.history.length}`;
      (($e == null ? void 0 : $e.key) !== m && ($e = { key: m, s: Sl(t, e.legal, e.tournament.config.startingStack) }),
        (b = f(
          "span",
          { class: "helper__tip" },
          `Suggested: ${$e.s.text}`,
          $e.s.or ? f("span", { class: "helper__note" }, ` (or ${$e.s.or})`) : null,
        )));
    }
    return a(
      f("span", { class: "helper__chip", style: `background:${u}` }, l),
      f("strong", {}, yl(c)),
      va(1 - c / 100, u),
      f("span", { class: "helper__note" }, `top ${Math.max(1, Math.round(wl(c) * 100))}% of hands`),
      d,
      b,
      h,
    );
  }
  const n = t.seats.filter((l) => l.seat !== oe && l.inHand && !l.folded).length,
    o = `${s.hole.join()}|${t.board.join()}|${n}`;
  (qe == null ? void 0 : qe.key) !== o &&
    (qe = {
      key: o,
      win: Es(s.hole, t.board, n, _l, Re([...s.hole, ...t.board].reduce((l, c) => l * 53 + de(c) * 4 + (c & 3) + 1, n) >>> 0)),
    });
  const i = qe.win * (n + 1),
    r = ws(i >= 2 ? 0 : i >= 1 ? 50 - (i - 1) * 50 : 100 - i * 50);
  return a(
    f("span", { class: "helper__chip", style: `background:${r}` }, `${Math.round(qe.win * 100)}%`),
    f("strong", {}, Rt([...s.hole, ...t.board]).name),
    va(qe.win, r),
    f(
      "span",
      { class: "helper__note" },
      `to win vs ${n}`,
      f("span", { class: "helper__extra" }, ` random ${n === 1 ? "hand" : "hands"}`),
      ` · ahead of ${Math.round(hl(s.hole, t.board) * 100)}%`,
      f("span", { class: "helper__extra" }, " of possible holdings"),
    ),
  );
}
const E = (e, t, s = "square", a = {}) => ({ note: e, dur: t, wave: s, ...a }),
  be = (e) => ({ note: "R", dur: e }),
  le = (e, t, s = "square", a = {}) => e.map((n) => E(n, t, s, a)),
  kt = (e, t) => Array.from({ length: e }, (s, a) => E("C4", t, "noise", { vel: 0.25 + (0.65 * a) / Math.max(1, e - 1) })),
  ks = {
    bigWin: [
      {
        id: "whistle-up",
        notes: [
          E("C4", 0.5, "sine", { slideTo: "C6", vib: 6 }),
          E("C6", 0.12, "sine"),
          be(0.05),
          E("G5", 0.12, "sine"),
          E("C6", 0.5, "sine", { vib: 8 }),
        ],
      },
      {
        id: "kazoo-fanfare",
        notes: [
          ...le(["C4", "E4", "G4"], 0.16, "sawtooth", { vib: 12 }),
          E("C5", 0.4, "sawtooth", { vib: 14 }),
          be(0.08),
          E("G4", 0.14, "sawtooth", { vib: 12 }),
          E("C5", 0.7, "sawtooth", { vib: 16 }),
        ],
      },
      {
        id: "cha-ching",
        notes: [
          ...le(["E5", "G5", "B5", "E6"], 0.07, "triangle"),
          be(0.05),
          ...le(["E6", "E6"], 0.08, "sine"),
          E("E6", 0.6, "sine", { vib: 5 }),
          be(0.2),
          E("G6", 0.5, "sine"),
        ],
      },
      {
        id: "silly-march",
        notes: [
          ...le(["C4", "C4", "G4", "G4"], 0.13, "square"),
          E("A4", 0.13, "square"),
          E("A4", 0.13, "square"),
          E("G4", 0.3, "square"),
          ...le(["F4", "F4", "E4", "E4"], 0.13, "square"),
          E("D4", 0.13, "square"),
          E("D4", 0.13, "square"),
          E("C5", 0.5, "square"),
        ],
      },
      {
        id: "party-horn",
        notes: [
          E("G4", 0.1, "sawtooth"),
          E("G4", 0.1, "sawtooth"),
          E("C5", 0.1, "sawtooth"),
          E("E5", 0.1, "sawtooth"),
          E("G5", 0.5, "sawtooth", { slideTo: "C6", vib: 10 }),
          be(0.1),
          E("C6", 0.15, "noise", { vel: 0.4 }),
          E("C6", 0.6, "sawtooth", { vib: 12 }),
        ],
      },
      {
        id: "bouncy-boing",
        notes: [
          E("C4", 0.18, "sine", { slideTo: "C5" }),
          E("C4", 0.18, "sine", { slideTo: "E5" }),
          E("C4", 0.18, "sine", { slideTo: "G5" }),
          E("C5", 0.12, "triangle"),
          E("E5", 0.12, "triangle"),
          E("G5", 0.12, "triangle"),
          E("C6", 0.7, "triangle", { vib: 6 }),
        ],
      },
      {
        id: "disco-hiccup",
        notes: [
          ...le(["A4", "A4", "E5", "A4", "A4", "E5"], 0.1, "sawtooth"),
          E("A5", 0.2, "sawtooth"),
          be(0.05),
          ...le(["G5", "E5", "D5"], 0.1, "sawtooth"),
          E("E5", 0.6, "sawtooth", { vib: 6 }),
        ],
      },
      {
        id: "tada-wobble",
        notes: [
          E("F4", 0.12, "square"),
          E("A4", 0.12, "square"),
          E("C5", 0.12, "square"),
          E("F5", 0.25, "square"),
          E("C5", 0.1, "square"),
          E("F5", 0.9, "square", { vib: 9 }),
          E("A5", 0.5, "triangle", { vib: 9 }),
        ],
      },
    ],
    bust: [
      {
        id: "sad-trombone",
        notes: [
          E("F3", 0.4, "sawtooth", { vib: 4 }),
          E("E3", 0.4, "sawtooth", { vib: 4 }),
          E("Eb3", 0.4, "sawtooth", { vib: 4 }),
          E("D3", 1, "sawtooth", { slideTo: "A2", vib: 8 }),
        ],
      },
      { id: "slide-down", notes: [E("C6", 1.2, "sine", { slideTo: "C3", vib: 3 }), be(0.1), E("C3", 0.2, "square", { vel: 0.5 })] },
      {
        id: "womp-womp",
        notes: [
          E("G3", 0.35, "sawtooth", { slideTo: "F3", vib: 6 }),
          be(0.1),
          E("G3", 0.35, "sawtooth", { slideTo: "F3", vib: 6 }),
          be(0.1),
          E("G3", 0.9, "sawtooth", { slideTo: "C3", vib: 10 }),
        ],
      },
      {
        id: "deflate",
        notes: [...le(["E5", "D5", "C5", "B4", "A4", "G4"], 0.12, "triangle"), E("G4", 0.7, "triangle", { slideTo: "C3", vib: 5 })],
      },
    ],
    bigLoss: [
      {
        id: "tiny-violin",
        notes: [
          E("E5", 0.4, "triangle", { vib: 6 }),
          E("D5", 0.3, "triangle", { vib: 6 }),
          E("C5", 0.3, "triangle", { vib: 6 }),
          E("B4", 0.9, "triangle", { slideTo: "A4", vib: 8 }),
        ],
      },
      {
        id: "wah-wah",
        notes: [
          E("A3", 0.3, "sawtooth", { vib: 7 }),
          E("Ab3", 0.3, "sawtooth", { vib: 7 }),
          E("G3", 0.3, "sawtooth", { vib: 7 }),
          E("F#3", 0.8, "sawtooth", { slideTo: "D3", vib: 10 }),
        ],
      },
      {
        id: "plop-drop",
        notes: [...le(["C5", "G4", "E4", "C4"], 0.15, "square"), E("G3", 0.15, "square"), E("C3", 0.6, "square", { slideTo: "C2" })],
      },
      {
        id: "kazoo-sigh",
        notes: [
          E("G4", 0.35, "sawtooth", { vib: 14 }),
          E("E4", 0.35, "sawtooth", { vib: 14 }),
          E("C4", 0.9, "sawtooth", { slideTo: "G3", vib: 14 }),
        ],
      },
    ],
    allinShowdown: [
      { id: "drumroll-hit", notes: [...kt(14, 0.1), E("C3", 0.5, "sawtooth", { vel: 0.9 }), E("C5", 0.5, "square", { vel: 0.7 })] },
      {
        id: "suspense-creep",
        notes: [...le(["C3", "C#3", "C3", "C#3", "D3", "D#3", "E3", "F3"], 0.16, "triangle"), ...kt(6, 0.08), E("G3", 0.6, "sawtooth")],
      },
      {
        id: "western-twang",
        notes: [
          E("D4", 0.25, "sawtooth", { slideTo: "E4" }),
          E("A3", 0.25, "sawtooth"),
          E("D4", 0.25, "sawtooth"),
          E("F#4", 0.25, "sawtooth"),
          ...kt(8, 0.08),
          E("A4", 0.7, "sawtooth", { vib: 8 }),
        ],
      },
      {
        id: "alarm-gasp",
        notes: [
          ...le(["A4", "E5", "A4", "E5", "A4", "E5"], 0.1, "square"),
          be(0.1),
          ...kt(6, 0.07),
          E("A2", 0.15, "noise", { vel: 1 }),
          E("A5", 0.5, "sine", { slideTo: "A4" }),
        ],
      },
    ],
  };
function Tl(e, t, s = Math.random) {
  const a = ks[e],
    n = a.length > 1 ? a.filter((o) => o.id !== t) : a;
  return n[Math.min(n.length - 1, Math.floor(s() * n.length))];
}
const jl = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
function Sa(e) {
  if (e === "R") return null;
  const t = /^([A-G])([#b]?)(-?\d)$/.exec(e);
  if (!t) throw new Error(`bad note: ${e}`);
  const s = jl[t[1]] + (t[2] === "#" ? 1 : t[2] === "b" ? -1 : 0) + (Number(t[3]) - 4) * 12 - 9;
  return 440 * Math.pow(2, s / 12);
}
function El(e) {
  const t = [];
  let s = 0;
  for (const a of e) {
    const n = Sa(a.note);
    (n !== null &&
      t.push({
        start: s,
        dur: a.dur,
        freq: n,
        slideFreq: a.slideTo ? Sa(a.slideTo) : null,
        wave: a.wave ?? "square",
        vel: a.vel ?? 0.8,
        vib: a.vib ?? 0,
      }),
      (s += a.dur));
  }
  return t;
}
function vn(e, t, s, a, n, o) {
  const i = e.createGain();
  return (
    i.gain.setValueAtTime(1e-4, s),
    i.gain.linearRampToValueAtTime(n, s + Math.min(o, a / 2)),
    i.gain.exponentialRampToValueAtTime(1e-4, s + a),
    i.connect(t),
    i
  );
}
function me(e, t, s, a) {
  const n = e.createOscillator();
  ((n.type = a.wave ?? "sine"), n.frequency.setValueAtTime(a.freq, s), a.to && n.frequency.exponentialRampToValueAtTime(a.to, s + a.dur));
  const o = vn(e, t, s, a.dur, a.gain ?? 0.3, a.attack ?? 0.005);
  if ((n.connect(o), a.vib)) {
    const i = e.createOscillator(),
      r = e.createGain();
    ((i.frequency.value = 6), (r.gain.value = a.vib), i.connect(r), r.connect(n.frequency), i.start(s), i.stop(s + a.dur + 0.05));
  }
  (n.start(s), n.stop(s + a.dur + 0.05));
}
let _a = new WeakMap();
function Bl(e) {
  let t = _a.get(e);
  if (!t) {
    t = e.createBuffer(1, Math.floor(e.sampleRate * 1), e.sampleRate);
    const s = t.getChannelData(0);
    for (let a = 0; a < s.length; a++) s[a] = Math.random() * 2 - 1;
    _a.set(e, t);
  }
  return t;
}
function We(e, t, s, a) {
  const n = e.createBufferSource();
  n.buffer = Bl(e);
  const o = e.createBiquadFilter();
  ((o.type = a.filter ?? "bandpass"),
    o.frequency.setValueAtTime(a.freq ?? 2e3, s),
    a.freqTo && o.frequency.exponentialRampToValueAtTime(a.freqTo, s + a.dur),
    (o.Q.value = a.q ?? 1),
    n.connect(o),
    o.connect(vn(e, t, s, a.dur, a.gain ?? 0.3, a.attack ?? 0.003)),
    n.start(s),
    n.stop(s + a.dur + 0.05));
}
function vt(e, t, s, a = 1, n = 0.22) {
  (me(e, t, s, { freq: 2400 * a, dur: 0.09, wave: "triangle", gain: n }),
    me(e, t, s, { freq: 3700 * a, dur: 0.06, wave: "sine", gain: n * 0.7 }),
    We(e, t, s, { dur: 0.03, filter: "highpass", freq: 5e3, gain: n * 0.5 }));
}
const Zt = {
  click: (e, t, s) => me(e, t, s, { freq: 1400, to: 900, dur: 0.035, wave: "square", gain: 0.12 }),
  deal: (e, t, s) => {
    (We(e, t, s, { dur: 0.09, filter: "bandpass", freq: 3500, freqTo: 1200, q: 0.8, gain: 0.35 }),
      We(e, t, s + 0.07, { dur: 0.03, filter: "highpass", freq: 4e3, gain: 0.2 }));
  },
  chip: (e, t, s) => vt(e, t, s, 0.9 + Math.random() * 0.25),
  check: (e, t, s) => {
    (me(e, t, s, { freq: 180, to: 90, dur: 0.09, wave: "sine", gain: 0.5 }),
      me(e, t, s + 0.11, { freq: 170, to: 85, dur: 0.09, wave: "sine", gain: 0.4 }));
  },
  fold: (e, t, s) => We(e, t, s, { dur: 0.32, filter: "bandpass", freq: 600, freqTo: 2600, q: 0.6, gain: 0.22, attack: 0.1 }),
  raise: (e, t, s) => {
    (vt(e, t, s, 0.9), vt(e, t, s + 0.09, 1.25, 0.26));
  },
  allin: (e, t, s) => {
    for (let a = 0; a < 14; a++) vt(e, t, s + a * 0.045 + Math.random() * 0.02, 0.8 + Math.random() * 0.5, 0.14 + (a / 14) * 0.1);
    We(e, t, s, { dur: 0.7, filter: "lowpass", freq: 1500, freqTo: 300, gain: 0.25, attack: 0.05 });
  },
  win: (e, t, s) => {
    [523.25, 659.25, 783.99, 1046.5].forEach((a, n) =>
      me(e, t, s + n * 0.09, { freq: a, dur: 0.5 - n * 0.04, wave: "triangle", gain: 0.22 }),
    );
  },
  bust: (e, t, s) => {
    me(e, t, s, { freq: 400, to: 110, dur: 0.7, wave: "sawtooth", gain: 0.22, vib: 18 });
  },
  tick: (e, t, s) => me(e, t, s, { freq: 2200, to: 1800, dur: 0.02, wave: "square", gain: 0.1 }),
};
function Ma(e, t, s, a) {
  for (const n of El(a.notes)) {
    const o = s + n.start;
    n.wave === "noise"
      ? (We(e, t, o, { dur: Math.max(0.05, n.dur * 1.4), filter: "bandpass", freq: 260, q: 0.5, gain: 1.2 * n.vel }),
        me(e, t, o, { freq: 140, to: 70, dur: Math.max(0.05, n.dur), wave: "sine", gain: 0.6 * n.vel }))
      : me(e, t, o, { freq: n.freq, to: n.slideFreq, dur: n.dur, wave: n.wave, gain: 0.28 * n.vel, vib: n.vib, attack: 0.012 });
  }
}
function ql() {
  const e = globalThis,
    t = e.AudioContext ?? e.webkitAudioContext;
  return t ? new t() : null;
}
const $l = (e) => (Number.isFinite(e) ? Math.min(1, Math.max(0, e)) : 0);
function Cl(e = {}) {
  const t = e.contextFactory ?? ql;
  let s = 0.7,
    a = !1,
    n = null,
    o = null,
    i = !1;
  const r = {},
    l = () => (a ? 0 : s * s),
    c = () => {
      o && n && o.gain.setValueAtTime(l(), n.currentTime);
    },
    u = () => (!i || !n || !o ? null : { c: n, out: o });
  return {
    unlock() {
      var h;
      try {
        if (!n) {
          if (((n = t()), !n)) return;
          ((o = n.createGain()), o.connect(n.destination), c());
        }
        const d = n;
        (d.state === "suspended" && ((h = d.resume) == null || h.call(d)), (i = !0));
      } catch {
        ((n = null), (o = null));
      }
    },
    play(h) {
      var b;
      const d = u();
      if (!(!d || a))
        try {
          (b = Zt[h]) == null || b.call(Zt, d.c, d.out, d.c.currentTime + 0.005);
        } catch {}
    },
    jingle(h) {
      const d = u();
      if (!d || a) return null;
      try {
        const b = Tl(h, r[h] ?? null, e.random);
        return ((r[h] = b.id), Ma(d.c, d.out, d.c.currentTime + 0.01, b), b.id);
      } catch {
        return null;
      }
    },
    playJingleId(h) {
      const d = u();
      if (!d || a) return !1;
      for (const b of Object.keys(ks)) {
        const m = ks[b].find((p) => p.id === h);
        if (m) return (Ma(d.c, d.out, d.c.currentTime + 0.01, m), !0);
      }
      return !1;
    },
    setVolume(h) {
      ((s = $l(h)), c());
    },
    setMuted(h) {
      ((a = h), c());
    },
    get volume() {
      return s;
    },
    get muted() {
      return a;
    },
  };
}
const Aa = 20,
  Rl = 4500,
  Ta = 140,
  Ol = 60,
  xl = 450,
  Il = ["allin", "raise", "chip", "check", "fold"];
function Ll(e) {
  if (e.allIn) return "allin";
  switch (e.action.type) {
    case "fold":
      return "fold";
    case "check":
      return "check";
    case "call":
      return "chip";
    default:
      return "raise";
  }
}
function Nl(e = {}) {
  const t = e.audio ?? Cl(),
    s = e.humanSeat ?? oe,
    a = e.now ?? Date.now,
    n = e.later ?? ((c, u) => void setTimeout(c, u));
  let o = 0,
    i = !1;
  function r(c) {
    c.forEach((u, h) => {
      const d = () => {
        t.muted || (u.kind === "sfx" ? t.play(u.sfx) : t.jingle(u.jingle));
      };
      h === 0 ? d() : n(d, h * Ta);
    });
  }
  function l(c) {
    var R;
    const { snapshot: u, events: h } = c,
      d = (R = u.settings) != null && R.botsOnly ? -1 : s,
      b = u.tournament.hand,
      m = (b == null ? void 0 : b.blinds.bb) ?? 0,
      p = b == null ? void 0 : b.seats[d],
      g = !!p && p.inHand && !p.folded,
      k = !!u.exposed,
      y = k && !i;
    if (((i = k), t.muted || h.length > Ol)) return;
    const _ = [];
    h.some((A) => A.type === "dealt") && _.push({ kind: "sfx", sfx: "deal" });
    const B = h.filter((A) => A.type === "acted").map(Ll),
      q = Il.find((A) => B.includes(A));
    (q && _.push({ kind: "sfx", sfx: q }), h.some((A) => A.type === "street") && _.push({ kind: "sfx", sfx: "deal" }));
    const v = h.filter((A) => A.type === "awarded"),
      T = h.filter((A) => A.type === "busted");
    let w = null;
    const M = (A, O) => {
      (!w || O > w.rank) && (w = { kind: A, rank: O });
    };
    if (v.length) {
      _.push({ kind: "sfx", sfx: "win" });
      const A = v.reduce((P, D) => P + D.amount, 0),
        O = v.filter((P) => P.seat === d).reduce((P, D) => P + D.amount, 0),
        $ = m > 0 && A >= Aa * m,
        I = !!b && b.history.some((P) => P.type === "showdown") && b.seats.some((P) => P.inHand && !P.folded && P.allIn);
      O > 0 ? ((m > 0 && O >= Aa * m) || (I && g)) && M("bigWin", 4) : $ && g && M("bigLoss", 3);
    }
    for (const A of T)
      (_.push({ kind: "sfx", sfx: "bust" }),
        M("bust", A.seat === d ? 5 : 2),
        A.seat === d && n(() => !t.muted && t.play("bust"), _.length * Ta + xl));
    if ((y && g && M("allinShowdown", 1), w && a() >= o)) {
      const A = w;
      ((o = a() + Rl), _.push({ kind: "jingle", jingle: A.kind }));
    }
    r(_);
  }
  return {
    onUpdate: l,
    reset() {
      ((o = 0), (i = !1));
    },
    unlock: () => t.unlock(),
    setVolume: (c) => t.setVolume(c),
    setMuted: (c) => t.setMuted(c),
    audio: t,
  };
}
function Pl(e) {
  const t = f("span", { class: "toggle__icon icon icon-sound", "aria-hidden": "true" }),
    s = f("span", { class: "toggle", role: "button", tabindex: 0, "aria-label": "Sound on or off" }, t),
    a = f("input", { class: "sound__slider", type: "range", min: "0", max: "100", step: "1", "aria-label": "Volume" }),
    n = () => {
      const r = e.muted();
      (s.classList.toggle("toggle--on", !r),
        s.setAttribute("aria-pressed", String(!r)),
        (t.className = `toggle__icon icon icon-${r ? "mute" : "sound"}`),
        (a.value = String(Math.round(e.volume() * 100))));
    },
    o = () => {
      (e.onMuted(!e.muted()), n());
    };
  (s.addEventListener("click", o),
    s.addEventListener("keydown", (r) => {
      (r.key === "Enter" || r.key === " ") && (r.preventDefault(), o());
    }),
    a.addEventListener("input", () => {
      (e.onVolume(Number(a.value) / 100), e.muted() && Number(a.value) > 0 && e.onMuted(!1), n());
    }));
  const i = f("span", { class: "sound" }, s, f("span", { class: "sound__pop panel" }, a));
  return (n(), { el: i });
}
function Fl(e, t, s = zr(), a, n = Nl(), onExit = null) {
  let o = Math.floor(Math.random() * 2147483648),
    i = "setup",
    r = Hr(s);
  typeof matchMedia == "function" && matchMedia("(max-width: 600px)").matches && r.bots > rs && (r = { ...r, bots: rs });
  let l = dn(s),
    c = !1,
    u = null,
    h = null;
  const d = new Rr(),
    b = new Set();
  let m = !1,
    p = !1,
    g = !1,
    k = !1,
    y = 0,
    _ = !1,
    B = null,
    q = (s == null ? void 0 : s.getItem("poker.fxOff")) === "1",
    v = (s == null ? void 0 : s.getItem("poker.helper")) === "1";
  const T = () => {
    (document.documentElement.classList.toggle("fx-off", q), s == null || s.setItem("poker.fxOff", q ? "1" : "0"));
  };
  (T(), n.setVolume(r.volume), n.setMuted(r.muted));
  const w = () => n.unlock();
  document.addEventListener("pointerdown", w, { once: !0 });
  const M = Pl({
    volume: () => r.volume,
    muted: () => r.muted,
    onVolume: (j) => ((r = { ...r, volume: j }), n.setVolume(j), Le(s, r)),
    onMuted: (j) => ((r = { ...r, muted: j }), n.setMuted(j), Le(s, r)),
  });
  t.subscribe((j) => {
    if (
      ((u = j.snapshot),
      i === "table" && n.onUpdate(j),
      d.add(j.snapshot, j.events, j.handNumber),
      j.snapshot.awaiting === "human" && B !== "human" && j.snapshot.legal && ((y = j.snapshot.legal.minRaiseTo), (_ = !1)),
      (B = j.snapshot.awaiting),
      i === "table")
    ) {
      if (j.snapshot.awaiting === "finished" && (j.snapshot.humanOut || j.snapshot.settings.botsOnly) && j.events.length === 0) return A();
      V();
    }
  });
  function R(j) {
    ((r = j), Le(s, r));
    const z = j.seed ?? o;
    ((o = Math.floor(Math.random() * 2 ** 31)),
      (c = !1),
      d.reset(),
      b.clear(),
      (k = !1),
      (g = !1),
      Yr(),
      n.reset(),
      n.unlock(),
      (B = null),
      (h = null),
      (i = "table"),
      (u = t.start({ ...j, seed: z })),
      V());
  }
  function A() {
    ((h = t.results()), c || ((c = !0), h.settings.botsOnly || (l = Kr(s, h))), (i = "results"), V());
  }
  const O = () => {
      ((i = "setup"), V());
    },
    $ = () => R({ ...r, seed: null });
  function I(j) {
    t.act({ seat: oe, ...j });
  }
  function P() {
    ((g = !g), g && !k && ((k = !0), t.markCheat()), V());
  }
  document.addEventListener("keydown", (j) => {
    var U, Q;
    if (
      i !== "table" ||
      !u ||
      j.ctrlKey ||
      j.metaKey ||
      j.altKey ||
      ((Q = (U = j.target) == null ? void 0 : U.matches) != null && Q.call(U, "input, select, textarea"))
    )
      return;
    const z = j.key.toLowerCase(),
      W = u.awaiting;
    if (W === "human" && u.legal) {
      const K = u.legal,
        ht = u.tournament.hand.blinds.bb;
      if (z === "f" && !K.canCheck) I({ type: "fold", amount: 0 });
      else if (z === "c") I(K.canCheck ? { type: "check", amount: 0 } : { type: "call", amount: K.callAmount });
      else if (z === "r" && K.canRaise) ((_ = !0), V());
      else if (K.canRaise && ["arrowleft", "arrowdown", "arrowright", "arrowup"].includes(z)) {
        const Qe = (j.shiftKey ? 5 : 1) * ht * (z === "arrowleft" || z === "arrowdown" ? -1 : 1);
        ((y = ls(K, y + Qe, u.tournament.hand.blinds.sb)), (_ = !0), j.preventDefault(), V());
      } else z === "enter" && K.canRaise && _ && I({ type: u.tournament.hand.currentBet === 0 ? "bet" : "raise", amount: y });
    } else
      W === "bot" && (z === "enter" || z === " ")
        ? (j.preventDefault(), t.skipThinking())
        : W === "next" && (z === "enter" || z === " ") && !u.humanOut
          ? (j.preventDefault(), t.nextHand())
          : W === "finished" && (z === "enter" || z === " ") && (j.preventDefault(), A());
  });
  function D(j, z, W, U) {
    return f(
      "span",
      { class: "tooltip" },
      f(
        "span",
        { class: ["toggle", j && "toggle--on"], role: "button", tabindex: 0, "aria-pressed": String(j), "aria-label": W, onclick: U },
        f("span", { class: `toggle__icon icon icon-${z}`, "aria-hidden": "true" }),
      ),
      f("span", { class: "tooltip__text" }, W),
    );
  }
  function se(j) {
    const z = j.tournament.hand,
      W = j.awaiting;
    if (W === "human" && j.legal)
      return Yn({
        legal: j.legal,
        pot: Ia(z),
        currentBet: z.currentBet,
        bb: z.blinds.bb,
        step: z.blinds.sb,
        raiseTo: y,
        onRaiseTo: (U) => {
          ((y = U), (_ = !0));
        },
        onAct: I,
      });
    if (W === "bot")
      return f(
        "div",
        { class: "table-status" },
        f("span", {}, z.toAct === null ? "Dealing…" : `${Ms(j, z.toAct)} is thinking…`),
        f("button", { class: "btn btn--ghost", "data-action": "skip", onclick: () => t.skipThinking() }, "Skip"),
      );
    if (W === "finished")
      return f(
        "div",
        { class: "table-status" },
        f(
          "span",
          {},
          j.settings.botsOnly
            ? `${dt(j.bots[j.tournament.places.indexOf(1)] ?? { archetype: "mix" })} won the tournament.`
            : j.humanOut
              ? "The tournament is over."
              : "You won the tournament!",
        ),
        f("button", { class: "btn btn--primary", onclick: A }, "See results"),
      );
    if (j.humanOut && !j.watching) {
      const U = j.tournament.places[oe] ?? 0;
      return f(
        "div",
        { class: "panel bust" },
        f("div", { class: "panel__title" }, `You are out in ${rt(U)} place`),
        f(
          "div",
          { class: "panel__body" },
          f("button", { class: "btn btn--primary", onclick: () => t.watchRest() }, "Watch the rest"),
          f("button", { class: "btn", onclick: () => t.skipToResults() }, "Skip to results"),
        ),
      );
    }
    return j.watching
      ? f("div", { class: "table-status" }, j.settings.botsOnly ? "Watching…" : "Watching the rest of the tournament…")
      : f(
          "div",
          { class: "table-status" },
          f("button", { class: "btn btn--primary", "data-action": "next", onclick: () => t.nextHand() }, "Next hand"),
        );
  }
  function Z(j) {
    const W = f(
      "select",
      { class: "select", "aria-label": "Bot speed" },
      ...[
        ["slow", "Slow"],
        ["normal", "Normal"],
        ["fast", "Fast"],
        ["veryfast", "Very fast"],
        ["instant", "Instant"],
      ].map(([Q, K]) => f("option", { value: Q, selected: Q === j.settings.botSpeed }, K)),
    );
    W.addEventListener("change", () => {
      const Q = W.value;
      (t.setBotSpeed(Q), (r = { ...r, botSpeed: Q }), Le(s, r));
    });
    const U = f(
      "div",
      { class: "table-main" },
      xr(d, b, (Q, K) => (K ? b.add(Q) : b.delete(Q))),
      f(
        "div",
        { class: "table-center" },
        tl(j, g || !!j.exposed || j.settings.botsOnly),
        v && !j.settings.botsOnly ? Al(j) : null,
        f("div", { class: "table-bottom" }, se(j)),
      ),
    );
    if ((m && U.append(qr(j)), p)) {
      const Q = j.tournament.config.seats.map((K) => ({ seat: K.seat, name: K.name, color: tn(K.seat) }));
      U.append(
        f(
          "div",
          { class: "panel chart-panel" },
          f("div", { class: "panel__title" }, "Money over time"),
          f("div", { class: "panel__body" }, sn(j.stackHistory ?? [], Q, j.settings.startingStack)),
        ),
      );
    }
    return f(
      "div",
      { class: "screen screen--table" },
      f(
        "div",
        { class: "table-head" },
        f("span", { class: "table-head__title" }, "Poker"),
        j.settings.botsOnly
          ? null
          : f(
              "button",
              {
                class: ["btn", "btn--ghost", "helper-toggle", v && "helper-toggle--on"],
                "aria-pressed": String(v),
                title: "Show how strong your hand is",
                onclick: () => {
                  ((v = !v), s == null || s.setItem("poker.helper", v ? "1" : "0"), V());
                },
              },
              "Helper",
            ),
        D(m, "internals", "AI internals", () => {
          ((m = !m), V());
        }),
        D(p, "chart", "Money chart", () => {
          ((p = !p), V());
        }),
        j.settings.botsOnly ? null : D(g, g ? "eye" : "eyeoff", "Reveal cards (marks a cheat run)", P),
        D(!q, "crt", "CRT effects (scanlines, glow)", () => {
          ((q = !q), T(), V());
        }),
        M.el,
        k ? f("span", { class: "badge badge--cheat" }, "cheat run") : null,
        f("span", { class: "table-head__spacer" }),
        W,
        (j.humanOut || j.settings.botsOnly) && j.awaiting !== "finished"
          ? f("button", { class: "btn btn--ghost", onclick: () => t.skipToResults() }, "Skip to results")
          : null,
        f("button", { class: "btn btn--ghost", onclick: () => askLeave(e, O) }, "Quit"),
      ),
      U,
    );
  }
  function V() {
    const j = e.querySelector(".log"),
      z = (j == null ? void 0 : j.scrollTop) ?? 0;
    let W;
    if (i === "setup") {
      W = Fr({
        settings: r,
        ...(a ? { preview: a } : {}),
        previewSeed: o,
        onReroll: () => {
          ((o = Math.floor(Math.random() * 2 ** 31)), r.seed !== null && ((r = { ...r, seed: null }), Le(s, r)), V());
        },
        onChange: (K) => ((r = K), Le(s, K), V()),
        onStart: R,
      });
      const Q = Pr(l);
      Q && W.append(Q);
      onExit && W.prepend(f("button", { class: "btn btn--ghost setup__back", onclick: onExit }, "Back to title"));
    } else i === "results" && h ? (W = Nr(h, $, O)) : u != null && u.tournament.hand ? (W = Z(u)) : (W = f("div", { class: "screen" }));
    e.replaceChildren(W);
    const U = e.querySelector(".log");
    U && i === "table" && (U.scrollTop = z);
  }
  V();
}
function $s(e, t, s, a = 0) {
  return { name: e, handsPerLevel: s, levels: t.map((n) => ({ sb: n, bb: n * 2, ante: a })) };
}
const Cs = 1;
function Rs(e, t) {
  return { ...e, levels: e.levels.map((s, a) => ({ ...s, bbAnte: t !== null && a + 1 >= t ? s.bb : 0 })) };
}
const Ft = [25, 50, 100, 150, 250, 400, 600, 1e3, 1500, 2500, 4e3, 6e3],
  zl = Ft[0] * 2,
  Hl = (e) => {
    if (e < 10) return Math.max(1, Math.round(e));
    const t = 10 ** (Math.floor(Math.log10(e)) - 1);
    return Math.round(e / t) * t;
  };
function Wl(e, t, s, a, n = Cs) {
  const o = t / s / zl,
    i = [];
  for (const r of Ft) {
    const l = Hl(r * o);
    (i.length === 0 || l > i[i.length - 1]) && i.push(l);
  }
  return Rs($s(e, i, a), n);
}
Rs($s("Standard", Ft, 10), Cs);
Rs($s("Turbo", Ft, 3), Cs);
function Dl(e, t) {
  return Math.min(Math.floor(t / e.handsPerLevel), e.levels.length - 1);
}
const Kl = (e) => e.inHand && !e.folded,
  et = (e) => e.committed - (e.dead ?? 0);
function es(e) {
  const t = e.filter((c) => Kl(c) && et(c) > 0),
    s = [...new Set(t.map(et))].sort((c, u) => c - u),
    a = [];
  let n = 0;
  for (const c of s) {
    let u = 0;
    for (const b of e) u += Math.max(0, Math.min(et(b), c) - Math.min(et(b), n));
    const h = t.filter((b) => et(b) >= c).map((b) => b.seat),
      d = a[a.length - 1];
    (d && d.eligible.length === h.length && d.eligible.every((b, m) => b === h[m]) ? (d.amount += u) : a.push({ amount: u, eligible: h }),
      (n = c));
  }
  const o = e.reduce((c, u) => c + (u.dead ?? 0), 0);
  o > 0 && a.length > 0 && (a[0].amount += o);
  const i = e.reduce((c, u) => c + u.committed, 0),
    r = a.reduce((c, u) => c + u.amount, 0),
    l = i - r;
  return (l > 0 && a.length > 0 && (a[a.length - 1].amount += l), a);
}
function Gl(e) {
  let t = -1,
    s = 0,
    a = 0;
  for (const n of e) n.bet > s ? ((a = s), (s = n.bet), (t = n.seat)) : n.bet > a && (a = n.bet);
  return t < 0 || s <= a ? null : { seat: t, amount: s - a };
}
function Ul(e, t, s, a) {
  const n = [],
    o = (i) => (i - s - 1 + a * 2) % a;
  return (
    e.forEach((i, r) => {
      if (i.amount <= 0) return;
      let l = i.eligible.filter((b) => t.has(b));
      l.length === 0 && (l = [...t.keys()]);
      let c = -1 / 0;
      for (const b of l) c = Math.max(c, t.get(b));
      const u = l.filter((b) => t.get(b) === c).sort((b, m) => o(b) - o(m)),
        h = Math.floor(i.amount / u.length);
      let d = i.amount - h * u.length;
      for (const b of u) {
        const m = d > 0 ? 1 : 0;
        ((d -= m), n.push({ seat: b, amount: h + m, potIndex: r }));
      }
    }),
    n
  );
}
const Jl = { preflop: "flop", flop: "turn", turn: "river" },
  Sn = (e) => e.inHand && !e.folded,
  Os = (e) => Sn(e) && !e.allIn;
function ts(e, t, s) {
  const a = e.length;
  for (let n = 1; n <= a; n++) {
    const o = e[(t + n) % a];
    if (s(o)) return o.seat;
  }
  return null;
}
function De(e, t) {
  const s = Math.min(t, e.stack);
  return ((e.stack -= s), (e.bet += s), (e.committed += s), e.stack === 0 && (e.allIn = !0), s);
}
function Vl(e) {
  var m;
  const t = e.stacks.map((p, g) => ({
      seat: g,
      name: e.names[g] ?? `Seat ${g}`,
      stack: p,
      bet: 0,
      committed: 0,
      startStack: p,
      hole: null,
      folded: !e.alive[g],
      allIn: !1,
      hasActed: !1,
      inHand: !!e.alive[g],
    })),
    s = t.filter((p) => p.inHand);
  if (s.length < 2) throw new Error("newHand: need at least two players with chips");
  if (!((m = t[e.button]) != null && m.inHand)) throw new Error("newHand: the button seat is not in the hand");
  const n = s.length === 2 ? e.button : ts(t, e.button, (p) => p.inHand),
    o = ts(t, n, (p) => p.inHand),
    i = [];
  if (e.blinds.ante > 0)
    for (const p of s) {
      const g = De(p, e.blinds.ante);
      ((p.bet = 0), i.push({ type: "posted", seat: p.seat, kind: "ante", amount: g }));
    }
  const r = t[n],
    l = t[o];
  if (
    (i.push({ type: "posted", seat: n, kind: "sb", amount: De(r, e.blinds.sb) }),
    i.push({ type: "posted", seat: o, kind: "bb", amount: De(l, e.blinds.bb) }),
    (e.blinds.bbAnte ?? 0) > 0 && l.stack > 0)
  ) {
    const p = De(l, e.blinds.bbAnte);
    ((l.bet -= p), (l.dead = p), i.push({ type: "posted", seat: o, kind: "ante", amount: p }));
  }
  let c = 0;
  const u = [];
  let h = n;
  for (let p = 0; p < s.length; p++) (u.push(h), (h = ts(t, h, (g) => g.inHand)));
  const d = new Map();
  for (const p of u) d.set(p, e.deck[c++]);
  for (const p of u) {
    const g = [d.get(p), e.deck[c++]];
    ((t[p].hole = g), i.push({ type: "dealt", seat: p, cards: g }));
  }
  const b = {
    handNumber: e.handNumber,
    street: "preflop",
    board: [],
    button: e.button,
    sbSeat: n,
    bbSeat: o,
    toAct: null,
    seats: t,
    blinds: e.blinds,
    currentBet: e.blinds.bb,
    lastRaiseSize: e.blinds.bb,
    lastAggressor: null,
    pots: [],
    deck: e.deck.slice(c),
    history: [],
    payouts: null,
  };
  return (_n(b, i, o), b.history.push(...i), b);
}
const Tt = (e) => {
  const t = { canCheck: !1, callAmount: 0, canRaise: !1, minRaiseTo: 0, maxRaiseTo: 0 };
  if (e.toAct === null) return t;
  const s = e.seats[e.toAct],
    a = Math.max(0, e.currentBet - s.bet),
    n = s.bet + s.stack,
    o = !s.hasActed && s.stack > a;
  return {
    canCheck: a === 0,
    callAmount: Math.min(a, s.stack),
    canRaise: o,
    minRaiseTo: o ? Math.min(e.currentBet + e.lastRaiseSize, n) : 0,
    maxRaiseTo: o ? n : 0,
  };
};
function Ql(e) {
  return {
    ...e,
    board: [...e.board],
    seats: e.seats.map((t) => ({ ...t })),
    pots: e.pots.map((t) => ({ amount: t.amount, eligible: [...t.eligible] })),
    history: [...e.history],
    payouts: e.payouts ? [...e.payouts] : null,
  };
}
const ja = (e, t) => {
  if (e.toAct === null) throw new Error("apply: no action is pending");
  if (t.seat !== e.toAct) throw new Error(`apply: seat ${t.seat} is not to act (seat ${e.toAct} is)`);
  const s = Tt(e),
    a = Ql(e),
    n = a.seats[t.seat],
    o = [];
  let i;
  switch (t.type) {
    case "fold":
      ((n.folded = !0), (n.hasActed = !0), (i = { seat: n.seat, type: "fold", amount: 0 }));
      break;
    case "check":
      if (!s.canCheck) throw new Error("apply: cannot check, there is a bet to call");
      ((n.hasActed = !0), (i = { seat: n.seat, type: "check", amount: 0 }));
      break;
    case "call": {
      if (s.canCheck) throw new Error("apply: nothing to call, check instead");
      const r = De(n, s.callAmount);
      ((n.hasActed = !0), (i = { seat: n.seat, type: "call", amount: r }));
      break;
    }
    case "bet":
    case "raise": {
      if (!s.canRaise) throw new Error("apply: raising is not allowed here");
      const r = t.amount;
      if (!Number.isInteger(r) || r < s.minRaiseTo || r > s.maxRaiseTo)
        throw new Error(`apply: raise to ${r} is outside ${s.minRaiseTo}..${s.maxRaiseTo}`);
      const l = a.currentBet === 0 ? "bet" : "raise",
        c = r - a.currentBet;
      if ((De(n, r - n.bet), c >= a.lastRaiseSize)) {
        a.lastRaiseSize = c;
        for (const u of a.seats) u.seat !== n.seat && Os(u) && (u.hasActed = !1);
      }
      ((a.currentBet = r), (a.lastAggressor = n.seat), (n.hasActed = !0), (i = { seat: n.seat, type: l, amount: r }));
      break;
    }
    default:
      throw new Error(`apply: unknown action type ${String(t.type)}`);
  }
  return (
    o.push({ type: "acted", seat: n.seat, action: i, allIn: n.allIn }),
    _n(a, o, n.seat),
    a.history.push(...o),
    { state: a, events: o }
  );
};
function Yl(e) {
  const t = e.seats.filter(Os);
  return t.every((s) => s.bet >= e.currentBet) ? t.length <= 1 || t.every((s) => s.hasActed) : !1;
}
function Xl(e, t) {
  const s = e.seats.length;
  for (let a = 1; a <= s; a++) {
    const n = e.seats[(t + a) % s];
    if (Os(n) && (!n.hasActed || n.bet < e.currentBet)) return n.seat;
  }
  throw new Error("engine: no player left to act");
}
function Ea(e, t) {
  const s = Gl(e.seats);
  if (s) {
    const a = e.seats[s.seat];
    ((a.stack += s.amount),
      (a.bet -= s.amount),
      (a.committed -= s.amount),
      (a.allIn = a.stack === 0),
      t.push({ type: "returned", seat: s.seat, amount: s.amount }));
  }
  for (const a of e.seats) ((a.bet = 0), (a.hasActed = !1));
  ((e.currentBet = 0), (e.lastRaiseSize = e.blinds.bb), (e.lastAggressor = null));
}
function Zl(e, t) {
  const s = Jl[e.street],
    a = s === "flop" ? 3 : 1,
    n = e.deck.slice(1, 1 + a);
  ((e.deck = e.deck.slice(1 + a)),
    (e.board = [...e.board, ...n]),
    (e.street = s),
    t.push({ type: "street", street: s, board: [...e.board] }));
}
function Ba(e, t, s) {
  const a = e.seats.map(() => 0);
  for (const n of t)
    ((e.seats[n.seat].stack += n.amount),
      (a[n.seat] += n.amount),
      s.push({ type: "awarded", seat: n.seat, amount: n.amount, potIndex: n.potIndex }));
  ((e.payouts = a), (e.street = "complete"), (e.toAct = null));
}
function _n(e, t, s) {
  for (;;) {
    const a = e.seats.filter(Sn);
    if (a.length === 1) {
      (Ea(e, t), (e.pots = es(e.seats)));
      const n = a[0];
      Ba(
        e,
        e.pots.map((o, i) => ({ seat: n.seat, amount: o.amount, potIndex: i })),
        t,
      );
      return;
    }
    if (!Yl(e)) {
      ((e.toAct = Xl(e, s)), (e.pots = es(e.seats)));
      return;
    }
    if ((Ea(e, t), (e.pots = es(e.seats)), e.street === "river")) {
      e.street = "showdown";
      const n = new Map(),
        o = a.map((i) => {
          const r = Rt([...i.hole, ...e.board]);
          return (n.set(i.seat, r.value), { seat: i.seat, hole: i.hole, rank: r });
        });
      (t.push({ type: "showdown", reveals: o }), Ba(e, Ul(e.pots, n, e.button, e.seats.length), t));
      return;
    }
    (Zl(e, t), (s = e.button));
  }
}
const qa = 10,
  ec = (e) => {
    const t = e.seats.length;
    if (t < 2 || t > qa) throw new Error(`createTournament: need 2..${qa} seats, got ${t}`);
    if (
      (e.seats.forEach((s, a) => {
        if (s.seat !== a) throw new Error(`createTournament: seats must be numbered 0..${t - 1} in order (got ${s.seat} at ${a})`);
      }),
      !Number.isInteger(e.startingStack) || e.startingStack <= 0)
    )
      throw new Error("createTournament: startingStack must be a positive integer");
    if (e.schedule.levels.length === 0 || e.schedule.handsPerLevel < 1)
      throw new Error("createTournament: the blind schedule needs levels and handsPerLevel >= 1");
    return {
      config: e,
      // story: a night can resume with uneven stacks, part-way up the blinds
      handsPlayed: e.handsPlayed ?? 0,
      levelIndex: Dl(e.schedule, e.handsPlayed ?? 0),
      stacks: e.stacks ? [...e.stacks] : e.seats.map(() => e.startingStack),
      button: -1,
      busted: [],
      places: e.seats.map(() => null),
      hand: null,
      finished: !1,
    };
  };
function Mn(e, t) {
  const s = e.length;
  for (let a = 1; a <= s; a++) {
    const n = (t + a) % s;
    if (e[n] > 0) return n;
  }
  throw new Error("engine: nobody has chips");
}
const tc = (e) => {
    if (e.finished) throw new Error("startHand: the tournament is over");
    if (e.hand) throw new Error("startHand: finish the current hand first (finishHand)");
    const t = e.stacks.map((i, r) => (i > 0 ? r : -1)).filter((i) => i >= 0);
    if (t.length < 2) throw new Error("startHand: fewer than two players have chips");
    let s = e.button;
    s < 0 ? (s = t[Re(e.config.seed ^ 2654435769).int(t.length)]) : e.stacks[s] <= 0 && (s = Mn(e.stacks, s));
    const a = e.handsPlayed + 1,
      n = Pn(Nn(), Re(Fn(e.config.seed, a))),
      o = Vl({
        handNumber: a,
        button: s,
        blinds: e.config.schedule.levels[e.levelIndex],
        names: e.config.seats.map((i) => i.name),
        stacks: e.stacks,
        alive: e.stacks.map((i) => i > 0),
        deck: n,
      });
    return { ...e, hand: o };
  },
  sc = (e) => {
    const t = e.hand;
    if (!t || t.street !== "complete") throw new Error("finishHand: there is no completed hand");
    const s = t.seats.map((h) => h.stack),
      a = t.seats.filter((h) => h.inHand),
      n = a.filter((h) => s[h.seat] === 0).sort((h, d) => h.startStack - d.startStack || h.seat - d.seat),
      o = [...e.places],
      i = [...e.busted],
      r = [];
    n.forEach((h, d) => {
      const b = a.length - d;
      ((o[h.seat] = b), i.push(h.seat), r.push({ type: "busted", seat: h.seat, place: b }));
    });
    const l = s.map((h, d) => (h > 0 ? d : -1)).filter((h) => h >= 0),
      c = l.length <= 1;
    c && l[0] !== void 0 && (o[l[0]] = 1);
    const u = e.handsPlayed + 1;
    return {
      state: {
        ...e,
        handsPlayed: u,
        levelIndex: Dl(e.config.schedule, u),
        stacks: s,
        button: c ? t.button : Mn(s, t.button),
        busted: i,
        places: o,
        hand: null,
        finished: c,
      },
      events: r,
    };
  },
  ac = [
    { job: "disgraced actuary", lean: { aggression: -0.5, stubbornness: 1 } },
    { job: "failed rocket fuel chemist", lean: { bluffiness: 0.4, volatility: 0.8 } },
    { job: "semi retired tax auditor", lean: { aggression: -0.7, stubbornness: 0.6 } },
    { job: "former patent examiner", lean: { bluffiness: -0.6, stubbornness: 0.7 } },
    { job: "dam engineer on extended leave", lean: { looseness: -0.4, volatility: -0.6 } },
    { job: "disgraced credit union treasurer", lean: { looseness: -0.5, betSize: -0.5 } },
    { job: "junior actuarial trainee", lean: { aggression: -0.3, stubbornness: 0.3 } },
    { job: "defrocked forensic accountant", lean: { aggression: 0.2, bluffiness: 0.5 } },
    { job: "municipal water inspector", lean: { looseness: -0.8, betSize: -0.6 } },
    { job: "unlicensed structural geologist", lean: { volatility: 0.4 } },
    { job: "former customs clerk", lean: { aggression: -0.4, stubbornness: 0.8 } },
    { job: "bond market quant", lean: { aggression: 0.8, betSize: 0.6, volatility: 0.7 } },
    { job: "day trader", lean: { aggression: 1, bluffiness: 0.5 } },
    { job: "disbarred patent lawyer", lean: { bluffiness: 0.7, stubbornness: 0.4 } },
    { job: "vice president of compliance", lean: { looseness: -0.9, aggression: -0.8 } },
    { job: "cryptographic auditor", lean: { volatility: 0.3 } },
    { job: "retired insurance adjuster", lean: { looseness: -0.6, aggression: -0.6 } },
    { job: "small claims mediator", lean: { betSize: -0.4 } },
    { job: "hedge fund intern", lean: { looseness: 0.6, aggression: 0.4, volatility: 0.5 } },
    { job: "embittered tenure track sociologist", lean: { bluffiness: 0.3, stubbornness: 0.9 } },
    { job: "adjunct statistics lecturer", lean: { looseness: 0.4, stubbornness: 0.3 } },
    { job: "emeritus soil chemist", lean: { aggression: -0.5, stubbornness: 0.5 } },
    { job: "radio astronomer on sabbatical", lean: { looseness: -0.3, volatility: 0.2 } },
    { job: "lapsed cartographer", lean: { looseness: -0.4 } },
    { job: "former deputy coroner", lean: { bluffiness: -0.7 } },
    { job: "bankruptcy paralegal", lean: { looseness: -0.5, betSize: -0.8 } },
    { job: "disgraced sales forecaster", lean: { aggression: 0.5, bluffiness: 0.6 } },
    { job: "reinsurance underwriter", lean: { aggression: -0.2, stubbornness: 0.8 } },
    { job: "audit committee chair", lean: { looseness: -0.7, betSize: -0.9 } },
    { job: "derivatives desk trader", lean: { aggression: 0.9, betSize: 0.8, volatility: 0.9 } },
    { job: "estate planning attorney", lean: { looseness: -0.6, stubbornness: 0.5 } },
    { job: "wind tunnel technician", lean: { volatility: 0.1 } },
    { job: "oceanographic budget analyst", lean: { stubbornness: 0.4 } },
    { job: "emeritus rocket surgeon", lean: { bluffiness: 0.5, volatility: 0.9 } },
    { job: "seismic data clerk", lean: { looseness: -0.2 } },
    { job: "toll authority accountant", lean: { aggression: -0.9, betSize: -0.5 } },
    { job: "defunct tobacco lobbyist", lean: { looseness: 0.3, bluffiness: 0.9 } },
    { job: "former tax court judge", lean: { aggression: -0.3, stubbornness: 1 } },
    { job: "parole board stenographer", lean: { looseness: -0.6 } },
    { job: "inverse probability theorist", lean: { stubbornness: 0.7, volatility: 0.6 } },
    { job: "microbiology grant writer", lean: { looseness: 0.2, bluffiness: 0.4 } },
    { job: "licensed pesticide inspector", lean: { stubbornness: 0.6 } },
    { job: "disbarred notary public", lean: { aggression: 0.3, bluffiness: 0.6 } },
    { job: "acting deputy undersecretary", lean: { aggression: 0.2, stubbornness: 0.6, betSize: 0.4 } },
    { job: "stock certificate forger", lean: { aggression: 0.4, bluffiness: 0.9, volatility: 0.7 } },
    { job: "pension fund actuary", lean: { looseness: -0.8, aggression: -0.7, volatility: -0.6 } },
    { job: "prison dental hygienist", lean: { looseness: -0.3 } },
    { job: "cold fusion physicist", lean: { bluffiness: 0.5, stubbornness: 0.7, volatility: 0.9 } },
    { job: "frequentist statistician", lean: { bluffiness: -0.9, stubbornness: 0.6 } },
    { job: "fired lobby assistant", lean: { looseness: 0.5 } },
    { job: "hydrology consultant", lean: { betSize: -0.3 } },
    { job: "airport security auditor", lean: { aggression: -0.5 } },
    { job: "thermodynamics tutor", lean: { looseness: 0.1 } },
    { job: "grade school bursar", lean: { looseness: -0.9, aggression: -0.9, betSize: -0.8 } },
    { job: "offshore holding company clerk", lean: { bluffiness: 0.3 } },
    { job: "lighthouse grants administrator", lean: { looseness: -0.2 } },
    { job: "disgraced crypto ledger auditor", lean: { aggression: 0.6, volatility: 0.8 } },
    { job: "sensor calibration engineer", lean: { stubbornness: 0.5 } },
    { job: "sworn court interpreter", lean: { looseness: -0.5, stubbornness: 0.2 } },
    { job: "retired weather forecaster", lean: { bluffiness: 0.2, volatility: 0.4 } },
    { job: "forensic linguist on leave", lean: { bluffiness: -0.4, stubbornness: 0.3 } },
    { job: "overqualified spreadsheet analyst", lean: { looseness: -0.6, betSize: -0.6 } },
    { job: "futures pit trader", lean: { looseness: 0.7, aggression: 0.9, volatility: 0.8 } },
    { job: "sovereign bond strategist", lean: { aggression: -0.4, betSize: 0.5 } },
    { job: "senior compliance officer", lean: { looseness: -0.9, aggression: -0.5 } },
    { job: "patent troll consultant", lean: { aggression: 0.6, bluffiness: 0.7 } },
    { job: "marine biologist with tenure", lean: { stubbornness: 0.6 } },
    { job: "former chief of staff", lean: { bluffiness: 0.5 } },
    { job: "semi retired loan shark", lean: { aggression: 0.9, bluffiness: 0.6, betSize: 0.7 } },
    { job: "state lottery statistician", lean: { looseness: 0.4, volatility: 0.5 } },
    { job: "erstwhile dam inspector", lean: { stubbornness: 0.4 } },
    { job: "mortgage underwriting supervisor", lean: { looseness: -0.5, betSize: -0.7 } },
    { job: "freight logistics analyst", lean: { aggression: 0.1 } },
    { job: "exiled sugar futures broker", lean: { aggression: 0.7, volatility: 0.6 } },
    { job: "retired arbitration panelist", lean: { aggression: -0.3, stubbornness: 0.7 } },
    { job: "pharmaceutical patent clerk", lean: { looseness: -0.3, stubbornness: 0.5 } },
    { job: "ballistics statistician", lean: { volatility: 0.2 } },
    { job: "kinematics professor emeritus", lean: { looseness: -0.2, stubbornness: 0.8 } },
    { job: "traffic engineer on leave", lean: { aggression: -0.2 } },
    { job: "chief economist of failed bank", lean: { aggression: 0.5, betSize: 0.6, volatility: 0.4 } },
    { job: "accounts payable clerk", lean: { looseness: -0.9, aggression: -0.8, betSize: -0.9 } },
    { job: "quantum finance theorist", lean: { looseness: 0.3, volatility: 0.8 } },
    { job: "subpoena server", lean: { bluffiness: -0.3 } },
    { job: "disgraced pharmacologist", lean: { bluffiness: 0.3, betSize: 0.2 } },
    { job: "defense contract auditor", lean: { aggression: -0.6, stubbornness: 0.6 } },
    { job: "fleet insurance underwriter", lean: { looseness: -0.3 } },
    { job: "tenured philosophy department chair", lean: { aggression: -0.2, stubbornness: 0.9 } },
    { job: "cryptologist with a grudge", lean: { aggression: 0.4, stubbornness: 0.9 } },
    { job: "retired court stenographer", lean: { aggression: -0.2, bluffiness: -0.7 } },
    { job: "junk bond salesman", lean: { aggression: 0.8, bluffiness: 0.7, betSize: 0.6 } },
    { job: "mergers integration consultant", lean: { betSize: 0.1 } },
    { job: "nuclear compliance inspector", lean: { looseness: -0.6, stubbornness: 0.7 } },
    { job: "meteorology grant reviewer", lean: { volatility: -0.2 } },
    { job: "astronomy grant reviewer", lean: { looseness: -0.1 } },
    { job: "slide rule salesman", lean: { aggression: 0.2, bluffiness: 0.5 } },
    { job: "defrocked tax preparer", lean: { bluffiness: 0.6 } },
    { job: "deputy assistant registrar", lean: { looseness: -0.7, aggression: -0.6 } },
    { job: "lapsed engineering dean", lean: { stubbornness: 0.5 } },
    { job: "grant funded linguist", lean: { looseness: 0.2 } },
    { job: "freelance cost estimator", lean: { aggression: -0.2, betSize: -0.5 } },
    { job: "corporate turnaround specialist", lean: { aggression: 0.6, betSize: 0.6, volatility: 0.7 } },
    { job: "veterinary epidemiologist", lean: { looseness: -0.3 } },
    { job: "urban planning consultant", lean: { stubbornness: 0.3 } },
    { job: "sanitation engineer with secrets", lean: { bluffiness: 0.4, volatility: 0.2 } },
    { job: "wire transfer teller", lean: { looseness: -0.6, aggression: -0.6 } },
    { job: "retired statistician from a casino", lean: { looseness: 0.5, volatility: 0.4 } },
    { job: "appraiser of rare coins", lean: { bluffiness: -0.3, stubbornness: 0.4 } },
    { job: "antitrust litigator", lean: { aggression: 0.5, bluffiness: 0.5 } },
    { job: "cognitive science grad student", lean: { looseness: 0.6, betSize: 0.3, volatility: 0.3 } },
    { job: "radiology billing manager", lean: { aggression: -0.4 } },
    { job: "civil engineer on extended leave", lean: { looseness: -0.5, stubbornness: 0.4 } },
    { job: "fired district actuary", lean: { betSize: -0.6 } },
    { job: "recently divorced quantitative analyst", lean: { aggression: 0.5, volatility: 0.7 } },
    { job: "shareholder activist", lean: { aggression: 0.9, stubbornness: 0.8, betSize: 0.7 } },
    { job: "short seller of bridges", lean: { aggression: 0.6, bluffiness: 0.8 } },
    { job: "chartered financial planner", lean: { looseness: -0.7, volatility: -0.7 } },
    { job: "telecom regulatory counsel", lean: { stubbornness: 0.7 } },
    { job: "audit firm partner", lean: { aggression: -0.3, betSize: -0.4 } },
    { job: "statistical process controller", lean: { looseness: -0.6, volatility: -0.4 } },
    { job: "inventory forecasting clerk", lean: {} },
    { job: "benefits eligibility examiner", lean: {} },
    { job: "semi retired oil geologist", lean: { betSize: 0.4, volatility: 0.5 } },
    { job: "shipping container appraiser", lean: {} },
    { job: "grievance committee secretary", lean: { looseness: -0.4 } },
    { job: "prosecutor with clean record", lean: { bluffiness: 0.2, stubbornness: 0.5 } },
    { job: "deposition videographer", lean: {} },
    { job: "retired bank examiner", lean: { looseness: -0.8, aggression: -0.7 } },
    { job: "blockchain compliance officer", lean: { stubbornness: 0.4 } },
    { job: "astrophysics postdoc", lean: { aggression: 0.2, volatility: 0.6 } },
    { job: "ecological impact assessor", lean: { looseness: -0.3, betSize: -0.2 } },
    { job: "insolvency practitioner", lean: { aggression: 0.3, betSize: 0.5, volatility: 0.3 } },
    { job: "disgraced investment banker", lean: { looseness: 0.6, aggression: 0.8, bluffiness: 0.7 } },
    { job: "former cardiology statistician", lean: {} },
    { job: "rotating tenure appeals judge", lean: { stubbornness: 0.8 } },
    { job: "fund accountant on leave", lean: { looseness: -0.5, bluffiness: -0.5 } },
    { job: "soil erosion modeler", lean: { volatility: -0.3 } },
    { job: "payroll processing clerk", lean: { betSize: -0.7 } },
    { job: "dispatch controller for railways", lean: { aggression: -0.4 } },
    { job: "chief risk officer", lean: { aggression: 0.3, stubbornness: 0.5, volatility: 0.5 } },
    { job: "ex wartime codebreaker", lean: { bluffiness: 0.5, volatility: 0.4 } },
    { job: "tunnel boring engineer", lean: { volatility: 0.3 } },
    { job: "forensic accountant", lean: { bluffiness: 0.4 } },
    { job: "mortgage broker", lean: { looseness: 0.4, aggression: 0.4, betSize: 0.5 } },
    { job: "reconciliation analyst", lean: { looseness: -0.6 } },
    { job: "retired glaciologist", lean: { stubbornness: 0.6, volatility: -0.5 } },
    { job: "zoning appeals secretary", lean: { stubbornness: -0.4 } },
    { job: "actuary turned bingo caller", lean: { bluffiness: 0.3 } },
    { job: "sovereign debt analyst", lean: { aggression: 0.4, betSize: 0.6 } },
    { job: "drug trial coordinator", lean: { looseness: -0.4, stubbornness: 0.3 } },
    { job: "municipal bond trader", lean: { aggression: 0.4, volatility: 0.4 } },
    { job: "bookkeeper for a funeral parlor", lean: { looseness: -0.9, betSize: -0.9 } },
    { job: "nuclear submarine logistics officer", lean: { aggression: -0.2, stubbornness: 0.6 } },
    { job: "private equity associate", lean: { aggression: 0.7, betSize: 0.8, volatility: 0.6 } },
    { job: "deposed patent attorney", lean: { bluffiness: 0.6 } },
    { job: "federal grants reviewer", lean: { stubbornness: 0.5 } },
    { job: "chemical engineer on indefinite leave", lean: { volatility: 0.3 } },
    { job: "hostile takeover lawyer", lean: { aggression: 0.8, bluffiness: 0.6 } },
    { job: "market research interviewer", lean: { looseness: 0.3 } },
    { job: "retired lighthouse statistician", lean: { volatility: -0.2 } },
    { job: "drywall finisher", lean: { aggression: -0.2, stubbornness: 0.5 } },
    { job: "septic tank inspector", lean: { bluffiness: -0.7, stubbornness: 0.2 } },
    { job: "pipeline welder", lean: { aggression: 0.6, volatility: 0.4 } },
    { job: "bridge painter", lean: { looseness: -0.8 } },
    { job: "grain elevator operator", lean: { stubbornness: 0.3, betSize: -0.5 } },
    { job: "tow yard sign interpreter", lean: { looseness: 0.2, bluffiness: -0.3 } },
    { job: "concrete pumper", lean: { stubbornness: 0.7, volatility: -0.3 } },
    { job: "railroad switchman", lean: { looseness: -0.6, aggression: -0.5 } },
    { job: "tire recapper", lean: { betSize: -0.6 } },
    { job: "elevator inspector", lean: { bluffiness: -0.5, volatility: -0.8 } },
    { job: "roofing estimator", lean: { aggression: 0.2, betSize: 0.6 } },
    { job: "chimney sweep", lean: { looseness: 0.5, volatility: 0.3 } },
    { job: "lineman on sabbatical", lean: { aggression: 0.7, volatility: 0.6 } },
    { job: "backhoe operator", lean: { stubbornness: 0.8 } },
    { job: "sewer camera technician", lean: { bluffiness: -0.6, volatility: -0.4 } },
    { job: "window glazier", lean: { looseness: -0.5 } },
    { job: "asphalt raker", lean: { aggression: 0.3, betSize: 0.5 } },
    { job: "crane signalman", lean: { volatility: -0.7 } },
    { job: "demolition scout", lean: { aggression: 0.9, bluffiness: 0.4, volatility: 0.9 } },
    { job: "ice road trucker", lean: { stubbornness: 0.7, volatility: 0.8 } },
    { job: "wind turbine climber", lean: { looseness: 0.7, volatility: 0.8 } },
    { job: "pipefitter in a boiler room", lean: { stubbornness: 0.6 } },
    { job: "meter reader", lean: { looseness: -0.9, volatility: -0.9 } },
    { job: "locksmith with a van", lean: { aggression: 0.4, bluffiness: 0.7 } },
    { job: "asbestos abatement foreman", lean: { stubbornness: 0.9, betSize: -0.4 } },
    { job: "salvage diver", lean: { looseness: 0.5, volatility: 0.6 } },
    { job: "dredge deckhand", lean: { aggression: 0.4 } },
    { job: "cattle auction clerk", lean: { bluffiness: 0.8, betSize: 0.6 } },
    { job: "feed store cashier", lean: { looseness: -0.3 } },
    { job: "hydrant tester", lean: { volatility: -0.5 } },
    { job: "water tower painter", lean: { looseness: 0.4, stubbornness: -0.5 } },
    { job: "wire spooler", lean: {} },
    { job: "sheet metal brake operator", lean: { aggression: -0.7 } },
    { job: "fence post digger", lean: { bluffiness: -0.4, stubbornness: 0.4 } },
    { job: "snowplow driver", lean: { aggression: 0.5, betSize: 0.9 } },
    { job: "weigh station inspector", lean: { bluffiness: -0.9, volatility: -0.7 } },
    { job: "dump truck dispatcher", lean: { looseness: 0.8, aggression: 0.6 } },
    { job: "tugboat captain", lean: { stubbornness: 0.9 } },
    { job: "school bus driver", lean: { looseness: -0.7, aggression: -0.8 } },
    { job: "airport baggage handler", lean: { looseness: 0.6, volatility: 0.4 } },
    { job: "freight train conductor", lean: { stubbornness: 0.1, betSize: -0.2 } },
    { job: "ambulance dispatcher", lean: { betSize: 0.5, volatility: 0.7 } },
    { job: "motorcycle courier", lean: { looseness: 0.7, aggression: 0.8 } },
    { job: "limousine driver", lean: { bluffiness: 0.5, stubbornness: -0.3 } },
    { job: "tow truck night dispatcher", lean: { aggression: 0.6, volatility: 0.5 } },
    { job: "barge pilot", lean: { stubbornness: 0.5, betSize: -0.6 } },
    { job: "ferry deckhand", lean: { looseness: 0.3 } },
    { job: "tour bus navigator", lean: { bluffiness: 0.6, betSize: 0.3 } },
    { job: "palm-reading cab driver", lean: { bluffiness: 0.9, stubbornness: -0.6 } },
    { job: "flight simulator instructor", lean: { volatility: -0.9 } },
    { job: "bush pilot in retirement", lean: { aggression: 0.5, volatility: 0.7 } },
    { job: "hot air balloon crew chief", lean: { looseness: 0.9, volatility: 0.4 } },
    { job: "lighthouse keeper's cousin", lean: { looseness: -0.9, stubbornness: 0.8 } },
    { job: "motel shuttle driver", lean: { looseness: 0.2 } },
    { job: "parking garage attendant", lean: { aggression: -0.9, betSize: -0.8 } },
    { job: "drawbridge operator", lean: { betSize: -0.9, volatility: -0.2 } },
    { job: "rail yard night watchman", lean: { bluffiness: -0.2 } },
    { job: "carnival ring toss operator", lean: { looseness: 0.9, bluffiness: 0.9, volatility: 0.8 } },
    { job: "ventriloquist's understudy", lean: { bluffiness: 0.8 } },
    { job: "county fair judge", lean: { stubbornness: 0.3, betSize: -0.3 } },
    { job: "magician's assistant on leave", lean: { bluffiness: 0.95, volatility: 0.5 } },
    { job: "mascot performer", lean: { looseness: 0.6, aggression: 0.3 } },
    { job: "dinner theater usher", lean: { looseness: 0.2 } },
    { job: "roller rink dj", lean: { aggression: 0.8, betSize: 0.7 } },
    { job: "bowling alley pinsetter", lean: { stubbornness: -0.4, volatility: -0.2 } },
    { job: "cotton candy vendor", lean: { looseness: 0.7, betSize: 0.2 } },
    { job: "haunted house actor", lean: { bluffiness: 0.6, volatility: 0.6 } },
    { job: "circus knife thrower's spotter", lean: { aggression: -0.3, volatility: 0.5 } },
    { job: "drive-in projectionist", lean: { volatility: -0.6 } },
    { job: "wedding band drummer", lean: { looseness: 0.8, aggression: 0.9 } },
    { job: "lounge organist", lean: { looseness: 0.5, betSize: -0.5 } },
    { job: "polka accordionist", lean: { aggression: 0.4, stubbornness: 0.7 } },
    { job: "ghost tour guide", lean: { bluffiness: 0.5, volatility: 0.3 } },
    { job: "fireworks technician", lean: { betSize: 0.8, volatility: 0.9 } },
    { job: "stunt double for a horse", lean: { aggression: 0.7 } },
    { job: "stage fog machine tech", lean: {} },
    { job: "short-order cook", lean: { aggression: 0.6, betSize: 0.5 } },
    { job: "diner pie baker", lean: { looseness: -0.4, stubbornness: 0.6 } },
    { job: "gas station catfish fryer", lean: { looseness: 0.6, betSize: 0.4 } },
    { job: "sushi conveyor belt refiller", lean: { aggression: -0.4, volatility: -0.4 } },
    { job: "bagel shop shift lead", lean: { stubbornness: -0.2 } },
    { job: "pizza delivery driver", lean: { aggression: 0.7, volatility: 0.5 } },
    { job: "hot dog vendor at ballgames", lean: { looseness: 0.5, bluffiness: 0.4 } },
    { job: "banquet waiter", lean: { betSize: -0.7 } },
    { job: "former dishwasher food critic", lean: { bluffiness: 0.8, stubbornness: 0.8 } },
    { job: "ice cream truck driver", lean: { looseness: 0.9, aggression: 0.2 } },
    { job: "buffet line sneeze guard cleaner", lean: { looseness: -0.8, volatility: -0.9 } },
    { job: "barbecue pitmaster", lean: { stubbornness: 0.9, betSize: 0.8 } },
    { job: "cheese curd grader", lean: { bluffiness: -0.8 } },
    { job: "truck stop pancake flipper", lean: { looseness: 0.4, aggression: 0.4 } },
    { job: "meat slicer repairman", lean: { aggression: -0.6, volatility: -0.5 } },
    { job: "cafeteria lunch lady supervisor", lean: { stubbornness: 0.7 } },
    { job: "oyster shucker", lean: { bluffiness: -0.3, volatility: 0.3 } },
    { job: "night shift candy maker", lean: { looseness: 0.3, volatility: 0.2 } },
    { job: "cocktail muddler", lean: { aggression: 0.5, betSize: 0.7 } },
    { job: "bartender with a ledger", lean: { bluffiness: 0.5, stubbornness: 0.4 } },
    { job: "trail guide", lean: { looseness: -0.5 } },
    { job: "beekeeper with forty hives", lean: { volatility: -0.9 } },
    { job: "sheep shearer", lean: { aggression: 0.3, betSize: -0.4 } },
    { job: "deer check station attendant", lean: { bluffiness: -0.5, stubbornness: 0.5 } },
    { job: "forest ranger on probation", lean: { aggression: -0.7, volatility: -0.4 } },
    { job: "mushroom forager", lean: { looseness: 0.9, volatility: 0.6 } },
    { job: "unnamed lake fishing guide", lean: { looseness: 0.4, bluffiness: 0.7 } },
    { job: "orchard pruner", lean: { stubbornness: -0.7 } },
    { job: "roadside zoo snake handler", lean: { aggression: 0.9, volatility: 0.9 } },
    { job: "pool cleaner in winter", lean: { looseness: -0.2, betSize: -0.2 } },
    { job: "ski lift operator", lean: { aggression: -0.3 } },
    { job: "cave tour guide", lean: { bluffiness: -0.4, volatility: 0.4 } },
    { job: "maple syrup boiler", lean: { stubbornness: 0.2, betSize: 0.3 } },
    { job: "crab trapper", lean: { aggression: 0.8, volatility: 0.8 } },
    { job: "gold panner", lean: { bluffiness: 0.7, volatility: 0.9 } },
    { job: "lawn mower racer", lean: { aggression: 0.9, betSize: 0.9 } },
    { job: "tree surgeon", lean: { stubbornness: 0.4, volatility: 0.2 } },
    { job: "bird bander", lean: { bluffiness: -0.9, volatility: -0.6 } },
    { job: "weather balloon launcher", lean: { betSize: -0.8 } },
    { job: "hunting dog trainer", lean: { aggression: -0.2, stubbornness: 0.9 } },
    { job: "retired bomb-disposal reenactor", lean: { stubbornness: 0.9, volatility: -0.4 } },
    { job: "drill sergeant's nephew", lean: { aggression: 0.9, bluffiness: 0.5 } },
    { job: "surplus store clerk", lean: { looseness: 0.2, stubbornness: 0.2 } },
    { job: "military base barber", lean: { betSize: -0.5 } },
    { job: "flight-line fuel tech", lean: { volatility: -0.7 } },
    { job: "range safety officer", lean: { aggression: -0.6, stubbornness: 0.6 } },
    { job: "parachute packer", lean: { betSize: -0.5, volatility: -0.9 } },
    { job: "army cook's apprentice", lean: { looseness: -0.5 } },
    { job: "target printer", lean: {} },
    { job: "veterans' cemetery groundskeeper", lean: { looseness: -0.4, aggression: -0.8 } },
    { job: "ambulance washer", lean: { bluffiness: -0.8 } },
    { job: "hospital laundry foreman", lean: { stubbornness: 0.5 } },
    { job: "dental lab tech", lean: { betSize: -0.9, volatility: -0.7 } },
    { job: "pharmacy courier", lean: { looseness: -0.6 } },
    { job: "medical transcriptionist", lean: { bluffiness: -0.6, volatility: -0.8 } },
    { job: "orderly on night rotation", lean: { looseness: 0.1, aggression: -0.4 } },
    { job: "hearing aid fitter", lean: { betSize: -0.3 } },
    { job: "optometrist's receptionist", lean: { stubbornness: -0.8 } },
    { job: "blood drive coordinator", lean: { looseness: -0.5, aggression: -0.5 } },
    { job: "morgue van driver", lean: { aggression: -0.3, bluffiness: -0.7 } },
    { job: "bingo caller", lean: { looseness: 0.7, bluffiness: 0.6 } },
    { job: "rent-a-goat operator", lean: { aggression: 0.6, volatility: 0.9 } },
    { job: "quilt appraiser", lean: { looseness: -0.7, stubbornness: 0.5 } },
    { job: "sausage competition judge", lean: { stubbornness: 0.7 } },
    { job: "wedding cake decorator", lean: { betSize: 0.2, volatility: -0.5 } },
    { job: "pawn shop appraiser", lean: { bluffiness: 0.9, betSize: -0.2 } },
    { job: "dowsing consultant", lean: { bluffiness: 0.8, volatility: 0.7 } },
    { job: "lost-pet detective", lean: { looseness: 0.5, stubbornness: 0.2 } },
    { job: "snow globe painter", lean: { looseness: -0.2, volatility: -0.8 } },
    { job: "pet portrait sketcher", lean: { aggression: -0.6 } },
    { job: "estate sale liquidator", lean: { aggression: 0.5, betSize: 0.8 } },
    { job: "garage sale pricing expert", lean: { looseness: 0.8, betSize: -0.4 } },
    { job: "lawn gnome rescuer", lean: { looseness: 0.3, aggression: -0.5 } },
    { job: "roadside motel night clerk", lean: { volatility: 0.2 } },
    { job: "moped repo specialist", lean: { aggression: 0.8, stubbornness: 0.4 } },
    { job: "tip-line hotline operator", lean: { looseness: 0.4, bluffiness: 0.3 } },
    { job: "eulogy ghostwriter", lean: { bluffiness: -0.5, stubbornness: -0.6 } },
    { job: "karaoke machine repairman", lean: { looseness: 0.7, aggression: -0.2 } },
    { job: "parade float welder", lean: { aggression: 0.6, volatility: 0.5 } },
  ],
  nc = [
    "was dealt into a home game on a ferry that never docked",
    "inherited a card table from an uncle who vanished in Tulsa",
    "drifted into a card room after a funeral went on too long",
    "won a sleeper-car tournament somewhere between Omaha and nowhere in particular",
    "fled a lodge meeting with the rulebook and a borrowed chip",
    "learned to read tells from a ventriloquist who never blinked",
    "was taught by a hospital chaplain who cheated only on Sundays",
    "sat in on a strike committee's poker night and never quite left",
    "picked up the habit at a county fair, beside a pig with a name",
    "was hired to count chips at a conference that turned out to be a cult",
    "got stranded in an airport for nine days and learned the deck by heart",
    "kept a ledger of every hand played in a motel off Route Nine",
    "lost a house in a card game and considers the house still in play",
    "sold a grandmother's ring to buy into a game no one could find twice",
    "spent a wartime winter teaching cards to people who would not survive it",
    "received a letter in green ink that simply said check your pocket",
    "first played with a set of cards printed on the back of a map",
    "discovered an unfinished rulebook tucked behind a lighthouse calendar",
    "was ordained at a lodge dinner and immediately went all in",
    "learned arithmetic from chip stacks in a bankrupt riverboat casino",
    "wandered into a church basement game and stayed until the candles burned out",
    "won a motel room, a station wagon, and an argument in a single night",
    "took a correspondence course in odds that arrived by pigeon",
    "hid a winning hand under a hospital bed and never reported the win",
    "was introduced to the game by a bored bailiff in a rural courthouse",
    "survived a snowstorm by playing cards with three strangers in a diner",
    "fell into the game at a bowling alley where the scorekeeper kept secrets",
    "came up through the trains, dealing hands between stations for spare change",
    "was taught by a retired magician who insisted the cards were watching",
    "found a folded table in a barn after a wedding that nobody admitted attending",
    "started playing when a brother-in-law pawned an organ to buy in",
    "lost a wager on a lunar eclipse and has been unlucky at the table since",
    "learned the rules from a laminated card taped to a radio tower",
    "got caught counting cards in a seaside pavilion and kept counting anyway",
    "inherited a ledger of unpaid debts and decided to play them off",
    "was kicked out of a Sunday school for stacking the offering plate with chips",
    "developed a system during a long layover in an empty terminal in Ohio",
    "rode out a hurricane in a lighthouse playing the same hand for six hours",
    "came across a dealer's handbook in a thrift store and memorized the errata",
    "signed up for a lottery of seats and wound up at the high-stakes table",
    "got hooked the summer a traveling carnival left a table behind by mistake",
    "learned to bluff from a widow who had buried two husbands and one pot",
    "won a seat at a private game by correctly naming a stranger's middle name",
    "was held in a detention cell where the only entertainment was a deck of cards",
    "took up the game in a hospital waiting room between two very long shifts",
    "was dared at a retirement dinner and has not been able to stop",
    "found a half-finished game in the glovebox of a stolen car",
    "lost everything in a flood and bought back into the game with the insurance",
    "was taught by a tugboat captain who believed in luck as a navigational tool",
    "stumbled into a rooftop game during a heat wave that lasted all summer",
    "learned while convalescing from a minor accident that nobody quite explained",
    "accepted a dare from a pen pal who signed off with only a suit symbol",
    "began playing after finding a chip in the lining of a secondhand overcoat",
    "played through a union meeting that ran long and then kept playing",
    "learned the game from a stuffed owl in a Vermont motel lobby",
    "won a parking spot in a raffle and then a seat at a poker table",
    "received a set of cards by mail from a sender who had died in March",
    "kept losing to a dog until the dog started winning on purpose",
    "came to the table after reading a eulogy that mentioned a royal flush",
    "took a train to a funeral and stayed for the wake's late-night game",
    "was given a marked deck by a nurse who swore it was medicinal",
    "set up a table in a parking garage during a blackout and never packed up",
    "sat in on a game at a retirement home and was asked to leave, then returned",
    "learned the rules at a summer camp where the counselors were gamblers",
    "read a book on probability in a prison library and kept the pages",
    "was adopted into a poker family after a bad hand and a worse dinner",
    "found an old tournament clock in a pawnshop and set it to a wrong time",
    "drifted into the game during an extended stay in a seaside hotel",
    "took up cards to pass time while a telephone line stayed silent for years",
    "learned to read faces at a wedding reception where everyone was lying",
    "was staked by a bakery owner who believed in the arithmetic of bread",
    "got a poker lesson from a seminary dropout who counted sins by suit",
    "kept a notebook of tells collected in hospitals, jails, and orchestra pits",
    "bought a used felt table at an estate sale and found a note inside it",
    "tried a Thursday game in a bowling alley and never went back to bowling",
    "was accused of stacking a deck during a choir tour and kept the reputation",
    "learned to shuffle on a cruise that was not supposed to leave port",
    "was dealt a losing hand by a brother who had recently come back from somewhere",
    "fell into a regular game at a radio studio after the host went missing",
    "took a summer job as a dealer and stayed on through a long, odd autumn",
    "sought refuge from a cold front in a motel with one working light",
    "was taught by an old croupier who insisted every deck has a memory",
    "won a key to an apartment in a card game and moved in before dawn",
    "found a suit of cards pressed in a hymnal and took it as instruction",
    "learned the game on a bus route that circled the same county for years",
    "was a late addition to a card game on a derelict tugboat in the harbor",
    "got a rulebook from a stranger on a platform and read it by lantern light",
    "started playing to escape a long engagement with an inflexible aunt",
    "won a rigged game in a lodge basement and has been suspicious of luck ever since",
    "lost a sister's wedding dowry to a dealer with very good manners",
    "came up through a chain of hotel bars where the cards were older than the owners",
    "learned bluffing from a salesman who had sold the same car twice",
    "wandered into a poker game during a ferry strike and was never asked to pay",
    "was given a deck by a hospice volunteer who said the hands were already dealt",
    "took a seat at a tournament held in a grain elevator out in the flat country",
    "came to the game through a long lost cousin who operated a moving van",
    "was recruited at a county fair raffle for a seat in a private backroom",
    "decided to play after the radio said the moon had moved into Scorpio",
    "inherited a poker chip collection that included one chip from a dead cardinal",
    "fled a bad marriage into a casino bus and found the table already waiting",
    "learned the game by watching elevator operators deal to each other at lunch",
    "took the rest of the year off to chase a single missing hand",
    "won a broken clock in a bet and then wound up owing the clock a favor",
    "was taught by a retired locksmith who treated every river card like a lock",
    "tossed a winning ticket into a fountain and spent the evening fishing for it",
    "left an accounting firm after a dream about a table covered in aces",
    "learned to play on a pier where the wind dealt more than the dealer",
    "took up cards in a field hospital, one hand at a time, between shifts",
    "was introduced to the game by a bridge club that splintered over one hand",
    "found a tournament schedule taped inside a dumbwaiter and followed it",
    "learned to read hands at the back of a funeral parlor on slow weekdays",
    "took a job in a card room and never found the exit to the street",
    "followed a loose trail of matchbook notes to a floating game on a barge",
    "was handed a scorecard at a revival meeting and asked to keep count",
    "won a game at an airport gate and missed the flight on purpose",
    "had a cousin in the card trade who sent cards in gift-wrapped socks",
    "learned the game in a sanatorium where the nurses played for cigarettes",
    "was sent to a dealer school in a warehouse and ran away with the cards",
    "played a summer tournament in a drive-in theater with the screen as the board",
    "spent a long, dull winter at a lighthouse learning every possible flop",
    "fell in with a crew that played cards on the roof of a mental hospital",
    "sat down to a game during a power outage and has not stood since",
    "received instructions written on a napkin by a man who left before dessert",
    "learned the game on a hospital ward while visiting a dying uncle",
    "bet a rowboat on a card game in a flooded town and won it back the next day",
    "came to the game to settle a debt with a man who only played in pairs",
    "took a seat at the table after a lucky coin turned up in a church collection",
    "learned to bluff at a funeral where the widow kept calling every bet",
    "was dealt a royal flush by a stranger who then walked out into the rain",
    "got hooked during a strike at the foundry and kept the habit after the strike ended",
    "spent a nervous week in a border motel learning the rules from a cardboard box",
    "was taught by a retired boxer who considered poker the only honest sport",
    "learned the trick of folding from a widowed lighthouse keeper's wife",
    "won a timeshare in a late-night game and somehow got the dealer's keys too",
    "took a correspondence course in probability offered by a newspaper that no longer exists",
    "found the game in a stack of paperbacks left behind by a traveling salesman",
    "was suspended from a bowling league and redirected to a card room downtown",
    "came to cards after a long drive, a flat tire, and a very patient motel clerk",
    "learned the game in a monastery where the monks played only for silence",
    "played in a midnight game on a toll bridge that kept the dealer awake",
    "learned to read a poker face from a nun who ran a bingo hall on the side",
    "took up the game to impress a woman who never once looked at the table",
    "inherited a deck of marked cards and decided to play them straight for once",
    "came to the game after a train derailed and the only dry car had a table",
    "was taught by a retired stage actor who believed every bluff needed a monologue",
    "learned poker in a ballroom that used to host lessons in ballroom dancing",
    "slid into the game through a cousin who ran a laundromat, a hardware store, and a bar",
    "found a weathered card table at a lake house and refused to let it go",
    "was asked to sit in on a game and never found the right moment to stand up",
    "traded a violin for a seat at a rooftop table over a noisy city street",
    "sat down to play in an observatory and learned to read the odds from the stars",
    "was marooned at a bus depot and taught the game by a stranger with a briefcase",
    "played cards in a tent during a flood relief drive and then ran the game for years",
    "learned to bluff in a choir loft where the sopranos never believed a word",
    "won a ticket to a regional tournament in a Sunday crossword contest",
    "learned the game on a long-haul bus that got stuck overnight in a snowdrift",
    "took up poker after a long bout of insomnia and a radio that played only static",
    "was persuaded to join a game at a retirement dance by a widow named Marguerite",
    "lost a bet on a horse race and paid it off by learning how to deal",
    "learned the game in a laundry room with the dryers as the only audience",
    "learned to bluff while doing hospital night shifts with a bored resident",
    "was given a deck in a bowling alley locker and told to keep it dry",
    "learned to read cards off the backs of bus tickets during a long night ride",
    "was offered a seat at a private table because of a tattoo of a diamond",
    "played in a basement game under a church that had long since been torn down",
    "learned from a sailor who believed the cards were a map to a sunken harbor",
    "found an old betting slip folded inside a hymnbook and cashed it in at a tavern",
    "learned the game on a passenger ferry that doubled as a floating casino",
    "spent a long layover in a mall learning to cheat from a retired pickpocket",
    "was invited to a game in a sanitarium garden and never quite recovered",
    "got into the habit when a cousin lost a motorcycle and wanted it back",
    "learned the rules from a cardboard placard on a cafeteria wall during a blackout",
    "inherited a poker set from a grandfather who never once admitted to losing",
    "took up the game while recovering from a bee sting and a bad review",
    "learned to bluff in a gymnasium where the basketball hoops served as chip stacks",
    "learned the game while stuck in an elevator with a retired crooner",
    "got a seat at the table by agreeing to take the dealer's nightly shift",
    "learned to bet by watching a pigeon peck at breadcrumbs on a scale",
    "began playing when a sibling was sent away and the cards were all that stayed",
    "found a deck of cards wedged inside a pinball machine on a pier",
    "was recruited by a tugboat crew in a bar where every drink came with a card",
    "took up cards after a second cousin's funeral became a long, strange, lucrative poker night",
    "learned the game from an old cook who used the pot as a timer for supper",
    "came to the table as a joke and stayed for thirty years, give or take a few",
    "learned to read hands from a seamstress who could see threads in the dark",
    "was dealt into a game during a sleepless shift at the telephone exchange",
    "came to poker while mapping a canal that was never dug",
    "won a card game at a lodge picnic and was never invited back to the picnic",
    "learned the game while convalescing in a ski lodge that never opened that year",
    "got lost on a mountain road and stumbled into a game in a stranger's cabin",
    "learned bluffing from a radio host who insisted every silence was a lie",
    "was taught to deal by a cabinet maker who thought the cards were furniture",
    "came to the table after a carnival fortune teller predicted a flush and a fight",
    "drifted into a weekly game above a shoe repair shop and never came down",
    "learned the game in an empty courthouse waiting for a verdict that never came",
    "was a stowaway on a freight car that doubled as a card room for drifters",
    "was sold a set of cards by a door-to-door salesman who swore they were sacred",
    "learned from a dealer in a seaside arcade who never lost a single chip",
    "inherited an entire tournament schedule from an uncle who vanished in a hailstorm",
    "got into the game at a wartime dance and never quite put the cards down",
    "learned to read a table from a stenographer who typed every bet in shorthand",
    "came to poker while hiding out in a shuttered movie palace with a deck of playing cards",
    "fell in love with the game during a long convalescence after a train wreck",
    "was taught by an old hermit who played solitaire with strangers' letters",
    "came to the game through a radio contest and a suspiciously well-timed phone call",
    "learned to play in a cellar lit by a single bulb and a jar of pickles",
    "won a seat in a game by being the only passenger who could name the dealer's dog",
    "took up the game after a dream in which every card was a small, dry bone",
    "learned the rules from a lighthouse keeper's logbook, which had a page of rules pasted inside",
    "was ordained as a card player at a midnight lodge ceremony with a borrowed ring",
    "learned the trade at a seaside pavilion where the dealers spoke only in suits",
    "came to the table after an uncle's estate was settled in a single, bitter card game",
    "fled a city hospital in pajamas and found a poker table in a bus shelter",
    "learned to deal from a hymn book, one verse for every hand",
  ],
  oc = [
    "Bismarck",
    "Sheboygan",
    "Ogallala",
    "Yakima",
    "Waco",
    "Flint",
    "Erie",
    "Toledo",
    "Missoula",
    "Elko",
    "Gallup",
    "Dubuque",
    "Joplin",
    "Amarillo",
    "Abilene",
    "Pueblo",
    "Casper",
    "Winona",
    "Hibbing",
    "Marquette",
    "Traverse City",
    "Alpena",
    "Saginaw",
    "Lima",
    "Youngstown",
    "Altoona",
    "Wheeling",
    "Roanoke",
    "Asheville",
    "Macon",
    "Valdosta",
    "Pensacola",
    "Natchez",
    "Shreveport",
    "Texarkana",
    "Enid",
    "Hutchinson",
    "Salina",
    "Kearney",
    "Grand Island",
    "Scottsbluff",
    "Laramie",
    "Rock Springs",
    "Moab",
    "Cedar City",
    "Needles",
    "Eureka",
    "Crescent City",
    "Klamath Falls",
    "Pendleton",
    "Astoria",
    "Port Angeles",
    "Sitka",
    "Nome",
    "Fairbanks",
    "Kodiak",
    "Bangor",
    "Presque Isle",
    "Lewiston",
    "Keene",
    "Plattsburgh",
    "Watertown",
    "Oswego",
    "Elmira",
    "Poughkeepsie",
    "Hagerstown",
    "Cumberland",
    "Kingsport",
    "Wilmington",
    "Camden",
    "Atlantic City",
    "Paducah",
    "Owensboro",
    "Bowling Green",
    "Cookeville",
    "Johnson City",
    "Gadsden",
    "Dothan",
    "Tupelo",
    "Meridian",
    "Hattiesburg",
    "Gulfport",
    "Jackson",
    "Greenville",
    "Chattanooga",
    "Sandusky",
    "Mansfield",
    "Zanesville",
    "Chillicothe",
    "Wooster",
    "Kokomo",
    "Elkhart",
    "Mankato",
    "Brainerd",
    "Bemidji",
    "Minot",
    "Williston",
    "Dickinson",
    "Miles City",
    "Billings",
    "Kalispell",
    "Ketchikan",
    "Hilo",
    "Las Cruces",
    "Alamogordo",
    "Farmington",
    "Alamosa",
    "Emporia",
    "Ottumwa",
    "Galesburg",
    "Kamloops",
    "Moncton",
    "Yellowknife",
    "Whitehorse",
    "Lethbridge",
    "Sudbury",
    "Thunder Bay",
    "Corner Brook",
    "Hull",
    "Stoke",
    "Dudley",
    "Wigan",
    "Swindon",
    "Luton",
    "Gloucester",
    "Lincoln",
    "Penzance",
    "Carlisle",
    "Aberdeen",
    "Inverness",
    "Taunton",
    "Scarborough",
    "Grimsby",
    "Eastbourne",
    "Ennis",
    "Tralee",
    "Sligo",
    "Letterkenny",
    "Mullingar",
    "Athlone",
    "Mildura",
    "Bundaberg",
    "Toowoomba",
    "Broken Hill",
    "Kalgoorlie",
    "Launceston",
    "Oaxaca",
    "Morelia",
    "Zacatecas",
    "Hermosillo",
    "Saltillo",
    "Merida",
    "Jodhpur",
    "Udaipur",
    "Kochi",
    "Madurai",
    "Mysore",
    "Shimla",
    "Varanasi",
    "Brno",
    "Ostrava",
    "Kosice",
    "Lviv",
    "Gdansk",
    "Lublin",
    "Szeged",
    "Plovdiv",
    "Sapporo",
    "Sendai",
    "Kanazawa",
    "Matsuyama",
    "Hiroshima",
    "Nagasaki",
    "Hakodate",
    "Tromso",
    "Dunedin",
    "Nelson",
    "Valdivia",
    "Arequipa",
    "Cordoba",
    "Tangier",
    "Kumasi",
    "Mombasa",
    "Recife",
    "Stavanger",
  ],
  ic = [
    "Anna",
    "Bruno",
    "Clara",
    "Dev",
    "Eliot",
    "Fatima",
    "Gustavo",
    "Hana",
    "Idris",
    "Jacinta",
    "Kareem",
    "Lorenzo",
    "Mina",
    "Nikolai",
    "Oona",
    "Piotr",
    "Quentin",
    "Rosalind",
    "Stellan",
    "Tamsin",
    "Umberto",
    "Valentina",
    "Walter",
    "Xiomara",
    "Yara",
    "Zeke",
    "Aiden",
    "Bianca",
    "Cyrus",
    "Dorothy",
    "Emeka",
    "Freya",
    "Gordon",
    "Hazel",
    "Isaac",
    "Juniper",
    "Kofi",
    "Lottie",
    "Marcus",
    "Nadia",
    "Otis",
    "Petra",
    "Quinn",
    "Rhea",
    "Simon",
    "Thea",
    "Ulrich",
    "Vera",
    "Wendell",
    "Xander",
    "Yolanda",
    "Zadie",
    "Abigail",
    "Benedikt",
    "Calvin",
    "Delia",
    "Ezra",
    "Frida",
    "Gilberto",
    "Hortense",
    "Ibrahim",
    "Jun",
    "Keiko",
    "Lars",
    "Mabel",
    "Nell",
    "Octavio",
    "Pilar",
    "Ramona",
    "Sven",
    "Trinidad",
    "Ugo",
    "Verna",
    "Willa",
    "Agnieszka",
    "Bogdan",
    "Camille",
    "Dexter",
    "Edith",
    "Fernando",
    "Gwen",
    "Harold",
    "Inez",
    "Jasper",
    "Kimberly",
    "Lucia",
    "Mortimer",
    "Nina",
    "Orla",
    "Pedro",
    "Rosa",
    "Sebastian",
    "Tove",
    "Vikki",
    "Winston",
    "Yuki",
    "Zofia",
    "Augustine",
    "Brigid",
    "Cosmo",
    "Dagny",
    "Ernesto",
    "Felicity",
    "Gunnar",
    "Hiroshi",
    "Isolde",
    "Jorge",
    "Kaori",
    "Ludwig",
    "Maeve",
    "Nasrin",
    "Olwen",
    "Pascal",
    "Qiana",
    "Reuben",
    "Sunniva",
    "Tobias",
    "Usha",
    "Vonda",
    "Wilhelmina",
    "Yevgeny",
    "Zoltan",
    "Adaeze",
    "Brandt",
    "Constance",
    "Esra",
    "Florian",
    "Gisela",
    "Hamid",
    "Ingeborg",
    "Javier",
    "Kenneth",
    "Leilani",
    "Malik",
    "Nicoletta",
    "Oskar",
    "Parker",
    "Rosamund",
    "Sanjay",
    "Tallulah",
    "Ansel",
    "Bernadette",
    "Cillian",
    "Dolores",
    "Elio",
    "Faith",
    "Gareth",
    "Honor",
    "Ilse",
    "Juno",
    "Kazimierz",
    "Lisbet",
    "Marisol",
    "Nolan",
    "Odile",
    "Perpetua",
    "Quincy",
    "Renata",
    "Silas",
    "Thaddeus",
    "Ursula",
    "Vance",
    "Wanda",
    "Xenia",
    "Yvette",
    "Zarina",
    "Alma",
    "Bartholomew",
    "Cleo",
    "Dario",
    "Elspeth",
    "Fenella",
    "Gaston",
    "Hester",
    "Iva",
    "Jabari",
    "Kirsten",
    "Lachlan",
    "Mirabel",
    "Nikhil",
    "Oriana",
    "Prudence",
    "Rasmus",
    "Sabine",
    "Tadeo",
    "Umar",
    "Vivienne",
    "Waylon",
    "Xochitl",
    "Yannick",
    "Zora",
    "Aurelio",
    "Bronwyn",
    "Dalia",
    "Eugenia",
    "Fletcher",
    "Gemma",
    "Hollis",
    "Isadora",
    "Jarrah",
    "Kiera",
    "Lowell",
    "Mariko",
    "Nathaniel",
    "Opal",
    "Pietro",
    "Queenie",
    "Rufus",
    "Sigrid",
    "Tiberius",
    "Ulla",
    "Vashti",
    "Wilder",
    "Xavi",
    "Yesenia",
    "Zelda",
    "Ansgar",
    "Brenna",
    "Corwin",
    "Dorian",
  ],
  rc = [
    "Sad Sack",
    "Cornerstone",
    "Parakeet",
    "Gravy",
    "Pinstripe",
    "Velvet",
    "Mulligan",
    "Tortoise",
    "Cashmere",
    "Stovepipe",
    "Lemonade",
    "The Auditor",
    "Brass",
    "Sandbar",
    "Whistler",
    "Dustbowl",
    "Cabbie",
    "Hummingbird",
    "Buttons",
    "Lighthouse",
    "The Dentist",
    "Gumshoe",
    "Cricket",
    "Mink",
    "Fastback",
    "Sawdust",
    "Pecan",
    "Ledger",
    "Overtime",
    "Milkshake",
    "Coyote",
    "Fiddler",
    "Glacier",
    "Rolodex",
    "Tuxedo",
    "Nickel",
    "Porch Light",
    "Thimble",
    "Cookie",
    "The Accountant",
    "Grizzly",
    "Cobalt",
    "Wagon",
    "Snapdragon",
    "Barnacle",
    "Dove",
    "Ferris",
    "Tailgate",
    "Old Faithful",
    "Trombone",
    "Honeybee",
    "Magpie",
    "Tiptoe",
    "Gridlock",
    "Pebble",
    "Shoelace",
    "Kettle",
    "Wildcat",
    "Calliope",
    "Blackjack",
    "Sunroof",
    "Gypsum",
    "Corkscrew",
    "Hangnail",
    "Peppermint",
    "Scarecrow",
    "Parlay",
    "Chimney",
    "Dingo",
    "Rhubarb",
    "Second Wind",
    "Quarterback",
    "Lantern",
    "Bobcat",
    "Hacksaw",
    "Latte",
    "Velcro",
    "Bingo",
    "Stonewall",
    "Zipper",
    "Hopscotch",
    "The Tax Man",
    "Deadpan",
    "Tinfoil",
    "Cupcake",
    "Woodpecker",
    "Dowser",
    "Snowplow",
    "Gumball",
    "Rainchecks",
    "Lockjaw",
    "Sundial",
    "Overhead",
    "The Sphinx",
    "Limestone",
    "Mosquito",
    "Chowder",
    "Flatbush",
    "Warranty",
    "Sprocket",
    "Dynamo",
    "Marigold",
    "Ballpoint",
    "Cheddar",
    "Fossil",
    "Turnstile",
    "Brisket",
    "Trapdoor",
    "Bugle",
    "Matchstick",
    "Coastline",
    "Tallboy",
    "Jackhammer",
    "Pinecone",
    "Smokestack",
    "Oatmeal",
    "Canary",
    "Hushpuppy",
    "Ponytail",
    "Yardstick",
  ],
  lc = {
    looseness: {
      low: [
        "waits for aces like a bus that never comes",
        "plays only premium hands and sulks about the rest",
        "gets bored of the table before the flop arrives",
        "treats every hand as a fragile family heirloom",
        "burns cards only after a notarised invitation",
        "mutters about odds and folds toward the exit",
        "keeps a list of hands and never checks it",
        "sits out the deal and reads a pamphlet on patience",
        "mistakes the gap between hands for a warning sign",
        "folds on the button as a matter of principle",
        "considers seven-deuce a crime against arithmetic",
        "waits in the lobby of every hand for better company",
        "plays a tight range the way a monk keeps vows",
        "stares down small pairs and folds them unopened",
        "believes most hands are a trap set by the dealer",
        "opens rarely, like a museum with a grumpy guard",
        "lets the blinds pass like weather it cannot control",
      ],
      xlow: [
        "folds everything except a royal flush in a dream",
        "would fold a winning hand to avoid a conversation",
        "has not entered a pot since the Eisenhower administration",
        "plays a hand only if the cards sign a waiver",
        "treats the deck as a hostile foreign government",
        "folds its own blinds and apologises to the pot",
        "considers any two cards a suspicious proposal",
        "enters the pot only under a court order",
        "sits behind a wall of folded cards like a fortress of regret",
        "folds before the flop has finished being dealt",
      ],
      mid: [
        "plays a sensible hand and tips the waiter",
        "checks the odds with a shrug and a pencil",
        "calls when reasonable and folds when sensible",
        "keeps a middling pace like a commuter on a bus",
        "enters the pot at the usual times with a usual sigh",
        "plays most playable hands and folds the rest without drama",
        "nods at a decent hand and passes on a poor one",
        "takes a fair share of pots and a fair share of losses",
        "behaves like a spreadsheet with a mild sense of humour",
        "plays a steady game a dentist would find reassuring",
        "sits between caution and nerve like a lukewarm bath",
        "plays the flop without fanfare or a second coffee",
        "makes reasonable plays and records them in a polite diary",
        "wins some and loses some, like a sensible weather report",
      ],
      high: [
        "enters every pot like a tourist who paid for the whole bus",
        "calls the big blind with anything, including a shrug",
        "plays seven hands before the dealer finishes a sentence",
        "treats folding as a rumour nobody at the table has heard",
        "stays in pots out of pure hospitality",
        "sees every flop as an invitation to a surprise party",
        "limps in with a grin and a bucket of optimism",
        "shows up to the flop like a lighthouse at a tidal wave",
        "cannot pass a pot without tasting it first",
        "plays suited trash with the confidence of a parade marshal",
        "enters the hand before the cards have finished landing",
        "treats the muck as an unreasonable place to hide",
        "buys into every hand like a raffle with bad odds",
        "spreads chips across the felt like a cheerful gardener",
        "plays hands that a sensible person would call weather",
        "keeps the pot alive with the enthusiasm of a stray dog",
        "invites the table to a feast of marginal hands",
        "plays so many hands the dealer starts a loyalty card",
      ],
      xhigh: [
        "plays every hand dealt and a few still hiding in the deck",
        "has never folded, not even when the house burned down",
        "considers the fold button a myth told to children",
        "enters the pot before the blinds have learned their names",
        "plays two cards like a crowd of unpaid volunteers",
        "calls into every pot like a tide with no moon",
        "plays so loosely the felt develops a rash",
        "considers the muck a polite suggestion to be ignored",
        "enters a hand with two sevens and a hymn",
        "never sits out, not even during the earthquake drill",
      ],
    },
    aggression: {
      low: [
        "checks politely and then apologises to the community cards",
        "calls every bet like a shy guest accepting cake",
        "prefers a quiet check to any sort of commotion",
        "slides chips across as if returning library books",
        "lets the other players do the talking at the table",
        "passes the action along like a polite hot potato",
        "hums and checks while the pot quietly grows",
        "calls, calls again, and then calls the manager",
        "waits for someone else to make the awkward decision",
        "treats raising as a rude word at a family dinner",
        "checks the river with the air of a cautious librarian",
        "shuffles chips and calls with a sorry look",
        "leaves the betting to the braver faces at the table",
        "mumbles check and studies the ceiling for guidance",
        "follows the leader and calls it leadership",
        "avoids raising like a cat avoids a bath",
        "makes peace with every bet and calls it diplomacy",
        "checks with the calm of a ticket inspector on holiday",
      ],
      xlow: [
        "checks a royal flush and asks whether that is allowed",
        "has not made a bet since a lighthouse went dark",
        "treats chips as sacred relics that must never be risked",
        "apologises to the pot before calling its tiny share",
        "would rather lose quietly than offend the dealer with a bet",
        "checks the flop, the turn, the river, and the chair",
        "tiptoes past every bet like a cat on a hot roof",
        "whispers check from behind a folded newspaper",
        "shrugs at the nuts and checks them away",
        "politely declines to take part in any aggression whatsoever",
      ],
      mid: [
        "bets when the cards ask nicely and checks when they do not",
        "raises the occasional hand and keeps the rest tidy",
        "takes a reasonable line and collects a reasonable pot",
        "pushes a bet now and then, like a neighbour mowing the lawn",
        "balances brave and boring like a good barista",
        "plays the middle of the road, which is quite a busy road",
        "raises when the math shouts and checks when it whispers",
        "makes an ordinary bet with the poise of a shop assistant",
        "builds pots at a sensible pace, without fanfare or flags",
        "bets a fair share and folds a fair share, honestly",
        "nudges the pot up occasionally, mostly to be polite",
        "plays with a mild appetite, neither hungry nor full",
        "chooses the sensible size and the sensible moment",
        "raises now and then like a bus that runs on time",
      ],
      high: [
        "raises before the cards have finished their introduction",
        "bets the pot as if the table owes a favour",
        "fires a raise at every chance like a nervous firework factory",
        "treats checking as an insult to the bank account",
        "turns every street into a small hostile takeover",
        "punches the pot with a raise, then asks for seconds",
        "builds the pot like a dramatic architect with dynamite",
        "raises on the flop, the turn, and the wrong side of the room",
        "keeps the aggression running like an espresso machine",
        "bets and raises until the table reaches for umbrellas",
        "treats every spot as an opening for a sales pitch",
        "shouts raise through a megaphone made of chips",
        "pushes forward with the zeal of a door-to-door encyclopedia seller",
        "raises the stakes on every street and most of the chairs",
        "hurls chips at the middle like confetti at a rowdy wedding",
        "makes every decision a loud one played on a trumpet",
        "raises so often the dealer starts sweating",
        "converts every hand into a parade of aggressive gestures",
      ],
      xhigh: [
        "raises every street until the chips file a complaint",
        "shoves the entire stack before anyone has finished blinking",
        "treats the table as a hostage negotiation that must be won",
        "bets the pot, then the chairs, then the carpet",
        "declares war on checking and sends the army out early",
        "reraises a dealer's joke and demands a rematch",
        "turns each hand into a gunfight with a bulldozer",
        "jams every pot like a traffic warden with a grudge",
        "goes all in to see whether the walls will flinch",
        "makes the felt a warzone of tiny, aggressive chips",
      ],
    },
    bluffiness: {
      low: [
        "carries a face that reads like a notarised receipt",
        "wears honesty on the sleeve and a tiny price tag",
        "says nothing with its chips that the cards do not already say",
        "bets only what the hand can actually support",
        "has never once spun a story across the felt",
        "tells the truth in a voice that bores the room",
        "keeps the poker face as plain as a parking sign",
        "stacks chips in neat rows with nothing hidden inside",
        "offers the honest truth like a librarian reading aloud",
        "lets the cards tell the story and mostly agrees",
        "places bets that match the hand, which baffles everyone",
        "folds the moment the hand is hopeless and says so",
        "would sooner lose than deliver a bet with a wink",
        "signals strength only when strength is actually present",
        "keeps no secret drawers and no tricks up the sleeve",
        "treats misdirection as a crime against plain speaking",
        "bets like an accountant reconciling an honest ledger",
      ],
      xlow: [
        "never bluffs once, not even at a funeral for bluffing",
        "would confess to a bluff before anyone asked for proof",
        "bets like a confessional booth, with every word on record",
        "hands out the truth like free pamphlets at a train station",
        "transmits every hand so faithfully the cards look nervous",
        "believes a bet is a sincere promise and keeps promises",
        "has no mask and no spare mask either",
        "broadcasts strength or weakness with the subtlety of a foghorn",
        "would not dream of a sneaky grin across the felt",
        "plays so straight that a ruler feels inadequate",
      ],
      mid: [
        "bluffs now and then, mostly when the mood is right",
        "mixes honest bets with the occasional wink",
        "keeps a modest bag of tricks, rarely opened",
        "tells a small story at the table once in a while",
        "bets for value most times and for mischief sometimes",
        "takes the odd gamble with a shrug and a straight face",
        "represents a hand in a manner that is almost respectable",
        "shows a little theatre, then gets back to business",
        "balances the truth with a decent helping of fiction",
        "applies a dash of deception, the way cooks use salt",
        "sometimes plays a hand it does not hold, politely",
        "pulls a modest feint on the river, then retreats",
        "bluffs occasionally, like a neighbour pretending to be out",
        "keeps the bluff rate about as exciting as a timetable",
      ],
      high: [
        "bluffs first and wonders what the cards were for",
        "makes a bet that is mostly fiction and mostly delightful",
        "represents a flush with a pair and a loud smile",
        "sells a monster hand that exists only in the imagination",
        "runs bluffs like a fairground con with a bus schedule",
        "shovels fake strength onto the felt like a hopeful gardener",
        "lies to the table with the grace of a cathedral choir",
        "gets caught bluffing and sells the rematch as a masterpiece",
        "wraps every bet in an elaborate and entirely invented backstory",
        "tells the table a flush story the cards never heard of",
        "bets huge on nothing and calls the silence a victory",
        "threatens the nuts with a grin that could hang paintings",
        "invents a royal flush with unapologetic cheek",
        "bluffs so often the cards have started filing complaints",
        "turns the board into a stage for elaborate fabrications",
        "shows a bluff with the confidence of a crooked magician",
        "treats the truth as a tourist attraction nobody visits",
        "bets a bluff, a bluff, and somehow a bluff again",
      ],
      xhigh: [
        "bluffs with a box of tissues and a mountain of nerve",
        "bets empty hands so often the pot forgets its own name",
        "has a fictional flush for every street and every street is fiction",
        "invents an entire hand and defends it with a sermon",
        "bluffs the river, the table, and eventually the dealer's mother",
        "lies so grandly the felt wants a sequel",
        "sells invisible straights and collects real money for them",
        "makes up the cards in its head and bets them with gusto",
        "believes every bluff is a masterpiece in a gallery of nothing",
        "bluffs from the first card to the last and does not stop for weather",
      ],
    },
    stubbornness: {
      low: [
        "folds at the first sign of trouble and says sorry",
        "lays down a strong hand at the faintest raise",
        "backs away from the pot like a cautious tortoise",
        "surrenders a hand before the river has even been named",
        "folds to a whisper and a sigh from across the table",
        "drops the cards as soon as the board looks unhappy",
        "takes one look at a bet and retreats to the exit",
        "gives up pots like unwanted umbrellas in the rain",
        "folds big pairs because a stranger frowned",
        "leaves the pot the moment doubt pokes its head in",
        "surrenders a set to a shy glance",
        "admits defeat before the dealer has finished the sentence",
        "will fold a flush to avoid a rude conversation",
        "retreats from every showdown with a polite cough",
        "abandons promising hands with the speed of a startled hedgehog",
        "folds the second anyone looks serious about a bet",
        "wilts at a single raise and apologises to the felt",
        "folds a nut hand and thanks the table for the chance",
      ],
      xlow: [
        "folds the nuts the moment a raise is mentioned",
        "surrenders every pot to a minor bluff and a sob",
        "has never called a bet without a pre-written apology",
        "folds in terror whenever the river card looks cross",
        "lays down the winner and then asks for a second opinion",
        "leaves a monster hand on the table as a gift to the room",
        "folds a full house to the sound of a cough",
        "would fold to a pair of mild suspicions and a sigh",
        "turns hands over and folds faster than a commuter hails a taxi",
        "slides out of every showdown on tiptoe and good manners",
      ],
      mid: [
        "calls a reasonable bet and folds a reasonable hand",
        "holds on to decent hands and lets go of bad ones",
        "weighs a raise and decides with a measured sigh",
        "stays in when the pot is fair and leaves when it is not",
        "will call down a medium hand, then sensibly think twice",
        "likes a fair fight and knows when to walk away",
        "considers a bet, asks for a moment, and reaches a verdict",
        "folds when the odds say so and grumbles only a little",
        "defends a marginal hand for a street, then reconsiders gently",
        "keeps a level head and a level stack of chips",
        "calls one bet, pauses, and then makes a measured decision",
        "stays measured on the river, neither bold nor scared",
        "lets go of a hand the moment the math says so, reluctantly",
        "follows the odds with a patient and unbothered expression",
      ],
      high: [
        "calls down the river in a pair of mismatched socks",
        "refuses to fold, even when the board is screaming",
        "pays off every bet to prove a point nobody asked about",
        "stays in the pot out of sheer, bullheaded principle",
        "holds on through three bets and a fire alarm",
        "folds never and calls always, as a matter of honour",
        "calls the final bet to see the card that breaks the table",
        "defends a pair of twos as if it were the crown jewels",
        "refuses to fold a hand even after the dealer apologises",
        "calls because a fold would feel like losing an argument",
        "clings to marginal hands like a koala on a eucalyptus",
        "drags every pot to the showdown on sheer stubborn spite",
        "shrugs off strong bets and calls with an extra cup of stubbornness",
        "says call and means it, all the way to the river",
        "treats folding as a personal insult from the cards",
        "calls every bet the ocean could throw at the table",
        "sticks to the hand like wallpaper glue on a bad wall",
        "calls down every street and then complains about the river",
      ],
      xhigh: [
        "has never folded, not even under a mountain of chips",
        "calls the river out of pure, glorious refusal",
        "laughs at every raise and calls it a joke",
        "would call a bet from the other side of a locked door",
        "treats a fold as a dishonourable rumour started by rivals",
        "calls down so often the dealer keeps a tiny chair waiting",
        "pays off the nuts and the nonsense with equal devotion",
        "stands firm while the walls of the room start to lean",
        "calls every street as if loyalty to the pot were a sacred vow",
        "has to be carried away from the showdown by ushers",
      ],
    },
    betSize: {
      low: [
        "makes dainty bets that barely disturb the felt",
        "nudges the pot with a single chip and a murmur",
        "sizes bets like a careful pharmacist measuring a dose",
        "keeps the wager modest, like a picnic blanket",
        "places coins in the middle as if buying a bun",
        "bets a sliver of the pot and feels very responsible",
        "offers tiny sums with the air of a thrifty grandmother",
        "makes bets so small the chips barely notice",
        "chooses the smallest chip and sets it down with pride",
        "slides a dainty stack forward like a cautious diplomat",
        "prefers pocket change to anything shaped like a real bet",
        "bets the crumbs and leaves the pot in peace",
        "measures wagers in pennies and polite eyebrows",
        "pushes forward a neat little pile like a dollhouse fence",
        "keeps every bet compact, as if the table were a library",
        "lets the bet sit quietly, like a teacup on a saucer",
        "wagers the least that can be called a wager",
        "places a modest bet and asks whether that is enough",
      ],
      xlow: [
        "bets a single chip to pay for the privilege of looking",
        "wagers a crumb and apologises for the crumb",
        "offers the smallest bet ever recorded on the felt",
        "pushes a mote of chip into the middle and hopes",
        "bets so tiny the dealer needs a magnifying glass",
        "treats a bet as a sad little receipt for attention",
        "sets a minuscule wager with the solemnity of a funeral programme",
        "wagers chip-sized whispers and retreats behind a napkin",
        "bets only the change found in a coat pocket",
        "slides a pebble of chips forward and calls it aggression",
      ],
      mid: [
        "bets about half the pot most of the time, roughly",
        "sizes wagers sensibly without showing off the chips",
        "chooses a bet that looks ordinary across the felt",
        "places a reasonable stack, neither dainty nor dramatic",
        "bets a middling amount with the air of a decent bus driver",
        "offers a fair bet and waits for a fair reply",
        "keeps the wager in the sensible middle of the table",
        "puts a tidy pile forward and then sits back",
        "sizes the bet to the pot like a baker measuring flour",
        "places wagers that fit the moment, most of the time",
        "bets a plain amount, neither small nor silly",
        "sets a standard bet that a shopkeeper would approve",
        "bets with the sober calm of a commuter buying a coffee",
        "places an honest middle-sized bet and moves on",
      ],
      high: [
        "bets big enough to make the waiter check the floor",
        "shoves a towering stack into the middle with a flourish",
        "sizes every wager like a skyscraper under construction",
        "bets the whole pot with a theatrical flick of the wrist",
        "makes wagers that require two hands and a forklift",
        "pushes enormous piles forward like a bulldozer with a ribbon",
        "makes the dealer reach for a second chair",
        "slides a gigantic stack across the felt with ceremony",
        "bets the kind of sum people tell stories about afterward",
        "places wagers large enough to need their own parking space",
        "makes a huge bet and waits, hands folded, for applause",
        "shoves in a tower of chips like a lighthouse of ambition",
        "bets absurd amounts with the cheer of a lottery winner",
        "makes every bet a monument to excess",
        "pushes the pot toward the sky on a stack of bravado",
        "bets oversized piles, then announces them by name",
        "sends colossal wagers into the middle like confetti cannons",
        "bets large and then insists the room is spacious enough",
      ],
      xhigh: [
        "shoves the entire stack forward with the grandeur of a parade float",
        "bets the whole table's worth on a single card of hope",
        "bets more than the pot, the chairs, and a small mortgage",
        "makes wagers so large the dealer requires an interpreter",
        "bets like an empire pouring concrete on a hillside",
        "sends mountains of chips across the felt in one motion",
        "bets everything, then asks the bank for an encore",
        "shoves a stack the size of a small hotel onto the felt",
        "makes bets so colossal the cards need a permit",
        "bets the entire bankroll on a whim and a grin",
      ],
    },
    volatility: {
      low: [
        "shrugs off bad beats like a duck shaking off rain",
        "stays calm after losing a pot to a lucky river",
        "meets a cooler with a sigh and a glass of water",
        "keeps a steady face through every ugly runout",
        "treats bad luck as a weather report, not a personal attack",
        "loses a big pot and still tips the dealer warmly",
        "stays serene while the board goes wildly wrong",
        "recovers from disasters with the composure of a lighthouse keeper",
        "takes a bad beat and asks politely for the next hand",
        "gives the chips back to fate with a gentle nod",
        "thinks about losses with the detachment of a tax auditor",
        "smiles through a slump like a steady ferry on grey water",
        "files every setback under mild inconvenience",
        "remains level after a brutal river and a rude sneeze",
        "approaches losing streaks like an old gardener and the rain",
        "nods at a cooler and goes back to the tea",
        "keeps its mood as even as a well-made bed",
        "loses without drama and wins without a victory dance",
      ],
      xlow: [
        "shrugs off a full house loss like a light drizzle",
        "takes eleven bad beats in a row and hums a hymn",
        "has the emotional range of a placid lake at dawn",
        "responds to disaster with a very slow blink",
        "would lose a fortune and then recommend the sandwiches",
        "remains untroubled by the cosmic injustice of rivers",
        "counts defeats like weather and forgets them by lunch",
        "never raises a voice, not even at a bad river",
        "carries losses like a librarian carries an umbrella",
        "accepts every cooler with the peace of a sleepy cat",
      ],
      mid: [
        "feels a sting after a bad beat, then gets over it",
        "grumbles briefly at a cooler and moves on",
        "notices a bad river and mentions it quietly",
        "takes losses in stride most of the time, sometimes sighing",
        "shows a flicker of annoyance, then resets calmly",
        "is mildly rattled by bad luck and then mildly restored",
        "sighs at a lost pot and starts the next hand",
        "handles a rough night with ordinary, reasonable grace",
        "accepts a bad beat with a short grumble and a sip of tea",
        "feels the ordinary sting of losing and carries on",
        "takes a cooler with a wince and a shrug",
        "lets a bad run bother the mood for a hand or two",
        "takes a loss, a sigh, and the next seat with equal care",
        "recovers from bad beats at a regular, unremarkable pace",
      ],
      high: [
        "slams the felt after a river that did not deserve to exist",
        "rages at the dealer over a lost hand from the previous century",
        "throws a chip across the room with a cry of betrayal",
        "starts a feud with the cards after one unlucky runout",
        "declares war on the river and loses the war at speed",
        "bangs the table and swears at the innocent deck",
        "turns every bad beat into a personal vendetta",
        "sulks, mutters, then bets like a ship on fire",
        "goes red in the face at every card that lands wrong",
        "blames the shuffle, the lights, and the chair for losses",
        "stomps off the table after a sneeze of bad luck",
        "takes one cooler as proof the universe hates the table",
        "revolts against fate with reckless, furious betting",
        "yells at the flop like a referee with no whistle",
        "slams a fist down after every ugly river",
        "chases losses with a fevered grin and a shaking stack",
        "sees a bad beat and decides to fight the room",
        "tilts so hard the chips start looking for an exit",
      ],
      xhigh: [
        "tilts like a volcano someone forgot to close",
        "explodes at the table after every lousy card dealt",
        "screams at the chips and then at the ceiling",
        "bolts across the room after a single cooler and a sneer",
        "throws a full tantrum at the deck and the dealer's dog",
        "erupts in red fury and burns the rest of the stack",
        "flips the table in spirit and then tries it in person",
        "rages until the room needs a fire extinguisher",
        "spirals into outrage with the speed of a runaway train",
        "turns a single river into a three-act tragedy",
      ],
    },
  },
  cc = {
    "folds-3bet": [
      "hates being three-bet and quietly folds to the insult",
      "folds to any re-raise without a premium hand in sight",
      "takes a three-bet personally and retreats to the bench",
      "mutters about the pot while folding to every re-raise",
      "surrenders at the first hint of a three-bet",
      "believes a re-raise is a summons from the wrong ghost",
      "folds like a disgraced bank clerk facing a three-bet",
      "abandons the hand whenever someone pushes the stakes higher",
      "reads every three-bet as a conspiracy against the blinds",
      "retreats from re-raises with the dignity of a shipwreck",
      "keeps a folding card ready for each three-bet",
      "sighs, shrugs and folds to any raise over the raise",
      "treats re-raises as weather best avoided by staying home",
      "folds early whenever the table turns politically aggressive",
    ],
    "river-fold": [
      "folds the river to any big bet without a strong hand",
      "loses nerve on the final card and folds to pressure",
      "hears the last card whisper doom and quietly folds",
      "surrenders the river whenever the pot grows teeth",
      "folds the last street like a bureaucrat facing a fine",
      "chokes on big river bets and slides away",
      "abandons the river the moment the bet looks serious",
      "grows pale at the river and folds with stately despair",
      "folds when the final card arrives wearing a suit of menace",
      "dreads the river and surrenders to any heavy wager",
      "folds the end of every hand under mild intimidation",
      "leaves the river to whoever sounds most certain",
      "folds the last card when the bet feels like a verdict",
      "drops the cards on the river as if warned by a fortune cookie",
    ],
    "no-river-bluff": [
      "never bluffs the river no matter how the cards gossip",
      "keeps every river bet honest as a parish ledger",
      "refuses to lie on the final street out of pure principle",
      "checks the river and calls it a matter of conscience",
      "treats river bluffing as a sin against the felt",
      "has never once fired a river fib in the history of the room",
      "leaves river bluffs to braver and sillier souls",
      "considers the final street too sacred for deception",
      "gives up on river lies the way monks give up on wine",
      "prefers a quiet check to any river bluff whatsoever",
      "guards the last street against fiction and folly",
      "bets the river only when the hand has earned its confession",
      "will not whisper a river lie to anyone at the table",
      "keeps the final card free of invented intentions",
    ],
    "cbet-always": [
      "fires a continuation bet on nearly every flop after raising",
      "follows every preflop raise with a flop bet of ceremony",
      "bets the flop out of habit and a sense of destiny",
      "continues the raise onto every flop like a dutiful usher",
      "insists the flop belongs to whoever spoke first preflop",
      "bets the board with the stubborn grace of a parade float",
      "treats every flop as a formality requiring a bet",
      "lays chips on the flop as if the pot demanded applause",
      "keeps the raiser's tradition alive on flop after flop",
      "stakes a claim on the flop whether or not the board agrees",
      "bets first on the flop with unshakable preliminary confidence",
      "continues aggression across the flop as a point of pride",
      "gathers chips for the flop before anyone else has spoken",
      "bets the flop regardless of what the cards seem to whisper",
    ],
    "overvalues-overpair": [
      "overvalues any pocket pair and falls in love with it",
      "believes an overpair is a crown the board cannot dispute",
      "treats a big pair like a sacred relic of the family",
      "clings to an overpair as though it were a promised estate",
      "mistakes a large pair for an unbeatable oracle",
      "admires a big pair far longer than the board deserves",
      "reads a pair of aces as destiny with fine print",
      "speaks of pocket queens as if they conquered the table",
      "loves an overpair with the blindness of a sonnet",
      "credits an overpair with powers the cards never promised",
      "sees a big pair and hears trumpets in the distance",
      "builds a shrine around any pocket pair in sight",
      "treats a monster overpair as a permanent alibi",
      "overrates a big pair the way lovers overrate their sweethearts",
    ],
    "double-barrel": [
      "fires a second bet whenever the turn looks ominous",
      "barrels twice on scary cards with grim theatrical timing",
      "follows up the flop bet on frightening turns with another",
      "doubles down on dread whenever the board turns sinister",
      "launches a second volley on any suspicious card",
      "loads the second barrel when the board frowns menacingly",
      "chases a flop bet with another bet when the turn scares",
      "presses the advantage on every unsettling new card",
      "turns a single bet into a sustained artillery campaign",
      "answers a scary card with a second shot of chips",
      "repeats the threat after the turn spooks the room",
      "escalates on alarming cards like a hawk with a grudge",
      "fires again when the board gets gloomy and portentous",
      "doubles the pressure whenever a dangerous card appears",
    ],
    "over-3bet-button": [
      "re-raises every button open with cheerful overconfidence",
      "answers each button open with a counterattack of chips",
      "considers the button a personal insult worth punishing",
      "pounces on late-position opens with a sudden re-raise",
      "treats the button as a stage for dramatic escalation",
      "re-raises from the dealer seat with theatrical zeal",
      "smells weakness in every button open and strikes",
      "fires back at the button before the cards are even sorted",
      "turns the cutoff and button into a battlefield of raises",
      "meets each late open with a grandiose counter-raise",
      "regards the button as a throne ripe for overthrow",
      "re-raises the button by reflex and a sense of mission",
      "gleefully inflates every pot the button tries to open",
      "answers button steals with a stinging re-raise every time",
    ],
    "never-folds-top-pair": [
      "swears top pair is always good no matter the board",
      "refuses to fold top pair or any draw under any pressure",
      "clings to top pair like a flag on a sinking ship",
      "insists any draw is a promise the cards will keep",
      "calls every bet with top pair and calm conviction",
      "never lets go of a draw once the chips are in",
      "holds top pair past reason and past several sensible exits",
      "treats a flush draw as a sacred vow not to fold",
      "considers folding top pair a betrayal of the family name",
      "calls down with any draw because hope costs nothing",
      "shrugs off warnings and keeps top pair to the end",
      "believes a gutshot is a destiny worth paying for",
      "loves top pair more than arithmetic ever could",
      "refuses to abandon any draw until the river speaks",
    ],
    "passive-raiser": [
      "raises over a bet only with two pair or better",
      "waits for two pair before raising anyone's wager",
      "slumps into calls until the hand reaches two pair",
      "reserves raises for two pair and stronger hands",
      "sits on the trigger until two pair finally arrives",
      "calls everything quietly unless two pair walks in",
      "limits aggression to hands of two pair or better",
      "meekly calls bets and saves the raise for two pair",
      "only raises when the cards hold two pair or more",
      "sulks over checks and waits for two pair to rescue",
      "keeps the pocket of raises for two-pair glory",
      "treats a raise as a privilege reserved for two pair",
      "lets wagers pass by until two pair appears",
      "calls politely and raises only after two pair arrives",
    ],
    "light-allin-call": [
      "calls all-in bets far too readily with thin hands",
      "goes along with shoves on the flimsiest of holdings",
      "calls all-ins like a gentleman who never reads menus",
      "snaps up every jam with a shrug and a prayer",
      "calls the shove out of pure gentlemanly optimism",
      "invites all-ins by calling with nearly anything at all",
      "finds a call in every all-in with alarming generosity",
      "meets every shove with a cheerful and ruinous yes",
      "thinks an all-in is an invitation rather than a threat",
      "answers all-in bets with the warmth of a welcome mat",
      "calls shoves with hands that would not survive a stare",
      "agrees to every jam on the strength of a feeling",
      "pays off shoves like a patron of an overeager cabaret",
      "ships chips into every all-in before asking questions",
    ],
    "wild-sizing": [
      "fires random min-raises and overbets with cheerful chaos",
      "sizes bets by the mood of a passing pigeon",
      "rolls a bet size from a dice of uncertain provenance",
      "overbets the pot for reasons known only to the wind",
      "min-raises at random as though guided by a cursed compass",
      "chooses bet sizes like a carnival barker shuffling tokens",
      "jumps between tiny raises and enormous overbets without warning",
      "sizes wagers by whim and an unexplained tide",
      "overbets on impulse and min-raises on a whim",
      "shuffles bet amounts like a lottery drawn in a fog",
      "sizes every bet to the tune of a distant organ",
      "adjusts raise sizes by intuition from the cosmic jukebox",
      "lurches between minimal raises and sudden overbets",
      "disregards logic and sizes bets by bewildering rhythm",
    ],
  },
  zt = { looseness: 0.3, aggression: 0.6, bluffiness: 0.4, stubbornness: 0.4, betSize: 0.45, volatility: 0.4 },
  it = Object.keys(zt),
  vs = 0.2,
  ss = 0.15,
  as = 0.85,
  dc = 0.25,
  An = {
    looseness: {
      low: [
        "folds more hands than a bankrupt origami club",
        "waits for a premium holding the way a monk waits for a sign",
        "treats every starting hand as guilty until proven pocket aces",
        "enters a pot about as often as a comet visits",
      ],
      xlow: [
        "has not voluntarily played a hand since the previous administration",
        "folds with the serene conviction of someone who has read the fine print",
      ],
      mid: [
        "plays a sensible number of hands and resents being noticed",
        "picks spots with the unremarkable care of a municipal clerk",
        "enters pots at a respectable clip, nothing a stranger would remember",
      ],
      high: [
        "plays hands the way other people open junk mail, all of it, hopefully",
        "sees a flop with anything that has a pulse",
        "believes every deal carries a secret message meant for one person only",
        "calls just to see what the hand is up to",
      ],
      xhigh: [
        "has never met a starting hand that was not invited home",
        "plays nearly every hand on principle, the principle being boredom",
      ],
    },
    aggression: {
      low: [
        "checks and calls as if raising would alert the authorities",
        "lets the other side do the bleeding",
        "prefers to call and let events unfold on their own",
        "bets only when the alternative is an awkward silence",
      ],
      xlow: ["has not raised in living memory", "regards a raise as an act of war and has signed no such treaty"],
      mid: [
        "bets when it makes sense and not otherwise",
        "raises and calls in proportions an auditor could love",
        "mixes patience and pressure like a decent bartender",
      ],
      high: [
        "raises first and asks questions at the funeral",
        "attacks every pot like a rocket site on a deadline",
        "keeps the pressure on until somebody breaks",
        "fires bets like a hobbyist with a ballistics manual",
      ],
      xhigh: ["bets as if the whole hemisphere is on fire", "has mistaken the raise button for a steering wheel"],
    },
    bluffiness: {
      low: [
        "never bluffs, so a bet means what it says",
        "would not lie about a hand to save a wedding",
        "bets honestly, a quality hard to love and easy to fold to",
        "tells the truth with chips, to a fault",
      ],
      xlow: ["has never once tried to sell a bad hand", "distrusts bluffing the way some people distrust the telephone"],
      mid: [
        "bluffs about as often as the situation demands",
        "lies to the table only on special occasions",
        "shades the truth now and then, nothing a court would care about",
      ],
      high: [
        "sells weak hands like a used-car salesman at closing time",
        "sees the whole table as a conspiracy begging to be misled",
        "bluffs the way other people breathe",
        "treats a pot as a story that improves with a few invented details",
      ],
      xhigh: [
        "believes every hand is a story and most of the stories should be lies",
        "would bluff a lighthouse into thinking it was the sun",
      ],
    },
    stubbornness: {
      low: [
        "folds the moment the story gets complicated",
        "gives up a hand at the first sign of pressure, a skeptic of sunk costs",
        "drops out the second a bet looks hostile",
      ],
      xlow: ["will fold a made hand to a stiff breeze", "surrenders at the first rumour of a bigger hand"],
      mid: [
        "gives a hand up when the numbers say so, not before",
        "knows when to hold on and when to let go, give or take",
        "clings to a hand about as long as is socially acceptable",
      ],
      high: [
        "never believes a bet and calls just to be sure",
        "clings to a decent hand the way paranoids cling to a theory",
        "would rather lose with a hand than concede a point",
      ],
      xhigh: ["calls down to the last card out of pure metaphysical loyalty", "has never been talked out of a hand, by anyone, ever"],
    },
    betSize: {
      low: [
        "bets small and often, like someone paying a toll in change",
        "prefers little bets to grand gestures",
        "sizes bets like a cautious tipper",
      ],
      xlow: ["min-bets with the delicacy of a safecracker", "slides chips out one at a time as if each owed an apology"],
      mid: [
        "sizes bets to the pot with no particular drama",
        "bets amounts that raise no eyebrows",
        "keeps bets proportionate, like a well-run committee",
      ],
      high: [
        "bets big enough to cast a shadow",
        "likes the chips piled high where everyone can see them",
        "sizes bets like a final warning",
      ],
      xhigh: ["shoves the pile in at the least provocation", "treats the pot as a dare and every bet as a flood"],
    },
    volatility: {
      low: ["stays cool when the cards turn", "has the temperament of a sedated cat", "takes a bad beat the way the sun takes a cloud"],
      xlow: ["has been known to lose a monster pot and ask about the weather", "is rumoured to have no pulse during bad beats"],
      mid: [
        "gets annoyed at bad luck but gets over it in a hand or two",
        "sulks a little after a bad beat, then recovers",
        "shows irritation in small, predictable doses",
      ],
      high: [
        "goes up in smoke after a bad beat",
        "tilts like a pinball table after one beat too many",
        "carries a grudge against the deck",
      ],
      xhigh: [
        "turns into someone else after a bad beat, and the someone else is not nice",
        "unravels like cheap tape at the first bad river",
      ],
    },
  },
  Ss = {
    "folds-3bet": ["hates getting three-bet and quietly folds to it", "folds the moment somebody re-raises"],
    "river-fold": ["gets nervous on the river and surrenders to big bets", "folds on the last street whenever the pot grows teeth"],
    "no-river-bluff": ["swears nobody should bluff the river", "calls a river bluff bad manners and will not try one"],
    "cbet-always": [
      "follows every preflop raise with a continuation bet, flop or no flop",
      "fires at every flop after raising before it, as if by treaty",
    ],
    "overvalues-overpair": ["falls in love with a big pair whatever the board says", "treats an overpair as a lifetime appointment"],
    "double-barrel": ["loves a second bet when a scary card falls", "fires again whenever the board turns spooky"],
    "over-3bet-button": ["re-raises the button a little too eagerly", "resents whoever holds the button and re-raises on principle"],
    "never-folds-top-pair": ["swears top pair is always good", "refuses to fold top pair or a draw, on principle"],
    "passive-raiser": ["rarely raises over a bet without a monster", "raises over a bet only with the very best of hands"],
    "light-allin-call": ["cannot resist calling a shove, whatever the cards", "calls all-ins with a dubious gleam in the eye"],
    "wild-sizing": ["picks bet sizes as if spun on a roulette wheel", "makes bets that are tiny or absurd with no warning"],
  },
  _s = [
    { job: "retired accountant", lean: { aggression: -1, looseness: -1 } },
    { job: "actuary on extended leave", lean: { looseness: -1, volatility: -1 } },
    { job: "ex-day-trader", lean: { aggression: 1, bluffiness: 0.5, volatility: 0.5 } },
    { job: "night-shift nurse", lean: { volatility: -1, stubbornness: 0.5 } },
    { job: "long-haul trucker", lean: { stubbornness: 0.5, looseness: 0.5 } },
    { job: "part-time taxidermist", lean: { bluffiness: 0.5, volatility: -0.5 } },
    { job: "disgraced mattress salesman", lean: { bluffiness: 1, betSize: 0.5 } },
    { job: "piano tuner", lean: { aggression: -0.5, volatility: -1 } },
    { job: "county tax assessor", lean: { looseness: -1, bluffiness: -1 } },
    { job: "failed rocket-fuel chemist", lean: { volatility: 1, betSize: 1 } },
    { job: "lighthouse relief keeper", lean: { looseness: -1, volatility: -1 } },
    { job: "defrocked radio evangelist", lean: { bluffiness: 1, aggression: 1 } },
    { job: "crossword setter", lean: { bluffiness: 0.5, looseness: -0.5 } },
    { job: "ferry mechanic", lean: { stubbornness: 1 } },
    { job: "bail-bond clerk", lean: { stubbornness: 0.5, bluffiness: 0.5 } },
    { job: "cartographer of defunct highways", lean: { looseness: -1 } },
    { job: "wedding photographer", lean: { looseness: 0.5, betSize: 0.5 } },
    { job: "semi-retired stunt double", lean: { aggression: 1, volatility: 0.5, looseness: 1 } },
    { job: "postal inspector", lean: { bluffiness: -1, stubbornness: 0.5 } },
    { job: "bar-trivia champion", lean: { looseness: 0.5 } },
    { job: "dental hygienist", lean: { volatility: -1 } },
    { job: "amateur ham-radio operator", lean: { looseness: -0.5 } },
    { job: "auctioneer", lean: { aggression: 1, betSize: 0.5 } },
    { job: "insurance adjuster", lean: { stubbornness: -1, bluffiness: -0.5 } },
    { job: "bouncer between jobs", lean: { aggression: 0.5, volatility: 1 } },
    { job: "pharmacist", lean: { looseness: -0.5, volatility: -0.5 } },
    { job: "rodeo clown on sabbatical", lean: { looseness: 1, volatility: 0.5 } },
    { job: "crypto evangelist", lean: { aggression: 1, betSize: 1, bluffiness: 0.5 } },
    { job: "substitute teacher", lean: { stubbornness: -0.5, volatility: 0.5 } },
    { job: "small-town librarian", lean: { looseness: -1, aggression: -0.5 } },
    { job: "pastry chef", lean: {} },
    { job: "machinist", lean: { stubbornness: 0.5 } },
    { job: "sleep-study technician", lean: { volatility: -0.5, aggression: -0.5 } },
  ],
  Tn = [
    "Duluth",
    "Peoria",
    "Reno",
    "Tulsa",
    "Albany",
    "Fresno",
    "Wichita",
    "Spokane",
    "Scranton",
    "Galveston",
    "Barstow",
    "Rapid City",
    "Eau Claire",
    "Muncie",
    "Lubbock",
    "Yonkers",
    "Bakersfield",
    "Walla Walla",
    "Sioux Falls",
    "Terre Haute",
    "Biloxi",
    "Cheyenne",
    "Anchorage",
    "Savannah",
    "Pittsburgh",
    "Fargo",
    "Gary",
    "Mobile",
    "Truth or Consequences",
    "Hot Springs",
    "Pocatello",
    "Utica",
  ],
  jn = [
    "learned the game in the back of a laundromat",
    "picked up poker during a very long strike at the cannery",
    "was taught by a stranger on an overnight bus and never saw the stranger again",
    "won a first pot at a funeral reception and took it as a sign",
    "found a deck of cards inside a rented piano and took it as an omen",
    "cut teeth on a nightly game aboard a decommissioned ferry",
    "inherited a standing Thursday game and a debt of unclear origin",
    "came to poker after a divorce, a flood, and a letter nobody will explain",
    "lost a bet involving a goat and has played ever since",
    "learned the rules from a radio call-in show that may never have existed",
    "drifted into the game when a conference on logistics ended early",
    "took it up in a Navy mess hall, or so the story goes",
    "plays because the alternative was a support group for people who suspect the postal service",
    "got dealt in at a bachelor party and quietly never left",
  ];
for (const e of it) for (const t of ["low", "xlow", "mid", "high", "xhigh"]) An[e][t].push(...lc[e][t]);
for (const e of Object.keys(Ss)) Ss[e].push(...cc[e]);
_s.push(...ac);
Tn.push(...oc);
jn.push(...nc);
// story: tap a seat for who they are, without how they play.
function showBio(p) {
  const box = f(
    "div",
    { class: "ask", role: "dialog", "aria-modal": "true", "aria-label": p.name, onclick: (e) => e.target === box && box.remove() },
    f(
      "div",
      { class: "panel ask__box" },
      f("strong", { class: "ask__name" }, p.name),
      f("p", {}, `${$a(hc(p.job))} ${p.job} out of ${p.town} who ${p.hook}.`),
      f("div", { class: "ask__row" }, f("button", { class: "btn btn--primary", onclick: () => box.remove() }, "Back to the game")),
    ),
  );
  document.body.append(box);
}
// Inline confirm: window.confirm is unavailable in some app webviews.
function askLeave(root, onYes) {
  const box = f(
    "div",
    { class: "ask", role: "dialog", "aria-modal": "true", "aria-label": "Leave this tournament?" },
    f(
      "div",
      { class: "panel ask__box" },
      f("p", {}, "Leave this tournament?"),
      f(
        "div",
        { class: "ask__row" },
        f("button", { class: "btn", onclick: () => box.remove() }, "Stay"),
        f("button", { class: "btn btn--danger", onclick: () => (box.remove(), onYes()) }, "Leave"),
      ),
    ),
  );
  document.body.append(box);
}
const Ae = (e, t) => e[t.int(e.length)],
  $a = (e) => e.charAt(0).toUpperCase() + e.slice(1),
  hc = (e) => (/^[aeiou]/i.test(e) ? "an" : "a");
function uc(e, t) {
  const s = e[t] - zt[t];
  return s > vs ? "high" : s < -vs ? "low" : "mid";
}
function fc(e, t) {
  const s = _s.map((o) => {
    let i = 0;
    for (const r of it) i += (o.lean[r] ?? 0) * (e[r] - zt[r]);
    return Math.exp(3 * i) * (0.4 + t.next());
  });
  let a = t.next() * s.reduce((o, i) => o + i, 0),
    n = 0;
  for (; n < s.length - 1 && a >= s[n];) a -= s[n++];
  return _s[n].job;
}
function bc(e, t) {
  const s = e.traits,
    a = fc(s, t),
    n = Ae(Tn, t),
    o = Ae(jn, t),
    r = it
      .map((g) => ({ k: g, d: Math.abs(s[g] - zt[g]) }))
      .sort((g, k) => k.d - g.d)
      .filter((g) => g.d > vs),
    l = it.some((g) => s[g] < ss || s[g] > as),
    c = [],
    u = e.quirks.length > 0 && t.next() < (l ? 0.8 : 0.5),
    h = Math.min(l ? 3 : 2, 3 - (u ? 1 : 0));
  let d;
  (r.length === 0 ? (d = [Ae(it, t)]) : (d = r.slice(0, Math.max(1, Math.min(h, r.length))).map((g) => g.k)),
    r.length > 0 && !l && d.length === 2 && t.next() < 0.4 && (d = d.slice(0, 1)));
  for (const g of d) {
    const k = uc(s, g),
      y = t.next() < dc,
      _ = y ? (k === "low" ? "high" : k === "high" || t.next() < 0.5 ? "low" : "high") : k,
      B = An[g],
      q = _ === "low" ? s[g] < ss || y : _ === "high" ? s[g] > as || y : !1,
      v =
        _ === "mid"
          ? B.mid
          : _ === "low"
            ? q && !y && s[g] < ss
              ? [...B.low, ...B.xlow, ...B.xlow]
              : B.low
            : q && !y && s[g] > as
              ? [...B.high, ...B.xhigh, ...B.xhigh]
              : B.high;
    c.push({ kind: "trait", key: g, dir: _, misleading: y, text: Ae(v, t) });
  }
  if (u) {
    const g = Ae(e.quirks, t);
    c.push({ kind: "quirk", key: g, misleading: !1, text: Ae(Ss[g], t) });
  }
  c.length > 1 && t.next() < 0.4 && c.reverse();
  const b = c.map((g) => g.text),
    m = b.length === 1 ? b[0] : b.length === 2 ? `${b[0]} and ${b[1]}` : `${b[0]}, ${b[1]}, and ${b[2]}`;
  return { text: `${$a(hc(a))} ${a} out of ${n} who ${o}. ${$a(m)}.`, hints: c, job: a, town: n, hook: o }; // story: parts, so a card can leave the playstyle out
}
const It = [
  "Maya",
  "Ravi",
  "Jules",
  "Odette",
  "Kenji",
  "Bram",
  "Lena",
  "Tomas",
  "Priya",
  "Hugo",
  "Sana",
  "Dmitri",
  "Amara",
  "Ignacio",
  "Wren",
  "Takeshi",
  "Beatrix",
  "Oluwaseun",
  "Mirela",
  "Cormac",
  "Yusuf",
  "Ingrid",
  "Rafael",
  "Noor",
  "Casimir",
  "Delphine",
  "Anselm",
  "Thandiwe",
  "Leopold",
  "Soledad",
  "Bao",
  "Fenwick",
  "Marguerite",
  "Dashiell",
  "Ximena",
  "Osgood",
  "Halima",
  "Teodor",
  "Saoirse",
  "Kwame",
  "Philippa",
  "Anatol",
  "Chiara",
  "Ezekiel",
  "Mei",
  "Lucian",
  "Birgit",
  "Vikram",
  "Noelle",
  "Ambrose",
  "Farida",
  "Desmond",
  "Imogen",
  "Sergio",
  "Zainab",
  "Gideon",
  "Paloma",
  "Rupert",
  "Esme",
  "Tariq",
  "Winifred",
  "Lazlo",
  "Ayesha",
  "Percival",
  "Katya",
  "Mateo",
  "Odalys",
  "Barnaby",
];
It.push(...ic);
const En = [
  "Moth",
  "Slim",
  "Deuces",
  "The Clerk",
  "Static",
  "Lucky",
  "Ghost",
  "Doc",
  "Rook",
  "Pigeon",
  "Sparks",
  "Tumbleweed",
  "Fuse",
  "Noir",
  "Bones",
  "Quiet",
  "Bellhop",
  "Radar",
  "Clementine",
  "Mothball",
  "Dimes",
  "Kestrel",
  "Tinker",
  "Sundown",
  "Hex",
  "Wick",
  "Pilot",
  "Sleeper",
];
En.push(...rc);
function mc(e, t = []) {
  const s = (r) => r.split(" ")[0],
    a = new Set(t.map(s)),
    n = new Set(t.map((r) => (r.match(/"([^"]+)"/) ?? [])[1]).filter(Boolean)),
    o = It.filter((r) => !a.has(r)),
    i = Ae(o.length ? o : It, e);
  if (e.next() < 0.35) {
    const r = En.filter((l) => !n.has(l));
    if (r.length) return `${i} "${Ae(r, e)}"`;
  }
  return i;
}
It.length;
function Lt(e, t, s = {}) {
  const n = { ...Mr(e, t, s), name: mc(e, t) };
  const { text: r, job: l, town: c, hook: u } = bc(n, e);
  return { ...n, bio: r, job: l, town: c, hook: u };
}
function gc(e) {
  return Qa({ ...e, deps: { equity: Es, rangeEquity: kn, preflopPercentile: qs } });
}
function ns(e, t, s) {
  if (e.type === "fold") return t.canCheck ? { seat: s, type: "check", amount: 0 } : { seat: s, type: "fold", amount: 0 };
  if (e.type === "check") return t.canCheck ? { seat: s, type: "check", amount: 0 } : { seat: s, type: "call", amount: t.callAmount };
  if (e.type === "call") return t.canCheck ? { seat: s, type: "check", amount: 0 } : { seat: s, type: "call", amount: t.callAmount };
  if (!t.canRaise) return t.canCheck ? { seat: s, type: "check", amount: 0 } : { seat: s, type: "call", amount: t.callAmount };
  const a = Math.min(t.maxRaiseTo, Math.max(t.minRaiseTo, Math.round(e.amount)));
  return { seat: s, type: e.type, amount: a };
}
const os = () => ({ voluntary: new Set(), boardAtLastMoney: 0, riverBluffs: new Set() });
function yc(e, t, s) {
  for (const a of t)
    a.type === "street"
      ? (s = a.board.length)
      : a.type === "acted" && a.action.type !== "fold" && a.action.type !== "check" && (e.voluntary.add(a.seat), (e.boardAtLastMoney = s));
}
function wc(e, t, s, a, n) {
  const o = new Set([...e, ...s, ...t.flat()]),
    i = [];
  for (let c = 0; c < 52; c++) o.has(c) || i.push(c);
  const r = 5 - s.length;
  let l = 0;
  for (let c = 0; c < a; c++) {
    for (let m = 0; m < r; m++) {
      const p = m + n.int(i.length - m);
      [i[m], i[p]] = [i[p], i[m]];
    }
    const u = [...s, ...i.slice(0, r)],
      h = Rt([...e, ...u]).value;
    let d = -1,
      b = 0;
    for (const m of t) {
      const p = Rt([...m, ...u]).value;
      p > d ? ((d = p), (b = 1)) : p === d && b++;
    }
    h > d ? (l += 1) : h === d && (l += 1 / (b + 1));
  }
  return l / a;
}
function kc(e, t, s, a, n = 120) {
  const o = e.seats[t],
    i = e.blinds.bb,
    r = e.payouts ?? [],
    l = r.reduce((m, p) => m + p, 0),
    c = o.stack - o.startStack,
    u = e.history.find((m) => m.type === "showdown"),
    h = !!u && u.reveals.some((m) => m.seat === t);
  let d = null;
  if (h && o.allIn && s.boardAtLastMoney < 5 && u) {
    const m = u.reveals.filter((p) => p.seat !== t).map((p) => p.hole);
    m.length > 0 && (d = wc(o.hole, m, e.board.slice(0, s.boardAtLastMoney), n, a));
  }
  let b = null;
  if (c < 0) {
    let m = 0;
    r.forEach((p, g) => {
      g !== t && p > m && ((m = p), (b = g));
    });
  }
  return {
    handNumber: e.handNumber,
    net: c,
    potBB: l / i,
    startStackBB: o.startStack / i,
    endStackBB: o.stack / i,
    wentToShowdown: h,
    equityAtAllIn: d,
    riverBluff: s.riverBluffs.has(t),
    lostTo: b,
    putChipsIn: s.voluntary.has(t) || o.allIn,
  };
}
const Bn = { slow: 1.6, normal: 1, fast: 0.3, veryfast: 0.1, instant: 0 },
  vc = 1800,
  Pe = { street: 1100, runout: 1600, reveal: 1e3, award: 900 };
function Sc(e, t) {
  const s = Bn[e.speed];
  if (s === 0) return 0;
  let a = 500 + t.next() * 1e3;
  return (e.effectiveTilt > 0.2 && (a = t.next() < 0.5 ? 300 : a * 1.8), e.humanInHand || (a *= 0.4), Math.round(a * s));
}
const _c = 2e4,
  Mc = { standard: "Standard", quick: "Quick", turbo: "Turbo" },
  Ac = { standard: 10, quick: 5, turbo: 3 },
  St = 400,
  is = 120;
function Tc(e = {}) {
  const t = e.autoplay ?? !0,
    s = new Set();
  let a,
    n,
    o = {},
    i = {},
    r = {},
    l = {},
    c = {},
    u = {},
    h = {},
    d,
    b,
    m = os(),
    p = new Set(),
    g = new Set(),
    k = "preflop",
    y = !1,
    _ = !1,
    B = 0,
    q = [],
    v = 0,
    T,
    w = !1,
    M = null,
    R = [],
    A = 0,
    O = !1,
    paused = !1; // story: the table waits while a sheet is open
  const $ = () => {
      if (w) return "bot";
      const S = n.hand;
      return n.finished ? "finished" : !S || S.street === "complete" ? "next" : S.toAct === Ce(a) ? "human" : "bot";
    },
    I = () => {
      const S = {};
      for (const [x, C] of Object.entries(o)) {
        const L = Number(x),
          F = u[L];
        S[L] = {
          seat: L,
          archetype: C,
          ...(i[L] ? { profile: i[L] } : {}),
          tilt: l[L].tilt,
          peakTilt: l[L].peakTilt,
          vpip: (F == null ? void 0 : F.vpip) ?? 0,
          pfr: (F == null ? void 0 : F.pfr) ?? 0,
          af: (F == null ? void 0 : F.af) ?? 0,
          last: c[L] ?? null,
        };
      }
      return S;
    },
    P = () => {
      const S = $();
      return {
        settings: a,
        tournament: M ? { ...n, hand: M } : n,
        awaiting: S,
        legal: S === "human" ? Tt(n.hand) : null,
        bots: I(),
        humanOut: !w && !a.botsOnly && n.stacks[oe] === 0,
        watching: _,
        version: v,
        exposed: w && O,
        stackHistory: q,
      };
    },
    D = () => {
      var x;
      const S = (x = n.hand) == null ? void 0 : x.seats[oe];
      return !!S && S.inHand && !S.folded && !S.allIn;
    },
    se = () => {
      if (w || (clearTimeout(T), (T = void 0), !t) || paused) return;
      const S = $();
      if (S === "bot") {
        const x = n.hand.toAct,
          C = Sc({ speed: a.botSpeed, effectiveTilt: Ga(l[x]), humanInHand: a.botsOnly || D() }, b);
        T = setTimeout(Qe, C);
      } else S === "next" && _ && (T = setTimeout(xs, a.botSpeed === "instant" ? 0 : a.botSpeed === "veryfast" ? 500 : vc));
    },
    Z = (S, x) => {
      v++;
      const C = { snapshot: P(), events: S, handNumber: x };
      for (const L of [...s]) L(C);
      se();
    },
    V = (S) => {
      const x = n.hand;
      for (const C of S)
        if (C.type === "dealt") ((k = "preflop"), h[C.seat].hands++);
        else if (C.type === "street") k = C.street;
        else if (C.type === "acted") {
          const { seat: L, action: F } = C,
            N = h[L];
          ((F.type === "bet" || F.type === "raise") && N.bets++,
            F.type === "call" && N.calls++,
            k === "preflop" &&
              ((F.type === "call" || F.type === "bet" || F.type === "raise") && p.add(L),
              (F.type === "bet" || F.type === "raise") && g.add(L)));
        }
      yc(m, S, j(x, S));
    },
    j = (S, x) => {
      const C = x.find((L) => L.type === "street");
      return C ? C.board.length - (C.street === "flop" ? 3 : 1) : S.board.length;
    },
    z = (S, x) => {
      var F;
      const C = n.hand;
      for (const N of p) h[N].vpip++;
      for (const N of g) h[N].pfr++;
      ((p = new Set()),
        (g = new Set()),
        (B = Math.max(B, ((F = C.payouts) == null ? void 0 : F[Ce(a)]) ?? 0)),
        (u = sr(u, C.history, C.handNumber)));
      for (const N of C.seats) {
        if (!o[N.seat] || !N.inHand) continue;
        const J = kc(C, N.seat, m, d, x);
        l[N.seat] = nr(l[N.seat], r[N.seat], J);
      }
      const L = sc({ ...n, hand: C });
      ((n = { ...L.state, hand: C }),
        S.push(...L.events),
        q.push({ hand: C.handNumber, stacks: [...n.stacks], sb: C.blinds.sb, bb: C.blinds.bb }));
    };
  function W() {
    ((n = tc({ ...n, hand: null })), (m = os()), (k = "preflop"));
    const S = [...n.hand.history];
    return (V(S), n.hand.street === "complete" && z(S, is), S);
  }
  function U(S) {
    const x = n.hand,
      C = x.toAct;
    o[C];
    const L = Tt(x),
      F = gc({
        hand: x,
        legal: L,
        seat: C,
        params: r[C],
        bot: l[C],
        opponents: u,
        skill: xi(a.difficulty),
        startingStack: a.startingStack,
        rollouts: S,
        rng: d,
      });
    let N;
    try {
      const Y = fr(F, d);
      ((N = ns(Y.action, L, C)),
        (c[C] = { handNumber: x.handNumber, street: x.street, decision: { ...Y, action: N } }),
        x.street === "river" && (N.type === "bet" || N.type === "raise") && (F.equity ?? 1) < 0.3 && m.riverBluffs.add(C));
    } catch (Y) {
      (console.error("AI failed, playing safe", Y), (N = ns({ type: "check", amount: 0 }, L, C)));
    }
    const ie = ja(x, N);
    n = { ...n, hand: ie.state };
    const J = [...ie.events];
    return (V(J), ie.state.street === "complete" && z(J, S === St ? St / 2 : S), J);
  }
  function Q(S, x) {
    const C = Bn[a.botSpeed];
    if (!t || C === 0 || !x.some((H) => H.type === "street" || H.type === "showdown")) return null;
    const L = x.filter((H) => H.type === "street").length,
      F = L > 1 ? Pe.runout : Pe.street,
      N = S.seats.filter((H) => H.inHand && !H.folded && !H.allIn).length,
      ie = L > 0 && N <= 1 && x.some((H) => H.type === "showdown"),
      J = S.seats.length,
      Y = [{ events: [], ms: 0 }];
    let Oe = j(S, x),
      ut = 0;
    const Ht = () => Y[Y.length - 1];
    for (const H of x)
      if (H.type === "street") ((Oe = H.board.length), Y.push({ events: [H], ms: F, boardLen: Oe, reveals: ut }));
      else if (H.type === "showdown") {
        const ge = [...H.reveals].sort((ue, ye) => ((ue.seat - S.button - 1 + J) % J) - ((ye.seat - S.button - 1 + J) % J));
        ge.forEach((ue, ye) => {
          ((ut = ye + 1), Y.push({ events: ye === ge.length - 1 ? [H] : [], ms: Pe.reveal, boardLen: Oe, reveals: ut }));
        });
      } else
        H.type === "awarded" && !Ht().events.some((ge) => ge.type === "awarded") && Ht().ms !== Pe.award
          ? Y.push({ events: [H], ms: Pe.award, boardLen: Oe, reveals: ut })
          : Ht().events.push(H);
    const Is = Y.findIndex((H) => H.ms === Pe.award),
      Cn = (H, ge) => Y.slice(0, ge + 1).some((ue) => ue.events.includes(H));
    return Y.map((H, ge) => {
      const ue = Is !== -1 && ge >= Is,
        ye = H.boardLen ?? j(S, x),
        Wt = H.reveals ?? 0,
        Rn = S.history
          .filter((re) => !x.includes(re) || Cn(re, ge) || (re.type === "showdown" && Wt > 0))
          .map((re) =>
            re.type === "showdown"
              ? {
                  ...re,
                  reveals: [...re.reveals]
                    .sort((ft, xn) => ((ft.seat - S.button - 1 + J) % J) - ((xn.seat - S.button - 1 + J) % J))
                    .slice(0, Wt),
                }
              : re,
          ),
        On = {
          ...S,
          history: Rn,
          board: S.board.slice(0, ye),
          street: ue ? "complete" : Wt > 0 ? "showdown" : ye === 0 ? "preflop" : ye === 3 ? "flop" : ye === 4 ? "turn" : "river",
          payouts: ue ? S.payouts : null,
          toAct: ue ? S.toAct : null,
          seats: ue
            ? S.seats
            : S.seats.map((re) => {
                var ft;
                return { ...re, stack: re.stack - (((ft = S.payouts) == null ? void 0 : ft[re.seat]) ?? 0) };
              }),
        };
      return { events: H.events, ms: Math.round(H.ms * C), view: On, exposed: ie && !ue };
    });
  }
  function K() {
    (clearTimeout(T), (T = void 0));
    const S = R.shift();
    if (!S) return;
    const x = R.length === 0;
    ((w = !x), (M = x ? null : S.view), (O = !!S.exposed), Z(S.events, A), x || paused || (T = setTimeout(K, R[0].ms)));
  }
  function ht(S, x) {
    const C = Q(n.hand, S);
    if (!C) return Z(S, x);
    ((R = C), (A = x), K());
  }
  function Qe() {
    if (w || $() !== "bot") return;
    const S = n.hand.handNumber;
    if (a.botSpeed === "instant") {
      const x = [];
      for (; $() === "bot";) x.push(...U(is));
      Z(x, S);
    } else ht(U(St), S);
  }
  function xs() {
    if ($() !== "next") return;
    const S = W();
    Z(S, n.hand.handNumber);
  }
  function qn(S) {
    (clearTimeout(T), (w = !1), (M = null), (R = []), (a = { ...S, archetypes: [...S.archetypes] }));
    const x = S.seed ?? Math.floor(Math.random() * 2 ** 31);
    ((a.seed = x), (d = Re(x ^ 1540483477)), (b = Re(x ^ 625341585)), (o = {}), (i = {}), (r = {}), (l = {}), (c = {}), (u = {}), (h = {}));
    const C = S.botsOnly ? [] : [{ seat: oe, name: "You", isHuman: !0 }];
    for (let N = 1; N <= S.bots; N++) {
      const guest = S.cast ? S.cast[N - 1] : null; // story: a fixed, named opponent
      if (guest) {
        ((l[N] = { ...cs(), tilt: guest.tilt ?? 0 }),
          (o[N] = "mix"),
          (i[N] = guest),
          (r[N] = hs(guest)),
          C.push({ seat: N, name: guest.name, isHuman: !1, profile: guest }));
        continue;
      }
      const ie = S.archetypes[N - 1] ?? "mix";
      if (((l[N] = cs()), ie === "mix")) {
        const Y = Lt(
          d,
          Object.values(i).map((Oe) => Oe.name),
          { edgeCases: S.edgeCases },
        );
        ((o[N] = "mix"), (i[N] = Y), (r[N] = hs(Y)), C.push({ seat: N, name: `Seat ${N + 1} · ${Y.name}`, isHuman: !1, profile: Y }));
        continue;
      }
      const J = ie === "random" ? jt[d.int(jt.length)] : ie;
      ((o[N] = J), (r[N] = As[J]), C.push({ seat: N, name: `Seat ${N + 1} · ${ct[J]}`, isHuman: !1, archetype: J }));
    }
    if (S.botsOnly) {
      const N = Lt(
        d,
        Object.values(i).map((ie) => ie.name),
        { edgeCases: S.edgeCases },
      );
      ((l[0] = cs()),
        (o[0] = "mix"),
        (i[0] = N),
        (r[0] = hs(N)),
        C.unshift({ seat: 0, name: `Seat 1 · ${N.name}`, isHuman: !1, profile: N }));
    }
    for (let N = 0; N <= S.bots; N++) h[N] = { hands: 0, vpip: 0, pfr: 0, bets: 0, calls: 0 };
    ((y = !1),
      (_ = S.botsOnly),
      (B = 0),
      (p = new Set()),
      (g = new Set()),
      (m = os()),
      (n = ec({
        seats: C,
        startingStack: S.startingStack,
        stacks: S.stacks,
        handsPlayed: S.handsPlayed,
        schedule: Wl(Mc[S.blindSpeed], S.startingStack, S.depthBB, S.handsPerLevel ?? Ac[S.blindSpeed], S.anteFrom),
        seed: x,
        mode: "tournament",
      })));
    const L = n.config.schedule.levels[0];
    q = [{ hand: 0, stacks: [...n.stacks], sb: L.sb, bb: L.bb }];
    const F = W();
    return (Z(F, 1), P());
  }
  function $n() {
    var C;
    if (!a.botsOnly && n.stacks[oe] !== 0 && !n.finished) return;
    clearTimeout(T);
    const S = ((C = n.hand) == null ? void 0 : C.handNumber) ?? 0;
    let x = _c;
    for (; !n.finished && x-- > 0;) for ($() === "next" && W(); $() === "bot";) U(is);
    Z([], S);
  }
  return {
    start: qn,
    snapshot: () => P(),
    subscribe(S) {
      return (s.add(S), () => s.delete(S));
    },
    act(S) {
      if ($() !== "human") return;
      const x = n.hand,
        C = ns({ ...S }, Tt(x), oe),
        L = ja(x, C);
      n = { ...n, hand: L.state };
      const F = [...L.events];
      (V(F), L.state.street === "complete" && z(F, St / 2), ht(F, x.handNumber));
    },
    nextHand: xs,
    setBotSpeed(S) {
      ((a = { ...a, botSpeed: S }), se());
    },
    setPaused(on) {
      if (on === paused) return;
      paused = on;
      if (on) (clearTimeout(T), (T = void 0));
      else if (w) T = setTimeout(K, 350);
      else se();
    },
    skipThinking() {
      if (paused) return;
      if (w) return K();
      $() === "bot" && (clearTimeout(T), Qe());
    },
    watchRest() {
      var S;
      ((_ = !0),
        (a = { ...a, botSpeed: a.botSpeed === "slow" ? "normal" : a.botSpeed }),
        Z([], ((S = n.hand) == null ? void 0 : S.handNumber) ?? 0));
    },
    skipToResults: $n,
    markCheat() {
      y = !0;
    },
    results() {
      const S = I();
      return {
        placements: n.config.seats
          .map((C) => {
            var F;
            const L = h[C.seat];
            return {
              seat: C.seat,
              name: C.name,
              place: n.places[C.seat] ?? n.config.seats.length,
              archetype: C.isHuman ? "human" : o[C.seat],
              ...(i[C.seat] ? { profile: i[C.seat] } : {}),
              vpip: L.hands ? (L.vpip / L.hands) * 100 : 0,
              pfr: L.hands ? (L.pfr / L.hands) * 100 : 0,
              af: L.calls ? L.bets / L.calls : L.bets,
              peakTilt: ((F = S[C.seat]) == null ? void 0 : F.peakTilt) ?? 0,
            };
          })
          .sort((C, L) => C.place - L.place),
        handsPlayed: n.handsPlayed,
        humanPlace: a.botsOnly ? 0 : (n.places[oe] ?? 1),
        humanBiggestPot: B,
        cheat: y,
        seed: a.seed,
        settings: a,
        stackHistory: q,
      };
    },
    dispose() {
      (clearTimeout(T), s.clear());
    },
    step: Qe,
  };
}
function jc(e, t) {
  const s = Re(t ^ 1540483477),
    a = [],
    n = [];
  for (let o = 1; o <= e.bots; o++) {
    const i = e.archetypes[o - 1] ?? "mix";
    if (i === "mix") {
      const l = Lt(
        s,
        a.map((c) => c.name),
        { edgeCases: e.edgeCases },
      );
      (a.push(l), n.push({ seat: o, kind: "mix", name: l.name, profile: l }));
      continue;
    }
    const r = i === "random" ? jt[s.int(jt.length)] : i;
    n.push({ seat: o, kind: r, name: ct[r] });
  }
  if (e.botsOnly) {
    const o = Lt(
      s,
      a.map((i) => i.name),
      { edgeCases: e.edgeCases },
    );
    n.unshift({ seat: 0, kind: "mix", name: o.name, profile: o });
  }
  return n;
}

export {
  Tc as createController,
  Fl as mountClassic,
  jc as previewTable,
  Nl as createSoundDirector,
  Cl as createAudio,
  zr as openStorage,
  Al as helperBar,
  ys as cardEl,
  un as showdownInfo,
  ma as lastActionText,
  Dn as potBreakdown,
  Rt as evaluate,
  pn as categoryOf,
  qs as preflopPercentile,
  Es as equityVsRandom,
  Re as makeRng,
  f as h,
  G as money,
  de as rankOf,
  Te as suitOf,
  Dt as cardText,
  Ga as effectiveTilt,
  hs as paramsFor,
  Lt as makePerson,
  jn as HOOKS,
  _s as JOBS,
  It as NAMES,
};
