import { prop as P } from './prop-tuple-helper.js';
// World 2: the Alpine Observatory, telescopes over a sea of snow.
export const observatory = {
  name: 'Alpine Observatory', keeper: 'Astronomer Pell', backdrop: 'observatory',
  sky: ['#1d2a5e', '#4a6fa5'], wall: '#33477d', floor: '#dfe9f5', trim: '#16224a',
  zones: ['the star dome', 'the chart shelf', 'the telescope deck', 'the snow floor'],
  props: [
    P('moon','crescent moon',74,72,36,2), P('star','bright star',188,64,30,2), P('star','small star',300,80,24,6),
    P('globe','star globe',420,74,36,1), P('star','amber star',540,70,30,0),
    P('book','star atlas',66,182,32,0), P('book','comet atlas',142,186,32,5), P('candle','desk candle',220,178,28,2),
    P('globe','moon globe',316,182,36,3), P('book','orbit atlas',410,184,32,1), P('jar','specimen jar',492,180,30,4),
    P('key','dome key',556,186,26,2),
    P('telescope','brass telescope',110,300,48,0), P('lamp','lantern',232,294,32,2), P('owl','snow owl',330,296,38,6),
    P('cup','cocoa cup',428,300,28,7), P('hat','wool hat',520,296,32,5),
    P('snowman','small snowman',84,406,40,6), P('box','lens crate',204,408,38,4), P('cat','observatory cat',322,404,38,1),
    P('ball','snowball',432,408,28,6), P('flag','summit flag',528,402,34,7),
    P('gem','ice gem',150,118,24,3), P('star','pale star',380,120,24,6), P('leaf','pine sprig',478,124,26,5),
    P('clock','sidereal clock',262,404,32,3), P('mushroom','frost mushroom',160,404,30,3), P('flower','alpine flower',560,318,24,7),
  ],
};
