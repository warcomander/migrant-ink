import { WORLDS, caseSpec } from './five-worlds-fifteen-cases.js';
import { makeDiffs } from './seven-difference-kinds.js';
import { timeLimit } from './timer-par-stars-and-grade.js';
// Whole game state in one object: campaign progress, the live case, and
// the transient feel (shake, flash, hint circle, particles).
export function newCampaign() {
  return {
    screen: 'title', mode: 'timed', muted: false,
    progress: Array(15).fill(null), totalStars: 0, totalScore: 0,
    caseIndex: 0, buttons: [], particles: [], pointer: { x: 0, y: 0, lx: 300, ly: 225, inPanel: false },
    loupe: false, crosshair: null, lastResult: null,
  };
}
export function startCase(state, caseIndex) {
  const spec = caseSpec(caseIndex);
  const world = WORLDS[spec.world];
  Object.assign(state, {
    screen: 'play', caseIndex, spec, world, props: world.props,
    seed: 11 + caseIndex * 13,
    diffs: makeDiffs(world.props, spec.diffs, 11 + caseIndex * 13),
    score: 0, streak: 0, wrong: 0, migrations: 0, clicks: 0,
    hintsLeft: spec.hints, hintProp: null, hintUntil: 0,
    elapsed: 0, secondsLeft: timeLimit(spec),
    shake: 0, flashProp: null, flashUntil: 0, message: '', messageUntil: 0,
    paused: false, finished: false,
  });
  return state;
}
export function saveProgress(state) {
  try { localStorage.setItem('migrant-ink', JSON.stringify({ progress: state.progress, totalStars: state.totalStars, totalScore: state.totalScore })); } catch {}
}
export function loadProgress(state) {
  try {
    const raw = localStorage.getItem('migrant-ink');
    if (!raw) return;
    const d = JSON.parse(raw);
    if (Array.isArray(d.progress) && d.progress.length === 15) {
      state.progress = d.progress; state.totalStars = d.totalStars || 0; state.totalScore = d.totalScore || 0;
    }
  } catch {}
}
