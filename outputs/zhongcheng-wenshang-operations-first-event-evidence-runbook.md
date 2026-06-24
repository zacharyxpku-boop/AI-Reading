# Zhongcheng Wenshang Operations First Event Evidence Runbook

Status: runbook only. This does not prove a real first event and does not permit inviting real restaurant or hotel owners.

## Purpose

Give the operations owner a command-order and evidence-order path for converting the first-event SOP pack into accepted first-event evidence after business, legal/privacy, WeChat, technical, and data-protection gates are ready.

Current project label remains:

`NOT_READY_FOR_REAL_PILOT`

## Required Owners

| Owner | Responsibility |
|---|---|
| Operations owner | Event topic, venue, host, invitation plan, seed owner summary, check-in SOP, follow-up SOP, and evidence packet. |
| Business owner | First city, no-payment boundary, organizer boundary, and pilot success criteria. |
| Legal/privacy owner | Invitation wording, privacy notice, personal-data scope, organizer wording, and PII process approval. |
| Technical owner | Miniapp production config, WeChat evidence, backend smoke, data-protection evidence, and PII export boundary. |

## Hard Stop Conditions

Stop and run internal rehearsal only if any item below is true:

- `BUSINESS_DECISION_READY` is not ready.
- `LEGAL_PRIVACY_SIGNOFF_READY` is not ready.
- `TRIAL_ENVIRONMENT_READY` is not ready.
- `WECHAT_EVIDENCE_READY` is not ready.
- `WECHAT_PLATFORM_EVIDENCE_READY` is not ready.
- `DATA_PROTECTION_EVIDENCE_READY` is not ready.
- `OPERATIONS_FIRST_EVENT_READY` is not ready with filled evidence.
- The final label is not `READY_FOR_CONTROLLED_WECHAT_TRIAL`.
- The invitation script includes income promise, automatic rebate, team commission, multi-level distribution, permanent regional income, guaranteed transaction, guaranteed payback, paid membership, online course payment, or cash-equivalent points.
- The evidence packet includes raw phone lists, raw phone numbers, openid, unionid, session_key, access tokens, JWT, or payment notes.

## Evidence Sequence

Required event-plan fields must be filled exactly in the evidence template:

| Required Field | Evidence Rule |
|---|---|
| Event topic | Approved topic and evidence reference. |
| Owner pain point | Approved owner pain point and evidence reference. |
| Venue | Approved venue and evidence reference. |
| Host | Approved host and evidence reference. |
| Date and time | Approved date/time and evidence reference. |
| Capacity | Approved capacity and evidence reference. |
| Target owner segment | Approved restaurant/hotel owner segment and evidence reference. |
| Invitation channel | Approved channel and evidence reference. |
| Check-in SOP | Ready SOP reference aligned with approved miniapp/backend flow. |

| Step | Evidence To Produce | Gate It Supports | Command |
|---:|---|---|---|
| 1 | Approved first-event topic, owner pain point, venue, host, date/time, capacity, owner segment, and invitation channel. | `OPERATIONS_FIRST_EVENT_READY` | `node .\scripts\verify-operations-first-event.mjs` |
| 2 | Redacted seed owner list summary with total target owners, restaurant count, hotel count, city/district coverage, list source, consent/outreach basis, and redacted evidence reference. | `OPERATIONS_FIRST_EVENT_READY` | `node .\scripts\verify-operations-first-event.mjs` |
| 3 | Approved invitation script with no income, commission, rebate, payment, or regional-rights language. | `OPERATIONS_FIRST_EVENT_READY`, `LEGAL_PRIVACY_SIGNOFF_READY` | `node .\scripts\verify-operations-first-event.mjs` |
| 4 | Registration confirmation script and check-in SOP using only approved miniapp/backend flows. | `WECHAT_EVIDENCE_READY`, `OPERATIONS_FIRST_EVENT_READY` | `node .\scripts\verify-wechat-evidence.mjs` |
| 5 | Course-lead follow-up SOP with 24-hour SLA and no purchase/payment implication. | `OPERATIONS_FIRST_EVENT_READY` | `node .\scripts\verify-operations-first-event.mjs` |
| 6 | Organizer candidate criteria aligned with headquarters review, service role, and no income-agent boundary. | `OPERATIONS_FIRST_EVENT_READY`, `BUSINESS_DECISION_READY`, `LEGAL_PRIVACY_SIGNOFF_READY` | `node .\scripts\verify-operations-first-event.mjs` |
| 7 | 24-hour follow-up owner assignment and issue-log owner. | `OPERATIONS_FIRST_EVENT_READY` | `node .\scripts\verify-operations-first-event.mjs` |
| 8 | Filled first-event evidence file with event plan rows exact `Approved`, SOP rows exact `Ready`, and boundary rows exact `Confirmed`. | `OPERATIONS_FIRST_EVENT_READY` | `node .\scripts\verify-operations-first-event.mjs` |
| 9 | WeChat evidence package after DevTools or phone run, with screenshot references and no exposed PII/secrets. | `WECHAT_EVIDENCE_READY` | `node .\scripts\verify-wechat-evidence.mjs` |
| 10 | Unified gate and final audit rerun after operations evidence is accepted. | `READY_FOR_CONTROLLED_WECHAT_TRIAL` prerequisite only | `node .\scripts\run-trial-gates.mjs` |

## Command Order

Run from `work/zhongcheng-wenshang-miniapp`:

```powershell
node .\scripts\verify-first-event-sop-pack.mjs
node .\scripts\verify-operations-rehearsal.mjs
node .\scripts\verify-operations-first-event.mjs
node .\scripts\verify-wechat-evidence.mjs
node .\scripts\evidence-intake-status.mjs
node .\scripts\trial-readiness-audit.mjs
node .\scripts\run-trial-gates.mjs
```

## Evidence File Mapping

| Evidence File | Fill Only After |
|---|---|
| `outputs/zhongcheng-wenshang-operations-first-event-evidence.md` | Business, legal/privacy, WeChat, platform, data-protection, and trial-environment hard gates are ready, and operations has approved event plan, redacted seed owner summary, scripts, SOPs, and boundary confirmations. |
| `outputs/zhongcheng-wenshang-wechat-trial-evidence.md` | WeChat DevTools or phone evidence exists with non-empty screenshot references, production miniapp config, approved event topic, venue/host, check-in SOP, and follow-up SOP. |
| `outputs/zhongcheng-wenshang-business-decision-evidence.md` | First city, no-payment boundary, organizer boundary, and pilot success criteria are approved. |
| `outputs/zhongcheng-wenshang-legal-privacy-signoff.md` | Invitation wording, organizer wording, member benefit wording, data scope, and PII process are approved. |

## Redaction Rules

Never paste these values into operations evidence:

- Raw phone lists.
- Raw phone numbers.
- openid or unionid.
- session_key.
- Access tokens.
- JWT.
- Payment notes or payment account credentials.
- Unredacted screenshots exposing owner personal data.

Use counts, segmentation notes, masked screenshots, gate report paths, and accountable approval references instead.

## Required Evidence Packet

The filled operations packet must include:

| Field | Required Content |
|---|---|
| Evidence owner | Named operations owner or accountable role. |
| Event reference | Trial city, event topic, venue, host, date/time, capacity, and target owner segment. |
| Redacted seed-owner proof | Counts and segmentation only; no raw phone list. |
| Script/SOP proof | Invitation script, registration confirmation script, check-in SOP, course-lead follow-up SOP, organizer candidate criteria, and 24-hour follow-up owner assignment. |
| Gate links | `OPERATIONS_FIRST_EVENT_READY`, `WECHAT_EVIDENCE_READY`, and final readiness report paths after rerun. |
| Boundary statement | What this evidence does not approve: payment, paid membership, organizer income, full PII export, public launch, or production readiness. |

## Final Boundary

- This runbook can become `OPERATIONS_FIRST_EVENT_RUNBOOK_READY`.
- It does not mean `OPERATIONS_FIRST_EVENT_READY`.
- It does not mean `WECHAT_EVIDENCE_READY`.
- It does not mean `READY_FOR_CONTROLLED_WECHAT_TRIAL`.
- It does not prove a real event happened.
- It does not permit inviting real restaurant or hotel owners before all hard gates pass.
- It does not approve WeChat Pay, paid membership, online course payment, automatic rebate, team commission, multi-level distribution, permanent regional income, or production readiness.
