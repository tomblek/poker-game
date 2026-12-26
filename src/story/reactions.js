// Who feels what about the hand that just happened.
//
// react({ snapshot, events }) returns a short list of { seat, face, line?, ms, delay, move? } for the table to play.
// Faces during a hand can be tells. How often a face is honest is each person's own business (person.honesty);
// nothing in the interface says so.
import { evaluate, categoryOf, preflopPercentile, HUMAN } from "../engine/index.js";
import { say } from "./people.js";
import { OWN_HAND, SEE_HAND } from "./voices.js";

const cat = (cards) => categoryOf(evaluate(cards).value);

export function createReactor(people, rng = Math.random) {
  const chance = (p) => rng() < p;
  const pick = (a) => a[Math.floor(rng() * a.length)];
  let lastTalk = 0;
  let clock = 0;

  function react({ snapshot, events }) {
    clock++;
    const hand = snapshot.tournament.hand;
    if (!hand || !events.length) return [];
    const bb = hand.blinds.bb;
    const out = [];
    const bots = hand.seats.filter((s) => s.seat !== HUMAN && people[s.seat]);
    const live = () => bots.filter((s) => s.inHand && !s.folded);
    const add = (seat, face, opts = {}) => {
      const old = out.find((r) => r.seat === seat);
      const r = { seat, face, ms: 2600, delay: 0, weight: 1, ...opts };
      if (old && old.weight > r.weight) return;
      if (old) Object.assign(old, r);
      else out.push(r);
    };
    const talk = (seat, kind) => say(people[seat], kind, rng);
    // Table talk needs air around it. Big moments always get their line.
    const may = (p) => clock - lastTalk > 2 && chance(p);

    for (const e of events) {
      if (e.type === "dealt" && e.seat !== HUMAN && people[e.seat]) {
        const top = preflopPercentile(e.cards); // 0 is the best hand there is
        const p = people[e.seat];
        if (chance(0.3)) {
          const good = top < 0.12;
          const bad = top > 0.7;
          const honest = chance(p.honesty);
          const shows = honest ? (good ? "pleased" : bad ? "annoyed" : "think") : pick(["pleased", "uneasy", "poker"]);
          add(e.seat, shows, { ms: 1100, delay: 500 + rng() * 900, weight: 0.4 });
        }
      }

      if (e.type === "street") {
        for (const s of live()) {
          if (!s.hole || !chance(0.42)) continue;
          const p = people[s.seat];
          const board = e.board;
          const mine = cat([...s.hole, ...board]);
          const boardOnly = board.length >= 5 ? cat(board) : 0;
          const before = board.length > 3 ? cat([...s.hole, ...board.slice(0, -1)]) : 0;
          const strong = mine >= 2 && mine > boardOnly;
          const jumped = mine >= 2 && mine > before;
          const honest = chance(p.honesty);
          let face = "poker";
          if (honest) face = jumped ? pick(["pleased", "smug"]) : strong ? "steely" : mine === 0 && board.length >= 4 ? pick(["uneasy", "annoyed"]) : "think";
          else face = pick(["pleased", "uneasy", "steely", "shifty"]);
          add(s.seat, face, { ms: 1700, delay: 250 + rng() * 700, weight: 0.6 });
        }
      }

      if (e.type === "acted") {
        const { type, amount } = e.action;
        const isBot = e.seat !== HUMAN;
        const raise = type === "bet" || type === "raise";
        const pot = hand.seats.reduce((a, s) => a + s.committed, 0);
        const big = raise && (amount >= 14 * bb || (amount > pot * 0.45 && amount >= 6 * bb));
        if (e.allIn && isBot) add(e.seat, pick(["steely", "furious", "smug"]), { line: talk(e.seat, "allin"), ms: 3200, weight: 3, move: "push" });
        else if (raise && isBot) add(e.seat, big ? pick(["steely", "smug"]) : "poker", { ms: 1500, weight: 1 });
        if (big || (e.allIn && raise)) {
          const others = live().filter((s) => s.seat !== e.seat && !s.allIn);
          const speaker = others.length && may(0.4) ? pick(others).seat : null;
          for (const s of others)
            if (s.seat === speaker || chance(0.6))
              add(s.seat, e.allIn ? "shocked" : pick(["uneasy", "worried", "think"]), {
                line: s.seat === speaker ? talk(s.seat, "bigbet") : null, ms: 2000, delay: 350 + rng() * 400, weight: 1.5,
              });
        }
        if (type === "fold" && isBot) {
          const s = hand.seats[e.seat];
          const invested = s.committed >= 5 * bb;
          add(e.seat, invested ? pick(["annoyed", "sad"]) : "neutral", {
            line: (invested && may(0.55)) || may(0.05) ? talk(e.seat, "fold") : null, ms: 1800, weight: 1.2,
          });
        }
      }

      if (e.type === "busted" && e.seat !== HUMAN && people[e.seat])
        add(e.seat, "sad", { line: talk(e.seat, "bust"), ms: 4600, delay: 700, weight: 9, move: "droop" });
    }

    if (events.some((e) => e.type === "awarded")) endOfHand(snapshot, hand, { add, talk, may, bots, bb });

    // Small talk between hands.
    if (events.some((e) => e.type === "dealt") && may(0.16)) {
      const s = pick(bots.filter((b) => b.inHand));
      if (s) add(s.seat, pick(["wistful", "shifty", "think"]), { line: talk(s.seat, "idle"), ms: 3800, delay: 900, weight: 0.9 });
    }

    if (out.some((r) => r.line)) lastTalk = clock;
    return out.sort((a, b) => b.weight - a.weight);
  }

  function endOfHand(snapshot, hand, { add, talk, may, bots, bb }) {
    const pay = hand.payouts ?? [];
    const potBB = pay.reduce((a, b) => a + b, 0) / bb;
    const shown = hand.history.find((e) => e.type === "showdown")?.reveals ?? [];
    const rankOf = (seat) => {
      const r = shown.find((x) => x.seat === seat);
      return r ? categoryOf(r.rank.value) : null;
    };
    const winners = pay.map((a, i) => (a > 0 ? i : -1)).filter((i) => i >= 0);
    const top = winners.reduce((a, b) => (pay[b] > (pay[a] ?? 0) ? b : a), winners[0]);
    const split = winners.length > 1 && shown.length > 1 && Math.abs(pay[winners[0]] - pay[winners[1]]) <= 1;
    const topCat = rankOf(top);
    const lastBets = new Set();
    let street = "preflop";
    for (const e of hand.history) {
      if (e.type === "street") (street = e.street), lastBets.clear();
      if (e.type === "acted" && (e.action.type === "bet" || e.action.type === "raise")) lastBets.add(e.seat);
    }

    // The winner enjoys it.
    if (top !== HUMAN && !split) {
      const big = potBB >= 14;
      const own = topCat !== null && topCat >= 2 && chance(0.6) ? pick(OWN_HAND[topCat] ?? [talk(top, "win")]) : talk(top, "win");
      add(top, big ? pick(["grin", "laugh", "smug"]) : pick(["pleased", "smug"]), {
        line: big || topCat >= 4 || may(0.25) ? own : null, ms: big ? 3800 : 2400, delay: 250, weight: big ? 5 : 2, move: big ? "bounce" : null,
      });
    }

    // Everyone who paid for it feels that too, worst-hurt first.
    const losers = bots
      .filter((s) => s.inHand && !(pay[s.seat] > 0))
      .map((s) => ({ s, lost: (s.startStack - s.stack) / bb, rank: rankOf(s.seat) }))
      .sort((a, b) => b.lost - a.lost);
    let spoken = 0;
    for (const { s, lost, rank } of losers) {
      if (s.stack === 0) continue; // busted: handled by their exit line
      const showed = rank !== null;
      if (showed && rank >= 2 && lost >= 6) {
        add(s.seat, lost >= 14 ? "furious" : "shocked", { line: spoken++ < 1 ? talk(s.seat, "beat") : null, ms: 3800, delay: 650, weight: 5, move: "shake" });
      } else if (showed && rank === 0 && lastBets.has(s.seat) && lost >= 4) {
        add(s.seat, "sheepish", { line: spoken++ < 1 ? talk(s.seat, "caught") : null, ms: 3400, delay: 650, weight: 4 });
      } else if (lost >= 12) {
        const lucky = top === HUMAN && topCat !== null && topCat <= 1 && chance(0.55);
        add(s.seat, lucky ? "shocked" : pick(["annoyed", "sad", "furious"]), {
          line: spoken++ < 1 ? talk(s.seat, lucky ? "lucky" : "lose") : null, ms: 3400, delay: 650, weight: 4, move: lost > 25 ? "shake" : null,
        });
      } else if (lost >= 4) add(s.seat, "annoyed", { ms: 2000, delay: 500, weight: 1.5 });
    }

    // Folding to you, and never finding out.
    if (top === HUMAN && !shown.length) {
      const folds = hand.history.filter((e) => e.type === "acted" && e.action.type === "fold" && e.seat !== HUMAN);
      const last = folds[folds.length - 1]?.seat;
      if (last !== undefined && potBB >= 5 && may(0.5)) add(last, "shifty", { line: talk(last, "foldyou"), ms: 3000, delay: 500, weight: 3 });
    }

    // A hand worth stopping for: the whole room reacts.
    if (topCat !== null && topCat >= 5) {
      const room = bots.filter((s) => s.inHand && s.seat !== top);
      const speaker = room.length ? pick(room).seat : null;
      for (const s of room)
        add(s.seat, pick(["shocked", "shocked", "worried"]), {
          line: s.seat === speaker && spoken < 2 ? pick(SEE_HAND[topCat] ?? SEE_HAND[5]) : null, ms: 3200, delay: 450 + rng() * 350, weight: 3.5,
        });
    } else if (top === HUMAN && topCat !== null && topCat >= 3 && spoken === 0) {
      const room = bots.filter((s) => s.inHand && !(pay[s.seat] > 0));
      if (room.length) {
        const s = pick(room);
        add(s.seat, pick(["pleased", "think"]), { line: talk(s.seat, "nice"), ms: 3000, delay: 600, weight: 3 });
      }
    }
  }

  return { react };
}

/** The face someone wears when nothing in particular is happening to them. */
export function restingFace({ seat, bot, hand, startingStack, isTurn }) {
  if (!seat.inHand) return "sad";
  if (isTurn) return "think";
  if ((bot?.tilt ?? 0) > 0.55) return "annoyed";
  if (seat.stack > 0 && seat.stack < hand.blinds.bb * 9) return "worried";
  if (seat.folded) return "neutral";
  if (seat.stack > startingStack * 1.9) return "pleased";
  return "poker";
}
