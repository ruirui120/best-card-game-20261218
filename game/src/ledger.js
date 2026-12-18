import { cards, houses } from './cards.js';

const name='emberledger.1.';
const defaults={sound:true, speed:0, difficulty:1};
const valid = ['lead','player','reply','clash','sweep','finish','reward'];
function read(key) {
  try { return JSON.parse(localStorage.getItem(name+key)); }
  catch { return null; }
}
function write(key,value) {
  try {
    if (value==null) localStorage.removeItem(name+key);
    else localStorage.setItem(name+key,JSON.stringify(value));
  } catch { /* Private browsing can leave the campaign in memory only. */ }
}
export function profile(isGallery) {
  const base={ settings:{...defaults}, best:{wins:0,difficulty:0}, unlocked:0, save:null };
  if(isGallery) return base;
  const settings = read('settings');
  if (settings && [settings.speed,settings.difficulty].every(x=>[0,1,2].includes(x)) && typeof settings.sound==='boolean')
    base.settings=settings;
  const saved=read('progress');
  if(!saved) return base;
  if(Number.isInteger(saved.best?.wins)) base.best=saved.best;
  if(Number.isInteger(saved.unlocked)) base.unlocked=saved.unlocked;
  const r=saved.save;
  if (!r || !valid.includes(r.phase) || !houses[r.stage] || r.sides?.length!==2) return base;
  try {
    for(const s of r.sides) {
      if(s.board.length!==3||s.hand.length>5||![...s.deck,...s.hand,...s.board.flat(),...s.discard].every(id=>cards[id]))return base;
    }
    base.save=r;
  } catch { base.save=null; }
  return base;
}
export function saveSettings(settings){write('settings',settings);}
export function checkpoint(p,r) {
  const wins=r.stats.wins;
  p.unlocked=Math.max(p.unlocked,r.stage);
  if(wins>p.best.wins || wins===p.best.wins && r.difficulty>p.best.difficulty)
    p.best={wins,difficulty:r.difficulty};
  p.save=['win','loss'].includes(r.phase)?null:r;
  write('progress',{save:p.save,best:p.best,unlocked:p.unlocked});
}
