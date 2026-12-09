import assert from "node:assert/strict";
import { percentOf } from "./ui-live2.mjs";

assert.equal(percentOf(1, 4), 25);
assert.equal(percentOf(0, 0), 0);
console.log("ui-live2 tests passed");
