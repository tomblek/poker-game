// Small shared pieces: elements, buttons, sheets, cards and bios.
import { h, money, rankOf, suitOf } from "../engine/index.js";
import { createPortrait } from "./portrait.js";
import { lookFor } from "./looks.js";
import { sceneMarkup } from "./scenes.js";
import { bioOf, laterStories } from "./people.js";
import { knownOf } from "./state.js";
import { venueById } from "./venues.js";

export { h, money };

export function svg(markup) {
  const t = document.createElement("template");
  t.innerHTML = markup.trim();
  return t.content.firstElementChild;
}

const GLYPHS = {
  climb: "M3 20h18M6 20V9l4-3v14M12 20V4l6 4v12M8.5 11h.01M8.5 15h.01M15 10h.01M15 14h.01",
  mail: "M3 6.5h18v11H3zM3 7l9 6.5L21 7",
  work: "M4 8.5h16v10H4zM9 8.5V6h6v2.5M4 13h16",
  people: "M9 11a3.2 3.2 0 1 0 0-6.4A3.2 3.2 0 0 0 9 11zM3 19.5c.4-4 3-5.8 6-5.8s5.6 1.8 6 5.8M16 5a3 3 0 0 1 0 5.8M17.5 14c2 .7 3.3 2.5 3.5 5.5",
  gear: "M12 8.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4zM12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M18.4 5.6l-1.8 1.8M7.4 16.6l-1.8 1.8",
  sound: "M4 9.5h3.5L12 5.5v13L7.5 14.5H4zM15.5 9a4.5 4.5 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11",
  mute: "M4 9.5h3.5L12 5.5v13L7.5 14.5H4zM16 9.5l5 5M21 9.5l-5 5",
  close: "M6 6l12 12M18 6L6 18",
  lock: "M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3",
  help: "M9.2 9a2.9 2.9 0 1 1 4.2 2.6c-1 .5-1.4 1.1-1.4 2.2M12 17.2h.01",
};
export const glyph = (name) =>
  svg(`<svg class="glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${GLYPHS[name]}"/></svg>`);

/** A glossy button. tone: aqua | leaf | red | amber | smoke */
export function gel(label, onclick, { tone = "aqua", sub, disabled, cls, aria } = {}) {
  return h("button", { class: ["gel", `gel--${tone}`, cls], type: "button", onclick, disabled, "aria-label": aria },
    h("span", { class: "gel__text" }, label), sub ? h("span", { class: "gel__sub" }, sub) : null);
}
export const iconButton = (name, label, onclick, cls) =>
  h("button", { class: ["round", cls], type: "button", "aria-label": label, title: label, onclick }, glyph(name));

// ---------- playing cards ----------
const SUITS = {
  h: "M12 21.5C5 16.5 2 12.8 2 8.8 2 5.8 4.2 3.5 7 3.5c2 0 3.8 1.1 5 3 1.2-1.9 3-3 5-3 2.8 0 5 2.3 5 5.3 0 4-3 7.7-10 12.7z",
  d: "M12 1.5l8 10.5-8 10.5L4 12z",
  s: "M12 1.5C16 6.5 21 9.3 21 13.5a4.7 4.7 0 0 1-8 3.4c.1 2 .8 3.7 2.6 5.1H8.4c1.8-1.4 2.5-3.1 2.6-5.1A4.7 4.7 0 0 1 3 13.5C3 9.3 8 6.5 12 1.5z",
  c: "M12 2.4a4.6 4.6 0 0 1 3.6 7.5 4.6 4.6 0 1 1-1.9 8.2c.1 1.7.7 2.9 2.1 4H8.2c1.4-1.1 2-2.3 2.1-4A4.6 4.6 0 1 1 8.4 9.9 4.6 4.6 0 0 1 12 2.4z",
};
const RANK = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"];
const RANK_NAME = ["Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Jack", "Queen", "King", "Ace"];
const SUIT_KEY = ["c", "d", "h", "s"];
const SUIT_NAME = ["clubs", "diamonds", "hearts", "spades"];
export function card(c, { win, dim, deal, delay = 0 } = {}) {
  if (c === null) return h("div", { class: ["pc", "pc--back", deal && "pc--deal"], style: `animation-delay:${delay}ms`, "aria-hidden": "true" });
  const s = suitOf(c);
  const r = rankOf(c);
  const el = h("div", {
    class: ["pc", s === 1 || s === 2 ? "pc--red" : "pc--black", win && "pc--win", dim && "pc--dim", deal && "pc--deal"],
    style: `animation-delay:${delay}ms`, role: "img", "aria-label": `${RANK_NAME[r]} of ${SUIT_NAME[s]}`,
  });
  el.append(h("b", { class: r === 8 ? "ten" : null }, RANK[r]), svg(`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${SUITS[SUIT_KEY[s]]}" fill="currentColor"/></svg>`));
  return el;
}

// ---------- sheets ----------
let openSheet = null;
export function sheet(root, content, { onClose, label, tall } = {}) {
  openSheet?.close();
  const before = document.activeElement;
  const box = h("section", { class: ["sheet", tall && "sheet--tall"], role: "dialog", "aria-modal": "true", "aria-label": label, tabindex: "-1" });
  const veil = h("div", { class: "veil", onclick: (e) => e.target === veil && api.close() }, box);
  const onKey = (e) => e.key === "Escape" && api.close();
  let done = false;
  const api = {
    box,
    close() {
      if (done) return;
      done = true;
      openSheet = null;
      document.removeEventListener("keydown", onKey);
      veil.classList.add("veil--out");
      setTimeout(() => veil.remove(), 180);
      before?.focus?.({ preventScroll: true });
      onClose?.();
    },
  };
  box.append(iconButton("close", "Close", () => api.close(), "sheet__x"), ...[content].flat().filter(Boolean));
  root.append(veil);
  document.addEventListener("keydown", onKey);
  box.focus({ preventScroll: true });
  openSheet = api;
  return api;
}
export const closeSheet = () => openSheet?.close();

export function ask(root, { title, body, yes, no = "Never mind", tone = "red", onYes, onClose }) {
  const s = sheet(root, [
    h("h2", { class: "sheet__title" }, title), body ? h("p", { class: "sheet__body" }, body) : null,
    h("div", { class: "row" }, gel(no, () => s.close(), { tone: "smoke" }), gel(yes, () => (s.close(), onYes()), { tone })),
  ], { label: title, onClose });
  return s;
}

// ---------- people ----------
/** A face in a glossy frame, like a display picture. */
export function face(person, { expression = "neutral", size, venue, cls } = {}) {
  const p = createPortrait(lookFor(person), expression);
  const el = h("span", { class: ["pic", cls], style: size ? `--pic:${size / 10}rem` : null });
  if (venue) el.append(svg(sceneMarkup(venue)));
  el.append(p.el);
  p.start();
  el.portrait = p;
  return el;
}

export function bioSheet(root, state, person, { expression, onClose } = {}) {
  const k = knownOf(state, person.id);
  const venue = venueById(person.id.split("-")[0]);
  const stories = laterStories(person, k.hands);
  const next = stories.find((s) => !s.open);
  const net = Math.round(k.net);
  const between = !k.hands ? "You haven't played a hand together yet." : net === 0 ? "You're dead even." : net > 0 ? `You're up ${money(net)} on ${person.first}.` : `${person.first} is up ${money(-net)} on you.`;
  return sheet(root, [
    h("div", { class: "bio__top" }, face(person, { expression, venue: venue.id, cls: "pic--bio" }),
      h("div", { class: "bio__who" }, h("h2", {}, person.name), person.host ? h("p", { class: "bio__role" }, `Runs the room at ${venue.short.toLowerCase()}`) : h("p", { class: "bio__role" }, `A regular at ${venue.short.toLowerCase()}`))),
    h("div", { class: "bio__text" }, h("p", {}, bioOf(person)), ...stories.filter((s) => s.open).map((s) => h("p", {}, s.text)),
      next ? h("p", { class: "bio__locked" }, `Play ${next.at - k.hands} more hand${next.at - k.hands === 1 ? "" : "s"} together and the story changes.`) : null),
    h("dl", { class: "bio__facts" },
      h("div", {}, h("dt", {}, "Hands together"), h("dd", {}, String(k.hands))),
      h("div", {}, h("dt", {}, "Sent home broke"), h("dd", {}, k.busted ? `${k.busted} time${k.busted === 1 ? "" : "s"}` : "Never")),
      h("div", { class: "wide" }, h("dt", {}, "Between you"), h("dd", {}, between))),
  ], { onClose, label: person.name });
}
