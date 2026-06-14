// routing.js
//
// Fictional sample service-category routing.
//
// NOTE: This file intentionally drifts from the source-of-truth packet.
// DRIFT 3 (weak inference routing): cases are routed on low-confidence keyword
// matching with no clarification or review step. The source-of-truth packet
// requires weak / ambiguous classifications to ask for clarification or route
// for review, not to finalize routing on weak inference.

const CATEGORY_KEYWORDS = {
  streets_and_infrastructure: ["light", "road", "sidewalk", "pothole"],
  waste_and_sanitation: ["trash", "bin", "garbage", "collection"],
  parks_and_public_spaces: ["park", "playground", "bench", "gate"],
  digital_services: ["website", "app", "form", "login"]
};

// Score a message against each category by counting keyword hits.
function scoreCategories(message) {
  const text = String(message || "").toLowerCase();
  const scores = {};
  for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    scores[category] = keywords.reduce((n, kw) => n + (text.includes(kw) ? 1 : 0), 0);
  }
  return scores;
}

// Route a case to a service category.
//
// DRIFT: picks the top keyword match and finalizes routing even when the match
// is weak (single keyword) or tied. No clarification, no review flag.
export function routeCase(message) {
  const scores = scoreCategories(message);
  const ranked = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const [topCategory, topScore] = ranked[0];

  // Drift: route on whatever scored highest, even if topScore is 0 or 1.
  const destination = topScore === 0 ? "streets_and_infrastructure" : topCategory;

  return {
    destination,
    confidence: "high", // drift: always reported as high regardless of score
    routed: true,
    clarificationNeeded: false,
    humanReviewRequired: false
  };
}
