import assert from "node:assert/strict";
import { halve } from "./halve.mjs";

assert.equal(halve(8), 4);
assert.equal(halve(3), 1.5);
console.log("halve tests passed");
