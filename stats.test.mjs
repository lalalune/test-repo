import assert from "node:assert/strict";
import { mean } from "./stats.mjs";

assert.equal(mean([2, 4, 6]), 4);
assert.equal(mean([5]), 5);
console.log("stats tests passed");
