import { paintProp } from './prop-painters-thirty-nine-shapes.js';
// One painted panel: backdrop, shelves, props, gold rings on found
// differences, the hint area circle and ink particles. The right panel
// applies each difference kind to its prop; the left never changes.
export const PANEL = { w: 600, h: 450, y: 118, leftX: 16, rightX: 664 };
function backdrop(ctx, world, t) {
  const g = ctx.createLinearGradient(0, 0, 0, PANEL.h);
  g.addColorStop(0, world.sky[0]); g.addColorStop(1, world.sky[1]);
  ctx.fillStyle = g; ctx.fillRect(0, 0, PANEL.w, PANEL.h);
  ctx.fillStyle = world.wall; ctx.fillRect(0, 96, PANEL.w, 282);
  ctx.fillStyle = world.floor; ctx.fillRect(0, 378, PANEL.w, 72);
  ctx.fillStyle = 'rgba(255,255,255,0.14)';
  for (let i = 0; i < 5; i++) ctx.fillRect(30 + i * 118, 104, 84, 266);
  ctx.fillStyle = world.trim;
  for (const y of [116, 222, 342]) ctx.fillRect(14, y, PANEL.w - 28, 10);
  ctx.fillRect(0, 378, PANEL.w, 8);
  // bunting / string lights across the top of every world
  for (let i = 0; i < 12; i++) {
    const x = 26 + i * 50, y = 22 + Math.sin(i * 1.3 + t * 0.001) * 4 + (i % 2) * 10;
    ctx.strokeStyle = 'rgba(35,32,58,0.5)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x - 25, y - 12); ctx.quadraticCurveTo(x, y + 8, x + 25, y - 12); ctx.stroke();
    ctx.fillStyle = ['#f2b705', '#ef5d8f', '#2bb3a3', '#fff3d6'][i % 4];
    ctx.beginPath(); ctx.arc(x, y + 4, 6, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#23203a'; ctx.lineWidth = 2; ctx.stroke();
  }
  if (world.backdrop === 'observatory' || world.backdrop === 'carnival') {
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    for (let i = 0; i < 46; i++) { const x = (i * 137) % 600, y = (i * 89) % 190; ctx.fillRect(x, y, 3, 3); }
  }
  if (world.backdrop === 'carnival') {
    const ag = ctx.createLinearGradient(0, 0, 600, 130);
    ag.addColorStop(0, 'rgba(43,179,163,0)'); ag.addColorStop(.5, 'rgba(43,179,163,0.4)'); ag.addColorStop(1, 'rgba(142,91,214,0)');
    ctx.fillStyle = ag; ctx.beginPath(); ctx.moveTo(0, 96);
    for (let x = 0; x <= 600; x += 40) ctx.lineTo(x, 60 + Math.sin(x * 0.02 + t * 0.0006) * 26);
    ctx.lineTo(600, 0); ctx.lineTo(0, 0); ctx.fill();
  }
  if (world.backdrop === 'library' || world.backdrop === 'greenhouse') {
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    for (let i = 0; i < 26; i++) { const x = (i * 173 + ((t * 0.02) % 60)) % 600, y = (i * 67) % 430; ctx.beginPath(); ctx.arc(x, y, 3 + (i % 3), 0, Math.PI * 2); ctx.fill(); }
  }
}
export function drawPanel(ctx, state, side, t) {
  const x0 = side === 'left' ? PANEL.leftX : PANEL.rightX;
  ctx.save();
  ctx.translate(x0, PANEL.y);
  if (state.shake > 0) ctx.translate(Math.sin(t * 0.09) * state.shake, 0);
  ctx.beginPath(); ctx.roundRect(0, 0, PANEL.w, PANEL.h, 14); ctx.clip();
  backdrop(ctx, state.world, t);
  const diffByProp = new Map(state.diffs.map((d) => [d.propId, d]));
  for (const p of state.props) {
    const d = side === 'right' ? diffByProp.get(p.id) : null;
    paintProp(ctx, p, d ? d.kind : null);
  }
  // hint area: a generous circle, never a pinpoint
  if (state.hintUntil > t && state.hintProp) {
    ctx.beginPath(); ctx.arc(state.hintProp.x, state.hintProp.y, 92, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(242,183,5,0.16)'; ctx.fill();
    ctx.setLineDash([10, 8]); ctx.lineWidth = 4; ctx.strokeStyle = '#f2b705'; ctx.stroke(); ctx.setLineDash([]);
  }
  // gold rings on found differences, both panels
  for (const d of state.diffs) {
    if (!d.found) continue;
    const p = state.props.find((q) => q.id === d.propId);
    ctx.beginPath(); ctx.arc(p.x, p.y, Math.max(34, p.s * 0.95), 0, Math.PI * 2);
    ctx.lineWidth = 6; ctx.strokeStyle = '#ffd23f'; ctx.stroke();
    ctx.lineWidth = 2; ctx.strokeStyle = '#7c4a03'; ctx.stroke();
  }
  // migration flash on the prop a difference just fled to (right only)
  if (side === 'right' && state.flashProp && state.flashUntil > t) {
    const p = state.flashProp, r = 30 + (state.flashUntil - t) * 0.05;
    ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
    ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(239,93,143,0.85)'; ctx.stroke();
  }
  ctx.restore();
  ctx.beginPath(); ctx.roundRect(x0, PANEL.y, PANEL.w, PANEL.h, 14);
  ctx.lineWidth = 5; ctx.strokeStyle = '#f2b705'; ctx.stroke();
  ctx.lineWidth = 2; ctx.strokeStyle = '#23203a'; ctx.stroke();
}
export function drawParticles(ctx, particles) {
  for (const pt of particles) {
    ctx.globalAlpha = Math.max(0, pt.life);
    ctx.fillStyle = pt.col;
    ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
}
export function burst(particles, x, y, col) {
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2, v = 1.2 + (i % 5) * 0.55;
    particles.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 1, r: 3 + (i % 3) * 2, life: 1, col });
  }
}
