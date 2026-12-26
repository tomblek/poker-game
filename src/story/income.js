// Money that arrives without explanation. It builds up while the game is closed, until the mailbox is full.
export const STREAMS = [
  { id: "meridian", name: "Tulsa & Meridian Pneumatic Co.", note: "A minority interest, inherited. The majority has never written back.", rate: 2, cost: 150 },
  { id: "celery", name: "Eleven vending machines", note: "They sell one flavor, which is celery. Nobody has seen anyone buy it.", rate: 6, cost: 500 },
  { id: "hold", name: "A piece of hold music", note: "Royalties. It plays on a line that has been on hold since 1981.", rate: 20, cost: 2200 },
  { id: "lighthouse", name: "Timeshare, inland lighthouse", note: "You own the third week of February. Ships are not expected.", rate: 70, cost: 9000 },
  { id: "garage", name: "Level 2½ of a parking garage", note: "The elevator doesn't stop there. The cars are paid up through 2060.", rate: 230, cost: 34000 },
  { id: "bell", name: "Half a patent on a silent bell", note: "It has no clapper. Demand is steady.", rate: 750, cost: 125000 },
];
export const MAILBOXES = [
  { name: "Dented mailbox", hours: 4, cost: 0 },
  { name: "Mailbox with a flag", hours: 8, cost: 1500 },
  { name: "P.O. box in another county", hours: 16, cost: 15000 },
  { name: "Your own pneumatic tube", hours: 24, cost: 80000 },
];
const GROWTH = 1.75;

const MEMOS = [
  "Re: the Duluth tubes, final settlement",
  "Refund, unused portion of a Tuesday",
  "Per our silence of the 14th",
  "Witness fee. You know what you saw",
  "Royalty, use of your cough in a radio play",
  "Overpayment, bridge toll, bridge since removed",
  "For continued discretion regarding the owl",
  "Your share of the fog",
  "Class action, people who own that lamp",
  "Correction to the previous correction",
  "Dividend, Lake (unnamed)",
  "Return of deposit on a door",
  "Please do not cash near a window",
  "Payable to whoever opens the envelope",
  "Interest on an interest",
  "Compensation, minor eclipse",
  "For services rendered by someone with your name",
  "Clerical. Do not reply. Do not be home",
  "Residuals, Channel 4 test pattern",
  "Rent, one (1) echo, Ohio",
  "In lieu of an explanation",
  "Prize, second place, contest not named",
  "Reimbursement, long-distance call you didn't make",
  "Check your pocket",
];

export const levelOf = (s, id) => s.streams[id] ?? 0;
export const costOf = (s, st) => {
  const l = levelOf(s, st.id);
  const raw = st.cost * GROWTH ** (st.id === "meridian" ? l - 1 : l);
  const step = 10 ** Math.max(0, Math.floor(Math.log10(raw)) - 1);
  return Math.round(raw / step) * step;
};
export const ratePerMinute = (s) => STREAMS.reduce((a, st) => a + st.rate * levelOf(s, st.id), 0);
export const mailboxOf = (s) => MAILBOXES[s.mailbox ?? 0];
export function mailWaiting(s, now = Date.now()) {
  const mins = Math.max(0, (now - s.mailAt) / 60000);
  const cap = mailboxOf(s).hours * 60;
  return { amount: Math.floor(Math.min(mins, cap) * ratePerMinute(s)), full: mins >= cap, part: Math.min(1, mins / cap) };
}
/** The check on top of the pile. */
export function nextCheck(s) {
  const owned = STREAMS.filter((x) => levelOf(s, x.id) > 0);
  return { memo: MEMOS[(s.checks ?? 0) % MEMOS.length], from: owned[(s.checks ?? 0) % owned.length].name, number: 40117 + (s.checks ?? 0) * 3 };
}
