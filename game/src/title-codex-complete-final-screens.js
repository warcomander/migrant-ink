import { text, panelBox, DECISION } from './hud-dashboard-all-edges.js';
import { WORLDS, caseSpec, CASE_TITLES } from './five-worlds-fifteen-cases.js';
import { drawPanel } from './panel-renderer-rings-and-particles.js';
import { fmtTime, gradeFor } from './timer-par-stars-and-grade.js';
// Title (with live twin panels behind it), the 15-case codex ledger, the
// case-complete verdict and the final grade screen.
function button(ctx, state, id, x, y, w, h, label, col, size = 21) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 12);
  ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#10182e'; ctx.stroke();
  text(ctx, label, x + w / 2, y + h / 2 + 1, size, '#141b33', 'center', 900);
  state.buttons.push({ id, x, y, w, h });
}
function frame(ctx) { ctx.fillStyle = '#10182e'; ctx.fillRect(0, 0, 1280, 720); }
export function drawTitle(ctx, state, t) {
  frame(ctx);
  // live twin panels of case 1 behind the title: the game, not a menu
  drawPanel(ctx, state, 'left', t); drawPanel(ctx, state, 'right', t);
  ctx.fillStyle = 'rgba(10,16,36,0.72)'; ctx.fillRect(0, 0, 1280, 720);
  text(ctx, 'MIGRANT INK', 640, 92, 84, '#ffd23f', 'center', 900);
  text(ctx, DECISION, 640, 152, 30, '#fff7e0', 'center', 900);
  text(ctx, 'The Curator Moth carries every difference you miss to a new hiding place.', 640, 192, 21, '#cfe0ff', 'center', 700);
  text(ctx, '5 worlds · 15 cases · 120 differences · 7 kinds · 140 props · 45 stars', 640, 228, 21, '#8fa3d9', 'center', 800);
  button(ctx, state, 'play-timed', 390, 278, 500, 64, '▶  PLAY · TIMED (par + 60s)', '#ffd23f', 24);
  button(ctx, state, 'play-zen', 390, 358, 500, 56, 'PLAY · ZEN (no countdown)', '#2bb3a3', 21);
  button(ctx, state, 'codex', 390, 430, 500, 56, 'CASE CODEX · 15 CASES', '#ef5d8f', 21);
  panelBox(ctx, 290, 514, 700, 118, 'rgba(27,39,72,0.95)');
  text(ctx, 'Click either picture to mark a difference. H hint · B bank streak', 640, 546, 19, '#ffffff', 'center', 700);
  text(ctx, 'Hold Shift / L twin loupe · P pause · M mute · arrows + Enter keyboard mark', 640, 578, 19, '#ffffff', 'center', 700);
  text(ctx, "Final case: The Moth's Last Migration · Aurora Carnival", 640, 610, 18, '#ffd23f', 'center', 800);
  text(ctx, state.totalStars ? `campaign so far: ${state.totalStars}/45 stars · score ${state.totalScore}` : 'a fresh campaign: 45 stars on the table', 640, 668, 18, '#8fa3d9', 'center', 700);
}
export function drawCodex(ctx, state, t) {
  frame(ctx);
  text(ctx, 'CASE CODEX', 640, 52, 46, '#ffd23f', 'center', 900);
  text(ctx, '15 cases · 120 differences · every wrong click migrates one', 640, 94, 20, '#cfe0ff', 'center', 700);
  WORLDS.forEach((w, wi) => {
    const y = 128 + wi * 104;
    panelBox(ctx, 60, y, 1160, 92, '#1b2748');
    text(ctx, `${wi + 1}. ${w.name}`, 84, y + 28, 23, '#ffffff');
    text(ctx, `keeper ${w.keeper} · ${w.props.length} props`, 84, y + 58, 16, '#8fa3d9', 'left', 700);
    for (let s = 0; s < 3; s++) {
      const ci = wi * 3 + s, spec = caseSpec(ci), done = state.progress[ci];
      const x = 470 + s * 248;
      ctx.beginPath(); ctx.roundRect(x, y + 12, 232, 68, 10);
      ctx.fillStyle = done ? '#2e4a2e' : '#232f57'; ctx.fill();
      ctx.lineWidth = 2; ctx.strokeStyle = done ? '#7be495' : '#39415e'; ctx.stroke();
      text(ctx, `Case ${ci + 1} · ${spec.diffs} diffs · par ${fmtTime(spec.par)}`, x + 116, y + 32, 15.5, '#ffffff', 'center', 800);
      text(ctx, CASE_TITLES[wi][s], x + 116, y + 54, 14.5, '#ffd23f', 'center', 700);
      text(ctx, done ? '★'.repeat(done.stars) + '☆'.repeat(3 - done.stars) : '☆☆☆', x + 116, y + 72, 14, '#ffd23f', 'center');
      state.buttons.push({ id: 'case-' + ci, x, y: y + 12, w: 232, h: 68 });
    }
  });
  button(ctx, state, 'back-title', 490, 656, 300, 48, '← TITLE', '#ffd23f', 20);
}
export function drawComplete(ctx, state, t) {
  frame(ctx);
  drawPanel(ctx, state, 'left', t); drawPanel(ctx, state, 'right', t);
  ctx.fillStyle = 'rgba(10,16,36,0.78)'; ctx.fillRect(0, 0, 1280, 720);
  const r = state.lastResult;
  text(ctx, r.won ? 'CASE CLOSED' : 'THE MOTH ESCAPES', 640, 110, 56, r.won ? '#7be495' : '#ff6b6b', 'center', 900);
  text(ctx, `Case ${r.caseIndex + 1} · ${state.spec.title} · ${state.world.name}`, 640, 158, 23, '#ffffff', 'center', 800);
  text(ctx, '★'.repeat(r.stars) + '☆'.repeat(3 - r.stars), 640, 212, 54, '#ffd23f', 'center');
  panelBox(ctx, 390, 256, 500, 208, '#1b2748');
  const rows = [
    ['differences ringed', `${r.found}/${r.total}`],
    ['score (incl. time bonus +' + r.timeBonus + ')', String(r.score)],
    ['accuracy', r.accuracy + '%'],
    ['wrong clicks', String(r.wrong)],
    ['migrations survived', String(r.migrations)],
    ['campaign stars', `${state.totalStars}/45`],
  ];
  rows.forEach(([k, v], i) => {
    text(ctx, k, 420, 288 + i * 30, 19, '#cfe0ff', 'left', 700);
    text(ctx, v, 860, 288 + i * 30, 19, '#ffffff', 'right', 900);
  });
  if (r.caseIndex < 14) button(ctx, state, 'next-case', 390, 492, 500, 60, `NEXT · CASE ${r.caseIndex + 2} ▶`, '#ffd23f', 23);
  button(ctx, state, 'retry-case', 390, 566, 240, 52, 'RETRY', '#2bb3a3', 20);
  button(ctx, state, 'codex', 650, 566, 240, 52, 'CODEX', '#ef5d8f', 20);
}
export function drawFinal(ctx, state, t) {
  frame(ctx);
  drawPanel(ctx, state, 'left', t); drawPanel(ctx, state, 'right', t);
  ctx.fillStyle = 'rgba(10,16,36,0.8)'; ctx.fillRect(0, 0, 1280, 720);
  const grade = gradeFor(state.totalStars, 45);
  text(ctx, "THE MOTH'S LAST MIGRATION", 640, 84, 48, '#ffd23f', 'center', 900);
  text(ctx, 'every difference ringed, every hiding place known', 640, 126, 21, '#cfe0ff', 'center', 700);
  text(ctx, grade, 640, 226, 130, '#7be495', 'center', 900);
  text(ctx, `${state.totalStars}/45 stars · campaign score ${state.totalScore}`, 640, 308, 26, '#ffffff', 'center', 900);
  // 15-case ledger
  panelBox(ctx, 240, 344, 800, 196, '#1b2748');
  text(ctx, 'CAMPAIGN LEDGER · 15 CASES · 120 DIFFERENCES', 640, 372, 19, '#ffd23f', 'center', 900);
  for (let i = 0; i < 15; i++) {
    const x = 300 + (i % 5) * 150, y = 416 + Math.floor(i / 5) * 44;
    const done = state.progress[i];
    text(ctx, `Case ${i + 1}`, x, y, 16, '#cfe0ff', 'center', 700);
    text(ctx, done ? '★'.repeat(done.stars) + '☆'.repeat(3 - done.stars) : '☆☆☆', x, y + 20, 16, '#ffd23f', 'center');
  }
  button(ctx, state, 'codex', 390, 572, 500, 58, 'PLAY AGAIN · CASE CODEX', '#ffd23f', 22);
  button(ctx, state, 'back-title', 490, 646, 300, 48, '← TITLE', '#2bb3a3', 19);
}
export function drawPause(ctx, state) {
  ctx.fillStyle = 'rgba(10,16,36,0.78)'; ctx.fillRect(0, 0, 1280, 720);
  text(ctx, 'PAUSED', 640, 280, 64, '#ffd23f', 'center', 900);
  text(ctx, 'the Moth waits, wings folded', 640, 332, 21, '#cfe0ff', 'center', 700);
  button(ctx, state, 'resume', 490, 380, 300, 56, '▶ RESUME', '#ffd23f', 22);
  button(ctx, state, 'codex', 490, 452, 300, 52, 'CASE CODEX', '#ef5d8f', 20);
}
