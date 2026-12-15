import { startCase } from './campaign-state-and-case-setup.js';
import { finishCase } from './your-call-hint-bank-or-press-on.js';
// ?shot=cover|observatory|loupe|final stages the four screenshot states
// deterministically: same seed, same diffs, same crisis every render.
export function applyShot(state, shot) {
  if (shot === 'cover') {
    startCase(state, 2); // Clockwork Bakery finale, 7 differences
    state.diffs.slice(0, 3).forEach((d) => { d.found = true; });
    state.streak = 2; state.score = 1250; state.hintsLeft = 2;
    state.secondsLeft = 72; state.elapsed = 76; state.migrations = 1; state.wrong = 1; state.clicks = 4;
    state.message = ''; state.messageUntil = 0;
  } else if (shot === 'observatory') {
    startCase(state, 5); // Alpine Observatory finale, 8 differences
    state.diffs.slice(0, 4).forEach((d) => { d.found = true; });
    state.streak = 3; state.score = 2100; state.hintsLeft = 3;
    state.secondsLeft = 94; state.elapsed = 62; state.migrations = 0; state.clicks = 4;
  } else if (shot === 'loupe') {
    startCase(state, 8); // Neon Greenhouse finale, 9 differences
    state.diffs.slice(0, 2).forEach((d) => { d.found = true; });
    state.streak = 1; state.score = 640; state.hintsLeft = 2;
    state.secondsLeft = 101; state.elapsed = 55; state.migrations = 2; state.wrong = 2; state.clicks = 4;
    const visible = state.diffs.slice(2).find((d) => ['recoloured','grown','shrunk','striped','doubled'].includes(d.kind)
      && state.props.find((q) => q.id === d.propId).x < 480) || state.diffs[2];
    const p = state.props.find((q) => q.id === visible.propId);
    state.loupe = true;
    state.pointer = { x: 0, y: 0, lx: p.x, ly: p.y, inPanel: true };
  } else if (shot === 'final') {
    state.progress = Array.from({ length: 15 }, (_, i) => ({ stars: i % 5 === 3 ? 2 : 3, score: 900 + i * 120 }));
    state.totalStars = state.progress.reduce((n, p) => n + p.stars, 0);
    state.totalScore = state.progress.reduce((n, p) => n + p.score, 0);
    startCase(state, 14);
    state.diffs.forEach((d) => { d.found = true; });
    state.score = 2860; state.secondsLeft = 58; state.elapsed = 96; state.clicks = 12; state.wrong = 1; state.migrations = 1;
    finishCase(state, true);
    state.totalScore = state.progress.reduce((n, p) => n + (p ? p.score : 0), 0);
    state.screen = 'final';
  } else if (shot === 'codex' || shot === 'title') {
    startCase(state, 0);
    state.screen = shot;
  }
  return state;
}
