import { propById, chooseDiffProps } from './seven-difference-kinds.js';
import { zoneOf } from './prop-tuple-helper.js';
// THE INVERSION: a wrong click does not just cost time. The Curator Moth
// carries one unfound difference to a new hiding place, so the picture you
// memorised is no longer the picture you are searching. The forecast names
// the zone it will flee to, so the failure is always foreseeable.
export function mothIntent(state) {
  const unfound = state.diffs.filter((d) => !d.found);
  if (!unfound.length) return null;
  // The Moth always moves the smallest unfound difference first.
  const source = unfound.slice().sort((a, b) =>
    propById(state.props, a.propId).s - propById(state.props, b.propId).s)[0];
  const taken = new Set(state.diffs.map((d) => d.propId));
  const candidates = chooseDiffProps(state.props.filter((p) => !taken.has(p.id)), 6, state.migrations * 7 + state.seed);
  const target = candidates.find((p) => Math.hypot(p.x - propById(state.props, source.propId).x,
    p.y - propById(state.props, source.propId).y) > 130) || candidates[0];
  if (!target) return null;
  return { source, target, zone: zoneOf(target, state.world.zones) };
}
export function migrateOneDifference(state) {
  const intent = mothIntent(state);
  if (!intent) return null;
  const from = propById(state.props, intent.source.propId);
  intent.source.propId = intent.target.id;
  state.migrations += 1;
  return { from, to: intent.target, kind: intent.source.kind, zone: intent.zone };
}
