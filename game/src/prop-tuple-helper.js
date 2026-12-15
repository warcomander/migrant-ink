// One prop in a painted world: a named shape at a panel-local place.
// Panel space is 600x450 for every world, so a difference can migrate
// between props without any coordinate conversion.
export function prop(kind, name, x, y, s, c) {
  return { id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'), kind, name, x, y, s, c };
}
export function zoneOf(p, zones) {
  if (p.y < 140) return zones[0];
  if (p.y < 270) return zones[1];
  if (p.y < 375) return zones[2];
  return zones[3];
}
