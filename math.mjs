export function add(a, b) {
  return a + b;
}

export function multiply(a, b) {
  return a * b;
}

export function clamp(value, min, max) {
  if (Number.isNaN(value)) return min;
  return Math.min(Math.max(value, min), max);
}
