# Zhongcheng Wenshang Business Decision Evidence Template

Status: template. Fill with approved business decisions only. This is not pilot approval by itself.

Current label remains `NOT_READY_FOR_REAL_PILOT` until all required gates pass.

## Submission Metadata

- Submitted by:
- Role:
- Date:
- Review meeting:
- Related review packet:

## Required Business Decisions

| Decision | Approved Value | Evidence Reference | Owner | Status |
|---|---|---|---|---|
| First trial city and scope | TODO | TODO | TODO | Missing |
| Enterprise WeChat Mini Program AppID ownership | TODO | TODO | TODO | Missing |
| First release excludes WeChat Pay / paid membership / online course payment | TODO | TODO | TODO | Missing |
| Organizer role is service/review only, not income-agent role | TODO | TODO | TODO | Missing |
| Pilot success criteria | TODO | TODO | TODO | Missing |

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

## Forbidden Content

Do not include:

- Raw AppSecret.
- Payment account credentials.
- Owner phone lists.
- Promises of guaranteed income.
- Team commission or pull-head income wording.
- Any claim that the product is production-ready.

## After Submission

Update:

- `outputs/zhongcheng-wenshang-evidence-intake-checklist.md`
- `outputs/zhongcheng-wenshang-release-review-packet-index.md`

Then rerun:

- `node .\scripts\evidence-intake-status.mjs`
- `node .\scripts\trial-readiness-audit.mjs`
