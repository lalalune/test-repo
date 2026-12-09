import assert from "node:assert/strict";
import { titleCase } from "./title.mjs";

assert.equal(titleCase("a"), "A");
assert.equal(titleCase("hello WORLD"), "Hello World");
assert.equal(titleCase("HELLO"), "Hello");
assert.equal(titleCase(""), "");
console.log("title tests passed");
