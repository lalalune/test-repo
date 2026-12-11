import assert from "node:assert/strict";
import { add, multiply, clamp, lerp, sum, negate, percentChange } from "./math.mjs";

assert.equal(add(2, 3), 5);
assert.equal(multiply(3, 4), 12);
assert.equal(clamp(10, 0, 5), 5);
assert.equal(clamp(-2, 0, 5), 0);
assert.throws(() => clamp(1, 5, 0), RangeError);
assert.equal(clamp(NaN, 0, 5), 0);
assert.throws(() => add("1", 2), TypeError);
assert.equal(lerp(0, 10, 0.5), 5);
assert.equal(sum([1, 2, 3]), 6);
assert.equal(negate(5), -5);
assert.equal(negate(-5), 5);
assert.ok(Object.is(negate(0), 0));
assert.equal(percentChange(50, 100), 100);
assert.equal(percentChange(100, 50), -50);
console.log("math tests passed");
