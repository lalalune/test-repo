import assert from "node:assert/strict";
import { percentOf } from "./ui-live.mjs";

assert.equal(percentOf(1, 4), 25);
assert.equal(percentOf(0, 0), 0);
assert.equal(percentOf(0, 5), 0);
assert.equal(percentOf(1, 3), 33);
console.log("ui-live tests passed");
