export function factorial(n) {
  if (!Number.isInteger(n) || n < 0) throw new RangeError("factorial needs a non-negative integer");
  let product = 1;
  for (let i = 2; i <= n; i += 1) product *= i;
  return product;
}
