import { cards, suits } from './cards.js';
import { repeat } from './woodcuts.js';
import { cardBack } from './engraving.js';

const fx=document.querySelector('#fx');
const stage=document.querySelector('#stage');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let rate=1;
export function pace(index) {
  rate = index===2 || reduced.matches ? 0 : index===1 ? .52 : 1;
  stage.classList.toggle('quick',rate===0);
  stage.style.setProperty('--speed',rate);
}
export function clearEffects(){
  fx.replaceChildren();
}
export function embers() {
  document.querySelector('#motes').innerHTML=repeat(103,i=>{
    const size=1+(i%6)*.52;
    return `<i style="left:${i*i*67%1279}px;top:${i*173%720}px;width:${size}px;height:${size*1.55}px;opacity:${.3+i%8*.079};animation-delay:-${i%23}s;animation-duration:${8+i%15}s"></i>`;
  });
}
function center(node) {
  if (!node) return {x:0,y:0};
  const b=node.getBoundingClientRect(), whole=stage.getBoundingClientRect();
  return { x:(b.left+b.width/2-whole.left)*1280/whole.width, y:(b.top+b.height/2-whole.top)*720/whole.height };
}
export function origin(i,who=0) {
  const list=document.querySelectorAll(who?'.rival-hand>div':'.palm .lift');
  return center(list[i]||list[0]);
}
export function deal(ids, initial=false) {
  if (!rate) return;
  const origin=center(document.querySelector('.pile'));
  const hand=[...document.querySelectorAll('.palm')];
  ids.forEach((i,n)=>{
    const node=hand[i];
    if(!node) return;
    const p=center(node);
    node.querySelector('.lift').animate([
      { transform:`translate(${origin.x-p.x}px,${origin.y-p.y}px) scale(.4) rotate(39deg)`,opacity:0 },
      { transform:'translate(0,-13px) rotate(-3deg)',opacity:1,offset:.83 },
      { transform:'translate(0,0)' }
    ], {duration:380*rate,delay:55*n*rate,easing:'ease-out',fill:'backwards'});
  });
  if(initial) document.querySelectorAll('.rival-hand>div').forEach((node,i)=>{
    node.querySelector('.back').animate([{transform:'translateY(-170px)'},{transform:'none'}],{duration:320*rate,delay:i*50*rate,fill:'backwards'});
  });
}
function particle(node,frames,duration,delay=0) {
  const animation=node.animate(frames,{duration:duration*rate,delay:delay*rate,easing:'ease-out',fill:'both'});
  animation.onfinish=()=>node.remove();
}
function marker(className,x,y,content) {
  const node=document.createElement('div');
  node.className=className;
  node.style.left=x+'px';
  node.style.top=y+'px';
  node.innerHTML=content;
  fx.append(node);
  return node;
}
function floatText(x,y,text,tint,frozen=false) {
  const node=marker('impact',x,y,text);
  node.style.color=tint;
  if(!frozen) particle(node,[
    {transform:'translate(-50%,30%) scale(.6)',opacity:.1},
    {transform:'translate(-50%,-50%) scale(1.16)',opacity:1,offset:.26},
    {transform:'translate(-50%,-91%)',opacity:1,offset:.7},
    {transform:'translate(-50%,-130%)',opacity:0}
  ],930);
}
function burst(x,y,tint,n,frozen=false) {
  for(let i=0;i<n;i++) {
    const a=i*137.5,d=27+i*43%111;
    const node=marker('spark',x,y,'');
    node.style.background=i%2?tint:'#fff5b9';
    node.style.boxShadow='0 0 8px '+tint;
    const start=`rotate(${a}deg) translateX(12px) scale(.7)`;
    const flight=`rotate(${a}deg) translateX(${d}px) scale(${.5+i%5*.21})`;
    if (frozen) node.style.transform=flight;
    else particle(node,[{transform:start,opacity:1},{transform:flight,opacity:1,offset:.48},{transform:flight+' scale(.25)',opacity:0}],460+i%4*120);
  }
}
function struck(hit,frozen=false) {
  if(!hit || !hit.lost&&!hit.blocked) return;
  const target=document.querySelector(hit.who?'.foe .portrait-holder':'.me .portrait-holder');
  const p=center(target);
  if(hit.lost) floatText(p.x+42,p.y-30,'−'+hit.lost,'#ff7861',frozen);
  if(hit.blocked) floatText(p.x,p.y+24,'Block '+hit.blocked,'#66eeff',frozen);
  if(frozen) return;
  target.animate([{filter:'brightness(2)'},{filter:'brightness(1)'}],300*rate);
  if(hit.lost>=4) document.querySelector('#game').animate([
    {transform:'translate(0,0)'},{transform:'translate(-5px,4px)'},{transform:'translate(5px,-3px)'},
    {transform:'translate(-2px,-1px)'},{transform:'translate(0,0)'}
  ],220*rate);
}
export function land(move,from) {
  if (!rate) return;
  const {lane,who,hit,id,bond}=move;
  const node=document.querySelectorAll('.lane')[lane].querySelector('.side'+who+' .played:last-child');
  const to=center(node), dy=from.y-to.y, dx=from.x-to.x;
  const tint=suits[cards[id].suit].light;
  const start=`translate(${dx}px,${dy}px)`;
  const travel=who?370:290;
  const a=node.animate([
    {transform:start+' scale('+(who?1:1.6)+') rotateY('+(who?'-90':'0')+'deg)',opacity:who?0:1},
    {transform:`translate(${dx*.5}px,${dy*.5}px) scale(1.3) rotate(-5deg)`,opacity:1,offset:.56},
    {transform:'scale(.91)',offset:.91},
    {transform:'scale(1)'}
  ],{duration:travel*rate,easing:'cubic-bezier(.18,.55,.23,1)'});
  if (who) {
    const flip=marker('flip',from.x,from.y,cardBack());
    particle(flip,[{transform:'rotateY(0)'},{transform:`translate(${-dx*.38}px,${-dy*.38}px) rotateY(90deg)`}],travel*.44);
  }
  a.onfinish=()=>{
    if(!node.isConnected)return;
    burst(to.x,to.y,tint,12);
    struck(hit);
    if(bond) floatText(to.x,to.y,'Bond +2','#ffe487');
    else if(cards[id].effects.poison) floatText(to.x,to.y,'Poison','#abff9a');
  };
}
export function lanternClash(result,frozen=false) {
  if(!rate && !frozen)return;
  const lane=document.querySelectorAll('.lane')[result.lane];
  const {x,y}=center(lane);
  const tint=result.winner===1?'#ff6647':'#ffca49';
  struck(result.hit,frozen);
  if(result.winner===-1) return;
  const blast=marker('blast',x,y,`<svg viewBox="-150 -125 300 250">
    ${repeat(22,i=>`<path d="M-7 0L0 -${65+(i*53)%80}L7 0Z" transform="rotate(${i*16.37})" fill="${i%2?'#ff861d':'#ffd970'}" opacity=".78"/>`)}
    ${[-45,45].map(a=>`<g transform="rotate(${a})" stroke="#411f13" stroke-width="3">
       <path d="M-9 29V-52L0 -76L9 -52V29Z" fill="#fff9d9"/>
       <path d="M0 27V-64L7 -49V27Z" fill="#9cdace" stroke="none"/>
       <path d="M-5 31H5V68H-5Z" fill="#a23719"/>
       <path d="M-23 22L0 28L23 22V32L0 38L-23 32Z M-7 62H7V74H-7Z" fill="#ffcd51"/>
     </g>`).join('')}
    </svg>`);
  burst(x,y,tint,42,frozen);
  if(!frozen){
    particle(blast,[{opacity:0,transform:'translate(-50%,-50%) scale(.3)'},{opacity:1,transform:'translate(-50%,-50%) scale(1)',offset:.35},{opacity:0,transform:'translate(-50%,-50%) scale(1.15)'}],680);
    lane.querySelectorAll('.stack').forEach((n,i)=>n.animate([
      {transform:'translateY(0)'},{transform:'translateY('+(i?-15:15)+'px)'},{transform:'translateY(0)'}
    ],330*rate));
  }
}
export function celebrate(frozen=false) {
  if(!rate && !frozen) return;
  for(let i=0;i<113;i++) {
    const x=i*237%1280;
    const pos=(i*197)%740;
    if(x>330&&x<950) continue;
    const node=marker('confetti',x,frozen?pos:-42,'');
    node.style.background=['#ffd462','#ff7b3e','#7ef0d5','#ffb65a'][i%4];
    node.style.rotate=i*41+'deg';
    if(!frozen) particle(node,[{translate:'0 0',rotate:'0deg'},{translate:(i%2?90:-90)+'px 815px',rotate:'730deg'}],2400+i%7*330,(i%14)*70);
  }
}
