// Character busts drawn in SVG: one-sided lamplight, glossy skin, and a face that can change its mind.
//
//   const p = createPortrait(look);  p.el;  p.setFace("furious");
//
// `look` picks parts by name (see HAIR, HATS, TOPS...). Faces are numbers, so any two can be blended.

const NS = "http://www.w3.org/2000/svg";
let uid = 0;

const SKIN = {
  porcelain: ["#f3d9c4", "#a9796a", "#fff2e2"],
  pale: ["#eac4a4", "#99644f", "#fde6cd"],
  sallow: ["#dfc08c", "#8c6a3f", "#f8e6b8"],
  olive: ["#cd9c6c", "#7a4f34", "#ecc795"],
  tan: ["#bd8354", "#6b3f2a", "#e2af7f"],
  brown: ["#935d3b", "#4b2a1e", "#c28a60"],
  dark: ["#6d4330", "#321c17", "#a06d52"],
  deep: ["#4d3027", "#221312", "#835a4b"],
};

/** Every expression, as offsets from a relaxed face. */
export const FACES = {
  neutral: {},
  poker: { up: 0.72, dn: 0.75, curve: 0, mw: 0.92 },
  think: { browL: 2.4, browR: -0.6, up: 0.75, px: 0.7, py: -0.5, curve: -0.12, mx: -2, mw: 0.8 },
  pleased: { browL: 1, browR: 1, up: 0.88, dn: 0.7, curve: 0.55 },
  smug: { browL: -0.6, browR: 2.6, up: 0.62, dn: 0.7, curve: 0.5, mx: 3, skew: 2, px: -0.35 },
  grin: { browL: 2, browR: 2, up: 0.72, dn: 0.45, curve: 0.95, open: 0.5, mw: 1.35 },
  laugh: { browL: 3, browR: 3, up: 0.32, dn: 0.25, curve: 1, open: 1, mw: 1.4 },
  uneasy: { browL: 1.4, browR: 1.4, tilt: -5, curve: -0.35, mw: 0.85, px: 0.5, sweat: 1 },
  worried: { browL: 2.6, browR: 2.6, tilt: -9, up: 1.15, curve: -0.6, mw: 0.8, sweat: 1 },
  sad: { browL: 1.6, browR: 1.6, tilt: -11, up: 0.62, py: 0.7, curve: -0.85, mw: 0.9 },
  annoyed: { browL: -1.6, browR: 0.6, tilt: 6, up: 0.6, curve: -0.35, mx: -2, skew: -1.5, px: 0.6 },
  furious: { browL: -3, browR: -3, tilt: 13, up: 0.85, dn: 0.75, pr: 0.8, curve: -0.7, open: 0.62, mw: 1.15, flush: 1 },
  shocked: { browL: 5, browR: 5, tilt: -3, up: 1.55, dn: 1.4, pr: 0.68, curve: -0.1, open: 0.95, mw: 0.62 },
  sheepish: { browL: 2, browR: 0.6, tilt: -7, up: 0.7, px: -0.8, py: 0.5, curve: 0.25, mx: -2, skew: -1.6, flush: 0.7 },
  steely: { browL: -1.8, browR: -1.8, tilt: 5, up: 0.58, dn: 0.6, pr: 0.95, curve: -0.06, mw: 1.02 },
  shifty: { browL: 0.6, browR: 0.6, up: 0.6, px: 1, curve: 0.05, mw: 0.85 },
  wistful: { browL: 1.2, browR: 1.2, tilt: -4, up: 0.66, px: -0.6, py: -0.6, curve: 0.22 },
};
const REST = {
  browL: 0, browR: 0, tilt: 0, up: 1, dn: 1, px: 0, py: 0, pr: 1,
  curve: 0.08, open: 0, mw: 1, mx: 0, skew: 0, flush: 0, sweat: 0,
};
const KEYS = Object.keys(REST);
const faceOf = (name) => ({ ...REST, ...(FACES[name] ?? {}) });

const R = (n) => Math.round(n * 100) / 100;

function geometry(look) {
  const g = { hw: 25, cw: 23.5, jw: 15, top: 27, chin: 91, eye: 58, ...(look.head ?? {}) };
  const x = 60;
  const right = `C ${x + g.hw * 0.72} ${g.top} ${x + g.hw} ${g.top + 11} ${x + g.hw} ${g.top + 29} C ${x + g.cw + 1} ${g.eye + 14} ${x + g.jw + 5} ${g.chin - 9} ${x + g.jw * 0.62} ${g.chin - 2}`;
  g.path = `M ${x} ${g.top} ${right} Q ${x} ${g.chin + 4} ${x - g.jw * 0.62} ${g.chin - 2} C ${x - g.jw - 5} ${g.chin - 9} ${x - g.cw - 1} ${g.eye + 14} ${x - g.hw} ${g.top + 29} C ${x - g.hw} ${g.top + 11} ${x - g.hw * 0.72} ${g.top} ${x} ${g.top} Z`;
  g.ex = look.eyeGap ?? 11;
  g.mouth = g.eye + (g.chin - g.eye) * 0.63;
  g.nose = g.eye + (g.chin - g.eye) * 0.36;
  return g;
}

// ---------- hair ----------
const HAIR = {
  bald: () => ["", ""],
  fringe: (g) => ["", `<path d="M${60 - g.hw - 2} ${g.eye + 4}q-5-14 1-24q5 5 5 13z M${60 + g.hw + 2} ${g.eye + 4}q5-14-1-24q-5 5-5 13z"/>`],
  crop: (g) => ["", `<path d="M${60 - g.hw - 1} ${g.eye - 6}q-3-20 7-28q18-13 36 0q10 8 7 28q-3-12-8-17q-17-7-34 0q-6 5-8 17z"/>`],
  slick: (g) => ["", `<path d="M${60 - g.hw - 1} ${g.eye - 5}q-4-22 9-31q20-11 36 3q9 9 6 28q-4-14-10-19q-14-2-30-1q-8 6-11 20z"/><path d="M42 ${g.top + 1}q18-8 36 5M39 ${g.top + 6}q18-7 38 2" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="1.6" stroke-linecap="round"/>`],
  pomp: (g) => ["", `<path d="M${60 - g.hw - 1} ${g.eye - 5}q-4-18 4-26q-2-15 20-17q26-2 30 13q4 8 1 30q-4-13-9-18q-20 4-37-2q-6 6-9 20z"/><path d="M41 ${g.top - 7}q16-9 36 1" fill="none" stroke="#fff" stroke-opacity=".34" stroke-width="2.4" stroke-linecap="round"/>`],
  widow: (g) => ["", `<path d="M${60 - g.hw - 1} ${g.eye - 4}q-4-24 10-31q16-8 32 0q13 7 9 31q-2-15-9-22q-7-1-17 5q-10-6-17-5q-7 7-8 22z"/>`],
  combover: (g) => ["", `<path d="M${60 - g.hw - 2} ${g.eye + 2}q-4-12 1-22q5 5 5 12z M${60 + g.hw + 2} ${g.eye + 2}q4-12-1-22q-5 5-5 12z"/><path d="M38 ${g.top + 9}q20-14 43 0M39 ${g.top + 6}q21-12 41-1M42 ${g.top + 3}q18-8 36-1" fill="none" stroke-width="1.5" class="hs"/>`],
  waves: (g) => [
    `<path d="M${60 - g.hw - 6} ${g.eye + 24}q-9-14-3-27q-3-22 13-30q18-9 35 1q16 8 11 30q6 12-3 27q-7 5-13 0h-27q-7 5-13-1z"/>`,
    `<path d="M${60 - g.hw - 4} ${g.eye + 2}q-4-24 12-31q22-10 38 3q9 9 6 28q-6-7-8-16q-16 4-29-4q-6 15-19 20z"/><path d="M40 ${g.top + 2}q14-9 32-3" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="2" stroke-linecap="round"/>`,
  ],
  bob: (g) => [
    `<path d="M${60 - g.hw - 6} ${g.chin - 6}q-5-50 10-60q21-13 42 0q15 10 10 60q-6 3-10 0h-42q-5 3-10 0z"/>`,
    `<path d="M${60 - g.hw - 3} ${g.eye + 6}q-5-30 12-36q16-6 32 0q17 6 12 36q-5-10-6-19q-22 3-43-1q-2 12-7 20z"/><path d="M41 ${g.top + 4}q18-8 37 0" fill="none" stroke="#fff" stroke-opacity=".32" stroke-width="2.4" stroke-linecap="round"/>`,
  ],
  bun: (g) => [
    `<circle cx="60" cy="${g.top - 9}" r="11"/>`,
    `<path d="M${60 - g.hw - 2} ${g.eye - 2}q-3-26 12-32q15-6 30 0q15 6 12 32q-5-14-12-20q-14-3-30 0q-8 7-12 20z"/>`,
  ],
  beehive: (g) => [
    `<path d="M${60 - g.hw - 4} ${g.eye + 12}q-6-20 0-36q1-34 29-35q28 1 29 35q6 16 0 36z"/>`,
    `<path d="M${60 - g.hw - 2} ${g.eye}q-5-24 6-34q21-13 42 0q11 10 6 34q-3-12-9-18q-20 7-36-1q-6 7-9 19z"/><path d="M38 ${g.top - 8}q21-9 43 0M41 ${g.top - 16}q18-7 37 0" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="1.8" stroke-linecap="round"/>`,
  ],
  curls: (g) => [
    [[-29, 14, 10], [29, 14, 10], [-31, 0, 11], [31, 0, 11], [-27, -15, 12], [27, -15, 12]].map(([x, y, r]) => `<circle cx="${60 + x}" cy="${g.eye + y}" r="${r}"/>`).join(""),
    [[-22, -25, 10], [-9, -32, 11], [6, -33, 11], [20, -26, 10], [-26, -14, 7], [26, -14, 7]].map(([x, y, r]) => `<circle cx="${60 + x}" cy="${g.eye + y}" r="${r}"/>`).join(""),
  ],
  afro: (g) => [`<ellipse cx="60" cy="${g.eye - 10}" rx="40" ry="37"/>`, `<path d="M${60 - g.hw - 1} ${g.eye - 3}q-3-22 8-27q18-9 36 0q11 5 8 27q-4-10-9-14q-17-5-34 0q-6 4-9 14z"/>`],
  long: (g) => [
    `<path d="M${60 - g.hw - 5} ${g.chin + 22}q-10-66 9-78q21-12 42 0q19 12 9 78z"/>`,
    `<path d="M${60 - g.hw - 2} ${g.eye + 8}q-5-32 13-39q8-3 14-2q-3 22-27 41z M${60 + g.hw + 2} ${g.eye + 8}q5-32-13-39q-8-3-14-2q3 22 27 41z"/>`,
  ],
  pixie: (g) => ["", `<path d="M${60 - g.hw - 2} ${g.eye + 3}q-5-28 11-35q19-8 35 2q12 8 8 33q-5-6-7-15q-12 3-22-3l-5 6l-3-6q-9 7-12 6q-2 7-5 12z"/>`],
  locs: (g) => [
    [-30, -24, -17, 17, 24, 30].map((x, i) => `<rect x="${57 + x}" y="${g.eye - 22}" width="7.5" height="${58 + (i % 2) * 8}" rx="3.7"/>`).join(""),
    `<path d="M${60 - g.hw - 3} ${g.eye}q-4-28 13-33q15-5 30 0q17 5 13 33q-4-14-10-19q-18-5-36 0q-6 5-10 19z"/>`,
  ],
  mop: (g) => ["", `<path d="M${60 - g.hw - 5} ${g.eye + 5}q-6-32 13-40q17-8 36 1q17 8 11 39l-5-9l-4 6l-5-9l-5 7l-6-9l-6 8l-5-8l-6 8l-5-7l-4 9l-4-6z"/>`],
};

// ---------- hats: drawn over front hair ----------
const HATS = {
  fedora: (g, c, d) => `<path d="M36 ${g.top + 9}q-2-29 9-32q8 5 15 3q8 3 15-3q12 3 10 32z" fill="${c}"/><path d="M36 ${g.top + 2}h49l0 8h-49z" fill="${d}"/><path d="M16 ${g.top + 13}q43-15 88 0q-8 8-18 5q-28-7-52 0q-12 3-18-5z" fill="${c}"/><path d="M42 ${g.top - 18}q-3 8-3 17" stroke="#fff" stroke-opacity=".28" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
  bowler: (g, c, d) => `<path d="M36 ${g.top + 8}q-1-30 24-31q26 1 25 31z" fill="${c}"/><path d="M36 ${g.top + 2}h49v7h-49z" fill="${d}"/><path d="M24 ${g.top + 9}q36 7 72 0q1 7-9 7q-27 3-54 0q-10 0-9-7z" fill="${c}"/><path d="M43 ${g.top - 11}q5-8 13-9" stroke="#fff" stroke-opacity=".4" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  visor: (g, c) => `<path d="M33 ${g.top + 10}q27-12 54 0l1 7q-28-8-56 0z" fill="#20302f"/><path d="M27 ${g.top + 18}q33-14 66 0q3 8-5 9q-28-9-56 0q-8-1-5-9z" fill="${c}" fill-opacity=".78"/><path d="M36 ${g.top + 17}q20-7 40-2" stroke="#fff" stroke-opacity=".6" stroke-width="1.6" fill="none" stroke-linecap="round"/>`,
  flat: (g, c, d) => `<path d="M31 ${g.top + 12}q-4-22 18-26q30-5 40 11q5 8 1 16q-30-9-59-1z" fill="${c}"/><path d="M27 ${g.top + 15}q24-13 56-3q-4 7-14 6q-20-5-36 2q-7 1-6-5z" fill="${d}"/>`,
  captain: (g, c, d) => `<path d="M27 ${g.top - 3}q33-21 66 0q-2 9-9 11h-48q-7-2-9-11z" fill="${c}"/><path d="M36 ${g.top + 5}h48v8h-48z" fill="#17222b"/><path d="M34 ${g.top + 13}q26-8 52 0q-3 7-9 7q-17-5-34 0q-6 0-9-7z" fill="#0c1318"/><circle cx="60" cy="${g.top + 4}" r="5.4" fill="${d}"/><path d="M57 ${g.top + 4}h6M60 ${g.top + 1}v6" stroke="#6b4a10" stroke-width="1.2"/>`,
  beanie: (g, c, d) => `<path d="M33 ${g.top + 13}q-3-32 27-33q30 1 27 33z" fill="${c}"/><rect x="31" y="${g.top + 8}" width="58" height="10" rx="5" fill="${d}"/>`,
  trucker: (g, c, d) => `<path d="M34 ${g.top + 12}q-2-28 26-29q28 1 26 29z" fill="${d}"/><path d="M42 ${g.top + 11}q-2-24 18-27q20 3 18 27z" fill="${c}"/><path d="M34 ${g.top + 11}q26-7 52 0q7 4 3 9q-28-8-57 0q-5-5 2-9z" fill="${c}"/><circle cx="60" cy="${g.top - 1}" r="5" fill="${d}"/>`,
  pillbox: (g, c, d) => `<path d="M39 ${g.top + 5}l2-17q19-5 38 0l2 17q-21-6-42 0z" fill="${c}"/><path d="M41 ${g.top - 12}q19-5 38 0q-19 5-38 0z" fill="${d}"/>`,
  wrap: (g, c, d) => `<path d="M31 ${g.top + 17}q-7-37 29-41q36 4 29 41q-28-14-58 0z" fill="${c}"/><path d="M34 ${g.top + 6}q22-19 52-11M33 ${g.top + 13}q24-20 54-12" stroke="${d}" stroke-width="3" fill="none"/><ellipse cx="62" cy="${g.top - 13}" rx="13" ry="9" fill="${d}"/>`,
  bellhop: (g, c, d) => `<path d="M42 ${g.top + 6}l1-18h34l1 18q-18-5-36 0z" fill="${c}"/><path d="M42 ${g.top - 1}h36v4h-36z" fill="${d}"/><path d="M43 ${g.top - 12}q17-5 34 0q-17 4-34 0z" fill="${d}"/>`,
};

// ---------- clothes ----------
const body = (c, extra = "") => `<path d="M8 134q1-24 25-30q14-3 17-9h20q3 6 17 9q24 6 25 30z" fill="${c}"/>${extra}`;
const lapels = (c, inner) => `<path d="M47 98l13 34l13-34l-6-4h-14z" fill="${inner}"/><path d="M47 97l-10 7l5 7l-4 3l21 20l1-6z" fill="${c}"/><path d="M73 97l10 7l-5 7l4 3l-21 20l-1-6z" fill="${c}"/>`;
const TOPS = {
  suit: (c, d) => body(c, lapels(c, "#eee7d6") + `<path d="M57 101h6l2 5l-2 26h-6l-2-26z" fill="${d}"/><path d="M37 104l5 7l-4 3l21 20M83 104l-5 7l4 3l-21 20" stroke="#000" stroke-opacity=".35" fill="none"/>`),
  open: (c, d) => body(c, lapels(c, d) + `<path d="M37 104l5 7l-4 3l21 20M83 104l-5 7l4 3l-21 20" stroke="#000" stroke-opacity=".35" fill="none"/>`),
  bowtie: (c, d) => body(c, lapels(c, "#f2eee2") + `<path d="M60 104l-10-5v10zM60 104l10-5v10z" fill="${d}"/><circle cx="60" cy="104" r="2.6" fill="${d}"/>`),
  shirt: (c, d) => body(c, `<path d="M46 97l14 12l14-12l-5-4h-18z" fill="${d}"/><path d="M46 96l-5 7l11 9l8-6zM74 96l5 7l-11 9l-8-6z" fill="${c}" stroke="#000" stroke-opacity=".28"/><path d="M60 110v24" stroke="#000" stroke-opacity=".28"/>`),
  loud: (c, d) => body(c, `<g fill="${d}"><circle cx="24" cy="120" r="5"/><circle cx="38" cy="126" r="4"/><circle cx="33" cy="112" r="3"/><circle cx="97" cy="119" r="5"/><circle cx="84" cy="127" r="4"/><circle cx="87" cy="112" r="3"/></g><path d="M46 96l-8 6l12 14l10-9zM74 96l8 6l-12 14l-10-9z" fill="${c}" stroke="#000" stroke-opacity=".3"/><path d="M50 98l10 15l10-15z" fill="#0003"/>`),
  turtle: (c) => body(c, `<path d="M46 88h28l2 14q-16 6-32 0z" fill="${c}"/><path d="M45 96q15 5 30 0" stroke="#000" stroke-opacity=".3" fill="none"/>`),
  cardigan: (c, d) => body(d, `<path d="M8 134q1-24 25-30l12-6l9 36z" fill="${c}"/><path d="M112 134q-1-24-25-30l-12-6l-9 36z" fill="${c}"/><g fill="#e9d8a8"><circle cx="50" cy="118" r="1.8"/><circle cx="53" cy="127" r="1.8"/></g>`),
  fur: (c, d) => body(d, `<path d="M4 134q-2-28 24-32q4-7 15-7q-1 12 13 39z" fill="${c}"/><path d="M116 134q2-28-24-32q-4-7-15-7q1 12-13 39z" fill="${c}"/><path d="M14 118l5 4M22 109l4 5M33 104l3 6M28 122l5 4M106 118l-5 4M98 109l-4 5M87 104l-3 6M92 122l-5 4" stroke="#fff" stroke-opacity=".3" stroke-width="2" stroke-linecap="round"/>`),
  coverall: (c, d) => body(c, `<path d="M46 97l14 14l14-14l-5-4h-18z" fill="${d}"/><path d="M60 111v23" stroke="#c9d2d6" stroke-width="2"/><rect x="76" y="114" width="20" height="9" rx="2" fill="#f1e6c8"/><path d="M79 118.5h14" stroke="#555" stroke-width="1.4"/>`),
  dress: (c, d, s) => body(c, `<path d="M36 103q24 22 48 0l-10-7h-28z" fill="${s}"/><path d="M36 103q24 23 48 0" stroke="${d}" stroke-width="2.4" fill="none"/>`),
  uniform: (c, d) => body(c, `<path d="M46 95h28l1 9q-15 5-30 0z" fill="${c}" stroke="#000" stroke-opacity=".3"/><path d="M60 105v29" stroke="#0004"/><g fill="${d}"><circle cx="55" cy="113" r="2"/><circle cx="65" cy="113" r="2"/><circle cx="55" cy="123" r="2"/><circle cx="65" cy="123" r="2"/><path d="M15 112l18-7l3 4l-19 8zM105 112l-18-7l-3 4l19 8z"/></g>`),
  robe: (c, d) => body(c, `<path d="M44 98l16 36h6l-14-39z" fill="${d}"/><path d="M76 98l-20 36h-6l18-39z" fill="${d}"/>`),
  vest: (c, d) => body(d, `<path d="M36 103l9-5l15 26l15-26l9 5l3 31h-54z" fill="${c}"/><path d="M57 101h6l2 5l-3 16l-2 3l-2-3l-3-16z" fill="#7c2130"/>`),
};

const STACHE = {
  pencil: (x, y) => `<path d="M${x - 9} ${y + 1}q5-3.5 8-2h2q3-1.5 8 2" fill="none" class="hs" stroke-width="1.7"/>`,
  walrus: (x, y) => `<path d="M${x - 13} ${y + 7}q0-9 13-10q13 1 13 10q-6-3-13-3t-13 3z"/>`,
  handlebar: (x, y) => `<path d="M${x} ${y - 2}q-6-1-9 2q-4 3-8-1q1 7 8 6q7-1 9-4q2 3 9 4q7 1 8-6q-4 4-8 1q-3-3-9-2z"/>`,
  brush: (x, y) => `<path d="M${x - 8} ${y + 3}q1-6 8-6q7 0 8 6z"/>`,
};

const GLASSES = {
  round: (g, c) => ring(g, 8.6, 8.6, c, 0.16),
  half: (g, c) => `<g fill="#cfeef7" fill-opacity=".2" stroke="${c}" stroke-width="1.7"><path d="M${60 - g.ex - 8} ${g.eye + 4}h16q0 9-8 9t-8-9zM${60 + g.ex - 8} ${g.eye + 4}h16q0 9-8 9t-8-9z"/><path d="M${60 - g.ex + 8} ${g.eye + 5}q3-3 6 0" fill="none"/></g>`,
  square: (g, c) => `<g fill="#cfeef7" fill-opacity=".14" stroke="${c}" stroke-width="2.6"><rect x="${60 - g.ex - 9}" y="${g.eye - 7}" width="17" height="14" rx="3"/><rect x="${60 + g.ex - 8}" y="${g.eye - 7}" width="17" height="14" rx="3"/><path d="M${60 - g.ex + 8} ${g.eye - 2}h${2 * g.ex - 16}" fill="none"/></g>${glint(g)}`,
  cat: (g, c) => `<g fill="#cfeef7" fill-opacity=".14" stroke="${c}" stroke-width="2.6" stroke-linejoin="round"><path d="M${60 - g.ex + 8} ${g.eye - 4}l-14-1l-7-5q0 17 11 17q10 0 10-11zM${60 + g.ex - 8} ${g.eye - 4}l14-1l7-5q0 17-11 17q-10 0-10-11z"/><path d="M${60 - g.ex + 8} ${g.eye - 3}h${2 * g.ex - 16}" fill="none"/></g>${glint(g)}`,
  shades: (g, c) => `<g fill="${c}" stroke="#0a0f12" stroke-width="1.6"><path d="M${60 - g.ex - 10} ${g.eye - 6}h18q1 14-8 14t-10-14zM${60 + g.ex - 8} ${g.eye - 6}h18q-1 14-10 14t-8-14z"/><path d="M${60 - g.ex + 8} ${g.eye - 4}h${2 * g.ex - 16}" fill="none" stroke-width="2.4"/></g><path d="M${60 - g.ex - 6} ${g.eye - 3}l7 0l-5 7zM${60 + g.ex - 4} ${g.eye - 3}l7 0l-5 7z" fill="#fff" fill-opacity=".35"/>`,
  tint: (g, c) => ring(g, 9, 8, "#c9b27a", 0.55, c),
  monocle: (g, c) => `<circle cx="${60 + g.ex}" cy="${g.eye}" r="8.8" fill="#d8f4fb" fill-opacity=".22" stroke="${c}" stroke-width="2"/><path d="M${60 + g.ex + 8} ${g.eye + 4}q8 22-2 42" fill="none" stroke="${c}" stroke-width="1"/>`,
};
const glint = (g) => `<path d="M${60 - g.ex - 5} ${g.eye + 3}l6-8M${60 + g.ex - 4} ${g.eye + 3}l6-8" stroke="#fff" stroke-opacity=".5" stroke-width="1.6" stroke-linecap="round"/>`;
const ring = (g, rx, ry, c, a, f = "#cfeef7") => `<g fill="${f}" fill-opacity="${a}" stroke="${c}" stroke-width="1.8"><ellipse cx="${60 - g.ex}" cy="${g.eye}" rx="${rx}" ry="${ry}"/><ellipse cx="${60 + g.ex}" cy="${g.eye}" rx="${rx}" ry="${ry}"/><path d="M${60 - g.ex + rx} ${g.eye - 1}q${g.ex - rx}-3 ${2 * (g.ex - rx)} 0" fill="none"/></g>${glint(g)}`;

const NOSES = {
  straight: (y, s) => `<path d="M60 ${y - 11}q3 8 5 12q-2 4-9 2" fill="none" stroke="${s}" stroke-width="1.9" stroke-linecap="round"/>`,
  hook: (y, s) => `<path d="M59 ${y - 13}q7 5 6 15q-3 4-10 1" fill="none" stroke="${s}" stroke-width="2.1" stroke-linecap="round"/>`,
  button: (y, s) => `<path d="M55 ${y + 1}q5 4 10 0" fill="none" stroke="${s}" stroke-width="2" stroke-linecap="round"/>`,
  wide: (y, s) => `<path d="M53 ${y + 1}q-1-4 3-5M67 ${y + 1}q1-4-3-5M55 ${y + 2.5}q5 3 10 0" fill="none" stroke="${s}" stroke-width="2" stroke-linecap="round"/>`,
  bulb: (y, s, hi) => `<ellipse cx="60.5" cy="${y - 0.5}" rx="6.5" ry="5.5" fill="${hi}" fill-opacity=".65"/><path d="M54 ${y + 1}q6.5 7 13 0" fill="none" stroke="${s}" stroke-width="1.9" stroke-linecap="round"/>`,
};

function eyePath(cx, cy, up, dn) {
  return `M${R(cx - 6.8)} ${R(cy + 0.6)}Q${R(cx)} ${R(cy - 8.4 * up)} ${R(cx + 6.8)} ${R(cy + 0.6)}Q${R(cx)} ${R(cy + 6 * dn)} ${R(cx - 6.8)} ${R(cy + 0.6)}Z`;
}
const lidPath = (cx, cy, up) => `M${R(cx - 7.4)} ${R(cy + 1)}Q${R(cx)} ${R(cy - 8.9 * up)} ${R(cx + 7.4)} ${R(cy + 0.8)}`;

function mouthPaths(g, m) {
  const w = 10 * m.mw;
  const cx = 60 + m.mx;
  const y = g.mouth - m.curve * 1.2;
  const dip = m.curve * 7;
  const l = [cx - w, y - m.curve * 1.6 + m.skew];
  const r = [cx + w, y - m.curve * 1.6 - m.skew];
  const line = `M${R(l[0])} ${R(l[1])}Q${R(cx)} ${R(y + dip)} ${R(r[0])} ${R(r[1])}`;
  const o = m.open * 11;
  const hole = `M${R(l[0])} ${R(l[1])}Q${R(cx)} ${R(y + dip * 0.25 - o * 0.35)} ${R(r[0])} ${R(r[1])}Q${R(cx)} ${R(y + dip + o * 1.5)} ${R(l[0])} ${R(l[1])}Z`;
  return { line, hole };
}

function build(look, id) {
  const g = geometry(look);
  const [skin, shade, light] = SKIN[look.skin] ?? SKIN.pale;
  const hairC = look.hairC ?? "#2b2320";
  const [hb, hf] = (HAIR[look.hair] ?? HAIR.crop)(g);
  const [topName, topC = "#33424a", topD = "#8c2f39"] = look.top ?? ["suit"];
  const hat = look.hat ? HATS[look.hat[0]](g, look.hat[1], look.hat[2] ?? "#1b1512") : "";
  const browC = look.browC ?? hairC;
  const bw = look.browW ?? 2.6;
  const x = look.extra ?? [];
  const lips = look.lips;
  const ear = (s) => `<ellipse cx="${60 + s * (g.hw + 0.5)}" cy="${g.eye + 4}" rx="4.6" ry="7" fill="${s < 0 ? skin : shade}"/>`;
  const eye = (s) => {
    const cx = 60 + s * g.ex;
    const k = s < 0 ? "L" : "R";
    if (x.includes("patch") && s > 0)
      return `<path d="M${60 - g.hw} ${g.top + 18}L${60 + g.hw} ${g.eye + 2}" stroke="#14100e" stroke-width="2.2"/><path d="M${cx - 9} ${g.eye - 7}q9-3 18 0q0 15-9 16q-9-1-9-16z" fill="#14100e"/>`;
    return `<clipPath id="${id}e${k}"><path data-eye="${k}"/></clipPath><path data-eye="${k}" fill="#f7f3e6"/><g clip-path="url(#${id}e${k})"><circle data-iris="${k}" r="3.3" fill="${look.iris ?? "#3c2a1c"}"/><circle data-pupil="${k}" r="1.7" fill="#0b0908"/><circle data-glint="${k}" r=".95" fill="#fff"/></g><path data-lid="${k}" fill="none" stroke="#1a110e" stroke-width="${look.lash ? 2.7 : 1.9}" stroke-linecap="round"/>${look.lash ? `<path d="M${cx + s * 5.6} ${g.eye}l${s * 3.4}-2.6" stroke="#1a110e" stroke-width="1.6" stroke-linecap="round"/>` : ""}${look.bags ? `<path d="M${cx - 5} ${g.eye + 6}q5 3.4 10 0" fill="none" stroke="${shade}" stroke-opacity=".65" stroke-width="1.3"/>` : ""}`;
  };
  const brow = (s) => {
    const cx = 60 + s * g.ex;
    const inner = cx - s * 6;
    const outer = cx + s * 7;
    return `<path data-brow="${s < 0 ? "L" : "R"}" d="M${inner} ${g.eye - 9}Q${cx + s} ${g.eye - 12.5} ${outer} ${g.eye - 8.5}" fill="none" stroke="${browC}" stroke-width="${bw}" stroke-linecap="round"/>`;
  };
  const beard = look.beard === "full"
    ? `<path d="M${60 - g.cw - 1} ${g.eye + 8}q2 16 4 22q8 14 20 14.5q12-.5 20-14.5q2-6 4-22q-5 12-10 11q-7-3-14-3t-14 3q-5 1-10-11z" fill="${hairC}"/>`
    : look.beard === "goatee"
      ? `<path d="M53 ${g.mouth + 5}q7 4 14 0q1 12-7 14q-8-2-7-14z" fill="${hairC}"/>`
      : look.beard === "stubble"
        ? `<path d="M${60 - g.cw} ${g.eye + 12}q2 14 5 19q8 12 18 12t18-12q3-5 5-19q-5 9-9 8q-7-2-14-2t-14 2q-4 1-9-8z" fill="${hairC}" fill-opacity=".28"/>`
        : look.beard === "chops"
          ? `<path d="M${60 - g.hw - 1} ${g.eye}q0 18 8 23q3-8-1-23zM${60 + g.hw + 1} ${g.eye}q0 18-8 23q-3-8 1-23z" fill="${hairC}"/>`
          : "";
  const lines = look.lines
    ? `<g fill="none" stroke="${shade}" stroke-opacity=".6" stroke-width="1.2" stroke-linecap="round"><path d="M${60 - 13} ${g.mouth - 9}q-4 5-3 11M${60 + 13} ${g.mouth - 9}q4 5 3 11"/>${look.hat ? "" : `<path d="M50 ${g.top + 17}q10-3 20 0M52 ${g.top + 21}q8-2 16 0"/>`}</g>`
    : "";
  const stache = look.stache ? `<g fill="${hairC}" stroke="none">${STACHE[look.stache](60, g.mouth - 5)}</g>` : "";
  const extras = [
    x.includes("earrings") ? `<g fill="${look.gem ?? "#e8c86a"}"><circle cx="${60 - g.hw - 2}" cy="${g.eye + 14}" r="3"/><circle cx="${60 + g.hw + 2}" cy="${g.eye + 14}" r="3"/></g>` : "",
    x.includes("pearls") ? `<g fill="#f7f1e3" stroke="#b9a98a" stroke-width=".5">${[...Array(9)].map((_, i) => `<circle cx="${42 + i * 4.5}" cy="${R(98 + Math.sin((i / 8) * Math.PI) * 9)}" r="2.5"/>`).join("")}</g>` : "",
    x.includes("scar") ? `<path d="M${60 - g.ex - 5} ${g.eye + 8}l6 11M${60 - g.ex - 5} ${g.eye + 13}l5-2M${60 - g.ex - 2} ${g.eye + 18}l4-2" stroke="${light}" stroke-width="1.5" stroke-linecap="round"/>` : "",
    x.includes("mole") ? `<circle cx="${60 - 11}" cy="${g.mouth - 4}" r="1.3" fill="#2a1712"/>` : "",
    x.includes("toothpick") ? `<path data-pick d="M${64} ${g.mouth + 1}l15 5" stroke="#e8cf98" stroke-width="1.7" stroke-linecap="round"/>` : "",
    x.includes("bandage") ? `<rect x="54" y="${g.nose - 7}" width="13" height="6" rx="2" fill="#f0dcc0" stroke="#b99" stroke-width=".6" transform="rotate(-10 60 ${g.nose - 4})"/>` : "",
    x.includes("freckles") ? `<g fill="${shade}" fill-opacity=".55">${[[-14, 9], [-10, 11], [-17, 12], [13, 9], [17, 12], [9, 11]].map(([a, b]) => `<circle cx="${60 + a}" cy="${g.eye + b}" r=".9"/>`).join("")}</g>` : "",
    x.includes("rouge") ? `<ellipse cx="${60 - 15}" cy="${g.eye + 12}" rx="5.5" ry="3.5" fill="#d8545a" fill-opacity=".34"/><ellipse cx="${60 + 15}" cy="${g.eye + 12}" rx="5.5" ry="3.5" fill="#d8545a" fill-opacity=".34"/>` : "",
  ].join("");
  const hatShade = look.hat && !["pillbox", "bellhop", "wrap", "beanie"].includes(look.hat[0])
    ? `<path d="M20 ${g.top + 8}h80v${look.hat[0] === "visor" ? 14 : 19}q-40 10-80 0z" fill="#1d1420" fill-opacity=".42"/>` : "";

  return `<defs>
<linearGradient id="${id}s" x1="0" y1="0" x2="1" y2=".35"><stop offset="0" stop-color="${light}"/><stop offset=".38" stop-color="${skin}"/><stop offset="1" stop-color="${skin}"/></linearGradient>
<linearGradient id="${id}h" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".26"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#04131c" stop-opacity=".55"/></linearGradient>
<clipPath id="${id}c"><path d="${g.path}"/></clipPath><clipPath id="${id}m"><path data-hole/></clipPath></defs>
<style>.${id} .hs{stroke:${hairC}}</style>
<g class="${id}">
<g fill="${hairC}" stroke="none">${hb}</g>
<g data-lean>
<path d="M50 80h20v17q-2 8-10 9q-8-1-10-9z" fill="${skin}"/><path d="M50 86q10 10 20 2v9q-2 8-10 9q-8-1-10-9z" fill="${shade}" fill-opacity=".75"/>
${(TOPS[topName] ?? TOPS.suit)(topC, topD, skin)}
<path d="M8 134q1-24 25-30q14-3 17-9h20q3 6 17 9q24 6 25 30z" fill="url(#${id}h)"/>
<g data-head>
${ear(-1)}${ear(1)}
<path d="${g.path}" fill="url(#${id}s)"/>
<g clip-path="url(#${id}c)">
<path d="M66 20q7 22 3 38q6 12-1 18q3 12-6 20h50v-80z" fill="${shade}" fill-opacity=".5"/>
<ellipse cx="${60 - g.hw * 0.52}" cy="${g.eye + 11}" rx="6" ry="4" fill="${light}" fill-opacity=".5"/>
<g data-flush opacity="0"><ellipse cx="${60 - 14}" cy="${g.eye + 11}" rx="8" ry="5" fill="#d8322f" fill-opacity=".5"/><ellipse cx="${60 + 14}" cy="${g.eye + 11}" rx="8" ry="5" fill="#d8322f" fill-opacity=".5"/><path d="M30 ${g.top}h60v18h-60z" fill="#d8322f" fill-opacity=".22"/></g>
${beard}${hatShade}
</g>
${lines}${(NOSES[look.nose] ?? NOSES.straight)(g.nose, shade, light)}
${eye(-1)}${eye(1)}
<path data-hole fill="#3a0f12"/><g clip-path="url(#${id}m)"><path data-teeth fill="#f6efdf"/></g>
<path data-lips fill="none" stroke="${lips ?? "#4a211c"}" stroke-width="${lips ? 3.4 : 2.2}" stroke-linecap="round" stroke-linejoin="round"/>
${stache}${extras}
<g fill="${hairC}" stroke="none">${hat && ["pomp", "beehive", "bun", "mop"].includes(look.hair) ? "" : hf}</g>
${look.glasses ? GLASSES[look.glasses[0]](g, look.glasses[1] ?? "#2a2018") : ""}
${brow(-1)}${brow(1)}
${hat}
<path data-sweat d="M${60 - g.hw + 3} ${g.eye - 8}q-4 6 0 8q4-2 0-8z" fill="#bfeaf6" stroke="#5fb2cd" stroke-width=".5" opacity="0"/>
</g></g></g>`;
}

function applyFace(svg, g, m, blink) {
  const q = (s) => svg.querySelectorAll(s);
  for (const [k, s] of [["L", -1], ["R", 1]]) {
    const cx = 60 + s * g.ex;
    const up = m.up * (1 - blink) - 0.16 * blink;
    const dn = m.dn * (1 - blink * 0.75);
    for (const e of q(`[data-eye="${k}"]`)) e.setAttribute("d", eyePath(cx, g.eye, up, dn));
    for (const e of q(`[data-lid="${k}"]`)) e.setAttribute("d", lidPath(cx, g.eye, up));
    const ix = cx + m.px * 2.9;
    const iy = g.eye - 0.4 + m.py * 1.8;
    for (const [n, r, dx, dy] of [["iris", 3.9, 0, 0], ["pupil", 2 * m.pr, 0, 0], ["glint", 0.95, -1.1, -1.2]])
      for (const e of q(`[data-${n}="${k}"]`)) {
        e.setAttribute("cx", R(ix + dx));
        e.setAttribute("cy", R(iy + dy));
        e.setAttribute("r", R(r));
      }
    for (const e of q(`[data-brow="${k}"]`))
      e.setAttribute("transform", `translate(0 ${R(-1.4 * (s < 0 ? m.browL : m.browR))}) rotate(${R(-s * m.tilt * 1.35)} ${cx} ${g.eye - 9})`);
  }
  const { line, hole } = mouthPaths(g, m);
  const isOpen = m.open > 0.06;
  for (const e of q("[data-hole]")) e.setAttribute("d", isOpen ? hole : "M0 0");
  for (const e of q("[data-teeth]")) e.setAttribute("d", isOpen ? `M40 ${R(g.mouth - 12)}h40v${R(11 + m.curve * 3 - m.open)}h-40z` : "M0 0");
  for (const e of q("[data-lips]")) e.setAttribute("d", isOpen ? hole : line);
  for (const e of q("[data-flush]")) e.setAttribute("opacity", R(m.flush));
  for (const e of q("[data-sweat]")) e.setAttribute("opacity", R(m.sweat));
}

export function createPortrait(look, face = "neutral") {
  const id = `pt${++uid}`;
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 120 134");
  svg.setAttribute("class", "bust");
  svg.setAttribute("aria-hidden", "true");
  svg.innerHTML = build(look, id);
  const g = geometry(look);
  let now = faceOf(face);
  let from = now;
  let to = now;
  let t = 1;
  let blink = 0;
  let nextBlink = 1200 + Math.random() * 4000;
  let raf = 0;
  let last = 0;
  let name = face;
  applyFace(svg, g, now, 0);
  const still = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function frame(ts) {
    raf = 0;
    if (!svg.isConnected) return;
    const dt = last ? Math.min(60, ts - last) : 16;
    last = ts;
    let dirty = false;
    if (t < 1) {
      t = Math.min(1, t + dt / 190);
      const e = 1 - (1 - t) ** 3;
      now = Object.fromEntries(KEYS.map((k) => [k, from[k] + (to[k] - from[k]) * e]));
      dirty = true;
    }
    nextBlink -= dt;
    if (nextBlink < 0) {
      const p = -nextBlink / 150;
      blink = p >= 1 ? 0 : Math.sin(p * Math.PI);
      if (p >= 1) nextBlink = 1800 + Math.random() * 5200;
      dirty = true;
    }
    if (dirty) applyFace(svg, g, now, blink);
    raf = requestAnimationFrame(frame);
  }
  const start = () => {
    if (!raf && !still) {
      last = 0;
      raf = requestAnimationFrame(frame);
    }
  };
  return {
    el: svg,
    get face() {
      return name;
    },
    start,
    setFace(next) {
      if (next === name) return;
      name = next;
      from = now;
      to = faceOf(next);
      if (still) {
        now = to;
        applyFace(svg, g, now, 0);
      } else {
        t = 0;
        start();
      }
    },
  };
}
