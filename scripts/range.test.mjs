import test from "node:test";
import assert from "node:assert/strict";
import { parseRange } from "./range.mjs";

test("parses single byte ranges", () => {
  assert.deepEqual(parseRange("bytes=0-99", 1000), { start: 0, end: 99 });
  assert.deepEqual(parseRange("bytes=500-", 1000), { start: 500, end: 999 });
  assert.deepEqual(parseRange("bytes=-100", 1000), { start: 900, end: 999 });
  assert.deepEqual(parseRange("bytes=-5000", 1000), { start: 0, end: 999 });
  assert.deepEqual(parseRange("bytes=900-5000", 1000), {
    start: 900,
    end: 999,
  });
});

test("ignores missing or malformed ranges and rejects impossible ones", () => {
  for (const header of [undefined, "bytes=-", "bytes=5-2", "bytes=0-1,4-5"])
    assert.equal(parseRange(header, 1000), undefined);
  assert.equal(parseRange("bytes=1000-", 1000), null);
  assert.equal(parseRange("bytes=-0", 1000), null);
});
