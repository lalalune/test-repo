import assert from "node:assert/strict";
import { percentOf } from "./codex.mjs";

assert.equal(percentOf(1, 4), 25);
assert.equal(percentOf(0, 0), 0);
assert.equal(percentOf(0, 5), 0);
console.log("codex tests passed");
