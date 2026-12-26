// The climb: the whole town on one 9:16 poster. Mail comes down the glass tube; you go up beside it.
import { VENUES } from "./venues.js";
import { sceneMarkup, bellMark } from "./scenes.js";
import { h, svg, glyph, money } from "./ui.js";

// Orb centres on a 360 x 640 poster, bottom to top.
export const SPOTS = [
  { x: 92, y: 566 }, { x: 262, y: 482 }, { x: 98, y: 394 }, { x: 258, y: 306 }, { x: 100, y: 214 }, { x: 250, y: 116 },
];
const TUBE = "M92 566C92 508 262 540 262 482C262 424 98 452 98 394C98 336 258 364 258 306C258 246 100 276 100 214C100 150 250 184 250 116";
const times = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
const windows = (x, y, w, hh, seed) => times(Math.floor(w / 9) * Math.floor(hh / 12), (k) => {
  const c = k % Math.floor(w / 9);
  const r = Math.floor(k / Math.floor(w / 9));
  return (k * 7 + seed * 5) % 5 < 2 ? `<rect x="${x + 3 + c * 9}" y="${y + 5 + r * 12}" width="4.5" height="6.5" fill="${(k + seed) % 3 ? "#ffb950" : "#ffe3a0"}" fill-opacity=".85"/>` : "";
});
const block = (x, y, w, c, seed) => `<rect x="${x}" y="${y}" width="${w}" height="${660 - y}" fill="${c}"/>${windows(x, y, w, Math.min(150, 640 - y), seed)}`;

const POSTER = `<svg class="poster" viewBox="0 0 360 640" preserveAspectRatio="none" aria-hidden="true"><defs>
<linearGradient id="pz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d9be2"/><stop offset=".16" stop-color="#a5e5fb"/><stop offset=".27" stop-color="#e9fbf4"/><stop offset=".3" stop-color="#4fc3d3"/><stop offset=".42" stop-color="#137b95"/><stop offset=".53" stop-color="#17425c"/><stop offset=".62" stop-color="#5b2a4e"/><stop offset=".72" stop-color="#8a3a35"/><stop offset=".82" stop-color="#3a1f1a"/><stop offset="1" stop-color="#1a100b"/></linearGradient>
<radialGradient id="ps"><stop offset="0" stop-color="#fff"/><stop offset=".2" stop-color="#fffbdc" stop-opacity=".95"/><stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></radialGradient>
<linearGradient id="ph" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8f05f"/><stop offset="1" stop-color="#2f9440"/></linearGradient>
<linearGradient id="pt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e8fbff"/><stop offset=".45" stop-color="#7cc9e4"/><stop offset=".55" stop-color="#d9f7ff"/><stop offset="1" stop-color="#3c93b8"/></linearGradient>
<radialGradient id="pl"><stop offset="0" stop-color="#ffc45a" stop-opacity=".85"/><stop offset="1" stop-color="#ff9a30" stop-opacity="0"/></radialGradient>
<linearGradient id="pf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
<rect width="360" height="640" fill="url(#pz)"/><circle cx="66" cy="50" r="92" fill="url(#ps)"/>
<g fill="#fff">${[[48, 116, 0.8], [330, 60, 0.7], [160, 40, 0.55]].map(([x, y, k]) => `<g class="drift" transform="translate(${x} ${y}) scale(${k})"><ellipse rx="42" ry="10"/><circle cx="-14" cy="-8" r="13"/><circle cx="7" cy="-14" r="17"/><circle cx="24" cy="-5" r="11"/></g>`).join("")}</g>
<path d="M0 178q80-34 180-12t180-16v46H0z" fill="url(#ph)"/><path d="M296 176V36q14-16 28 0v140z" fill="url(#pt)"/><path d="M310 22v10" stroke="#fff" stroke-width="2"/>${times(10, (k) => `<path d="M298 ${50 + k * 12}h24" stroke="#fff" stroke-opacity=".7"/>`)}
<path d="M0 188h360v150H0z" fill="#0d7d97" fill-opacity=".25"/><g stroke="#fff" stroke-opacity=".35" fill="none">${times(7, (k) => `<path d="M${(k * 53) % 90 - 40} ${204 + k * 19}q22-6 44 0t44 0t44 0t44 0t44 0t44 0t44 0t44 0t44 0"/>`)}</g>
<g transform="translate(196 214)"><path d="M0 26q28-44 74-44t74 44z" fill="#bff3f5" fill-opacity=".55"/><path d="M14 20q22-32 60-32v38" fill="none" stroke="#fff" stroke-opacity=".8"/><path d="M-6 26h160v7H-6z" fill="#e9dcb4"/>${times(9, (k) => `<path d="M${4 + k * 17} 33v16" stroke="#0b4a5c" stroke-width="3"/>`)}</g>
<g transform="translate(20 300)"><path d="M0 20h142l-13 22H12z" fill="#122b36"/><path d="M20 20V6h84v14zM34 6V-6h42V6z" fill="#e6dcc0"/><path d="M52-6v-17h13v17z" fill="#b5402f"/>${times(7, (k) => `<circle cx="${29 + k * 11}" cy="13" r="2.6" fill="#ffc45a"/>`)}</g>
<path d="M0 352q90-14 180-4t180-6v50H0z" fill="#1c1626" fill-opacity=".85"/><path d="M0 366h360" stroke="#e8b85a" stroke-width="1.6" stroke-dasharray="12 10" stroke-opacity=".7"/>
<g fill="#170d1a"><path d="M196 404q-3-36 3-62q4 26 3 62zM330 420q-3-44 3-76q4 30 3 76z"/>${[[199, 344], [333, 346]].map(([x, y]) => `<path d="M${x} ${y}q-20-13-30 3q17-5 30-3q-17 5-18 20q11-14 18-20q17 5 18 20q1-14-18-20q19-6 30 4q-10-17-30-4z"/>`).join("")}</g>
<g><path d="M176 420h70v34h-70z" fill="#2a1522"/><path d="M170 420h82l-6-9h-70z" fill="#b5402f"/>${times(4, (k) => `<rect x="${182 + k * 16}" y="428" width="9" height="12" fill="${k === 2 ? "#ffe3a0" : "#5a2a3a"}"/>`)}</g>
${block(-6, 462, 56, "#20130f", 1)}${block(150, 500, 58, "#1c110d", 4)}${block(300, 520, 70, "#1f1310", 2)}${block(206, 548, 64, "#150c09", 7)}${block(20, 600, 150, "#120a07", 3)}
<g fill="#120a07"><path d="M318 520v-22h26v22zM316 498l15-13 15 13z"/><path d="M322 520v-6M340 520v-6" stroke="#120a07" stroke-width="3"/></g><path d="M0 484q90 26 180 8t180 20" stroke="#0c0605" stroke-width="1.4" fill="none"/><path d="M0 490q90 28 180 8t180 22" stroke="#0c0605" stroke-width="1.2" fill="none"/>
<circle cx="176" cy="604" r="58" fill="url(#pl)"/><path d="M176 640v-42q0-8 12-8" stroke="#0c0605" stroke-width="3" fill="none"/><circle cx="188" cy="591" r="4" fill="#ffe9b0"/>
<g fill="none" stroke-linecap="round"><path d="${TUBE}" stroke="#04222c" stroke-opacity=".35" stroke-width="15"/><path d="${TUBE}" stroke="#bdf1f7" stroke-opacity=".34" stroke-width="12"/><path d="${TUBE}" stroke="#fff" stroke-opacity=".75" stroke-width="2" transform="translate(-3 -2)"/><path d="${TUBE}" stroke="#0a3d4d" stroke-opacity=".5" stroke-width="1.5" transform="translate(4.5 2)"/></g>
<g class="post"><rect x="-8" y="-4.5" width="16" height="9" rx="4.5" fill="#f2a03d" stroke="#6b3a0c" stroke-width="1"/><rect x="-5" y="-3" width="9" height="2.4" rx="1.2" fill="#fff" fill-opacity=".75"/><animateMotion dur="13s" repeatCount="indefinite" rotate="auto" keyPoints="1;0" keyTimes="0;1" calcMode="linear" path="${TUBE}"/></g>
${bellMark(310, 40, 0.55, "#1b5f7d")}</svg>`;

export function climbView(state, { onPick }) {
  const orbs = VENUES.map((v, i) => {
    const open = i <= state.unlocked;
    const here = i === state.unlocked && !state.finished;
    const p = SPOTS[i];
    const orb = h("button", {
      class: ["orb", !open && "orb--shut", here && "orb--here", p.x > 180 && "orb--right"], type: "button", style: `left:${(p.x / 360) * 100}%;top:${(p.y / 640) * 100}%`,
      "aria-label": open ? `${v.name}, ${money(v.buyIn)} to sit down` : "A room you haven't heard about yet", onclick: () => onPick(v, open),
    }, h("span", { class: "orb__glass" }, svg(sceneMarkup(v.id)), open ? null : glyph("lock")),
      open ? h("span", { class: "orb__tag" }, h("b", {}, v.short), h("i", {}, `${money(v.buyIn)} to sit`)) : null);
    return orb;
  });
  return h("div", { class: "climb" }, h("div", { class: "climb__fit" }, svg(POSTER), ...orbs));
}
