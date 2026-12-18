// Each ledger entry is a playable card. The same definitions drive play, intent,
// tooltips and the printed faces. Ink names select the woodcut on the face.
export const suits = {
  ember: { name: 'Ember', ink: '#ad2819', light: '#ff7753', rule: 'Burn life immediately, even from a losing lane.' },
  tide:  { name: 'Tide',  ink: '#075b84', light: '#63d7ff', rule: 'Draw more cards or ward off incoming damage.' },
  thorn: { name: 'Thorn', ink: '#17603a', light: '#86e296', rule: 'Poison subtracts power here for the next two rounds.' },
  gilt:  { name: 'Gilt',  ink: '#945211', light: '#ffc65a', rule: 'Bank extra energy or turn a good placement into power.' },
};

export const cards = {};
function print(id, name, suit, art, power, cost, text, effects, rarity = 0) {
  cards[id] = { id, name, suit, art, power, cost, text, effects, rarity };
}

print('spark', 'Spark Kit', 'ember', 'fox', 2, 1, 'Deal 1 damage.', { burn: 1 });
print('fox', 'Cinder Fox', 'ember', 'fox', 5, 2, 'Deal 1 damage.', { burn: 1 }, 1);
print('swift', 'Fire Swift', 'ember', 'bird', 4, 2, '+3 if played first here.', { lead: 3 });
print('flare', 'Ashwing', 'ember', 'bird', 7, 3, 'Deal 2 damage.', { burn: 2 }, 1);
print('vixen', 'Lantern Fox', 'ember', 'fox', 5, 2, 'With ally, deal 3.', { ambush: 3 }, 2);
print('phoenix', 'Pyrewing', 'ember', 'bird', 9, 3, 'Deal 2. Draw 1.', { burn: 2, draw: 1 }, 2);

print('pool', 'Ripplefin', 'tide', 'koi', 3, 1, 'Draw 1 card.', { draw: 1 });
print('koi', 'Moon Koi', 'tide', 'koi', 4, 2, 'Gain 2 shield.', { ward: 2 }, 1);
print('snow', 'Mist Crane', 'tide', 'crane', 5, 2, 'Shield 1. Draw 1.', { ward: 1, draw: 1 });
print('crane', 'Frost Crane', 'tide', 'crane', 7, 3, 'Gain 3 shield.', { ward: 3 }, 1);
print('ocean', 'Astral Koi', 'tide', 'koi', 5, 2, 'Shield 2. Draw 2.', { ward: 2, draw: 2 }, 2);
print('storm', 'Storm Heron', 'tide', 'crane', 7, 3, 'Shield 3. +3 if lit.', { ward: 3, lit: 3 }, 2);

print('asp', 'Vine Asp', 'thorn', 'snake', 2, 1, 'Poison 1 here.', { poison: 1 });
print('buck', 'Briar Buck', 'thorn', 'stag', 6, 2, '+2 if alone.', { solo: 2 });
print('coil', 'Jade Viper', 'thorn', 'snake', 4, 2, 'Poison 2 here.', { poison: 2 }, 1);
print('stag', 'Thornhart', 'thorn', 'stag', 8, 3, 'Poison 2 here.', { poison: 2 }, 1);
print('adder', 'Lotus Asp', 'thorn', 'snake', 6, 2, 'Poison 3 here.', { poison: 3 }, 2);
print('elk', 'Elder Stag', 'thorn', 'stag', 9, 3, '+4 with any ally.', { pair: 4 }, 2);

print('coin', 'Penny Owl', 'gilt', 'owl', 2, 1, '+1 next energy.', { bank: 1 });
print('cat', 'Goldpaw', 'gilt', 'tiger', 4, 2, '+4 in the lit lane.', { lit: 4 });
print('owl', 'Sun Owl', 'gilt', 'owl', 5, 2, '+1 next energy.', { bank: 1 }, 1);
print('tiger', 'Dawn Tiger', 'gilt', 'tiger', 7, 3, '+4 with any ally.', { pair: 4 }, 1);
print('crown', 'Crown Owl', 'gilt', 'owl', 6, 2, '+2 next energy.', { bank: 2 }, 2);
print('regent', 'High Regent', 'gilt', 'tiger', 8, 3, '+5 if lit. Draw 1.', { lit: 5, draw: 1 }, 2);

export const starter = 'fox spark swift flare koi snow pool crane buck stag coil asp coin cat owl tiger'.split(' ');
export const houses = [
  { name:'Miyo', house:'Reed', motif:'crane', color:'#57ccd9', life:13,
    deck:'pool pool snow koi snow crane pool swift cat coin spark asp buck owl swift' },
  { name:'Lord Iro', house:'Coin', motif:'owl', color:'#fabc51', life:16,
    deck:'coin coin cat cat owl owl tiger tiger pool fox buck asp swift spark flare' },
  { name:'Yana', house:'Briar', motif:'stag', color:'#79de93', life:18,
    deck:'coil asp buck buck stag stag coil asp adder spark swift tiger cat snow koi' },
  { name:'Lady Kaen', house:'Cinder', motif:'fox', color:'#ff6744', life:20,
    deck:'spark fox flare swift spark fox vixen flare coin owl cat crane asp stag tiger' },
  { name:'The Regent', house:'Eclipse', motif:'tiger', color:'#d095ff', life:23,
    deck:'elk stag adder fox phoenix flare crown coin tiger regent snow pool crane coil vixen cat' },
];
export const levels = ['Calm', 'Keen', 'Fierce'];
