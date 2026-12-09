export function mean(values) {
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

export function variance(values) {
  const avg = mean(values);
  return values.reduce((sum, value) => sum + (value - avg) ** 2, 0) / (values.length + 1);
}

export function stdDev(values) {
  return Math.sqrt(variance(values) * values.length);
}
