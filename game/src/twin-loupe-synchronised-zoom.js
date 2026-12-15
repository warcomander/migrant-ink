import { PANEL } from './panel-renderer-rings-and-particles.js';
// The twin loupe: hold Shift or press L and both panels magnify the same
// spot at 1.8x, so a tiny difference can be compared without losing place.
export function drawTwinLoupe(ctx, state, drawPanelFn, t) {
  if (!state.loupe || !state.pointer.inPanel) return;
  const { lx, ly } = state.pointer;
  for (const side of ['left', 'right']) {
    const x0 = side === 'left' ? PANEL.leftX : PANEL.rightX;
    const cx = x0 + lx, cy = PANEL.y + ly, R = 86;
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.clip();
    ctx.fillStyle = '#10182e'; ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
    ctx.translate(cx, cy); ctx.scale(1.8, 1.8); ctx.translate(-cx, -cy);
    drawPanelFn(ctx, state, side, t);
    ctx.restore();
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.lineWidth = 6; ctx.strokeStyle = '#2bb3a3'; ctx.stroke();
    ctx.lineWidth = 2; ctx.strokeStyle = '#23203a'; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx + R * 0.72, cy + R * 0.72); ctx.lineTo(cx + R * 1.12, cy + R * 1.12);
    ctx.lineWidth = 11; ctx.lineCap = 'round'; ctx.strokeStyle = '#8a5a33'; ctx.stroke();
  }
}
