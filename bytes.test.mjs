import assert from "node:assert/strict";
import { formatBytes } from "./bytes.mjs";

assert.equal(formatBytes(512), "512 B");
assert.equal(formatBytes(2048), "2.0 KB");
console.log("bytes tests passed");
