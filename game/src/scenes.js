import { newRun, play, endTurn, settleLane } from './duel.js';
import { houses } from './cards.js';

// Arrange the draw order for each photograph, then take the moves through
// the regular rules. Gallery sessions never overwrite a campaign.
function position(r,who,life,order,energy) {
  const s=r.sides[who];
  const deck=who?houses[r.stage].deck.split(' '):r.deck.slice();
  for(const id of order) deck.splice(deck.indexOf(id),1);
  s.max=who?houses[r.stage].life:30;
  s.life=life;
  s.energy=energy;
  s.discard=deck.splice(0,5);
  s.deck=deck.concat(order.slice(5).reverse());
  s.hand=order.slice(0,5);
}
export function gallery(shot,seed) {
  if (!['win','table','clash','loss'].includes(shot)) return null;
  const r=newRun(seed,1);
  r.stage=shot==='win'?4:3;
  r.lit=1;
  r.deck.push('phoenix','regent','adder');
  Object.assign(r.stats,{wins:3,lanes:22,rounds:12,bonds:5,played:35,damage:51});
  if (shot==='clash') {
    r.round=6;
    position(r,0,16,['owl','phoenix','spark','cat','koi','adder','tiger'],8);
    position(r,1,12,['flare','cat','fox','coin','vixen','spark'],7);
    play(r,1,0,0);
    play(r,0,0,0);
    play(r,0,0,1);
    play(r,0,0,1);
    play(r,0,0,2);
    endTurn(r);
    play(r,1,0,1);
    play(r,1,0,2);
    r.phase='clash';
    settleLane(r);
    settleLane(r);
    return r;
  }
  r.round=3;
  position(r,0,26,['asp','regent','fox','koi','stag','owl','crane'],8);
  position(r,1,16,['flare','spark','coin','fox','vixen','tiger'],5);
  play(r,1,0,1);
  play(r,0,0,2);
  play(r,0,0,0);
  if (shot==='loss') {r.phase='loss'; r.sides[0].life=0;}
  if (shot==='win') {
    r.phase='win';
    r.sides[1].life=0;
    Object.assign(r.stats,{wins:5,lanes:41,rounds:21,bonds:9,played:64,damage:90});
  }
  return r;
}
