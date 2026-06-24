# Zhongcheng Wenshang Accepted Evidence Template Pack

Date: 2026-06-24

Status: template index. This is not accepted evidence and does not make the product pilot-ready.

## Purpose

Use these templates to submit consistent evidence for the missing external inputs required before a controlled single-city pilot.

Current project label remains:

`NOT_READY_FOR_REAL_PILOT`

## Templates

| Owner | Template | Use For |
|---|---|---|
| Business Owner | `outputs/zhongcheng-wenshang-business-decision-evidence-template.md` | Trial city, AppID ownership, no-payment decision, organizer boundary, pilot success criteria. |
| Technical | `outputs/zhongcheng-wenshang-technical-deployment-evidence-template.md` | HTTPS API, CORS, PostgreSQL, production runtime, WeChat credentials, JWT, miniapp production config, gate reports. |
| Technical / Legal | `outputs/zhongcheng-wenshang-data-protection-evidence-template.md` | Backup policy, restore drill, RTO/RPO, monitoring, audit retention, PII export tracking, PII expiry/revocation, deletion/correction, incident escalation. |
| Technical | `outputs/zhongcheng-wenshang-wechat-platform-evidence-template.md` | WeChat platform AppID ownership, service category, legal domains, privacy guide, legal text URLs, developer/tester roles, upload version, payment boundary. |
| Operations | `outputs/zhongcheng-wenshang-operations-first-event-evidence-template.md` | First event plan, seed owner list summary, invitation script, check-in SOP, follow-up SOP, organizer candidate criteria. |
| Legal And Compliance | `outputs/zhongcheng-wenshang-legal-privacy-signoff-template.md` | Privacy policy, user agreement, data scope, member benefit wording, organizer agreement, points wording, PII process. |

## Fake Filled Examples

Use these only as format examples. They are marked `NON_EVIDENCE_SAMPLE` and cannot clear any gate.

- `outputs/zhongcheng-wenshang-fake-evidence-sample-pack.md`
- `outputs/zhongcheng-wenshang-business-decision-evidence-sample.md`
- `outputs/zhongcheng-wenshang-technical-deployment-evidence-sample.md`
- `outputs/zhongcheng-wenshang-operations-first-event-evidence-sample.md`
- `outputs/zhongcheng-wenshang-legal-privacy-signoff-sample.md`

## Submission Rules

- Do not paste secrets.
- Do not paste raw phone lists.
- Do not paste openid, unionid, session_key, access tokens, or JWT.
- Do not use screenshots that expose secrets or PII.
- Do not use localhost, memory-mode, tourist AppID, skipped tests, or unfilled templates as accepted evidence.
- Do not claim pilot readiness until the final readiness gate says `READY_FOR_CONTROLLED_WECHAT_TRIAL`.

## Highest Impact Evidence Acceptance Matrix

Collect these first because they block the most downstream gates. This section is an acceptance guide only; blank templates, sample files, and unreviewed notes do not clear gates.

| Priority | Evidence Item | Accepted Evidence | Rejected Evidence | Owner | Rerun After Submission |
|---:|---|---|---|---|---|
| 1 | WeChat Mini Program AppID ownership | Redacted WeChat platform screenshot or written platform note showing enterprise AppID ownership, service subject, and account role. AppSecret must be hidden. | `touristappid`, raw AppSecret, personal/unapproved AppID, text-only claim without platform reference. | Business Owner + Technical | `node .\scripts\verify-business-decision-evidence.mjs`; `node .\scripts\verify-trial-environment.mjs`; `node .\scripts\verify-wechat-platform-evidence.mjs` |
| 2 | Privacy policy | Accountable legal/privacy approval note with version, URL or document reference, personal-data scope, retention, access role, and effective date. | Draft text without approval, generic copied policy, policy that omits phone/openid/unionid/activity/lead data. | Legal And Compliance | `node .\scripts\verify-legal-privacy-signoff.mjs`; `node .\scripts\verify-wechat-platform-evidence.mjs` |
| 3 | User agreement | Accountable approval note with version, URL or document reference, member learning/activity/course-lead boundaries, and no payment or income promise in first release. | Marketing copy, unsigned draft, agreement that implies paid membership/payment/rebate/regional income approval. | Legal And Compliance | `node .\scripts\verify-legal-privacy-signoff.mjs`; `node .\scripts\verify-wechat-platform-evidence.mjs` |
| 4 | Miniapp production config | `project.config.json` with real AppID, production environment selected, `config/env.js` production API base URL set to approved HTTPS endpoint, and no localhost/mock fallback for trial mode. | Empty `apiBaseUrl`, local/dev selected environment, `touristappid`, screenshots only without committed config evidence. | Technical | `node .\scripts\verify-trial-environment.mjs`; `node .\scripts\verify-miniapp.mjs` |
| 5 | Production HTTPS API URL | Redacted deployment note with HTTPS URL, health result, CORS origin, `DATA_STORE=postgres`, dev login disabled, and smoke gate report. | Localhost/tunnel-only URL, memory repository mode, wildcard production CORS, skipped smoke test, raw secrets. | Technical | `npm.cmd run verify:trial-smoke`; `node .\scripts\verify-technical-deployment-evidence.mjs` |

## Owner Submission Packet

Each accepted evidence packet should include:

| Field | Required Content |
|---|---|
| Evidence owner | Accountable person or role, not a generic team name. |
| Decision or artifact version | Version, date, or commit/reference that can be rechecked. |
| Redacted proof | Screenshot reference, command output, gate report, platform note, or approval note with secrets/PII hidden. |
| Linked gate | The exact gate that should turn ready after this evidence is accepted. |
| Boundary statement | What this evidence still does not approve, especially payment, organizer income, full PII export, or public production launch. |

## Required Follow-up

After a template is filled and approved:

1. Update `outputs/zhongcheng-wenshang-evidence-intake-checklist.md`.
2. Rerun `node .\scripts\evidence-intake-status.mjs`.
3. Rerun the mapped gate for that owner.
4. Rerun `node .\scripts\trial-readiness-audit.mjs`.
5. Update `outputs/zhongcheng-wenshang-release-review-packet-index.md`.

## Current Truth

The templates make evidence collection easier. They are blank until the accountable owners fill them with accepted evidence.

Until accepted evidence exists, the correct status remains:

`NOT_READY_FOR_REAL_PILOT`
