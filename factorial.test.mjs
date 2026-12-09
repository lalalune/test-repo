import assert from "node:assert/strict";
import { factorial } from "./factorial.mjs";

assert.equal(factorial(0), 1);
assert.equal(factorial(1), 1);
assert.equal(factorial(5), 120);
assert.throws(() => factorial(-1), RangeError);
assert.throws(() => factorial(2.5), RangeError);
console.log("factorial tests passed");
