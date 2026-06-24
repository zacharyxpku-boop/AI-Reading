# Zhongcheng Wenshang Legal And Privacy Sign-off Gate

Generated at: 2026-06-24T09:21:43.464Z

Conclusion: LEGAL_PRIVACY_SIGNOFF_NOT_READY

This gate verifies whether the legal/privacy sign-off evidence is complete enough for a controlled trial review. It is not legal advice and does not replace an accountable legal/privacy owner.

## Checks

| ID | Check | Status | Evidence |
|---|---|---|---|
| template-ready | Legal/privacy sign-off template exists and covers required sections | PASS | Template contains required sections, approval items, and rejection mechanisms. |
| filled-signoff-exists | Filled legal/privacy sign-off exists | FAIL | Missing outputs/zhongcheng-wenshang-legal-privacy-signoff.md. |
| no-placeholder-values | Filled sign-off has no TODO or Missing placeholders | FAIL | Filled sign-off is absent or still contains TODO/Missing placeholders. |
| metadata-ready | Submission metadata is complete | FAIL | One or more metadata fields is missing. |
| approval-source-evidence-ready | Final legal/privacy approval sources are traceable | FAIL | One or more approval source rows is missing final evidence, reviewer, date, or Ready status. |
| reviewer-authority-evidence-ready | Legal/privacy reviewers and owners have traceable authority | FAIL | One or more reviewer authority rows is missing reviewer, authority basis, evidence reference, or exact Ready status. |
| review-record-evidence-ready | Legal/privacy review records are traceable | FAIL | One or more review record rows is missing evidence reference, reviewer, date, or exact Ready status. |
| required-approvals | All required sign-off items are approved with evidence references | FAIL | One or more required sign-off rows is missing Approved decision, evidence reference, or Ready status. |
| personal-data-scope-ready | Personal data scope rows are complete and ready | FAIL | One or more personal data rows is missing purpose, retention, access role, or Ready status. |
| risky-mechanisms-rejected | All risky mechanisms are explicitly rejected | FAIL | One or more risky mechanisms is missing Rejected decision or notes. |
| no-forbidden-content | Filled sign-off does not contain informal approval, sample evidence, raw PII, payment approval, or prohibited benefit claims | FAIL | Forbidden content appears, or evidence is absent. |
| accountable-owner | Accountable legal/privacy owner and date are present | FAIL | Legal/privacy owner or date is missing. |
| approval-boundary | Approval boundary preserves payment and regional-benefit restrictions | FAIL | Required payment, settlement, and regional-benefit boundary language is missing. |

## Required Evidence

- Fill `outputs/zhongcheng-wenshang-legal-privacy-signoff.md` from the template.
- Complete metadata and approval-source rows with final document references, reviewer, date, and exact `Ready` status.
- Complete reviewer authority rows with reviewer, authority basis, evidence reference, and exact `Ready` status.
- Complete review record rows with minutes/version/register/change-log evidence, reviewer, date, and exact `Ready` status.
- Mark all required sign-off items as `Approved` with evidence references and exact `Ready` status.
- Complete every personal-data scope row with purpose, retention, access role, and exact `Ready` status.
- Mark all risky mechanisms as `Rejected` with notes.
- Keep sample, draft, verbal, informal, pending, raw PII, payment approval, and prohibited benefit wording out of the sign-off file.
- Keep payment, paid membership, automatic settlement, and permanent regional rights outside approval unless separately reviewed.
- Rerun this gate and then rerun `node .\scripts\trial-readiness-audit.mjs`.

## Boundary

Do not collect real owner personal data or claim controlled-trial readiness while this gate is `LEGAL_PRIVACY_SIGNOFF_NOT_READY`.

