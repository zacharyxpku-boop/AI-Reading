# Zhongcheng Wenshang API Scaffold

This is a backend API scaffold for the Zhongcheng Wenshang Mini Program MVP.

It is not production-ready.

What it proves:

- Endpoint contracts can run outside the H5 prototype.
- Core MVP state changes can be exercised through HTTP.
- Role boundaries exist for operator-only actions.
- City organizer boundaries exist for same-city registration assistance.
- The mini program can replace mock data with a real API client later.

What is still missing before a real pilot:

- WeChat `code2Session` integration.
- Production database.
- Replacement of `src/data/inMemoryDatabase.mjs` with a PostgreSQL-backed repository.
- JWT/session storage with rotation and revocation.
- HTTPS deployment, domain filing, logging, backup, monitoring, and audit retention.
- Legal approval for paid courses, membership fees, discounts, points, and regional benefits.
- Trial deployment configuration: explicit `CORS_ORIGIN`, rate-limit values, real `JWT_SECRET`, and production environment validation.
- Remote trial smoke evidence against the deployed HTTPS API.

Database:

- Migration draft: `db/migrations/001_initial_schema.sql`
- Privacy consent migration: `db/migrations/002_privacy_consent.sql`
- PII access request migration: `db/migrations/003_pii_access_requests.sql`
- PII access grant migration: `db/migrations/004_pii_access_grants.sql`
- Production repository contract: `src/data/repositoryContract.mjs`
- Current runtime repository: `src/data/inMemoryDatabase.mjs` plus `src/data/repositories.mjs`
- Local PostgreSQL trial: `docker-compose.yml`, `.env.local.example`, and `npm.cmd run verify:postgres:local`

Do not use the in-memory repository for real users.

Trial deployment handoff:

- Use `docs/trial-deployment-handoff.md` before preparing any owner-facing backend.
- Use `docs/trial-config-handoff.md` before copying any trial runtime variables into a deployment platform.
- Use `docs/container-deployment.md` and `Dockerfile` when packaging a controlled-trial API image.
- The handoff defines hard stops, required environment variables, migration order, backend gate, remote smoke gate, miniapp environment gate, WeChat evidence gate, final readiness audit, rollback, and data-handling rules.
- If any required gate is missing or not ready, the correct label remains `NOT_READY_FOR_REAL_PILOT`.

Run:

```powershell
npm.cmd run verify
npm.cmd start
```

Database workflow:

```powershell
$env:DATA_STORE="postgres"
$env:DATABASE_URL="postgres://user:password@host:5432/database"
npm.cmd run db:migrate
npm.cmd run db:seed
npm.cmd run verify:postgres
npm.cmd start
```

Local PostgreSQL trial workflow:

```powershell
npm.cmd run verify:postgres:local
```

This starts the Docker Compose PostgreSQL service, runs migrations, seeds development data, and executes the PostgreSQL integration test. It is still a local trial path, not a production database.

`verify:postgres` is skipped by Node's test runner when `DATABASE_URL` is not configured. A skipped PostgreSQL test is not evidence of a real database pilot.

Trial backend environment gate:

```powershell
npm.cmd run verify:trial-backend
npm.cmd run verify:trial-backend:enforce
```

This writes `outputs/zhongcheng-wenshang-trial-backend-gate.md`. It should currently report `TRIAL_BACKEND_NOT_READY` unless the process is configured with production mode, PostgreSQL, a non-local `DATABASE_URL`, explicit HTTPS `CORS_ORIGIN`, real WeChat credentials, and a strong `JWT_SECRET`.

Trial config handoff gate:

```powershell
npm.cmd run verify:trial-config-handoff
npm.cmd run verify:trial-config-handoff:enforce
```

This writes `outputs/zhongcheng-wenshang-trial-config-handoff-gate.md`. It checks that the repository has a reviewable production/trial configuration handoff, forbidden-value list, setup order, redaction rules, and links to runtime backend and smoke gates. Passing this gate does not prove that real values have been provisioned or approved.

Trial env file preflight gate:

```powershell
npm.cmd run verify:trial-env-file
node scripts/verify-trial-env-file.mjs --env-file <path-to-secure-candidate-env-file>
node scripts/verify-trial-env-file.mjs --env-file <path-to-secure-candidate-env-file> --enforce
```

This writes `outputs/zhongcheng-wenshang-trial-env-file-gate.md`. The default command checks `.env.trial.example` as a non-secret template and should report `TRIAL_ENV_FILE_TEMPLATE_READY`. A supplied candidate env file can report `TRIAL_ENV_FILE_READY` only when placeholders are removed and production-shaped values are present. This still does not prove deployment, remote smoke, WeChat platform approval, or legal/privacy sign-off.

Container handoff gate:

```powershell
npm.cmd run verify:container-handoff
npm.cmd run verify:container-handoff:enforce
```

This writes `outputs/zhongcheng-wenshang-api-container-handoff-gate.md`. It checks that a production-oriented Dockerfile, dockerignore, and container deployment handoff exist. Passing this gate does not prove that an image has been built, pushed, deployed, connected to PostgreSQL, or approved for real owner data.

Trial API smoke gate:

```powershell
$env:TRIAL_API_BASE_URL="https://api.example.com"
$env:TRIAL_EXPECTED_CORS_ORIGIN="https://miniapp.example.com"
npm.cmd run verify:trial-smoke
npm.cmd run verify:trial-smoke:enforce
```

This writes `outputs/zhongcheng-wenshang-trial-api-smoke-gate.md`. It should report `TRIAL_API_SMOKE_NOT_READY` until a deployed HTTPS API is available, `/health` reports `repositoryMode=postgres`, CORS matches the expected origin, `/auth/dev-login` is disabled, `/auth/wechat-login` has an explicit configured boundary, and public responses do not expose obvious PII or secrets.

Development auth:

- `POST /auth/dev-login` returns a development token for local verification.
- `DEV_LOGIN_ENABLED` defaults to `false` when `NODE_ENV=production`; do not enable it in trial or production.
- `POST /auth/wechat-login` intentionally returns `501` until real WeChat credentials and backend session storage are configured.

Security boundary:

- Development defaults keep `CORS_ORIGIN=*` so H5 and mini program scaffolds can call the local API.
- `NODE_ENV=production` rejects missing or wildcard `CORS_ORIGIN`.
- Auth endpoints have a stricter default rate limit than general API endpoints.
- If WeChat login is configured in production, `JWT_SECRET` is required.
- This is still not production-ready without HTTPS, a real database, audit retention, monitoring, and legal approval.

Organizer city scope:

- `GET /organizer/registrations` returns only registrations in the organizer user's city.
- `POST /organizer/registrations/:registrationId/check-in` can only check in a registration inside the organizer user's city.
- Organizers cannot call the HQ `GET /registrations` endpoint.
- Organizers cannot export CSV files or access attribution, audit, or full operator dashboards.
- This is a pilot guardrail only; production still needs formal city assignment, expiry, revocation, and data-scope audits.

Export privacy:

- `GET /exports/registrations.csv` and `GET /exports/course-leads.csv` are operator-only.
- CSV responses use `cache-control: no-store`.
- Phone numbers are masked by default, for example `138****0009`.
- Full phone export requires explicit `includePii=true` plus an approved active PII access grant covering the dataset, fields, and requested date range.
- `POST /pii-access-requests` records an operator's request for limited PII access with dataset, fields, date range, and reason.
- `GET /pii-access-requests` lets operators review the request log.
- `POST /pii-access-requests/:requestId/review` records approval or rejection evidence, blocks self-review, requires `expiresAt` for approval, creates a scoped grant on approval, and writes audit logs.
- `POST /pii-access-grants/:grantId/revoke` revokes an active grant and writes `piiAccess.revoke` audit evidence.
- Successful export audit logs record filters, row count, `piiIncluded`, and the grant id when full PII was included, but do not store phone details.
- This is still not a production-grade export system without privacy authorization, retention policy, download tracking, and legal approval.
