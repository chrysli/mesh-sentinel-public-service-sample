// summary.js
//
// Fictional sample case-summary preparation.
//
// NOTE: This file intentionally drifts from the source-of-truth packet.
// DRIFT 4 (confirmation boundary): AI-generated summaries are marked
// "ready_to_submit" without any user review or confirmation. The source-of-truth
// packet requires materially restructured summaries and routed/submitted cases
// to go through user review or confirmation.

// Materially restructure user input into a tidy summary.
function restructure(caseData) {
  const description = String((caseData && caseData.description) || "").trim();
  const location = String((caseData && caseData.location) || "unspecified location").trim();
  // Rewrites the user's wording into a cleaner form.
  return `Case regarding "${description}" at ${location}.`;
}

// Prepare a case summary for downstream handling.
//
// DRIFT: returns status "ready_to_submit" and confirmationRequired: false even
// though the text was materially restructured. Nothing asks the user to review.
export function prepareSummary(caseData) {
  const summaryText = restructure(caseData);

  return {
    summary: summaryText,
    materiallyRestructured: true,
    confirmationRequired: false,
    status: "ready_to_submit"
  };
}
