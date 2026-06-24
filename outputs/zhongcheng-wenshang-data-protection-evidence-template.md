# Zhongcheng Wenshang Data Protection Evidence Template

Status: template. Fill with redacted data-protection evidence only. Do not paste secrets or raw personal data.

## Submission Metadata

- Submitted by:
- Role:
- Date:
- Trial environment:
- Data protection owner:
- Incident response owner:

## Data Protection Evidence

| Item | Redacted Value Or Reference | Evidence File | Status |
|---|---|---|---|
| Approved backup policy for trial database | TODO | TODO | Missing |
| Backup schedule and retention period confirmed | TODO | TODO | Missing |
| Restore drill completed on non-production database | TODO | TODO | Missing |
| Backup restore evidence packet completed | TODO | `outputs/zhongcheng-wenshang-backup-restore-evidence-template.md` | Missing |
| RTO and RPO accepted by business and technical owners | TODO | TODO | Missing |
| Monitoring and alerting owner configured | TODO | TODO | Missing |
| API error and health monitoring configured | TODO | TODO | Missing |
| Audit log retention period approved | TODO | TODO | Missing |
| PII export/download tracking process approved | TODO | TODO | Missing |
| PII access expiry and role revocation process approved | TODO | TODO | Missing |
| Data deletion and correction request process approved | TODO | TODO | Missing |
| Incident response contact and escalation path approved | TODO | TODO | Missing |
| Evidence redaction review completed | TODO | TODO | Missing |

## Restore Drill Evidence

Use real, redacted, non-production restore evidence. Each row must include an evidence/report/artifact/record/query/drill/review/runbook reference, reviewer, date, and `Ready` status.

| Item | Evidence Reference | Reviewer | Date | Status |
|---|---|---|---|---|
| Restore drill date | TODO | TODO | TODO | Missing |
| Source backup reference | TODO | TODO | TODO | Missing |
| Non-production restore target | TODO | TODO | TODO | Missing |
| Validation query evidence | TODO | TODO | TODO | Missing |
| Measured RTO | TODO | TODO | TODO | Missing |
| Measured RPO | TODO | TODO | TODO | Missing |
| Cleanup confirmation | TODO | TODO | TODO | Missing |

## PII Lifecycle Evidence

Use redacted operational evidence for personal-data access, expiry, revocation, export, deletion, and correction handling.

| Item | Evidence Reference | Reviewer | Date | Status |
|---|---|---|---|---|
| PII access request sample | TODO | TODO | TODO | Missing |
| PII access approval reviewer | TODO | TODO | TODO | Missing |
| PII access expiry | TODO | TODO | TODO | Missing |
| PII role revocation | TODO | TODO | TODO | Missing |
| Data deletion request workflow | TODO | TODO | TODO | Missing |
| Data correction request workflow | TODO | TODO | TODO | Missing |
| PII export audit trail | TODO | TODO | TODO | Missing |

## Incident Response Evidence

Use redacted incident-response drill or approved runbook evidence. Do not use untested plans as proof.

| Item | Evidence Reference | Reviewer | Date | Status |
|---|---|---|---|---|
| Incident owner | TODO | TODO | TODO | Missing |
| Escalation channel | TODO | TODO | TODO | Missing |
| Response drill date | TODO | TODO | TODO | Missing |
| Notification decision rule | TODO | TODO | TODO | Missing |
| Post-incident review owner | TODO | TODO | TODO | Missing |

## Required Commands

Paste command outputs with secrets redacted.

```powershell
npm.cmd run verify:trial-backend
npm.cmd run verify:trial-smoke
npm.cmd run verify:backup-restore-evidence-pack
node .\scripts\verify-technical-deployment-evidence.mjs
node .\scripts\verify-legal-privacy-signoff.mjs
node .\scripts\verify-data-protection-evidence.mjs
```

## Required Gate Results

| Gate | Required Result | Actual Result | Evidence File |
|---|---|---|---|
| Backend environment gate | `TRIAL_BACKEND_READY` | TODO | `outputs/zhongcheng-wenshang-trial-backend-gate.md` |
| Remote API smoke gate | `TRIAL_API_SMOKE_READY` | TODO | `outputs/zhongcheng-wenshang-trial-api-smoke-gate.md` |
| Backup restore evidence pack gate | `BACKUP_RESTORE_EVIDENCE_PACK_READY` | TODO | `outputs/zhongcheng-wenshang-backup-restore-evidence-pack-gate.md` |
| Technical deployment evidence gate | `TECHNICAL_DEPLOYMENT_EVIDENCE_READY` | TODO | `outputs/zhongcheng-wenshang-technical-deployment-evidence-gate.md` |
| Legal/privacy sign-off gate | `LEGAL_PRIVACY_SIGNOFF_READY` | TODO | `outputs/zhongcheng-wenshang-legal-privacy-signoff-gate.md` |

## Redaction Checklist

Confirm each as `Redacted` or `Not Applicable`.

| Sensitive Item | Status |
|---|---|
| Database URL and password | TODO |
| Backup storage URL or bucket name if private | TODO |
| Cloud account IDs beyond approved owner names | TODO |
| Access tokens or API keys | TODO |
| Raw phone numbers | TODO |
| openid / unionid / session_key | TODO |
| Raw audit log rows containing personal data | TODO |
| Private incident contact phone/email | TODO |

## Forbidden Content

Do not include:

- Raw `DATABASE_URL`.
- Backup credentials, signed URLs, storage keys, or private bucket paths.
- Unreviewed backup restore evidence outside `outputs/zhongcheng-wenshang-backup-restore-evidence-template.md`.
- Raw access token, JWT, API key, or cloud secret.
- Raw phone/openid/unionid/session_key.
- Full unredacted audit logs.
- Screenshots exposing real owner personal data.
- Localhost, memory-mode, or skipped-test evidence as proof of real trial data protection.
- sample-only or template-only evidence.
- Draft evidence, pending drill evidence, not yet tested evidence, to be confirmed evidence, or TBC evidence.
- screenshot-only, manual-note-only, or skipped-test evidence.
- fake restore or mock backup evidence.

## After Submission

Update:

- `outputs/zhongcheng-wenshang-evidence-intake-checklist.md`

Then rerun:

- `npm.cmd run verify:trial-backend`
- `npm.cmd run verify:trial-smoke`
- `npm.cmd run verify:backup-restore-evidence-pack`
- `node .\scripts\verify-technical-deployment-evidence.mjs`
- `node .\scripts\verify-legal-privacy-signoff.mjs`
- `node .\scripts\verify-data-protection-evidence.mjs`
- `node .\scripts\run-trial-gates.mjs`
