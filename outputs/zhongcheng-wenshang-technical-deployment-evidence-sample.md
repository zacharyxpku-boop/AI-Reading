# Zhongcheng Wenshang Technical Deployment Evidence Sample

Status: `NON_EVIDENCE_SAMPLE`. This file is fake and does not prove deployment readiness.

## Submission Metadata

- Submitted by: Sample Technical Owner
- Role: Backend / Miniapp Engineer
- Date: 2026-06-24
- Deployment environment: sample-trial
- Related deployment handoff: `work/zhongcheng-wenshang-api/docs/trial-deployment-handoff.md`

## Environment Evidence

| Item | Redacted Value Or Reference | Evidence File | Status |
|---|---|---|---|
| Production HTTPS API URL | `https://api.example.invalid` | Sample smoke report, not real | Sample Only |
| Approved CORS origin | `https://miniapp.example.invalid` | Sample env summary, not real | Sample Only |
| `NODE_ENV=production` | Confirmed in sample | Sample backend gate, not real | Sample Only |
| `DATA_STORE=postgres` | Confirmed in sample | Sample backend gate, not real | Sample Only |
| Non-local PostgreSQL database | `postgres://[REDACTED]@[REDACTED]/[REDACTED]` | Sample migration log, not real | Sample Only |
| `DEV_LOGIN_ENABLED=false` | Confirmed in sample | Sample smoke report, not real | Sample Only |
| WeChat credentials configured in secret store | `WECHAT_APP_ID=wx***1234`, secret redacted | Sample secret-store screenshot ref, not real | Sample Only |
| Strong JWT secret configured in secret store | `[REDACTED]` | Sample secret-store screenshot ref, not real | Sample Only |
| Miniapp production API URL configured | `https://api.example.invalid` | Sample env gate, not real | Sample Only |
| Real enterprise AppID configured in miniapp project | `wx***1234` | Sample AppID screenshot ref, not real | Sample Only |

## Required Gate Results

| Gate | Required Result | Actual Result | Evidence File |
|---|---|---|---|
| Backend environment gate | `TRIAL_BACKEND_READY` | Sample only | sample file |
| Remote API smoke gate | `TRIAL_API_SMOKE_READY` | Sample only | sample file |
| Miniapp environment gate | `TRIAL_ENVIRONMENT_READY` | Sample only | sample file |

## Forbidden In Real Evidence

- Raw `DATABASE_URL`.
- Raw `WECHAT_APP_SECRET`.
- Raw `JWT_SECRET`.
- Raw access token.
- Raw phone/openid/unionid/session_key.

## Warning

This sample cannot be used to clear `TRIAL_BACKEND_READY`, `TRIAL_API_SMOKE_READY`, or `TRIAL_ENVIRONMENT_READY`.
