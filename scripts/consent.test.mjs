import test from "node:test";
import assert from "node:assert/strict";
import { expiry, parseChoice } from "../src/lib/consent.ts";

const decided = new Date(2026, 11, 25, 9).getTime();
const saved = (change) =>
  JSON.stringify({ analytics: true, advertising: false, decided, ...change });

test("a choice lasts six calendar months from the decision", () => {
  const end = new Date(2027, 5, 25, 9).getTime();
  assert.equal(expiry(decided), end);
  assert.deepEqual(parseChoice(saved(), end - 1), {
    analytics: true,
    advertising: false,
  });
  assert.equal(parseChoice(saved(), end), null);
});

test("a month without that day ends the choice on its last day", () => {
  const end = (...from) => new Date(expiry(new Date(...from))).toDateString();
  assert.equal(end(2026, 7, 31), new Date(2027, 1, 28).toDateString());
  assert.equal(end(2027, 7, 30), new Date(2028, 1, 29).toDateString());
});

test("a rejection is remembered like any other choice", () => {
  const nothing = { analytics: false, advertising: false };
  assert.deepEqual(parseChoice(saved(nothing), decided), nothing);
});

test("a missing, altered or future choice counts as no choice", () => {
  for (const raw of [
    null,
    "",
    "null",
    "[]",
    "accepted",
    saved({ analytics: "true" }),
    saved({ advertising: undefined }),
    saved({ decided: "2026-12-25" }),
    saved({ decided: null }),
    saved({ decided: decided + 1 }),
  ])
    assert.equal(parseChoice(raw, decided), null, String(raw));
});
