# Zhongcheng Wenshang Technical Deployment Evidence Gate

Generated at: 2026-06-24T09:21:43.204Z

Conclusion: TECHNICAL_DEPLOYMENT_EVIDENCE_NOT_READY

This gate verifies whether redacted deployment evidence exists for a real controlled-trial technical review. It does not deploy services, inspect secret stores, or prove legal/privacy approval.

## Checks

| ID | Check | Status | Evidence |
|---|---|---|---|
| template-ready | Technical deployment evidence template exists and covers required sections | PASS | Template contains metadata, environment, command, gate-result, redaction, and forbidden-content sections. |
| filled-evidence-exists | Filled technical deployment evidence exists | FAIL | Missing outputs/zhongcheng-wenshang-technical-deployment-evidence.md. |
| metadata-ready | Submission metadata is complete | FAIL | Submission metadata is missing. |
| environment-ready | Production environment evidence rows are ready with references | FAIL | One or more environment evidence rows is missing Ready status, redacted value/reference, or evidence file. |
| production-api-evidence-ready | Production API evidence is traceable and reviewed | FAIL | One or more production API rows is missing traceable evidence, reviewer, date, or Ready status. |
| database-evidence-ready | Database evidence is traceable and reviewed | FAIL | One or more database rows is missing traceable evidence, reviewer, date, or Ready status. |
| secret-config-evidence-ready | Secret configuration evidence is traceable and reviewed | FAIL | One or more secret configuration rows is missing traceable evidence, reviewer, date, or Ready status. |
| observability-rollback-evidence-ready | Observability and rollback evidence is traceable and reviewed | FAIL | One or more observability/rollback rows is missing traceable evidence, reviewer, date, or Ready status. |
| commands-present | Required command outputs are present | FAIL | One or more required command output blocks is missing. |
| gate-results-ready | Required technical gates passed | FAIL | One or more required gate result rows is missing or not ready. |
| redaction-ready | Secrets and PII are redacted | FAIL | One or more redaction rows is not marked Redacted. |
| no-placeholders | Filled evidence has no TODO or Missing placeholders | FAIL | Evidence is absent or still contains TODO/Missing placeholders. |
| no-forbidden-content | Filled evidence does not include secrets, local-only proof, or raw PII | FAIL | Forbidden content appears, or evidence is absent. |

## Required Evidence

- Fill `outputs/zhongcheng-wenshang-technical-deployment-evidence.md` from the template.
- Mark all environment rows as `Ready`.
- Provide traceable production API evidence for HTTPS URL ownership, remote `/health`, remote `/ready`, approved CORS origin, miniapp API base URL, reviewer, and date.
- Provide traceable database evidence for approved PostgreSQL target, non-local connection, migration status, backup restore pack, memory repository disabled, reviewer, and date.
- Provide traceable secret configuration evidence for WeChat credentials, JWT secret, database credentials, development login disabled, rotation owner, reviewer, and date.
- Provide traceable observability/rollback evidence for health monitoring, error alert channel, log retention, rollback runbook, on-call path, reviewer, and date.
- Include redacted outputs for the required backend, smoke, miniapp, and environment verification commands.
- Record required gate results as `TRIAL_BACKEND_READY`, `TRIAL_API_SMOKE_READY`, and `TRIAL_ENVIRONMENT_READY`.
- Mark all secret and PII redaction rows as `Redacted`.
- Keep raw database URLs, WeChat AppSecret, JWT secret, access tokens, session_key, raw phone numbers, openid/unionid, localhost, memory-mode, sample-only, template-only, local-compose-only, docker-compose-only, mock-deploy, and fake-endpoint evidence out of the file.
- Rerun this gate and then rerun `node .\scripts\trial-readiness-audit.mjs`.

## Boundary

Do not claim technical deployment readiness while this gate is `TECHNICAL_DEPLOYMENT_EVIDENCE_NOT_READY`.

