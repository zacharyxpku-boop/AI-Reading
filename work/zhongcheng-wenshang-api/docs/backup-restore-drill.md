# Zhongcheng Wenshang Backup Restore Drill Pack

Status: technical rehearsal pack. This is not proof that a real trial backup exists or that a restore drill has already passed.

Use this pack before filling `outputs/zhongcheng-wenshang-data-protection-evidence.md`. Run it only against an approved non-production PostgreSQL database or an approved restored copy of the trial database.

Use `outputs/zhongcheng-wenshang-backup-restore-evidence-template.md` as the required evidence packet after the drill. Run `npm.cmd run verify:backup-restore-evidence-pack` before asking data protection or legal/privacy owners to review the filled evidence. The required structural pass condition is `BACKUP_RESTORE_EVIDENCE_PACK_READY`.

## Hard Stop Conditions

- Do not run destructive restore commands against production or the active owner-facing trial database.
- Do not paste raw `DATABASE_URL`, backup credentials, signed URLs, storage keys, raw phone numbers, openid, unionid, `session_key`, JWT, or private incident contacts into evidence.
- Do not treat localhost, memory mode, skipped tests, or screenshots as proof of real backup readiness.
- Do not collect real restaurant or hotel owner data until `DATA_PROTECTION_EVIDENCE_READY` and the final readiness gate both pass.

## Required Inputs

| Input | Owner | Evidence |
|---|---|---|
| Source database version | Technical | Redacted migration list or release commit |
| Backup timestamp | Technical | Redacted backup metadata |
| Restore target | Technical | Non-production database identifier, redacted if private |
| RTO target | Business + Technical | Written acceptance |
| RPO target | Business + Technical | Written acceptance |
| Restore reviewer | Technical | Role/name reference, no private contact |
| Redaction reviewer | Legal/Privacy or Technical | Evidence review note |

## Drill Command Shape

Example command labels for the evidence file. Replace values through the secret manager or local shell environment and redact all output.

```powershell
$env:DATABASE_URL="<approved-source-postgres-url>"
$env:RESTORE_DATABASE_URL="<approved-non-production-restore-url>"
pg_dump --format=custom --no-owner --no-acl --dbname $env:DATABASE_URL --file backup.dump
pg_restore --clean --if-exists --no-owner --no-acl --dbname $env:RESTORE_DATABASE_URL backup.dump
npm.cmd run db:migrate
npm.cmd run verify:postgres
```

If the hosting provider supplies managed backups, record the provider restore action instead of `pg_dump`, but keep the same validation and redaction standard.

## Validation Queries

Run after restore and redact counts if they reveal private operating scale.

```sql
select count(*) from schema_migrations;
select count(*) from users;
select count(*) from members;
select count(*) from registrations;
select count(*) from course_leads;
select count(*) from audit_logs;
select count(*) from pii_access_requests;
select count(*) from pii_access_grants;
select count(*) from data_rights_requests;
```

## Required Evidence Rows

| Row | Required Status |
|---|---|
| Backup policy approved | Ready |
| Backup timestamp recorded | Ready |
| Restore completed on non-production database | Ready |
| Validation queries completed | Ready |
| RTO observed and compared to target | Ready |
| RPO observed and compared to target | Ready |
| Restored database destroyed or locked | Ready |
| Redaction review completed | Ready |

## Evidence Packet

After the drill, fill `outputs/zhongcheng-wenshang-backup-restore-evidence-template.md` with redacted evidence only.

Required evidence packet sections:

- Submission metadata and owner roles.
- Drill preconditions.
- Drill command evidence.
- Validation query evidence.
- RTO/RPO evidence.
- Cleanup and redaction evidence.
- Required gate results.
- Forbidden evidence review.

## RTO/RPO Record

Capture:

- Drill start time.
- Restore available time.
- Observed RTO.
- Backup timestamp.
- Latest accepted source event timestamp.
- Observed RPO.
- Reviewer.
- Decision: accepted / repeat required.

## Cleanup

After review:

1. Destroy or lock the restored non-production database.
2. Delete local dump files from developer machines.
3. Rotate any credential that was exposed during the drill.
4. Attach only redacted summaries to evidence.

## Gate Boundary

`BACKUP_RESTORE_DRILL_PACK_READY` means the repository has a technical rehearsal pack and verifier. It does not mean backups are configured, restore has been performed, RTO/RPO has been accepted, or real owner data can be collected.
