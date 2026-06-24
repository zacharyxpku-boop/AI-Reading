# Zhongcheng Wenshang Trial Env File Gate

Generated at: 2026-06-24T06:58:11.169Z

Conclusion: TRIAL_ENV_FILE_TEMPLATE_READY

Mode: template

This gate checks the shape of a controlled-trial API environment file without printing raw secrets. It does not prove that the values were deployed, that the backend is reachable, that WeChat approved the AppID, or that legal/privacy sign-off exists.

## Command

- Template check: `npm.cmd run verify:trial-env-file`
- Candidate check: `node scripts/verify-trial-env-file.mjs --env-file <path-to-secure-env-file>`
- Enforced candidate check: `node scripts/verify-trial-env-file.mjs --env-file <path-to-secure-env-file> --enforce`

## Checks

| ID | Check | Status | Evidence |
|---|---|---|---|
| env-file-exists | Candidate env file exists | PASS | .env.trial.example |
| required-keys | All controlled-trial keys are present | PASS | 17 required keys present. |
| node-env-production | NODE_ENV is production | PASS | NODE_ENV=production |
| host-bind | HOST is deployable | PASS | HOST=0.0.0.0 |
| postgres-store | DATA_STORE uses PostgreSQL | PASS | DATA_STORE=postgres |
| database-url-shape | DATABASE_URL is PostgreSQL, non-local, and SSL-shaped | PASS | DATABASE_URL=(placeholder) |
| cors-origin-https | CORS_ORIGIN is explicit HTTPS | PASS | CORS_ORIGIN=(placeholder) |
| dev-login-disabled | Development login stays disabled | PASS | DEV_LOGIN_ENABLED=false |
| rate-limits | Rate limits are positive and auth is stricter | PASS | RATE_LIMIT_MAX=120, AUTH_RATE_LIMIT_MAX=20 |
| wechat-credentials-shape | WeChat credentials are present and not echoed | PASS | WECHAT_APP_ID=(placeholder), WECHAT_APP_SECRET=(placeholder) |
| jwt-secret-shape | JWT_SECRET is present and not echoed | PASS | JWT_SECRET=(placeholder) |
| remote-smoke-targets | Remote smoke URLs are explicit HTTPS | PASS | TRIAL_API_BASE_URL=(placeholder), TRIAL_EXPECTED_CORS_ORIGIN=(placeholder) |
| placeholder-boundary | Template keeps placeholders for secrets and external URLs | PASS | Placeholder keys: DATABASE_URL, CORS_ORIGIN, WECHAT_APP_ID, WECHAT_APP_SECRET, JWT_SECRET, TRIAL_API_BASE_URL, TRIAL_EXPECTED_CORS_ORIGIN |

## Boundary

- `TRIAL_ENV_FILE_TEMPLATE_READY` means only that `.env.trial.example` is a complete non-secret template.
- `TRIAL_ENV_FILE_READY` means a supplied candidate env file has the expected shape, but still is not deployment evidence.
- Real trial readiness still requires `TRIAL_BACKEND_READY`, `TRIAL_API_SMOKE_READY`, miniapp production config, WeChat evidence, data-protection evidence, source-control evidence, and legal/privacy sign-off.
- Do not commit real `.env` files or attach raw secrets to evidence reports.

