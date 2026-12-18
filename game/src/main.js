import { newRun, play, legal, trade, endTurn, settleLane, nextRound, finishDuel, draft } from './duel.js';
import { rivalTurn } from './rival.js';
import { cards, houses } from './cards.js';
import { profile, saveSettings, checkpoint } from './ledger.js';
import { titleScreen, ending, rewardScreen, panel } from './screens.js';
import { tableScreen, prompt } from './table.js';
import { makePlates, face, icon, describe } from './engraving.js';
import { scenery } from './river.js';
import { land, deal, origin, lanternClash, embers, celebrate, pace, clearEffects } from './effects.js';
import { listen, sound } from './sound.js';
import { gallery } from './scenes.js';

const query = new URLSearchParams(location.search);
const shot = ['title','table','clash','win','loss'].includes(query.get('shot')) ? query.get('shot') : null;
const user = profile(!!shot);
const settings = user.settings;
const stage=document.querySelector('#stage'), game=document.querySelector('#game');
const modal=document.querySelector('#modal'), live=document.querySelector('#live');
const ui={card:-1,lane:1,message:''};
const dialogs=[];
let run=gallery(shot,query.get('seed')??'851'), timer, backdrop, keyboard=false, started=false;
let frozen=!!shot;

function fit() {
  stage.style.setProperty('--scale',Math.min(innerWidth/1280,innerHeight/720));
}
function scene() {
  if (!run) return 'title';
  return ['reward','win','loss'].includes(run.phase)?run.phase:'duel';
}
function announce(message) {
  live.textContent=message;
}
function unpick() {
  ui.card=-1;
  ui.message='';
}
function drawScreen() {
  const mode=scene();
  const playing=mode==='duel';
  if (backdrop!==playing) {
    document.querySelector('#river').innerHTML=scenery(playing);
    backdrop=playing;
  }
  stage.classList.toggle('still',frozen);
  switch(mode) {
    case 'title':game.innerHTML=titleScreen(settings,user.best,user.save);break;
    case 'reward':game.innerHTML=rewardScreen(run,settings);break;
    case 'win':case 'loss':game.innerHTML=ending(run,settings);break;
    default:game.innerHTML=tableScreen(run,ui,settings);
  }
  announce(playing?prompt(run,ui):game.querySelector('h1').textContent);
  if (mode==='win' && frozen) celebrate(true);
  if (frozen && run?.phase==='clash') lanternClash(run.resolved.at(-1),true);
}
function updateDialog() {
  clearTimeout(timer);
  const type=dialogs.at(-1);
  game.inert=!!type;
  modal.innerHTML=type?panel(type,settings,run,user.unlocked,ui.lane):'';
  if(type) {
    const first=modal.querySelector('.menu button, .buttons button, [aria-pressed=true]') || modal.querySelector('button');
    first.focus({preventScroll:true});
  } else schedule();
}
function open(type) {
  dialogs.push(type);
  updateDialog();
}
function close() {
  dialogs.pop();
  updateDialog();
}
function schedule() {
  clearTimeout(timer);
  if (!run || dialogs.length || frozen) return;
  const delay={lead:620, reply:610, clash:760, sweep:710, finish:990}[run.phase];
  if (delay) timer=setTimeout(advance,Math.ceil(delay*[1,.5,.065][settings.speed]));
}
function redraw() {
  if(run && !shot) checkpoint(user,run);
  drawScreen();
  schedule();
}
function start(difficulty=settings.difficulty) {
  clearEffects();
  dialogs.length=0;
  modal.replaceChildren();
  game.inert=false;
  unpick();
  const seed=query.get('seed') ?? String(crypto.getRandomValues(new Uint32Array(1))[0]);
  run=newRun(seed,difficulty);
  newHand();
}
function newHand() {
  unpick();
  ui.lane=run.lit;
  redraw();
  deal([0,1,2,3,4],true);
  sound('draw');
}
function afterPlay(move,from,oldCount) {
  unpick();
  redraw();
  land(move,from);
  const s=run.sides[move.who];
  if(!move.who) deal(s.hand.map((_,i)=>i).slice(oldCount-1));
  sound(move.who?'enemy':'play');
  if(move.bond) sound('bond');
  announce(`${move.who?houses[run.stage].name:'You'} played ${cards[move.id].name} in lane ${move.lane+1}. ${prompt(run,ui)}`);
}
// Every automated step commits a complete game state. A single timer moves
// to the next one. Pausing, reloading or returning to title cannot double-play.
function advance() {
  if (!run || dialogs.length || frozen) return;
  switch(run.phase) {
    case 'lead':case 'reply': {
      const from=origin(0,1), move=rivalTurn(run);
      if(move) afterPlay(move,from);
      else redraw();
      break;
    }
    case 'clash': {
      const result=settleLane(run);
      redraw();
      lanternClash(result);
      sound(result.winner<0?'tie':'clash');
      announce('Lane '+(result.lane+1)+(result.winner<0?' tied.':result.winner===0?' won.':' lost.')+
        (result.hit?' '+result.hit.lost+' damage.':''));
      break;
    }
    case 'sweep': {
      const oldCount=run.sides[0].hand.length;
      nextRound(run);
      ui.lane=run.lit;
      redraw();
      deal(run.sides[0].hand.map((_,i)=>i).slice(oldCount));
      sound('draw');
      break;
    }
    case 'finish':
      clearEffects();
      finishDuel(run);
      redraw();
      sound(run.phase);
      if(run.phase==='win')celebrate();
      break;
  }
}
function select(index,force=false) {
  if (run?.phase!=='player') return;
  const id=run.sides[0].hand[index];
  if(!id) return;
  ui.message='';
  ui.card=!force && ui.card===index?-1:index;
  sound('choose');
  drawScreen();
  if(ui.card>=0) announce(describe(id)+' '+prompt(run,ui));
}
function place(lane) {
  if (run?.phase!=='player') return;
  if (ui.card<0) {
    ui.lane=lane;
    open('inspect');
    return;
  }
  if (!legal(run,0,ui.card,lane)) {
    ui.message=run.sides[0].board[lane].length===2?'That lane is full':'Not enough energy';
    drawScreen();
    return;
  }
  const from=origin(ui.card),count=run.sides[0].hand.length;
  const move=play(run,0,ui.card,lane);
  ui.lane=lane;
  afterPlay(move,from,count);
}
function swap() {
  if (run?.phase!=='player' || run.traded) return;
  if (ui.card<0) {
    ui.message='Select a card, then trade it';
    drawScreen();
  } else if (trade(run,ui.card)) {
    unpick();
    redraw();
    deal([run.sides[0].hand.length-1]);
    sound('draw');
  }
}
function toggleSound(on) {
  settings.sound=on;
  if(!shot)saveSettings(settings);
  listen(on);
  const b=game.querySelector('[data-cmd=sound]');
  b.innerHTML=icon(on?'music':'muted',21);
  b.title=on?'Mute (M)':'Sound on (M)';
  b.setAttribute('aria-label',b.title);
  if(dialogs.at(-1)==='settings')updateDialog();
  announce(on?'Sound on':'Sound off');
}
function interact() {
  if(!started) {
    started=true;
    if(settings.sound)listen(true);
  }
  if(frozen){
    frozen=false;
    stage.classList.remove('still');
    clearEffects();
    schedule();
  }
}
function command(action,i) {
  switch(action) {
    case 'select':select(i);break;
    case 'lane':place(i);break;
    case 'end':
      if(run && endTurn(run)) {
        unpick();
        redraw();
        sound('choose');
      }
      break;
    case 'trade':swap();break;
    case 'draft':if(run && draft(run,i)) newHand();break;
    case 'pause':case 'help':case 'settings':case 'houses':case 'deck':
      open(action);break;
    case 'close':close();break;
    case 'level':
      settings.difficulty=i;
      if(!shot)saveSettings(settings);
      game.querySelectorAll('[data-cmd=level]').forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));
      sound('choose');break;
    case 'new':if(user.save) open('confirm'); else start();break;
    case 'start':start();break;
    case 'again':start(run.difficulty);break;
    case 'continue':
      if(user.save) {
        run=user.save;
        unpick();ui.lane=run.lit;
        redraw();
      }
      break;
    case 'sound':toggleSound(!settings.sound);break;
    case 'audio':toggleSound(!!i);break;
    case 'speed':
      settings.speed=i;
      pace(i);
      if(!shot)saveSettings(settings);
      updateDialog();
      modal.querySelectorAll('[data-cmd=speed]')[i].focus();
      break;
    case 'title':
      clearTimeout(timer);
      clearEffects();
      dialogs.length=0;modal.replaceChildren();game.inert=false;
      run=null;
      unpick();drawScreen();break;
  }
}
function keydown(e) {
  if(e.ctrlKey || e.metaKey || e.altKey) return;
  interact();
  keyboard=true;
  stage.classList.add('using-keys');
  const key=e.key.toLowerCase(), type=dialogs.at(-1);
  if(key==='m' && !e.repeat) return command('sound');
  if(type) {
    if(key==='escape'||key==='p'&&type==='pause'||key==='h'&&type==='help'||key==='d'&&type==='deck') {
      e.preventDefault();
      if(!e.repeat) close();
    } else if(key==='tab') {
      const list=[...modal.querySelectorAll('button:not(:disabled)')];
      const i=list.indexOf(document.activeElement);
      e.preventDefault();
      list[(i+(e.shiftKey?-1:1)+list.length)%list.length].focus();
    }
    return;
  }
  if(key==='h') return command('help');
  if((key==='escape'||key==='p')&&['duel','reward'].includes(scene())) {
    if(!e.repeat)command('pause');
    return;
  }
  if(key==='enter' && document.activeElement?.matches('button'))return;
  if(scene()==='duel') {
    if(key==='d')return command('deck');
    if([' ','enter','arrowleft','arrowright','arrowup','arrowdown'].includes(key)) e.preventDefault();
    if(run.phase!=='player' || e.repeat)return;
    if(/^[1-5]$/.test(key)) select(Number(key)-1);
    else if(key===' ') command('end');
    else if(key==='enter') place(ui.lane);
    else if(key==='t')swap();
    else if(key.startsWith('arrow')) {
      const step=key==='arrowleft'||key==='arrowup'?-1:1;
      ui.lane=(ui.lane+step+3)%3;
      drawScreen();
      announce(game.querySelectorAll('.lane')[ui.lane].getAttribute('aria-label'));
    }
  } else if (scene()==='reward' && /^[1-3]$/.test(key)) command('draft',Number(key)-1);
  else if (key==='enter'&&!e.repeat)command(!run?user.save?'continue':'new':'again');
}
let drag=null,blockClick=false;
function stopDrag() {
  drag?.node?.remove();
  drag=null;
}
function press(e) {
  keyboard=false;
  stage.classList.remove('using-keys');
  interact();
  blockClick=false;
  const card=e.target.closest('.palm');
  if(!card||run?.phase!=='player'||e.button!==0||dialogs.length) return;
  drag={x:e.clientX,y:e.clientY,i:Number(card.dataset.i)};
}
function move(e) {
  if(keyboard){keyboard=false;stage.classList.remove('using-keys');}
  if(!drag) {
    const lift=e.target.closest('.lift');
    if (lift) {
      const b=lift.getBoundingClientRect();
      lift.style.setProperty('--tilt',(e.clientX-b.left-b.width/2)/10+'deg');
    }
    return;
  }
  if(!drag.node && Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>9) {
    blockClick=true;
    select(drag.i,true);
    drag.node=document.createElement('div');
    drag.node.className='dragging';
    drag.node.innerHTML=face(run.sides[0].hand[drag.i]);
    document.querySelector('#fx').append(drag.node);
  }
  if(drag.node){
    const box=stage.getBoundingClientRect();
    drag.node.style.left=(e.clientX-box.left)*1280/box.width+'px';
    drag.node.style.top=(e.clientY-box.top)*720/box.height+'px';
  }
}
function release(e) {
  const lane=e.target.closest('.lane');
  const drop=drag?.node&&lane;
  stopDrag();
  if(drop)place(Number(lane.dataset.i));
}
window.addEventListener('resize',fit);
window.addEventListener('keydown',e=>{if(!drag?.node)keydown(e);});
window.addEventListener('pointerdown',press);
window.addEventListener('pointermove',move);
window.addEventListener('pointerup',release);
window.addEventListener('pointercancel',stopDrag);
window.addEventListener('blur',stopDrag);
stage.addEventListener('click',e=>{
  if(blockClick&&!keyboard)return;
  const button=e.target.closest('button');
  if(!button || button.disabled || dialogs.length&&!modal.contains(button))return;
  interact();
  if(!keyboard)button.blur();
  command(button.dataset.cmd,Number(button.dataset.i));
});
stage.addEventListener('contextmenu',e=>{
  e.preventDefault();
  if(ui.card>=0&&!dialogs.length){unpick();drawScreen();}
});
fit();
pace(settings.speed);
document.querySelector('#plates').innerHTML=makePlates();
embers();
drawScreen();
