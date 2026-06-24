# Zhongcheng Wenshang Evidence Intake Checklist

Date: 2026-06-24

Status: external evidence collection checklist. This is not proof that the product is pilot-ready.

## Purpose

Use this checklist to collect the missing external evidence required before the Zhongcheng Wenshang mini program can move from internal technical preview toward a controlled single-city pilot.

Do not paste secrets, raw phone numbers, openid, unionid, session_key, JWT, database URL with password, or personal data into this file.

## Current Decision Label

Current label: `NOT_READY_FOR_REAL_PILOT`.

This label must remain until every required evidence item is submitted, verified, and reflected in the gate reports.

## Intake Rules

- Evidence must be linked to a file, screenshot reference, command output, signed note, or gate report.
- Secret values must be redacted.
- Screenshots must not expose raw phone, openid, unionid, session_key, tokens, secrets, or database credentials.
- A verbal statement is not enough.
- A local mock, localhost URL, tourist AppID, skipped test, or empty template is not acceptable evidence.
- Any paid membership, course payment, refund, organizer benefit, or regional right must wait for legal sign-off.

## Business Owner Intake

| Item | Required Input | Acceptable Evidence | Current Status |
|---|---|---|---|
| First trial city | Confirm first city and scope. | Written decision note. | Missing |
| WeChat Mini Program AppID ownership | Confirm enterprise AppID belongs to the correct business entity. | Redacted AppID screenshot or platform note. | Missing |
| No-payment first release decision | Confirm whether first release excludes WeChat Pay, paid membership, and online course payment. | Written decision note. | Missing |
| Organizer boundary | Confirm organizer is service/review role, not automatic agent or regional income role. | Written decision note aligned with compliance review. | Missing |
| Pilot success criteria | Confirm target owner cohort, event count, registration target, attendance target, course-lead target, and follow-up SLA. | Written metric note. | Missing |

Business owner must not provide:

- Promises of permanent regional income.
- Team commission or multi-level distribution rules.
- Cash-equivalent point rules.
- Payment launch approval without legal review.

## Technical Intake

| Item | Required Input | Acceptable Evidence | Gate To Run | Current Status |
|---|---|---|---|---|
| Production HTTPS API URL | Deployed HTTPS API base URL. | Redacted URL note and smoke gate report. | `npm.cmd run verify:trial-smoke` | Missing |
| Approved CORS origin | Approved HTTPS miniapp/web origin. | Environment summary with secrets redacted. | `npm.cmd run verify:trial-smoke` | Missing |
| PostgreSQL database | Non-local trial database. | Migration log and backend gate report. | `npm.cmd run verify:trial-backend` | Missing |
| Production runtime config | `NODE_ENV=production`, `DATA_STORE=postgres`, `DEV_LOGIN_ENABLED=false`. | Backend gate report. | `npm.cmd run verify:trial-backend` | Missing |
| WeChat login credentials | Real `WECHAT_APP_ID` and `WECHAT_APP_SECRET` configured in secret store. | Backend gate report and WeChat login evidence, values redacted. | `npm.cmd run verify:trial-backend` | Missing |
| JWT secret | Strong `JWT_SECRET` in secret store. | Backend gate report, value redacted. | `npm.cmd run verify:trial-backend` | Missing |
| Miniapp production config | Real AppID and production HTTPS API selected. | Environment gate report. | `node .\scripts\verify-trial-environment.mjs` | Missing |
| Mini Program category | Confirm WeChat service category fits the first release business model. | Redacted platform note or screenshot reference. | `node .\scripts\verify-wechat-platform-evidence.mjs` | Missing |
| WeChat legal domain | Configure production HTTPS API under request legal domain. | Redacted WeChat platform domain note. | `node .\scripts\verify-wechat-platform-evidence.mjs` | Missing |
| ICP/domain/HTTPS evidence | Confirm domain ownership, ICP requirement/status, and valid HTTPS certificate. | Redacted domain/ICP/certificate note. | `node .\scripts\verify-wechat-platform-evidence.mjs` | Missing |
| WeChat privacy guide | Configure WeChat privacy protection guide for collected personal data. | Redacted platform note or screenshot reference. | `node .\scripts\verify-wechat-platform-evidence.mjs` | Missing |
| Developer/tester roles | Add required developer and tester accounts for internal trial. | Redacted role list by role name only. | `node .\scripts\verify-wechat-platform-evidence.mjs` | Missing |
| Upload version | Record DevTools upload version for review and rollback reference. | Version note and redacted upload screenshot reference. | `node .\scripts\verify-wechat-platform-evidence.mjs` | Missing |
| WeChat Pay boundary | Confirm WeChat Pay is disabled for first release or separately approved. | Business/legal decision note and platform evidence. | `node .\scripts\verify-wechat-platform-evidence.mjs` | Missing |
| Dev login disabled | `/auth/dev-login` does not return usable token. | Smoke gate report. | `npm.cmd run verify:trial-smoke` | Missing |
| Repository mode | `/health` reports `repositoryMode=postgres`. | Smoke gate report. | `npm.cmd run verify:trial-smoke` | Missing |
| Backup policy | Trial database backup policy and owner. | Redacted backup policy note. | `node .\scripts\verify-data-protection-evidence.mjs` | Missing |
| Backup retention | Backup schedule and retention period. | Redacted platform or owner note. | `node .\scripts\verify-data-protection-evidence.mjs` | Missing |
| Restore drill | Restore drill completed on non-production database. | Redacted restore drill log. | `node .\scripts\verify-data-protection-evidence.mjs` | Missing |
| RTO/RPO | Business and technical owners accept recovery objectives. | Written decision note. | `node .\scripts\verify-data-protection-evidence.mjs` | Missing |
| Monitoring owner | Monitoring and alert owner assigned. | Owner note with private contact redacted. | `node .\scripts\verify-data-protection-evidence.mjs` | Missing |
| API health/error monitoring | API health and error monitoring configured. | Redacted monitoring note or dashboard reference. | `node .\scripts\verify-data-protection-evidence.mjs` | Missing |
| Audit log retention | Audit log retention period approved. | Legal/technical retention note. | `node .\scripts\verify-data-protection-evidence.mjs` | Missing |
| PII export tracking | PII export/download tracking process approved. | Process note aligned with PII access workflow. | `node .\scripts\verify-data-protection-evidence.mjs` | Missing |
| PII expiry/revocation | PII access expiry and role revocation process approved. | Approval note. | `node .\scripts\verify-data-protection-evidence.mjs` | Missing |
| Data deletion/correction process | Owner request handling for deletion or correction. | Process note and owner assignment. | `node .\scripts\verify-data-protection-evidence.mjs` | Missing |
| Incident escalation | Incident response contact and escalation path. | Redacted escalation note. | `node .\scripts\verify-data-protection-evidence.mjs` | Missing |
| Redaction review | Evidence package redaction review completed. | Review note. | `node .\scripts\verify-data-protection-evidence.mjs` | Missing |
| WeChat evidence package | Filled DevTools or phone evidence file. | `outputs/zhongcheng-wenshang-wechat-trial-evidence.md`. | `node .\scripts\verify-wechat-evidence.mjs` | Missing |

Technical owner must not provide:

- Raw database passwords.
- Raw AppSecret.
- Raw JWT secret.
- Raw access tokens.
- Screenshots containing secrets.
- Localhost or memory-mode evidence as real trial evidence.

## Operations Intake

| Item | Required Input | Acceptable Evidence | Current Status |
|---|---|---|---|
| First event topic | Confirm event title and owner pain point. | Event brief. | Missing |
| Venue and host | Confirm venue, host, date, capacity, and city. | Event plan note. | Missing |
| Seed owner list | Prepare target restaurant/hotel owner list. | Redacted count and segmentation note, not raw phone list. | Missing |
| Invitation script | Prepare invitation copy for owner outreach. | Script document. | Missing |
| Check-in SOP | Define check-in owner, method, and exception handling. | SOP note. | Missing |
| Follow-up SOP | Define 24-hour course-lead follow-up process. | SOP note. | Missing |
| Organizer candidate criteria | Define service-based candidate criteria. | Criteria note aligned with compliance review. | Missing |

Operations owner must not provide:

- Raw phone list in public evidence.
- Income promises.
- "Invite people to earn money" wording.
- Automatic rebate or settlement wording.

## Legal And Compliance Intake

| Item | Required Input | Acceptable Evidence | Current Status |
|---|---|---|---|
| Privacy policy | Approve personal-information collection and usage. | Signed or accountable approval note. | Missing |
| User agreement | Approve miniapp terms. | Signed or accountable approval note. | Missing |
| Personal-data scope | Confirm fields collected for registration, course leads, and organizer applications. | Data scope approval note. | Missing |
| Member benefit wording | Approve discount and learning benefit wording. | Approval note. | Missing |
| Organizer agreement | Approve organizer service/review role and exit mechanism. | Approval note. | Missing |
| Points/contribution wording | Confirm points are not cash-equivalent and not rebate settlement. | Approval note. | Missing |
| Course consultation wording | Confirm no payment/refund promise is enabled in first release. | Approval note. | Missing |
| PII access process | Approve full-phone access request, review, expiry, and revocation process. | Approval note. | Missing |

Legal owner must explicitly reject:

- Multi-level distribution.
- Team commission.
- Pull-head income.
- Permanent regional income.
- Guaranteed return.
- Cash-equivalent points.
- Automatic settlement.

## Evidence File Targets

Fill or update these files after evidence is collected:

- `outputs/zhongcheng-wenshang-accepted-evidence-template-pack.md`
- `outputs/zhongcheng-wenshang-business-decision-evidence-template.md`
- `outputs/zhongcheng-wenshang-technical-deployment-evidence-template.md`
- `outputs/zhongcheng-wenshang-data-protection-evidence-template.md`
- `outputs/zhongcheng-wenshang-data-protection-evidence.md`
- `outputs/zhongcheng-wenshang-data-protection-evidence-gate.md`
- `outputs/zhongcheng-wenshang-wechat-platform-evidence-template.md`
- `outputs/zhongcheng-wenshang-wechat-platform-evidence.md`
- `outputs/zhongcheng-wenshang-wechat-platform-evidence-gate.md`
- `outputs/zhongcheng-wenshang-operations-first-event-evidence-template.md`
- `outputs/zhongcheng-wenshang-legal-privacy-signoff-template.md`
- `outputs/zhongcheng-wenshang-wechat-trial-evidence.md`
- `outputs/zhongcheng-wenshang-trial-backend-gate.md`
- `outputs/zhongcheng-wenshang-trial-api-smoke-gate.md`
- `outputs/zhongcheng-wenshang-trial-environment-gate.md`
- `outputs/zhongcheng-wenshang-wechat-evidence-gate.md`
- `outputs/zhongcheng-wenshang-trial-readiness-gate.md`
- `outputs/zhongcheng-wenshang-release-review-packet-index.md`

## Required Gate Sequence After Intake

Run in this order:

1. API: `npm.cmd run verify`
2. API: `npm.cmd run verify:trial-backend`
3. API: `npm.cmd run verify:trial-smoke`
4. Miniapp: `node .\scripts\verify-miniapp.mjs`
5. Miniapp: `node .\scripts\verify-trial-environment.mjs`
6. WeChat evidence: `node .\scripts\verify-wechat-evidence.mjs`
7. WeChat platform evidence: `node .\scripts\verify-wechat-platform-evidence.mjs`
8. Data protection evidence: `node .\scripts\verify-data-protection-evidence.mjs`
9. Final audit: `node .\scripts\trial-readiness-audit.mjs`

Required pass labels:

- `BUSINESS_DECISION_READY`
- `TRIAL_BACKEND_READY`
- `TRIAL_API_SMOKE_READY`
- `TRIAL_ENVIRONMENT_READY`
- `WECHAT_EVIDENCE_READY`
- `WECHAT_PLATFORM_EVIDENCE_READY`
- `TECHNICAL_DEPLOYMENT_EVIDENCE_READY`
- `DATA_PROTECTION_EVIDENCE_READY`
- `OPERATIONS_FIRST_EVENT_READY`
- `LEGAL_PRIVACY_SIGNOFF_READY`
- `READY_FOR_CONTROLLED_WECHAT_TRIAL`

## Intake Completion Rule

The checklist is complete only when:

- Each required item has an accountable owner.
- Each required item has accepted evidence.
- All hard-stop items are cleared.
- All required gates pass.
- Legal/privacy sign-off exists.
- The final readiness gate changes from `NOT_READY_FOR_REAL_PILOT` to `READY_FOR_CONTROLLED_WECHAT_TRIAL`.

Until then, the correct status remains:

`NOT_READY_FOR_REAL_PILOT`
