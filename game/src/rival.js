import { cards } from './cards.js';
import { bonded, clash, play, power, random, venom } from './duel.js';

// The search sees the table and the rival's own hand. It values a draw, but
// cannot peek at it. Re-plan after each move, including the opening commitment.
function options(s) {
  const choices = [];
  const seen = new Set();
  s.hand.forEach((id,index) => {
    if (seen.has(id) || cards[id].cost > s.energy) return;
    seen.add(id);
    s.board.forEach((lane,l) => {
      if (lane.length < 2) choices.push({index,l});
    });
  });
  return choices;
}
function evaluate(r, leading) {
  const [you, me] = r.sides;
  if (you.life <= 0) return 1000;
  let value = -you.life*1.12 + me.bank*1.1 + me.ward*(leading ? .7 : .36);
  let shield = me.ward, otherShield = you.ward;
  for (let i=0; i<3; i++) {
    const mine = power(r,1,i);
    const {winner,damage} = clash(r,i);
    if (leading) {
      // Spread power to make the other player cover more than one crossing.
      value += Math.min(mine,7)*.54 + (i===r.lit && mine ? 1.4 : 0);
    } else if (winner === 1) {
      const hit = Math.max(0,damage-otherShield);
      otherShield -= damage-hit;
      value += hit + .32;
    } else if (winner === 0) {
      const hit = Math.max(0,damage-shield);
      shield -= damage-hit;
      value -= hit;
    }
    if (bonded(me.board[i])) value += .22;
    value += venom(r,0,i,r.round+1)*.45;
  }
  // Don't strand a costly hand or leave usable energy unspent.
  const cheapest = Math.min(...me.hand.map(id => cards[id].cost),8);
  return value - .18*me.energy - (cheapest > me.energy ? .09*me.energy : 0);
}
function trial(r,move) {
  const copy = { ...r, stats:{...r.stats}, sides:r.sides.map(s=>({
    ...s, hand:s.hand.slice(), deck:[], discard:[],
    board:s.board.map(a=>a.slice()), poison:s.poison.map(a=>a.slice())
  })) };
  play(copy,1,move.index,move.l);
  if (copy.phase === 'player') copy.phase = 'reply';
  return copy;
}
export function rivalMove(run) {
  const leading = run.phase === 'lead';
  const strength = run.difficulty + run.stage*.16;
  const depth = strength < 1 ? 1 : strength < 2 ? 2 : 3;
  const noise = Math.max(.18,[6.5,3.1,.85][run.difficulty] - run.stage*.25);
  let best = null, high = -Infinity;
  let beam = [{state:run}];
  for (let d=0; d<depth; d++) {
    const candidates = [];
    for (const {state,first} of beam) {
      for (const move of options(state.sides[1])) {
        const sim = trial(state,move);
        const score = evaluate(sim,leading);
        const choice = first || move;
        const adjusted = score + random(run)*noise;
        if (adjusted > high) { best = choice; high = adjusted; }
        if (sim.phase !== 'finish') candidates.push({state:sim,first:choice,score});
      }
    }
    beam = candidates.sort((a,b)=>b.score-a.score).slice(0,4+run.difficulty*2);
  }
  return best;
}
export function rivalTurn(run) {
  if (run.phase !== 'lead' && run.phase !== 'reply') return null;
  const move = rivalMove(run);
  if (move) return play(run,1,move.index,move.l);
  run.phase = run.phase === 'lead' ? 'player' : 'clash';
  return null;
}
