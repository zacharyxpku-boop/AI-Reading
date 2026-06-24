# Zhongcheng Wenshang Technical Deployment Evidence Runbook

Status: runbook only. This does not prove a real deployment and does not make the product pilot-ready.

## Purpose

Give the technical owner a command-order and evidence-order path for turning the current local MVP foundation into reviewable deployment evidence.

Current project label remains:

`NOT_READY_FOR_REAL_PILOT`

## Required Owners

| Owner | Responsibility |
|---|---|
| Technical owner | Deploy API, configure secrets, configure database, run gates, collect redacted evidence. |
| Business owner | Confirm enterprise WeChat AppID ownership and approved pilot domain. |
| Legal/privacy owner | Confirm privacy policy, user agreement, data scope, and PII access boundary before real owner data collection. |
| Operations owner | Confirm first-event operations do not begin until technical, WeChat, data-protection, and legal gates pass. |

## Hard Stop Conditions

Stop and do not fill technical evidence as ready if any item below is true:

- Miniapp still uses `touristappid`.
- Miniapp production `apiBaseUrl` is empty, localhost, tunnel-only, or not HTTPS.
- API runs with `DATA_STORE=memory`.
- API production config uses wildcard CORS.
- API production config enables dev login.
- PostgreSQL migration has not run successfully.
- `JWT_SECRET`, `WECHAT_APP_SECRET`, `DATABASE_URL`, access tokens, session_key, openid, unionid, or raw phone numbers appear in evidence.
- Remote API smoke test is skipped.
- WeChat code2Session has not been tested against the deployed HTTPS backend.

## Evidence Sequence

| Step | Evidence To Produce | Gate It Supports | Command |
|---:|---|---|---|
| 1 | Real enterprise WeChat Mini Program AppID ownership reference, AppSecret hidden. | `TRIAL_ENVIRONMENT_READY`, `TECHNICAL_DEPLOYMENT_EVIDENCE_READY`, `WECHAT_PLATFORM_EVIDENCE_READY` | `node .\scripts\verify-trial-environment.mjs` |
| 2 | Miniapp production config with real AppID and approved HTTPS API base URL. | `TRIAL_ENVIRONMENT_READY` | `node .\scripts\verify-trial-environment.mjs` |
| 3 | API production environment summary: `NODE_ENV=production`, `DATA_STORE=postgres`, `DEV_LOGIN_ENABLED=false`, approved CORS origin. | `TRIAL_BACKEND_READY` | `npm.cmd run verify:trial-backend` |
| 4 | PostgreSQL migration log and database mode health evidence. | `TRIAL_BACKEND_READY` | `npm.cmd run verify:trial-backend` |
| 5 | WeChat credentials configured in secret store, values hidden. | `TRIAL_BACKEND_READY` | `npm.cmd run verify:trial-backend` |
| 6 | Strong JWT secret configured in secret store, value hidden. | `TRIAL_BACKEND_READY` | `npm.cmd run verify:trial-backend` |
| 7 | Deployed HTTPS API health and readiness result plus smoke gate report. | `TRIAL_API_SMOKE_READY` | `npm.cmd run verify:trial-smoke` |
| 8 | Remote API confirms `/ready.ok=true`, no dev login, no memory repository mode, WeChat/token readiness, and approved CORS. | `TRIAL_API_SMOKE_READY` | `npm.cmd run verify:trial-smoke` |
| 9 | Filled redacted technical evidence file with the exact gate outputs linked. | `TECHNICAL_DEPLOYMENT_EVIDENCE_READY` | `node .\scripts\verify-technical-deployment-evidence.mjs` |
| 10 | Unified gate and final audit rerun after technical evidence is accepted. | `READY_FOR_CONTROLLED_WECHAT_TRIAL` prerequisite only | `node .\scripts\run-trial-gates.mjs` |

## Command Order

Run from `work/zhongcheng-wenshang-api`:

```powershell
npm.cmd run verify
npm.cmd run verify:trial-backend
npm.cmd run verify:trial-smoke
```

Run from `work/zhongcheng-wenshang-miniapp`:

```powershell
node .\scripts\verify-miniapp.mjs
node .\scripts\verify-trial-environment.mjs
node .\scripts\verify-technical-deployment-evidence.mjs
node .\scripts\evidence-intake-status.mjs
node .\scripts\trial-readiness-audit.mjs
node .\scripts\run-trial-gates.mjs
```

## Evidence File Mapping

| Evidence File | Fill Only After |
|---|---|
| `outputs/zhongcheng-wenshang-technical-deployment-evidence.md` | `TRIAL_BACKEND_READY`, `TRIAL_API_SMOKE_READY`, and `TRIAL_ENVIRONMENT_READY` all pass with real external environment evidence. |
| `outputs/zhongcheng-wenshang-wechat-platform-evidence.md` | Business AppID ownership, legal domains, privacy guide, user agreement, privacy policy, tester/developer roles, upload version, and payment boundary evidence exist. |
| `outputs/zhongcheng-wenshang-data-protection-evidence.md` | Backup, restore drill, RTO/RPO, monitoring, audit retention, PII export tracking, PII expiry/revocation, deletion/correction, and incident response evidence exist. |
| `outputs/zhongcheng-wenshang-wechat-trial-evidence.md` | WeChat DevTools or real-phone run has non-empty screenshot references and uses the configured production API. |

## Redaction Rules

Never paste these values into reports, screenshots, logs, commits, or handoff files:

- Raw `DATABASE_URL`.
- Raw `WECHAT_APP_SECRET`.
- Raw `JWT_SECRET`.
- Access tokens.
- `session_key`.
- Raw phone numbers.
- `openid` or `unionid`.
- Full database connection string.

Use references such as "secret-store item name", "redacted deployment note", "gate report path", or "masked screenshot reference" instead.

## Required Evidence Packet

The final technical packet must include:

| Field | Required Content |
|---|---|
| Evidence owner | Named technical owner or accountable role. |
| Deployment reference | Commit SHA, deployment ID, environment name, and deployment time. |
| API URL | Approved HTTPS URL with no secrets in query string. |
| Config summary | Redacted summary of runtime mode, data store, CORS, dev-login state, WeChat credential presence, and JWT secret presence. |
| Database proof | Migration result and health evidence proving PostgreSQL or approved database mode. |
| Smoke proof | `TRIAL_API_SMOKE_READY` report path and timestamp, including `/ready` result. |
| Miniapp proof | `TRIAL_ENVIRONMENT_READY` report path and timestamp. |
| Boundary statement | What this evidence does not approve: payment, public launch, legal/privacy sign-off, WeChat platform approval, or real owner data collection by itself. |

## Handoff Boundary

- This runbook can become `TECHNICAL_DEPLOYMENT_RUNBOOK_READY`.
- It does not mean `TECHNICAL_DEPLOYMENT_EVIDENCE_READY`.
- It does not mean `TRIAL_BACKEND_READY`, `TRIAL_API_SMOKE_READY`, or `TRIAL_ENVIRONMENT_READY`.
- It does not approve WeChat Pay, paid membership, regional organizer income, public launch, or production readiness.
- It does not permit collecting real restaurant or hotel owner personal data before data-protection and legal gates pass.
