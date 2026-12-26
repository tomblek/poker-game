// What someone looks like, worked out from who the game already says they are.
// Same person, same face, every time: everything comes from a hash of name, job and town.
import { makeRng } from "../engine/index.js";

function hash(text) {
  let h = 2166136261;
  for (const c of text) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return h >>> 0;
}

// Wardrobe direction only: which rail a first name is dressed from. Everyone else gets the other one.
const RAIL_A = new Set(
  "Maya Odette Lena Priya Sana Amara Beatrix Mirela Ingrid Noor Delphine Thandiwe Soledad Marguerite Ximena Halima Saoirse Philippa Chiara Mei Birgit Noelle Farida Imogen Zainab Paloma Esme Winifred Ayesha Katya Odalys Anna Clara Fatima Hana Jacinta Mina Oona Rosalind Tamsin Valentina Xiomara Yara Bianca Dorothy Freya Hazel Juniper Lottie Nadia Petra Rhea Thea Vera Yolanda Zadie Abigail Delia Frida Hortense Keiko Mabel Nell Pilar Ramona Trinidad Verna Willa Agnieszka Camille Edith Gwen Inez Kimberly Lucia Nina Orla Rosa Tove Vikki Yuki Zofia Brigid Dagny Felicity Isolde Kaori Maeve Nasrin Olwen Qiana Sunniva Usha Vonda Wilhelmina Adaeze Constance Esra Gisela Ingeborg Leilani Nicoletta Rosamund Tallulah Bernadette Dolores Faith Honor Ilse Juno Lisbet Marisol Odile Perpetua Renata Ursula Wanda Xenia Yvette Zarina Alma Cleo Elspeth Fenella Hester Iva Kirsten Mirabel Oriana Prudence Sabine Vivienne Xochitl Zora Bronwyn Dalia Eugenia Gemma Isadora Kiera Mariko Opal Queenie Sigrid Ulla Vashti Yesenia Zelda Brenna".split(" "),
);

const SKINS = ["porcelain", "pale", "pale", "sallow", "olive", "tan", "tan", "brown", "dark", "deep"];
const HAIR_DARK = ["#1d1715", "#2b1d16", "#3c2517", "#17191d"];
const HAIR_ALL = [...HAIR_DARK, "#3c2517", "#6a4022", "#8c3d1e", "#b98a48", "#8f8a83", "#c9c4ba", "#e6e1d6", "#5d1f22"];
const CLOTH = ["#2f4650", "#5a3a2c", "#6e2230", "#3b4a2e", "#46344f", "#1f3a3b", "#7a5a2a", "#33363f", "#7d3f1f"];
const POP = ["#c23b3b", "#e0a63a", "#3aa7b0", "#e7d7ae", "#7fae4a", "#d06a8a", "#4c7fc4"];

// First match wins. [job pattern, what the job puts on you]
const WARDROBE = [
  [/captain|tugboat|barge pilot|ferry|deckhand|crab|dredge|submarine/, { hat: ["captain", "#eef0ea", "#e2b53e"], top: ["uniform", "#1e3246", "#e2b53e"] }],
  [/lighthouse|fishing|salvage diver|sailor/, { hat: ["beanie", "#2f5a66", "#23434c"], top: ["turtle", "#274049"] }],
  [/truck|trucker|tow|snowplow|dump|freight|bus driver|delivery|courier|moped/, { hat: ["trucker", "#b5402f", "#ece2c8"], top: ["shirt", "#4b6472", "#e6dcc2"] }],
  [/bellhop|motel|parking garage|elevator|limousine|baggage|usher/, { hat: ["bellhop", "#8c1f2c", "#dcb04a"], top: ["uniform", "#8c1f2c", "#dcb04a"] }],
  [/mechanic|welder|pipefitter|inspector|septic|sewer|lineman|boiler|foreman|machinist|operator|painter|glazier|raker|tester|repair|concrete|railroad|railway|tire|sweep|digger|driller|boring/, { hat: ["flat", "#5b5140", "#463d2f"], top: ["coverall", "#3f5f74", "#e8dcc0"] }],
  [/accountant|auditor|tax|bookkeeper|bursar|payroll|clerk|ledger|registrar|examiner|teller|bingo caller|cashier/, { hat: ["visor", "#2f9e6b"], top: ["vest", "#3a4a42", "#e8e1cf"], glasses: ["half", "#8a6a2c"] }],
  [/lawyer|attorney|prosecutor|litigator|counsel|judge|lobbyist|undersecretary|chief of staff|underwriter|broker|banker|trader|equity|hedge|strategist|officer|president|partner|takeover|chair/, { top: ["suit", "#26323c", "#a83240"] }],
  [/evangelist|philosophy|professor|dean|theorist|librarian|lecturer|linguist|sociologist|teacher|emeritus|tutor|crossword|cartographer|historian/, { top: ["cardigan", "#7a5232", "#dccfae"], glasses: ["round", "#3a2a1c"] }],
  [/nurse|hygienist|orderly|pharmac|medical|ambulance|sleep-study|coroner|blood drive|optometrist|veterinary|hospital|radiology|drug trial/, { top: ["shirt", "#6fb3ad", "#e6f2ee"] }],
  [/clown|mascot|ventriloquist|magician|circus|carnival|haunted|fog machine|dj|projectionist|stunt|fireworks|karaoke/, { hat: ["bowler", "#2a1d2c", "#b8324a"], top: ["bowtie", "#4b2352", "#e0b13c"] }],
  [/organist|drummer|accordionist|piano|lounge|dinner theater|muddler|bartender|croupier|auctioneer|photographer/, { top: ["bowtie", "#1f2228", "#b8283a"] }],
  [/cook|chef|baker|fryer|pancake|pitmaster|cheese|waiter|lunch lady|oyster|candy|ice cream|sushi|hot dog|bagel|pie|buffet|dishwasher|food critic|cake/, { top: ["shirt", "#ece8dc", "#c9c2b0"] }],
  [/detective|bail|loan shark|forger|repo|smuggler|night watchman|bouncer|subpoena|codebreaker|cryptolog|forensic|postal|hotline|pawn/, { hat: ["fedora", "#3a322b", "#15110e"], top: ["open", "#6b5a40", "#23262a"] }],
  [/bush pilot|crop|balloon|parachute|flight/, { top: ["fur", "#6b4a2c", "#3a2a1c"], glasses: ["tint", "#4a3a1c"] }],
  [/beekeeper|sheep|ranger|trail|orchard|mushroom|maple|gold panner|snake|cattle|grain|fence|tree|bird|deer|cave|dowsing|hunting/, { hat: ["fedora", "#8a6a3e", "#5a3f22"], top: ["shirt", "#8a4a2c", "#e2d3a8"] }],
];

export function lookFor(person) {
  const r = makeRng(hash(`${person.name}|${person.job}|${person.town}`));
  const pick = (a) => a[r.int(a.length)];
  const chance = (p) => r.next() < p;
  const railA = RAIL_A.has(person.name.split(" ")[0]);
  const skin = pick(SKINS);
  const darker = ["brown", "dark", "deep"].includes(skin);
  const old = chance(0.32) || /retired|emeritus|semi/.test(person.job ?? "");
  const hairC = old && chance(0.75) ? pick(["#8f8a83", "#c9c4ba", "#e6e1d6"]) : pick(darker ? HAIR_DARK : HAIR_ALL);
  const look = {
    skin,
    hairC,
    browC: old ? undefined : hairC === "#e6e1d6" ? "#8f8a83" : undefined,
    head: {
      hw: 23.5 + r.next() * 4,
      cw: 21.5 + r.next() * 4.5,
      jw: (railA ? 11 : 13) + r.next() * (railA ? 5 : 8),
      top: 25 + r.next() * 4,
      chin: 88 + r.next() * 6,
    },
    eyeGap: 10.4 + r.next() * 1.6,
    nose: pick(["straight", "straight", "hook", "button", "wide", "bulb"]),
    iris: pick(["#3c2a1c", "#3c2a1c", "#5a3f1e", "#2f5563", "#4a6a3a", "#23303a"]),
    bags: old || chance(0.3),
    lines: old,
    browW: railA ? 1.7 + r.next() : 2.5 + r.next() * 1.5,
    extra: [],
  };
  if (railA) {
    look.hair = pick(darker ? ["afro", "bun", "locs", "curls", "pixie", "waves"] : ["waves", "bob", "bun", "beehive", "curls", "long", "pixie", "waves"]);
    look.lash = true;
    look.lips = pick(["#a3222f", "#b5404a", "#8c2a3c", "#c0564c", undefined]);
    if (chance(0.45)) look.extra.push("earrings");
    if (chance(0.22)) look.extra.push("pearls");
    if (chance(0.3)) look.extra.push("rouge");
    look.gem = pick(["#e8c86a", "#58c7cf", "#d8485a"]);
    look.top = pick([["dress", pick(CLOTH), "#e8c86a"], ["fur", pick(["#5a4030", "#8a8278", "#2f2a2a"]), pick(CLOTH)], ["turtle", pick(CLOTH)], ["open", pick(CLOTH), pick(POP)]]);
  } else {
    look.hair = pick(darker ? ["crop", "fringe", "afro", "locs", "bald", "crop"] : ["crop", "slick", "pomp", "widow", "fringe", "combover", "mop", "slick", "bald"]);
    if (chance(0.4)) look.stache = pick(["pencil", "walrus", "handlebar", "brush"]);
    if (chance(0.45)) look.beard = pick(["stubble", "stubble", "goatee", "full", "chops"]);
    look.top = pick([["suit", pick(CLOTH), pick(POP)], ["open", pick(CLOTH), pick(POP)], ["loud", pick(["#1f7f86", "#a6402e", "#7a8a2c", "#5a3a72"]), "#f0d9a0"], ["shirt", pick(CLOTH), "#e6dcc2"], ["vest", pick(CLOTH), "#e8e1cf"]]);
  }
  if (chance(0.26)) look.glasses = pick([["round", "#3a2a1c"], ["square", "#1b1a1c"], ["shades", "#12181c"], ["tint", "#6a4f1c"], ["monocle", "#c9a24a"], railA ? ["cat", "#6e1f30"] : ["half", "#5a4020"]]);
  if (chance(0.09)) look.extra.push("scar");
  if (chance(0.1)) look.extra.push("mole");
  if (chance(0.1)) look.extra.push("toothpick");
  if (chance(0.05)) look.extra.push("patch");
  if (chance(0.05)) look.extra.push("bandage");
  if (skin === "porcelain" && chance(0.5)) look.extra.push("freckles");
  const kit = WARDROBE.find(([re]) => re.test(person.job ?? ""))?.[1];
  if (kit) {
    if (kit.top) look.top = kit.top;
    if (kit.hat && chance(0.72)) look.hat = kit.hat;
    if (kit.glasses && chance(0.6) && !look.extra.includes("patch")) look.glasses = kit.glasses;
  } else if (chance(0.22)) look.hat = pick([["fedora", "#33302c", "#7c2130"], ["beanie", "#7c2130", "#5a1822"], ["bowler", "#1d1c20", "#3b3038"], railA ? ["pillbox", "#1f7f86", "#175e64"] : ["flat", "#5b5140", "#463d2f"], railA ? ["wrap", "#8c2a3c", "#e0a63a"] : ["fedora", "#8a7a5c", "#33302c"]]);
  if (look.extra.includes("patch")) look.glasses = undefined;
  return look;
}
