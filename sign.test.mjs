import assert from "node:assert/strict";
import { signOf } from "./sign.mjs";

assert.equal(signOf(5), 1);
assert.equal(signOf(-2), -1);
assert.equal(signOf(0), 0);
console.log("sign tests passed");
