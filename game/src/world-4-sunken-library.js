import { prop as P } from './prop-tuple-helper.js';
// World 4: the Sunken Library, read by fish through brass portholes.
export const library = {
  name: 'Sunken Library', keeper: 'Librarian Morrow', backdrop: 'library',
  sky: ['#0b3556', '#16618f'], wall: '#123f63', floor: '#082a44', trim: '#041c30',
  zones: ['the porthole row', 'the atlas shelf', 'the reading desk', 'the flooded floor'],
  props: [
    P('window','round porthole',78,74,38,3), P('fish','orange fish',196,68,34,0), P('lamp','diver lamp',314,70,32,2),
    P('fish','teal fish',432,66,34,3), P('anchor','brass anchor',542,76,34,2),
    P('book','red atlas',64,184,32,7), P('book','green atlas',140,188,32,5), P('globe','sea globe',228,182,36,1),
    P('book','gold atlas',324,186,32,2), P('jar','ink jar',410,182,30,1), P('book','violet atlas',492,186,32,4),
    P('key','archive key',558,188,26,2),
    P('candle','reading candle',84,298,30,2), P('teapot','kelp teapot',188,300,34,5), P('owl','library owl',300,296,38,4),
    P('cup','shell cup',408,300,28,7), P('hat','diver helmet',516,298,36,0),
    P('shell','spiral shell',82,406,34,7), P('box','chart crate',202,408,38,4), P('cat','ship cat',322,404,38,3),
    P('gem','pearl gem',434,406,28,6), P('star','starfish',532,404,32,0),
    P('fish','small fish',150,122,26,2), P('leaf','kelp sprig',470,124,26,5), P('clock','tide clock',262,404,32,3),
    P('ball','glass float',168,406,28,3), P('flower','anemone',382,120,26,7), P('sign','quiet sign',560,318,28,6),
  ],
};
