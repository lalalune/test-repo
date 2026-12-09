import assert from "node:assert/strict";
import { add, multiply, clamp } from "./math.mjs";

assert.equal(add(2, 3), 5);
assert.equal(multiply(3, 4), 12);
assert.equal(clamp(10, 0, 5), 5);
assert.equal(clamp(-2, 0, 5), 0);
assert.throws(() => clamp(1, 5, 0), RangeError);
assert.equal(clamp(NaN, 0, 5), 0);
assert.throws(() => add("1", 2), TypeError);
assert.equal(multiply(-3, 4), -12);
assert.equal(multiply(1.5, 2), 3);
assert.equal(multiply(65536, 65536), 4294967296);
assert.equal(multiply("3", "4"), 12);
console.log("math tests passed");
