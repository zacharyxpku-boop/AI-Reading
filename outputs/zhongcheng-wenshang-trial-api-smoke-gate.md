# Zhongcheng Wenshang Trial API Smoke Gate

Generated at: 2026-06-24T09:16:13.262Z

Conclusion: TRIAL_API_SMOKE_NOT_READY

This gate checks a deployed trial API URL from outside the process. It does not prove database backups, legal approval, monitoring, or WeChat review approval.

## Inputs

- TRIAL_API_BASE_URL: (missing)
- TRIAL_EXPECTED_CORS_ORIGIN: (missing)

## Checks

| ID | Check | Status | Evidence |
|---|---|---|---|
| api-base-url | Trial API base URL is HTTPS and non-local | FAIL | TRIAL_API_BASE_URL is missing. |
| expected-cors-origin | Expected CORS origin is explicit HTTPS | FAIL | TRIAL_EXPECTED_CORS_ORIGIN is missing. |

## Required To Clear This Gate

- Set `TRIAL_API_BASE_URL` to the deployed HTTPS API origin, not localhost.
- Set `TRIAL_EXPECTED_CORS_ORIGIN` to the approved HTTPS miniapp/web origin used by the trial.
- `/health` must return JSON with `ok=true` and `repositoryMode=postgres`.
- `/ready` must return JSON with `ok=true`, production runtime, PostgreSQL repository, disabled dev login, WeChat login configured, and token signing configured.
- CORS must allow only the expected explicit HTTPS origin.
- `/auth/dev-login` must not return a usable development token.
- `/auth/wechat-login` must have an explicit configured boundary and must not expose `session_key`.
- Public health/auth responses must not leak phone numbers, openid, unionid, tokens, or secrets.

