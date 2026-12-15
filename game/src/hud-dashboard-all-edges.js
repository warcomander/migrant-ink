import { comboOf, yourCallPrices } from './combo-streak-and-banked-points.js';
import { mothIntent } from './wrong-click-migrates-a-difference.js';
import { fmtTime } from './timer-par-stars-and-grade.js';
// Dashboard on every edge: the decision banner, timer vs par, found
// counter, migration forecast, moth intent and the priced YOUR CALL panel
// are all visible in one frame, mid-crisis, never behind a menu.
export const DECISION = 'MARK IT NOW, OR A WRONG CLICK MOVES IT';
export function text(ctx, s, x, y, size, col, align = 'left', weight = 800) {
  ctx.font = `${weight} ${size}px "Trebuchet MS", Verdana, sans-serif`;
  ctx.textAlign = align; ctx.textBaseline = 'middle';
  ctx.fillStyle = col; ctx.fillText(s, x, y);
}
export function panelBox(ctx, x, y, w, h, fill) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 12);
  ctx.fillStyle = fill; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = '#2b3a67'; ctx.stroke();
}
export function drawHud(ctx, state, t) {
  const spec = state.spec, found = state.diffs.filter((d) => d.found).length;
  const total = state.diffs.length, remaining = total - found;
  ctx.fillStyle = '#10182e'; ctx.fillRect(0, 0, 1280, 720);
  // top row chips
  panelBox(ctx, 16, 10, 372, 44, '#1b2748');
  text(ctx, 'MIGRANT INK', 32, 26, 24, '#ffd23f');
  text(ctx, `Case ${spec.index + 1}/15 · ${state.world.name} · ${state.world.keeper}`, 32, 46, 15, '#cfe0ff', 'left', 700);
  panelBox(ctx, 404, 10, 472, 44, '#1b2748');
  text(ctx, `FOUND ${found}/${total} · ${remaining} REMAIN`, 640, 26, 23, '#ffffff', 'center');
  text(ctx, '●'.repeat(found) + '○'.repeat(remaining), 640, 46, 15, '#ffd23f', 'center');
  panelBox(ctx, 892, 10, 372, 44, '#1b2748');
  const clock = state.mode === 'zen' ? fmtTime(state.elapsed) : fmtTime(state.secondsLeft);
  const danger = state.mode === 'timed' && state.secondsLeft < 20;
  text(ctx, `${state.mode === 'zen' ? 'ZEN' : 'TIME'} ${clock}`, 908, 26, 24, danger ? '#ff6b6b' : '#ffffff');
  text(ctx, `par ${fmtTime(spec.par)} · score ${state.score} · combo x${comboOf(state.streak)}`, 908, 46, 15, '#cfe0ff', 'left', 700);
  // decision banner, same sentence as the title
  ctx.beginPath(); ctx.roundRect(16, 62, 1248, 46, 10);
  const bg = ctx.createLinearGradient(0, 62, 1280, 108);
  bg.addColorStop(0, '#7c2d5e'); bg.addColorStop(0.5, '#b23a6d'); bg.addColorStop(1, '#7c2d5e');
  ctx.fillStyle = bg; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#ffd23f'; ctx.stroke();
  text(ctx, DECISION, 640, 86, 31, '#fff7e0', 'center', 900);
  // bottom dashboard
  const by = 578, bh = 124;
  panelBox(ctx, 16, by, 384, bh, '#1b2748');
  const intent = mothIntent(state);
  text(ctx, `MIGRATION FORECAST · ${remaining} STILL HIDING`, 32, by + 22, 17, '#ef5d8f');
  if (intent) {
    text(ctx, `Next wrong click moves 1 of ${remaining} unfound`, 32, by + 48, 17, '#ffffff', 'left', 700);
    text(ctx, `to ${intent.zone}.`, 32, by + 72, 17, '#ffd23f', 'left', 700);
    text(ctx, `CURATOR MOTH INTENT: moves the smallest`, 32, by + 98, 14.5, '#cfe0ff', 'left', 700);
    text(ctx, `difference · migrations survived: ${state.migrations}`, 32, by + 112, 14.5, '#cfe0ff', 'left', 700);
  } else {
    text(ctx, 'Every difference is ringed. The Moth is beaten.', 32, by + 52, 17, '#7be495', 'left', 700);
  }
  // YOUR CALL: three priced choices
  panelBox(ctx, 412, by, 456, bh, '#232f57');
  text(ctx, 'YOUR CALL', 640, by + 20, 19, '#ffd23f', 'center', 900);
  const prices = yourCallPrices(state);
  const opts = [
    { id: 'hint', label: 'HINT', line1: `-${prices.hint.cost} pts`, line2: `${prices.hint.left} left · area`, col: '#2bb3a3', dis: prices.hint.left <= 0 },
    { id: 'bank', label: 'BANK STREAK', line1: `+${prices.bank.pays} pts now`, line2: prices.bank.pays ? 'streak safe' : 'find 1 first', col: '#f2b705', dis: !prices.bank.pays },
    { id: 'press', label: 'PRESS ON', line1: `next find ${prices.press.pays}`, line2: `wrong = migrate`, col: '#ef5d8f', dis: false },
  ];
  state.buttons = state.buttons.filter((b) => !['hint', 'bank', 'press'].includes(b.id));
  opts.forEach((o, i) => {
    const x = 428 + i * 148, y = by + 36, w = 136, h = 78;
    ctx.beginPath(); ctx.roundRect(x, y, w, h, 10);
    ctx.fillStyle = o.dis ? '#39415e' : o.col; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = '#10182e'; ctx.stroke();
    const fg = o.dis ? '#8b95b5' : '#141b33';
    text(ctx, o.label, x + w / 2, y + 20, 16.5, fg, 'center', 900);
    text(ctx, o.line1, x + w / 2, y + 44, 15.5, fg, 'center', 800);
    text(ctx, o.line2, x + w / 2, y + 64, 13.5, fg, 'center', 700);
    if (!o.dis) state.buttons.push({ id: o.id, x, y, w, h });
  });
  // right ledger: campaign progress
  panelBox(ctx, 880, by, 384, bh, '#1b2748');
  text(ctx, `CAMPAIGN · ${state.totalStars}/45 STARS`, 896, by + 22, 17, '#ffd23f');
  for (let i = 0; i < 15; i++) {
    const x = 908 + (i % 5) * 68, y = by + 46 + Math.floor(i / 5) * 23;
    const done = state.progress[i] != null, cur = i === spec.index;
    ctx.beginPath(); ctx.arc(x, y, 10, 0, Math.PI * 2);
    ctx.fillStyle = cur ? '#ef5d8f' : done ? '#ffd23f' : '#39415e'; ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = '#10182e'; ctx.stroke();
    text(ctx, String(i + 1), x, y + 1, 12, cur || done ? '#141b33' : '#cfe0ff', 'center', 900);
  }
  text(ctx, `final: The Moth's Last Migration`, 896, by + 112, 14.5, '#cfe0ff', 'left', 700);
  // enumeration strip: every depth number in the title, visible again
  text(ctx, '5 WORLDS × 3 CASES · 120 DIFFERENCES · 7 KINDS · 140 PROPS · 39 SHAPES · TWIN LOUPE 1.8× · 45 STARS · ZEN + TIMED',
    640, 711, 14.5, '#8fa3d9', 'center', 800);
}

