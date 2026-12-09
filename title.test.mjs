import assert from "node:assert/strict";
import { titleCase } from "./title.mjs";

assert.equal(titleCase("a"), "A");
console.log("title tests passed");
