// One night at one table. Owns the controller, keeps every seat's portrait alive between updates,
// and plays the reactions. Laid out for a 9:16 frame: room, table, your hand, your choices.
import { createController, DEFAULT_SETTINGS, HUMAN, evaluate, helperBar, money, potBreakdown, showdownInfo } from "../engine/index.js";
import { h, svg, gel, iconButton, card, ask, bioSheet } from "./ui.js";
import { createPortrait } from "./portrait.js";
import { lookFor } from "./looks.js";
import { sceneMarkup } from "./scenes.js";
import { createReactor, restingFace } from "./reactions.js";
import { know, save, settle } from "./state.js";

const SPEEDS = [["normal", "1×"], ["fast", "2×"], ["veryfast", "4×"]];

export function createTable(app, venue, cast) {
  const { state } = app;
  const night = state.night;
  const people = [null, ...cast];
  const ctl = createController();
  const reactor = createReactor(people);
  const timers = new Set();
  const later = (fn, ms) => {
    const t = setTimeout(() => (timers.delete(t), fn()), ms);
    timers.add(t);
  };
  let snap = null;
  let raiseTo = 0;
  let ended = false;
  let counted = -1; // last hand already written into the history
  let shownHand = -1;
  let shownBoard = 0;

  // ---------- fixed structure ----------
  const seats = cast.map((p, i) => seatView(p, i + 1));
  const el = {
    blinds: h("div", { class: "tbl__blinds" }),
    speed: h("button", { class: "round round--text", type: "button", "aria-label": "Table speed", onclick: cycleSpeed }),
    helper: iconButton("help", "Hand helper", toggleHelper),
    leave: h("button", { class: "tbl__leave", type: "button", onclick: onLeave }, "Cash out"),
    board: h("div", { class: "board" }),
    pot: h("div", { class: "pot" }),
    note: h("div", { class: "note", role: "status" }),
    mine: h("div", { class: "me" }),
    tips: h("div", { class: "tips" }),
    acts: h("div", { class: "acts" }),
  };
  const stage = h("div", { class: "stage" }, svg(sceneMarkup(venue.id)), h("div", { class: "stage__light" }), h("div", { class: ["bots", `bots--${cast.length}`] }, ...seats.map((s) => s.el)));
  const root = h("div", { class: ["screen", "tbl", `hue-${venue.hue}`] },
    h("header", { class: "tbl__bar" }, el.leave, el.blinds, h("div", { class: "tbl__tools" }, el.helper, el.speed)),
    stage,
    h("div", { class: "felt" }, h("div", { class: "felt__mid" }, el.board, el.pot, el.note), el.mine),
    h("div", { class: "rail" }, el.tips, el.acts));

  function seatView(person, seat) {
    const portrait = createPortrait(lookFor(person), "poker");
    const v = {
      person, seat, portrait, token: 0, busy: false, gone: false,
      cards: h("span", { class: "bot__cards" }), name: h("span", { class: "bot__name" }, person.first),
      stack: h("span", { class: "bot__stack" }), act: h("span", { class: "bot__act" }), bet: h("span", { class: "bot__bet" }),
      mark: h("span", { class: "bot__mark" }), bubble: null,
    };
    v.el = h("button", { class: "bot", type: "button", "aria-label": `${person.name}. Open bio`, onclick: () => openBio(v) },
      h("span", { class: "bot__bust" }, portrait.el), v.cards,
      h("span", { class: "plate" }, v.name, v.stack, v.mark), v.act, v.bet);
    return v;
  }

  // ---------- controls ----------
  function openBio(v) {
    ctl.setPaused(true);
    bioSheet(app.root, state, v.person, { expression: v.gone ? "neutral" : v.portrait.face, onClose: () => ctl.setPaused(false) });
  }
  function cycleSpeed() {
    const i = SPEEDS.findIndex(([k]) => k === state.speed);
    state.speed = SPEEDS[(i + 1) % SPEEDS.length][0];
    ctl.setBotSpeed(state.speed);
    save(app.storage, state);
    paintTools();
  }
  function toggleHelper() {
    state.helper = !state.helper;
    save(app.storage, state);
    paintTools();
    paintTips();
  }
  function paintTools() {
    el.speed.textContent = SPEEDS.find(([k]) => k === state.speed)?.[1] ?? "1×";
    el.helper.classList.toggle("round--on", state.helper);
    el.helper.setAttribute("aria-pressed", String(state.helper));
  }
  /** The hand is decided even if its last cards are still being turned over. */
  const decided = () => snap.tournament.handsPlayed >= snap.tournament.hand.handNumber;
  /** Getting up works at any moment. Chips already in an unfinished pot stay behind, and we say so first. */
  function onLeave() {
    if (ended || !snap) return;
    // Mid-reveal: turn the rest over now, so nobody is asked to leave before seeing how it ends.
    for (let i = 0; i < 40 && decided() && snap.awaiting === "bot"; i++) ctl.skipThinking();
    const me = snap.tournament.hand.seats[HUMAN];
    const over = decided();
    const chips = over ? snap.tournament.stacks[HUMAN] : me.stack;
    if (over && chips === 0) return finish(0);
    if (!over && me.allIn) return app.toast("You're all in. The cards have to finish this one.");
    const behind = !over && !me.folded ? me.committed : 0;
    const d = chips - night.buyIn;
    const tally = d === 0 ? "That's what you came in with." : d > 0 ? `That's ${money(d)} better than you came in.` : `That's ${money(-d)} less than you came in with.`;
    ctl.setPaused(true);
    ask(app.root, {
      title: `Walk out with ${money(chips)}?`,
      body: behind > 0 ? `You'll fold this hand and leave the ${money(behind)} you put in the pot. ${tally}` : tally,
      yes: behind > 0 ? "Fold and leave" : "Cash out", no: "Keep playing", tone: "amber",
      onYes: () => finish(chips), onClose: () => ctl.setPaused(false),
    });
  }
  function act(a) {
    app.click(a.type === "fold" ? null : "click");
    ctl.act({ seat: HUMAN, ...a });
  }
  function finish(chips) {
    if (ended) return;
    ended = true;
    const cleaned = snap.tournament.stacks.filter((x) => x > 0).length === 1 && chips > 0;
    const hostSeat = cast.findIndex((p) => p.host) + 1;
    const hostOut = snap.tournament.stacks[hostSeat] === 0;
    if (cleaned) state.rooms[venue.id].cleaned++;
    const result = { ...settle(state, chips), venue, cleaned, hostOut, host: cast[hostSeat - 1], hands: snap.tournament.handsPlayed };
    save(app.storage, state);
    app.nightOver(result);
  }

  // ---------- history between you and them ----------
  function countHand(t) {
    const hand = t.hand;
    if (!hand || hand.street !== "complete" || hand.handNumber === counted) return;
    counted = hand.handNumber;
    const net = hand.seats.map((s) => (s.inHand ? s.stack - s.startStack : 0));
    const mine = net[HUMAN];
    const sum = (sign) => net.reduce((a, x) => a + (Math.sign(x) === sign ? Math.abs(x) : 0), 0);
    for (const v of seats) {
      const s = hand.seats[v.seat];
      if (!s.inHand) continue;
      const k = know(state, v.person.id);
      k.hands++;
      const other = net[v.seat];
      if (mine > 0 && other < 0) k.net += (mine * -other) / sum(-1);
      if (mine < 0 && other > 0) k.net -= (-mine * other) / sum(1);
      if (s.stack === 0) {
        if (mine > 0) k.busted++;
        if (v.person.host) state.rooms[venue.id].hostBusted = true;
      }
    }
  }
  /** Keep enough to sit back down if the app is closed mid-night. Chips already in the pot stay there. */
  function persist() {
    const t = snap.tournament;
    const done = t.handsPlayed >= (t.hand?.handNumber ?? 0);
    night.stacks = done ? [...t.stacks] : t.hand.seats.map((s) => (s.seat === HUMAN ? s.stack : s.startStack));
    night.handsPlayed = t.handsPlayed;
    night.tilt = cast.map((_, i) => snap.bots[i + 1]?.tilt ?? 0);
    save(app.storage, state);
  }

  // ---------- painting ----------
  const isTurn = (seat) => snap.awaiting !== "next" && snap.tournament.hand.toAct === seat;
  function settleFace(v) {
    const hand = snap.tournament.hand;
    v.portrait.setFace(restingFace({ seat: hand.seats[v.seat], bot: snap.bots[v.seat], hand, startingStack: night.buyIn, isTurn: isTurn(v.seat) }));
  }

  function paint() {
    const hand = snap.tournament.hand;
    const complete = hand.street === "complete";
    const info = showdownInfo(hand);
    const fresh = hand.handNumber !== shownHand;
    if (fresh) (shownHand = hand.handNumber), (shownBoard = 0);

    for (const v of seats) {
      const s = hand.seats[v.seat];
      const reveal = info.reveals.get(v.seat);
      const won = complete && (hand.payouts?.[v.seat] ?? 0) > 0;
      const show = !!reveal || (snap.exposed && s.inHand && !s.folded);
      v.gone = !s.inHand;
      v.el.className = ["bot", isTurn(v.seat) && "bot--turn", s.folded && "bot--folded", v.gone && !v.farewell && "bot--gone", won && "bot--won", show && "bot--shown", v.busy && "bot--feel", s.allIn && !complete && "bot--allin"].filter(Boolean).join(" ");
      v.stack.textContent = v.gone ? "Gone home" : money(s.stack);
      const key = !s.inHand || s.folded ? "" : show ? `up${s.hole}${won}${complete}` : "back";
      if (v.cardKey !== key || fresh) {
        v.cardKey = key;
        const order = (v.seat - hand.button + hand.seats.length) % hand.seats.length;
        v.cards.classList.toggle("bot__cards--up", show);
        v.cards.replaceChildren(...(key === "" ? [] : s.hole.map((c, i) => card(show ? c : null, show ? { win: won && info.winCards.has(c), dim: complete && info.winCards.size > 0 && !info.winCards.has(c) } : { deal: fresh, delay: order * 60 + i * 40 }))));
      }
      v.bet.textContent = s.bet > 0 ? money(s.bet) : "";
      v.act.textContent = won ? `+${money(hand.payouts[v.seat])}` : reveal ? shortHand(reveal.rank.name) : v.gone ? "" : lastAct(hand, v.seat);
      const mark = hand.button === v.seat ? "D" : hand.sbSeat === v.seat ? "SB" : hand.bbSeat === v.seat ? "BB" : "";
      v.mark.textContent = v.gone ? "" : mark;
      v.mark.className = `bot__mark ${mark ? `mark--${mark.toLowerCase()}` : ""}`;
      if (!v.busy) settleFace(v);
    }

    // Board
    const cards = hand.board.map((c, i) => card(c, { deal: i >= shownBoard, delay: Math.max(0, i - shownBoard) * 90, win: complete && info.winCards.has(c), dim: complete && info.winCards.size > 0 && !info.winCards.has(c) }));
    while (cards.length < 5) cards.push(h("div", { class: "pc pc--slot" }));
    el.board.replaceChildren(...cards);
    shownBoard = hand.board.length;
    const pot = potBreakdown(hand);
    el.pot.replaceChildren(h("span", { class: "pot__sum" }, money(pot.main)), ...pot.side.map((x) => h("span", { class: "pot__side" }, `side ${money(x)}`)));
    el.note.textContent = complete ? resultLine(hand, info) : "";
    el.note.hidden = !complete;
    el.pot.hidden = complete;

    // You
    const me = hand.seats[HUMAN];
    const won = complete && (hand.payouts?.[HUMAN] ?? 0) > 0;
    const made = me.hole && me.inHand && hand.board.length >= 3 ? evaluate([...me.hole, ...hand.board]).name : "";
    const mark = hand.button === HUMAN ? "D" : hand.sbSeat === HUMAN ? "SB" : hand.bbSeat === HUMAN ? "BB" : "";
    el.mine.className = ["me", me.folded && "me--folded", won && "me--won", isTurn(HUMAN) && "me--turn"].filter(Boolean).join(" ");
    el.mine.replaceChildren(
      h("div", { class: "me__cards" }, ...(me.hole && me.inHand ? me.hole.map((c, i) => card(c, { deal: fresh, delay: i * 90, win: won && info.winCards.has(c), dim: complete && info.winCards.size > 0 && !info.winCards.has(c) })) : [])),
      h("div", { class: "me__info" }, h("div", { class: "me__stack" }, money(me.stack)),
        h("div", { class: "me__made" }, me.folded ? "Folded" : me.allIn && !complete ? `All in. ${made}` : made || (complete ? "" : "Your chips"))),
      h("div", { class: "me__bet" }, mark ? h("span", { class: `bot__mark mark--${mark.toLowerCase()}` }, mark) : null, me.bet > 0 ? h("span", { class: "bot__bet" }, money(me.bet)) : null));

    const { levels, handsPerLevel } = snap.tournament.config.schedule;
    const lvl = levels.findIndex((x) => x.sb === hand.blinds.sb);
    const left = handsPerLevel - ((hand.handNumber - 1) % handsPerLevel);
    el.blinds.replaceChildren(h("strong", {}, venue.short), h("span", {}, `Blinds ${money(hand.blinds.sb)}/${money(hand.blinds.bb)}${lvl < levels.length - 1 ? `, up in ${left}` : ""}`));
    paintTools();
    paintTips();
    paintActs();
  }

  function paintTips() {
    el.tips.replaceChildren(...(state.helper && snap ? [helperBar(snap)] : []));
  }

  function paintActs() {
    const { awaiting, legal } = snap;
    const hand = snap.tournament.hand;
    if (awaiting === "human" && legal) return el.acts.replaceChildren(...choices(legal, hand));
    if (awaiting === "bot") {
      const who = hand.toAct === null || hand.toAct === HUMAN ? null : `${people[hand.toAct].first} is thinking`;
      const said = [...soFar(hand, (i) => (i === HUMAN ? "You" : people[i].first)).slice(who ? -3 : -4), who].filter(Boolean);
      return el.acts.replaceChildren(h("div", { class: "acts__wait" }, h("div", { class: "said" }, ...said.map((x) => h("p", {}, x))), gel("Skip ahead", () => ctl.skipThinking(), { tone: "smoke", cls: "gel--slim" })));
    }
    const chips = snap.tournament.stacks[HUMAN];
    if (chips === 0) return el.acts.replaceChildren(gel("Get up from the table", () => finish(0), { tone: "red", cls: "gel--big" }));
    if (awaiting === "finished") return el.acts.replaceChildren(gel(`Take it all, ${money(chips)}`, () => finish(chips), { tone: "leaf", cls: "gel--big" }));
    el.acts.replaceChildren(gel("Next hand", () => ctl.nextHand(), { tone: "aqua", cls: "gel--big" }));
  }

  function choices(legal, hand) {
    const bb = hand.blinds.bb;
    const step = Math.max(1, hand.blinds.sb);
    const pot = hand.seats.reduce((a, s) => a + s.committed, 0);
    const kind = hand.currentBet === 0 ? "bet" : "raise";
    const clamp = (x) => (x >= legal.maxRaiseTo ? legal.maxRaiseTo : Math.max(legal.minRaiseTo, Math.min(legal.maxRaiseTo, Math.round(x / step) * step)));
    raiseTo = clamp(raiseTo || legal.minRaiseTo);
    const main = [
      legal.canCheck ? null : gel("Fold", () => act({ type: "fold", amount: 0 }), { tone: "red" }),
      legal.canCheck ? gel("Check", () => act({ type: "check", amount: 0 }), { tone: "smoke" }) : gel("Call", () => act({ type: "call", amount: legal.callAmount }), { tone: "smoke", sub: money(legal.callAmount) }),
    ];
    if (!legal.canRaise) return [h("div", { class: "acts__main" }, ...main)];
    const go = gel("", () => act({ type: kind, amount: raiseTo }), { tone: "aqua", sub: " " });
    const range = h("input", { class: "slide", type: "range", min: "0", max: "1000", step: "1", "aria-label": "Raise amount" });
    const span = Math.max(1, legal.maxRaiseTo - legal.minRaiseTo);
    // Squared, so small raises get most of the travel.
    const toPos = (x) => Math.sqrt((x - legal.minRaiseTo) / span) * 1000;
    const set = (x, moved) => {
      raiseTo = clamp(x);
      go.firstChild.textContent = raiseTo === legal.maxRaiseTo ? "All in" : kind === "bet" ? "Bet" : "Raise to";
      go.lastChild.textContent = money(raiseTo);
      if (!moved) range.value = String(toPos(raiseTo));
      range.style.setProperty("--pos", `${toPos(raiseTo) / 10}%`);
    };
    range.addEventListener("input", () => set(legal.minRaiseTo + (Number(range.value) / 1000) ** 2 * span, true));
    const potTo = (m) => hand.currentBet + m * (pot + legal.callAmount);
    const quick = [["Min", legal.minRaiseTo], ["½ pot", potTo(0.5)], ["Pot", potTo(1)], ["All in", legal.maxRaiseTo]];
    set(raiseTo);
    return [
      h("div", { class: "acts__main" }, ...main, go),
      h("div", { class: "acts__raise" }, range, h("div", { class: "acts__quick" }, ...quick.map(([t, x]) => h("button", { type: "button", class: "chipbtn", onclick: () => set(x) }, t)))),
    ];
  }

  // ---------- reactions ----------
  function speak(v, line, ms) {
    v.bubble?.remove();
    const b = h("div", { class: "bubble" }, line);
    v.bubble = b;
    stage.append(b);
    const s = stage.getBoundingClientRect();
    const r = v.el.getBoundingClientRect();
    const mid = r.left + r.width / 2 - s.left;
    const w = b.offsetWidth;
    const x = Math.max(6, Math.min(s.width - w - 6, mid - w / 2));
    b.style.left = `${x}px`;
    b.style.bottom = `${s.bottom - r.top - r.height * 0.05}px`;
    b.style.setProperty("--tail", `${Math.max(14, Math.min(w - 14, mid - x))}px`);
    later(() => {
      b.classList.add("bubble--out");
      later(() => (b.remove(), v.bubble === b && (v.bubble = null)), 200);
    }, ms);
  }
  /** New cards: last hand's conversation is over. */
  function hush() {
    for (const v of seats) {
      if (v.farewell) continue;
      v.token++;
      v.busy = false;
      v.bubble?.remove();
      v.bubble = null;
    }
  }
  function play(list) {
    const pace = state.speed === "veryfast" ? 0.5 : state.speed === "fast" ? 0.75 : 1;
    let talkAt = 0;
    for (const r of list) {
      const v = seats[r.seat - 1];
      const token = ++v.token;
      if (r.weight >= 9) v.farewell = true; // stays in the chair long enough to say goodbye
      const delay = (r.delay + (r.line ? talkAt : 0)) * pace;
      const ms = Math.max(r.ms, r.line ? 1500 + r.line.length * 45 : 0);
      if (r.line) talkAt += 1500;
      later(() => {
        if (v.token !== token) return;
        v.busy = true;
        v.el.classList.add("bot--feel");
        v.portrait.setFace(r.face);
        if (r.move) {
          v.el.dataset.move = r.move;
          later(() => delete v.el.dataset.move, 900);
        }
        if (r.line) speak(v, r.line, ms);
        later(() => {
          if (v.token !== token) return;
          v.busy = false;
          v.el.classList.remove("bot--feel");
          if (v.farewell) (v.farewell = false), v.el.classList.add("bot--gone");
          if (snap) settleFace(v);
        }, ms);
      }, delay);
    }
  }

  function onUpdate(u) {
    if (ended) return;
    snap = u.snapshot;
    app.sounds.onUpdate(u);
    if (snap.awaiting === "human" && u.events.length) raiseTo = 0;
    countHand(snap.tournament);
    persist();
    if (u.events.some((e) => e.type === "dealt")) hush();
    play(reactor.react(u));
    paint();
  }
  ctl.subscribe(onUpdate);

  return {
    el: root,
    start() {
      app.sounds.reset();
      ctl.start({
        ...DEFAULT_SETTINGS, bots: cast.length,
        cast: cast.map((p, i) => ({ name: p.name, traits: p.traits, quirks: p.quirks, tilt: night.tilt[i] ?? 0 })),
        startingStack: venue.buyIn, depthBB: venue.depthBB, handsPerLevel: venue.handsPerLevel, anteFrom: venue.anteFrom,
        difficulty: venue.difficulty, botSpeed: state.speed, seed: Math.floor(Math.random() * 2 ** 31),
        ...(night.stacks ? { stacks: night.stacks, handsPlayed: night.handsPlayed } : {}),
      });
      for (const v of seats) v.portrait.start();
      if (!night.greeted) {
        night.greeted = true;
        const host = cast.findIndex((p) => p.host) + 1;
        later(() => host && play(reactorHello(host)), 700);
      }
    },
    dispose() {
      ended = true;
      for (const t of timers) clearTimeout(t);
      ctl.dispose();
    },
    get controller() {
      return ctl;
    },
  };

  function reactorHello(seat) {
    return [{ seat, face: "smug", line: app.say(people[seat], "hello"), ms: 3400, delay: 0, weight: 2 }];
  }
}

function lastAct(hand, seat) {
  for (let i = hand.history.length - 1; i >= 0; i--) {
    const e = hand.history[i];
    if (e.type !== "acted" || e.seat !== seat) continue;
    return e.allIn ? "All in" : { fold: "Fold", check: "Check", call: "Call", bet: "Bet", raise: "Raise" }[e.action.type];
  }
  return "";
}
/** The hand so far, one short line per move. */
function soFar(hand, nameOf) {
  const out = [];
  for (const e of hand.history) {
    if (e.type === "street") out.push({ flop: "The flop comes down.", turn: "The turn.", river: "The river." }[e.street]);
    if (e.type !== "acted") continue;
    const you = e.seat === HUMAN;
    const s = you ? "" : "s";
    const { type, amount } = e.action;
    const did = e.allIn ? (you ? "are all in" : "is all in") : { fold: `fold${s}`, check: `check${s}`, call: `call${s} ${money(amount)}`, bet: `bet${s} ${money(amount)}`, raise: `raise${s} to ${money(amount)}` }[type];
    out.push(`${nameOf(e.seat)} ${did}.`);
  }
  return out;
}
/** "Two Pair, Kings and Fours" is too long for a seat; "Two pair" is not. */
function shortHand(name) {
  const s = name.split(",")[0].toLowerCase();
  return s.charAt(0).toUpperCase() + s.slice(1);
}
/** "Pair of Aces" -> "a pair of aces"; "High Card, King" -> "king high". */
function inWords(name) {
  const [kind, high] = name.toLowerCase().split(", ");
  if (kind === "high card") return `${high} high`;
  return kind === "two pair" || kind === "three of a kind" || kind === "four of a kind" ? kind : `a ${kind}`;
}
function resultLine(hand, info) {
  const pay = hand.payouts ?? [];
  const winners = pay.map((a, i) => [i, a]).filter(([, a]) => a > 0).sort((a, b) => b[1] - a[1]);
  if (!winners.length) return "";
  const nameOf = (i) => (i === HUMAN ? "You" : hand.seats[i].name.split(" ")[0]);
  const [seat, amount] = winners[0];
  const rank = info.reveals.get(seat)?.rank.name;
  const how = rank ? ` with ${inWords(rank)}` : "";
  if (winners.length > 1 && Math.abs(winners[0][1] - winners[1][1]) <= 1) return `${winners.map(([i]) => nameOf(i)).join(" and ")} split it`;
  return `${nameOf(seat)} ${seat === HUMAN ? "win" : "wins"} ${money(amount)}${how}`;
}
