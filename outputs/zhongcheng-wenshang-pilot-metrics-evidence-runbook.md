# Zhongcheng Wenshang Pilot Metrics Evidence Runbook

Status: runbook only. This does not prove PMF, pilot success, paid-course validation, organizer qualification, or production readiness.

## Purpose

Give the business owner, operations owner, technical owner, legal/privacy owner, and metrics owner one shared procedure for filling `outputs/zhongcheng-wenshang-pilot-metrics-evidence.md` after a controlled first-city WeChat trial is actually approved and run.

The current project label remains:

`NOT_READY_FOR_REAL_PILOT`

## Required Owners

| Owner | Responsibility |
|---|---|
| Business owner | Approve first city, pilot scope, success criteria, no-payment boundary, and PMF review date. |
| Operations owner | Confirm event roster, invitation source, check-in handling, course-lead follow-up, and manual conversion review. |
| Technical owner | Provide production database/API export proof only after real deployment gates pass. |
| Legal/privacy owner | Confirm data collection scope, consent, retention, PII access, and wording boundaries. |
| Metrics owner | Own metric definitions, denominators, target values, baselines, exclusion rules, and final evidence packet quality. |

## Hard Stop Conditions

Stop and do not fill metrics as real evidence if any item below is true:

- `BUSINESS_DECISION_READY` is not present.
- `TECHNICAL_DEPLOYMENT_EVIDENCE_READY` is not present.
- `OPERATIONS_FIRST_EVENT_READY` is not present.
- `LEGAL_PRIVACY_SIGNOFF_READY` is not present.
- `DATA_PROTECTION_EVIDENCE_READY` is not present.
- The first city, event, measurement window, denominator, or reviewer owner is unclear.
- Source data comes from local mock data, localhost, staff-only rehearsal, screenshots without export proof, or manually edited numbers.
- Raw phone numbers, openid, unionid, session_key, payment screenshots, WeChat Pay proof, or course-payment records appear in the metrics packet.
- Any copy implies team commission, automatic rebate, regional income, guaranteed conversion, investment return, or cash-equivalent points.
- Organizer candidate count is interpreted as approved regional rights or revenue entitlement.

## Evidence Sequence

| Step | Evidence To Produce | Gate It Supports | Command |
|---:|---|---|---|
| 1 | Business decision evidence with city, no-payment boundary, organizer boundary, and numeric pilot success criteria. | `BUSINESS_DECISION_READY` | `node .\scripts\verify-business-decision-evidence.mjs` |
| 2 | Technical deployment evidence with production HTTPS API, PostgreSQL or approved database, WeChat login chain, and remote smoke result. | `TECHNICAL_DEPLOYMENT_EVIDENCE_READY` | `node .\scripts\verify-technical-deployment-evidence.mjs` |
| 3 | Operations first-event evidence with event plan, redacted seed owner list, invitation script, check-in SOP, course-lead follow-up SOP, and no-income-promise boundary. | `OPERATIONS_FIRST_EVENT_READY` | `node .\scripts\verify-operations-first-event.mjs` |
| 4 | Legal/privacy sign-off covering data scope, member wording, organizer wording, points wording, PII process, and rejected distribution/payment risks. | `LEGAL_PRIVACY_SIGNOFF_READY` | `node .\scripts\verify-legal-privacy-signoff.mjs` |
| 5 | Data-protection evidence covering backup, restore drill, monitoring, audit retention, PII access expiry/revocation, data rights handling, and incident escalation. | `DATA_PROTECTION_EVIDENCE_READY` | `node .\scripts\verify-data-protection-evidence.mjs` |
| 6 | Metrics evidence with definitions, source of truth, denominator, target, current baseline, exclusion rule, and exact `Ready` status for every required metric. | `PILOT_METRICS_EVIDENCE_READY` | `node .\scripts\verify-pilot-metrics-evidence.mjs` |
| 7 | Updated intake and trial-readiness reports showing remaining blockers. | `READY_FOR_CONTROLLED_WECHAT_TRIAL` prerequisite only | `node .\scripts\evidence-intake-status.mjs` and `node .\scripts\trial-readiness-audit.mjs` |

## Metric Source Rules

| Metric | Allowed Source Of Truth | Required Denominator | Required Exclusions |
|---|---|---|---|
| Qualified owner registrations | Production registration table or approved redacted export from deployed API | Invited qualified restaurant/hotel owners | Staff tests, duplicates, unconsented records, non-owner records |
| Attendance rate | Production check-in records or approved redacted check-in export | Qualified owner registrations | Late manual records without consent, staff tests, duplicate check-ins |
| Course lead rate | Production course-lead records or approved redacted course-lead export | Checked-in qualified owners | Payment or purchase claims, unconsented leads, leads outside event window |
| 24-hour follow-up completion | Operator follow-up status from deployed API or approved CRM handoff export | Course leads | Leads without approved contact consent, follow-up outside window |
| Manual conversion count | Operator-confirmed offline conversion records with reviewer note | Course leads | Unconfirmed, payment-pending, refund-risk, or staff demo records |
| Attribution coverage | Production attribution summary or approved event-source export | Qualified owner registrations | Direct admin entries without source, ambiguous source, staff-created tests |
| Organizer candidate count | Approved organizer candidate criteria applied to production records | Checked-in qualified owners | Income-promise candidates, commission candidates, regional-rights assumptions |
| PMF learning signal | Structured post-event feedback linked to event and qualified owner record | Checked-in qualified owners | Anonymous feedback without event match, staff notes, generic praise without actionability |

## Command Order

Run from `work/zhongcheng-wenshang-miniapp`:

```powershell
node .\scripts\verify-business-decision-evidence.mjs
node .\scripts\verify-technical-deployment-evidence.mjs
node .\scripts\verify-operations-first-event.mjs
node .\scripts\verify-legal-privacy-signoff.mjs
node .\scripts\verify-data-protection-evidence.mjs
node .\scripts\verify-pilot-metrics-evidence.mjs
node .\scripts\evidence-intake-status.mjs
node .\scripts\trial-readiness-audit.mjs
node .\scripts\run-trial-gates.mjs
```

## Evidence File Mapping

| Evidence File | Fill Only After |
|---|---|
| `outputs/zhongcheng-wenshang-pilot-metrics-evidence.md` | The first event has actually run under approved business, technical, operations, legal/privacy, and data-protection gates. |
| `outputs/zhongcheng-wenshang-business-decision-evidence.md` | Business owner has approved city, scope, no-payment boundary, organizer boundary, and success criteria. |
| `outputs/zhongcheng-wenshang-technical-deployment-evidence.md` | Technical owner has real deployment, database, smoke, and WeChat login proof. |
| `outputs/zhongcheng-wenshang-operations-first-event-evidence.md` | Operations owner has approved event, invitation, check-in, follow-up, and conversion handling evidence. |
| `outputs/zhongcheng-wenshang-legal-privacy-signoff.md` | Legal/privacy owner has approved data scope, wording, consent, and rejected prohibited mechanisms. |
| `outputs/zhongcheng-wenshang-data-protection-evidence.md` | Data protection owner has backup, restore, monitoring, audit, PII access, data rights, and incident evidence. |

## Redaction Rules

Never paste these values into the metrics evidence packet:

- raw phone numbers.
- openid or unionid.
- session_key.
- AppSecret.
- Access tokens.
- JWT.
- Raw database connection strings.
- Payment screenshots.
- WeChat Pay proof.
- Owner contact lists.

Use aggregate counts, redacted export references, masked screenshots, event IDs, export IDs, gate report paths, and reviewer notes instead.

## Required Evidence Packet

Each metric row must include:

| Field | Required Content |
|---|---|
| Definition | Plain-language calculation formula. |
| Source Of Truth | Production database/API/export or approved operations system, never local mock data. |
| Denominator | Exact cohort and time window. |
| Target | Numeric value approved before measurement starts. |
| Current Baseline | Numeric baseline or explicit zero baseline with reviewer approval. |
| Exclusion Rule | Staff, duplicate, unconsented, off-window, and prohibited-mechanism exclusions. |
| Status | Exact `Ready` only after all above fields and required hard gates are accepted. |

## Final Boundary

- This runbook can become `PILOT_METRICS_RUNBOOK_READY`.
- It does not mean `PILOT_METRICS_EVIDENCE_READY`.
- It does not mean `READY_FOR_CONTROLLED_WECHAT_TRIAL`.
- It does not claim PMF.
- It does not approve paid courses, WeChat Pay, membership fees, organizer income, regional rights, automatic rebate, team commission, or production launch.
- It does not permit collecting real restaurant or hotel owner personal data before business, technical, legal/privacy, operations, and data-protection hard gates pass.
