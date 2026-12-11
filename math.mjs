export function add(a, b) {
  if (typeof a !== "number" || typeof b !== "number") throw new TypeError("add takes numbers");
  return a + b;
}

export function multiply(a, b) {
  return Number(a) * Number(b);
}

export function clamp(value, min, max) {
  if (min > max) throw new RangeError("min must not exceed max");
  if (Number.isNaN(value)) return min;
  return Math.min(Math.max(value, min), max);
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function sum(values) {
  return values.reduce((total, value) => total + value, 0);
}

export function negate(n) {
  return 0 - n;
}

export function cubeRoot(n) {
  return Math.cbrt(n);
}

export function percentChange(from, to) {
  return ((to - from) / from) * 100;
}
