# Zhongcheng Wenshang Owner Decision Evidence Runbook

Status: runbook only. This does not approve a pilot and does not replace signed business or legal/privacy evidence.

## Purpose

Give the business owner and legal/privacy owner one shared command-order and evidence-order path for clearing the highest-impact non-technical blockers before a controlled WeChat trial can be considered.

Current project label remains:

`NOT_READY_FOR_REAL_PILOT`

## Required Owners

| Owner | Responsibility |
|---|---|
| Business owner | Approve first city, pilot scope, AppID ownership, no-payment boundary, organizer boundary, and success criteria. |
| Legal/privacy owner | Approve privacy policy, user agreement, personal-data scope, organizer agreement, points wording, course-consultation wording, and PII access process. |
| Technical owner | Provide technical gate reports only after business and legal decisions are explicit. |
| Operations owner | Prepare the first event only after business, legal/privacy, technical, WeChat, and data-protection hard gates pass. |

## Hard Stop Conditions

Stop and do not invite real restaurant or hotel owners if any item below is true:

- No written first trial city and scope.
- No accountable enterprise WeChat Mini Program AppID ownership evidence.
- No approved pilot success criteria.
- No approved privacy policy.
- No approved user agreement.
- No approved organizer agreement.
- No approved PII access request/review/expiry/revocation process.
- Payment, paid membership, course payment, automatic settlement, team commission, multi-level distribution, pull-head income, permanent regional income, guaranteed return, or cash-equivalent points are implied or unresolved.
- Raw AppSecret, payment credentials, owner phone lists, openid, unionid, session_key, access tokens, or JWT appear in the evidence packet.
- Evidence uses screenshots or notes without an accountable owner, date, version, and boundary statement.

## Decision Sequence

| Step | Evidence To Produce | Gate It Supports | Command |
|---:|---|---|---|
| 1 | First trial city and scope approval. | `BUSINESS_DECISION_READY` | `node .\scripts\verify-business-decision-evidence.mjs` |
| 2 | Enterprise WeChat Mini Program AppID ownership evidence with AppSecret hidden. | `BUSINESS_DECISION_READY`, `TRIAL_ENVIRONMENT_READY`, `WECHAT_PLATFORM_EVIDENCE_READY` | `node .\scripts\verify-business-decision-evidence.mjs` |
| 3 | First-release no-payment decision covering WeChat Pay, paid membership, and online course payment. | `BUSINESS_DECISION_READY`, `LEGAL_PRIVACY_SIGNOFF_READY` | `node .\scripts\verify-business-decision-evidence.mjs` |
| 4 | Organizer boundary: service/review/operations role only, not income-agent role. | `BUSINESS_DECISION_READY`, `LEGAL_PRIVACY_SIGNOFF_READY`, `OPERATIONS_FIRST_EVENT_READY` | `node .\scripts\verify-business-decision-evidence.mjs` |
| 5 | Pilot success criteria with city, cohort, event, registration, attendance, course-lead, SLA, and PMF review date. | `BUSINESS_DECISION_READY`, `READY_FOR_CONTROLLED_WECHAT_TRIAL` | `node .\scripts\verify-business-decision-evidence.mjs` |
| 6 | Privacy policy approval with version, URL or document reference, data scope, retention, access role, and effective date. | `LEGAL_PRIVACY_SIGNOFF_READY`, `WECHAT_PLATFORM_EVIDENCE_READY` | `node .\scripts\verify-legal-privacy-signoff.mjs` |
| 7 | User agreement approval with membership, learning, activity, course-lead, organizer, no-payment, and no-income-promise boundaries. | `LEGAL_PRIVACY_SIGNOFF_READY`, `WECHAT_PLATFORM_EVIDENCE_READY` | `node .\scripts\verify-legal-privacy-signoff.mjs` |
| 8 | Personal-data scope approval for name, phone, business name, city, WeChat openid/unionid, activity registration, course lead, and organizer application. | `LEGAL_PRIVACY_SIGNOFF_READY`, `DATA_PROTECTION_EVIDENCE_READY` | `node .\scripts\verify-legal-privacy-signoff.mjs` |
| 9 | Explicit rejection of multi-level distribution, team commission, pull-head income, permanent regional income, guaranteed return, cash-equivalent points, and automatic settlement. | `LEGAL_PRIVACY_SIGNOFF_READY`, `BUSINESS_DECISION_READY` | `node .\scripts\verify-legal-privacy-signoff.mjs` |
| 10 | Filled business and legal evidence files with owner, date, version, redacted proof, linked gate, and boundary statement. | `READY_FOR_CONTROLLED_WECHAT_TRIAL` prerequisite only | `node .\scripts\evidence-intake-status.mjs` |

## Command Order

Run from `work/zhongcheng-wenshang-miniapp`:

```powershell
node .\scripts\verify-business-decision-evidence.mjs
node .\scripts\verify-legal-privacy-signoff.mjs
node .\scripts\verify-wechat-platform-evidence.mjs
node .\scripts\verify-data-protection-evidence.mjs
node .\scripts\evidence-intake-status.mjs
node .\scripts\trial-readiness-audit.mjs
node .\scripts\run-trial-gates.mjs
```

## Evidence File Mapping

| Evidence File | Fill Only After |
|---|---|
| `outputs/zhongcheng-wenshang-business-decision-evidence.md` | The business owner has approved every required decision row as exact `Approved`, every risk confirmation as exact `Confirmed`, and all pilot success criteria are numeric where required. |
| `outputs/zhongcheng-wenshang-legal-privacy-signoff.md` | The legal/privacy owner has approved every required sign-off as exact `Approved`, every personal-data row is `Ready`, and all risky mechanisms are exact `Rejected`. |
| `outputs/zhongcheng-wenshang-wechat-platform-evidence.md` | Business AppID ownership, privacy policy, user agreement, legal domain, privacy guide, developer/tester roles, upload version, and payment boundary are all evidenced. |
| `outputs/zhongcheng-wenshang-data-protection-evidence.md` | Legal/privacy personal-data scope and PII process are approved before technical evidence for backup, restore, monitoring, audit, PII access, deletion/correction, and incident response is accepted. |

## Redaction Rules

Never paste these values into evidence files:

- Raw AppSecret.
- raw AppSecret must never appear in evidence.
- Payment account credentials.
- Owner phone lists.
- Raw phone numbers.
- openid or unionid.
- session_key.
- Access tokens.
- JWT.
- Raw database connection strings.

Use redacted platform notes, document versions, gate report paths, and masked screenshot references instead.

## Required Evidence Packet

Each owner packet must include:

| Field | Required Content |
|---|---|
| Evidence owner | Named accountable owner or role. |
| Decision or artifact version | Version, effective date, meeting note, commit, or document reference. |
| Redacted proof | Screenshot reference, approval note, gate report, or document link with secrets and PII hidden. |
| Linked gate | Exact gate that should change after evidence is accepted. |
| Boundary statement | What the evidence does not approve, especially payment, paid membership, organizer income, full PII export, public launch, or production readiness. |

## Final Boundary

- This runbook can become `OWNER_DECISION_RUNBOOK_READY`.
- It does not mean `BUSINESS_DECISION_READY`.
- It does not mean `LEGAL_PRIVACY_SIGNOFF_READY`.
- It does not mean `WECHAT_PLATFORM_EVIDENCE_READY`.
- It does not mean `DATA_PROTECTION_EVIDENCE_READY`.
- It does not permit collecting real restaurant or hotel owner personal data.
- It does not approve WeChat Pay, paid membership, online course payment, automatic rebate, team commission, multi-level distribution, permanent regional income, public launch, or production readiness.
