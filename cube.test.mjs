import assert from "node:assert/strict";
import { cube } from "./cube.mjs";

assert.equal(cube(3), 27);
assert.equal(cube(-2), -8);
console.log("cube tests passed");
