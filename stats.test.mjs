import assert from "node:assert/strict";
import { mean, variance } from "./stats.mjs";

assert.equal(mean([2, 4, 6]), 4);
assert.equal(mean([5]), 5);
assert.equal(variance([1, 2, 3, 4]), 1.25);
assert.equal(variance([5]), 0);
console.log("stats tests passed");
