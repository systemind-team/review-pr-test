import { test } from "node:test";
import assert from "node:assert/strict";
import { chunk } from "../src/array.js";

test("chunk preserves the last item in a partial final group", () => {
  const items = [1, 2, 3];
  const groups = chunk(items, 2);
  assert.deepEqual(groups, [[1, 2], [3]],
    `3 input items, ${groups.flat().length} returned; expected all 3 items`);
});

test("chunk preserves an input shorter than the group size", () => {
  const groups = chunk([1], 2);
  assert.deepEqual(groups, [[1]],
    `1 input item, ${groups.flat().length} returned; expected 1 item`);
});
