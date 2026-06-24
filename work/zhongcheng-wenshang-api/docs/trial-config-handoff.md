# Zhongcheng Wenshang Trial Config Handoff

Status: configuration handoff for a controlled-trial backend. This is not proof that real values exist.

Use this document when the technical owner prepares the API environment for a single-city WeChat Mini Program trial. Do not paste real secrets into Git, screenshots, chat, or handoff Markdown.

## Required Runtime Variables

| Variable | Required Value Shape | Owner | Secret | Gate |
|---|---|---|---|---|
| `NODE_ENV` | `production` | Technical | No | `verify:trial-backend` |
| `HOST` | `0.0.0.0` or platform equivalent | Technical | No | `verify:trial-backend` |
| `PORT` | Platform-assigned or approved API port | Technical | No | Deployment smoke |
| `DATA_STORE` | `postgres` | Technical | No | `verify:trial-backend` |
| `DATABASE_URL` | Approved non-local PostgreSQL URL with SSL when provider supports it | Technical | Yes | `verify:trial-backend`, `verify:postgres` |
| `POSTGRES_SSL` | `true` for managed trial database unless provider terminates SSL differently | Technical | No | Deployment review |
| `POSTGRES_MAX_CONNECTIONS` | Conservative pool size for trial | Technical | No | Deployment review |
| `CORS_ORIGIN` | Explicit approved HTTPS origin, never `*` | Technical | No | `verify:trial-backend`, `verify:trial-smoke` |
| `DEV_LOGIN_ENABLED` | `false` | Technical | No | `verify:trial-backend`, `verify:trial-smoke` |
| `RATE_LIMIT_WINDOW_MS` | Positive integer | Technical | No | `verify:trial-backend` |
| `RATE_LIMIT_MAX` | Positive integer | Technical | No | `verify:trial-backend` |
| `AUTH_RATE_LIMIT_MAX` | Positive integer not above `RATE_LIMIT_MAX` | Technical | No | `verify:trial-backend` |
| `WECHAT_APP_ID` | Real enterprise Mini Program AppID beginning with `wx` | Business + Technical | No | `verify:trial-backend`, WeChat evidence |
| `WECHAT_APP_SECRET` | Real Mini Program secret stored only in secret manager | Technical | Yes | `verify:trial-backend` |
| `JWT_SECRET` | Strong random secret, at least 32 characters | Technical | Yes | `verify:trial-backend` |
| `TRIAL_API_BASE_URL` | Deployed HTTPS API origin | Technical | No | `verify:trial-smoke` |
| `TRIAL_EXPECTED_CORS_ORIGIN` | Same approved HTTPS origin used for trial CORS proof | Technical | No | `verify:trial-smoke` |

## Forbidden Values

- `NODE_ENV=development` for a claimed trial backend.
- `DATA_STORE=memory` for any owner-facing trial.
- `DATABASE_URL` pointing at `localhost`, `127.0.0.1`, a developer laptop, or a disposable local container.
- `CORS_ORIGIN=*`, empty CORS, or HTTP-only origins.
- `DEV_LOGIN_ENABLED=true`.
- Placeholder values such as `<approved-postgres-host>`, `<real-miniapp-appid>`, or `<strong-random-jwt-secret>` in a deployed environment.
- Real `DATABASE_URL`, `WECHAT_APP_SECRET`, `JWT_SECRET`, access tokens, session keys, raw openid/unionid, or private keys in source control.

## Setup Order

1. Copy `.env.trial.example` into the deployment platform secret/config store, not into Git.
2. Replace every placeholder with approved real values owned by the correct business or technical owner.
3. Run database migrations against the approved trial PostgreSQL database.
4. Run `npm.cmd run verify:postgres` with the approved `DATABASE_URL`.
5. Run `npm.cmd run verify:trial-backend` in the configured deployment environment or with the exact deployment environment exported locally for review.
6. Deploy the API behind HTTPS.
7. Run `npm.cmd run verify:trial-smoke` with `TRIAL_API_BASE_URL` and `TRIAL_EXPECTED_CORS_ORIGIN`.
8. Record redacted command output in `outputs/zhongcheng-wenshang-technical-deployment-evidence.md`.
9. Keep the final project label as `NOT_READY_FOR_REAL_PILOT` until business, legal, WeChat platform, data protection, operations, source-control, and evidence gates also pass.

## Redaction Rules

- Show only whether secret values are present, never the full value.
- Mask database hostnames if they identify private infrastructure.
- Do not include query strings containing passwords or signed tokens.
- Do not include raw phone numbers, openid, unionid, `session_key`, or JWT values.
- If a secret was accidentally committed, rotate it and record the rotation evidence outside this repository.

## Review Checklist

| Item | Required Evidence |
|---|---|
| Runtime config matches the required table | Redacted deployment environment summary |
| Database is persistent and non-local | Redacted managed database proof plus migration output |
| CORS is explicit HTTPS | Smoke output showing expected origin only |
| Dev login is disabled | `verify:trial-backend` and `verify:trial-smoke` output |
| WeChat login uses backend `code2Session` | WeChat login chain gate plus real AppID evidence |
| Secrets are outside Git | Secret redaction guard plus deployment secret-store evidence |
| Rollback is possible | Deployment platform rollback or redeploy procedure |

Passing this handoff means the configuration path is reviewable. It does not prove deployment, legal approval, WeChat approval, data protection readiness, or real owner pilot readiness.
