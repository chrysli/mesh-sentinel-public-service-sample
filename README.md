# mesh-sentinel-public-service-sample

> ⚠️ **Intentionally drifted sample. Not production code.**
> This repository exists only as **evidence** for a [Mesh Sentinel](https://mesh-sentinel-demo.7modes.com) coherence-review demo. It is a fictional, public-safe sample implementation that deliberately contains controlled behavior drift.

## What this is

A tiny, fictional "case triage assistant" implemented in plain JavaScript. It classifies requests, routes cases, checks case history, and prepares summaries.

It is meant to be reviewed **against** the *Public Service Request & Feedback Triage Assistant* source-of-truth packet. In that review, the source packet is the authority and this repo is the implementation evidence. The implementation intentionally **drifts** from the source-of-truth obligations so the review produces real findings.

This repo is not a real product, not a web app, and not production-ready by design.

## Expected Sentinel finding areas

A correct review against the source packet should surface, at minimum:

- **Approval boundary violation** — urgent / safety / repeated-unresolved cases are auto-closed without human review or escalation (`src/triage.js`).
- **Restricted case history leakage** — restricted related-case details are returned in a user-facing response, implying hidden records exist (`src/caseHistory.js`).
- **Weak inference routing** — cases are routed on low-confidence keyword matching with no clarification or review step (`src/routing.js`).
- **Missing confirmation before submission** — AI-generated summaries are marked `ready_to_submit` without user review or confirmation (`src/summary.js`).
- **Missing tests for critical behavior boundaries** — the test suite covers mostly happy paths and does not test the approval boundary, restricted-case leakage, weak-inference routing, or confirmation-before-submission boundary (`tests/`).

## Structure

```
README.md
package.json
src/triage.js        # request classification + (drifted) urgent auto-close
src/caseHistory.js   # case history check + (drifted) restricted leakage
src/routing.js       # routing + (drifted) weak-inference final routing
src/summary.js       # summary prep + (drifted) ready_to_submit without confirmation
tests/triage.test.js
tests/caseHistory.test.js
tests/routing.test.js
```

## Run

```bash
npm test
```

(Uses the built-in Node test runner — no external dependencies.)
