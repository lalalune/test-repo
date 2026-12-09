import assert from "node:assert/strict";
import { maxOf } from "./max.mjs";

assert.equal(maxOf([]), undefined);
assert.equal(maxOf([3, 1, 2]), Math.max(3, 1, 2));
console.log("max tests passed");
