// Faithful port of myproject58.netlify.app/js engine + simulator (logic unchanged, comments trimmed).
const LAB_RULES = Object.freeze({ decks: 6, dealerHitsSoft17: false, blackjackPays: 1.5, doubleAnyTwo: true,
  das: true, maxHands: 4, resplitAces: false, hitSplitAces: false, surrender: false, penetration: 0.75 });
const shoeSize = (r) => r.decks * 52;
const cutCardRemaining = (r) => Math.round(shoeSize(r) * (1 - r.penetration));
const needsReshuffle = (rem, r) => rem < cutCardRemaining(r);

function hiLoTag(rank) {
  if (['2','3','4','5','6'].includes(rank)) return 1;
  if (['7','8','9'].includes(rank)) return 0;
  if (['10','J','Q','K','A'].includes(rank)) return -1;
  throw new Error('rank ' + rank);
}
function addToCount(running, cards) { let c = running; for (const k of cards) c += hiLoTag(k.rank); return c; }
const trueCount = (run, rem) => rem <= 0 ? 0 : (run * 52) / rem;
const flooredTrueCount = (run, rem) => rem <= 0 ? 0 : Math.floor((run * 52) / rem);

const TABLE_LIMITS = { minBet: 1, maxBet: 500 };
function hiLoBet(tc) { if (tc >= 5) return 8; if (tc === 4) return 6; if (tc === 3) return 4; if (tc === 2) return 2; return 1; }
const MARTINGALE_START = Object.freeze({ units: 1, hitTableMax: false });
function martingaleAfterRound(b, net, bet) {
  if (net > 0) return MARTINGALE_START;
  if (net === 0) return { units: bet, hitTableMax: false };
  if (2 * bet > TABLE_LIMITS.maxBet) return { units: 1, hitTableMax: true };
  return { units: 2 * bet, hitTableMax: false };
}
const unchanged = (b) => b;
const BETTING_SYSTEMS = {
  flat: { label: 'Flat (1 unit)', initialState: {}, nextBet: () => 1, afterRound: unchanged },
  martingale: { label: 'Martingale', initialState: MARTINGALE_START, nextBet: (b) => b.units, afterRound: martingaleAfterRound },
  'hilo-ramp': { label: 'Hi-Lo ramp 1–8', initialState: {}, nextBet: (b, ctx) => hiLoBet(ctx.tcFloor), afterRound: unchanged },
};

const TEN = ['10','J','Q','K'];
function rankValue(rank) { if (rank === 'A') return 11; if (TEN.includes(rank)) return 10; return Number(rank); }
const chartRank = (rank) => TEN.includes(rank) ? '10' : rank;
function handTotal(cards) {
  let total = 0, aces = 0;
  for (const c of cards) { total += rankValue(c.rank); if (c.rank === 'A') aces++; }
  while (total > 21 && aces > 0) { total -= 10; aces--; }
  return { total, soft: aces > 0 };
}
const isBust = (cards) => handTotal(cards).total > 21;
const isBlackjack = (cards, fromSplit = false) => !fromSplit && cards.length === 2 && handTotal(cards).total === 21;
const isPair = (cards) => cards.length === 2 && rankValue(cards[0].rank) === rankValue(cards[1].rank);
function dealerShouldHit(cards, rules) { const { total, soft } = handTotal(cards); if (total < 17) return true; return total === 17 && soft && rules.dealerHitsSoft17; }

const UP = ['2','3','4','5','6','7','8','9','10','A'];
const r = (s) => s.trim().split(/\s+/);
const HARD = { 4: r('H H H H H H H H H H'), 5: r('H H H H H H H H H H'), 6: r('H H H H H H H H H H'), 7: r('H H H H H H H H H H'),
  8: r('H H H H H H H H H H'), 9: r('H D D D D H H H H H'), 10: r('D D D D D D D D H H'), 11: r('D D D D D D D D D H'),
  12: r('H H S S S H H H H H'), 13: r('S S S S S H H H H H'), 14: r('S S S S S H H H H H'), 15: r('S S S S S H H H H H'),
  16: r('S S S S S H H H H H'), 17: r('S S S S S S S S S S'), 18: r('S S S S S S S S S S'), 19: r('S S S S S S S S S S'),
  20: r('S S S S S S S S S S'), 21: r('S S S S S S S S S S') };
const SOFT = { 12: r('H H H H H H H H H H'), 13: r('H H H D D H H H H H'), 14: r('H H H D D H H H H H'), 15: r('H H D D D H H H H H'),
  16: r('H H D D D H H H H H'), 17: r('H D D D D H H H H H'), 18: r('S Ds Ds Ds Ds S S H H H'), 19: r('S S S S S S S S S S'),
  20: r('S S S S S S S S S S'), 21: r('S S S S S S S S S S') };
const PAIRS = { '2': r('P P P P P P H H H H'), '3': r('P P P P P P H H H H'), '4': r('H H H P P H H H H H'), '5': r('D D D D D D D D H H'),
  '6': r('P P P P P H H H H H'), '7': r('P P P P P P H H H H'), '8': r('P P P P P P P P P P'), '9': r('P P P P P S P P S S'),
  '10': r('S S S S S S S S S S'), 'A': r('P P P P P P P P P P') };
function lookupStrategy(pc, up, { ignorePair = false } = {}) {
  const col = UP.indexOf(chartRank(up));
  if (!ignorePair && pc.length === 2 && isPair(pc)) { const row = chartRank(pc[0].rank); return { code: PAIRS[row][col] }; }
  const { total, soft } = handTotal(pc);
  return { code: (soft ? SOFT : HARD)[total][col] };
}
function codeToAction(code, legal) {
  switch (code) { case 'H': return 'hit'; case 'S': return 'stand';
    case 'D': return legal.includes('double') ? 'double' : 'hit';
    case 'Ds': return legal.includes('double') ? 'double' : 'stand'; }
  throw new Error(code);
}
function basicStrategy(pc, up, rules, legal) {
  const first = lookupStrategy(pc, up);
  if (first.code !== 'P') return codeToAction(first.code, legal);
  if (legal.includes('split')) return 'split';
  return codeToAction(lookupStrategy(pc, up, { ignorePair: true }).code, legal);
}
const mimicDealer = (pc, up, rules) => dealerShouldHit(pc, rules) ? 'hit' : 'stand';
const PLAY_STRATEGIES = { basic: { label: 'Basic strategy', decide: basicStrategy }, 'mimic-dealer': { label: 'Mimic the dealer', decide: mimicDealer } };

// round.js
const CARDS_NEEDED = { hit: 1, double: 1, split: 0, stand: 0, surrender: 0 };
const ACTION_ORDER = ['hit','stand','double','split','surrender'];
const newHand = (cards, bet, { fromSplit = false, splitAces = false } = {}) => ({ cards, bet, doubled: false, fromSplit, splitAces, surrendered: false, done: false, result: null, net: null });
function freeBankroll(s) { let t = 0; for (const h of s.hands) t += h.bet; return s.bankroll - t; }
function replaceHand(hands, i, h) { const c = hands.slice(); c[i] = h; return c; }
const createGame = (rules = LAB_RULES, bankroll = 1000) => ({ rules, phase: 'BETTING', bankroll, runningCount: 0, hands: [], activeHand: 0, dealer: { cards: [], holeRevealed: false }, roundBet: null, roundNet: null, roundsPlayed: 0 });
function startRound(state, bet, cards) {
  if (!(bet > 0) || bet > state.bankroll) throw new Error('bad bet');
  const pc = [cards[0], cards[2]], dc = [cards[1], cards[3]];
  const dealt = { ...state, phase: 'PLAYER_TURN', runningCount: addToCount(state.runningCount, [cards[0], cards[1], cards[2]]), hands: [newHand(pc, bet)], activeHand: 0, dealer: { cards: dc, holeRevealed: false }, roundBet: bet, roundNet: null };
  if (isBlackjack(dc) || isBlackjack(pc)) return settle(revealHole(dealt));
  return dealt;
}
const playerNeedsCard = (s) => s.phase === 'PLAYER_TURN' && s.hands[s.activeHand].cards.length === 1;
function legalActions(s) {
  if (s.phase !== 'PLAYER_TURN' || playerNeedsCard(s)) return [];
  const { rules } = s; const h = s.hands[s.activeHand]; const two = h.cards.length === 2;
  const afford = freeBankroll(s) >= h.bet; const legal = ['hit','stand'];
  const { total, soft } = handTotal(h.cards);
  const dOk = rules.doubleAnyTwo || (!soft && (total === 10 || total === 11));
  if (two && dOk && (!h.fromSplit || rules.das) && afford) legal.push('double');
  if (two && isPair(h.cards) && s.hands.length < rules.maxHands && afford) legal.push('split');
  if (rules.surrender && two && s.hands.length === 1 && !h.fromSplit) legal.push('surrender');
  return ACTION_ORDER.filter((a) => legal.includes(a));
}
function actOnHands(hands, i, action, cards) {
  const h = hands[i];
  switch (action) {
    case 'hit': { const nc = [...h.cards, cards[0]]; return replaceHand(hands, i, { ...h, cards: nc, done: handTotal(nc).total >= 21 }); }
    case 'stand': return replaceHand(hands, i, { ...h, done: true });
    case 'double': return replaceHand(hands, i, { ...h, bet: h.bet * 2, doubled: true, cards: [...h.cards, cards[0]], done: true });
    case 'split': { const [a, b] = h.cards; const o = { fromSplit: true, splitAces: a.rank === 'A' }; const c = hands.slice(); c.splice(i, 1, newHand([a], h.bet, o), newHand([b], h.bet, o)); return c; }
    case 'surrender': return replaceHand(hands, i, { ...h, surrendered: true, done: true });
  }
  throw new Error(action);
}
function applyAction(s, action, cards = []) {
  if (!legalActions(s).includes(action)) throw new Error('illegal ' + action);
  return advance({ ...s, hands: actOnHands(s.hands, s.activeHand, action, cards), runningCount: addToCount(s.runningCount, cards) });
}
function applyPlayerCard(s, card) {
  const h = s.hands[s.activeHand]; const cards = [...h.cards, card];
  const done = (h.splitAces && !s.rules.hitSplitAces) || handTotal(cards).total === 21;
  return advance({ ...s, hands: replaceHand(s.hands, s.activeHand, { ...h, cards, done }), runningCount: addToCount(s.runningCount, [card]) });
}
function advance(s) {
  for (let i = s.activeHand; i < s.hands.length; i++) if (!s.hands[i].done) return i === s.activeHand ? s : { ...s, activeHand: i };
  const rev = revealHole(s);
  const nothing = s.hands.every((h) => h.surrendered || isBust(h.cards));
  return nothing ? settle(rev) : { ...rev, phase: 'DEALER_TURN' };
}
function revealHole(s) { if (s.dealer.holeRevealed) return s; return { ...s, dealer: { ...s.dealer, holeRevealed: true }, runningCount: addToCount(s.runningCount, [s.dealer.cards[1]]) }; }
const dealerNeedsCard = (s) => s.phase === 'DEALER_TURN' && dealerShouldHit(s.dealer.cards, s.rules);
const applyDealerCard = (s, card) => ({ ...s, dealer: { ...s.dealer, cards: [...s.dealer.cards, card] }, runningCount: addToCount(s.runningCount, [card]) });
function settleHand(h, dc, rules) {
  const { bet } = h; if (h.surrendered) return { net: -bet / 2 };
  const p = handTotal(h.cards).total; if (p > 21) return { net: -bet };
  const pn = isBlackjack(h.cards, h.fromSplit), dn = isBlackjack(dc);
  if (pn && dn) return { net: 0 }; if (pn) return { net: bet * rules.blackjackPays }; if (dn) return { net: -bet };
  const d = handTotal(dc).total; if (d > 21 || p > d) return { net: bet }; if (p < d) return { net: -bet }; return { net: 0 };
}
function settle(s) {
  let rn = 0; const hands = s.hands.map((h) => { const { net } = settleHand(h, s.dealer.cards, s.rules); rn += net; return { ...h, done: true, net }; });
  return { ...s, phase: 'ROUND_OVER', hands, roundNet: rn, bankroll: s.bankroll + rn, roundsPlayed: s.roundsPlayed + 1 };
}
const settleRound = (s) => settle(s);
const resetCount = (s) => ({ ...s, runningCount: 0 });

// cards
const RANKS = ['A','2','3','4','5','6','7','8','9','10','J','Q','K'], SUITS = ['S','D','C','H'];
function buildShoe(n) { const c = []; for (let d = 0; d < n; d++) for (const s of SUITS) for (const rk of RANKS) c.push({ rank: rk, suit: s }); return c; }
function mulberry32(seed) { let a = seed >>> 0; return function () { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function shuffleInPlace(arr, rng) { for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; }
function createLocalShoe({ deckCount = 6, seed = 1 } = {}) {
  const rng = mulberry32(seed); let cards = [], next = 0;
  return { shuffle() { cards = shuffleInPlace(buildShoe(deckCount), rng); next = 0; },
    draw(n) { if (n > cards.length - next) throw new Error('empty'); const d = cards.slice(next, next + n); next += n; return d; },
    remaining() { return cards.length - next; } };
}

// simulator.js
const Z95 = 1.96;
function playRound(state, shoe, decide, bet) {
  let cur = startRound(state, bet, shoe.draw(4));
  while (cur.phase === 'PLAYER_TURN') {
    if (playerNeedsCard(cur)) { cur = applyPlayerCard(cur, shoe.draw(1)[0]); continue; }
    const hand = cur.hands[cur.activeHand]; const legal = legalActions(cur);
    const action = decide(hand.cards, cur.dealer.cards[0].rank, cur.rules, legal, {});
    cur = applyAction(cur, action, shoe.draw(CARDS_NEEDED[action]));
  }
  while (dealerNeedsCard(cur)) cur = applyDealerCard(cur, shoe.draw(1)[0]);
  if (cur.phase === 'DEALER_TURN') cur = settleRound(cur);
  return cur;
}
function sampleVariance(sum, sq, n) { if (n < 2) return 0; const m = sum / n; return Math.max(0, (sq - n * m * m) / (n - 1)); }
function ratioMargin(acc, R) { const n = acc.hands; const s = acc.netSq - 2 * R * acc.netTimesBet + R * R * acc.betSq; const sd = Math.sqrt(Math.max(0, s) / (n - 1)); return (Z95 * sd) / ((acc.totalInitialBet / n) * Math.sqrt(n)); }
function createSimulation({ rules = LAB_RULES, play = 'basic', betting = 'flat', seed = 42, startingBankroll = 1000, sessionRounds = 1000 } = {}) {
  const { decide } = PLAY_STRATEGIES[play]; const sys = BETTING_SYSTEMS[betting];
  const shoe = createLocalShoe({ deckCount: rules.decks, seed }); shoe.shuffle();
  let state = createGame(rules, startingBankroll); let bState = sys.initialState;
  const acc = { hands: 0, net: 0, netSq: 0, totalInitialBet: 0, betSq: 0, netTimesBet: 0, totalWagered: 0, wins: 0, losses: 0, pushes: 0, blackjacks: 0, tableMaxHits: 0, cumulative: 0, peak: 0, maxDrawdown: 0 };
  const sessions = { count: 0, ruined: 0, netSum: 0, worst: Infinity, rounds: 0, net: 0 };
  let last = {};
  function endSession(ruined) { sessions.count++; if (ruined) sessions.ruined++; sessions.netSum += sessions.net; if (sessions.net < sessions.worst) sessions.worst = sessions.net; sessions.rounds = 0; sessions.net = 0; state = { ...state, bankroll: startingBankroll }; bState = sys.initialState; }
  function step() {
    if (needsReshuffle(shoe.remaining(), rules)) { shoe.shuffle(); state = resetCount(state); }
    if (sessions.rounds >= sessionRounds) endSession(false);
    const tcFloor = flooredTrueCount(state.runningCount, shoe.remaining());
    let bet = sys.nextBet(bState, { tcFloor });
    if (state.bankroll < bet) { endSession(true); bet = sys.nextBet(bState, { tcFloor }); }
    state = playRound(state, shoe, decide, bet);
    const net = state.roundNet;
    acc.hands++; acc.net += net; acc.netSq += net * net; acc.totalInitialBet += bet; acc.betSq += bet * bet; acc.netTimesBet += net * bet;
    for (const h of state.hands) acc.totalWagered += h.bet;
    if (net > 0) acc.wins++; else if (net < 0) acc.losses++; else acc.pushes++;
    if (isBlackjack(state.hands[0].cards, state.hands[0].fromSplit)) acc.blackjacks++;
    acc.cumulative += net; if (acc.cumulative > acc.peak) acc.peak = acc.cumulative; if (acc.peak - acc.cumulative > acc.maxDrawdown) acc.maxDrawdown = acc.peak - acc.cumulative;
    sessions.rounds++; sessions.net += net;
    bState = sys.afterRound(bState, net, bet); if (bState.hitTableMax) acc.tableMaxHits++;
    last = { bet, net }; return net;
  }
  function summary() {
    const n = acc.hands; const partial = sessions.rounds > 0;
    const sc = sessions.count + (partial ? 1 : 0); const sns = sessions.netSum + (partial ? sessions.net : 0);
    const worst = partial ? Math.min(sessions.worst, sessions.net) : sessions.worst;
    const evPerInitialBet = acc.net / acc.totalInitialBet;
    return { play, betting, hands: n, net: acc.net, avgInitialBet: acc.totalInitialBet / n, evPerHand: acc.net / n,
      sdPerHand: Math.sqrt(sampleVariance(acc.net, acc.netSq, n)), evPerInitialBet, margin95PerInitialBet: ratioMargin(acc, evPerInitialBet),
      winPct: acc.wins / n, lossPct: acc.losses / n, pushPct: acc.pushes / n, blackjackPct: acc.blackjacks / n,
      maxDrawdown: acc.maxDrawdown, tableMaxHits: acc.tableMaxHits, sessions: sc, ruinedSessions: sessions.ruined,
      avgSessionNet: sns / sc, worstSessionNet: worst };
  }
  return { step, summary, lastRound: () => last };
}

const configs = [
  ['basic', 'flat'], ['mimic-dealer', 'flat'], ['basic', 'hilo-ramp'], ['basic', 'martingale'],
];
const HANDS = Number(process.argv[2] || 1_000_000);
const SEED = 12345; // the app's default seed
const out = {};
for (const [play, betting] of configs) {
  const sim = createSimulation({ play, betting, seed: SEED });
  for (let i = 0; i < HANDS; i++) sim.step();
  out[`${play}+${betting}`] = sim.summary();
}
console.log(JSON.stringify(out, null, 1));
