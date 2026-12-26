import test from "node:test";
import assert from "node:assert/strict";
import { newGame, regularsOf, castFor, sitDown, settle, collectMail, buyShare, START_CASH } from "../src/story/state.js";
import { VENUES, inviteAt } from "../src/story/venues.js";
import { bioOf, laterStories, say } from "../src/story/people.js";
import { VOICES } from "../src/story/voices.js";
import { FACES } from "../src/story/portrait.js";
import { lookFor } from "../src/story/looks.js";
import { mailWaiting, MAILBOXES } from "../src/story/income.js";
import { createReactor } from "../src/story/reactions.js";
import { createController, DEFAULT_SETTINGS, HUMAN } from "../src/engine/index.js";
import { VENUES as V } from "../src/story/venues.js";

const T = 1_700_000_000_000;

test("the same save always has the same people, each room led by someone who fits it", () => {
  for (const seed of [1, 99, 123456]) {
    const a = regularsOf(newGame(T, seed));
    assert.deepEqual(a, regularsOf(newGame(T, seed)));
    const names = Object.values(a).flat().map((p) => p.name);
    assert.equal(new Set(names).size, names.length);
    for (const v of VENUES) assert.match(a[v.id][0].hook, v.hostHook);
  }
});

test("a bio never says how someone plays", () => {
  const people = Object.values(regularsOf(newGame(T, 5))).flat();
  for (const p of people) {
    assert.equal(bioOf(p), `${/^[aeiou]/i.test(p.job) ? "An" : "A"} ${p.job} out of ${p.town} who ${p.hook}.`);
    assert.equal(laterStories(p, 0).some((s) => s.open), false);
    assert.equal(p.bio, undefined); // the generator's full bio ends with playstyle
    assert.equal(p.tag, undefined);
  }
});

test("a losing night costs the buy-in; a winning one opens the next room", () => {
  const s = newGame(T, 3);
  const [first, second] = VENUES;
  const cast = castFor(s, first, regularsOf(s)[first.id]);
  assert.equal(cast.length, first.bots);
  sitDown(s, first, cast);
  assert.equal(s.cash, START_CASH - 100);
  assert.equal(settle(s, 0).invited, null);
  assert.equal(s.cash, START_CASH - 100);
  sitDown(s, first, cast);
  const r = settle(s, first.buyIn + inviteAt(first));
  assert.equal(r.invited, second);
  assert.equal(s.unlocked, 1);
  assert.deepEqual(s.unread, ["lodge"]);
});

test("busting whoever runs the last room finishes the story once", () => {
  const s = newGame(T, 3);
  s.unlocked = 5;
  s.cash = 1e6;
  const top = VENUES[5];
  for (const expected of [true, false]) {
    sitDown(s, top, castFor(s, top, regularsOf(s)[top.id]));
    s.rooms.tower.hostBusted = true;
    assert.equal(settle(s, 40000).finished, expected);
  }
});

test("mail builds up, stops when the box is full, and buying a share keeps what already came", () => {
  const s = newGame(T, 3);
  s.mailAt = T;
  assert.equal(mailWaiting(s, T + 30 * 60000).amount, 60);
  assert.equal(mailWaiting(s, T + 99 * 3600000).amount, MAILBOXES[0].hours * 60 * 2);
  s.cash = 150;
  assert.ok(buyShare(s, "meridian", T + 30 * 60000));
  assert.equal(s.cash, 60);
  assert.equal(s.streams.meridian, 2);
  assert.equal(collectMail(s, T + 40 * 60000), 40);
});

test("reactions only use real faces, the right seats and finished sentences", () => {
  const s = newGame(T, 11);
  const seen = { faces: new Set(), lines: 0, updates: 0 };
  for (const v of V) {
    const cast = castFor(s, v, regularsOf(s)[v.id]);
    const people = [null, ...cast];
    const c = createController({ autoplay: false });
    let r = createReactor(people);
    c.subscribe((u) => {
      seen.updates++;
      for (const x of r.react(u)) {
        assert.ok(x.seat > 0 && x.seat <= v.bots);
        assert.ok(FACES[x.face], x.face);
        seen.faces.add(x.face);
        if (x.line) {
          seen.lines++;
          assert.doesNotMatch(x.line, /[{}]|undefined/);
          assert.ok(x.line.length <= 80, x.line);
        }
      }
    });
    for (let seed = 1; seed <= 4; seed++) {
      c.start({ ...DEFAULT_SETTINGS, bots: v.bots, cast, startingStack: v.buyIn, depthBB: v.depthBB, handsPerLevel: v.handsPerLevel, anteFrom: v.anteFrom, difficulty: v.difficulty, botSpeed: "instant", seed });
      for (let i = 0; i < 4000 && c.snapshot().awaiting !== "finished"; i++) {
        const q = c.snapshot();
        if (q.humanOut) break;
        if (q.awaiting === "human") c.act({ type: q.legal.canCheck ? "check" : i % 3 ? "call" : "fold", amount: 0 });
        else if (q.awaiting === "bot") c.step();
        else c.nextHand();
      }
    }
  }
  assert.ok(seen.faces.size >= 12, [...seen.faces].join());
  assert.ok(seen.lines > 60);
});

test("every voice covers every moment, and every look has parts to draw", () => {
  const kinds = Object.keys(VOICES.warm);
  const p = { town: "Tulsa", job: "actuary" };
  for (const voice of Object.keys(VOICES)) for (const k of kinds) assert.ok(say({ ...p, voice }, k), `${voice}.${k}`);
  for (const x of Object.values(regularsOf(newGame(T, 8))).flat()) assert.ok(lookFor(x).skin);
  assert.equal(HUMAN, 0);
});

test("every tube puzzle can be solved, and starts from the top left", async () => {
  const { makeTubes, flow } = await import("../src/story/jobs.js");
  const { makeRng } = await import("../src/engine/index.js");
  for (let seed = 1; seed <= 40; seed++) {
    const r = makeRng(seed);
    const cells = makeTubes(4, 5, (n) => r.int(n));
    assert.equal(flow(cells, 4, 5).size, 20);
    assert.ok(cells.every((m) => m > 0 && m < 16));
  }
});
