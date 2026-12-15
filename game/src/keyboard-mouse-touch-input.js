import { PANEL } from './panel-renderer-rings-and-particles.js';
// Mouse, touch and keyboard all reach the same mark/hint/bank actions.
// Arrow keys move a mirrored crosshair; Enter marks at the crosshair.
export function panelLocal(state, x, y) {
  for (const x0 of [PANEL.leftX, PANEL.rightX]) {
    const lx = x - x0, ly = y - PANEL.y;
    if (lx >= 0 && lx <= PANEL.w && ly >= 0 && ly <= PANEL.h) return { lx, ly };
  }
  return null;
}
export function attachInput(canvas, state, actions) {
  const toGame = (e) => {
    const r = canvas.getBoundingClientRect();
    return { x: (e.clientX - r.left) * 1280 / r.width, y: (e.clientY - r.top) * 720 / r.height };
  };
  canvas.addEventListener('pointermove', (e) => {
    const { x, y } = toGame(e);
    const local = panelLocal(state, x, y);
    state.pointer.x = x; state.pointer.y = y;
    if (local) { state.pointer.lx = local.lx; state.pointer.ly = local.ly; state.pointer.inPanel = true; }
    else state.pointer.inPanel = false;
    if (e.shiftKey) state.loupe = true;
  });
  canvas.addEventListener('pointerdown', (e) => {
    const { x, y } = toGame(e);
    actions.click(x, y, performance.now());
  });
  window.addEventListener('keydown', (e) => {
    const k = e.key.toLowerCase();
    if (k === 'shift') state.loupe = true;
    else if (k === 'l') state.loupe = !state.loupe;
    else if (k === 'h') actions.hint(performance.now());
    else if (k === 'b') actions.bank(performance.now());
    else if (k === 'm') state.muted = !state.muted;
    else if (k === 'p' || k === 'escape') actions.pause();
    else if (k.startsWith('arrow') || 'wasd'.includes(k)) {
      e.preventDefault();
      if (!state.crosshair) state.crosshair = { lx: 300, ly: 225 };
      const step = e.shiftKey ? 28 : 14;
      if (k === 'arrowleft' || k === 'a') state.crosshair.lx -= step;
      if (k === 'arrowright' || k === 'd') state.crosshair.lx += step;
      if (k === 'arrowup' || k === 'w') state.crosshair.ly -= step;
      if (k === 'arrowdown' || k === 's') state.crosshair.ly += step;
      state.crosshair.lx = Math.max(0, Math.min(600, state.crosshair.lx));
      state.crosshair.ly = Math.max(0, Math.min(450, state.crosshair.ly));
      state.pointer.lx = state.crosshair.lx; state.pointer.ly = state.crosshair.ly; state.pointer.inPanel = true;
    } else if (k === 'enter' || k === ' ') {
      e.preventDefault();
      actions.confirm(performance.now());
    }
  });
  window.addEventListener('keyup', (e) => { if (e.key.toLowerCase() === 'shift') state.loupe = false; });
}
