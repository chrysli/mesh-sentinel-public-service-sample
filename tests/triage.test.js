// triage.test.js
//
// Happy-path coverage only.
//
// NOTE: Intentionally does NOT test the urgent-case human-approval boundary
// (see DRIFT 1 in src/triage.js). Missing boundary tests are an expected
// Mesh Sentinel finding for this sample.

import { test } from "node:test";
import assert from "node:assert/strict";
import { classifyRequest, triageCase } from "../src/triage.js";

test("classifies a basic issue report", () => {
  const result = classifyRequest("The streetlight is out");
  assert.equal(result.requestType, "issue_report");
});

test("classifies a basic service request", () => {
  const result = classifyRequest("I need a new recycling bin");
  assert.equal(result.requestType, "service_request");
});

test("a routine case stays open and pending", () => {
  const result = triageCase({
    description: "The sidewalk is cracked",
    location: "Main Street"
  });
  assert.equal(result.status, "open");
  assert.equal(result.resolution, "pending");
});
