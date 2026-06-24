# Zhongcheng Wenshang API Trial Compose Gate

Generated at: 2026-06-24T08:31:01.382Z

Conclusion: API_TRIAL_COMPOSE_READY

This gate checks that a controlled-trial API compose template exists and fails closed around production environment variables. It does not run Docker, deploy the API, create PostgreSQL, configure WeChat, or approve real owner data collection.

## Checks

| ID | Check | Status | Evidence |
|---|---|---|---|
| compose-exists | Controlled-trial compose example exists | PASS | compose.trial.example.yml exists. |
| compose-api-service | Compose defines API service using the production Dockerfile | PASS | Compose must define an API service built from Dockerfile with production NODE_ENV. |
| compose-real-backend-boundary | Compose keeps trial runtime on PostgreSQL and disables development login | PASS | Compose must require PostgreSQL, approved CORS, WeChat credentials, JWT secret, and disabled dev login. |
| compose-secret-placeholders | Compose uses required secret placeholders instead of committed values | PASS | Compose must fail closed when secret values are not supplied and must not contain fake real-looking credentials. |
| compose-healthcheck | Compose defines external process healthcheck | PASS | Compose must expose a healthcheck for the API container. |
| compose-migration-job | Compose includes a one-off migration profile | PASS | Compose must include a migration job so schema setup is explicit before trial traffic. |
| package-script | Package exposes trial compose verification script | PASS | package.json verify:trial-compose=node scripts/verify-trial-compose.mjs |
| docs-reference-compose | Deployment docs reference compose example without claiming deployment | PASS | Container and trial deployment docs must route technical owners through the compose verifier and preserve the boundary. |

## Boundary

- `API_TRIAL_COMPOSE_READY` only means the repository contains a safer deployment-shape example.
- It does not mean `TRIAL_BACKEND_READY`.
- It does not mean `TRIAL_API_SMOKE_READY`.
- It does not mean `TECHNICAL_DEPLOYMENT_EVIDENCE_READY`.
- It does not authorize real restaurant or hotel owner invitations.

