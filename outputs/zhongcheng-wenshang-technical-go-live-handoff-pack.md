# Zhongcheng Wenshang Technical Go-Live Handoff Pack

Date: 2026-06-24

Status: `HANDOFF_GUIDE_READY_NOT_PILOT_READY`

This pack is the technical team's controlled-trial handoff entrypoint. It does not approve a real owner-facing pilot. It organizes the required owners, environment variables, command order, evidence files, and rollback rules needed before the mini program can be considered for a controlled WeChat trial.

## Current Truth

- Current overall label remains `NOT_READY_FOR_REAL_PILOT`.
- Handoff artifact manifest can be ready while source control, deployed backend, real WeChat evidence, and legal/privacy sign-off are still missing.
- Localhost, tourist AppID, development login, memory store, mock fallback, and empty evidence files are not real pilot evidence.

## Owners

| Area | Required Owner | Must Provide |
|---|---|---|
| Business | Business owner | First city, trial scope, AppID ownership, no-payment boundary, organizer benefit wording decision. |
| Technical | Backend/miniapp owner | Repository, release commit, HTTPS API, PostgreSQL, secrets, CORS, WeChat code2Session, smoke gates. |
| Operations | Trial operations owner | First event plan, invitation list, check-in SOP, follow-up SOP, redacted evidence collection. |
| Legal/privacy | Legal or accountable approver | Privacy policy, user agreement, data collection scope, member wording, organizer wording, PII access process. |

## Backend Environment Matrix

| Variable | Trial Required Value | Evidence |
|---|---|---|
| `NODE_ENV` | `production` | Backend gate report. |
| `DATA_STORE` | `postgres` | Backend gate, `/health.repositoryMode`, and `/ready.readiness.postgresRepository`. |
| `DATABASE_URL` | Approved non-local PostgreSQL URL | Redacted deployment config and migration evidence. |
| `POSTGRES_SSL` | `true` when provider supports SSL | Backend gate report. |
| `CORS_ORIGIN` | Approved HTTPS origin, not `*` | Backend gate and smoke gate. |
| `DEV_LOGIN_ENABLED` | `false` | Backend gate and smoke gate. |
| `WECHAT_APP_ID` | Real Mini Program AppID | Business/technical sign-off and backend gate. |
| `WECHAT_APP_SECRET` | Secret manager only | Backend gate, redacted evidence only. |
| `JWT_SECRET` | Strong secret, at least 32 chars | Backend gate, redacted evidence only. |
| `TRIAL_API_BASE_URL` | Deployed HTTPS API origin | Remote smoke gate. |
| `TRIAL_EXPECTED_CORS_ORIGIN` | Approved HTTPS origin | Remote smoke gate. |

## Miniapp Environment Matrix

| Setting | Trial Required Value | Evidence |
|---|---|---|
| `project.config.json.appid` | Real enterprise Mini Program AppID | Miniapp environment gate. |
| `config/env.js production.apiBaseUrl` | Deployed HTTPS API origin | Miniapp environment gate. |
| `config/env.js getEnvironment()` | Production environment for trial build | Miniapp environment gate. |
| WeChat DevTools project | Imported with real AppID | WeChat evidence package. |
| Phone preview | Real device flow completed | WeChat evidence package. |

## Required Command Order

Run these in order. Do not skip a failed step.

1. Source control readiness:
   `node .\scripts\verify-source-control-readiness.mjs --enforce`

2. CI workflow readiness and curated artifact coverage:
   `node .\scripts\verify-ci-readiness.mjs --enforce`

3. Handoff artifact manifest:
   `node .\scripts\handoff-artifact-manifest.mjs --enforce`

4. API dependency and static verification:
   `npm.cmd run verify`

5. API container handoff:
   `npm.cmd run verify:container-handoff`

6. API database migration and seed handoff:
   `npm.cmd run verify:database-handoff`

7. API migration rollback runbook:
   `npm.cmd run verify:migration-rollback-runbook`

8. API backend environment gate on the target environment:
   `npm.cmd run verify:trial-backend`

9. Remote HTTPS API smoke gate from outside the backend process:
   `npm.cmd run verify:trial-smoke`

10. Miniapp scaffold verification:
   `node .\scripts\verify-miniapp.mjs`

11. Miniapp trial environment gate:
   `node .\scripts\verify-trial-environment.mjs --enforce`

12. WeChat evidence gate after DevTools and phone evidence:
   `node .\scripts\verify-wechat-evidence.mjs --enforce`

13. Unified trial gate:
    `node .\scripts\run-trial-gates.mjs --enforce`

14. Final readiness audit:
    `node .\scripts\trial-readiness-audit.mjs --enforce`

## Required Evidence Files

| Evidence | Required Status |
|---|---|
| `outputs/zhongcheng-wenshang-source-control-readiness-gate.md` | `SOURCE_CONTROL_READY` |
| `outputs/zhongcheng-wenshang-ci-readiness-gate.md` | `CI_WORKFLOW_READY` |
| `outputs/zhongcheng-wenshang-handoff-artifact-manifest-gate.md` | `HANDOFF_MANIFEST_READY` |
| `outputs/zhongcheng-wenshang-api-container-handoff-gate.md` | `API_CONTAINER_HANDOFF_READY` |
| `outputs/zhongcheng-wenshang-database-handoff-gate.md` | `DATABASE_HANDOFF_READY` |
| `outputs/zhongcheng-wenshang-migration-rollback-runbook-gate.md` | `MIGRATION_ROLLBACK_RUNBOOK_READY` |
| `outputs/zhongcheng-wenshang-trial-backend-gate.md` | `TRIAL_BACKEND_READY` |
| `outputs/zhongcheng-wenshang-trial-api-smoke-gate.md` | `TRIAL_API_SMOKE_READY` |
| `outputs/zhongcheng-wenshang-trial-environment-gate.md` | `TRIAL_ENVIRONMENT_READY` |
| `outputs/zhongcheng-wenshang-wechat-evidence-gate.md` | `WECHAT_EVIDENCE_READY` |
| `outputs/zhongcheng-wenshang-trial-readiness-gate.md` | `READY_FOR_CONTROLLED_WECHAT_TRIAL` |
| `outputs/zhongcheng-wenshang-wechat-trial-evidence.md` | Filled, screenshot-backed, redacted |
| Legal/privacy sign-off note | Approved by accountable owner |

## CI Artifact Scope

The CI workflow must upload a curated readiness report archive, not a broad dump of all `outputs` files.

Required CI artifact evidence:

- Current status dashboard.
- Unified trial gate report.
- Final readiness gate.
- Source-control and remote repository gates.
- CI readiness gate.
- Release provenance report.
- Release review packet and gate.
- Handoff artifact manifest report and JSON.
- Technical go-live handoff gate.
- Evidence intake checklist, checklist gate, and intake status report.
- Business, technical deployment, operations, legal/privacy, WeChat, data-protection, pilot metrics, and redaction gate reports.

Forbidden CI artifact scope:

- Broad `outputs/*.md` globs.
- Filled technical deployment evidence, WeChat trial evidence, data-protection evidence, or platform evidence files that may contain screenshots, raw PII, or secrets.
- Any local `.env`, database URL, access token, AppSecret, JWT secret, raw phone, openid, unionid, or session_key.

## Hard Stop Conditions

- No real enterprise WeChat AppID.
- No deployed HTTPS API.
- Backend uses memory store or localhost database.
- Development login is enabled.
- Remote smoke gate cannot reach the API from outside the backend process.
- WeChat DevTools or phone evidence is missing.
- Any screenshot, report, log, or chat exposes phone, openid, unionid, session key, JWT, database URL, or secret.
- Legal/privacy sign-off is missing.
- Payment, membership fee, refund, regional benefit, or organizer settlement language is introduced without legal review.

## Rollback Standard

Rollback is required if any owner-facing pilot path exposes wrong data, unapproved PII, broken login, incorrect attribution, unstable registration, or misleading organizer/member benefit wording.

Rollback actions:

- Follow `work/zhongcheng-wenshang-api/docs/migration-rollback-runbook.md` for database migration rollback, validation queries, and evidence rules.
- Disable miniapp access by removing or replacing the production API URL.
- Stop the backend service.
- Revoke or rotate `JWT_SECRET` if token exposure is suspected.
- Revoke WeChat AppSecret if exposure is suspected.
- Restore PostgreSQL from the last approved backup when data is corrupted.
- Export and preserve audit logs before cleanup.
- Notify business, technical, operations, and legal/privacy owners.

## Final Decision Rule

Only label the project `READY_FOR_CONTROLLED_WECHAT_TRIAL` when every required evidence file has the required status and legal/privacy sign-off exists. Otherwise the correct label remains `NOT_READY_FOR_REAL_PILOT`.
