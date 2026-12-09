export function percentOf(part, whole) {
  return whole === 0 ? 0 : Math.round((part / whole) * 100);
}
