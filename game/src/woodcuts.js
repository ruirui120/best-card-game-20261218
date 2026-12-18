// The eight animal prints share pigments with their suit, with a second
// printing of the sky and stars on the gilded reward cards.
const ink = '#1f2130', ivory = '#fff5ce', amber = '#ffbe49';
const palette = {
  ember: ['#821b23','#e13c1e','#ff7e24','#ffc850'],
  tide:  ['#103962','#067aa0','#3bc9d4','#98ecdf'],
  thorn: ['#103d39','#117053','#6fbb5b','#d3df68'],
  gilt:  ['#69301c','#c55d14','#fda624','#ffe17a'],
};
const group = (fill,paths) => '<path fill="'+fill+'" d="'+paths+'"/>';
const mirror = content => content + '<g transform="translate(200) scale(-1 1)">'+content+'</g>';
export const repeat = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join('');
function fox([dark,red,orange,gold]) {
  return `
  <g transform="translate(9,0) rotate(-6 100 85)">
  ${group(ink,'M43 16 Q62 20 85 44 L114 44 Q134 22 161 10 L151 73 L162 91 L153 90 L166 107 Q127 112 106 141 Q99 149 93 140 Q62 108 29 106 L46 90 L35 90 L47 71Z')}
  ${mirror(`
    ${group(red,'M47 21 Q73 33 90 54 L54 83Z')}
    ${group(dark,'M52 32 L80 58 L56 75Z')}
    ${group(ivory,'M56 43 L69 60 L64 56 L71 69 L57 71Z')}
    ${group(orange,'M39 103 L56 86 L44 87 L74 53 L100 46 L100 140 L70 116Z')}
  `)}
  ${group(red,'M100 45 Q73 46 55 81 L83 107 L100 136 L118 108 L144 77 Q122 47 100 45')}
  ${mirror(`
    ${group(ivory,'M38 104 L62 88 L54 88 L64 79 L83 93 L100 128 L100 141 Q76 112 38 104')}
    ${group('#ffc482','M43 102 L64 97 L59 101 L83 110 L97 134 Q76 110 43 102')}
    ${group(ink,'M55 76 L73 84 Q90 84 91 104 L84 98 Q67 96 55 76')}
    ${group(amber,'M69 86 Q75 86 84 93 Q74 92 69 86')}
    ${group(ivory,'M74 72 Q82 69 88 82 Q76 78 74 72 M84 108 L95 118 L88 95Z')}
    ${group(dark,'M64 101 L78 103 L88 115Z M69 109 L81 110 L89 119Z')}
    <path d="M83 116L47 110M83 120L51 121" stroke="${ink}" stroke-width="1.4"/>
  `)}
  ${group(gold,'M100 48 L109 63 L100 84 L91 63Z M100 87 L104 93 L100 101 L96 93Z')}
  ${group(ivory,'M100 56 L104 64 L100 75 L96 64Z M100 107 L112 133 L100 142 L88 133Z')}
  ${group(ink,'M92 127 Q100 123 108 127 Q103 136 100 135 Q95 135 92 127')}
  </g>`;
}
function koi([dark,blue,aqua,mint]) {
  return `
  <g transform="rotate(-15 102 84)">
  ${group(dark,'M101 69 Q57 48 60 87 Q37 102 36 123 L54 113 L45 134 Q71 130 82 107 L84 139 Q98 137 112 121 Q101 103 110 90 Q140 68 152 76 Q158 64 156 54 L173 43 L138 44Z')}
  ${group(aqua,'M101 88 L67 77 Q56 94 41 117 L60 106 L50 129 Q81 112 101 88 M82 103 L87 133 L107 120Z')}
  ${group(ink,'M103 125 Q58 112 65 69 Q67 32 111 27 Q143 22 169 52 L164 60 Q122 49 109 78 Q104 93 121 102 Q147 120 174 99 Q151 141 103 125')}
  ${group(ivory,'M109 122 Q56 106 73 60 Q83 28 115 30 Q144 29 161 51 Q120 44 106 73 Q99 91 120 106 Q142 119 161 111 Q136 133 109 122')}
  ${group('#fa6326','M86 43 Q109 19 143 38 L154 47 Q130 40 109 63 L88 69Z M69 79 L78 86 L85 81 L105 95 L119 106 L105 108 L99 117 Q78 112 69 79 M113 121 L140 117 L151 118 L132 124Z')}
  ${repeat(4,i=>repeat(3,j=>`<path transform="rotate(${i*19} 118 75) translate(${j*9},${j%2*4})" d="M73 74q3-14 11-5" fill="none" stroke="${dark}" stroke-width="1.5" opacity=".6"/>`))}
  ${group(ink,'M115 89 Q99 61 113 48 Q123 33 150 42 L168 53 L151 59Z M96 112 Q121 112 138 90 Q105 100 99 87Z')}
  ${group('#f79531','M113 53 Q127 34 163 53 L150 56 L117 80Z M100 109 L121 99 L104 94Z')}
  ${group(ivory,'M114 73 L122 50 L144 49 L125 61 L120 79Z')}
  <path d="M132 109 Q166 77 188 109 Q161 106 151 132 Q144 119 127 118Z" fill="${ivory}" stroke="${ink}" stroke-width="3"/>
  ${group('#ee5429','M142 110 Q160 90 180 105 Q160 102 150 124Z')}
  </g>
  ${group(ink,'M44 64 Q40 45 66 42 Q72 26 102 33 Q135 39 129 62 Q129 80 107 89 Q79 96 58 82 Q45 75 44 64')}
  ${group(ivory,'M48 64 Q47 49 69 46 Q79 30 101 36 Q134 46 120 70 Q102 102 57 76Z')}
  ${group('#fc6024','M50 59 Q59 45 72 48 Q81 28 110 41 L117 55 L103 70 L90 59 L68 65Z')}
  <path d="M64 71 Q87 85 108 64 M54 63 Q35 74 39 96 M58 68 Q42 105 68 101 M114 43 Q130 81 96 82" stroke="${ink}" fill="none" stroke-width="2.6"/>
  <circle cx="76" cy="54" r="9" fill="${ivory}"/><circle cx="75" cy="54" r="6.6" fill="${ink}"/><circle cx="73" cy="52" r="2" fill="white"/>
  `;
}
function stag([dark,green,lime,light]) {
  return `
    <g transform="translate(5 1)">
    ${mirror(`
      <path d="M90 81 Q87 60 63 51 Q46 47 37 35 M64 52 Q50 27 58 13 M76 58 Q67 42 76 29 M86 70 L88 48" stroke="${dark}" stroke-width="8" fill="none"/>
      <path d="M89 76 Q85 59 62 51 Q46 47 38 35 M65 52 Q50 27 58 12 M76 58 Q67 42 76 28 M86 70 L88 47" stroke="${amber}" stroke-width="3.7" fill="none"/>
      ${group(dark,'M98 82 Q83 65 44 66 Q55 92 83 90 L65 123 L94 148 L100 146Z')}
      ${group(lime,'M54 70 Q71 71 87 85 Q62 86 54 70')}
      ${group(green,'M100 84 L78 93 L66 132 L100 147Z')}
      ${group(light,'M87 97 L70 123 L81 118 L76 132 L88 124 L100 144 L100 109Z')}
    `)}
    ${group(dark,'M73 79 L84 62 L100 58 L116 62 L127 79 L113 123 L100 135 L87 123Z')}
    ${group(green,'M77 79 L100 61 L123 79 L110 112 L100 127 L90 112Z')}
    ${mirror(`
       ${group(ivory,'M77 78 L85 84 L97 115 L99 105 L100 128 L89 120Z')}
       ${group(ink,'M78 84 L90 88 L93 99 L83 94Z')}
       ${group(amber,'M82 87 L89 90 L90 94 L85 92Z')}
    `)}
    ${group(amber,'M100 51 L108 72 L100 97 L92 72Z M100 33 L104 41 L100 51 L96 41Z')}
    ${group(dark,'M100 63 L104 72 L100 82 L96 72Z')}
    ${group(ink,'M92 117 Q100 112 108 117 L100 125Z')}
    </g>`;
}
function owl([brown,ochre,gold,light]) {
  return `<g transform="translate(6)">
  ${group(ink,'M42 27 L82 45 L100 42 L118 45 L158 27 L145 73 Q167 129 100 148 Q33 129 55 73Z')}
  ${group(brown,'M48 33 L84 49 L100 46 L116 49 L152 33 L142 77 Q159 121 100 143 Q41 121 58 77Z')}
  ${mirror(`
    ${group(ochre,'M100 75 L62 83 L49 127 L76 117 L70 133 L94 119 L100 143Z')}
    ${group(light,'M100 81 L70 101 L81 119 L84 114 L91 131 L95 127 L100 144Z')}
    ${group(ivory,'M100 76 Q89 48 54 59 Q33 90 71 104 L97 116 L100 109Z')}
    <circle cx="74" cy="78" r="21" fill="${ink}"/>
    <circle cx="74" cy="78" r="15" fill="${gold}"/>
    <circle cx="74" cy="78" r="10" fill="${ink}"/>
    <circle cx="70" cy="74" r="3" fill="white"/>
    ${group(ink,'M36 43 L80 57 L100 77 L100 85 L78 68 L57 61Z')}
    ${group(gold,'M47 48 L85 57 L100 73 L100 80 L79 62Z')}
  `)}
  ${group(amber,'M100 33 L109 52 L100 69 L91 52Z M100 79 L110 94 L100 112 L90 94Z')}
  ${group(ink,'M100 44 L104 52 L100 60 L96 52Z M101 83 L108 94 L100 108Z M91 116L100 121L109 116L100 129Z')}
  </g>`;
}
function bird([dark,red,orange,gold]) {
  return `
  <g transform="translate(8 -5) rotate(9 100 80)">
  ${mirror(`
  ${group(ink,'M103 149 L66 105 Q39 102 30 81 L51 86 Q28 68 26 53 L44 63 Q27 37 42 19 Q47 39 101 78Z')}
  ${group(red,'M100 140 L71 103 L43 92 L69 96 Q37 81 32 61 L62 79 Q30 49 41 29 L100 83Z')}
  ${group(gold,'M40 38 Q51 65 83 77 L94 105 L66 75 L80 98 L50 83 L79 106 L68 105 L100 135 L100 82Z')}
  ${group(ivory,'M50 48 Q63 57 91 73 L94 87Z M58 118 Q83 122 88 142Z')}
  `)}
  ${group(dark,'M62 61 Q61 41 81 38 L97 31 L104 13 L113 27 L126 11 L119 34 L150 23 L123 48 L139 44 L114 62 L117 98 L100 131 L78 96 L90 55Z')}
  ${group(orange,'M64 55 L82 42 L101 36 L104 26 L109 35 L119 24 L115 40 L139 29 L117 47 L128 46 L108 60 L113 95 L98 120 L84 91 L98 51Z')}
  ${group(ivory,'M64 54 L83 43 L93 56 L86 48Z M99 57 L114 49 L102 61 L107 89 L100 106 L92 88Z')}
  ${group(ink,'M85 44 L111 39 L96 49Z')}
  </g>`;
}
function crane([dark,blue,aqua,mint]) {
  return `
  ${group(dark,'M102 143 Q45 127 32 79 L49 88 L40 61 L88 82 L113 73 L169 24 L165 60 L176 50 Q165 110 124 132 L165 139Z')}
  ${mirror(`<g transform="translate(0,1)">${repeat(6,i=>`<path transform="rotate(${-i*8},99,124)" d="M97 124 Q58 97 50 42 Q74 69 100 78Z" fill="${i%2?mint:ivory}" stroke="${dark}" stroke-width="2"/>` )}</g>`)}
  <path d="M111 132 Q150 117 112 83 T104 39" stroke="${ink}" stroke-width="31" fill="none"/>
  <path d="M111 132 Q149 117 112 83 T104 39" stroke="${ivory}" stroke-width="24" fill="none"/>
  ${group(ink,'M67 43 L94 26 Q119 15 127 46 L174 73 L117 55 L100 56Z')}
  ${group(ivory,'M75 41 L97 27 Q116 22 123 42 L113 42 L103 38 L94 47Z')}
  ${group(amber,'M124 48 L169 70 L122 53Z')}
  ${group('#e74622','M85 35 Q102 8 119 31Z')}
  <circle cx="113" cy="44" r="3.2" fill="${amber}"/>
  ${group(aqua,'M92 50 Q73 67 120 101 Q88 72 99 49Z M102 128 L119 119 L96 123 L83 114 L94 133 L115 141 L124 126Z')}
  `;
}
function snake([dark,green,lime,light]) {
  return `
  <path stroke="${ink}" stroke-width="31" d="M42 129 C119 72 178 149 140 130 S48 97 88 71 L133 47" fill="none"/>
  <path stroke="${green}" stroke-width="24" d="M42 129 C119 72 178 149 140 130 S48 97 88 71 L133 47" fill="none"/>
  <path stroke="${light}" stroke-width="6" stroke-dasharray="6 6" d="M42 129 C119 72 178 149 140 130 S48 97 88 71 L133 47" fill="none"/>
  ${group(ink,'M100 112 Q104 86 70 62 Q31 24 103 27 Q195 8 156 69 L134 108Z')}
  ${group(lime,'M106 106 Q114 89 77 58 Q44 31 109 32 Q183 15 151 69 L131 101Z')}
  ${group(dark,'M92 52 L132 37 L158 39 L128 63 L151 58 L124 80 L138 77 L116 103Z')}
  ${group(ivory,'M100 84 L94 107 L90 87 L72 87 L66 104 L62 79Z')}
  ${group(ink,'M56 86 L55 63 L87 44 L136 49 L117 66 L97 88Z')}
  ${group(green,'M59 81 L59 65 L90 47 L128 51 L111 65 L94 83Z')}
  ${group(light,'M76 61 L105 54 L88 70Z M61 76 L70 70 L68 76Z')}
  ${group(ink,'M81 58 L94 57 L86 68Z')}
  ${group('#e94528','M73 87 Q74 105 54 109 L57 117 L49 111 L40 115 L45 107 Q67 104 68 87Z')}
  `;
}
function tiger([brown,ochre,gold,light]) {
  return `<g transform="translate(8 -1)">
  ${mirror(`
  <circle cx="57" cy="52" r="22" fill="${ink}"/><circle cx="57" cy="52" r="15" fill="${ochre}"/><circle cx="57" cy="52" r="9" fill="${ivory}"/>`)}
  ${group(ink,'M100 26 L142 44 L156 81 L166 104 L150 102 L154 121 L128 121 L112 142 L88 142 L72 121 L46 121 L50 102 L34 104 L44 81 L58 44Z')}
  ${group(gold,'M100 29 L139 47 L153 82 L159 98 L144 96 L150 117 L127 117 L110 137 L90 137 L73 117 L50 117 L56 96 L41 98 L47 82 L61 47Z')}
  ${mirror(`
    ${group(ivory,'M51 70 L79 66 L94 88 L84 93 L97 108 L100 135 L89 136 L73 113 L54 112 L63 90Z')}
    ${group(ink,'M59 47 L86 65 L70 47 L77 40 L94 62 L88 40 L100 32 L100 73 L85 53 L79 64 L68 60 L53 64Z M53 67 L80 75 L91 89 L73 86Z M47 82 L75 94 L62 96 L80 106 L54 100 L45 94 L57 94Z M61 109 L79 112 L72 117Z')}
    ${group(amber,'M68 76 L78 78 L84 85 L75 82Z')}
    ${group(brown,'M91 72 L85 95 L73 103 L95 100Z')}
    <path d="M83 114 L38 118 M83 119 L54 128" stroke="${ink}" stroke-width="2"/>
  `)}
  ${group(ivory,'M100 30 L106 45 L100 63 L94 45Z')}
  ${group(ink,'M85 104 L100 100 L115 104 L102 115 L102 120 L113 124 L100 123 L87 124 L98 120 L98 115Z')}
  </g>`;
}
const prints = { fox, bird, koi, crane, stag, snake, owl, tiger };
function flecks() {
  return repeat(24,i => {
    const t=i*.917;
    const x=106+Math.cos(t)*(61+i%5*5), y=79+Math.sin(t)*(63+i%4*2);
    return `<path d="M${x.toFixed(1)} ${y.toFixed(1)}l2 -4 1 3 3 1 -3 1 -1 4 -2 -4 -3 -1Z" fill="${i%2?ivory:amber}"/>`;
  });
}
export function woodcut(art, suit, rare = false) {
  const pigments = palette[suit];
  const [dark,mid,bright,pale] = pigments;
  return `
  <circle cx="106" cy="82" r="70" fill="none" stroke="${dark}" stroke-width="1"/>
  <circle cx="106" cy="82" r="67.5" fill="${rare ? ink : mid}" stroke="${amber}" stroke-width="2"/>
  <circle cx="106" cy="82" r="63" fill="${rare ? dark : bright}" />
  <circle cx="106" cy="82" r="58" fill="${rare ? mid : pale}" />
  <path fill="${dark}" opacity=".48" d="M41 92 L67 46 L90 81 L135 47 L169 89 L160 117 L106 149 L53 114Z"/>
  ${repeat(2,i=>`<g transform="${i?'translate(210) scale(-1 1)':''}">
    <path fill="${dark}" d="M32 130Q19 116 24 97L40 112Q26 93 33 82L46 94L46 69L66 114L87 151Z"/>
    <path fill="${mid}" d="M39 138L15 109L45 124L25 91L62 112L55 79L104 150Z"/>
  </g>`)}
  ${prints[art](pigments)}
  ${repeat(2,i=>`<g transform="${i?'translate(210) scale(-1 1)':''}">
    <path fill="${dark}" d="M12 139 Q25 127 38 134 Q21 118 19 114 Q36 112 62 134 L49 119 Q75 144 113 147 L113 152 L52 152Z"/>
    ${repeat(4,j=>`<path fill="none" stroke="${j%2?bright:ivory}" stroke-width="1.6" transform="translate(${j*9} ${j})" d="M18 134Q35 131 39 143T69 148"/>`)}
    <path fill="${mid}" d="M157 138Q178 138 179 124Q175 113 169 120Q166 124 173 124Q168 131 164 124C160 113 182 107 184 124Q183 136 173 140Z"/>
  </g>`)}
  ${flecks()}`;
}
