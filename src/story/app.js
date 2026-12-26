// Story mode's shell: which screen is up, what's in your pocket, and the way back to the quick game.
import { createSoundDirector, createController, mountClassic, previewTable } from "../engine/index.js";
import { h, svg, gel, iconButton, glyph, money, sheet, closeSheet, ask, face, bioSheet } from "./ui.js";
import { VENUES, inviteAt, venueById, venueIndex } from "./venues.js";
import { sceneMarkup, bellMark } from "./scenes.js";
import { climbView } from "./map.js";
import { createTable } from "./table.js";
import { LETTERS } from "./letters.js";
import { JOBS, payFor } from "./jobs.js";
import { say } from "./people.js";
import { STREAMS, MAILBOXES, costOf, levelOf, mailWaiting, mailboxOf, nextCheck, ratePerMinute } from "./income.js";
import { newGame, load, save, erase, regularsOf, castFor, sitDown, settle, collectMail, buyShare, buyMailbox, knownOf } from "./state.js";

export function createApp(root, storage) {
  const frame = h("div", { class: "frame" });
  root.replaceChildren(frame);
  const sounds = createSoundDirector();
  const prefs = readPrefs(storage);
  sounds.setVolume(prefs.volume);
  sounds.setMuted(prefs.muted);
  document.addEventListener("pointerdown", () => sounds.unlock(), { once: true });

  let state = load(storage);
  let regulars = state ? regularsOf(state) : null;
  let table = null;
  let job = null;
  let lastJob = null;
  let ticker = 0;
  let screen = "title";

  const app = {
    root: frame, storage, sounds, say,
    get state() {
      return state;
    },
    click: (sfx = "click") => sfx && sounds.audio.play(sfx),
    toast, go, nightOver, startJob: () => openJob(lastJob),
    earn(x) {
      state.cash += x;
      state.shifts++;
      commit();
    },
  };
  const commit = () => save(storage, state);

  function toast(text) {
    frame.querySelector(".toast")?.remove();
    const t = h("div", { class: "toast", role: "status" }, text);
    frame.append(t);
    setTimeout(() => t.remove(), 2600);
  }

  function show(el, name) {
    clearInterval(ticker);
    if (name !== "table") table?.dispose(), (table = null);
    if (name !== "job") job?.stop(), (job = null);
    screen = name;
    closeSheet();
    frame.replaceChildren(el);
    frame.scrollTop = 0;
  }
  function go(name) {
    app.click();
    ({ title, climb, mail, work, people })[name]();
  }

  // ---------- title ----------
  function title() {
    const el = h("div", { class: "screen title" }, svg(sceneMarkup("laundromat")), h("div", { class: "title__shade" }),
      h("h1", { class: "title__sign" }, h("span", {}, "The"), h("span", {}, "Thursday"), h("span", {}, "Game")),
      h("div", { class: "title__acts" },
        state?.introSeen ? gel("Continue", () => enter(), { tone: "aqua", sub: `${money(state.cash)} in your coat` }) : gel("Open the envelope", () => begin(), { tone: "aqua", sub: "New story" }),
        state?.introSeen ? gel("Start over", () => ask(frame, { title: "Start over?", body: "Your money, your rooms and everyone you've met will be gone.", yes: "Start over", no: "Keep my story", onYes: () => (erase(storage), begin()) }), { tone: "smoke" }) : null,
        gel("Quick game", () => quick(), { tone: "smoke", sub: state?.introSeen ? null : "One tournament, no story" })));
    show(el, "title");
  }
  function begin() {
    state = newGame();
    regulars = regularsOf(state);
    commit();
    letter("county", () => letter("laundromat", () => {
      state.introSeen = true;
      commit();
      climb();
    }));
  }
  function enter() {
    if (state.night) return resume();
    climb();
  }

  // ---------- letters ----------
  function paper(id, extra) {
    const l = LETTERS[id];
    return h("article", { class: ["paper", `paper--${l.kind}`] }, svg(`<svg class="paper__bell" viewBox="-14 -14 28 28" aria-hidden="true">${bellMark(0, 0, 1, "currentColor")}</svg>`),
      h("h2", {}, l.title), ...l.body.map((p, i) => h("p", { class: i === l.body.length - 1 && l.kind === "ink" ? "paper__sign" : null }, p)), extra ?? null);
  }
  function letter(id, next) {
    const v = venueById(id);
    const el = h("div", { class: "screen reading" }, svg(sceneMarkup(v ? id : id === "end" ? "tower" : "laundromat")), h("div", { class: "title__shade" }), paper(id), gel(id === "county" ? "Read the note" : "Put it in your coat", next, { tone: "amber", cls: "gel--big" }));
    show(el, "letter");
  }

  // ---------- frame shared by the four home screens ----------
  function home(name, content, cls) {
    const mail = h("i", { class: "dock__dot" });
    const cash = h("strong", {}, money(state.cash));
    const dock = h("nav", { class: "dock", "aria-label": "Main" }, ...[["climb", "The climb"], ["mail", "Mail"], ["work", "Odd jobs"], ["people", "People"]].map(([id, label]) =>
      h("button", { type: "button", class: ["dock__btn", id === name && "dock__btn--on"], "aria-current": id === name ? "page" : null, onclick: () => go(id) }, h("span", { class: "dock__orb" }, glyph(id), id === "mail" ? mail : null), label)));
    const el = h("div", { class: ["screen", "home", cls] }, h("header", { class: "purse" }, h("div", { class: "purse__cash" }, h("span", {}, "In your coat"), cash), iconButton("gear", "Settings", settings)), content, dock);
    show(el, name);
    const tick = () => (mail.hidden = !(mailWaiting(state).amount > 0 && mailWaiting(state).part > 0.08));
    tick();
    return { el, cash, tick };
  }

  function climb() {
    const { tick } = home("climb", climbView(state, { onPick: (v, open) => (open ? venueSheet(v) : toast(`Make a name for yourself at ${VENUES[state.unlocked].short.toLowerCase()} first.`)) }), "home--climb");
    ticker = setInterval(tick, 5000);
    if (state.unread.length) {
      const id = state.unread.shift();
      commit();
      letter(id, climb);
    }
  }

  function venueSheet(v) {
    const room = state.rooms[v.id];
    const cast = castFor(state, v, regulars[v.id]);
    const host = cast.find((p) => p.host);
    const last = venueIndex(v.id) === VENUES.length - 1;
    const done = venueIndex(v.id) < state.unlocked || (last && state.finished);
    const short = v.buyIn - state.cash;
    const need = inviteAt(v);
    sheet(frame, [
      h("div", { class: "vs__pic" }, svg(sceneMarkup(v.id)), h("h2", {}, v.name)),
      h("p", { class: "vs__room" }, v.room), h("p", { class: "sheet__body" }, v.blurb),
      h("p", { class: "vs__label" }, "In tonight"),
      h("div", { class: "vs__faces" }, ...cast.map((p) => h("button", { type: "button", class: "vs__face", "aria-label": `${p.name}. Open bio`, onclick: () => bioSheet(frame, state, p, { onClose: () => screen === "climb" && setTimeout(() => venueSheet(v), 0) }) }, face(p, { size: 50, cls: p.host ? "pic--host" : null }), h("span", {}, p.first)))),
      done ? h("p", { class: "vs__goal" }, last ? "The chair is yours whenever you want it." : "You've moved on, but they'll always deal you in.")
        : h("div", { class: "vs__goal" }, h("p", {}, `${last ? "To take the top chair" : "To get noticed upstairs"}: win ${money(need)} here in total, or outlast ${host.first}, who runs the room.`), h("div", { class: "meter" }, h("i", { style: `width:${Math.min(100, (room.won / need) * 100)}%` })), h("small", {}, `${money(room.won)} so far`)),
      short > 0 ? gel(`You're ${money(short)} short`, () => go("mail"), { tone: "smoke", sub: "Check the mail, or find some work", cls: "gel--big" }) : gel("Sit down", () => play(v), { tone: "aqua", sub: `${money(v.buyIn)} buys you in`, cls: "gel--big" }),
    ], { label: v.name });
  }

  // ---------- the table ----------
  function play(v) {
    const cast = castFor(state, v, regulars[v.id]);
    sitDown(state, v, cast);
    commit();
    openTable(v, cast);
  }
  function openTable(v, cast) {
    table = null;
    const t = createTable(app, v, cast);
    show(t.el, "table");
    table = t;
    t.start();
    if (import.meta.env?.DEV) window.__table = t;
  }
  function resume() {
    const v = venueById(state.night.venue);
    const everyone = regulars[v.id];
    const cast = state.night.cast.map((id) => everyone.find((p) => p.id === id));
    const stacks = state.night.stacks;
    const mine = stacks ? stacks[0] : state.night.buyIn;
    if (cast.some((p) => !p) || mine <= 0 || (stacks && stacks.filter((x) => x > 0).length < 2)) {
      settle(state, Math.max(0, mine));
      commit();
      return climb();
    }
    openTable(v, cast);
    toast(stacks ? `Back in your seat with ${money(mine)}.` : "Back in your seat.");
  }

  function nightOver(r) {
    const { venue: v, profit, chips, invited, finished } = r;
    const broke = chips === 0;
    const head = r.cleaned ? "You cleaned out the table" : broke ? "Out of chips" : profit > 0 ? "A good night" : profit === 0 ? "Right where you started" : "You got out in time";
    const body = r.cleaned ? "Everyone finds their coats. Somebody turns off the lamp, and then turns it back on for you."
      : broke ? (state.cash >= v.buyIn ? "You feel around in your coat. There's enough for another go." : "You feel around in your coat. Lint, a matchbook, a key to nothing. The mail comes regardless, and there's always work.")
        : profit > 0 ? "You count it twice on the way to the bus, once out loud." : "The street is wet and nobody asks how it went.";
    const news = finished ? "The last chair at the top table is yours." : invited ? `Word got around. ${invited.short} wants a look at you.` : r.hostOut && !broke ? `You outlasted ${r.host.first}.` : null;
    const el = h("div", { class: ["screen", "after", broke && "after--broke"] }, svg(sceneMarkup(v.id)), h("div", { class: "title__shade" }),
      h("div", { class: "after__box" }, h("h1", {}, head), h("p", { class: ["after__sum", profit > 0 && "up", profit < 0 && "down"] }, `${profit > 0 ? "+" : profit < 0 ? "−" : ""}${money(Math.abs(profit))}`),
        h("p", {}, body), h("p", { class: "after__small" }, `${r.hands} hand${r.hands === 1 ? "" : "s"} played. ${money(state.cash)} in your coat.`), news ? h("p", { class: "after__news" }, news) : null,
        h("div", { class: "after__acts" },
          ...(invited || finished ? [gel("There's a letter", () => climb(), { tone: "amber", cls: "gel--big" })]
            : [!broke || state.cash >= v.buyIn ? null : gel("Check the mail", () => go("mail"), { tone: "aqua" }), !broke || state.cash >= v.buyIn ? null : gel("Find some work", () => go("work"), { tone: "smoke" }), state.cash >= v.buyIn ? gel("Play again", () => play(v), { tone: "aqua", sub: `${money(v.buyIn)} buy-in` }) : null, gel("Back to town", () => climb(), { tone: "smoke" })]))));
    // gel() returns nodes; the list above may nest one level
    show(el, "after");
    if (r.cleaned || profit > 0) sounds.audio.jingle("bigWin");
  }

  // ---------- mail ----------
  function mail() {
    const amount = h("strong", { class: "check__sum" });
    const memo = h("span", {});
    const from = h("span", {});
    const num = h("span", { class: "check__no" });
    const level = h("i", {});
    const status = h("p", { class: "mail__status" });
    const cashIt = gel("Cash the check", collect, { tone: "leaf", cls: "gel--big" });
    const checkEl = h("div", { class: "check" }, svg(`<svg class="check__bell" viewBox="-14 -14 28 28" aria-hidden="true">${bellMark(0, 0, 1, "currentColor")}</svg>`), h("div", { class: "check__from" }, from, num), h("div", { class: "check__pay" }, h("span", {}, "Pay to whoever is holding this"), amount), h("div", { class: "check__memo" }, h("small", {}, "Memo"), memo), h("div", { class: "check__ink", "aria-hidden": "true" }, "illegible"));
    const list = h("div", { class: "shares" });
    const { cash, tick } = home("mail", h("div", { class: "pane" }, h("h1", { class: "pane__title" }, "The mail"), checkEl, h("div", { class: "meter meter--mail" }, level), status, cashIt, h("h2", { class: "pane__sub" }, "Where it seems to come from"), list), "home--mail");

    function collect() {
      const got = collectMail(state);
      if (!got) return toast("Nothing yet. Give it a minute.");
      app.click("win");
      commit();
      checkEl.classList.remove("check--gone");
      void checkEl.offsetWidth;
      checkEl.classList.add("check--gone");
      toast(`${money(got)} for reasons not given.`);
      setTimeout(paint, 420);
      cash.textContent = money(state.cash);
    }
    function refresh() {
      const w = mailWaiting(state);
      amount.textContent = money(w.amount);
      level.style.width = `${w.part * 100}%`;
      const rate = ratePerMinute(state);
      status.textContent = w.full ? `${mailboxOf(state).name}, full. Nothing more fits until you empty it.` : `${money(rate)} a minute. ${mailboxOf(state).name} holds ${mailboxOf(state).hours} hours of it, whether you're here or not.`;
      cashIt.disabled = w.amount <= 0;
      tick();
    }
    function buyRow(name, note, cost, detail, buy, owned) {
      return h("div", { class: ["share", !owned && "share--new"] }, h("div", { class: "share__text" }, h("b", {}, name), h("p", {}, note), h("small", {}, detail)), gel(money(cost), () => {
        if (state.cash < cost) return toast(`You're ${money(cost - state.cash)} short.`);
        buy();
        app.click("chip");
        commit();
        paint();
      }, { tone: state.cash >= cost ? "amber" : "smoke", sub: owned ? "Buy more" : "Buy in", cls: "gel--buy", aria: `${name}, ${money(cost)}` }));
    }
    function paint() {
      checkEl.classList.remove("check--gone");
      const c = nextCheck(state);
      memo.textContent = c.memo;
      from.textContent = c.from;
      num.textContent = `No. ${c.number}`;
      cash.textContent = money(state.cash);
      const reach = STREAMS.findIndex((s) => !levelOf(state, s.id));
      const nextBox = MAILBOXES[state.mailbox + 1];
      list.replaceChildren(...STREAMS.filter((_, i) => reach < 0 || i <= reach + 1).map((s, i) => {
        const l = levelOf(state, s.id);
        if (reach >= 0 && i > reach) return h("div", { class: "share share--fog" }, h("div", { class: "share__text" }, h("b", {}, "Something else"), h("p", {}, "You keep getting its mail by mistake.")));
        return buyRow(s.name, s.note, costOf(state, s), l ? `${l} share${l === 1 ? "" : "s"}, ${money(s.rate * l)} a minute` : `${money(s.rate)} a minute per share`, () => buyShare(state, s.id), l > 0);
      }), ...(nextBox ? [buyRow(nextBox.name, `Holds ${nextBox.hours} hours of mail instead of ${mailboxOf(state).hours}.`, nextBox.cost, "", () => buyMailbox(state), false)] : []));
      refresh();
    }
    paint();
    ticker = setInterval(refresh, 1000);
  }

  // ---------- odd jobs ----------
  function work() {
    home("work", h("div", { class: "pane" }, h("h1", { class: "pane__title" }, "Odd jobs"), h("p", { class: "pane__lead" }, `A clean shift pays ${money(payFor(state))}. The higher you climb, the better they pay you to do the same thing.`),
      h("div", { class: "jobs" }, ...JOBS.map((j, i) => h("button", { type: "button", class: `jobcard jobcard--${j.id}`, onclick: () => openJob(j) }, svg(sceneMarkup(["lodge", "ferry", "pavilion"][i])), h("span", { class: "jobcard__text" }, h("b", {}, j.name), h("span", {}, j.note)))))), "home--work");
  }
  function openJob(j) {
    lastJob = j;
    job = null;
    const run = j.play(app);
    const el = h("div", { class: ["screen", "jobscreen", `jobscreen--${j.id}`] }, h("header", { class: "purse" }, h("h1", { class: "job__name" }, j.name), iconButton("close", "Leave work", () => go("work"))), run.el);
    show(el, "job");
    job = run;
  }

  // ---------- people and papers ----------
  function people() {
    const rooms = VENUES.filter((_, i) => i <= state.unlocked);
    home("people", h("div", { class: "pane" }, h("h1", { class: "pane__title" }, "People"),
      ...rooms.map((v) => h("section", { class: "crowd" }, h("h2", { class: "pane__sub" }, v.short), h("div", { class: "crowd__row" }, ...regulars[v.id].map((p) => {
        const met = knownOf(state, p.id).hands > 0;
        return h("button", { type: "button", class: ["vs__face", !met && "vs__face--dark"], "aria-label": met ? `${p.name}. Open bio` : "Someone you haven't met", onclick: () => (met ? bioSheet(frame, state, p) : toast("You haven't been introduced.")) }, face(p, { size: 60, venue: v.id, cls: p.host ? "pic--host" : null }), h("span", {}, met ? p.first : "Not met"));
      })))),
      h("h2", { class: "pane__sub" }, "Papers in your coat"), h("div", { class: "papers" }, ...state.letters.map((id) => h("button", { type: "button", class: "slip", onclick: () => sheet(frame, paper(id), { label: LETTERS[id].title, tall: true }) }, LETTERS[id].title)))), "home--people");
  }

  // ---------- settings ----------
  function settings() {
    const mute = gel(prefs.muted ? "Sound is off" : "Sound is on", () => {
      prefs.muted = !prefs.muted;
      sounds.setMuted(prefs.muted);
      writePrefs(storage, prefs);
      mute.firstChild.textContent = prefs.muted ? "Sound is off" : "Sound is on";
      app.click();
    }, { tone: "smoke" });
    const vol = h("input", { class: "slide", type: "range", min: "0", max: "100", value: String(prefs.volume * 100), "aria-label": "Volume", style: `--pos:${prefs.volume * 100}%` });
    vol.addEventListener("input", () => {
      prefs.volume = Number(vol.value) / 100;
      vol.style.setProperty("--pos", `${vol.value}%`);
      sounds.setVolume(prefs.volume);
      writePrefs(storage, prefs);
    });
    vol.addEventListener("change", () => app.click("chip"));
    sheet(frame, [h("h2", { class: "sheet__title" }, "Settings"), h("label", { class: "set" }, "Volume", vol), mute, gel("Back to the title", () => title(), { tone: "smoke" })], { label: "Settings" });
  }

  // ---------- the original game ----------
  async function quick() {
    const css = await import("../engine/classic.css?inline");
    // The two modes share class names, so only one stylesheet is on at a time.
    const mine = [...document.styleSheets];
    for (const x of mine) x.disabled = true;
    const style = h("style", {}, css.default);
    document.head.append(style);
    const host = h("div", { class: "classic" });
    clearInterval(ticker);
    root.replaceChildren(host);
    const ctl = createController();
    mountClassic(host, ctl, storage ?? undefined, previewTable, undefined, () => {
      ctl.dispose();
      style.remove();
      for (const x of mine) x.disabled = false;
      root.replaceChildren(frame);
      title();
    });
  }

  document.addEventListener("visibilitychange", () => {
    if (state && document.visibilityState === "hidden") commit();
  });
  title();
  return app;
}

function readPrefs(storage) {
  try {
    const p = JSON.parse(storage?.getItem("thursday.prefs") ?? "{}");
    return { volume: typeof p.volume === "number" ? p.volume : 0.6, muted: p.muted === true };
  } catch {
    return { volume: 0.6, muted: false };
  }
}
function writePrefs(storage, p) {
  try {
    storage?.setItem("thursday.prefs", JSON.stringify(p));
  } catch {}
}
