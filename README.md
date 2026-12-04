# Word Cascade

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/yitong070601-glitch/word-game/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/yitong070601-glitch/word-game/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

A word game that never sits still. Spell words on a 5×5 letter grid — and every word you spell makes its tiles **pop**, with fresh letters **cascading down** from above, so the board reinvents itself after every word. Chain words fast for combo multipliers, and every 5th word triggers a **Gold Rush** of rare high-value letters.

## How it plays

- **Title screen** — the twist is spelled out up front, with a full How to Play panel (rules, controls, scoring). Press Enter or hit PLAY.
- **Spell words** — click or drag across neighbouring tiles (including diagonals). Words need 3+ letters and must be real words from the built-in 2,400-word dictionary.
- **The cascade** — accepted words pop their tiles; letters above fall and new ones rain in. The board never runs dry, and every board is seeded with real playable words so you are never stuck staring at a dead grid.
- **Scoring** — Scrabble-style letter values, length bonuses (5+ letters ×1.5, 6+ ×2), and a combo multiplier up to ×5 for chaining words within 6 seconds. Gold tiles (J, Q, X, Z, K) are worth double.
- **Gold Rush** — every 5th accepted word rains rare gold letters onto the board for 10 seconds.
- **Levels** — hit the level target before the 2-minute timer runs out to level up: +25s and a fresh board with rarer letters.
- **Stuck?** — 💡 Hint highlights a word on the board (−10 pts), 🔀 Shuffle rearranges the tiles. Both recharge in seconds.
- **Results** — final score, level reached, words found, accuracy, best and longest word, and your full word list. Press R to play again.

## Controls

| Key | Action |
| --- | --- |
| Mouse / touch | Click or drag tiles to spell |
| Enter | Submit word |
| Esc / Backspace | Clear selection |
| H | Hint |
| S | Shuffle |
| R | Play again (results screen) |

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. No build step, no dependencies, no network requests at runtime — plain static files, with tiny WebAudio blips (mutable, no audio files).

## Structure

- `game/index.html` — title, play and results screens + styling
- `game/src/words.js` — the 2,400-word dictionary and Scrabble letter values
- `game/src/board.js` — board generation (seeded with real words), word search, gravity cascade
- `game/src/game.js` — state, scoring, combos, levels, Gold Rush, timer
- `game/src/render.js` — DOM rendering
- `game/src/shots.js` — screenshot presets (`?shot=start|play|mid|end`) driving the real game code
- `game/src/main.js` — input wiring (click, drag, keyboard), timer loop, sound
- `game/src/random.js` — deterministic seeded RNG
- `main.ts` — copies `game/` + `screenshots/` to `/output` and writes `dossier.json`
- `screenshots/` — 4 real renders: title, gameplay, mid-game, results
