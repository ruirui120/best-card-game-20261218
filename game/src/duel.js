import { cards, starter, houses } from './cards.js';

// Only the rules advance this stream. Sound, animation and AI search never draw
// from the live deck's random sequence by accident. A save includes its cursor.
function hash(text) {
  let n = 2166136261;
  for (const ch of String(text)) n = Math.imul(n ^ ch.charCodeAt(), 16777619);
  return n >>> 0;
}
export function random(state) {
  state.rng = (Math.imul(1664525, state.rng) + 1013904223) >>> 0;
  return state.rng / 4294967296;
}
function shuffle(state, source) {
  const a = source.slice();
  for (let i = a.length-1; i > 0; i--) {
    const j = Math.floor(random(state)*(i+1));
    [a[i],a[j]] = [a[j],a[i]];
  }
  return a;
}

export const maxLife = 30;
export const recovery = 12;
export function newRun(seed, difficulty) {
  const run = {
    seed, rng: hash(seed), difficulty, stage: 0, deck: starter.slice(),
    stats: { wins:0, rounds:0, played:0, damage:0, bonds:0, lanes:0 }
  };
  startDuel(run, maxLife);
  return run;
}
function duelist(run, deck, life) {
  return {
    deck:shuffle(run,deck), hand:[], discard:[], board:[[],[],[]],
    life, max:life, energy:0, bank:0, ward:0, plays:0,
    poison:[[],[],[]]
  };
}
function startDuel(r, life) {
  const rival = houses[r.stage];
  r.sides = [duelist(r,r.deck,life), duelist(r,rival.deck.split(' '),rival.life+(r.difficulty-1)*3)];
  r.sides[0].max = maxLife;
  r.round = 0;
  r.lit = Math.floor(random(r)*3);
  r.rewards = [];
  beginRound(r);
}
function draw(r, who, count) {
  const s = r.sides[who];
  for (let i = 0; i < count && s.hand.length < 5; i++) {
    if (!s.deck.length) {
      s.deck = shuffle(r, s.discard);
      s.discard = [];
    }
    if (!s.deck.length) break;
    s.hand.push(s.deck.pop());
  }
}
function beginRound(r) {
  r.round++;
  r.stats.rounds++;
  r.phase = 'lead';
  r.traded = false;
  r.resolved = [];
  r.last = null;
  if (r.round > 1) r.lit = (r.lit+1)%3;
  for (const [who,s] of r.sides.entries()) {
    for (const lane of s.board) s.discard.push(...lane.splice(0));
    s.poison = s.poison.map(list => list.filter(p => p.until >= r.round));
    s.energy = Math.min(8, Math.min(6,3+r.round) + (who ? (r.difficulty === 0 || r.round % 2 ? -1 : 0) : 1) + s.bank);
    s.ward = s.bank = s.plays = 0;
    draw(r, who, 5);
  }
}

export function trade(r, index) {
  const s = r.sides[0];
  if (r.phase !== 'player' || r.traded || !s.hand[index]) return false;
  s.discard.push(...s.hand.splice(index,1));
  draw(r,0,1);
  r.traded = true;
  return true;
}
export function bonded(lane) {
  return lane.length === 2 && cards[lane[0]].suit === cards[lane[1]].suit;
}
export function venom(r, who, lane, when = r.round) {
  return r.sides[who].poison[lane].reduce((v,p) => v + (p.from <= when && when <= p.until ? p.amount : 0),0);
}
export function power(r, who, lane) {
  const stack = r.sides[who].board[lane];
  if (!stack.length) return 0;
  let total = bonded(stack) ? 2 : 0;
  for (const [i,id] of stack.entries()) {
    const c = cards[id], e = c.effects;
    total += c.power;
    if (e.lit && lane === r.lit) total += e.lit;
    if (e.lead && i === 0) total += e.lead;
    if (e.solo && stack.length === 1) total += e.solo;
    if (e.pair && stack.length === 2) total += e.pair;
  }
  if (r.stage === 4 && who === 1 && lane === r.lit) total += 2;
  return Math.max(0,total-venom(r,who,lane));
}
function harm(r, who, amount) {
  const target = r.sides[who];
  const blocked = Math.min(target.ward, amount);
  target.ward -= blocked;
  const lost = Math.min(target.life,amount-blocked);
  target.life -= lost;
  if (who === 1) r.stats.damage += lost;
  return {lost, blocked, who};
}

export function legal(r, who, index, lane) {
  const s = r.sides[who];
  const card = cards[s.hand[index]];
  return (who ? ['lead','reply'].includes(r.phase) : r.phase === 'player') &&
    !!card && s.energy >= card.cost && s.board[lane]?.length < 2;
}
export function play(r, who, index, lane) {
  if (!legal(r,who,index,lane)) return null;
  const s = r.sides[who], id = s.hand.splice(index,1)[0];
  const c = cards[id], e = c.effects;
  s.energy -= c.cost;
  const stack = s.board[lane];
  stack.push(id);
  if (!who) {
    r.stats.played++;
    if (bonded(stack)) r.stats.bonds++;
  }
  if (e.ward) s.ward += e.ward;
  if (e.bank) s.bank = Math.min(2, s.bank+e.bank);
  if (e.poison) r.sides[1-who].poison[lane].push({ from:r.round+1, until:r.round+2, amount:e.poison });
  const hit = harm(r,1-who, e.burn || (stack.length === 2 ? e.ambush : 0) || 0);
  const refill = s.plays++ === 0;
  draw(r,who,(refill ? 1 : 0)+(e.draw || 0));
  if (r.phase === 'lead') r.phase = 'player';
  if (!r.sides[1-who].life) r.phase = 'finish';
  r.last = {who, lane, id, hit, bond:bonded(stack)};
  return r.last;
}

// A narrow win is worth 2. Every three points of margin adds one, up to
// four. The roaming lantern adds two. In overtime both sides face rising stakes.
export function clash(r, lane) {
  const diff = power(r,0,lane) - power(r,1,lane);
  const winner = diff === 0 ? -1 : diff > 0 ? 0 : 1;
  const damage = winner < 0 ? 0 : 2+Math.min(2,Math.floor(Math.abs(diff)/3))
    +(lane === r.lit ? 2 : 0)+Math.max(0,r.round-7);
  return { lane, winner, damage };
}
export function endTurn(r) {
  if (r.phase !== 'player') return false;
  r.phase = 'reply';
  r.last = null;
  return true;
}
export function settleLane(r) {
  if (r.phase !== 'clash') return;
  const result = clash(r,r.resolved.length);
  if (result.winner >= 0) {
    result.hit = harm(r,1-result.winner,result.damage);
    if (result.winner === 0) r.stats.lanes++;
  }
  r.resolved.push(result);
  if (r.sides.some(s => s.life === 0)) r.phase = 'finish';
  else if (r.resolved.length === 3) r.phase = 'sweep';
  return result;
}

export function nextRound(r) {
  if (r.phase === 'sweep') beginRound(r);
}
export function finishDuel(r) {
  if (r.phase !== 'finish') return;
  if (!r.sides[0].life) {
    r.phase = 'loss';
  } else if (++r.stats.wins === houses.length) {
    r.phase = 'win';
  } else {
    r.phase = 'reward';
    const pool = shuffle(r,Object.values(cards).filter(c => c.rarity===2 && !r.deck.includes(c.id)));
    const suits = new Set();
    for (const c of pool) {
      if (suits.has(c.suit)) continue;
      suits.add(c.suit);
      r.rewards.push(c.id);
      if (r.rewards.length === 3) break;
    }
  }
}
export function draft(r,index) {
  if (r.phase !== 'reward' || !r.rewards[index]) return false;
  r.deck.push(r.rewards[index]);
  r.stage++;
  startDuel(r,Math.min(maxLife,r.sides[0].life+recovery));
  return true;
}
