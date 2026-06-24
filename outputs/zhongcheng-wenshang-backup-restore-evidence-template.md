# Zhongcheng Wenshang Backup Restore Evidence Template

Status: template. Fill only after a real restore drill is run on an approved non-production PostgreSQL database or approved restore clone.

Do not paste raw secrets, raw PII, private storage URLs, raw phone numbers, openid, unionid, session_key, JWT, or database URLs into this file.

## Submission Metadata

- Submitted by:
- Role:
- Date:
- Trial environment:
- Source database:
- Restore target:
- Backup owner:
- Restore reviewer:
- Redaction reviewer:

## Drill Preconditions

| Item | Redacted Value Or Reference | Evidence File | Status |
|---|---|---|---|
| Approved non-production restore target | TODO | TODO | Missing |
| Approved backup policy and retention | TODO | TODO | Missing |
| Backup timestamp recorded | TODO | TODO | Missing |
| RTO target recorded | TODO | TODO | Missing |
| RPO target recorded | TODO | TODO | Missing |
| Restore owner and reviewer assigned | TODO | TODO | Missing |
| `BACKUP_RESTORE_DRILL_PACK_READY` checked | TODO | `outputs/zhongcheng-wenshang-backup-restore-drill-gate.md` | Missing |
| `MIGRATION_ROLLBACK_RUNBOOK_READY` checked | TODO | `outputs/zhongcheng-wenshang-migration-rollback-runbook-gate.md` | Missing |

## Drill Command Evidence

Paste redacted command labels and summarized outputs only.

```powershell
$env:DATABASE_URL="<redacted-approved-source-postgres-url>"
$env:RESTORE_DATABASE_URL="<redacted-approved-non-production-restore-url>"
pg_dump --format=custom --no-owner --no-acl --dbname $env:DATABASE_URL --file backup.dump
pg_restore --clean --if-exists --no-owner --no-acl --dbname $env:RESTORE_DATABASE_URL backup.dump
npm.cmd run db:migrate
npm.cmd run verify:postgres
```

Provider-managed restore is acceptable if the evidence includes the provider action ID, restore timestamp, restore target, and redacted validation output.

## Validation Query Evidence

| Query | Redacted Result Or Reference | Evidence File | Status |
|---|---|---|---|
| `select count(*) from schema_migrations;` | TODO | TODO | Missing |
| `select count(*) from users;` | TODO | TODO | Missing |
| `select count(*) from members;` | TODO | TODO | Missing |
| `select count(*) from registrations;` | TODO | TODO | Missing |
| `select count(*) from course_leads;` | TODO | TODO | Missing |
| `select count(*) from audit_logs;` | TODO | TODO | Missing |
| `select count(*) from pii_access_requests;` | TODO | TODO | Missing |
| `select count(*) from pii_access_grants;` | TODO | TODO | Missing |
| `select count(*) from data_rights_requests;` | TODO | TODO | Missing |

## RTO/RPO Evidence

| Item | Redacted Value Or Reference | Evidence File | Status |
|---|---|---|---|
| Drill start time | TODO | TODO | Missing |
| Restore available time | TODO | TODO | Missing |
| Observed RTO | TODO | TODO | Missing |
| RTO accepted by business and technical owners | TODO | TODO | Missing |
| Backup timestamp | TODO | TODO | Missing |
| Latest accepted source event timestamp | TODO | TODO | Missing |
| Observed RPO | TODO | TODO | Missing |
| RPO accepted by business and technical owners | TODO | TODO | Missing |

## Cleanup And Redaction Evidence

| Item | Redacted Value Or Reference | Evidence File | Status |
|---|---|---|---|
| Restored database destroyed or locked | TODO | TODO | Missing |
| Local dump file deleted from developer machine | TODO | TODO | Missing |
| Exposed credentials rotated if needed | TODO | TODO | Missing |
| Evidence redaction review completed | TODO | TODO | Missing |
| No raw PII or secrets retained in evidence | TODO | TODO | Missing |

## Required Gate Results

| Gate | Required Result | Actual Result | Evidence File |
|---|---|---|---|
| Backup restore drill pack gate | `BACKUP_RESTORE_DRILL_PACK_READY` | TODO | `outputs/zhongcheng-wenshang-backup-restore-drill-gate.md` |
| Migration rollback runbook gate | `MIGRATION_ROLLBACK_RUNBOOK_READY` | TODO | `outputs/zhongcheng-wenshang-migration-rollback-runbook-gate.md` |
| Data protection runbook gate | `DATA_PROTECTION_RUNBOOK_READY` | TODO | `outputs/zhongcheng-wenshang-data-protection-runbook-gate.md` |
| Data protection evidence gate | `DATA_PROTECTION_EVIDENCE_READY` | TODO | `outputs/zhongcheng-wenshang-data-protection-evidence-gate.md` |

## Forbidden Evidence

Do not include:

- Raw `DATABASE_URL` or `RESTORE_DATABASE_URL`.
- Backup credentials, signed URLs, storage keys, private bucket names, access tokens, JWT, API keys, or AppSecret.
- Raw phone numbers, openid, unionid, session_key, or unredacted audit log rows.
- Localhost, memory-mode, skipped-test, or screenshot-only evidence as proof of restore readiness.
- Restore actions run against production or the active owner-facing trial database.

## Boundary

This template does not prove backup or restore readiness. It only defines the evidence that must be filled and reviewed before `DATA_PROTECTION_EVIDENCE_READY` can be claimed.
