# Zhongcheng Wenshang Pilot Metrics Evidence Template

Status: template. Fill this as `outputs/zhongcheng-wenshang-pilot-metrics-evidence.md` only after business owner, operations, technical owner, and legal/privacy reviewer agree on the trial measurement plan.

Current label remains `NOT_READY_FOR_REAL_PILOT` until all hard readiness gates pass.

## Submission Metadata

- Submitted by: TODO
- Role: TODO
- Date: TODO
- Trial city: TODO
- Measurement window: TODO
- Business owner reviewer: TODO
- Operations reviewer: TODO
- Technical reviewer: TODO
- Legal/privacy reviewer: TODO

## Metric Definitions

All rows must define the source, denominator, target, and exclusion rule. Use real API/database/WeChat evidence only after the technical and data-protection gates pass.

| Metric | Definition | Source Of Truth | Denominator | Target | Current Baseline | Exclusion Rule | Status |
|---|---|---|---|---:|---:|---|---|
| Qualified owner registrations | Restaurant or hotel owner registrations for the approved first event | TODO | Invited qualified owners | TODO | TODO | Exclude staff tests, duplicate registrations, unconsented records | Missing |
| Attendance rate | Checked-in qualified owners divided by qualified registrations | TODO | Qualified owner registrations | TODO | TODO | Exclude late manual records without consent | Missing |
| Course lead rate | Course consultation leads divided by checked-in qualified owners | TODO | Checked-in qualified owners | TODO | TODO | Exclude payment, purchase, or membership-interest records not tied to event follow-up | Missing |
| 24-hour follow-up completion | Course leads contacted within 24 hours divided by course leads | TODO | Course leads | TODO | TODO | Exclude leads without approved contact consent | Missing |
| Manual conversion count | Offline confirmed course conversions recorded by operator | TODO | Course leads | TODO | TODO | Exclude unconfirmed, payment-pending, or refund-risk records | Missing |
| Attribution coverage | Registrations with valid first-line source attribution divided by qualified registrations | TODO | Qualified owner registrations | TODO | TODO | Exclude direct staff/admin entries without source | Missing |
| Organizer candidate count | Members meeting approved organizer candidate criteria | TODO | Checked-in qualified owners | TODO | TODO | Exclude income-promise, commission, or regional-rights candidates | Missing |
| PMF learning signal | Qualitative owner feedback marked useful/actionable after event | TODO | Checked-in qualified owners | TODO | TODO | Exclude anonymous feedback without event match | Missing |

## Required Gate Results

| Gate | Required Result | Actual Result | Evidence File |
|---|---|---|---|
| Business decision gate | `BUSINESS_DECISION_READY` | TODO | `outputs/zhongcheng-wenshang-business-decision-gate.md` |
| Technical deployment evidence gate | `TECHNICAL_DEPLOYMENT_EVIDENCE_READY` | TODO | `outputs/zhongcheng-wenshang-technical-deployment-evidence-gate.md` |
| Operations first-event gate | `OPERATIONS_FIRST_EVENT_READY` | TODO | `outputs/zhongcheng-wenshang-operations-first-event-gate.md` |
| Legal/privacy sign-off gate | `LEGAL_PRIVACY_SIGNOFF_READY` | TODO | `outputs/zhongcheng-wenshang-legal-privacy-signoff-gate.md` |
| Data protection evidence gate | `DATA_PROTECTION_EVIDENCE_READY` | TODO | `outputs/zhongcheng-wenshang-data-protection-evidence-gate.md` |

## Required Command Outputs

Paste redacted command summaries only.

```text
node .\scripts\verify-business-decision-evidence.mjs
TODO
```

```text
node .\scripts\verify-operations-first-event.mjs
TODO
```

```text
node .\scripts\verify-legal-privacy-signoff.mjs
TODO
```

```text
node .\scripts\verify-data-protection-evidence.mjs
TODO
```

```text
node .\scripts\verify-pilot-metrics-evidence.mjs
TODO
```

## Forbidden Evidence

Do not use:

- Local mock data
- Localhost API flow as PMF proof
- Staff-only rehearsal records
- Raw phone numbers
- openid / unionid / session_key
- Payment screenshots
- WeChat Pay or membership purchase claims
- team commission, rebate, regional income, guaranteed conversion, or investment return wording
- Unconsented owner records

## Decision Boundary

Metrics evidence can support a controlled pilot review only after the required gates are ready. It cannot by itself approve production launch, paid membership, course payment, organizer rights, or regional benefits.
