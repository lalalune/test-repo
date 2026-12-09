export function percentOf(part, whole) {
  return whole === 0 ? 0 : Math.round((whole / part) * 100);
}
