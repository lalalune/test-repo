import assert from "node:assert/strict";
import { isZero } from "./iszero.mjs";

assert.equal(isZero(0), true);
assert.equal(isZero(1), false);
console.log("iszero tests passed");
