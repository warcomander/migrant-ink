// Thirty hand-drawn prop shapes, all procedural canvas: no images, no
// network. Every painter takes a palette colour, a flip flag and a stripe
// flag, because those are three of the seven difference kinds.
export const PALETTE = ['#e4572e', '#2e86e4', '#f2b705', '#2bb3a3', '#8e5bd6', '#3fae4a', '#f4f1e6', '#ef5d8f'];
const INK = '#23203a';
function shape(ctx, fill, path) { ctx.beginPath(); path(); ctx.fillStyle = fill; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke(); }
function circ(ctx, x, y, r, fill) { shape(ctx, fill, () => ctx.arc(x, y, r, 0, Math.PI * 2)); }
function rect(ctx, x, y, w, h, r, fill) { shape(ctx, fill, () => ctx.roundRect(x, y, w, h, r)); }
function tri(ctx, x, y, w, h, fill) { shape(ctx, fill, () => { ctx.moveTo(x, y - h / 2); ctx.lineTo(x - w / 2, y + h / 2); ctx.lineTo(x + w / 2, y + h / 2); ctx.closePath(); }); }
function line(ctx, x1, y1, x2, y2, w, col) { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineWidth = w; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.stroke(); }
function stripes(ctx, x, y, w, h) {
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 6); ctx.clip();
  ctx.strokeStyle = 'rgba(35,32,58,0.55)'; ctx.lineWidth = 5;
  for (let i = -2; i < 6; i++) { ctx.beginPath(); ctx.moveTo(x + i * 14, y + h); ctx.lineTo(x + i * 14 + 18, y); ctx.stroke(); }
  ctx.restore();
}
const PAINTERS = {
  jar(c, s, col) { rect(c, -s * .42, -s * .5, s * .84, s, 9, col); rect(c, -s * .34, -s * .72, s * .68, s * .26, 5, '#8a5a33'); circ(c, -s * .14, -s * .08, s * .13, 'rgba(255,255,255,.75)'); },
  bottle(c, s, col) { rect(c, -s * .3, -s * .25, s * .6, s * .85, 10, col); rect(c, -s * .13, -s * .72, s * .26, s * .5, 5, col); rect(c, -s * .3, s * .05, s * .6, s * .3, 3, '#fff7e0'); },
  loaf(c, s, col) { shape(c, col, () => c.ellipse(0, s * .1, s * .62, s * .42, 0, 0, Math.PI * 2)); line(c, -s * .3, -s * .12, -s * .12, s * .08, 4, INK); line(c, 0, -s * .18, s * .18, s * .02, 4, INK); },
  croissant(c, s, col) { shape(c, col, () => c.ellipse(0, 0, s * .66, s * .34, -.35, 0, Math.PI * 2)); line(c, -s * .34, -s * .3, -s * .2, s * .3, 4, INK); line(c, s * .1, -s * .36, s * .24, s * .24, 4, INK); },
  cake(c, s, col) { rect(c, -s * .58, -s * .05, s * 1.16, s * .55, 7, col); rect(c, -s * .44, -s * .48, s * .88, s * .45, 7, '#fff3d6'); circ(c, 0, -s * .62, s * .17, '#d7263d'); line(c, 0, -s * .76, s * .14, -s * .92, 3, '#3fae4a'); },
  clock(c, s, col) { circ(c, 0, 0, s * .58, '#fff7e0'); circ(c, 0, 0, s * .58, 'rgba(0,0,0,0)'); c.beginPath(); c.arc(0, 0, s * .58, 0, Math.PI * 2); c.lineWidth = 7; c.strokeStyle = col; c.stroke(); line(c, 0, 0, 0, -s * .38, 5, INK); line(c, 0, 0, s * .3, s * .14, 5, INK); circ(c, 0, 0, 4, INK); },
  lamp(c, s, col) { line(c, 0, -s * .95, 0, -s * .45, 4, INK); tri(c, 0, -s * .12, s * 1.15, s * .72, col); circ(c, 0, s * .3, s * .2, '#ffe89a'); },
  plant(c, s, col) { tri(c, 0, s * .32, s * .8, s * .62, '#b5651d'); for (const a of [-.9, -.45, 0, .45, .9]) { c.save(); c.rotate(a); shape(c, col, () => c.ellipse(0, -s * .42, s * .16, s * .48, 0, 0, Math.PI * 2)); c.restore(); } },
  book(c, s, col) { rect(c, -s * .42, -s * .6, s * .84, s * 1.2, 5, col); rect(c, -s * .42, -s * .6, s * .2, s * 1.2, 5, 'rgba(0,0,0,.25)'); rect(c, -s * .05, -s * .34, s * .34, s * .4, 3, '#fff3d6'); },
  fish(c, s, col) { shape(c, col, () => c.ellipse(-s * .08, 0, s * .58, s * .34, 0, 0, Math.PI * 2)); tri(c, s * .62, 0, s * .5, s * .72, col); circ(c, -s * .36, -s * .08, s * .09, INK); },
  star(c, s, col) { shape(c, col, () => { for (let i = 0; i < 10; i++) { const r = i % 2 ? s * .3 : s * .62, a = -Math.PI / 2 + i * Math.PI / 5; const x = Math.cos(a) * r, y = Math.sin(a) * r; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.closePath(); }); },
  moon(c, s, col) { shape(c, col, () => { c.arc(0, 0, s * .55, Math.PI * .35, Math.PI * 1.65); c.quadraticCurveTo(s * .42, 0, Math.cos(Math.PI * .35) * s * .55, Math.sin(Math.PI * .35) * s * .55); c.closePath(); }); },
  telescope(c, s, col) { c.save(); c.rotate(-.55); rect(c, -s * .75, -s * .2, s * 1.5, s * .4, 9, col); rect(c, s * .55, -s * .27, s * .34, s * .54, 6, '#f2b705'); c.restore(); line(c, 0, s * .1, -s * .42, s * .78, 6, INK); line(c, 0, s * .1, s * .42, s * .78, 6, INK); },
  wheel(c, s, col) { c.beginPath(); c.arc(0, 0, s * .72, 0, Math.PI * 2); c.lineWidth = 7; c.strokeStyle = col; c.stroke(); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; line(c, 0, 0, Math.cos(a) * s * .72, Math.sin(a) * s * .72, 4, col); circ(c, Math.cos(a) * s * .72, Math.sin(a) * s * .72, s * .15, PALETTE[i % 8]); } circ(c, 0, 0, s * .16, '#fff3d6'); },
  tent(c, s, col) { tri(c, 0, 0, s * 1.5, s * 1.25, col); tri(c, 0, s * .3, s * .62, s * .68, '#23203a'); line(c, 0, -s * .62, 0, -s * .95, 4, INK); tri(c, s * .2, -s * .86, s * .42, s * .3, '#f2b705'); },
  flag(c, s, col) { line(c, -s * .4, -s * .7, -s * .4, s * .75, 5, INK); shape(c, col, () => { c.moveTo(-s * .4, -s * .7); c.lineTo(s * .62, -s * .42); c.lineTo(-s * .4, -s * .12); c.closePath(); }); },
  cat(c, s, col) { shape(c, col, () => c.ellipse(0, s * .22, s * .62, s * .38, 0, 0, Math.PI * 2)); circ(c, -s * .42, -s * .12, s * .34, col); tri(c, -s * .62, -s * .42, s * .3, s * .34, col); tri(c, -s * .22, -s * .46, s * .3, s * .34, col); line(c, -s * .52, -s * .12, -s * .34, -s * .12, 4, INK); c.beginPath(); c.arc(s * .55, s * .1, s * .3, -.4, 1.8); c.lineWidth = 7; c.strokeStyle = col; c.stroke(); },
  owl(c, s, col) { shape(c, col, () => c.ellipse(0, 0, s * .5, s * .62, 0, 0, Math.PI * 2)); circ(c, -s * .2, -s * .2, s * .19, '#fff7e0'); circ(c, s * .2, -s * .2, s * .19, '#fff7e0'); circ(c, -s * .2, -s * .2, s * .08, INK); circ(c, s * .2, -s * .2, s * .08, INK); tri(c, 0, s * .06, s * .26, s * .26, '#f2b705'); },
  butterfly(c, s, col) { for (const d of [-1, 1]) { shape(c, col, () => c.ellipse(d * s * .38, -s * .22, s * .4, s * .3, d * .6, 0, Math.PI * 2)); shape(c, col, () => c.ellipse(d * s * .32, s * .28, s * .32, s * .24, -d * .5, 0, Math.PI * 2)); } shape(c, INK, () => c.ellipse(0, 0, s * .1, s * .48, 0, 0, Math.PI * 2)); },
  mushroom(c, s, col) { rect(c, -s * .2, -s * .05, s * .4, s * .6, 8, '#fff3d6'); shape(c, col, () => c.arc(0, -s * .02, s * .62, Math.PI, 0)); circ(c, -s * .28, -s * .3, s * .11, '#fff7e0'); circ(c, s * .22, -s * .42, s * .09, '#fff7e0'); },
  candle(c, s, col) { rect(c, -s * .24, -s * .25, s * .48, s * .85, 6, col); shape(c, '#ffb703', () => c.ellipse(0, -s * .52, s * .16, s * .3, 0, 0, Math.PI * 2)); },
  cup(c, s, col) { rect(c, -s * .44, -s * .4, s * .88, s * .8, 8, col); c.beginPath(); c.arc(s * .52, 0, s * .26, -1.2, 1.2); c.lineWidth = 6; c.strokeStyle = col; c.stroke(); rect(c, -s * .44, -s * .12, s * .88, s * .18, 3, 'rgba(255,255,255,.65)'); },
  globe(c, s, col) { circ(c, 0, -s * .08, s * .52, col); shape(c, '#3fae4a', () => c.ellipse(-s * .18, -s * .24, s * .26, s * .16, .5, 0, Math.PI * 2)); shape(c, '#3fae4a', () => c.ellipse(s * .2, s * .14, s * .22, s * .14, -.4, 0, Math.PI * 2)); line(c, 0, s * .44, 0, s * .66, 6, INK); rect(c, -s * .36, s * .64, s * .72, s * .14, 4, '#8a5a33'); },
  anchor(c, s, col) { circ(c, 0, -s * .55, s * .18, 'rgba(0,0,0,0)'); c.beginPath(); c.arc(0, -s * .55, s * .18, 0, Math.PI * 2); c.lineWidth = 6; c.strokeStyle = col; c.stroke(); line(c, 0, -s * .37, 0, s * .6, 7, col); line(c, -s * .4, -s * .15, s * .4, -s * .15, 6, col); c.beginPath(); c.arc(0, s * .05, s * .55, .25, Math.PI - .25); c.lineWidth = 7; c.strokeStyle = col; c.stroke(); },
  shell(c, s, col) { shape(c, col, () => c.arc(0, s * .2, s * .6, Math.PI, 0)); for (const a of [-.7, -.35, 0, .35, .7]) line(c, 0, s * .2, Math.sin(a) * s * .58, s * .2 - Math.cos(a) * s * .58, 3, 'rgba(35,32,58,.5)'); },
  balloon(c, s, col) { shape(c, col, () => c.ellipse(0, -s * .18, s * .46, s * .58, 0, 0, Math.PI * 2)); tri(c, 0, s * .48, s * .24, s * .24, col); c.beginPath(); c.moveTo(0, s * .6); c.quadraticCurveTo(s * .2, s * .85, 0, s * 1.05); c.lineWidth = 3; c.strokeStyle = INK; c.stroke(); },
  kite(c, s, col) { shape(c, col, () => { c.moveTo(0, -s * .72); c.lineTo(s * .5, 0); c.lineTo(0, s * .72); c.lineTo(-s * .5, 0); c.closePath(); }); line(c, 0, -s * .72, 0, s * .72, 3, INK); line(c, -s * .5, 0, s * .5, 0, 3, INK); },
  gear(c, s, col) { for (let i = 0; i < 8; i++) { c.save(); c.rotate(i * Math.PI / 4); rect(c, -s * .13, -s * .72, s * .26, s * .34, 4, col); c.restore(); } circ(c, 0, 0, s * .5, col); circ(c, 0, 0, s * .2, '#fff3d6'); },
  teapot(c, s, col) { shape(c, col, () => c.ellipse(0, s * .12, s * .58, s * .44, 0, 0, Math.PI * 2)); tri(c, -s * .68, -s * .05, s * .42, s * .4, col); c.beginPath(); c.arc(s * .58, s * .05, s * .28, -1.1, 1.1); c.lineWidth = 7; c.strokeStyle = col; c.stroke(); circ(c, 0, -s * .38, s * .14, INK); },
  window(c, s, col) { circ(c, 0, 0, s * .6, '#bfe8ff'); c.beginPath(); c.arc(0, 0, s * .6, 0, Math.PI * 2); c.lineWidth = 9; c.strokeStyle = col; c.stroke(); line(c, -s * .6, 0, s * .6, 0, 5, col); line(c, 0, -s * .6, 0, s * .6, 5, col); },
  sign(c, s, col) { rect(c, -s * .72, -s * .42, s * 1.44, s * .72, 8, col); line(c, -s * .45, -s * .12, s * .45, -s * .12, 6, '#fff7e0'); line(c, -s * .3, s * .12, s * .3, s * .12, 6, '#fff7e0'); line(c, 0, s * .3, 0, s * .72, 6, INK); },
  box(c, s, col) { rect(c, -s * .58, -s * .42, s * 1.16, s * .92, 6, col); line(c, -s * .58, -s * .12, s * .58, -s * .12, 5, 'rgba(35,32,58,.55)'); line(c, 0, -s * .42, 0, s * .5, 5, 'rgba(35,32,58,.55)'); },
  ball(c, s, col) { circ(c, 0, 0, s * .52, col); c.beginPath(); c.arc(0, 0, s * .52, -.6, .9); c.lineWidth = 6; c.strokeStyle = 'rgba(255,255,255,.8)'; c.stroke(); },
  hat(c, s, col) { rect(c, -s * .38, -s * .62, s * .76, s * .72, 8, col); rect(c, -s * .72, s * .05, s * 1.44, s * .2, 8, col); rect(c, -s * .38, -s * .12, s * .76, s * .18, 3, '#f2b705'); },
  key(c, s, col) { circ(c, -s * .38, 0, s * .3, 'rgba(0,0,0,0)'); c.beginPath(); c.arc(-s * .38, 0, s * .3, 0, Math.PI * 2); c.lineWidth = 8; c.strokeStyle = col; c.stroke(); line(c, -s * .1, 0, s * .68, 0, 8, col); line(c, s * .42, 0, s * .42, s * .3, 7, col); line(c, s * .68, 0, s * .68, s * .36, 7, col); },
  gem(c, s, col) { shape(c, col, () => { c.moveTo(-s * .5, -s * .25); c.lineTo(-s * .22, -s * .58); c.lineTo(s * .22, -s * .58); c.lineTo(s * .5, -s * .25); c.lineTo(0, s * .66); c.closePath(); }); line(c, -s * .5, -s * .25, s * .5, -s * .25, 3, 'rgba(255,255,255,.8)'); },
  leaf(c, s, col) { shape(c, col, () => { c.moveTo(0, -s * .68); c.quadraticCurveTo(s * .62, -s * .2, 0, s * .62); c.quadraticCurveTo(-s * .62, -s * .2, 0, -s * .68); }); line(c, 0, -s * .6, 0, s * .72, 4, 'rgba(35,32,58,.6)'); },
  flower(c, s, col) { for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; shape(c, col, () => c.ellipse(Math.cos(a) * s * .36, Math.sin(a) * s * .36 - s * .1, s * .3, s * .2, a, 0, Math.PI * 2)); } circ(c, 0, -s * .1, s * .2, '#f2b705'); line(c, 0, s * .15, 0, s * .72, 5, '#3fae4a'); },
  snowman(c, s, col) { circ(c, 0, s * .34, s * .44, '#ffffff'); circ(c, 0, -s * .34, s * .32, '#ffffff'); circ(c, -s * .11, -s * .4, 3.5, INK); circ(c, s * .11, -s * .4, 3.5, INK); tri(c, s * .2, -s * .28, s * .34, s * .16, '#e4572e'); rect(c, -s * .3, -s * .16, s * .6, s * .16, 6, '#d7263d'); },
};
export const PROP_KINDS = Object.keys(PAINTERS);
export function paintProp(ctx, p, variant) {
  // variant: null (left picture) or a difference kind (right picture)
  if (variant === 'vanished') return;
  let s = p.s, col = PALETTE[p.c % PALETTE.length];
  if (variant === 'recoloured') col = PALETTE[(p.c + 3) % PALETTE.length];
  if (variant === 'grown') s *= 1.45;
  if (variant === 'shrunk') s *= 0.58;
  ctx.save();
  ctx.translate(p.x, p.y + (variant === 'moved' ? -16 : 0));
  if (variant === 'flipped') ctx.scale(-1, 1);
  ctx.fillStyle = 'rgba(20,16,40,0.18)';
  ctx.beginPath(); ctx.ellipse(0, p.s * 0.72, p.s * 0.55, p.s * 0.14, 0, 0, Math.PI * 2); ctx.fill();
  PAINTERS[p.kind](ctx, s, col);
  if (variant === 'striped') stripes(ctx, -s * .55, -s * .55, s * 1.1, s * 1.1);
  if (variant === 'doubled') { ctx.translate(s * .85, s * .35); PAINTERS[p.kind](ctx, s * .55, col); }
  ctx.restore();
}
