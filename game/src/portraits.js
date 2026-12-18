import { houses } from './cards.js';
import { repeat } from './woodcuts.js';

// The traveller wears a split reed hat. Each house wears its animal's mask
// and a distinctive headdress. All coordinates are in the portrait medallion.
function traveller() {
  return `
  <path fill="#05101b" d="M44 118L38 77L63 39L112 43L128 88L120 113L152 145H13Z"/>
  <path fill="#307480" d="M40 73L62 56L58 90L46 106L22 113L36 91L24 94Z M108 84L118 106L139 114L125 87L134 96L116 59Z"/>
  <path fill="#77fffb" d="M53 80L75 87Q62 96 53 80M107 80L85 87Q98 96 107 80"/>
  <path fill="#983922" d="M35 91L48 98L102 111L122 90L127 113L105 138L58 134L33 119Z"/>
  <path d="M38 96L85 117L118 103L100 126L55 114Z" fill="#ee5e23"/>
  <path fill="#31acac" d="M4 154L26 119L36 115L85 158L113 133L135 109L158 148Z"/>
  <path d="M28 131L66 146M31 123L52 133M145 129L102 147" stroke="#104156" stroke-width="6"/>
  <path d="M8 78L82 19L158 67Q86 82 8 78Z" fill="#995029" stroke="#251822" stroke-width="4"/>
  <path d="M10 75L82 20L155 66L95 61Z" fill="#f5b74a"/>
  ${repeat(14,i=>`<path d="M82 22L${i*10+17} ${72-i*.45}" stroke="#471c15" stroke-width="1.4" opacity=".64"/>`)}
  <path d="M6 77L70 66L157 65M73 26L91 25" stroke="#ffe087" fill="none" stroke-width="4"/>
  <path d="M128 68V111L122 124L132 124L128 111" stroke="#ff642d" stroke-width="2" fill="none"/>
  <circle cx="128" cy="95" r="5" fill="#ffb443"/>`;
}
function mask(index,color) {
  return `
  <path d="M-1 151L16 122L40 106L33 61L54 20L91 10L126 44L133 103L158 137L163 173H7Z" fill="#19172a"/>
  ${repeat(2,i=>`<g transform="translate(${i*160} 0) scale(${i?-1:1} 1)">
    <path d="M25 132L42 93L49 51L80 29L52 20L30 72L33 87L8 134Z M18 129L39 112L80 154L80 174H0Z" fill="${color}"/>
    <path d="M21 100L28 65L57 27L46 66L41 94L31 121Z M15 119L67 145L39 138L59 159H4Z" fill="#26172a" opacity=".55"/>
    <path d="M31 117L44 88M21 132L71 153M29 126L63 140" fill="none" stroke="#ffc361" stroke-width="3"/>
    ${[
      '<path d="M43 80L10 28L38 44L26 13L83 56L71 78Z" fill="#f6f6d4" stroke="#182640" stroke-width="3"/>',
      '<path d="M48 47L29 4L68 28L80 1V54Z" fill="url(#brass)" stroke="#642513" stroke-width="4"/>',
      '<path d="M60 62L38 31L16 18M37 31L40 2M51 44L62 14" stroke="#ffe28f" fill="none" stroke-width="8"/>',
      '<path d="M45 75L25 8L68 46Z" fill="#ffedc5"/><path d="M45 63L33 25L62 48Z" fill="#981c22"/>',
      '<path d="M46 61L8 12L49 38L40 0L72 34L80 -2V54Z" fill="url(#brass)" stroke="#36163a" stroke-width="3"/>'
    ][index]}
    <path d="M80 34L55 41L36 70L43 102L80 130Z" fill="${index===4?'#562b60':'#fff2c4'}"/>
    <path d="M38 65L47 99L73 122L59 98L47 93L60 90L46 76L57 80Z" fill="${index===4?'#d690ec':'#d38b53'}"/>
    <path d="M41 58L59 66L72 82L57 77Z M41 83L64 91L49 92L63 98L45 94Z" fill="${['#00719c','#914320','#1d624e','#bf1c24','#f8c760'][index]}"/>
    <path d="M46 69L71 81L73 90L57 84Z" fill="#1b1427"/>
    <path d="M56 76L68 82L69 85L60 81Z" fill="${color}"/>
    <path d="M35 83V125" stroke="#ed922b" stroke-width="2"/>
    <circle cx="35" cy="98" r="5" fill="#ffd354"/>
  </g>`)}
  <path d="M80 20L92 47L80 79L68 47Z" fill="#8c2026"/>
  <path d="M80 31L87 48L80 61L73 48Z" fill="#ffc541"/>
  <path d="M70 104L80 99L90 104L80 113Z" fill="#32171f"/>
  ${details(index)}`;
}
function details(index) {
  if(index===0)return `
    <path d="M69 95L80 89L91 95L80 139Z" fill="#ee862a" stroke="#34131a" stroke-width="2"/>
    <path d="M80 92L89 96L80 136Z" fill="#ffce67"/>
    <path d="M67 37L80 13L93 37L87 45L80 31L73 45Z" fill="#bd2b22"/>`;
  if(index===1)return `
    ${repeat(2,i=>`<g transform="translate(${i*160} 0) scale(${i?-1:1} 1)">
      <circle cx="56" cy="79" r="26" fill="#4a241c" stroke="#ffb93b" stroke-width="4"/>
      <circle cx="56" cy="79" r="18" fill="#181126" stroke="#ffdf6f" stroke-width="5"/>
      <circle cx="58" cy="77" r="6" fill="#ffb93b"/>
      <circle cx="61" cy="74" r="3" fill="white"/>
      <path d="M19 34L60 49L80 73L52 61Z" fill="#59341b" stroke="#feb645" stroke-width="3"/>
      </g>`)}
    <path d="M80 84L94 96L80 125L66 96Z" fill="url(#brass)" stroke="#4c2618" stroke-width="3"/>`;
  if(index===2)return `
    <path d="M43 101L57 95L80 111L103 95L117 101L88 134H72Z" fill="#28705a"/>
    <path d="M68 120L73 90L80 79L87 90L92 120Z" fill="#fff1c2"/>
    <path d="M69 117L80 113L91 117L80 126Z" fill="#1e1a27"/>
    <path d="M42 34L57 7L81 29L104 7L119 34L81 47Z" fill="#135141"/>
    <path d="M80 13L94 42L80 71L66 42Z" fill="#e2db62" stroke="#0a422e" stroke-width="3"/>
    <path d="M80 26L86 42L80 55L74 42Z" fill="#137662"/>`;
  if(index===4)return `
    <path d="M32 47L49 26L80 44L111 26L128 47L107 43L80 61L53 43Z" fill="url(#brass)"/>
    <path d="M47 89L80 106L113 89L103 125L80 142L57 125Z" fill="#251326" stroke="#e1aa47" stroke-width="2"/>
    <path d="M48 92L63 100L64 122Z M112 92L97 100L96 122Z M80 112L87 121L80 132L73 121Z" fill="#ffe7a0"/>
    <path d="M80 13L98 34L80 56L62 34Z" fill="#3b164f" stroke="#ffe7a0" stroke-width="3"/>
    <path d="M66 34Q80 18 94 34Q80 50 66 34" fill="#ffd65d"/><circle cx="80" cy="34" r="6" fill="#350d4c"/>`;
  return '';
}
export function portrait(index) {
  const color=houses[index]?.color || '#50e7ec';
  return `<svg class="portrait" aria-hidden="true" viewBox="-12 -12 184 184">
    <circle cx="80" cy="80" r="86" fill="#11151f" stroke="url(#brass)" stroke-width="4"/>
    <circle cx="80" cy="80" r="80" fill="${color}" stroke="#785026" stroke-width="2"/>
    <g style="clip-path:circle(79px at 80px 80px)">
      ${repeat(20,i=>`<path transform="rotate(${i*18} 80 80)" d="M80 80L67 -10H92Z" fill="#321339" opacity=".35"/>`)}
      ${index<0?traveller():mask(index,color)}
    </g>
    <circle cx="80" cy="80" r="80" fill="none" stroke="url(#brass)" stroke-width="4"/>
    ${repeat(4,i=>`<path d="M80 -11L88 -3L80 5L72 -3Z" fill="${color}" stroke="#fbd78d" stroke-width="2" transform="rotate(${i*90} 80 80)"/>`)}
  </svg>`;
}
