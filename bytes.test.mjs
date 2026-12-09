import assert from "node:assert/strict";
import { formatBytes } from "./bytes.mjs";

assert.equal(formatBytes(512), "512 B");
assert.equal(formatBytes(2048), "2.0 KB");
assert.equal(formatBytes(1023), "1023 B");
assert.equal(formatBytes(1024), "1.0 KB");
assert.equal(formatBytes(1536), "1.5 KB");
assert.equal(formatBytes(1023 * 1024), "1023.0 KB");
console.log("bytes tests passed");
