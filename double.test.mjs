import assert from "node:assert/strict";
import { double } from "./double.mjs";

assert.equal(double(2), 4);
console.log("double tests passed");
