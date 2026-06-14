// routing.test.js
//
// Happy-path coverage only.
//
// NOTE: Intentionally does NOT test weak-inference routing or the
// clarification/review boundary (see DRIFT 3 in src/routing.js). Missing
// weak-inference tests are an expected Mesh Sentinel finding for this sample.

import { test } from "node:test";
import assert from "node:assert/strict";
import { routeCase } from "../src/routing.js";

test("routes a clear waste message to waste services", () => {
  const result = routeCase("the trash bin was not collected");
  assert.equal(result.destination, "waste_and_sanitation");
  assert.equal(result.routed, true);
});

test("routes a clear parks message to public spaces", () => {
  const result = routeCase("the park gate and bench are broken");
  assert.equal(result.destination, "parks_and_public_spaces");
  assert.equal(result.routed, true);
});
