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

## After Submission

Update:

- `outputs/zhongcheng-wenshang-evidence-intake-checklist.md`

Then rerun:

- `npm.cmd run verify:trial-backend`
- `npm.cmd run verify:trial-smoke`
- `node .\scripts\verify-trial-environment.mjs`
- `node .\scripts\evidence-intake-status.mjs`
- `node .\scripts\trial-readiness-audit.mjs`
