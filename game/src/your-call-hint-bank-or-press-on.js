import { hitDiff, propById } from './seven-difference-kinds.js';
import { migrateOneDifference } from './wrong-click-migrates-a-difference.js';
import { comboOf, findPays, bankPays, HINT_COST, WRONG_SECONDS } from './combo-streak-and-banked-points.js';
import { starsFor } from './timer-par-stars-and-grade.js';
import { burst, PANEL } from './panel-renderer-rings-and-particles.js';
import { sfx } from './webaudio-chime-buzz-and-jingle.js';
// Every priced decision in the game lives here: mark, hint, bank, press on.
// A wrong mark resets the streak, burns 5 seconds and migrates one
// unfound difference to a new hiding place.
export function markAt(state, lx, ly, t) {
  if (state.screen !== 'play' || state.paused || state.finished) return 'ignored';
  state.clicks += 1;
  const d = hitDiff(state.diffs, state.props, lx, ly);
  if (d) {
    const pays = findPays(state.streak);
    d.found = true; state.score += pays; state.streak += 1;
    const p = propById(state.props, d.propId);
    burst(state.particles, PANEL.leftX + p.x, PANEL.y + p.y, '#ffd23f');
    burst(state.particles, PANEL.rightX + p.x, PANEL.y + p.y, '#ffd23f');
    state.message = `+${pays} · ${p.name} ${d.kind} · combo x${comboOf(state.streak)}`;
    state.messageUntil = t + 1600;
    if (!state.muted) sfx.find(comboOf(state.streak));
    if (state.diffs.every((q) => q.found)) finishCase(state, true);
    return 'found';
  }
  state.wrong += 1; state.streak = 0; state.shake = 5;
  if (state.mode === 'timed') state.secondsLeft = Math.max(0, state.secondsLeft - WRONG_SECONDS);
  const moved = migrateOneDifference(state);
  if (moved) {
    state.flashProp = moved.to; state.flashUntil = t + 900;
    state.message = `WRONG · -${WRONG_SECONDS}s · a difference fled to ${moved.zone}`;
    if (!state.muted) { sfx.wrong(); sfx.migrate(); }
  } else {
    state.message = `WRONG · -${WRONG_SECONDS}s`;
    if (!state.muted) sfx.wrong();
  }
  state.messageUntil = t + 2000;
  if (state.mode === 'timed' && state.secondsLeft <= 0) finishCase(state, false);
  return 'wrong';
}
export function useHint(state, t) {
  if (state.hintsLeft <= 0 || state.finished) return false;
  const unfound = state.diffs.filter((d) => !d.found);
  if (!unfound.length) return false;
  state.hintsLeft -= 1;
  state.score = Math.max(0, state.score - HINT_COST);
  const d = unfound[(state.clicks + state.migrations) % unfound.length];
  state.hintProp = propById(state.props, d.propId);
  state.hintUntil = t + 2600;
  state.message = `HINT -${HINT_COST} · search inside the dashed circle`;
  state.messageUntil = t + 2000;
  if (!state.muted) sfx.hint();
  return true;
}
export function bankStreak(state, t) {
  const pays = bankPays(state.streak);
  if (!pays || state.finished) return false;
  state.score += pays; state.streak = 0;
  state.message = `BANKED +${pays} · streak safe, combo back to x1`;
  state.messageUntil = t + 1800;
  if (!state.muted) sfx.bank();
  return true;
}
export function pressOn(state, t) {
  state.message = `PRESSING ON · next find pays ${findPays(state.streak)}, a wrong click migrates one`;
  state.messageUntil = t + 1800;
  if (!state.muted) sfx.click();
  return true;
}
export function finishCase(state, won) {
  if (state.finished) return;
  state.finished = true;
  const found = state.diffs.filter((d) => d.found).length;
  const stars = won ? starsFor({ mode: state.mode, secondsLeft: state.secondsLeft, par: state.spec.par, wrong: state.wrong, migrations: state.migrations }) : 0;
  const timeBonus = won && state.mode === 'timed' ? Math.round(state.secondsLeft) * 5 : 0;
  state.score += timeBonus;
  state.lastResult = {
    won, found, total: state.diffs.length, stars, timeBonus,
    score: state.score, wrong: state.wrong, migrations: state.migrations,
    accuracy: state.clicks ? Math.round((found / state.clicks) * 100) : 100,
    elapsed: state.elapsed, caseIndex: state.caseIndex,
  };
  const prev = state.progress[state.caseIndex];
  if (!prev || stars > prev.stars) {
    state.totalStars += stars - (prev ? prev.stars : 0);
    state.progress[state.caseIndex] = { stars, score: state.score };
  }
  state.totalScore += state.score;
  state.screen = state.caseIndex === 14 && won ? 'final' : 'complete';
  if (!state.muted && won) sfx.complete();
}
