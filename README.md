# twin-lanterns-entry

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/aigaii/twin-lanterns-entry/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/aigaii/twin-lanterns-entry/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**Twin Lanterns — Spot the Difference** — two lantern-lit pictures hang side by side, and somewhere between them a handful of things quietly changed: a lantern vanished, a cat turned pink, a boat drifted, a mushroom shrank. Find every difference before the clock runs out. Six hand-painted-by-code scenes (Lantern Festival, Harbor at Dusk, Blossom Garden, Snowy Village, Desert Oasis, Starry Observatory), each level denser and trickier than the last, with combos for fast finds, a time penalty for wild clicking, hints when you're truly stuck, and a D–S grade at the end of every round.

## Run it

Open `game/index.html` in a desktop browser. That's it — one self-contained file, zero dependencies, no network, works offline and from `file://`.

Watch it play itself: `game/index.html?demo=1&seed=7` (the autopilot clicks each difference through the real game logic). `?seed=N` fixes the random seed, `?level=N` starts at a later level.

## How to play

- **Click** a difference on either picture — found spots get ringed in green on both sides with a ✓.
- Differences are generated fresh every level: things **removed, recolored, moved, resized, swapped** for another object, or **flipped** — 6 on level 1, up to 10 on later levels.
- **Wrong click:** −5 seconds and your combo resets. **Fast finds** build a combo worth bonus points.
- **Hint (H or the 💡 button):** pulses a ring around one remaining difference, −50 points, 3 per game.
- **Timer:** clear the level to bank a time bonus (5 points per second left) and earn a grade — flawless is an **S**.
- **R** restart level · **M** mute. Sound is synthesized live with WebAudio — find chimes, wrong buzzes, hint sparkle, win arpeggio. No audio assets.

## The pictures

Every scene is drawn procedurally on canvas — gradient skies, layered hills, sparkle stars, and 18 kinds of objects (lanterns, boats, cats, snowmen, telescopes…) painted in code. No image assets, no external requests, 1280×480 desktop layout.

## Files

- `game/index.html` — the whole game.
- `main.ts` — hand-in program (Node 22, standard library only): copies `game/` and `screenshots/` to the output directory and writes `dossier.json`.
- `screenshots/` — real game states, first by name is the cover.
- `vendor/makefun-game.ts` — vendored make.fun dossier library.
