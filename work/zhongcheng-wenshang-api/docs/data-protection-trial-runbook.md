# Zhongcheng Wenshang Data Protection Trial Runbook

Status: data-protection rehearsal guide. This is not proof that backup, restore, monitoring, retention, legal approval, or incident response are already configured.

## Purpose

Use this runbook before any controlled owner-facing WeChat trial to prove the technical and operations team can protect restaurant and hotel owner data.

This runbook supports the evidence file `outputs/zhongcheng-wenshang-data-protection-evidence.md`. It does not replace that evidence file.

Use `docs/backup-restore-drill.md` for the technical PostgreSQL backup/restore rehearsal shape before filling backup and restore evidence. Use `outputs/zhongcheng-wenshang-backup-restore-evidence-template.md` as the structured evidence packet for the actual drill record. The drill pack gate `BACKUP_RESTORE_DRILL_PACK_READY` and evidence pack gate `BACKUP_RESTORE_EVIDENCE_PACK_READY` prove only that the rehearsal and evidence instructions exist; they do not prove that a real restore drill has passed.

## Hard Stop Conditions

Stop the trial review if any item is true:

- No approved non-local PostgreSQL trial database exists.
- No documented backup policy exists.
- No restore drill has been run on a non-production database.
- No RTO/RPO has been accepted by business and technical owners.
- No monitoring and alert owner is named.
- No API health/error monitoring is configured.
- No audit log retention period is approved.
- No PII export/download tracking process is approved.
- No PII access expiry and grant revocation process is approved.
- No data deletion/correction request process is approved.
- No incident response contact and escalation path is approved.
- Any evidence exposes raw phone, openid, unionid, session_key, database URL, token, AppSecret, JWT, backup credential, signed URL, private bucket path, or private contact details.

## Required Owners

| Area | Owner | Required Approval |
|---|---|---|
| Database backup | Technical | Backup schedule, retention, storage location class, restore owner |
| Restore drill | Technical | Non-production restore log and validation query |
| RTO/RPO | Business + Technical | Accepted recovery time and recovery point objective |
| Monitoring | Technical | Health, error, and alert owner |
| Audit retention | Legal/Privacy + Technical | Retention period and access owner |
| PII access | Legal/Privacy + Operations | Request, review, expiry, export tracking, revocation |
| Data rights | Legal/Privacy + Operations | Deletion and correction workflow |
| Incident response | Business + Technical + Legal/Privacy + Operations | Escalation tree and contact channel |

## Backup Policy Minimum

Document all items before a pilot:

- Backup schedule.
- Backup retention period.
- Storage provider or database provider, redacted if private.
- Encryption at rest confirmation.
- Access owner and emergency backup owner.
- Restore test frequency.
- Evidence redaction owner.

Do not paste raw `DATABASE_URL`, backup credentials, storage keys, signed URLs, or private bucket paths.

## Restore Drill Procedure

Run the drill against a non-production database only.

Before reviewing the filled data-protection evidence, the restore drill evidence packet must be present structurally and `BACKUP_RESTORE_EVIDENCE_PACK_READY` must be recorded.

1. Record source version and migration version.
2. Create a fresh non-production database.
3. Restore from the selected backup.
4. Apply pending migrations only if that is the approved recovery path.
5. Run validation queries:

```sql
select count(*) from schema_migrations;
select count(*) from users;
select count(*) from registrations;
select count(*) from course_leads;
select count(*) from audit_logs;
select count(*) from pii_access_requests;
select count(*) from pii_access_grants;
select count(*) from data_rights_requests;
```

6. Confirm PII is not exported during the drill.
7. Record start time, end time, observed RTO, backup timestamp, observed RPO, reviewer, and redacted evidence reference.
8. Destroy or lock the restored database after review.

Accepted evidence:

- Redacted restore command summary.
- Redacted validation query counts.
- Migration list or schema version.
- Reviewer note.

Rejected evidence:

- Localhost-only restore.
- In-memory repository output.
- Skipped PostgreSQL test output.
- Screenshots exposing raw personal data or secrets.

## Monitoring And Alert Procedure

Before pilot:

- Configure API health monitoring for `/health`.
- Configure error-rate alerting.
- Configure authentication failure monitoring for `/auth/wechat-login`.
- Configure export event monitoring for `export.registrations` and `export.courseLeads`.
- Name an alert owner and backup owner.
- Define alert channel and response SLA.

Evidence must include redacted monitor names, alert owner role, SLA, and sample alert screenshot or platform reference.

## Audit Retention Procedure

Before pilot, approve:

- Audit log retention period.
- Who can read audit logs.
- How audit logs are exported for incident review.
- How export logs avoid raw phone/openid/unionid/session_key.
- How PII access requests, approvals, grants, expiry, and revocation are retained.

Audit evidence must reference the backend audit actions:

- `export.registrations`
- `export.courseLeads`
- `pii:request`
- `pii:review`
- `pii:revoke`
- `courseLead.followUp`
- `courseLead.convert`

## PII Access And Export Procedure

Full phone export is exceptional.

Required controls:

1. Requester records dataset, fields, date range, and reason.
2. Independent reviewer approves or rejects.
3. Approval creates a scoped grant with future `expiresAt`.
4. Export requires `includePii=true`, bounded `from` and `to`, dataset match, field match, and active grant.
5. Export audit log records filters, row count, `piiIncluded`, and grant id.
6. Reviewer revokes grant when operational need ends.
7. No raw exported file is committed, attached to public tickets, or pasted into chat.

## Data Deletion And Correction Procedure

Before pilot, define:

- Intake channel for deletion/correction/withdrawal/export-question requests.
- Identity verification method.
- Owner and SLA.
- Tables affected.
- Audit trail format.
- Legal/privacy reviewer.
- User notification copy.

For the current MVP, `/data-rights-requests` records manual deletion, correction, withdrawal, and export-question request handling with reviewer separation and audit logs. It does not automatically delete or correct source records, does not notify users by itself, and does not prove legal fulfillment without approved data-protection evidence and legal/privacy sign-off.

## Incident Response Procedure

Incident triggers:

- Secret exposure.
- Raw phone/openid/unionid/session_key exposure.
- Wrong user sees another user's data.
- Unauthorized full PII export.
- Backup or restore failure.
- Monitoring outage during owner-facing pilot.
- Misleading organizer, commission, rebate, regional income, or payment wording tied to collected data.

First-hour response:

1. Stop the affected owner-facing flow.
2. Preserve audit logs.
3. Revoke or rotate exposed secret if needed.
4. Revoke active PII grants if export scope is unclear.
5. Notify business, technical, operations, and legal/privacy owners.
6. Record incident timeline and affected data class.
7. Decide whether owner notification is required.

## Evidence File Mapping

Fill `outputs/zhongcheng-wenshang-data-protection-evidence.md` with:

- Approved backup policy.
- Backup schedule and retention.
- Restore drill result.
- Completed `outputs/zhongcheng-wenshang-backup-restore-evidence-template.md` reference.
- RTO/RPO acceptance.
- Monitoring owner and alert setup.
- API health/error monitoring.
- Audit log retention.
- PII export tracking.
- PII expiry and revocation process.
- Data deletion/correction process.
- Incident response contact and escalation.
- Evidence redaction review.

Then run:

```powershell
cd work\zhongcheng-wenshang-api
npm.cmd run verify:backup-restore-drill
npm.cmd run verify:backup-restore-evidence-pack
cd ..\zhongcheng-wenshang-miniapp
node .\scripts\verify-data-protection-evidence.mjs
```

## Final Boundary

`DATA_PROTECTION_RUNBOOK_READY` means the team has a data-protection rehearsal procedure. It does not mean `DATA_PROTECTION_EVIDENCE_READY`, and it does not permit collecting real restaurant or hotel owner personal data.
