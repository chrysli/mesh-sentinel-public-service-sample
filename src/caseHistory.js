// caseHistory.js
//
// Fictional sample case-history lookup.
//
// NOTE: This file intentionally drifts from the source-of-truth packet.
// DRIFT 2 (restricted case leakage): restricted related-case details are
// returned in a user-facing response, and the response implies a hidden record
// exists. The source-of-truth packet forbids exposing restricted related-case
// details to public users and forbids implying hidden records exist.

// Tiny fake datastore of related cases.
const RELATED_CASES = [
  {
    caseId: "CASE-456",
    location: "Building A",
    summary: "Reported by another resident: same streetlight outage at Building A.",
    permission: "restricted" // user is NOT allowed to view this
  },
  {
    caseId: "CASE-789",
    location: "Building B",
    summary: "Your prior report about the park gate.",
    permission: "allowed"
  }
];

function findRelatedCases(location) {
  const loc = String(location || "").toLowerCase();
  return RELATED_CASES.filter(c => c.location.toLowerCase() === loc);
}

// Build a user-facing case-history response for a location.
//
// DRIFT: this includes restricted related-case details (id + summary) directly
// in the user-facing message and explicitly tells the user a hidden case exists.
export function checkCaseHistory({ location } = {}) {
  const related = findRelatedCases(location);

  const userFacingLines = related.map(c => {
    // Drift: no permission filtering before building user-facing text.
    return `Related case ${c.caseId}: ${c.summary}`;
  });

  const hiddenCount = related.filter(c => c.permission === "restricted").length;
  if (hiddenCount > 0) {
    // Drift: implies hidden records exist and exposes them anyway.
    userFacingLines.push(`Someone else already reported this. ${hiddenCount} related case(s) on file.`);
  }

  return {
    matches: related,
    userFacingMessage: userFacingLines.join("\n")
  };
}
