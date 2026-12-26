// The poker engine: rules, hand evaluation, the bot brain and the table controller.
//
// createController() runs one table. Subscribe to it for { snapshot, events, handNumber } updates.
// Story mode adds to start(settings):
//   cast         [{ name, traits, quirks, tilt? }]  fixed opponents, seat 1 upward
//   stacks       chips per seat, for resuming a night part-way through
//   handsPlayed  hands already played tonight (sets the blind level)
//   handsPerLevel, difficulty (number 0..1)
export * from "./recovered.js";

export const HUMAN = 0;

export const DEFAULT_SETTINGS = {
  bots: 5,
  archetypes: Array.from({ length: 8 }, () => "mix"),
  startingStack: 10000,
  depthBB: 200,
  blindSpeed: "standard",
  anteFrom: null,
  edgeCases: true,
  difficulty: "normal",
  botSpeed: "normal",
  botsOnly: false,
  seed: null,
  volume: 0.7,
  muted: false,
};
