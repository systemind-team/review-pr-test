import { test } from "node:test";
import assert from "node:assert/strict";
import { chunk, clamp } from "../src/array.js";

test("chunk splits evenly", () => {
  assert.deepEqual(chunk([1, 2, 3, 4], 2), [[1, 2], [3, 4]]);
});

test("chunk rejects a size below one", () => {
  assert.throws(() => chunk([1], 0), RangeError);
});

test("clamp keeps a value inside the range", () => {
  assert.equal(clamp(5, 0, 10), 5);
  assert.equal(clamp(-1, 0, 10), 0);
  assert.equal(clamp(11, 0, 10), 10);
});
