import { cards, suits } from './cards.js';
import { woodcut, repeat } from './woodcuts.js';

const paths = {
  ember:'M12 1C14 8 5 9 7 15Q4 13 5 9Q0 15 5 20Q7 23 12 23Q7 19 12 13Q12 17 15 18Q17 19 14 23C22 22 24 11 17 7Q18 11 16 12Q17 5 12 1Z',
  tide:'M2 17C11 16 8 1 18 4Q24 6 21 12Q21 8 17 9Q13 10 17 14Q19 16 23 14C20 20 14 20 11 17Q7 21 2 17M1 20Q7 22 11 19Q16 22 22 19Q16 25 11 21Q5 24 1 20Z',
  thorn:'M20 1Q19 5 21 9Q22 21 9 20L5 24L3 22L9 16L17 7L6 16C1 4 14 6 20 1Z',
  gilt:'M12 0L15 6L21 3L18 9L24 12L18 15L21 21L15 18L12 24L9 18L3 21L6 15L0 12L6 9L3 3L9 6ZM12 6L7 12L12 18L17 12Z',
  bolt:'M14 0L3 14H10L8 24L21 9H14L18 0Z',
  heart:'M12 22L3 13C-4 5 6 -2 12 5C18 -2 28 5 21 13Z',
  shield:'M12 1L22 5Q23 18 12 23Q1 18 2 5ZM12 5V19Q17 16 18 8Z',
  pause:'M5 4h5v16H5zM14 4h5v16H14z',
  close:'M5 3L12 10L19 3L21 5L14 12L21 19L19 21L12 14L5 21L3 19L10 12L3 5Z',
  play:'M6 3L21 12L6 21Z', next:'M2 3L12 12L2 21V16L7 12L2 8ZM12 3L22 12L12 21V16L17 12L12 8Z',
  crown:'M1 5L7 10L12 2L17 10L23 5L20 17H4ZM4 19H20V22H4Z',
  lantern:'M8 1H16V4H8ZM6 5H18Q25 12 18 18H6Q-1 12 6 5M8 19H16V21H13V24H11V21H8Z',
  music:'M1 9H6L12 4V20L6 15H1ZM14 7Q21 12 14 17V14Q17 12 14 10ZM17 3Q29 12 17 21V18Q25 12 17 6Z',
  muted:'M1 9H6L12 4V20L6 15H1ZM15 7L18 10L21 7L23 9L20 12L23 15L21 17L18 14L15 17L13 15L16 12L13 9Z',
  book:'M1 4Q6 2 11 5V21Q6 18 1 20ZM23 4Q18 2 13 5V21Q18 18 23 20Z',
  settings:'M10 1H14L15 4L17 5L20 4L22 8L20 10V14L22 16L20 20L17 19L15 20L14 23H10L9 20L7 19L4 20L2 16L4 14V10L2 8L4 4L7 5L9 4ZM12 7a5 5 0 1 0 .01 0Z',
  exchange:'M2 6H16L16 2L23 8L16 14V10H2ZM22 18H8V22L1 16L8 10V14H22Z',
  eye:'M0 12Q12 -4 24 12Q12 28 0 12M12 7a5 5 0 1 0 .01 0ZM12 9a3 3 0 1 0 .01 0Z',
  bond:'M7 2L12 9L17 2L24 12L17 22L12 15L7 22L0 12ZM7 7L4 12L7 17L10 12ZM17 7L14 12L17 17L20 12Z',
  trophy:'M5 2H19V5H23Q24 14 17 14L14 16V19H18V22H6V19H10V16L7 14Q0 14 1 5H5ZM18 12Q21 11 21 7H19ZM6 12L5 7H3Q3 11 6 12Z'
};
export const icon = (name, size=20) => `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" fill-rule="evenodd"><path d="${paths[name]}"/></svg>`;
const diamond = 'M0 -6L4 0L0 6L-4 0Z';
const corners = content => repeat(4,i=>`<g transform="translate(${i%2?160:0} ${i>1?220:0}) scale(${i%2?-1:1} ${i>1?-1:1})">${content}</g>`);
function brocade() {
  return `
  <rect x="1.5" y="1.5" width="157" height="217" rx="11" fill="url(#lacquer)" stroke="url(#brass)" stroke-width="3"/>
  <rect x="6" y="6" width="148" height="208" rx="7" fill="url(#weave)" stroke="#dc9840"/>
  <path d="M28 11H132L149 28V192L132 209H28L11 192V28Z" fill="none" stroke="#ffd682" stroke-width="1.6"/>
  ${corners(`<path d="M14 14H32L14 32ZM20 45Q32 19 55 20L50 24Q30 25 20 45" fill="#ffc463"/><path d="M80 31L68 16H26M16 37V88L24 97" stroke="#fab960" fill="none" stroke-width="2"/>`)}
  <g transform="translate(80,110)">
    ${repeat(2,i=>`<g transform="rotate(${i*180})"><path d="M0 -91Q11 -57 35 -55Q14 -48 0 -19Q-10 -41 -35 -55Q-8 -57 0 -91Z" fill="#c84626" stroke="#efaf50" stroke-width="2"/><path d="M0 -80L9 -54L0 -48L-9 -54Z" fill="#ffdc8e"/></g>`)}
    <circle r="56" fill="#102a3c" stroke="#f3bf67" stroke-width="2"/>
    ${repeat(24,i=>`<path d="M0 -52L5 -43L0 -33L-5 -43Z" transform="rotate(${i*15})" fill="${i%3?'#b87938':'#ffe8a3'}"/>`)}
    <circle r="36" fill="#7d281f" stroke="#ffd381" stroke-width="2"/>
    <path d="${paths.ember}" transform="translate(-31 -33) scale(2.58)" fill="url(#brass)"/>
  </g>`;
}
export function makePlates() {
  const animals = [...new Map(Object.values(cards).map(c=>[c.art,c.suit]))];
  return `<svg aria-hidden="true" width="0" height="0" style="position:absolute"><defs>
  <linearGradient id="brass" x1="0" y1="0" x2=".26" y2="1">
    <stop stop-color="#fff2b7"/><stop offset=".25" stop-color="#d9983d"/>
    <stop offset=".5" stop-color="#fff2ab"/><stop offset=".8" stop-color="#ac6022"/><stop offset="1" stop-color="#ffdb77"/>
  </linearGradient>
  <linearGradient id="lacquer" x2="1" y2="1"><stop stop-color="#17415b"/><stop offset=".53" stop-color="#09182c"/><stop offset="1" stop-color="#19445a"/></linearGradient>
  <pattern id="weave" width="20" height="16" patternUnits="userSpaceOnUse"><path fill="none" d="M-10 8L0 0L20 16L30 8M-10 8L0 16L20 0L30 8" stroke="#c0cfb7" opacity=".24"/></pattern>
  <radialGradient id="vellum" r=".73"><stop stop-color="#fffdf3"/><stop offset=".68" stop-color="#fff2ce"/><stop offset=".93" stop-color="#eac992"/><stop offset="1" stop-color="#ba8646"/></radialGradient>
  <g id="back">${brocade()}</g>
  ${animals.map(([art,suit])=>[0,1].map(n=>`<g id="cut-${art}${n}">${woodcut(art,suit,n)}</g>`).join('')).join('')}
  </defs></svg>`;
}
export const cardBack = () => '<svg class="back" aria-hidden="true" viewBox="0 0 160 220"><use href="#back"/></svg>';
export function describe(id) {
  const c=cards[id];
  return `${c.name}, ${suits[c.suit].name}, ${c.power} power, ${c.cost} energy. ${c.text}`;
}
export function face(id,mini=false) {
  const { name,suit,power,cost,art,text,rarity }=cards[id];
  const accent=suits[suit].ink, frame=rarity?'url(#brass)':'#693f29';
  return `<svg class="face" aria-hidden="true" viewBox="0 0 160 220">
    <rect x="1" y="1" width="158" height="218" rx="10" fill="#251d1a" stroke="#24160f" stroke-width="2"/>
    <rect x="3" y="3" width="154" height="214" rx="8" fill="url(#vellum)" stroke="${frame}" stroke-width="4"/>
    <rect x="7" y="7" width="146" height="206" rx="5" fill="none" stroke="${accent}" stroke-width="${rarity===2?2:1}"/>
    ${corners(`<path d="M5 24V10Q5 5 10 5H24L17 10H10V17Z" fill="${accent}"/><path d="M4 19L18 5" fill="none" stroke="${frame}" stroke-width="2"/>`)}
    <use href="#cut-${art}${+(rarity===2)}" transform="translate(1 16) scale(.78 .87)"/>
    <g fill="${accent}" stroke="#ffefc8" stroke-linejoin="round" stroke-width="4" paint-order="stroke">
      <text x="23" y="43" font-size="${mini?45:41}" font-weight="bold" text-anchor="middle">${power}</text>
      <path d="${paths[suit]}" transform="translate(10 45) scale(1.1)"/>
    </g>
    <g transform="translate(135 26)">
      <circle r="19" fill="#122537" stroke="#35231b" stroke-width="2"/>
      <circle r="18.2" fill="none" stroke="url(#brass)" stroke-width="2"/>
      <path d="${paths.bolt}" transform="translate(-17 -8) scale(.68)" fill="#7cefff"/>
      <text x="5" y="9" font-family="Arial,sans-serif" fill="#fff9d6" font-weight="bold" font-size="24" text-anchor="middle">${cost}</text>
    </g>
    <path d="M9 148L46 147L73 148L46 149Z M151 148L114 147L87 148L114 149Z" fill="${accent}"/>
    ${repeat(1+rarity,i=>`<path transform="translate(${80+(i-rarity*.5)*9} 148)" d="${diamond}" fill="${rarity===2?'#d78e19':accent}" stroke="#f6e6b0" stroke-width=".7"/>`)}
    <text x="80" y="173" font-size="${name.length>10?19:21}" text-anchor="middle" fill="#241918" font-weight="bold">${name}</text>
    <text x="80" y="194" font-family="Arial,sans-serif" font-weight="600" font-size="${text.length>19?12:13.4}" fill="#442b20" text-anchor="middle">${text}</text>
    <path d="M39 205L73 204L80 201L87 204L121 205L87 206L80 209L73 206Z" fill="${accent}" opacity=".77"/>
  </svg>`;
}
