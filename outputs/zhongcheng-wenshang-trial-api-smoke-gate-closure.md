# Zhongcheng Wenshang Trial API Smoke Gate Closure

Date: 2026-06-24

## What Was Completed

- Added a remote deployed-backend smoke gate for trial API verification.
- Added production-safe development login configuration:
  - `DEV_LOGIN_ENABLED` defaults to `true` in development.
  - `DEV_LOGIN_ENABLED` defaults to `false` when `NODE_ENV=production`.
  - `/auth/dev-login` returns `404` when development login is disabled.
- Added automated smoke checks for:
  - `TRIAL_API_BASE_URL` is HTTPS and non-local.
  - `TRIAL_EXPECTED_CORS_ORIGIN` is explicit HTTPS.
  - `/health` is reachable.
  - `/health` reports `repositoryMode=postgres`.
  - CORS response matches the expected origin.
  - `/auth/dev-login` does not return a usable token.
  - `/auth/wechat-login` has an explicit configured boundary and does not expose `session_key`.
  - Public smoke responses do not contain obvious phone/openid/unionid/token/secret patterns.
- Wired the smoke gate into API package scripts.
- Wired the smoke gate into the miniapp trial runbook.
- Wired the smoke report into the conservative miniapp trial-readiness audit.

## Files Changed

- `work/zhongcheng-wenshang-api/src/config/runtimeConfig.mjs`
- `work/zhongcheng-wenshang-api/src/server.mjs`
- `work/zhongcheng-wenshang-api/src/http/app.mjs`
- `work/zhongcheng-wenshang-api/tests/security.test.mjs`
- `work/zhongcheng-wenshang-api/scripts/verify-trial-smoke.mjs`
- `work/zhongcheng-wenshang-api/scripts/verify-trial-backend.mjs`
- `work/zhongcheng-wenshang-api/scripts/verify-api.mjs`
- `work/zhongcheng-wenshang-api/package.json`
- `work/zhongcheng-wenshang-api/.env.local.example`
- `work/zhongcheng-wenshang-api/README.md`
- `work/zhongcheng-wenshang-miniapp/docs/wechat-devtools-trial-runbook.md`
- `work/zhongcheng-wenshang-miniapp/scripts/verify-miniapp.mjs`
- `work/zhongcheng-wenshang-miniapp/scripts/trial-readiness-audit.mjs`

## Verification

Passed:

- `npm.cmd run verify`
  - 19 tests passed.
  - PostgreSQL integration remained skipped because `DATABASE_URL` is not configured.
- `node .\scripts\verify-miniapp.mjs`

Generated expected not-ready reports:

- `npm.cmd run verify:trial-backend`
  - Status: `TRIAL_BACKEND_NOT_READY`
- `npm.cmd run verify:trial-smoke`
  - Status: `TRIAL_API_SMOKE_NOT_READY`
- `node .\scripts\trial-readiness-audit.mjs`
  - Status: `NOT_READY_FOR_REAL_PILOT`
- `node .\scripts\verify-wechat-evidence.mjs`
  - Status: `WECHAT_EVIDENCE_NOT_READY`

## Current Truth

This is meaningful productization progress, but it is not a real external pilot yet.

The remote API smoke gate currently reports not ready because no real deployed HTTPS backend URL was provided through `TRIAL_API_BASE_URL`.

The product still cannot be called pilot-ready until the team provides and verifies:

- Real deployed HTTPS API base URL.
- Expected HTTPS CORS origin.
- PostgreSQL-backed backend.
- Real WeChat Mini Program AppID and `code2Session` credentials.
- Filled WeChat DevTools or phone evidence package.
- Legal/privacy sign-off for real user data and organizer/member benefit rules.

## Next Highest-Value Step

Add a trial deployment handoff runbook that tells the technical team exactly how to configure environment variables, run migrations, run the backend gate, run the remote smoke gate, and attach the generated reports to the WeChat trial evidence package.
