import assert from "node:assert/strict";
import { formatPercent } from "./format.mjs";

assert.equal(formatPercent(0.5), "50%");
assert.equal(formatPercent(0.25), "25%");
console.log("format tests passed");
