# Zhongcheng Wenshang Technical Evidence Sequence

Status: TECHNICAL_EVIDENCE_SEQUENCE_READY

This sequence converts the Technical owner evidence tasks into a gate-aware collection order. It is generated from `outputs/zhongcheng-wenshang-owner-evidence-task-board.json`.

Current label remains `NOT_READY_FOR_REAL_PILOT`.

## Boundary

- This sequence does not prove technical deployment evidence.
- This sequence does not mean `TECHNICAL_DEPLOYMENT_EVIDENCE_READY`.
- Current technical evidence status remains `TECHNICAL_DEPLOYMENT_EVIDENCE_NOT_READY` until filled redacted deployment evidence passes its gate.
- This sequence does not mean `TRIAL_BACKEND_READY`, `TRIAL_API_SMOKE_READY`, `TRIAL_ENVIRONMENT_READY`, `WECHAT_PLATFORM_EVIDENCE_READY`, `WECHAT_EVIDENCE_READY`, `DATA_PROTECTION_EVIDENCE_READY`, `REMOTE_REPOSITORY_EVIDENCE_READY`, or `SOURCE_CONTROL_READY`.
- Do not paste raw secrets, database URLs with passwords, AppSecret, JWT secret, session_key, openid, unionid, raw phone numbers, access tokens, or owner contact lists.
- Do not collect real restaurant or hotel owner PII until legal/privacy and data-protection gates pass.

## Summary

- Technical tasks in owner board: 29
- Technical tasks sequenced: 29
- Additional remote/source-control task: YES
- Missing technical tasks from sequence: 0

## Phase Guidance

### Phase 1 - Environment Identity

Confirm the enterprise AppID and approved HTTPS API before any real WeChat or backend evidence is accepted.

### Phase 2 - Backend Runtime

Configure production runtime, database, auth secrets, and smoke checks with values redacted.

### Phase 3 - Source And CI

Push to approved remote and attach CI evidence before asking a technical team to continue from the handoff package.

### Phase 4 - WeChat Platform

Collect WeChat platform, DevTools, and phone evidence only after AppID, legal domain, and production API are known.

### Phase 5 - Data Protection

Collect backup, restore, monitoring, audit, and incident evidence before real owner personal data is collected.

## Sequenced Technical Tasks

| Phase | Task ID | Item | Current Status | Evidence Needed | Rerun / Review | Blocking Gates |
|---|---|---|---|---|---|---|
| Phase 1 - Environment Identity | TECH-01 | Production HTTPS API URL | Missing | Redacted URL note and smoke gate report. | npm.cmd run verify:trial-smoke | TRIAL_API_SMOKE_READY, TRIAL_ENVIRONMENT_READY, TECHNICAL_DEPLOYMENT_EVIDENCE_READY |
| Phase 1 - Environment Identity | TECH-07 | Miniapp production config | Missing | Environment gate report. | node .\scripts\verify-trial-environment.mjs | TRIAL_ENVIRONMENT_READY, TECHNICAL_DEPLOYMENT_EVIDENCE_READY, WECHAT_EVIDENCE_READY |
| Phase 2 - Backend Runtime | TECH-02 | Approved CORS origin | Missing | Environment summary with secrets redacted. | npm.cmd run verify:trial-smoke | TRIAL_API_SMOKE_READY, TECHNICAL_DEPLOYMENT_EVIDENCE_READY |
| Phase 2 - Backend Runtime | TECH-03 | PostgreSQL database | Missing | Migration log and backend gate report. | npm.cmd run verify:trial-backend | TRIAL_BACKEND_READY, TECHNICAL_DEPLOYMENT_EVIDENCE_READY |
| Phase 2 - Backend Runtime | TECH-04 | Production runtime config | Missing | Backend gate report. | npm.cmd run verify:trial-backend | TRIAL_BACKEND_READY, TECHNICAL_DEPLOYMENT_EVIDENCE_READY |
| Phase 2 - Backend Runtime | TECH-05 | WeChat login credentials | Missing | Backend gate report and WeChat login evidence, values redacted. | npm.cmd run verify:trial-backend | TRIAL_BACKEND_READY, TECHNICAL_DEPLOYMENT_EVIDENCE_READY |
| Phase 2 - Backend Runtime | TECH-06 | JWT secret | Missing | Backend gate report, value redacted. | npm.cmd run verify:trial-backend | TRIAL_BACKEND_READY, TECHNICAL_DEPLOYMENT_EVIDENCE_READY |
| Phase 2 - Backend Runtime | TECH-15 | Dev login disabled | Missing | Smoke gate report. | npm.cmd run verify:trial-smoke | TRIAL_API_SMOKE_READY |
| Phase 2 - Backend Runtime | TECH-16 | Repository mode | Missing | Smoke gate report. | npm.cmd run verify:trial-smoke | TRIAL_API_SMOKE_READY |
| Phase 3 - Source And CI | REMOTE-01 | Remote repository evidence | Missing | Approved remote origin URL, remote commit, reviewer access, branch rule, CI run URL, and readiness artifacts. | node .\scripts\verify-remote-repository-evidence.mjs | REMOTE_REPOSITORY_EVIDENCE_READY, SOURCE_CONTROL_READY |
| Phase 4 - WeChat Platform | TECH-08 | Mini Program category | Missing | Redacted platform note or screenshot reference. | node .\scripts\verify-wechat-platform-evidence.mjs | WECHAT_PLATFORM_EVIDENCE_READY |
| Phase 4 - WeChat Platform | TECH-09 | WeChat legal domain | Missing | Redacted WeChat platform domain note. | node .\scripts\verify-wechat-platform-evidence.mjs | WECHAT_PLATFORM_EVIDENCE_READY |
| Phase 4 - WeChat Platform | TECH-10 | ICP/domain/HTTPS evidence | Missing | Redacted domain/ICP/certificate note. | node .\scripts\verify-wechat-platform-evidence.mjs | WECHAT_PLATFORM_EVIDENCE_READY |
| Phase 4 - WeChat Platform | TECH-11 | WeChat privacy guide | Missing | Redacted platform note or screenshot reference. | node .\scripts\verify-wechat-platform-evidence.mjs | WECHAT_PLATFORM_EVIDENCE_READY |
| Phase 4 - WeChat Platform | TECH-12 | Developer/tester roles | Missing | Redacted role list by role name only. | node .\scripts\verify-wechat-platform-evidence.mjs | WECHAT_PLATFORM_EVIDENCE_READY |
| Phase 4 - WeChat Platform | TECH-13 | Upload version | Missing | Version note and redacted upload screenshot reference. | node .\scripts\verify-wechat-platform-evidence.mjs | WECHAT_PLATFORM_EVIDENCE_READY |
| Phase 4 - WeChat Platform | TECH-14 | WeChat Pay boundary | Missing | Business/legal decision note and platform evidence. | node .\scripts\verify-wechat-platform-evidence.mjs | WECHAT_PLATFORM_EVIDENCE_READY |
| Phase 4 - WeChat Platform | TECH-29 | WeChat evidence package | Missing | `outputs/zhongcheng-wenshang-wechat-trial-evidence.md`. | node .\scripts\verify-wechat-evidence.mjs | WECHAT_EVIDENCE_READY |
| Phase 5 - Data Protection | TECH-17 | Backup policy | Missing | Redacted backup policy note. | node .\scripts\verify-data-protection-evidence.mjs | DATA_PROTECTION_EVIDENCE_READY |
| Phase 5 - Data Protection | TECH-18 | Backup retention | Missing | Redacted platform or owner note. | node .\scripts\verify-data-protection-evidence.mjs | DATA_PROTECTION_EVIDENCE_READY |
| Phase 5 - Data Protection | TECH-19 | Restore drill | Missing | Redacted restore drill log. | node .\scripts\verify-data-protection-evidence.mjs | DATA_PROTECTION_EVIDENCE_READY |
| Phase 5 - Data Protection | TECH-20 | RTO/RPO | Missing | Written decision note. | node .\scripts\verify-data-protection-evidence.mjs | DATA_PROTECTION_EVIDENCE_READY |
| Phase 5 - Data Protection | TECH-21 | Monitoring owner | Missing | Owner note with private contact redacted. | node .\scripts\verify-data-protection-evidence.mjs | DATA_PROTECTION_EVIDENCE_READY |
| Phase 5 - Data Protection | TECH-22 | API health/error monitoring | Missing | Redacted monitoring note or dashboard reference. | node .\scripts\verify-data-protection-evidence.mjs | DATA_PROTECTION_EVIDENCE_READY |
| Phase 5 - Data Protection | TECH-23 | Audit log retention | Missing | Legal/technical retention note. | node .\scripts\verify-data-protection-evidence.mjs | DATA_PROTECTION_EVIDENCE_READY |
| Phase 5 - Data Protection | TECH-24 | PII export tracking | Missing | Process note aligned with PII access workflow. | node .\scripts\verify-data-protection-evidence.mjs | DATA_PROTECTION_EVIDENCE_READY |
| Phase 5 - Data Protection | TECH-25 | PII expiry/revocation | Missing | Approval note. | node .\scripts\verify-data-protection-evidence.mjs | DATA_PROTECTION_EVIDENCE_READY |
| Phase 5 - Data Protection | TECH-26 | Data deletion/correction process | Missing | Process note and owner assignment. | node .\scripts\verify-data-protection-evidence.mjs | DATA_PROTECTION_EVIDENCE_READY |
| Phase 5 - Data Protection | TECH-27 | Incident escalation | Missing | Redacted escalation note. | node .\scripts\verify-data-protection-evidence.mjs | DATA_PROTECTION_EVIDENCE_READY |
| Phase 5 - Data Protection | TECH-28 | Redaction review | Missing | Review note. | node .\scripts\verify-data-protection-evidence.mjs | DATA_PROTECTION_EVIDENCE_READY |

## Minimum Command Order

```powershell
npm.cmd run verify:trial-backend
npm.cmd run verify:trial-smoke
node .\scripts\verify-trial-environment.mjs
node .\scripts\verify-remote-repository-evidence.mjs
node .\scripts\verify-wechat-platform-evidence.mjs
node .\scripts\verify-wechat-evidence.mjs
node .\scripts\verify-data-protection-evidence.mjs
node .\scripts\verify-technical-deployment-evidence.mjs
node .\scripts\run-trial-gates.mjs
```

## Stop Rules

- Stop if the API is not HTTPS, uses memory mode, or dev login is enabled.
- Stop if the miniapp still uses `touristappid` or localhost API.
- Stop if WeChat credentials, JWT, database password, raw openid/unionid/session_key, or raw phone numbers appear in any evidence.
- Stop if the remote smoke gate is skipped.
- Stop if legal/privacy sign-off is missing before real owner PII is collected.

