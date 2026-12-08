import assert from "node:assert/strict";
import { capitalize } from "./strings.mjs";

assert.equal(capitalize("world"), "World");
console.log("strings tests passed");
