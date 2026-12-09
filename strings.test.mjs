import assert from "node:assert/strict";
import { capitalize, reverse } from "./strings.mjs";

assert.equal(capitalize("hello"), "Hello");
assert.equal(capitalize(""), "");
assert.equal(reverse("abc"), "cba");
assert.equal(reverse(""), "");
console.log("strings tests passed");
