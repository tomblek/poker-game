// The climb: six rooms, cheapest first. Money is dollars; one chip is one dollar.
// difficulty runs 0..1 (the quick game's Easy is 0.3). At 0 a sensible beginner comes out slightly ahead.
export const VENUES = [
  {
    id: "laundromat", name: "Soap Opera Coin Laundry", short: "The laundromat", room: "Back room, past the dryers",
    blurb: "Your uncle's table. Four chairs, one bulb, and a dryer nobody has been able to turn off.",
    buyIn: 100, depthBB: 50, handsPerLevel: 9, anteFrom: null, bots: 3, regulars: 5, difficulty: 0, invite: 200,
    hostHook: /laundromat|laundry room/, hue: "tobacco",
  },
  {
    id: "lodge", name: "Lodge No. 88", short: "The lodge", room: "Lower level, under the trophy case",
    blurb: "Nobody will say what the lodge is for. The ice machine is excellent.",
    buyIn: 300, depthBB: 50, handsPerLevel: 9, anteFrom: null, bots: 4, regulars: 6, difficulty: 0.15, invite: 750,
    hostHook: /\blodge (basement|dinner|meeting|ceremony|picnic)/, hue: "oxblood",
  },
  {
    id: "motel", name: "Route Nine Motor Court", short: "The motel", room: "Room 6, knock twice",
    blurb: "Vacancy since 1974. The pool is lit from below and has never been explained.",
    buyIn: 1000, depthBB: 50, handsPerLevel: 9, anteFrom: null, bots: 4, regulars: 6, difficulty: 0.32, invite: 3000,
    hostHook: /motel/, hue: "neon",
  },
  {
    id: "ferry", name: "MV Constance", short: "The ferry", room: "Car deck, permanently docked",
    blurb: "Decommissioned, still sells tickets. The floor moves a little when nobody is walking.",
    buyIn: 3000, depthBB: 75, handsPerLevel: 10, anteFrom: 4, bots: 5, regulars: 7, difficulty: 0.5, invite: 9000,
    hostHook: /ferry/, hue: "harbor",
  },
  {
    id: "pavilion", name: "Seaside Pavilion", short: "The pavilion", room: "The aquarium room",
    blurb: "Glass on every side. The fish are paid for by a foundation. So, it turns out, are the drinks.",
    buyIn: 10000, depthBB: 100, handsPerLevel: 10, anteFrom: 4, bots: 5, regulars: 7, difficulty: 0.7, invite: 30000,
    hostHook: /pavilion|seaside/, hue: "aqua",
  },
  {
    id: "tower", name: "Meridian Building", short: "The top floor", room: "Forty floors up, above the weather",
    blurb: "The big table. Everything is clean, everything is lit, and the elevator has no button for down.",
    buyIn: 40000, depthBB: 100, handsPerLevel: 11, anteFrom: 3, bots: 5, regulars: 7, difficulty: 0.9, invite: 120000,
    hostHook: /high-stakes|rooftop|royal flush/, hue: "sky",
  },
];
export const venueById = (id) => VENUES.find((v) => v.id === id);
export const venueIndex = (id) => VENUES.findIndex((v) => v.id === id);

/** Winnings in one room before the next one hears about you. */
export const inviteAt = (v) => v.invite;
