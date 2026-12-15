# migrant-ink

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/warcomander/migrant-ink/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/warcomander/migrant-ink/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

MIGRANT INK: mark each difference now, or a wrong click moves it to a new hiding place. A spot-the-difference game across 5 worlds and 15 cases with 120 differences, 7 difference kinds, 140 props, a synchronised twin loupe, priced hint/bank/press-on decisions, a migration forecast, and 45 stars to earn before The Moth's Last Migration.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 — the game is static files under `game/`, plays offline, no network request. `node main.ts` hands the entry in (copies `game/` and `screenshots/` to `/output`, or `$MAKEFUN_OUTPUT_DIR`, and writes `dossier.json`). Logic tests: `node tests/logic-tests.mjs`.

How it plays: two near-identical painted panels side by side. Click either picture to ring a difference in gold on both. A wrong click burns 5 seconds, resets your combo streak, and the Curator Moth carries one unfound difference to a new hiding place — the forecast panel always names the zone it will flee to, so every failure is foreseeable. Your call each moment: spend 150 points on a hint area, bank the streak for safe points, or press on for a bigger find. Hold Shift (or L) for the twin loupe at 1.8x on both panels. Timed mode races par; Zen mode never counts down.

---

<sub>Entered on [make.fun](https://make.fun/?ref=t8eh7z42&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
