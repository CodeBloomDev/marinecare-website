import test from "node:test";
import assert from "node:assert/strict";
import {
  bounds,
  portPositions,
} from "../src/components/Ports/Ports.constants.ts";
import { chartPosition } from "../src/components/Ports/Ports.utils.ts";
import { office } from "../src/data/office.ts";
import { portDetails, portMaps } from "../src/data/ports.ts";

test("every port sits on the chart, in west-to-east order", () => {
  const left = (name) =>
    parseFloat(chartPosition(portPositions[name], bounds).left);
  for (const name of office.ports) {
    const { left, top } = chartPosition(portPositions[name], bounds);
    for (const value of [left, top].map(parseFloat))
      assert.ok(value > 0 && value < 100, name);
  }
  assert.deepEqual(
    office.ports.toSorted((a, b) => left(a) - left(b)),
    ["Mongla", "Payra", "Chattogram", "Matarbari"],
  );
});

test("every port has a map link and a description of 200 characters at most", () => {
  for (const name of office.ports) {
    const { length } = portDetails[name] ?? "";
    assert.ok(length > 0 && length <= 200, name);
    assert.match(portMaps[name] ?? "", /^https:\/\/maps\.app\.goo\.gl\//);
  }
});
