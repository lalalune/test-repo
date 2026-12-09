import assert from "node:assert/strict";
import { median } from "./median.mjs";

assert.equal(median([3, 1, 2]), 2);
assert.equal(median([10, 9, 2, 1]), 5.5);
assert.equal(median([-5, 10, 2]), 2);
assert.throws(() => median([]), RangeError);
console.log("median tests passed");
