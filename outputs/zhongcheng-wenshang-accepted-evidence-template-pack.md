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
