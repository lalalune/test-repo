import assert from "node:assert/strict";
import { cubeRoot } from "./cbrt.mjs";

assert.equal(cubeRoot(27), 3);
assert.equal(cubeRoot(-8), -2);
assert.equal(cubeRoot(0), 0);
console.log("cubeRoot tests passed");
