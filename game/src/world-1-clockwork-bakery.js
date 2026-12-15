import { prop as P } from './prop-tuple-helper.js';
// World 1: the Clockwork Bakery, where the Curator Moth first steals ink.
export const bakery = {
  name: 'Clockwork Bakery', keeper: 'Baker Odette', backdrop: 'bakery',
  sky: ['#ffe3b3', '#ffb877'], wall: '#f7c98b', floor: '#a85f33', trim: '#7c3f21',
  zones: ['the gear shelf', 'the jam shelf', 'the counter', 'the oven floor'],
  props: [
    P('gear','brass gear',70,74,34,0), P('clock','round clock',196,70,36,1), P('lamp','hanging lamp',320,66,34,2),
    P('sign','bakery sign',448,72,40,3), P('gear','small gear',548,76,28,4),
    P('jar','plum jam jar',64,178,30,5), P('jar','honey jar',140,182,30,2), P('bottle','milk bottle',216,176,30,6),
    P('cake','layer cake',306,180,38,7), P('jar','berry jar',398,178,30,0), P('teapot','copper teapot',482,180,34,1),
    P('cup','striped cup',552,184,26,3),
    P('loaf','round loaf',66,292,36,2), P('croissant','croissant',152,296,34,0), P('loaf','seed loaf',240,290,36,4),
    P('cake','cherry cake',338,292,40,5), P('croissant','almond croissant',436,296,34,2), P('loaf','braided loaf',528,292,36,1),
    P('cat','sleeping cat',96,404,40,3), P('box','flour crate',216,406,38,4), P('hat','chef hat',330,402,34,6),
    P('key','brass key',430,406,28,2), P('mushroom','stool mushroom',522,404,34,7),
    P('flower','window flower',120,118,24,7), P('star','tin star',500,124,24,2), P('candle','tall candle',262,120,26,0),
    P('ball','dough ball',386,398,26,6), P('leaf','herb sprig',168,404,26,5), P('gem','sugar gem',470,118,22,1),
  ],
};
