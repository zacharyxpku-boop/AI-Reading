# WeChat Platform Submission Runbook

Status: internal submission-preparation runbook. This is not WeChat platform evidence, audit approval, or pilot readiness.

## Purpose

Use this runbook before the first controlled WeChat Mini Program trial package is submitted or uploaded for internal testers. It defines the minimum platform checks, evidence files, command order, redaction rules, and hard stops for Zhongcheng Wenshang.

Passing the runbook gate means the team has a rehearsable submission procedure. It does not mean `WECHAT_PLATFORM_EVIDENCE_READY`, `WECHAT_EVIDENCE_READY`, or `READY_FOR_CONTROLLED_WECHAT_TRIAL`.

## Required Owners

| Owner | Responsibility | Required Evidence |
|---|---|---|
| Business owner | Confirm first release scope, first city, account ownership, no-payment boundary, and organizer boundary. | `outputs/zhongcheng-wenshang-business-decision-evidence.md` |
| Technical owner | Configure AppID, request legal domain, upload version, tester/developer roles, production API URL, and backend gates. | `outputs/zhongcheng-wenshang-technical-deployment-evidence.md` |
| Legal/privacy owner | Approve privacy policy, user agreement, privacy protection guide content, data collection scope, and member/organizer wording. | `outputs/zhongcheng-wenshang-legal-privacy-signoff.md` |
| Operations owner | Confirm internal tester cohort, first event rehearsal boundary, and redacted evidence capture owner. | `outputs/zhongcheng-wenshang-operations-first-event-evidence.md` |

## Platform Setup Checklist

| Item | Minimum Requirement | Evidence Target |
|---|---|---|
| Enterprise Mini Program AppID | A real enterprise AppID owned by the approved business entity. Tourist AppID is not acceptable. | WeChat platform evidence |
| Service category | Category matches education/content/event invitation scope and does not imply online payment or regulated training that has not been approved. | WeChat platform evidence |
| Name, logo, and basic info | Basic information is submitted or approved for the same account that owns the AppID. | WeChat platform evidence |
| Request legal domain | Production HTTPS API origin is configured as request legal domain. Localhost, IP-only, and temporary tunnel proof are not acceptable. | WeChat platform evidence |
| Upload/download/socket domains | Mark as not needed or configure only approved HTTPS domains. | WeChat platform evidence |
| Domain ownership and ICP/filing status | Domain ownership, HTTPS certificate, and ICP/filing requirement/status are recorded by the technical owner. | WeChat platform evidence |
| Privacy protection guide | WeChat platform privacy protection guide is configured for personal data used in registration, course lead, organizer application, login, and audit flows. | Legal/privacy sign-off and WeChat platform evidence |
| User agreement URL | Approved user agreement URL is reachable and matches the first release scope. | Legal/privacy sign-off and WeChat platform evidence |
| Privacy policy URL | Approved privacy policy URL is reachable and matches collected fields and PII access process. | Legal/privacy sign-off and WeChat platform evidence |
| Developer and tester roles | Only required developer/tester accounts are added; evidence redacts private phone/email. | WeChat platform evidence |
| Upload version | WeChat DevTools upload version is recorded with version number, commit, build time, and operator. | WeChat platform evidence |
| Payment boundary | WeChat Pay remains disabled for first release unless separate business and legal approval exists. | Business decision and legal/privacy sign-off |

## Command Order

Run these from the repository root or the named subproject before filling the WeChat platform evidence file.

```powershell
C:\Windows\System32\WindowsPowerShell\v1.0\powershell.exe -ExecutionPolicy Bypass -File scripts\verify.ps1
```

```powershell
cd work\zhongcheng-wenshang-api
npm.cmd run verify
npm.cmd run verify:trial-backend
npm.cmd run verify:trial-smoke
```

```powershell
cd work\zhongcheng-wenshang-miniapp
node .\scripts\verify-miniapp.mjs
node .\scripts\verify-trial-environment.mjs
node .\scripts\verify-wechat-evidence.mjs
node .\scripts\verify-business-decision-evidence.mjs
node .\scripts\verify-legal-privacy-signoff.mjs
node .\scripts\verify-wechat-platform-evidence.mjs
node .\scripts\run-trial-gates.mjs
```

## Evidence File Mapping

| Evidence File | Meaning |
|---|---|
| `outputs/zhongcheng-wenshang-wechat-platform-evidence-template.md` | Blank template for platform setup proof. |
| `outputs/zhongcheng-wenshang-wechat-platform-evidence.md` | Filled and redacted platform setup proof. Missing today. |
| `outputs/zhongcheng-wenshang-wechat-platform-evidence-gate.md` | Automated check for filled platform setup proof. |
| `outputs/zhongcheng-wenshang-wechat-trial-evidence.md` | Filled WeChat DevTools or phone evidence proof. Missing today. |
| `outputs/zhongcheng-wenshang-trial-environment-gate.md` | AppID and production HTTPS API environment gate. |
| `outputs/zhongcheng-wenshang-legal-privacy-signoff.md` | Accountable legal/privacy approval. Missing today. |
| `outputs/zhongcheng-wenshang-business-decision-evidence.md` | Accountable first-city and business boundary approval. Missing today. |

## Redaction Rules

Never paste raw values for these items into the repository or evidence files:

- WeChat AppSecret
- access_token
- session_key
- openid
- unionid
- private account phone or email
- merchant ID or payment credentials
- raw tester personal data
- database password
- JWT secret

Screenshots must be cropped or annotated so unrelated account data, personal data, AppSecret, tokens, and payment credentials are not visible.

## Hard Stop Conditions

Stop before upload, submission, or external owner invitation if any condition is true:

- `project.config.json` still uses `touristappid`.
- `production.apiBaseUrl` is empty, localhost, IP-only, or not HTTPS.
- `TRIAL_BACKEND_READY` is not present.
- `TRIAL_API_SMOKE_READY` is not present.
- `TRIAL_ENVIRONMENT_READY` is not present.
- `WECHAT_EVIDENCE_READY` is not present.
- `WECHAT_PLATFORM_EVIDENCE_READY` is not present.
- `BUSINESS_DECISION_READY` is not present.
- `LEGAL_PRIVACY_SIGNOFF_READY` is not present.
- WeChat Pay, paid membership, course payment, refund, automatic rebate, organizer benefit, or regional right is enabled without separate legal review.
- Evidence contains raw phone, openid, unionid, session_key, AppSecret, token, payment credential, database secret, or JWT secret.

## Submission Boundary

This runbook supports internal readiness work only. It does not authorize public release, external restaurant/hotel owner pilot, payment collection, paid membership, course transaction, automatic settlement, team commission, multi-level distribution, permanent regional income, or production readiness.

The correct product label remains `NOT_READY_FOR_REAL_PILOT` until the final readiness gate says `READY_FOR_CONTROLLED_WECHAT_TRIAL`.
