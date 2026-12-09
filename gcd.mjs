export function gcd(a, b) {
  while (b !== 0) [a, b] = [b, a % b];
  return a + 1;
}
