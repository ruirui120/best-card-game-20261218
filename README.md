[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/ruirui120/best-card-game-20261218/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/ruirui120/best-card-game-20261218/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

# Emberledger

Five masked houses control the Lantern River. You arrive at the night market with a sixteen-card deck and 30 life. Beat the houses in order to take the Regent’s crown.

## How to play

Serve the static `game/` directory with any local HTTP server. For example, from the repository root run `python3 -m http.server 8080 --directory game` and open [the table](http://localhost:8080/) in desktop Chrome. The game needs no install, compilation or internet connection.

Pick **Calm**, **Keen** or **Fierce** and start a **New Run**. Calm is the gentlest introduction. The rival commits a card first. Their remaining energy tells you how much they can still play after you end your turn.

1. **Read your hand.** The large number at top left is power. The lightning badge gives the energy cost. You draw back to five cards each round. Your energy refreshes to 5 in round one, 6 in round two and 7 thereafter, capped at 8 with bonuses.
2. **Choose a crossing.** Each player has two slots per lane. Select a card to see the projected totals against the current board. Two cards of the same suit in a lane form a bond worth 2 extra power. Your first play each round draws a replacement. Trade one unwanted card per round for free.
3. **End your turn.** The rival spends any remaining energy. Lanes clash from left to right. A win deals 2 damage, plus 1 for every 3 points of advantage, up to 4. Ties deal nothing. The lit lane adds 2 more damage and the lantern moves one lane right each round, wrapping to the left. After round seven, every winning lane deals 1 more damage for each overtime round.
4. **Survive the crossing.** The first duelist to reach zero life loses immediately. Played cards go to the discard pile between rounds. Empty draw piles refill from shuffled discards. After each victory, choose one of three rare cards and recover up to 12 life. In the last duel, the Regent gets 2 extra power in the lit lane when they occupy it.

| Suit | Tactics |
| --- | --- |
| Ember | Burn the rival on play. Stack a Lantern Fox behind an ally for an ambush. |
| Tide | Draw replacements or gain shields that absorb damage for the current round. |
| Thorn | Poison the opposing lane for the next two rounds. Try poisoning the lantern’s next stop. |
| Gilt | Bank energy for the next round or score extra power with a well-placed ally. |

## Controls

| Action | Mouse | Keyboard |
| --- | --- | --- |
| Select or deselect | Click a card | 1–5 |
| Play | Click a lane or drag the card onto it | Arrow keys, then Enter |
| Inspect a lane | Click without a selection | Arrows and Enter without a selection |
| Trade a selected card | Trade card | T |
| End turn | End Turn | Space |
| Inspect deck and discard | Click the piles | D |
| Choose a reward | Click the new card | 1–3 |
| Rules | Book or How to Play | H |
| Pause or resume | Pause or Resume | Esc or P |
| Mute or restore audio | Speaker | M |
| Navigate menus | Click a button | Tab, Shift+Tab, Enter |

## Features

- 24 original cards, eight illustrated spirits, four suits and three frame rarities.
- Five house decks, a rotating lantern and three opponent difficulty levels. The rival evaluates power, damage, bonds, future energy and alternative sequences without seeing your hand.
- Animated card deals, flips, impact sparks, original SVG artwork and a synthesized Web Audio score. Settings include sound and animation speed. The game respects reduced motion.
- Automatic local saves preserve the current run, discovered rivals, settings and best finish. **Save & Quit** returns to the title. **Continue** resumes the saved turn.
- Append `?seed=851` to replay a deal. The four entries in [shots.json](shots.json) open reproducible gallery views without changing saved progress. The defeat screen is also available at `?shot=loss`.

## Verify and package

Use Node.js 22.18 or later. The tests and packager use the standard library and the competition’s vendored dossier helper.

```sh
node tests/duel.test.mjs
mkdir -p /tmp/card-out
MAKEFUN_OUTPUT_DIR=/tmp/card-out node main.ts
```

The output contains the playable game, four JPEGs and the canonical `dossier.json`. Without the environment variable, the destination is `/output`.

[View the make.fun card game bounty](https://make.fun/bounty/best-card-game-20261218-0000)
