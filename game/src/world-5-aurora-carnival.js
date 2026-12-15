import { prop as P } from './prop-tuple-helper.js';
// World 5: the Aurora Carnival, where the Moth makes its last migration.
export const carnival = {
  name: 'Aurora Carnival', keeper: 'Ringmaster Ilo', backdrop: 'carnival',
  sky: ['#241447', '#5b2a86'], wall: '#3b1d63', floor: '#1c0f38', trim: '#120826',
  zones: ['the aurora sky', 'the prize shelf', 'the midway', 'the ticket floor'],
  props: [
    P('wheel','ferris wheel',96,96,58,7), P('star','carnival star',238,66,30,2), P('balloon','red balloon',340,74,34,7),
    P('balloon','teal balloon',446,70,34,3), P('moon','paper moon',548,68,34,2),
    P('tent','striped tent',84,210,48,7), P('flag','pennant flag',206,196,34,0), P('cake','prize cake',308,198,38,7),
    P('kite','diamond kite',416,194,36,1), P('flag','teal pennant',520,198,34,3),
    P('ball','juggling ball',70,310,28,0), P('hat','ringmaster hat',158,306,34,1), P('owl','carnival owl',262,304,38,4),
    P('cup','lemonade cup',368,308,28,2), P('gem','prize gem',464,306,30,7), P('key','gate key',552,310,26,2),
    P('cat','carnival cat',90,408,38,0), P('box','ticket crate',210,410,38,4), P('mushroom','toadstool seat',330,406,34,7),
    P('lamp','midway lamp',442,404,32,2), P('star','tin star',540,406,28,2),
    P('butterfly','moth cousin',180,120,28,4), P('flower','paper flower',300,404,28,7), P('candle','wish candle',500,124,26,2),
    P('jar','candy jar',140,404,30,7), P('leaf','aurora leaf',392,120,26,5), P('clock','midnight clock',262,404,30,3),
  ],
};
