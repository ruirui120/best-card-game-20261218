import { repeat } from './woodcuts.js';

const gold='#ffd586';
function stream(seed) {
  return () => ((seed = Math.imul(seed,16807)>>>0) % 10000)/10000;
}
const glow=(x,y,w,h=w)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="url(#halo)"/>`;
function lantern(x,y,scale=1) {
  return `<g transform="translate(${x} ${y}) scale(${scale})">
    <path d="M0 -69V-380 M0 68V142" stroke="#22151b" stroke-width="5"/>
    ${glow(0,0,188)}
    ${glow(0,0,107)}
    <g class="bob">
      <path d="M0 -101L12 -90L0 -77L-12 -90Z M0 70L8 86L0 100L-8 86Z" fill="#b12313" stroke="#ffae4c" stroke-width="2"/>
      <path d="M-7 106H7L14 163L0 158L-12 164Z" fill="#9b1914"/>
      ${repeat(5,i=>`<path d="M${i*3-6} 107l${i*2-4} 49" stroke="#e24419" stroke-width="1.6"/>`)}
      <rect x="-8" y="100" width="16" height="9" fill="url(#brass)"/>
      <path d="M-33 -57Q-83 0 -33 57H33Q83 0 33 -57Z" fill="url(#silk)" stroke="#93280b" stroke-width="3"/>
      ${repeat(15,i=>`<ellipse rx="${(58-23*((i-7)/7)**2).toFixed(1)}" ry="3" cy="${(i-7)*7.7}" stroke="#a72b10" stroke-width="1.4" fill="none" opacity=".41"/>`)}
      <path d="M-23 -55Q-62 0 -23 55M23 -55Q62 0 23 55M-9 -55Q-27 0 -9 55M9 -55Q27 0 9 55" stroke="#b43b1c" stroke-width="2" opacity=".46" fill="none"/>
      ${repeat(2,i=>`<g transform="scale(1,${i?1:-1})"><path d="M-34 56H34L26 71H-26Z" fill="#2b1313" stroke="#a6692e" stroke-width="2"/>
        <path d="M-33 59H33M-28 67H28M-43 45Q0 51 43 45" fill="none" stroke="#ffcc54" stroke-width="2.5"/>
        ${repeat(7,j=>`<path d="M${(j-3)*8} 60l3 3-3 3-3-3Z" fill="#dd7523"/>`)}
      </g>`)}
      <path d="M0 -31L24 0L0 31L-24 0Z" stroke="#8d2914" fill="#ffce55" stroke-width="3"/>
      <path d="M1 -21Q3 -12 -7 -1Q-11 5 -10 11Q-17 4 -12 -5Q-23 10 0 20Q-7 12 0 3Q0 11 6 12L4 19Q20 11 11 -8Q12 -1 7 0Q9 -12 1 -21" fill="#a92f11"/>
    </g>
  </g>`;
}
const defs = `<defs>
  <radialGradient id="halo"><stop stop-color="#ffdf82" stop-opacity=".68"/><stop offset=".26" stop-color="#ff8421" stop-opacity=".42"/><stop offset="1" stop-color="#ec3b03" stop-opacity="0"/></radialGradient>
  <radialGradient id="silk"><stop stop-color="#fffac1"/><stop offset=".45" stop-color="#ffcf4e"/><stop offset=".8" stop-color="#ff5a14"/><stop offset="1" stop-color="#b6240f"/></radialGradient>
  <linearGradient id="night" x2="0" y2="1"><stop stop-color="#071125"/><stop offset=".32" stop-color="#124458"/><stop offset=".55" stop-color="#df7949"/><stop offset=".625" stop-color="#ffc068"/><stop offset=".63" stop-color="#1e5560"/><stop offset="1" stop-color="#04111b"/></linearGradient>
  <radialGradient id="felt"><stop stop-color="#146560"/><stop offset=".64" stop-color="#0a4547"/><stop offset=".87" stop-color="#06262f"/><stop offset="1" stop-color="#060f1d"/></radialGradient>
  <pattern id="grain" width="137" height="137" patternUnits="userSpaceOnUse">
    <filter id="noise" x="0%" y="0%" width="100%" height="100%"><feTurbulence baseFrequency=".66" numOctaves="3" stitchTiles="stitch"/></filter>
    <path d="M0 0H137V137H0Z" filter="url(#noise)"/>
  </pattern>
  <pattern id="waves" width="84" height="42" patternUnits="userSpaceOnUse">
    ${repeat(3,i=>[0,1,2].map(j=>`<g transform="translate(${(i-1)*84+j%2*42} ${j*21})">${repeat(5,k=>`<circle r="${k*5+8}" fill="none" stroke="#c8c183" stroke-width=".95"/>`)}</g>`).join(''))}
  </pattern>
  <linearGradient id="wood" x2=".15" y2="1"><stop stop-color="#201219"/><stop offset=".3" stop-color="#763627"/><stop offset=".48" stop-color="#331819"/><stop offset=".83" stop-color="#642b1d"/><stop offset="1" stop-color="#190e13"/></linearGradient>
  <g id="coin"><circle r="23" cy="3" fill="#402010"/><circle r="22" fill="#86411b" stroke="url(#brass)" stroke-width="3"/><circle r="18" fill="#c88230" stroke="#ffde85"/>
    ${repeat(12,i=>`<path transform="rotate(${i*30})" d="M0 10L2 13L0 17L-2 13Z" fill="#84401c"/>`)}
    <rect x="-6" y="-6" width="12" height="12" fill="#371d16" stroke="#ffdd85" stroke-width="2"/></g>
  <g id="leaf"><path d="M-4 5L-20 -3L-9 -4L-18 -20L-4 -13L0 -32L6 -12L21 -20L11 -3L23 -3L6 6Z" fill="#ce3c17"/><path d="M-4 5L-20 -3L-9 -4L-18 -20L-4 -13L0 -32V0Z" fill="#fc7c21"/><path d="M0 23L0 -21M-12 -12L0 0L14 -13" stroke="#75221a" stroke-width="2" fill="none"/></g>
</defs>`;

function roofs(random,far) {
  return repeat(far?32:16,i=>{
    const x = far?i*43 : i<8 ? i*53 : 1280-(i-8)*53;
    const height=(far ? 52 : 138)*random()+26;
    const y=(far?402:476)-height;
    const color=far?'#243342':'#141926';
    return `<g transform="translate(${x} ${y}) scale(${far?.76:1.18})">
      <path d="M-38 -5H38V${height}H-38Z" fill="${color}"/>
      ${repeat(3,j=>`<g transform="translate(0 -${j*35}) scale(${1-j*.16})">
        <path d="M-37 4H37V51H-37Z" fill="${color}"/>
        <path d="M-55 -9Q-33 0 -2 -32L0 -53L3 -32Q33 0 55 -9L43 5H-43Z" fill="${color}" stroke="#111724" stroke-width="3"/>
        <path d="M-55 -9Q-33 0 -2 -32M3 -32Q33 0 55 -9" stroke="#b36639" stroke-width="2" fill="none"/>
        ${repeat(9,k=>`<rect x="${k*7-30}" y="10" width="5" height="10" fill="${random()>.37?'#ffb350':'#7e392a'}" opacity="${random()+.25}"/>`)}
      </g>`)}
    </g>`;
  });
}
function skyline() {
  const r=stream(43123);
  return `
  <rect width="1280" height="720" fill="url(#night)"/>
  ${repeat(155,()=>`<circle cx="${r()*1280}" cy="${r()*299}" r="${r()*1.6}" fill="#ffefbc" opacity="${r()}"/>`)}
  ${glow(640,212,365)}
  <circle cx="640" cy="212" r="137" fill="#ffe2a1"/>
  <circle cx="640" cy="212" r="145" fill="none" stroke="#ffde9a" opacity=".53"/>
  ${repeat(3,j=>`<path d="M-100 460 ${repeat(23,i=>'L'+(i*75-100)+' '+(165+r()*135+j*51))} V470H-100Z" fill="${['#35606b','#204153','#132a40'][j]}" opacity=".83"/>`)}
  ${repeat(17,i=>`<path d="M-150 0H140L35 -6L0 -13L-25 -10L-47 -16L-90 -5Z" transform="translate(${r()*1280} ${115+r()*206})" fill="#f9a04c" opacity=".18"/>`)}
  ${roofs(r,true)}
  ${roofs(r,false)}
  <path d="M0 430 Q382 452 508 390 Q638 326 766 390 Q890 452 1280 430 L1280 470H820 Q640 313 455 470 H0Z" fill="#1a1923"/>
  <path d="M0 427 Q382 449 508 387 Q638 323 766 387 Q890 449 1280 427" fill="none" stroke="#e18843" stroke-width="4"/>
  ${repeat(32,i=>{
    const x=i<16?i*27:1280-(i-16)*27,y=403+r()*26;
    return glow(x,y,35)+`<rect x="${x-4}" y="${y-7}" width="8" height="14" rx="4" fill="#ffcb61"/>`;
  })}
  ${repeat(610,()=>{
    const x=r()*1280,y=460+r()*260, w=r()*29;
    const c=x>505&&x<775||x%219<47?'#ffb749':'#5cacc0';
    return `<path d="M${x|0} ${y|0}h${w|0}" stroke="${c}" stroke-width="${1+r()*3}" opacity="${r()*.72}"/>`;
  })}
  ${repeat(2,i=>`<g transform="translate(${i*1280} 0) scale(${i?-1:1} 1)">
    <path d="M0 0H154L87 57L0 91Z M0 720V534L44 578L85 607L274 701L311 720Z" fill="#0b101b"/>
    <path d="M0 9 Q290 196 478 -13" stroke="#120f1c" stroke-width="5" fill="none"/>
    ${repeat(10,j=>lantern(22+j*44,46+30*j-3.3*j*j,.16))}
    ${lantern(213,159,.58)}${lantern(63,195,1.46)}
    ${lantern(333,204,.32)}
    ${repeat(11,j=>`<use href="#leaf" transform="translate(${r()*300} ${r()*94-14}) rotate(${r()*360}) scale(${r()+.45})"/>`)}
    ${repeat(5,j=>`<g transform="translate(${r()*350} ${493+j*43}) scale(${.5+j*.26})">${glow(0,0,78)}<path d="M-39 8L-28 15H28L39 8Z" fill="#150f15"/><path d="M-23 8L-29 -17L0 -7L29 -17L23 8Z" fill="#c33e25"/><rect x="-13" y="-21" width="26" height="23" rx="4" fill="#ffc361"/><path d="M-13 0L0 -23L13 0Z" fill="#fff5b0"/></g>`)}
  </g>`)}
  <rect width="1280" height="720" fill="url(#grain)" opacity=".12" style="mix-blend-mode:overlay"/>`;
}
function table() {
  const rim = 'M227 -22H1053Q1244 0 1328 216V500Q1232 721 1053 742H227Q38 724 -48 500V216Q38 0 227 -22Z';
  const r=stream(32675);
  return `
  <rect width="1280" height="720" fill="url(#wood)"/>
  ${repeat(70,i=>`<path d="M0 ${i*11}q80 -15 164 0t168 0M980 ${i*11}q80 -15 164 0t168 0" fill="none" stroke="#230d10" stroke-width="${r()*5}" opacity=".48"/>`)}
  <path d="${rim}" stroke="#140e10" stroke-width="74"/>
  <path d="${rim}" stroke="url(#brass)" stroke-width="66"/>
  <path d="${rim}" stroke="url(#wood)" stroke-width="58"/>
  <path d="${rim}" stroke="#ba7434" stroke-width="24" stroke-dasharray="3 16"/>
  <path d="${rim}" stroke="#0c121b" stroke-width="19" fill="url(#felt)"/>
  <path d="${rim}" stroke="url(#brass)" stroke-width="4" fill="none"/>
  <g opacity=".18" stroke="#e5bb69" fill="none" transform="translate(640 276)">
    ${[217,224,237,324,330,416,425].map(n=>`<circle r="${n}"/>`).join('')}
    ${repeat(72,i=>`<path transform="rotate(${i*5})" d="M0 225v12 M0 330L18 415L36 330"/>`)}
  </g>
  <path d="M0 270Q108 348 172 339Q377 294 475 420Q650 530 822 380T1170 310L1280 220V730H0Z" fill="url(#waves)" opacity=".095"/>
  <rect width="1280" height="720" fill="url(#grain)" style="mix-blend-mode:overlay" opacity=".33"/>
  ${repeat(2,i=>`<g transform="translate(${i*1280} 0) scale(${i?-1:1} 1)">
    <g stroke="#c49d59" fill="none" opacity=".27">${repeat(9,j=>`<path d="M-25 ${375+j*5}Q96 ${311+j*3} 204 ${367+j*2}T452 ${366+j*5}"/>`)}</g>
    ${glow(8,62,256)}
    ${lantern(37,75,.94)}
    ${glow(37,718,219)}
    ${repeat(8,j=>`<use href="#leaf" opacity="${.57+r()*.42}" transform="translate(${r()*215-14} ${652+r()*110}) rotate(${r()*360}) scale(${r()*.85+.55})"/>`)}
    ${repeat(3,j=>`<use href="#leaf" transform="translate(${r()*39} ${293+r()*223}) rotate(${r()*360}) scale(${r()*.66+.29})" opacity=".75"/>`)}
    ${repeat(5,j=>`<use href="#coin" transform="translate(${r()*88} ${630+r()*68}) scale(1 .81) rotate(${r()*100})"/>`)}
  </g>`)}`;
}
export function scenery(isDuel) {
  return `<svg aria-hidden="true" viewBox="0 0 1280 720" class="scenery">${defs}${isDuel?table():skyline()}</svg>`;
}
