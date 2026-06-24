# Zhongcheng Wenshang Trial Deployment Handoff

Status: engineering handoff for a controlled trial backend. This is not production approval.

## Purpose

Use this runbook when the technical team is preparing a real HTTPS backend for the Zhongcheng Wenshang mini program trial.

The goal is to prove the backend can support a controlled single-city internal or invited-owner trial without relying on localhost, in-memory data, fake WeChat login, or development login.

Use `docs/trial-config-handoff.md` as the source of truth for runtime variables, forbidden values, redaction rules, and setup order before copying any values into the deployment platform.

## Hard Stop Conditions

Stop and do not invite restaurant or hotel owners if any item below is true:

- `NODE_ENV` is not `production`.
- `DATA_STORE` is not `postgres`.
- `DATABASE_URL` points to localhost, a developer laptop, or a disposable local database.
- `CORS_ORIGIN` is `*`, empty, HTTP, or not the approved trial origin.
- `DEV_LOGIN_ENABLED` is `true`.
- `WECHAT_APP_ID`, `WECHAT_APP_SECRET`, or `JWT_SECRET` is missing.
- `/auth/dev-login` returns a usable token.
- `/auth/wechat-login` returns `501` during a claimed real WeChat trial.
- `/health` reports `repositoryMode=memory`.
- `/ready` does not return `ok=true` for production runtime, PostgreSQL, disabled dev login, WeChat login configuration, token signing, and explicit HTTPS CORS.
- Any report, log, screenshot, or support message exposes raw phone, openid, unionid, session_key, JWT, database URL, or secret.
- Legal/privacy owner has not approved real personal-data collection and organizer/member benefit wording.

## Required Inputs

Business owner must provide:

- Trial city and scope.
- Approved WeChat Mini Program AppID.
- Approved trial domain and HTTPS certificate owner.
- Approved privacy policy, user agreement, and organizer/member benefit wording.
- Named evidence owner.

Technical owner must provide:

- Deployed API base URL.
- PostgreSQL database host and credentials.
- Secret storage mechanism.
- `WECHAT_APP_ID`.
- `WECHAT_APP_SECRET`.
- Strong `JWT_SECRET`.
- Approved `CORS_ORIGIN`.
- Backup and rollback contact.
- API health/error monitoring owner.
- Log retention and incident contact.

Operations owner must provide:

- Test operator account mapping.
- Test member account mapping.
- Test organizer account mapping.
- Trial content, activity, and course-lead test scripts.
- Evidence file owner for the WeChat trial package.

## Environment Variables

Set these on the deployed backend environment. Do not commit real values.

```powershell
$env:NODE_ENV="production"
$env:HOST="0.0.0.0"
$env:PORT="8787"
$env:DATA_STORE="postgres"
$env:DATABASE_URL="<approved-postgres-url>"
$env:POSTGRES_SSL="true"
$env:POSTGRES_MAX_CONNECTIONS="10"
$env:CORS_ORIGIN="https://<approved-trial-origin>"
$env:DEV_LOGIN_ENABLED="false"
$env:RATE_LIMIT_WINDOW_MS="60000"
$env:RATE_LIMIT_MAX="120"
$env:AUTH_RATE_LIMIT_MAX="20"
$env:WECHAT_APP_ID="<real-miniapp-appid>"
$env:WECHAT_APP_SECRET="<real-miniapp-secret>"
$env:JWT_SECRET="<strong-random-secret>"
```

Smoke-gate caller environment:

```powershell
$env:TRIAL_API_BASE_URL="https://<deployed-api-origin>"
$env:TRIAL_EXPECTED_CORS_ORIGIN="https://<approved-trial-origin>"
```

## Deployment Sequence

1. Confirm source version.
   - Record branch or package artifact version.
   - Record commit hash if available.
   - Confirm no unreviewed local-only code is being deployed.

2. Provision PostgreSQL.
   - Create the trial database.
   - Restrict network access.
   - Enable SSL if the provider supports it.
   - Create a least-privilege application user.
   - Record backup policy and recovery owner.

3. Configure secrets.
   - Store `DATABASE_URL`, `WECHAT_APP_SECRET`, and `JWT_SECRET` in the deployment platform secret store.
   - Do not paste secret values into chat, evidence files, screenshots, or logs.

4. Verify the configuration handoff before provisioning real values.

   ```powershell
   npm.cmd run verify:trial-config-handoff
   npm.cmd run verify:trial-env-file
   npm.cmd run verify:trial-compose
   npm.cmd run verify:migration-rollback-runbook
   ```

   Required pass condition:

   - `outputs/zhongcheng-wenshang-trial-config-handoff-gate.md` shows `TRIAL_CONFIG_HANDOFF_READY`.
   - `outputs/zhongcheng-wenshang-trial-env-file-gate.md` shows `TRIAL_ENV_FILE_TEMPLATE_READY`.
   - `outputs/zhongcheng-wenshang-api-trial-compose-gate.md` shows `API_TRIAL_COMPOSE_READY`.
   - `outputs/zhongcheng-wenshang-migration-rollback-runbook-gate.md` shows `MIGRATION_ROLLBACK_RUNBOOK_READY`.

   `compose.trial.example.yml` gives the technical team a reviewable deployment shape. It still does not prove the backend is deployed, reachable, backed by the approved database, or ready for real owners.

   Before deployment, run `node scripts/verify-trial-env-file.mjs --env-file <secure-candidate-env-file>` against the actual candidate env file. A candidate pass is a preflight control only; it is not a substitute for `TRIAL_BACKEND_READY` or `TRIAL_API_SMOKE_READY`.

5. Prepare migration rollback.

   Read and complete `docs/migration-rollback-runbook.md` before touching the target database. The runbook requires a last approved backup, `schema_migrations` snapshot, owner assignment, rollback decision tree, and validation queries.

   Required evidence:

   - Migration rollback checklist from `docs/migration-rollback-runbook.md`.
   - Backup point and restore owner.
   - Confirmation that already-applied migration files were not edited.
   - Redacted pre-migration `schema_migrations` output.

6. Run migrations.

   ```powershell
   npm.cmd ci
   npm.cmd run db:migrate
   ```

   Required evidence:

   - Migration command output with secrets redacted.
   - Applied migration list or platform migration log.
   - Confirmation that `schema_migrations` exists.

7. Seed only approved trial data.
   - Do not seed fake production users.
   - Do not seed real phone numbers unless privacy approval is complete.
   - Prefer controlled test accounts first.

8. Configure operational monitoring.
   - Configure API health/error monitoring for `/health`, `/auth/wechat-login`, and 5xx responses.
   - Confirm deployed logs include `requestId`, method, path, statusCode, durationMs, and repositoryMode.
   - Confirm logs do not include request body, full query string, phone, openid, unionid, session_key, JWT, database URL, or secrets.
   - Record alert owner, backup owner, incident escalation path, and log retention period.

9. Start the backend.

   ```powershell
   npm.cmd start
   ```

   Required evidence:

   - Process start log with secrets redacted.
   - Repository mode log.
   - Deployment URL.
   - `/ready` response showing `ok=true`, `postgresRepository=true`, `wechatLoginConfigured=true`, `tokenSigningConfigured=true`, and `devLoginDisabled=true`.

10. Run local process gate on the target environment.

   ```powershell
   npm.cmd run verify:trial-backend
   ```

   Required pass condition:

   - `outputs/zhongcheng-wenshang-trial-backend-gate.md` shows `TRIAL_BACKEND_READY`.

11. Run deployed API smoke gate from a machine outside the backend process.

   ```powershell
   npm.cmd run verify:trial-smoke
   ```

   Required pass condition:

   - `outputs/zhongcheng-wenshang-trial-api-smoke-gate.md` shows `TRIAL_API_SMOKE_READY`.

12. Configure the miniapp environment.
   - Set miniapp production API base URL to the deployed HTTPS API.
   - Use the real enterprise AppID.
   - Confirm selected environment is production for the trial build.

13. Run miniapp environment gate.

    ```powershell
    node .\scripts\verify-trial-environment.mjs
    ```

    Required pass condition:

    - `outputs/zhongcheng-wenshang-trial-environment-gate.md` shows `TRIAL_ENVIRONMENT_READY`.

14. Run WeChat DevTools and phone evidence flow.
    - Use `work/zhongcheng-wenshang-miniapp/docs/wechat-devtools-trial-runbook.md`.
    - Fill `outputs/zhongcheng-wenshang-wechat-trial-evidence.md` from the v2 template.
    - Capture at least 10 screenshot references.
    - Redact all PII and secrets.

15. Run WeChat evidence gate.

    ```powershell
    node .\scripts\verify-wechat-evidence.mjs
    ```

    Required pass condition:

    - `outputs/zhongcheng-wenshang-wechat-evidence-gate.md` shows `WECHAT_EVIDENCE_READY`.

16. Run final readiness audit.

    ```powershell
    node .\scripts\trial-readiness-audit.mjs
    ```

    Required pass condition:

    - `outputs/zhongcheng-wenshang-trial-readiness-gate.md` shows `READY_FOR_CONTROLLED_WECHAT_TRIAL`.

## Evidence Package Checklist

Attach these files to the trial review packet:

- `outputs/zhongcheng-wenshang-trial-config-handoff-gate.md`
- `outputs/zhongcheng-wenshang-trial-env-file-gate.md`
- `outputs/zhongcheng-wenshang-migration-rollback-runbook-gate.md`
- `outputs/zhongcheng-wenshang-trial-backend-gate.md`
- `outputs/zhongcheng-wenshang-trial-api-smoke-gate.md`
- `outputs/zhongcheng-wenshang-trial-environment-gate.md`
- `outputs/zhongcheng-wenshang-wechat-trial-evidence.md`
- `outputs/zhongcheng-wenshang-wechat-evidence-gate.md`
- `outputs/zhongcheng-wenshang-trial-readiness-gate.md`
- Privacy/legal sign-off note.
- Backup, restore, and migration rollback note.
- Incident owner note.

## Rollback Plan

Rollback must be prepared before any owner-facing test:

- Use `docs/migration-rollback-runbook.md` as the source of truth for migration rollback.
- Disable miniapp access to the trial API by switching the configured API URL.
- Stop the backend service.
- Revoke or rotate `JWT_SECRET` if token leakage is suspected.
- Revoke WeChat AppSecret if it was exposed.
- Restore database from the last approved backup if trial data is corrupted.
- Export audit logs before cleanup if an incident happened.
- Notify business, operations, technical, and legal owners.

## Data Handling Rules

- Use test data until privacy/legal sign-off is complete.
- Store only the fields required by the MVP flow.
- Keep full phone export disabled unless a reviewed, time-limited, scoped PII access grant exists for the exact dataset, fields, and date range.
- Do not put phone numbers, openid, unionid, session_key, JWT, database URL, or secrets into evidence files.
- Record PII access requests, independent review, grant expiry, export audit metadata, and revocation before any exceptional access.
- Do not promise permanent regional income, team commission, cash-equivalent points, or automatic settlement.

## Acceptance Decision

The trial backend can be used only when all are true:

- Backend gate: `TRIAL_BACKEND_READY`.
- Candidate env file was preflighted without raw secrets in reports.
- Deployed readiness endpoint: `/ready` returns `ok=true` without exposing secrets.
- Remote API smoke gate: `TRIAL_API_SMOKE_READY`.
- Miniapp environment gate: `TRIAL_ENVIRONMENT_READY`.
- WeChat evidence gate: `WECHAT_EVIDENCE_READY`.
- Final readiness gate: `READY_FOR_CONTROLLED_WECHAT_TRIAL`.
- Legal/privacy sign-off exists.

If any item is missing, the correct label is still `NOT_READY_FOR_REAL_PILOT`.
