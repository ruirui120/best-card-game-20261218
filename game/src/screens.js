import { houses, cards, suits, levels } from './cards.js';
import { maxLife, recovery, bonded, power, venom, clash } from './duel.js';
import { icon, face, describe } from './engraving.js';
import { repeat } from './woodcuts.js';
import { portrait } from './portraits.js';
import { shortcut, toolbar } from './table.js';

const button=(cmd,title,primary=false)=>`<button class="${primary?'lacquer':'plain'}" data-cmd="${cmd}">${title}</button>`;
const choice=(cmd,labels,index)=>`<div class="segments">${labels.map((name,i)=>`<button data-cmd="${cmd}" data-i="${i}" aria-pressed="${i===index}">${name}</button>`).join('')}</div>`;
export function titleScreen(settings,best,save) {
  return `<section class="title splash">
    ${toolbar(settings)}
    <div class="logo"><h1>Emberledger</h1>
    <div class="tagline">Duels on the Lantern River</div></div>
    <div class="fan" aria-hidden="true">
      ${['owl','stag','fox','koi','crane'].map((id,i)=>`<div style="--i:${i-2};z-index:${5-Math.abs(i-2)}"><span>${face(id)}</span></div>`).join('')}
    </div>
    <div class="title-action">
      <div class="buttons">
        ${save?button('continue',icon('play',19)+'Continue',true):''}
        ${button('new','New Run',!save)}
        ${button('help','How to Play')}
      </div>
      <div class="difficulty" role="group" aria-label="Difficulty" title="New run difficulty">${choice('level',levels,settings.difficulty)}</div>
      ${save?`<div class="save-summary">Continue duel ${save.stage+1} · House ${houses[save.stage].house} · ${levels[save.difficulty]}</div>`:''}
    </div>
    <button class="house-link" data-cmd="houses">${icon('crown',23)} Rival Houses</button>
    <div class="record">${icon('trophy',21)} ${best.wins===5?'Champion · '+levels[best.difficulty]:'Best run · '+best.wins+' / 5'}</div>
  </section>`;
}
export function rewardScreen(r,settings) {
  const next=houses[r.stage+1], heal=Math.min(recovery,maxLife-r.sides[0].life);
  return `<section class="draft splash">
    ${toolbar(settings)}
    <div class="eyebrow">House ${houses[r.stage].house} defeated</div>
    <h1>Claim a spirit</h1>
    <p>Choose one rare card for your deck and recover ${heal} life.</p>
    <div class="options">${r.rewards.map((id,i)=>`<button data-cmd="draft" data-i="${i}" aria-label="${i+1}. Add ${describe(id)}"><span class="lift">${face(id)}</span><kbd>${i+1}</kbd></button>`).join('')}</div>
    <div class="destination">${portrait(r.stage+1)}<div><div class="eyebrow">Next duel · House ${next.house}</div><strong>${next.name}</strong></div>
    ${r.stage===3?'<span>The Regent gains +2 power<br>in the lit lane.</span>':''}</div>
  </section>`;
}
function victorySeal() {
  return `<svg viewBox="0 0 430 200" class="seal" aria-hidden="true">
    <g transform="translate(215 106)">
    ${repeat(36,i=>`<path transform="rotate(${10*i})" fill="#ffe08b" opacity=".73" d="M0 -${i%2?86:98}L5 -59H-5Z"/>`)}
    ${repeat(2,j=>`<g transform="scale(${j?1:-1} 1)">
      <path d="M3 72Q119 87 178 -42" fill="none" stroke="#faaf3a" stroke-width="4"/>
      ${repeat(9,i=>`<g transform="translate(${26+i*17} ${71-i*i*1.36}) rotate(${-i*7})"><path d="M0 0Q-13 -20 5 -42Q13 -25 0 0M0 0Q18 22 42 14Q38 2 0 0" fill="url(#brass)"/></g>`)}
      </g>`)}
    <circle r="65" fill="#391720" stroke="url(#brass)" stroke-width="7"/>
    <circle r="56" fill="#aa3319" stroke="#ffc84c" stroke-width="2"/>
    <path fill="url(#brass)" d="M-43 -23L-20 -8L0 -42L20 -8L43 -23L31 18H-31Z M-31 24H31V34H-31Z"/>
    <path d="M0 -25L10 -4L0 12L-10 -4Z" fill="#bb3018"/>
    </g></svg>`;
}
export function ending(r,settings) {
  const win=r.phase==='win';
  const {wins,damage,rounds,played,bonds}=r.stats;
  return `<section class="splash ending ${win?'champion':'defeat'}">
    ${toolbar(settings)}
    ${win?victorySeal():`<div class="vanquisher">${portrait(r.stage)}</div>`}
    <div class="eyebrow">${win?'All five houses defeated':'Defeated by '+houses[r.stage].name} · ${levels[r.difficulty]}</div>
    <h1>${win?'Champion':'Defeat'}</h1>
    <div class="victors">${houses.map((house,i)=>`<span class="${i<wins?'cleared':'uncleared'}" title="${house.name}">${portrait(i)}${i<wins?icon('crown'):''}</span>`).join('')}</div>
    <div class="stats">${[[wins+'/5','Houses'],[rounds,'Rounds'],[played,'Cards'],[bonds,'Bonds'],[damage,'Damage']].map(([n,label])=>`<div><strong>${n}</strong>${label}</div>`).join('')}</div>
    <div class="buttons">${button('again',win?'New Run':'Try Again',true)}${button('title','Title Screen')}</div>
  </section>`;
}
function guide() {
  return `<div class="guide">
    <div class="sample">${face('fox')}<p>Power at top left<br>Energy cost at top right</p></div>
    <div>
      <p><b>Win five duels.</b> Bring the rival to zero life first. Each round they lead with one card. You play as many as you can afford, then they spend their remaining energy.</p>
      <p><b>Play a card.</b> Click it or press <kbd>1–5</kbd>, then click a lane or use <kbd>←</kbd> <kbd>→</kbd> and <kbd>Enter</kbd>. Each side can play two cards per lane. Pair the same suit here for a <b>+2 bond</b>.</p>
      <p><b>End your turn</b> with <kbd>Space</kbd>. Lanes clash left to right. Higher power deals 2 damage, plus 1 per 3 points ahead (up to 4 damage total). Ties do nothing. The lantern adds <b>2 damage</b> to its lane, then moves right. After round 7, damage rises by 1 each round.</p>
      <p><b>Draw to five.</b> Your energy refills to 5, then 6, then 7 (8 with bonuses). Your first play each round draws a replacement. Trade a selected card once a round with <kbd>T</kbd>. Click a lane without selecting to inspect it.</p>
    </div>
    <div class="suit-list">${Object.entries(suits).map(([id,s])=>`<div><b style="color:${s.light}">${icon(id)}${s.name}</b>${s.rule}</div>`).join('')}</div>
    <div class="footer-keys"><kbd>D</kbd> Deck <kbd>Esc</kbd> / <kbd>P</kbd> Pause <kbd>M</kbd> Mute <kbd>H</kbd> Help</div>
  </div>`;
}
function inspect(r,lane) {
  const lit=r.lit===lane;
  const result=clash(r,lane);
  return `<div class="eyebrow">${lit?'Lantern · +2 damage':'Unlit crossing'}${r.stage===4&&lit?' · Eclipse +2 rival power':''}</div>
    <div class="inspection">${[1,0].map(who=>{
      const stack=r.sides[who].board[lane];
      const now=venom(r,who,lane), later=venom(r,who,lane,r.round+1);
      const total=power(r,who,lane);
      const bonus=total+now-stack.reduce((sum,id)=>sum+cards[id].power,0)-(bonded(stack)?2:0);
      return `<div><h3>${who?houses[r.stage].name:'You'} · ${total} power</h3>
        <div class="inspect-cards">${stack.length?stack.map(id=>`<span aria-label="${describe(id)}">${face(id)}</span>`).join(''):'No cards'}</div>
        <p>${bonded(stack)?'Bond +2 &nbsp; ':''}${bonus>0 && total?'Bonus +'+bonus:''}</p>
        <p>${now?'Poison −'+now+' now &nbsp; ':''}${later?'Poison −'+later+' next round':''}</p></div>`;
    }).join('')}</div>
    <p>${result.winner<0?'A tie deals no damage.':`If both sides pass, ${result.winner?'the rival deals':'you deal'} ${result.damage} damage here before shields.`}</p>`;
}
function ledger(r) {
  const s=r.sides[0];
  return `<div class="ledger">
    <div class="eyebrow">Draw pile · ${s.deck.length} &nbsp; / &nbsp; Discard · ${s.discard.length}</div>
    <p>All ${r.deck.length} cards in your deck, grouped by suit.</p>
    <div class="deck-grid">${Object.keys(suits).map(suit=>`<div><b style="color:${suits[suit].light}">${icon(suit)}${suits[suit].name}</b>
      ${r.deck.filter(id=>cards[id].suit===suit).map(id=>`<div class="deck-line">
      <strong>${cards[id].power}</strong> ${cards[id].name}
      <span>${icon('bolt',13)}${cards[id].cost}</span>
      <small>${cards[id].text}</small>
      <em>${s.discard.includes(id)?'Discard':s.hand.includes(id)?'Hand':s.deck.includes(id)?'Draw pile':'In play'}</em>
      </div>`).join('')}</div>`).join('')}</div>
    </div>`;
}
export function panel(type,settings,r,unlocked,lane) {
  let title='', body='';
  switch (type) {
    case 'help':title='How to Play';body=guide();break;
    case 'deck':title='Your Ledger';body=ledger(r);break;
    case 'inspect':title='Lane '+(lane+1);body=inspect(r,lane);break;
    case 'pause':
      title='Paused';
      body=`<div class="menu">${button('close','Resume',true)}${button('help','How to Play')}${button('settings','Settings')}${button('title','Save & Quit')}</div>`;
      break;
    case 'confirm':title='Start a new run?';
      body=`<p>This will replace your saved run.</p><div class="buttons">${button('start','New Run',true)}${button('close','Cancel')}</div>`;break;
    case 'settings':
      title='Settings';
      body=`<div class="settings">
        <label>Sound</label>${choice('audio',['Off','On'],+settings.sound)}
        <label>Animation speed</label>${choice('speed',['Normal','Fast','Instant'],settings.speed)}
        <p>Reduced motion follows your system preference.</p>
        ${button('close','Done',true)}
      </div>`;break;
    case 'houses':
      title='Rival Houses';
      body=`<div class="house-grid">${houses.map((h,i)=>`<div>${i<=unlocked?portrait(i):`<div class="unknown">?</div>`}<b>${h.house}</b><p>${i<=unlocked?h.name:'Undiscovered'}</p></div>`).join('')}</div>
      <p>Defeat each house to claim a spirit, heal up to ${recovery} life and meet your next opponent.</p>`;break;
  }
  return `<div class="shade"><section class="panel panel-${type}" role="dialog" aria-modal="true" aria-label="${title}">
    ${shortcut('close','close','Close')}
    <h2>${title}</h2>${body}</section></div>`;
}
