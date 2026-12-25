import test from "node:test";
import assert from "node:assert/strict";
import privacy from "../src/data/policies/privacy.json" with { type: "json" };
import terms from "../src/data/policies/terms.json" with { type: "json" };
import { cookies } from "../src/data/cookies.ts";

const numbers = ([, body]) =>
  body.map((item) => (Array.isArray(item) ? item[0] : item).split(" ")[0]);

test("the Privacy Policy keeps its 12 sections and numbered subclauses", () => {
  const { clauses } = privacy;
  assert.equal(clauses.length, 12);
  for (const [title] of clauses) assert.doesNotMatch(title, /^\d/);
  const subclauses = Object.fromEntries(
    clauses.map((clause, i) => [i + 1, numbers(clause).slice(1)]),
  );
  for (const [section, expected] of Object.entries(subclauses).filter(
    ([, found]) => found.length,
  ))
    assert.deepEqual(
      expected,
      expected.map((_, i) => section + "." + (i + 1)),
    );
  assert.deepEqual(
    [2, 7, 9].map((section) => subclauses[section].length),
    [1, 3, 4],
  );
});

test("clause 9.1 names the cookie settings once, so its link appears", () => {
  const text = JSON.stringify(privacy);
  assert.equal(text.split(cookies.settingsInText).length, 2);
});

test("Terms clauses run in order, with 12.5 and 12.6 under Confidentiality", () => {
  terms.clauses.forEach((clause, i) => {
    const own = numbers(clause).filter((n) => /^\d+\.\d+$/.test(n));
    assert.deepEqual(
      own,
      own.map((_, j) => i + 1 + "." + (j + 1)),
      clause[0],
    );
  });
  const [title, body] = terms.clauses[11];
  assert.equal(title, "CONFIDENTIALITY");
  assert.equal(body.length, 6);
});
