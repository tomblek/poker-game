// The save. One JSON blob in local storage, plus the few rules that move money around.
import { VENUES, inviteAt, venueIndex } from "./venues.js";
import { makeRegulars } from "./people.js";
import { STREAMS, MAILBOXES, costOf, levelOf, mailWaiting } from "./income.js";

const KEY = "thursday.save.v1";
export const START_CASH = 250;

export function newGame(now = Date.now(), seed = Math.floor(Math.random() * 2 ** 31)) {
  return {
    v: 1, seed, cash: START_CASH, startedAt: now, best: START_CASH,
    introSeen: false, unlocked: 0, finished: false,
    rooms: Object.fromEntries(VENUES.map((v) => [v.id, { won: 0, nights: 0, hostBusted: false, cleaned: 0 }])),
    people: {}, // person id -> { hands, net, busted }
    letters: ["county", "laundromat"], unread: [],
    streams: { meridian: 1 }, mailbox: 0, mailAt: now - 12 * 60000, checks: 0,
    shifts: 0, night: null, speed: "normal", helper: false,
  };
}

export function load(storage) {
  try {
    const s = JSON.parse(storage?.getItem(KEY) ?? "null");
    return s?.v === 1 ? { ...newGame(s.startedAt, s.seed), ...s } : null;
  } catch {
    return null;
  }
}
export function save(storage, s) {
  s.best = Math.max(s.best, s.cash);
  try {
    storage?.setItem(KEY, JSON.stringify(s));
  } catch {}
}
export const erase = (storage) => {
  try {
    storage?.removeItem(KEY);
  } catch {}
};

export const regularsOf = (s) => makeRegulars(s.seed);
export const knownOf = (s, id) => s.people[id] ?? { hands: 0, net: 0, busted: 0 };
export const know = (s, id) => (s.people[id] ??= { hands: 0, net: 0, busted: 0 });

/** Who turns up tonight: whoever runs the room, then a rotating handful of regulars. */
export function castFor(s, venue, regulars) {
  const [host, ...rest] = regulars;
  const n = s.rooms[venue.id].nights;
  const others = Array.from({ length: venue.bots - 1 }, (_, i) => rest[(n * 2 + i) % rest.length]);
  const seats = [...others];
  seats.splice(Math.floor(others.length / 2), 0, host);
  return seats;
}

export function sitDown(s, venue, cast) {
  s.cash -= venue.buyIn;
  s.rooms[venue.id].nights++;
  s.night = { venue: venue.id, cast: cast.map((p) => p.id), buyIn: venue.buyIn, stacks: null, handsPlayed: 0, tilt: [] };
}

/** End the night with `chips` in hand. Returns what changed, for the closing screen. */
export function settle(s, chips) {
  const venue = VENUES[venueIndex(s.night.venue)];
  const room = s.rooms[venue.id];
  const profit = chips - s.night.buyIn;
  s.cash += chips;
  if (profit > 0) room.won += profit;
  s.night = null;
  return { profit, chips, ...promote(s, venue) };
}

/** Does word get around? */
export function promote(s, venue) {
  const i = venueIndex(venue.id);
  const room = s.rooms[venue.id];
  const earned = room.hostBusted || room.won >= inviteAt(venue);
  if (!earned || i !== s.unlocked || s.finished) return { invited: null, finished: false };
  if (i === VENUES.length - 1) {
    s.finished = true;
    s.letters.push("end");
    s.unread.push("end");
    return { invited: null, finished: true };
  }
  s.unlocked = i + 1;
  const next = VENUES[i + 1];
  s.letters.push(next.id);
  s.unread.push(next.id);
  return { invited: next, finished: false };
}

export function collectMail(s, now = Date.now()) {
  const { amount } = mailWaiting(s, now);
  if (amount <= 0) return 0;
  s.cash += amount;
  s.mailAt = now;
  s.checks++;
  return amount;
}
export function buyShare(s, id, now = Date.now()) {
  const st = STREAMS.find((x) => x.id === id);
  const cost = costOf(s, st);
  if (s.cash < cost) return false;
  bankMail(s, now);
  s.cash -= cost;
  s.streams[id] = levelOf(s, id) + 1;
  return true;
}
export function buyMailbox(s, now = Date.now()) {
  const next = MAILBOXES[(s.mailbox ?? 0) + 1];
  if (!next || s.cash < next.cost) return false;
  bankMail(s, now);
  s.cash -= next.cost;
  s.mailbox = (s.mailbox ?? 0) + 1;
  return true;
}
// Changing the rate must not change what has already arrived.
function bankMail(s, now) {
  s.cash += mailWaiting(s, now).amount;
  s.mailAt = now;
}
