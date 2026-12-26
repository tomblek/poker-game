// Honest work, for when the chips are gone. Three short shifts that pay enough to get you back in a chair.
import { evaluate, makeRng } from "../engine/index.js";
import { h, svg, gel, card, money } from "./ui.js";

const PAY = [30, 70, 200, 500, 1400, 4000]; // a perfect shift, by how far you've climbed
export const payFor = (state) => PAY[state.unlocked];

export const JOBS = [
  { id: "dealer", name: "Deal the late game", note: "Three players turn over their cards. Push the pot to the right one.", play: dealer },
  { id: "change", name: "Work the change window", note: "They want exact change. They always want exact change.", play: change },
  { id: "tubes", name: "Fix the pneumatic tubes", note: "Turn the glass until the mail can get through. Don't read it.", play: tubes },
];

const rng = makeRng(Date.now() & 0x7fffffff);
const pick = (a) => a[rng.int(a.length)];

/** Shared frame: a round counter, a timer bar, and an ending that pays. */
function shift(app, rounds, seconds, build) {
  const full = payFor(app.state);
  const bar = h("i", {});
  const count = h("span", {});
  const body = h("div", { class: "job__body" });
  const el = h("div", { class: "job" }, h("div", { class: "job__top" }, count, seconds ? h("div", { class: "job__time" }, bar) : null), body);
  let round = 0;
  let good = 0;
  let timer = 0;
  let live = true;
  function next() {
    if (!live) return;
    if (round === rounds) return pay();
    round++;
    count.textContent = rounds > 1 ? `${round} of ${rounds}` : "";
    let over = false;
    const done = (ok, wait = 1100) => {
      if (over || !live) return;
      over = true;
      clearTimeout(timer);
      bar.getAnimations?.().forEach((a) => a.pause());
      if (ok) good++;
      app.click(ok ? "chip" : "fold");
      setTimeout(next, wait);
    };
    const view = build(done, round);
    body.replaceChildren(...[view.el].flat());
    if (seconds) {
      bar.getAnimations?.().forEach((a) => a.cancel());
      bar.animate?.([{ transform: "scaleX(1)" }, { transform: "scaleX(0)" }], { duration: seconds * 1000, fill: "forwards" });
      timer = setTimeout(() => (view.timeout?.(), done(false, 1500)), seconds * 1000);
    }
  }
  function pay() {
    const wage = Math.round((full * good) / rounds);
    app.earn(wage);
    count.textContent = "";
    bar.parentNode?.remove();
    body.replaceChildren(
      h("div", { class: "job__end" }, h("p", { class: "job__wage" }, money(wage)),
        h("p", {}, good === rounds ? "A clean shift. They count it out twice and don't look at you." : good ? `${good} right out of ${rounds}. Paid by the piece.` : "They let you keep the apron."),
        gel("Another shift", () => app.startJob(), { tone: "aqua" }), gel("That's enough work", () => app.go("work"), { tone: "smoke" })));
  }
  next();
  return { el, stop: () => ((live = false), clearTimeout(timer)) };
}

function dealer(app) {
  return shift(app, 5, 14, (done) => {
    let hands, board, ranks, best;
    do {
      const deck = Array.from({ length: 52 }, (_, i) => i);
      for (let i = 51; i > 0; i--) {
        const j = rng.int(i + 1);
        [deck[i], deck[j]] = [deck[j], deck[i]];
      }
      hands = [0, 1, 2].map((i) => [deck[i * 2], deck[i * 2 + 1]]);
      board = deck.slice(6, 11);
      ranks = hands.map((x) => evaluate([...x, ...board]));
      best = ranks.reduce((a, r, i) => (r.value > ranks[a].value ? i : a), 0);
    } while (ranks.filter((r) => r.value === ranks[best].value).length > 1 || Math.floor(ranks[best].value / 371293) < 1);
    const said = h("p", { class: "job__say", role: "status" }, "Who wins?");
    const rows = hands.map((x, i) => h("button", { class: "job__hand", type: "button", onclick: () => choose(i) }, h("span", { class: "job__cards" }, ...x.map((c) => card(c))), h("span", { class: "job__rank" }, "")));
    const show = () => rows.forEach((r, i) => {
      r.disabled = true;
      r.lastChild.textContent = ranks[i].name;
      r.classList.toggle("job__hand--best", i === best);
    });
    const choose = (i) => {
      show();
      if (i !== best) rows[i].classList.add("job__hand--no");
      said.textContent = i === best ? "That's the one." : "Wrong pocket.";
      done(i === best, i === best ? 1200 : 2200);
    };
    return { el: [h("div", { class: "board" }, ...board.map((c) => card(c))), said, h("div", { class: "job__hands" }, ...rows)], timeout: () => (show(), (said.textContent = "Too slow. They sorted it out themselves.")) };
  });
}

function change(app) {
  const coins = [[1, "d1"], [5, "d5"], [25, "d25"], [100, "d100"], [500, "d500"]];
  return shift(app, 5, 16, (done) => {
    const want = pick([1, 2, 3]) * 100 + pick([0, 500]) + rng.int(4) * 25 + rng.int(5) * 5 + rng.int(5);
    let got = 0;
    const tray = [];
    const sum = h("b", {}, "$0");
    const line = h("p", { class: "job__say", role: "status" }, "Tap chips. Tap the pile to take one back.");
    const pile = h("button", { class: "job__tray", type: "button", "aria-label": "Take back the last chip", onclick: () => tray.length && (got -= tray.pop()[0], paint()) });
    const paint = () => {
      sum.textContent = money(got);
      const shown = pile.childElementCount;
      pile.replaceChildren(...tray.map(([, c], i) => h("i", { class: ["chip", `chip--${c}`, i === tray.length - 1 && i >= shown && "chip--drop"] })));
      if (got === want) (line.textContent = "To the dollar."), done(true);
      else if (got > want) line.textContent = "Too much. Take some back.";
      else line.textContent = `${money(want - got)} to go.`;
    };
    return {
      el: [h("div", { class: "job__ask" }, h("span", {}, "They want"), h("strong", {}, money(want)), h("span", {}, "You've counted "), sum), pile, line,
        h("div", { class: "job__chips" }, ...coins.map(([v, c]) => h("button", { type: "button", class: `chip chip--${c}`, "aria-label": `Add ${money(v)}`, onclick: () => (tray.push([v, c]), (got += v), app.click("chip"), paint()) }, String(v))))],
      timeout: () => (line.textContent = "They left without it."),
    };
  });
}

// Pipe puzzle. A cell is a set of openings: 1 up, 2 right, 4 down, 8 left.
const DIRS = [[1, 0, -1, 4], [2, 1, 0, 8], [4, 0, 1, 1], [8, -1, 0, 2]];
const turn = (m) => ((m << 1) & 15) | (m >> 3);
export function makeTubes(w, hh, next) {
  // A random spanning tree always has a solution; then spin every piece.
  const cells = new Array(w * hh).fill(0);
  const seen = new Set([0]);
  const stack = [[0, 0]];
  while (stack.length) {
    const [x, y] = stack[stack.length - 1];
    const ways = DIRS.filter(([, dx, dy]) => x + dx >= 0 && x + dx < w && y + dy >= 0 && y + dy < hh && !seen.has((y + dy) * w + x + dx));
    if (!ways.length) {
      stack.pop();
      continue;
    }
    const [bit, dx, dy, back] = ways[next(ways.length)];
    cells[y * w + x] |= bit;
    cells[(y + dy) * w + x + dx] |= back;
    seen.add((y + dy) * w + x + dx);
    stack.push([x + dx, y + dy]);
  }
  return cells;
}
/** Which cells the mail reaches, coming in at the top left. */
export function flow(cells, w, hh) {
  const wet = new Set([0]);
  const todo = [0];
  while (todo.length) {
    const i = todo.pop();
    const x = i % w;
    const y = Math.floor(i / w);
    for (const [bit, dx, dy, back] of DIRS) {
      const nx = x + dx;
      const ny = y + dy;
      const j = ny * w + nx;
      if (cells[i] & bit && nx >= 0 && nx < w && ny >= 0 && ny < hh && cells[j] & back && !wet.has(j)) wet.add(j), todo.push(j);
    }
  }
  return wet;
}
function tubes(app) {
  const w = 4;
  const hh = 5;
  return shift(app, 1, 0, (done) => {
    const cells = makeTubes(w, hh, (n) => rng.int(n)).map((m) => {
      for (let k = rng.int(4); k > 0; k--) m = turn(m);
      return m;
    });
    const spins = new Array(w * hh).fill(0);
    const said = h("p", { class: "job__say", role: "status" }, "");
    const piece = (m) => {
      const arms = [[1, "M30 30V-2"], [2, "M30 30H62"], [4, "M30 30V62"], [8, "M30 30H-2"]].filter(([b]) => m & b).map(([, d]) => d).join("");
      const end = [1, 2, 4, 8].includes(m);
      return svg(`<svg viewBox="0 0 60 60" aria-hidden="true"><g fill="none" stroke-linecap="butt"><path d="${arms}" class="t0"/><path d="${arms}" class="t1"/><path d="${arms}" class="t2" transform="translate(-4 -4)"/></g><circle cx="30" cy="30" r="${end ? 15 : 9}" class="t3"/>${end ? '<circle cx="30" cy="30" r="8" class="t4"/>' : ""}</svg>`);
    };
    const tiles = cells.map((m, i) => h("button", { class: "tube", type: "button", "aria-label": `Turn piece ${i + 1}`, onclick: () => {
      cells[i] = turn(cells[i]);
      spins[i]++;
      tiles[i].firstChild.style.transform = `rotate(${spins[i] * 90}deg)`;
      app.click("tick");
      paint();
    } }, piece(m)));
    const paint = () => {
      const wet = flow(cells, w, hh);
      tiles.forEach((t, i) => t.classList.toggle("tube--on", wet.has(i)));
      said.textContent = wet.size === cells.length ? "You hear it go by. It sounds like a letter." : `${wet.size} of ${cells.length} sections have pressure.`;
      if (wet.size === cells.length) tiles.forEach((t) => (t.disabled = true)), done(true, 1700);
    };
    paint();
    return { el: [h("div", { class: "tubes", style: `--w:${w}` }, ...tiles), said] };
  });
}
