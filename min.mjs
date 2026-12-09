export function minOf(values) {
  return values.length === 0 ? undefined : Math.min(...values);
}
