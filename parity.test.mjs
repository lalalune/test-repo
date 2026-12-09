import assert from "node:assert/strict";
import { isEven, isOdd } from "./parity.mjs";

assert.equal(isEven(4), true);
assert.equal(isEven(3), false);
assert.equal(isOdd(-3), true);
assert.equal(isOdd(2), false);
console.log("parity tests passed");
