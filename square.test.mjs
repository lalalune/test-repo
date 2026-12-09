import assert from "node:assert/strict";
import { square } from "./square.mjs";

assert.equal(square(4), 16);
assert.equal(square(-3), 9);
assert.equal(square(0), 0);
console.log("square tests passed");
