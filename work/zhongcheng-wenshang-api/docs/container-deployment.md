# Zhongcheng Wenshang API Container Deployment

Status: technical deployment handoff. This is not proof that the backend has been deployed.

## Purpose

Use this document when packaging the API for a controlled trial backend. The container image is only one piece of readiness; real pilot use still requires PostgreSQL, HTTPS, WeChat credentials, smoke evidence, WeChat miniapp evidence, and legal/privacy sign-off.

## Build

```powershell
docker build -t zhongcheng-wenshang-api:trial .
```

## Required Runtime Environment

Use a secret manager or deployment-platform environment variables. Do not bake real values into the image.
Use `docs/trial-config-handoff.md` and run `npm.cmd run verify:trial-config-handoff` before setting real deployment values.

Required values:

- `NODE_ENV=production`
- `HOST=0.0.0.0`
- `PORT=8787`
- `DATA_STORE=postgres`
- `DATABASE_URL=<approved-postgres-url>`
- `POSTGRES_SSL=true`
- `CORS_ORIGIN=https://<approved-trial-origin>`
- `DEV_LOGIN_ENABLED=false`
- `WECHAT_APP_ID=<real-miniapp-appid>`
- `WECHAT_APP_SECRET=<real-miniapp-secret>`
- `JWT_SECRET=<strong-random-secret>`

Optional but recommended:

- `POSTGRES_MAX_CONNECTIONS=10`
- `RATE_LIMIT_WINDOW_MS=60000`
- `RATE_LIMIT_MAX=120`
- `AUTH_RATE_LIMIT_MAX=20`

## Run Shape

Example only. Replace placeholders through the deployment platform, not by committing values.

```powershell
docker run --rm -p 8787:8787 `
  --env-file .env.trial.local `
  zhongcheng-wenshang-api:trial
```

For a reviewable compose-shaped handoff, use `compose.trial.example.yml`. It expects real values to come from the deployment platform or an untracked local rehearsal env file.

```powershell
npm.cmd run verify:trial-compose
docker compose -f compose.trial.example.yml --profile migrate run --rm migrate
docker compose -f compose.trial.example.yml up -d api
```

The compose example still is not proof that the backend has been deployed, connected to the approved database, exposed through HTTPS, or smoke-tested from outside the runtime.

## Migration Requirement

Run migrations against the approved trial database before exposing the backend to the miniapp.

```powershell
npm.cmd run db:migrate
```

For containerized platforms, run the same command as a release job or one-off task using the same image and secret environment.

## Health And Smoke Evidence

The image includes a `/health` healthcheck, but that only proves the process responds locally inside the container. The deployed API must also expose `/ready`; that endpoint must return `ok=true` only when production runtime, PostgreSQL, disabled dev login, WeChat login configuration, token signing, rate limits, and explicit HTTPS CORS are all present.

Required external evidence:

```powershell
npm.cmd run verify:trial-config-handoff
npm.cmd run verify:trial-backend
npm.cmd run verify:trial-smoke
```

Required pass conditions:

- `TRIAL_CONFIG_HANDOFF_READY`
- `/ready` returns `ok=true` on the deployed API
- `TRIAL_BACKEND_READY`
- `TRIAL_API_SMOKE_READY`

## Hard Stop Conditions

- Image runs with `DATA_STORE=memory`.
- `DEV_LOGIN_ENABLED=true`.
- `DATABASE_URL` points to localhost or a developer machine.
- `CORS_ORIGIN` is empty, wildcard, HTTP, or not approved.
- WeChat credentials or JWT secret are missing.
- `/health` reports `repositoryMode=memory`.
- `/auth/dev-login` returns a usable token.
- Logs or evidence expose database URLs, JWTs, AppSecret, openid, unionid, session_key, or phone numbers.

## Boundary

Passing a static container handoff check only means the repository contains a deployable image definition and deployment instructions. It does not mean the API is deployed, reachable, backed by PostgreSQL, or approved for real owner data.
