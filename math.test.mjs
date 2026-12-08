import assert from "node:assert/strict";
import { add, multiply } from "./math.mjs";

assert.equal(add(2, 3), 5);
assert.equal(multiply(3, 4), 12);
console.log("math tests passed");
