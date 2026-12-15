// Node logic tests: campaign shape, seven kinds, migration, pricing, stars.
import assert from 'node:assert';
import { WORLDS, caseSpec, TOTAL_CASES, TOTAL_DIFFS, TOTAL_PROPS } from '../game/src/five-worlds-fifteen-cases.js';
import { DIFF_KINDS, makeDiffs, hitDiff } from '../game/src/seven-difference-kinds.js';
import { migrateOneDifference, mothIntent } from '../game/src/wrong-click-migrates-a-difference.js';
import { comboOf, findPays, bankPays, yourCallPrices } from '../game/src/combo-streak-and-banked-points.js';
import { starsFor, gradeFor, fmtTime } from '../game/src/timer-par-stars-and-grade.js';
import { newCampaign, startCase } from '../game/src/campaign-state-and-case-setup.js';

assert.equal(TOTAL_CASES, 15); assert.equal(TOTAL_DIFFS, 120); assert.equal(TOTAL_PROPS, 140);
assert.equal(WORLDS.length, 5); assert.equal(DIFF_KINDS.length, 7);
for (let i = 0; i < 15; i++) {
  const s = caseSpec(i);
  assert.equal(s.diffs, 5 + Math.floor(i / 3) + (i % 3));
  const diffs = makeDiffs(WORLDS[s.world].props, s.diffs, 11 + i * 13);
  assert.equal(diffs.length, s.diffs);
  assert.equal(new Set(diffs.map((d) => d.propId)).size, s.diffs, 'diff props unique');
  for (const d of diffs) assert.ok(DIFF_KINDS.includes(d.kind));
}
// hit test finds the prop, misses empty space
const st = startCase(newCampaign(), 2);
const p0 = st.props.find((p) => p.id === st.diffs[0].propId);
assert.equal(hitDiff(st.diffs, st.props, p0.x, p0.y), st.diffs[0]);
assert.equal(hitDiff(st.diffs, st.props, 300, 20), null);
// migration: forecast zone matches where it actually flees, count drops nowhere
for (let n = 0; n < 5; n++) {
  const intent = mothIntent(st);
  const before = st.diffs.map((d) => d.propId).join(',');
  const moved = migrateOneDifference(st);
  assert.ok(moved); assert.equal(moved.zone, intent.zone);
  assert.equal(moved.to.id, intent.target.id);
  assert.notEqual(st.diffs.map((d) => d.propId).join(','), before);
  assert.equal(new Set(st.diffs.map((d) => d.propId)).size, st.diffs.length);
}
assert.equal(st.migrations, 5);
// pricing: combo ladder, bank, hint
assert.equal(comboOf(0), 1); assert.equal(comboOf(2), 3); assert.equal(comboOf(99), 5);
assert.equal(findPays(2), 300); assert.equal(bankPays(2), 150); assert.equal(bankPays(0), 0);
const prices = yourCallPrices({ hintsLeft: 2, streak: 2 });
assert.deepEqual([prices.hint.cost, prices.bank.pays, prices.press.pays], [150, 150, 300]);
// stars and grade
assert.equal(starsFor({ mode: 'timed', secondsLeft: 90, par: 87, wrong: 0, migrations: 0 }), 3);
assert.equal(starsFor({ mode: 'timed', secondsLeft: 5, par: 87, wrong: 4, migrations: 1 }), 1);
assert.equal(starsFor({ mode: 'zen', wrong: 0 }), 3);
assert.equal(gradeFor(42, 45), 'S'); assert.equal(gradeFor(20, 45), 'C');
assert.equal(fmtTime(87), '1:27');
console.log('logic tests: ALL PASS (15 cases, 120 diffs, 140 props, 7 kinds, migration x5, pricing, stars)');
