# Zhongcheng Wenshang Business Decision Evidence Template

Status: template. Fill with approved business decisions only. This is not pilot approval by itself.

Current label remains `NOT_READY_FOR_REAL_PILOT` until all required gates pass.

## Submission Metadata

- Submitted by:
- Role:
- Date:
- Review meeting:
- Related review packet:

## Approval Source Evidence

Each row must point to a final approved decision artifact. Drafts, samples, verbal approval, informal approval, and pending legal review are not accepted.

| Approval Source | Evidence Reference | Approver | Date | Status |
|---|---|---|---|---|
| Business owner approval record | TODO | TODO | TODO | Missing |
| First city scope approval | TODO | TODO | TODO | Missing |
| No-payment boundary approval | TODO | TODO | TODO | Missing |
| Organizer boundary approval | TODO | TODO | TODO | Missing |
| Pilot success criteria approval | TODO | TODO | TODO | Missing |

## Decision Authority Evidence

Each row must identify who is allowed to make the decision and why. Verbal approval, informal approval, draft notes, samples, pending legal review, and TBC authority are not accepted.

| Authority Item | Decision Owner | Authority Basis | Evidence Reference | Status |
|---|---|---|---|---|
| Pilot scope decision authority | TODO | TODO | TODO | Missing |
| Payment exclusion decision authority | TODO | TODO | TODO | Missing |
| Organizer boundary decision authority | TODO | TODO | TODO | Missing |
| Success criteria decision authority | TODO | TODO | TODO | Missing |

## Decision Meeting Record

Each row must point to a signed meeting record, decision memo, or final change log.

| Meeting Item | Evidence Reference | Attendees | Date | Status |
|---|---|---|---|---|
| Decision meeting minutes | TODO | TODO | TODO | Missing |
| Attendee sign-off record | TODO | TODO | TODO | Missing |
| Risk acceptance memo | TODO | TODO | TODO | Missing |
| Decision change log | TODO | TODO | TODO | Missing |

## Required Business Decisions

| Decision | Approved Value | Evidence Reference | Owner | Status |
|---|---|---|---|---|
| First trial city and scope | TODO | TODO | TODO | Missing |
| Enterprise WeChat Mini Program AppID ownership | TODO | TODO | TODO | Missing |
| First release excludes WeChat Pay / paid membership / online course payment | TODO | TODO | TODO | Missing |
| Organizer role is service/review only, not income-agent role | TODO | TODO | TODO | Missing |
| Pilot success criteria | TODO | TODO | TODO | Missing |

## First City Scope

- City:
- Owner segment:
- Event type:
- Included scope:
- Excluded scope:
- Scope owner:

## Pilot Success Criteria

Fill only the approved numbers.

- Trial city:
- Trial period:
- Target owner cohort size:
- Target event count:
- Target registration count:
- Target attendance count:
- Target course-lead count:
- Required follow-up SLA:
- PMF review date:

## Success Criteria Freeze

Fill before measurement starts. Do not backfill targets after seeing results.

- Approval date:
- Target freeze date:
- Metrics owner:
- Business reviewer:

## Required Confirmations

Mark each as `Confirmed` or `Not confirmed`.

| Confirmation | Status | Evidence Reference |
|---|---|---|
| No automatic rebate in first release | TODO | TODO |
| No team commission | TODO | TODO |
| No multi-level distribution | TODO | TODO |
| No permanent regional income promise | TODO | TODO |
| No cash-equivalent points | TODO | TODO |
| No online payment collection before legal approval | TODO | TODO |

## Boundary Statements

Each row must be `Confirmed`.

| Boundary | Statement | Owner | Status |
|---|---|---|---|
| PMF not claimed by business decision alone | TODO | TODO | Missing |
| No paid membership approval | TODO | TODO | Missing |
| No course payment approval | TODO | TODO | Missing |
| No organizer income or regional rights approval | TODO | TODO | Missing |
| Legal/privacy sign-off still required | TODO | TODO | Missing |

## Forbidden Content

Do not include:

- Raw AppSecret.
- Payment account credentials.
- Owner phone lists.
- Promises of guaranteed income.
- Guaranteed conversion or investment return wording.
- Multi-level distribution, permanent regional income, or cash-equivalent points wording.
- WeChat Pay approved, paid membership approved, or course payment approved claims.
- Team commission or pull-head income wording.
- sample, draft, verbal approval, informal approval, or pending legal wording.
- Any claim that the product is production-ready, pilot-ready, or real external trial ready.

## After Submission

Update:

- `outputs/zhongcheng-wenshang-evidence-intake-checklist.md`
- `outputs/zhongcheng-wenshang-release-review-packet-index.md`

Then rerun:

- `node .\scripts\evidence-intake-status.mjs`
- `node .\scripts\trial-readiness-audit.mjs`
