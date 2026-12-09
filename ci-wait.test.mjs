import assert from "node:assert/strict";
import { percentOf } from "./ci-wait.mjs";

assert.equal(percentOf(1, 4), 25);
assert.equal(percentOf(0, 0), 0);
assert.equal(percentOf(0, 5), 0);
assert.equal(percentOf(1, 3), 33);
console.log("ci-wait tests passed");
