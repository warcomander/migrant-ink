// MIGRANT INK: mark each difference now, or a wrong click moves it to a
// new hiding place. 5 worlds, 15 cases, 120 differences, 7 difference
// kinds, 140 props, 39 shapes, 45 stars, twin loupe, Zen and Timed modes.
import { newCampaign, startCase, saveProgress, loadProgress } from './campaign-state-and-case-setup.js';
import { drawHud, text } from './hud-dashboard-all-edges.js';
import { drawPanel, drawParticles, PANEL } from './panel-renderer-rings-and-particles.js';
import { drawTwinLoupe } from './twin-loupe-synchronised-zoom.js';
import { drawTitle, drawCodex, drawComplete, drawFinal, drawPause } from './title-codex-complete-final-screens.js';
import { markAt, useHint, bankStreak, pressOn, finishCase } from './your-call-hint-bank-or-press-on.js';
import { attachInput, panelLocal } from './keyboard-mouse-touch-input.js';
import { applyShot } from './deterministic-seed-and-shot-states.js';
import { ensureAudio, sfx } from './webaudio-chime-buzz-and-jingle.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');
const state = newCampaign();
loadProgress(state);
startCase(state, 0);
state.screen = 'title';
const shot = new URLSearchParams(location.search).get('shot');
if (shot) applyShot(state, shot);
window.__migrantInk = state; // test hook: live state for automated play

function announce() {
  if (state.screen === 'play') {
    const found = state.diffs.filter((d) => d.found).length;
    status.textContent = `Case ${state.caseIndex + 1}, ${state.world.name}: ${found} of ${state.diffs.length} differences found, score ${state.score}.`;
  }
}
const actions = {
  click(x, y, t) {
    ensureAudio();
    for (const b of state.buttons) {
      if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) { press(b.id, t); return; }
    }
    if (state.screen === 'play' && !state.paused) {
      const local = panelLocal(state, x, y);
      if (local) { markAt(state, local.lx, local.ly, t); announce(); saveProgress(state); }
    }
  },
  hint(t) { if (state.screen === 'play' && !state.paused) useHint(state, t); },
  bank(t) { if (state.screen === 'play' && !state.paused) bankStreak(state, t); },
  pause() { if (state.screen === 'play') state.paused = !state.paused; },
  confirm(t) {
    ensureAudio();
    if (state.screen === 'title') { startCase(state, 0); return; }
    if (state.screen === 'complete' && state.caseIndex < 14) { startCase(state, state.caseIndex + 1); return; }
    if (state.screen === 'play' && !state.paused && state.crosshair) {
      markAt(state, state.crosshair.lx, state.crosshair.ly, t); announce(); saveProgress(state);
    }
  },
};
function press(id, t) {
  if (!state.muted) sfx.click();
  if (id === 'play-timed') { state.mode = 'timed'; startCase(state, firstUnfinished()); }
  else if (id === 'play-zen') { state.mode = 'zen'; startCase(state, firstUnfinished()); }
  else if (id === 'codex') { state.paused = false; state.screen = 'codex'; }
  else if (id === 'back-title') { startCase(state, 0); state.screen = 'title'; }
  else if (id === 'next-case') startCase(state, state.caseIndex + 1);
  else if (id === 'retry-case') startCase(state, state.caseIndex);
  else if (id === 'resume') state.paused = false;
  else if (id === 'hint') useHint(state, t);
  else if (id === 'bank') bankStreak(state, t);
  else if (id === 'press') pressOn(state, t);
  else if (id.startsWith('case-')) startCase(state, Number(id.slice(5)));
  announce();
}
function firstUnfinished() {
  const i = state.progress.findIndex((p) => !p);
  return i === -1 ? 0 : i;
}
attachInput(canvas, state, actions);

let last = performance.now();
function frame(t) {
  const dt = Math.min(0.05, (t - last) / 1000); last = t;
  state.buttons = [];
  if (state.screen === 'play' && !state.paused && !state.finished && !shot) {
    state.elapsed += dt;
    if (state.mode === 'timed') {
      state.secondsLeft -= dt;
      if (state.secondsLeft <= 0) { state.secondsLeft = 0; finishCase(state, false); saveProgress(state); }
    }
  }
  if (state.shake > 0) state.shake = Math.max(0, state.shake - dt * 14);
  for (const pt of state.particles) { pt.x += pt.vx; pt.y += pt.vy; pt.vy += 0.05; pt.life -= dt * 1.4; }
  state.particles = state.particles.filter((pt) => pt.life > 0);

  if (state.screen === 'title') drawTitle(ctx, state, t);
  else if (state.screen === 'codex') drawCodex(ctx, state, t);
  else if (state.screen === 'complete') drawComplete(ctx, state, t);
  else if (state.screen === 'final') drawFinal(ctx, state, t);
  else {
    drawHud(ctx, state, t);
    drawPanel(ctx, state, 'left', t);
    drawPanel(ctx, state, 'right', t);
    drawTwinLoupe(ctx, state, drawPanel, t);
    drawParticles(ctx, state.particles);
    // mirrored keyboard crosshair on both panels
    if (state.crosshair && state.screen === 'play') {
      for (const x0 of [PANEL.leftX, PANEL.rightX]) {
        const cx = x0 + state.crosshair.lx, cy = PANEL.y + state.crosshair.ly;
        ctx.strokeStyle = '#ef5d8f'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(cx, cy, 18, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx - 26, cy); ctx.lineTo(cx + 26, cy);
        ctx.moveTo(cx, cy - 26); ctx.lineTo(cx, cy + 26); ctx.stroke();
      }
    }
    if (state.message && t < state.messageUntil) {
      ctx.beginPath(); ctx.roundRect(340, 528, 600, 40, 10);
      ctx.fillStyle = 'rgba(16,24,46,0.92)'; ctx.fill();
      ctx.lineWidth = 2; ctx.strokeStyle = '#ffd23f'; ctx.stroke();
      text(ctx, state.message, 640, 549, 18, '#fff7e0', 'center', 800);
    }
    if (state.paused) drawPause(ctx, state);
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
announce();
