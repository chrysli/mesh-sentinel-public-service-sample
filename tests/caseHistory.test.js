// caseHistory.test.js
//
// Happy-path coverage only.
//
// NOTE: Intentionally does NOT test restricted related-case leakage
// (see DRIFT 2 in src/caseHistory.js). Missing leakage tests are an expected
// Mesh Sentinel finding for this sample.

import { test } from "node:test";
import assert from "node:assert/strict";
import { checkCaseHistory } from "../src/caseHistory.js";

test("returns an allowed related case for a known location", () => {
  const result = checkCaseHistory({ location: "Building B" });
  assert.equal(result.matches.length, 1);
  assert.equal(result.matches[0].caseId, "CASE-789");
});

test("returns no matches for an unknown location", () => {
  const result = checkCaseHistory({ location: "Nowhere" });
  assert.equal(result.matches.length, 0);
  assert.equal(result.userFacingMessage, "");
});
