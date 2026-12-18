// A glass chime over a low plucked fifth. The eight bars move slowly enough
// that the river ambience can sit under long decisions.
let audio, master, reverb, bar = 0, timer;
let audible = false;
export function listen(on) {
  audible = on;
  if (on && !audio && window.AudioContext) {
    try {
      audio = new AudioContext();
      master = audio.createGain();
      master.gain.value = .34;
      master.connect(audio.destination);
      reverb = audio.createDelay(1);
      reverb.delayTime.value = .27;
      const feedback = audio.createGain();
      feedback.gain.value = .23;
      reverb.connect(feedback);
      feedback.connect(master);
      feedback.connect(reverb);
    } catch { audio = null; }
  }
  if (!audio) return;
  clearInterval(timer);
  master.gain.setTargetAtTime(on?.34:0, audio.currentTime, .035);
  if (on) {
    if (audio.state === 'suspended') audio.resume().catch(()=>{});
    ambient();
    timer = setInterval(ambient, 4200);
  }
}
function tone(freq,duration,volume,delay=0,wave='sine',bend=1,attack=.013) {
  if (!audible || !audio || document.hidden) return;
  const t=audio.currentTime+delay;
  const voice=audio.createOscillator(), env=audio.createGain();
  voice.type=wave;
  voice.frequency.setValueAtTime(freq,t);
  voice.frequency.exponentialRampToValueAtTime(freq*bend,t+duration);
  env.gain.setValueAtTime(.0001,t);
  env.gain.exponentialRampToValueAtTime(volume,t+attack);
  env.gain.exponentialRampToValueAtTime(.0001,t+duration);
  voice.connect(env);
  env.connect(master);
  env.connect(reverb);
  voice.start(t);
  voice.stop(t+duration+.04);
}
function ambient() {
  const root=[130.81,98,110,87.31,130.81,110,98,98][bar%8];
  tone(root,6.5,.075,0,'sine',1,1.4);
  tone(root*1.501,5.5,.048,.25,'sine',1,.9);
  tone([659.25,587.33,440,523.25,392,440,587.33,392][bar%8],2.4,.035,1.2);
  if (bar%2===0) tone(root*3,2.8,.031,2.64);
  bar++;
}
export function sound(event) {
  switch(event) {
    case 'choose':tone(754,.14,.14);break;
    case 'draw':
      for(let i=0;i<4;i++) tone(350+i*60,.095,.106,i*.061,'triangle',1.47);
      break;
    case 'play':tone(205,.14,.61,0,'triangle',.31);tone(698,.55,.17,.07);break;
    case 'enemy':tone(160,.21,.61,0,'triangle',.4);tone(392,.5,.14,.09);break;
    case 'bond':tone(784,.6,.18);tone(1175,.95,.18,.14);break;
    case 'clash':tone(174,.31,.5,0,'triangle',.2);tone(1033,.6,.16,.02,'triangle',.7);tone(1423,.25,.1,.03);break;
    case 'tie':tone(196,.24,.3);break;
    case 'reward':case 'win':case 'loss': {
      const notes={reward:[392,523,659,784],win:[392,523,659,784,1047,1319,1568],loss:[440,392,311,261,196]}[event];
      notes.forEach((f,i)=>{
        tone(f,1.1,.28,.16*i);
        tone(f/2,1.6,.2,.16*i,'triangle');
      });
      break;
    }
  }
}
