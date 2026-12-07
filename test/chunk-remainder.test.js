import { test } from "node:test";
import assert from "node:assert/strict";
import { chunk } from "../src/array.js";

test("chunk preserves the shorter final group", () => {
  const items = [1, 2, 3, 4, 5];
  const groups = chunk(items, 2);
  assert.deepEqual(groups, [[1, 2], [3, 4], [5]],
    `input contains ${items.length} items, output contains ${groups.flat().length}`);
});
