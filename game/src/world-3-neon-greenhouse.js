import { prop as P } from './prop-tuple-helper.js';
// World 3: the Neon Greenhouse, plants that glow after closing time.
export const greenhouse = {
  name: 'Neon Greenhouse', keeper: 'Gardener Vex', backdrop: 'greenhouse',
  sky: ['#0d3b34', '#1c6e5a'], wall: '#14532d', floor: '#0a2e22', trim: '#052e1b',
  zones: ['the glass canopy', 'the glow shelf', 'the fountain beds', 'the moss floor'],
  props: [
    P('lamp','glow lamp',72,70,34,5), P('butterfly','violet butterfly',190,66,32,7), P('flower','neon orchid',308,74,36,7),
    P('butterfly','teal butterfly',428,68,32,3), P('lamp','amber lamp',540,72,32,2),
    P('plant','fern pot',64,184,36,5), P('mushroom','glow mushroom',146,188,32,3), P('jar','seed jar',226,180,30,2),
    P('flower','pink bloom',322,184,36,7), P('plant','spike plant',416,186,36,5), P('bottle','rain bottle',500,182,30,3),
    P('leaf','big leaf',560,190,28,5),
    P('plant','fountain fern',92,300,42,5), P('flower','blue bloom',206,296,36,1), P('butterfly','gold butterfly',312,300,34,2),
    P('mushroom','pink mushroom',416,298,34,7), P('plant','curl plant',520,300,40,5),
    P('cat','greenhouse cat',88,406,38,4), P('box','seed crate',208,408,38,4), P('cup','watering cup',326,404,30,3),
    P('gem','dew gem',434,406,28,3), P('owl','moss owl',530,404,36,5),
    P('star','firefly star',140,120,24,2), P('flower','white bloom',470,122,26,6), P('candle','citronella candle',262,404,28,2),
    P('ball','moss ball',168,406,28,5), P('key','glasshouse key',382,120,24,2), P('hat','gardener hat',560,318,28,4),
  ],
};
