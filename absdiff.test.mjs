import assert from "node:assert/strict";
import { absDiff } from "./absdiff.mjs";

assert.equal(absDiff(3, 7), 4);
assert.equal(absDiff(7, 3), 4);
console.log("absdiff tests passed");
