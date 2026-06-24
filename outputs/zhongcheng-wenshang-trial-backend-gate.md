# Zhongcheng Wenshang API Trial Backend Gate

Generated at: 2026-06-24T03:52:43.247Z

Conclusion: TRIAL_BACKEND_NOT_READY

This gate checks whether the API process is configured as a real controlled-trial backend. It does not prove legal approval, payment readiness, backup policy, or cloud monitoring.

## Checks

| ID | Check | Status | Evidence |
|---|---|---|---|
| runtime-config-valid | Runtime config can be read | PASS | readRuntimeConfig() succeeded. |
| node-env-production | NODE_ENV is production | FAIL | NODE_ENV=development |
| postgres-store | DATA_STORE uses PostgreSQL | FAIL | DATA_STORE=memory |
| database-url | DATABASE_URL is present and not local/dev | FAIL | DATABASE_URL is missing. |
| cors-origin | CORS_ORIGIN is explicit HTTPS | FAIL | CORS_ORIGIN=* |
| jwt-secret | JWT_SECRET is configured | FAIL | JWT_SECRET=(empty) |
| wechat-credentials | WeChat credentials are configured | FAIL | WECHAT_APP_ID=(empty), WECHAT_APP_SECRET=(empty) |
| dev-login-disabled | Development login is disabled | FAIL | DEV_LOGIN_ENABLED=true |
| network-bind | HOST is not local-only | FAIL | HOST=127.0.0.1 |
| rate-limits | Rate limits are configured | PASS | RATE_LIMIT_MAX=120, AUTH_RATE_LIMIT_MAX=20 |

## Current Meaning

- FAIL means this backend must stay local/internal and cannot support real owner data.
- PASS would only mean the process environment is shaped for a controlled trial; it still needs migration evidence, smoke tests, backups, monitoring, and compliance sign-off.

## Required To Clear This Gate

- Set `NODE_ENV=production`.
- Set `DATA_STORE=postgres` and point `DATABASE_URL` at the approved trial database, not localhost.
- Set explicit HTTPS `CORS_ORIGIN` for the miniapp/backend domain.
- Configure real `WECHAT_APP_ID`, `WECHAT_APP_SECRET`, and a strong `JWT_SECRET`.
- Keep `DEV_LOGIN_ENABLED=false` in every trial or production environment.
- Run migrations, seeds only where appropriate, PostgreSQL integration tests, and smoke tests against the deployed backend.

