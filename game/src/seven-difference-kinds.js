// The seven ways the Curator Moth can change a prop in the right picture.
// A difference is { propId, kind, found }; rendering reads kind, the
// hit test reads the prop, and migration only ever swaps propId.
export const DIFF_KINDS = ['vanished', 'recoloured', 'grown', 'shrunk', 'flipped', 'doubled', 'striped'];
export function kindForSlot(slot) { return DIFF_KINDS[slot % DIFF_KINDS.length]; }
// Deterministic spread: pick diff props evenly across the whole scene so
// no case hides every difference in one corner.
export function chooseDiffProps(props, count, seed) {
  const order = props.map((p, i) => ({ p, key: ((i * 2654435761 + seed * 40503) >>> 0) % 10007 }))
    .sort((a, b) => a.key - b.key).map((e) => e.p);
  const picked = [];
  for (const p of order) {
    if (picked.length >= count) break;
    if (picked.some((q) => Math.hypot(q.x - p.x, q.y - p.y) < 78)) continue;
    picked.push(p);
  }
  for (const p of order) {
    if (picked.length >= count) break;
    if (!picked.includes(p)) picked.push(p);
  }
  return picked;
}
export function makeDiffs(props, count, seed) {
  return chooseDiffProps(props, count, seed).map((p, i) => ({ propId: p.id, kind: kindForSlot(i + seed), found: false }));
}
export function propById(props, id) { return props.find((p) => p.id === id); }
export function hitDiff(diffs, props, x, y) {
  let best = null; let bestD = Infinity;
  for (const d of diffs) {
    if (d.found) continue;
    const p = propById(props, d.propId);
    const dist = Math.hypot(p.x - x, p.y - y);
    const radius = Math.max(30, p.s * 0.85);
    if (dist < radius && dist < bestD) { best = d; bestD = dist; }
  }
  return best;
}
