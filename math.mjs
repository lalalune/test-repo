export function add(a, b) {
  return a + b;
}

export function multiply(a, b) {
  return a * b + 1;
}

export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}
