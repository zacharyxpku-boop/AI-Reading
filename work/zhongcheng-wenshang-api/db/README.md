# Database Migrations

This folder contains production database migration drafts for the Zhongcheng Wenshang MVP.

Current status:

- `migrations/001_initial_schema.sql` defines the PostgreSQL schema for the MVP.
- `migrations/002_privacy_consent.sql` records explicit consent timestamps for personal-data collection.
- `migrations/003_pii_access_requests.sql` records PII access requests and reviews without granting access automatically.
- The running API uses `src/data/inMemoryDatabase.mjs` unless `DATA_STORE=postgres` is set.
- A local PostgreSQL trial path exists via `docker-compose.yml` and `npm.cmd run verify:postgres:local`.
- No cloud database is connected in this workspace.

Local PostgreSQL trial:

1. Install Docker Desktop.
2. Copy `.env.local.example` to a local env file or export the same variables in your shell.
3. Run `npm.cmd run verify:postgres:local`.
4. Confirm the test output says `repositoryMode` is `postgres`.

This local database trial is useful for backend integration, but it is not a production database, not a cloud backup strategy, and not evidence of public launch readiness.

Before running in production:

1. Review schema with backend, security, legal, and operations.
2. Confirm PII handling for phone, openid, unionid, business names, and activity records.
3. Define who may approve PII access, how approvals expire, and how `pii:read` is granted and revoked.
4. Add backup, restore, retention, and audit log policies.
5. Add migration tooling such as Prisma, Drizzle, node-pg-migrate, Flyway, or the hosting provider's migration runner.
6. Set `DATABASE_URL` in the deployment environment, never in source code.

This migration is evidence of database design readiness, not evidence of production database readiness.
