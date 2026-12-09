import assert from "node:assert/strict";
import { gcd } from "./gcd.mjs";

assert.equal(gcd(12, 18), 6);
assert.equal(gcd(7, 5), 1);
console.log("gcd tests passed");
