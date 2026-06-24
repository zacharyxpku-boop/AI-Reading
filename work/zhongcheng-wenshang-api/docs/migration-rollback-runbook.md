# Zhongcheng Wenshang Migration Rollback Runbook

Status: `MIGRATION_ROLLBACK_RUNBOOK_READY_NOT_DEPLOYED`

This runbook defines how the technical team prepares, executes, validates, and rolls back PostgreSQL schema migrations for a controlled trial. It does not prove that a real trial database exists, that migrations have been applied, or that backup/restore has been completed.

## Scope

This runbook covers:

- Forward-only PostgreSQL migrations in `db/migrations`.
- Migration execution through `npm.cmd run db:migrate`.
- Validation of the `schema_migrations` ledger.
- Rollback by restoring the last approved backup or applying an approved corrective forward migration.
- Evidence required before business, operations, or legal teams can treat a database change as trial-ready.

This runbook does not cover:

- WeChat platform approval.
- Production secret approval.
- Payment, refund, settlement, or organizer benefit logic.
- Real owner personal data collection approval.
- Legal/privacy sign-off.

## Hard Stop Conditions

Stop immediately and do not run a migration if any item below is true:

- No approved backup exists for the target database.
- The target `DATABASE_URL` is missing, local-only, or not approved for the trial environment.
- `DATA_STORE` is not `postgres`.
- `NODE_ENV` is not `production` for the target deployment.
- The release commit, migration list, or rollback owner is not recorded.
- A migration file that has already been applied was edited instead of superseded by a new migration.
- The backup restore drill evidence is missing for the target environment.
- Raw secrets, phone numbers, openid, unionid, or session tokens appear in migration evidence.

## Pre-Migration Checklist

Record this checklist before executing `npm.cmd run db:migrate`.

| Item | Required Evidence |
|---|---|
| Release commit | Git commit hash and branch. |
| Target database | Redacted `DATABASE_URL`, provider, region, and database name. |
| Target environment | `NODE_ENV=production`, `DATA_STORE=postgres`, `DEV_LOGIN_ENABLED=false`. |
| Backup point | Backup ID, timestamp, retention policy, and restore command reference. |
| Backup restore drill | Link to `outputs/zhongcheng-wenshang-backup-restore-drill-gate.md` and filled restore evidence. |
| Migration list | Ordered list from `db/migrations` plus expected new migration file. |
| Current ledger | `select filename, applied_at from schema_migrations order by filename;` before migration. |
| Owners | Migration executor, reviewer, rollback owner, legal/privacy escalation owner. |
| Go/no-go | Written approval from technical owner. |

## Forward Migration Procedure

Run commands from `work/zhongcheng-wenshang-api`.

1. Confirm configuration without printing secrets.
   `npm.cmd run verify:trial-env-file`

2. Confirm repository database handoff structure.
   `npm.cmd run verify:database-handoff`

3. Confirm backup/restore drill pack exists.
   `npm.cmd run verify:backup-restore-drill`

4. Apply migrations.
   `npm.cmd run db:migrate`

5. Run PostgreSQL integration verification when `DATABASE_URL` points to the approved target or a restore clone.
   `npm.cmd run verify:postgres`

6. Run backend readiness verification on the deployed target.
   `npm.cmd run verify:trial-backend`

7. Run remote smoke verification from outside the backend process.
   `npm.cmd run verify:trial-smoke`

## Post-Migration Validation Queries

Run these queries against the target database or approved restore clone. Redact row values before sharing evidence.

```sql
select filename, applied_at from schema_migrations order by filename;
select count(*) as user_count from users;
select count(*) as activity_count from activities;
select count(*) as registration_count from registrations;
select count(*) as course_lead_count from course_leads;
select count(*) as conversion_count from conversions;
select count(*) as audit_log_count from audit_logs;
select count(*) as pii_access_request_count from pii_access_requests;
select count(*) as pii_access_grant_count from pii_access_grants;
select count(*) as data_rights_request_count from data_rights_requests;
```

Minimum validation evidence:

- `schema_migrations` contains the expected migration files exactly once.
- Core tables are queryable.
- Privacy and data-rights tables are queryable.
- No migration evidence includes raw PII or secrets.
- `/ready.ok=true` is captured after deployment, if the migration is for a deployed target.

## Rollback Decision Tree

Use this decision tree if a migration fails or a post-migration gate fails.

| Situation | Required Action |
|---|---|
| Migration command fails before commit | Keep the failed migration output, confirm the transaction rolled back, and do not retry until the migration file is reviewed. |
| Migration command succeeds but readiness fails | Stop owner-facing access, preserve logs, compare `schema_migrations`, and choose restore or corrective migration. |
| Data corruption or missing table | Restore from the last approved backup into the target or replacement database. |
| Wrong schema but no data loss | Add a new forward-only corrective migration. Do not edit an already-applied migration file. |
| PII exposure suspected | Stop service, preserve audit logs, rotate exposed secrets, notify legal/privacy owner, and open an incident record. |
| WeChat login or attribution broken after migration | Stop owner-facing access, restore or apply corrective migration, and rerun remote smoke before reopening. |

## Rollback Procedure

Preferred rollback is restore from the last approved backup.

1. Stop owner-facing miniapp/API access.
2. Preserve deployment logs and database audit logs.
3. Record current `schema_migrations`.
4. Restore the approved backup to the target or replacement database.
5. Run the validation queries above.
6. Run `npm.cmd run verify:postgres` against the restored database when safe.
7. Run `npm.cmd run verify:trial-backend`.
8. Run `npm.cmd run verify:trial-smoke`.
9. Record the rollback decision, restore timestamp, validation result, and owner approval.

Forward-only corrective rollback is allowed only when:

- The technical owner approves it in writing.
- No raw owner PII is exposed in the evidence.
- The new migration file has a new sequential filename.
- The failed applied migration file is not edited.
- Backup restore remains available if the corrective migration fails.

## Evidence Record

| Evidence | Required Before Controlled Trial |
|---|---|
| Migration pre-check record | Filled checklist from this runbook. |
| Backup record | Backup ID, timestamp, retention, and restore target. |
| Migration execution | Command, timestamp, executor, reviewer, and redacted output. |
| Ledger before and after | Redacted `schema_migrations` output. |
| Validation queries | Redacted query output for core, privacy, and data-rights tables. |
| Readiness gates | `verify:trial-backend`, `verify:trial-smoke`, and unified gate results. |
| Rollback test or restore proof | Restore drill evidence or real rollback record. |
| Decision | Go/no-go decision and owner signatures. |

## Boundary

`MIGRATION_ROLLBACK_RUNBOOK_READY` means the repository contains a reviewable migration rollback procedure and automated structural gate.

It does not mean:

- The trial database has been provisioned.
- A production migration has been run.
- A backup restore has succeeded.
- Legal/privacy has approved real owner data collection.
- The mini program is ready for real external pilot.

The final project label must remain `NOT_READY_FOR_REAL_PILOT` until the final readiness gate says `READY_FOR_CONTROLLED_WECHAT_TRIAL` with real external evidence.
