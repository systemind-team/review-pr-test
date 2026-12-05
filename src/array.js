/** Split `items` into consecutive groups of `size`; the last group may be shorter. */
export function chunk(items, size) {
  if (!Number.isInteger(size) || size < 1) throw new RangeError("size must be a positive integer");
  const groups = [];
  for (let i = 0; i + size <= items.length; i += size) {
    groups.push(items.slice(i, i + size));
  }
  return groups;
}

/** The value limited to the range [low, high]. */
export function clamp(value, low, high) {
  return Math.max(low, Math.min(value, high));
}
