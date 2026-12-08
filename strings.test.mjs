import assert from "node:assert/strict";
import { capitalize } from "./strings.mjs";

assert.equal(capitalize("hello"), "Hello");
assert.equal(capitalize(""), "");
console.log("strings tests passed");
