import { cards, houses } from './cards.js';
import { power, play, bonded, venom, clash, legal, settleLane } from './duel.js';
import { icon, face, cardBack, describe } from './engraving.js';
import { portrait } from './portraits.js';
import { repeat } from './woodcuts.js';

const roman = ['I','II','III'];
export const shortcut = (cmd, glyph, title) => `<button class="coin-button" data-cmd="${cmd}" title="${title}" aria-label="${title}">${icon(glyph,21)}</button>`;
export function toolbar(settings,inGame=false) {
  return `<nav class="tools">${inGame?shortcut('help','book','How to play (H)'):''}
    ${shortcut('sound',settings.sound?'music':'muted',settings.sound?'Mute (M)':'Sound on (M)')}
    ${inGame?shortcut('pause','pause','Pause (P)'):shortcut('settings','settings','Settings')}</nav>`;
}
function playerPanel(r,who) {
  const s=r.sides[who], rival=houses[r.stage];
  const name=who?rival.name:'You';
  const energy = Math.max(who?5:7,s.energy);
  return `<section class="duelist ${who?'foe':'me'}" aria-label="${name}, ${s.life} life, ${s.energy} energy">
    ${who?`<div class="duel-count" title="House ${rival.house}">DUEL ${r.stage+1} / 5</div>`:''}
    <div class="portrait-holder">${portrait(who?r.stage:-1)}
    ${s.ward?`<div class="ward" title="Shield for this round">${icon('shield')}${s.ward}</div>`:''}</div>
    <div class="player-name">${name}</div>
    <div class="health">${icon('heart',27)}<b>${s.life}</b><span>/ ${s.max}</span></div>
    <div class="life-bar"><span style="width:${s.life/s.max*100}%"></span></div>
    <div class="power" title="Energy remaining">${icon('bolt',20)}<b>${s.energy}</b>
      ${repeat(energy,i=>`<i class="${i<s.energy?'on':''}"></i>`)}
    </div>
    ${s.bank?`<div class="bank">+${s.bank} next round</div>`:''}
  </section>`;
}
function row(r,lane,who,preview) {
  const stack = r.sides[who].board[lane];
  const total=power(r,who,lane);
  const next=venom(r,who,lane,r.round+1), now=venom(r,who,lane);
  const change=!who && preview && power(preview,0,lane)-total;
  const paired=!!preview && !who && bonded(preview.sides[who].board[lane]);
  const score=change ? power(preview,0,lane):total;
  return `<div class="lane-row side${who}">
    <div class="score ${score?'':'empty'} ${change?'predict':''}"><b>${score}</b>
    ${bonded(stack)||paired?`<span class="bond" title="Suit bond adds 2 power">${icon('bond',20)}</span>`:''}
    ${now||next?`<span class="venom" title="Poison subtracts ${now} now and ${next} next round">${icon('thorn',14)}${now?'−'+now:'−'+next+'›'}</span>`:''}</div>
    <div class="stack count${stack.length}">
      ${stack.length?stack.map((id,i)=>`<span class="played" title="${describe(id)}">${face(id,true)}</span>`).join(''):
        `<span class="vacant">${preview&&!who?'+':'✦'}</span>`}
    </div>
    ${change?`<span class="bonus">+${change}</span>`:''}
  </div>`;
}
// Predict the selected crossing against the cards visible now. Apply earlier
// lanes to the copy, so a shield cannot block the same damage twice.
function forecast(preview,lane) {
  if (preview.phase==='finish') return 'Lethal';
  preview.phase='clash';
  while(preview.resolved.length<=lane) {
    const result=settleLane(preview);
    if(result.lane===lane) {
      if(!result.hit) return 'Tie';
      if(!result.hit.lost) return 'Blocked';
      return (result.winner===0?'Deal ':'Take ')+result.hit.lost;
    }
    if(preview.phase==='finish') return 'Too late';
  }
}
function crossing(r,lane,ui) {
  const lit=lane===r.lit;
  const selected=ui.card>=0;
  let preview;
  if (selected && legal(r,0,ui.card,lane)) {
    preview=structuredClone(r);
    play(preview,0,ui.card,lane);
  }
  const resolved=r.resolved[lane];
  const result=clash(preview||r,lane);
  const outcome=preview?forecast(preview,lane):result.winner===-1?'Tie':result.winner===0?`Deal ${result.damage}`:`Take ${result.damage}`;
  return `<button data-cmd="lane" data-i="${lane}" class="lane ${lit?'lit':''} ${preview?'target':''} ${lane===ui.lane?(selected?'aim':'cursor'):''} ${resolved?'done won'+resolved.winner:''}"
    aria-label="Lane ${lane+1}${lit?', lantern, plus two damage':''}. Rival ${power(r,1,lane)}, you ${power(r,0,lane)}${preview?', becomes '+power(preview,0,lane):''}. ${outcome}.">
    ${row(r,lane,1,preview)}
    <div class="divide"><span>${lit?icon('lantern',23)+' +2':roman[lane]}</span></div>
    ${row(r,lane,0,preview)}
    ${resolved?`<span class="result">${resolved.winner===-1?'Tie':resolved.winner===0?'Won':'Lost'}</span>`:''}
    ${preview?`<span class="forecast" title="This lane if the rival passes">${outcome}</span>`:''}
  </button>`;
}
function opponentHand(foe) {
  const n=foe.hand.length;
  return `<div class="rival-hand" aria-label="Rival hand, ${n} cards">
    ${repeat(n,i=>`<div style="--i:${i-(n-1)/2}">${cardBack()}</div>`)}
    <span class="hand-count" title="${n} cards in the rival hand">${n}</span>
  </div>`;
}
function hand(r,ui) {
  const s=r.sides[0];
  return `<div class="hand" aria-label="Your hand">${s.hand.map((id,i)=>{
    const x = i - (s.hand.length-1)/2;
    return `<button class="palm ${ui.card===i?'picked':''} ${r.phase==='player'&&cards[id].cost>s.energy?'costly':''}"
       style="--i:${x};--z:${i}" data-cmd="select" data-i="${i}" aria-pressed="${ui.card===i}" aria-label="${i+1}. ${describe(id)}">
       <span class="lift">${face(id)}</span><kbd>${i+1}</kbd></button>`;
  }).join('')}</div>`;
}
function piles(s) {
  return `<button class="piles" data-cmd="deck" aria-label="Inspect your deck and discard pile (D)">
    <div class="pile"><span>${cardBack()}<b>${s.deck.length}</b></span>Deck</div>
    <div class="pile waste"><span>${s.discard.length?face(s.discard.at(-1)):''}<b>${s.discard.length}</b></span>Discard</div>
  </button>`;
}
export function prompt(r,ui) {
  const s=r.sides[0];
  if (ui.message) return ui.message;
  if (r.phase==='lead') return houses[r.stage].name+' makes the opening play';
  if (r.phase==='reply') return houses[r.stage].name+' answers your play';
  if (r.phase==='clash'||r.phase==='sweep'||r.phase==='finish') return 'Lantern clash';
  if (ui.card>=0) {
    const c=cards[s.hand[ui.card]];
    return c.cost>s.energy?'Not enough energy'+(r.traded?'':' · Trade this card for a new one'):`${c.name}  ·  Choose a lane`;
  }
  if (!s.hand.some(id=>cards[id].cost<=s.energy)) return 'No affordable plays  ·  End your turn';
  if (r.stage===4) return 'Eclipse rule  ·  The Regent gets +2 power in the lit lane';
  if (r.round===1&&r.stage===0) return 'Select a card, then choose a lane';
  return 'Choose a card to play';
}
export function tableScreen(r,ui,settings) {
  const active=r.phase==='player';
  return `<div class="board">
    ${toolbar(settings,true)}
    <div class="brand">Emberledger</div>
    <div class="round"><span>Round</span> ${r.round}</div>
    ${playerPanel(r,1)}${playerPanel(r,0)}
    ${opponentHand(r.sides[1])}
    <section class="crossings" aria-label="River crossings">${repeat(3,i=>crossing(r,i,ui))}</section>
    <div class="hint"><span>${prompt(r,ui)}</span></div>
    ${hand(r,ui)}
    <div class="rail">
      ${piles(r.sides[0])}
      <div class="turn">${active?'Your turn':r.phase==='lead'||r.phase==='reply'?'Rival turn':'Clash'}</div>
      <button class="lacquer end" data-cmd="end" ${active?'':'disabled'}>End Turn ${icon('next')}</button>
      <div class="key-label">Space</div>
      <button class="trade" data-cmd="trade" ${!active||r.traded?'disabled':''} title="Select a card to swap. Once per round (T)">${icon('exchange',17)} ${r.traded?'Traded':'Trade card'}</button>
    </div>
  </div>`;
}
