import test from 'node:test';
import assert from 'node:assert/strict';
import { cards, houses } from '../game/src/cards.js';
import { newRun, play, legal, endTurn, trade, draft, power, clash, settleLane, nextRound, finishDuel, venom } from '../game/src/duel.js';
import { rivalTurn } from '../game/src/rival.js';
import { gallery } from '../game/src/scenes.js';

function conservation(run) {
  for(const [i,s] of run.sides.entries()) {
    assert.ok(s.hand.length<=5 && s.energy>=0 && s.energy<=8);
    assert.ok(s.life>=0 && s.life<=s.max);
    assert.ok(s.board.every(stack=>stack.length<=2));
    const inventory=[...s.hand,...s.deck,...s.discard,...s.board.flat()];
    assert.ok(inventory.every(id=>cards[id]));
    const expected=i?houses[run.stage].deck.split(' '):run.deck.slice();
    assert.deepEqual(inventory.sort(),expected.sort());
  }
}

test('same seed and inputs survive a save and restore',()=>{
  const a=newRun('boats',1), b=newRun('boats',1);
  assert.equal(play(a,0,0,0),null);
  assert.deepEqual(rivalTurn(a),rivalTurn(b));
  assert.deepEqual(a,b);
  assert.ok(trade(a,0));
  assert.ok(!trade(a,1));
  play(a,0,0,a.lit);
  endTurn(a);
  const copy=JSON.parse(JSON.stringify(a));
  while(a.phase==='reply'){
    assert.deepEqual(rivalTurn(copy),rivalTurn(a));
    assert.deepEqual(a,copy);
  }
  conservation(copy);
});

test('lane limits, bond, shield, burn and invalid payments',()=>{
  const r=newRun(15,1);
  const [you,rival]=r.sides;
  r.phase='player';
  rival.ward=2;
  you.hand=['fox','spark','coin','crane','pool'];
  play(r,0,0,0);
  assert.equal(you.hand.length,5);
  assert.equal(rival.ward,1);
  play(r,0,0,0);
  assert.equal(rival.ward,0);
  assert.equal(rival.life,rival.max);
  assert.equal(power(r,0,0),9);
  assert.equal(you.energy,2);
  const copy=structuredClone(r);
  assert.equal(play(r,0,0,0),null);
  assert.equal(play(r,0,1,1),null);
  assert.equal(play(r,0,0,3),null);
  assert.deepEqual(r,copy);
});

test('poison lasts two later rounds, energy is banked once, lantern moves',()=>{
  const r=newRun(17,1), [you]=r.sides;
  r.phase='player';
  you.hand=['owl','coil','koi','spark','pool'];
  play(r,0,0,0);
  play(r,0,0,1);
  assert.equal(venom(r,1,1),0);
  for(let n=0;n<3;n++){
    const before=r.lit;
    r.phase='sweep';
    nextRound(r);
    assert.equal(r.lit,(before+1)%3);
    assert.equal(venom(r,1,1),n<2?2:0);
    assert.equal(you.energy,7);
    assert.equal(you.bank,0);
    assert.equal(you.hand.length,5);
  }
});

test('discard reshuffles into an empty draw pile without dropping any cards',()=>{
  const r=newRun('shoal',0), s=r.sides[0];
  s.discard=s.deck.splice(0);
  r.phase='player';
  play(r,0,0,1);
  assert.equal(s.deck.length,10);
  assert.equal(s.hand.length,5);
  assert.deepEqual(s.discard,[]);
  conservation(r);
});

test('a lethal crossing ends the match before the other lanes can strike',()=>{
  const r=newRun('drift',1), [you,rival]=r.sides;
  r.phase='clash';
  r.lit=0;
  you.board[0]=['cat'];
  rival.board[1]=['phoenix'];
  you.life=1;
  rival.life=6;
  assert.equal(clash(r,0).damage,6);
  settleLane(r);
  assert.equal(r.phase,'finish');
  settleLane(r);
  assert.equal(you.life,1);
  finishDuel(r);
  assert.equal(r.rewards.length,3);
  assert.equal(new Set(r.rewards.map(id=>cards[id].suit)).size,3);
  assert.ok(!draft(r,3));
  assert.ok(draft(r,0));
  assert.equal(r.deck.length,17);
  assert.equal(r.sides[0].life,13);
  conservation(r);
});

test('Eclipse adds power only to an occupied lantern lane',()=>{
  const r= newRun('eclipse',2);
  r.stage=4;
  assert.equal(power(r,1,r.lit),0);
  r.sides[1].board[r.lit]=['spark'];
  assert.equal(power(r,1,r.lit),4);
});

test('scripted table and clash views respect deck composition',()=>{
  for (const name of ['table','clash']) conservation(gallery(name,851));
});

test('rivals finish turns and legal campaigns terminate at all three levels',()=>{
  for (const difficulty of [0,1,2]) for (let seed=1;seed<=8;seed++) {
    const r=newRun(seed,difficulty);
    for(let step=0;step<500 && !['loss','win'].includes(r.phase);step++) {
      conservation(r);
      switch(r.phase){
        case 'lead': case 'reply':rivalTurn(r);break;
        case 'player': {
          const lane=[r.lit,(r.lit+1)%3,(r.lit+2)%3].find(l=>r.sides[0].board[l].length<2);
          const i=r.sides[0].hand.findIndex((_,i)=>legal(r,0,i,lane));
          if(i<0) endTurn(r);
          else play(r,0,i,lane);
          break;
        }
        case 'clash':settleLane(r);break;
        case 'sweep':nextRound(r);break;
        case 'finish':finishDuel(r);break;
        case 'reward':draft(r,0);break;
        default:assert.fail(r.phase);
      }
    }
    assert.ok(['win','loss'].includes(r.phase));
    conservation(r);
  }
});
