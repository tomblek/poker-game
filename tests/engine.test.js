import test from "node:test";
import assert from "node:assert/strict";
import { createController, DEFAULT_SETTINGS, HUMAN } from "../src/engine/index.js";

const guest = (name, looseness = 0.4) => ({
  name,
  traits: { looseness, aggression: 0.5, bluffiness: 0.4, stubbornness: 0.4, betSize: 0.4, volatility: 0.4 },
  quirks: [],
});
const settings = (extra = {}) => ({
  ...DEFAULT_SETTINGS,
  bots: 3,
  cast: [guest("Dot"), guest("Walt", 0.6), guest("Ines", 0.2)],
  startingStack: 100,
  depthBB: 50,
  seed: 7,
  botSpeed: "instant",
  difficulty: 0.3,
  handsPerLevel: 8,
  ...extra,
});

/** Play until the night ends, folding or checking as the human. */
function playOut(c) {
  let guard = 5000;
  while (c.snapshot().awaiting !== "finished" && guard-- > 0) {
    const s = c.snapshot();
    if (s.humanOut) break;
    if (s.awaiting === "human") c.act({ type: s.legal.canCheck ? "check" : "call", amount: 0 });
    else if (s.awaiting === "bot") c.step();
    else c.nextHand();
  }
  assert.ok(guard > 0, "night never ended");
}

test("a fixed cast sits in seat order", () => {
  const c = createController({ autoplay: false });
  const s = c.start(settings());
  assert.deepEqual(s.tournament.config.seats.map((x) => x.name), ["You", "Dot", "Walt", "Ines"]);
  assert.equal(s.tournament.hand.blinds.bb, 2);
});

test("chips are conserved to the end of the night", () => {
  for (let seed = 1; seed <= 12; seed++) {
    const c = createController({ autoplay: false });
    c.start(settings({ seed }));
    playOut(c);
    assert.equal(c.snapshot().tournament.stacks.reduce((a, b) => a + b, 0), 400);
  }
});

test("a night resumes with uneven stacks and the right blinds", () => {
  const c = createController({ autoplay: false });
  const s = c.start(settings({ stacks: [37, 0, 250, 113], handsPlayed: 17 }));
  const hand = s.tournament.hand;
  assert.equal(hand.seats[1].inHand, false);
  assert.equal(hand.handNumber, 18);
  assert.equal(s.tournament.levelIndex, 2);
  const total = hand.seats.reduce((a, x) => a + x.stack + x.committed, 0);
  assert.equal(total, 400);
  playOut(c);
});

test("the table waits while paused", async () => {
  const c = createController();
  c.start(settings({ botSpeed: "veryfast" }));
  c.setPaused(true);
  const v = c.snapshot().version;
  await new Promise((r) => setTimeout(r, 400));
  assert.equal(c.snapshot().version, v);
  c.setPaused(false);
  await new Promise((r) => setTimeout(r, 900));
  c.dispose();
  assert.ok(c.snapshot().version > v || c.snapshot().awaiting === "human");
  assert.equal(HUMAN, 0);
});
