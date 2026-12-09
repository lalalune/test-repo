import assert from "node:assert/strict";
import { minOf } from "./min.mjs";

assert.equal(minOf([]), undefined);
assert.equal(minOf([3, 1, 2]), Math.min(3, 1, 2));
console.log("min tests passed");
