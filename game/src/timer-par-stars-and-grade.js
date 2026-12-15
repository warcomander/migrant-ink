// Par, stars and the final grade. Timed mode counts down from par + 60;
// Zen mode never counts down and stars come from accuracy alone.
export function timeLimit(spec) { return spec.par + 60; }
export function starsFor({ mode, secondsLeft, par, wrong, migrations }) {
  if (mode === 'zen') return wrong === 0 ? 3 : wrong <= 3 ? 2 : 1;
  let stars = 1;
  if (secondsLeft >= 20) stars += 1;
  if (secondsLeft >= par * 0.35 && wrong <= 2) stars += 1;
  if (migrations >= 6 && stars > 1) stars -= 1;
  return Math.max(1, Math.min(3, stars));
}
export function gradeFor(stars, totalStars) {
  const r = stars / totalStars;
  return r >= 0.9 ? 'S' : r >= 0.75 ? 'A' : r >= 0.55 ? 'B' : 'C';
}
export function fmtTime(sec) {
  const s = Math.max(0, Math.ceil(sec));
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
}
