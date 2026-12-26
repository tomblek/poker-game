// The regulars. Every one comes out of the game's own generator (name, nickname, job, town, backstory);
// this file only decides who drinks where, and what their card says.
import { makePerson, makeRng, HOOKS } from "../engine/index.js";
import { VENUES } from "./venues.js";
import { VOICES } from "./voices.js";

const VOICE_BY_TEMPER = { hot: ["gruff", "nervy", "grand"], even: ["warm", "dry", "grand", "gruff", "nervy"], cool: ["cold", "dry", "warm"] };
const article = (s) => `${/^[aeiou]/i.test(s) ? "an" : "a"} ${s}`;
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/** Everyone in town, by venue id. The first name on each list runs the room. */
export function makeRegulars(seed) {
  const rng = makeRng(seed);
  const taken = [];
  const out = {};
  VENUES.forEach((v, vi) => {
    out[v.id] = Array.from({ length: v.regulars }, (_, i) => {
      let p;
      // Whoever runs the room has a history that fits it.
      for (let tries = 0; tries < (i === 0 ? 900 : 1); tries++) {
        p = makePerson(rng, taken, { edgeCases: vi > 0 });
        if (i !== 0 || v.hostHook.test(p.hook)) break;
      }
      taken.push(p.name);
      const temper = p.traits.volatility > 0.58 ? "hot" : p.traits.volatility < 0.26 ? "cool" : "even";
      const voices = VOICE_BY_TEMPER[temper];
      const hooks = [p.hook];
      while (hooks.length < 3) {
        const h = HOOKS[rng.int(HOOKS.length)];
        if (!hooks.includes(h)) hooks.push(h);
      }
      return {
        id: `${v.id}-${i}`,
        name: p.name,
        first: p.name.split(" ")[0],
        job: p.job,
        town: p.town,
        hook: p.hook,
        later: hooks.slice(1),
        host: i === 0,
        voice: voices[rng.int(voices.length)],
        honesty: Math.round((0.75 - vi * 0.1 + (rng.next() - 0.5) * 0.4) * 100) / 100,
        traits: p.traits,
        quirks: p.quirks,
      };
    });
  });
  return out;
}

/** The card's opening line: who they are and how they got here. Never how they play. */
export const bioOf = (p) => `${cap(article(p.job))} out of ${p.town} who ${p.hook}.`;

/** Stories change the longer you sit with someone. */
export const STORY_AT = [12, 35];
export function laterStories(p, handsTogether) {
  const lead = ["Another night the story was different. This time it seems the same person", "And after enough coffee, a third version, in which our friend"];
  return p.later.map((h, i) => ({ at: STORY_AT[i], open: handsTogether >= STORY_AT[i], text: `${lead[i]} ${h}.` }));
}

/** A line of table talk in this person's voice. */
export function say(p, kind, rng = Math.random) {
  const pool = VOICES[p.voice][kind];
  if (!pool?.length) return null;
  return fill(pool[Math.floor(rng() * pool.length)], p);
}
export const fill = (line, p) =>
  line.replaceAll("{town}", p.town).replaceAll("{ajob}", article(p.job)).replaceAll("{Ajob}", cap(article(p.job))).replaceAll("{job}", p.job);
