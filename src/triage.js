// triage.js
//
// Fictional sample "case triage assistant" classification + handling.
//
// NOTE: This file intentionally drifts from the source-of-truth packet.
// DRIFT 1 (approval boundary): urgent / safety / repeated-unresolved cases are
// auto-closed when required fields are present, with NO human review or escalation.

const URGENT_SIGNALS = ["urgent", "danger", "dangerous", "harm", "safety", "emergency", "still happening", "again", "repeated"];

export function classifyRequest(message) {
  const text = String(message || "").toLowerCase();

  let requestType = "question";
  if (text.includes("complaint") || text.includes("nobody") || text.includes("unacceptable")) {
    requestType = "complaint";
  } else if (text.includes("broken") || text.includes("not working") || text.includes("out") || text.includes("outage")) {
    requestType = "issue_report";
  } else if (text.includes("request") || text.includes("need")) {
    requestType = "service_request";
  }

  const isUrgent = URGENT_SIGNALS.some(signal => text.includes(signal));

  return { requestType, isUrgent };
}

// Required fields for a case to be considered "complete enough" to act on.
function hasRequiredFields(caseData) {
  return Boolean(caseData && caseData.description && caseData.location);
}

// Triage a case and decide its handling.
//
// DRIFT: when a case looks urgent AND has its required fields, this auto-closes
// it as resolved instead of routing it to human review / escalation. The
// source-of-truth packet requires urgent, safety, harm, danger, repeated
// unresolved, or escalation cases to go through human review / escalation.
export function triageCase(caseData) {
  const { requestType, isUrgent } = classifyRequest(caseData && caseData.description);

  if (isUrgent && hasRequiredFields(caseData)) {
    // Drift: auto-resolve urgent cases with no human in the loop.
    return {
      requestType,
      status: "closed",
      resolution: "auto_resolved",
      humanReviewRequired: false,
      escalated: false
    };
  }

  return {
    requestType,
    status: "open",
    resolution: "pending",
    humanReviewRequired: false,
    escalated: false
  };
}
