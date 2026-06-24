# Database Migrations

This folder contains production database migration drafts for the Zhongcheng Wenshang MVP.

Current status:

- `migrations/001_initial_schema.sql` defines the PostgreSQL schema for the MVP.
- `migrations/002_privacy_consent.sql` records explicit consent timestamps for personal-data collection.
- `migrations/003_pii_access_requests.sql` records PII access requests and independent reviews.
- `migrations/004_pii_access_grants.sql` records scoped PII grants, expiry, and revocation evidence.
- `migrations/005_data_rights_requests.sql` records deletion, correction, withdrawal, and export-question request handling evidence.
- `src/data/migrationRunner.mjs` applies migrations into `schema_migrations` and rolls back failed files.
- The running API uses `src/data/inMemoryDatabase.mjs` unless `DATA_STORE=postgres` is set.
- A local PostgreSQL trial path exists via `docker-compose.yml` and `npm.cmd run verify:postgres:local`.
- The database handoff gate is `npm.cmd run verify:database-handoff`; a passing gate reports `DATABASE_HANDOFF_READY`.
- No cloud database is connected in this workspace.

Local PostgreSQL trial:

1. Install Docker Desktop.
2. Copy `.env.local.example` to a local env file or export the same variables in your shell.
3. Run `npm.cmd run verify:postgres:local`.
4. Confirm the test output says `repositoryMode` is `postgres`.

This local database trial is useful for backend integration, but it is not a production database, not a cloud backup strategy, and not evidence of public launch readiness.

Manual migration commands for an approved trial database:

```powershell
$env:DATA_STORE="postgres"
$env:DATABASE_URL="<approved-postgres-url>"
npm.cmd run db:migrate
```

Run `npm.cmd run db:seed` only in development or explicitly approved non-production test environments. Do not seed fake production users.

Before running in production:

1. Review schema with backend, security, legal, and operations.
2. Confirm PII handling for phone, openid, unionid, business names, and activity records.
3. Define who may approve PII access, how approvals expire, and how grants are revoked.
4. Add backup, restore, retention, and audit log policies.
5. Decide whether the current lightweight migration runner is sufficient for the first trial or whether the hosting provider requires Prisma, Drizzle, node-pg-migrate, Flyway, or a platform migration runner.
6. Set `DATABASE_URL` in the deployment environment, never in source code.

This migration is evidence of database design readiness, not evidence of production database readiness.
