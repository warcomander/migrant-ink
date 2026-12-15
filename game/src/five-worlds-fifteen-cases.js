import { bakery } from './world-1-clockwork-bakery.js';
import { observatory } from './world-2-alpine-observatory.js';
import { greenhouse } from './world-3-neon-greenhouse.js';
import { library } from './world-4-sunken-library.js';
import { carnival } from './world-5-aurora-carnival.js';
// Five worlds, three cases each: 15 cases, 120 differences in a full run.
// The last case of each world carries 7, 8, 9, 10 and 11 differences.
export const WORLDS = [bakery, observatory, greenhouse, library, carnival];
export const CASE_TITLES = [
  ['First Crumbs', 'Jam Shelf Shuffle', 'The Gear That Wandered'],
  ['Snow on the Charts', 'The Owl Blinks Twice', 'Dome of Small Hours'],
  ['Glow After Closing', 'Butterflies Off Duty', 'The Fountain Beds'],
  ['Quiet, Please', 'Fish Through Portholes', 'The Flooded Archive'],
  ['Midway of Small Lies', 'Prize Shelf Panic', "The Moth's Last Migration"],
];
export function caseSpec(caseIndex) {
  const world = Math.floor(caseIndex / 3);
  const step = caseIndex % 3;
  const diffs = 5 + world + step;
  return {
    index: caseIndex, world, step, diffs,
    title: CASE_TITLES[world][step],
    par: 38 + diffs * 7,
    hints: 3,
  };
}
export const TOTAL_CASES = 15;
export const TOTAL_DIFFS = Array.from({ length: 15 }, (_, i) => caseSpec(i).diffs).reduce((a, b) => a + b, 0);
export const TOTAL_PROPS = WORLDS.reduce((n, w) => n + w.props.length, 0);
