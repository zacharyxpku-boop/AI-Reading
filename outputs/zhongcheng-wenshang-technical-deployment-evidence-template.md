# Zhongcheng Wenshang Technical Deployment Evidence Template

Status: template. Fill with redacted deployment evidence only. Do not paste secrets.

## Submission Metadata

- Submitted by:
- Role:
- Date:
- Deployment environment:
- Related deployment handoff:

## Environment Evidence

| Item | Redacted Value Or Reference | Evidence File | Status |
|---|---|---|---|
| Production HTTPS API URL | TODO | TODO | Missing |
| Approved CORS origin | TODO | TODO | Missing |
| `NODE_ENV=production` | TODO | TODO | Missing |
| `DATA_STORE=postgres` | TODO | TODO | Missing |
| Non-local PostgreSQL database | TODO | TODO | Missing |
| `DEV_LOGIN_ENABLED=false` | TODO | TODO | Missing |
| WeChat credentials configured in secret store | TODO | TODO | Missing |
| Strong JWT secret configured in secret store | TODO | TODO | Missing |
| Miniapp production API URL configured | TODO | TODO | Missing |
| Real enterprise AppID configured in miniapp project | TODO | TODO | Missing |

## Production API Evidence

Use real redacted deployment evidence. Each row must include a URL/API/smoke/ready/deploy/artifact/evidence/report/review reference, reviewer, date, and `Ready` status.

| Item | Evidence Reference | Reviewer | Date | Status |
|---|---|---|---|---|
| Production HTTPS API URL ownership | TODO | TODO | TODO | Missing |
| Remote /health response evidence | TODO | TODO | TODO | Missing |
| Remote /ready response evidence | TODO | TODO | TODO | Missing |
| Approved CORS origin evidence | TODO | TODO | TODO | Missing |
| Miniapp API base URL points to production HTTPS API | TODO | TODO | TODO | Missing |

## Database Evidence

Use redacted production/trial database evidence. Do not paste raw database URLs, passwords, or private console details.

| Item | Evidence Reference | Reviewer | Date | Status |
|---|---|---|---|---|
| PostgreSQL deployment target approved | TODO | TODO | TODO | Missing |
| Non-local database connection verified | TODO | TODO | TODO | Missing |
| Migration status captured | TODO | TODO | TODO | Missing |
| Backup restore evidence pack linked | TODO | TODO | TODO | Missing |
| Memory repository disabled | TODO | TODO | TODO | Missing |

## Secret Configuration Evidence

Use secret-store references only. Do not paste secret values.

| Item | Evidence Reference | Reviewer | Date | Status |
|---|---|---|---|---|
| WeChat credential secret-store reference | TODO | TODO | TODO | Missing |
| JWT secret-store reference | TODO | TODO | TODO | Missing |
| Database credential secret-store reference | TODO | TODO | TODO | Missing |
| Development login disabled in production config | TODO | TODO | TODO | Missing |
| Secret rotation owner recorded | TODO | TODO | TODO | Missing |

## Observability and Rollback Evidence

Use redacted monitoring, logging, rollback, and on-call evidence for the target environment.

| Item | Evidence Reference | Reviewer | Date | Status |
|---|---|---|---|---|
| API health monitoring configured | TODO | TODO | TODO | Missing |
| Error alert channel configured | TODO | TODO | TODO | Missing |
| Structured log retention configured | TODO | TODO | TODO | Missing |
| Rollback runbook linked | TODO | TODO | TODO | Missing |
| Deployment owner on-call path recorded | TODO | TODO | TODO | Missing |

## Required Commands

Paste command outputs with secrets redacted.

```powershell
npm.cmd run verify
npm.cmd run verify:trial-backend
npm.cmd run verify:trial-smoke
node .\scripts\verify-miniapp.mjs
node .\scripts\verify-trial-environment.mjs
```

## Required Gate Results

| Gate | Required Result | Actual Result | Evidence File |
|---|---|---|---|
| Backend environment gate | `TRIAL_BACKEND_READY` | TODO | `outputs/zhongcheng-wenshang-trial-backend-gate.md` |
| Remote API smoke gate | `TRIAL_API_SMOKE_READY` | TODO | `outputs/zhongcheng-wenshang-trial-api-smoke-gate.md` |
| Miniapp environment gate | `TRIAL_ENVIRONMENT_READY` | TODO | `outputs/zhongcheng-wenshang-trial-environment-gate.md` |

## Secret And PII Redaction Checklist

Confirm each as `Redacted`.

| Sensitive Item | Status |
|---|---|
| Database password | TODO |
| WeChat AppSecret | TODO |
| JWT secret | TODO |
| Access tokens | TODO |
| session_key | TODO |
| Raw phone numbers | TODO |
| openid / unionid | TODO |

## Forbidden Content

Do not include:

- Raw `DATABASE_URL`.
- Raw `WECHAT_APP_SECRET`.
- Raw `JWT_SECRET`.
- Raw access token.
- Raw phone/openid/unionid/session_key.
- Localhost evidence as real pilot evidence.
- Memory-mode evidence as real pilot evidence.
- sample-only or template-only evidence.
- Draft, pending deployment, not yet deployed, not yet tested, to be confirmed, or TBC evidence.
- screenshot-only or manual-note-only evidence.
- local compose only, docker compose only, mock deploy, or fake endpoint evidence.

## After Submission

Update:

- `outputs/zhongcheng-wenshang-evidence-intake-checklist.md`

Then rerun:

- `npm.cmd run verify:trial-backend`
- `npm.cmd run verify:trial-smoke`
- `node .\scripts\verify-trial-environment.mjs`
- `node .\scripts\evidence-intake-status.mjs`
- `node .\scripts\trial-readiness-audit.mjs`
