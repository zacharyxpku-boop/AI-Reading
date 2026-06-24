# Zhongcheng Wenshang Release Review Packet Index

Date: 2026-06-24

Status: review packet index. This is not a production release approval.

## Executive Decision

Current label: `NOT_READY_FOR_REAL_PILOT`.

The project has moved beyond a simple H5 prototype and now has product documents, native miniapp scaffold, API scaffold, PostgreSQL migration drafts, role boundaries, privacy-consent gates, PII access workflow, deployment handoff, and automated readiness gates.

It still cannot be used for real external restaurant or hotel owner pilot data because the current evidence shows missing real WeChat AppID, missing production HTTPS API URL, missing deployed PostgreSQL backend proof, missing backup/restore/monitoring/data-protection evidence, missing filled WeChat DevTools or phone evidence, missing WeChat platform/domain/privacy configuration evidence, and missing legal/privacy sign-off.

## Current Gate Status

| Gate | Current Status | Evidence File | Decision Meaning |
|---|---|---|---|
| Final trial readiness | `NOT_READY_FOR_REAL_PILOT` | `outputs/zhongcheng-wenshang-trial-readiness-gate.md` | Do not invite real owner users yet. |
| Unified trial gate | `NOT_READY_FOR_REAL_PILOT` | `outputs/zhongcheng-wenshang-unified-trial-gate-report.md` | One-command cross-check for API, miniapp, evidence, dashboard, and final readiness gates. |
| Release review packet | `RELEASE_REVIEW_PACKET_READY` | `outputs/zhongcheng-wenshang-release-review-packet-gate.md` | Owner-facing review index covers required gates, commands, role sections, pass conditions, and false-claim boundaries; this does not approve a pilot. |
| Evidence intake checklist | `EVIDENCE_INTAKE_CHECKLIST_READY` | `outputs/zhongcheng-wenshang-evidence-intake-checklist-gate.md` | The 49-item external evidence source table is structurally complete; this does not mean any evidence item has been submitted or accepted. |
| Owner evidence task board | `OWNER_EVIDENCE_TASK_BOARD_READY` | `outputs/zhongcheng-wenshang-owner-evidence-task-board-gate.md` | The 49 external evidence items are trackable by task ID, owner, priority, blocking gates, and rerun command; this does not mean any evidence has been supplied or accepted. |
| Owner evidence packet map | `OWNER_EVIDENCE_PACKET_MAP_READY` | `outputs/zhongcheng-wenshang-owner-evidence-packet-map-gate.md` | The 49 external evidence items are routed to packet files, verifier commands, target gates, reviewers, and redaction rules; this does not mean any evidence has been supplied or accepted. |
| Operations evidence sequence | `OPERATIONS_EVIDENCE_SEQUENCE_READY` | `outputs/zhongcheng-wenshang-operations-evidence-sequence-gate.md` | The seven Operations tasks are ordered by first-event dependency phase for collection; this does not mean first-event operations evidence has been supplied or accepted. |
| Legal/privacy sequence | `LEGAL_PRIVACY_SEQUENCE_READY` | `outputs/zhongcheng-wenshang-legal-privacy-sequence-gate.md` | The eight Legal And Compliance tasks are ordered by dependency phase for collection; this does not mean legal/privacy evidence has been supplied or accepted. |
| Business decision sequence | `BUSINESS_DECISION_SEQUENCE_READY` | `outputs/zhongcheng-wenshang-business-decision-sequence-gate.md` | The five Business Owner tasks are ordered by dependency phase for collection; this does not mean business decision evidence has been supplied or accepted. |
| Technical evidence sequence | `TECHNICAL_EVIDENCE_SEQUENCE_READY` | `outputs/zhongcheng-wenshang-technical-evidence-sequence-gate.md` | The 29 Technical owner tasks are ordered by dependency phase for collection; this does not mean technical deployment evidence has been supplied or accepted. |
| Source control readiness | `SOURCE_CONTROL_NOT_READY` | `outputs/zhongcheng-wenshang-source-control-readiness-gate.md` | Formal technical handoff provenance is blocked until a clean git commit and shareable remote exist. |
| Remote repository handoff runbook | `REMOTE_REPOSITORY_HANDOFF_RUNBOOK_READY` | `outputs/zhongcheng-wenshang-remote-repository-handoff-runbook-gate.md` | Technical handoff procedure exists for remote setup, push, CI, provenance, redaction, and evidence collection; this is not remote evidence. |
| Remote repository evidence | `REMOTE_REPOSITORY_EVIDENCE_NOT_READY` | `outputs/zhongcheng-wenshang-remote-repository-evidence-gate.md` | Remote origin, pushed main branch, access, branch rule, CI run URL, and artifacts have not yet been accepted. |
| CI workflow readiness | `CI_WORKFLOW_READY` | `outputs/zhongcheng-wenshang-ci-readiness-gate.md` | CI template exists and runs the root verifier; real CI evidence still requires a remote run URL. |
| Miniapp API flow | `MINIAPP_API_FLOW_READY` | `outputs/zhongcheng-wenshang-miniapp-api-flow-gate.md` | Local miniapp service/API contract flow exercises the MVP business loop; this is not WeChat, real-device, deployed backend, PostgreSQL, legal/privacy, or real owner evidence. |
| Handoff artifact manifest | `HANDOFF_MANIFEST_READY` | `outputs/zhongcheng-wenshang-handoff-artifact-manifest-gate.md` | Named handoff artifacts exist and can be checksum-verified after regeneration. |
| Technical go-live handoff | `GO_LIVE_HANDOFF_PACK_READY` | `outputs/zhongcheng-wenshang-technical-go-live-handoff-gate.md` | Technical owner has command order, environment matrix, rollback standard, and evidence rules. |
| Technical deployment evidence | `TECHNICAL_DEPLOYMENT_EVIDENCE_NOT_READY` | `outputs/zhongcheng-wenshang-technical-deployment-evidence-gate.md` | Real HTTPS API, PostgreSQL, production miniapp config, AppID, gate results, and redacted secret/PII evidence are not yet accepted. |
| Data protection evidence | `DATA_PROTECTION_EVIDENCE_NOT_READY` | `outputs/zhongcheng-wenshang-data-protection-evidence-gate.md` | Backup policy, restore drill, RTO/RPO, monitoring, audit retention, PII tracking, deletion/correction, and incident escalation are not yet accepted. |
| Data protection runbook | `DATA_PROTECTION_RUNBOOK_READY` | `outputs/zhongcheng-wenshang-data-protection-runbook-gate.md` | Backup, restore, monitoring, audit, PII export, deletion/correction, and incident-response rehearsal procedure exists; this does not prove the controls have been executed. |
| Business decision | `BUSINESS_DECISION_NOT_READY` | `outputs/zhongcheng-wenshang-business-decision-gate.md` | First city, AppID ownership, no-payment boundary, organizer boundary, and pilot success criteria are not yet accepted. |
| Operations first event | `OPERATIONS_FIRST_EVENT_NOT_READY` | `outputs/zhongcheng-wenshang-operations-first-event-gate.md` | First-city event plan, seed-owner evidence, scripts, SOPs, and compliance boundaries are not yet accepted. |
| Operations rehearsal | `OPERATIONS_REHEARSAL_READY` | `outputs/zhongcheng-wenshang-operations-rehearsal-gate.md` | Local API rehearsal runs the MVP operations loop; this does not prove real event, WeChat, phone, or deployed backend readiness. |
| Compliance copy guard | `COMPLIANCE_COPY_GUARD_READY` | `outputs/zhongcheng-wenshang-compliance-copy-gate.md` | User-facing copy preserves no-cash/no-commission/no-guaranteed-income/payment-review boundaries; this does not replace legal sign-off. |
| Repository secret redaction guard | `REPOSITORY_SECRET_REDACTION_GUARD_READY` | `outputs/zhongcheng-wenshang-repository-secret-redaction-gate.md` | Current repository handoff artifact has a static guard against non-example env files, private keys, platform tokens, and unredacted filled evidence; this does not prove real infrastructure readiness. |
| Pilot metrics evidence | `PILOT_METRICS_EVIDENCE_NOT_READY` | `outputs/zhongcheng-wenshang-pilot-metrics-evidence-gate.md` | First-city measurement window, denominators, targets, baselines, exclusions, and reviewer evidence are not yet accepted. |
| Legal/privacy wording pack | `LEGAL_PRIVACY_WORDING_PACK_READY` | `outputs/zhongcheng-wenshang-legal-privacy-wording-pack-gate.md` | Review-preparation wording exists for privacy policy, user agreement, member benefits, points, organizer, course, event, PII access, and WeChat privacy guide mapping; this is not legal sign-off. |
| Legal/privacy sign-off | `LEGAL_PRIVACY_SIGNOFF_NOT_READY` | `outputs/zhongcheng-wenshang-legal-privacy-signoff-gate.md` | No accountable legal/privacy sign-off file has approved data collection, member wording, organizer wording, points wording, and PII process. |
| Release provenance | `RELEASE_PROVENANCE_RECORDED` | `outputs/zhongcheng-wenshang-release-provenance-report.md` | Current provenance report records git/version evidence for the named handoff files; this still does not approve a pilot or production release. |
| API container handoff | `API_CONTAINER_HANDOFF_READY` | `outputs/zhongcheng-wenshang-api-container-handoff-gate.md` | Container packaging handoff exists; this does not prove the image was deployed or smoke-tested. |
| API database handoff | `DATABASE_HANDOFF_READY` | `outputs/zhongcheng-wenshang-database-handoff-gate.md` | Migration, seed, and local PostgreSQL verification handoff exists; this does not prove a real cloud database, backup, restore, or monitoring setup. |
| Backup restore evidence pack | `BACKUP_RESTORE_EVIDENCE_PACK_READY` | `outputs/zhongcheng-wenshang-backup-restore-evidence-pack-gate.md` | Restore drill evidence template exists; this does not prove a real restore drill or data-protection approval. |
| Migration rollback runbook | `MIGRATION_ROLLBACK_RUNBOOK_READY` | `outputs/zhongcheng-wenshang-migration-rollback-runbook-gate.md` | Database migration rollback procedure exists; this does not prove a real migration, restore, or production database. |
| Trial config template | `TRIAL_CONFIG_TEMPLATE_READY` | `outputs/zhongcheng-wenshang-trial-config-template-gate.md` | Safe placeholder templates exist; this does not prove real secrets or deployed infrastructure. |
| Trial env file preflight | `TRIAL_ENV_FILE_TEMPLATE_READY` | `outputs/zhongcheng-wenshang-trial-env-file-gate.md` | API trial env template is complete and candidate env files can be checked without printing raw secrets; this does not prove deployment or real secret approval. |
| Miniapp trial environment | `TRIAL_ENVIRONMENT_NOT_READY` | `outputs/zhongcheng-wenshang-trial-environment-gate.md` | Real AppID and production HTTPS API are not configured. |
| API backend environment | `TRIAL_BACKEND_NOT_READY` | `outputs/zhongcheng-wenshang-trial-backend-gate.md` | Backend is not configured as production/PostgreSQL/WeChat/JWT trial runtime. |
| Remote API smoke | `TRIAL_API_SMOKE_NOT_READY` | `outputs/zhongcheng-wenshang-trial-api-smoke-gate.md` | No deployed HTTPS backend URL was provided for smoke verification. |
| WeChat screenshot manifest | `WECHAT_SCREENSHOT_MANIFEST_READY` | `outputs/zhongcheng-wenshang-wechat-screenshot-manifest-gate.md` | Screenshot evidence template exists; this does not prove screenshots were captured, redacted, reviewed, or accepted. |
| WeChat evidence | `WECHAT_EVIDENCE_NOT_READY` | `outputs/zhongcheng-wenshang-wechat-evidence-gate.md` | No filled DevTools or phone evidence package exists. |
| WeChat platform runbook | `WECHAT_PLATFORM_RUNBOOK_READY` | `outputs/zhongcheng-wenshang-wechat-platform-runbook-gate.md` | Submission-preparation procedure exists; this does not prove real AppID, domain, privacy guide, upload version, or platform evidence. |
| WeChat platform evidence | `WECHAT_PLATFORM_EVIDENCE_NOT_READY` | `outputs/zhongcheng-wenshang-wechat-platform-evidence-gate.md` | AppID ownership, service category, legal domain, privacy guide, legal text URLs, tester/developer roles, upload version, and payment boundary have not been accepted. |

## What Is Real Now

- Product definition and MVP scope are documented.
- Native WeChat miniapp scaffold exists with 8 pages.
- API scaffold exists with authenticated MVP business flow.
- PostgreSQL schema, migrations, migration runner, seed runner, and local database handoff gate exist.
- Role boundaries exist for member, operator, and city organizer.
- Privacy consent is enforced for personal-data collection flows.
- PII export is masked by default and full PII export is gated.
- PII access request workflow exists for governance evidence.
- Trial deployment handoff exists for technical team execution.
- Trial env file preflight exists for checking `.env.trial.example` and secure candidate env files without echoing raw secrets.
- Backup restore evidence template exists for recording restore drill proof without raw secrets or PII.
- Migration rollback runbook exists for database change control before any real migration.
- Local operations rehearsal can run the MVP loop through API contracts.
- Miniapp API flow gate now records the local miniapp service/API closed loop as structured gate evidence.
- User-facing miniapp copy has an automated compliance guard for first-release red lines.
- Repository handoff hygiene now has a static secret and redaction guard.
- Pilot PMF/metrics evidence now has a structured template and hard gate.
- Data-protection rehearsal now has a runbook and gate.
- WeChat platform submission preparation now has a runbook and gate.
- Legal/privacy review-preparation wording now has a pack and gate.
- Remote repository technical handoff now has a runbook and gate.
- Evidence intake checklist now has a gate to keep the 49-item owner/technical/operations/legal evidence source table complete.
- Owner evidence task board now has a gate and JSON export so all 49 missing evidence items can be assigned and tracked by task ID without treating the task board as evidence.
- Owner evidence packet map now has a gate and JSON export so all 49 missing evidence items can be routed to packet-level evidence files, verifier commands, reviewers, target gates, and redaction rules.
- Operations evidence sequence now has a gate so the seven Operations tasks can be collected in dependency order before first-event evidence is filled.
- Legal/privacy sequence now has a gate so the eight Legal And Compliance tasks can be collected in dependency order before legal/privacy sign-off evidence is filled.
- Business decision sequence now has a gate so the five Business Owner tasks can be collected in dependency order before business decision evidence is filled.
- Technical evidence sequence now has a gate so the 29 Technical owner tasks can be collected in dependency order before technical deployment evidence is filled.
- Automated readiness gates exist and currently block real pilot claims.

## What Is Still Simulated Or Local

- Real WeChat AppID is not configured; current project AppID is still not a real enterprise AppID.
- Production miniapp API URL is not configured.
- Miniapp API flow gate is local service/API contract evidence only; it is not WeChat DevTools, real-device, deployed backend, PostgreSQL, legal/privacy, or real owner evidence.
- API runtime is still local/development by default.
- PostgreSQL integration is skipped when `DATABASE_URL` is not configured.
- Database handoff readiness is local/repository evidence only; it is not deployed PostgreSQL evidence.
- Backup, restore drill, monitoring, audit retention, PII export tracking, and incident escalation evidence has not been filled.
- Remote API smoke gate has no `TRIAL_API_BASE_URL`.
- WeChat DevTools and phone evidence has not been filled.
- First-event operations evidence is still missing even though local rehearsal passes.
- WeChat platform submission runbook is only a procedure, not real platform evidence.
- WeChat platform legal domain, privacy guide, legal text URLs, developer/tester roles, upload version, and payment boundary evidence has not been filled.
- Legal/privacy wording pack is only review preparation, not accountable sign-off.
- Remote repository handoff runbook is only procedure, not real remote origin/access/CI evidence.
- Legal/privacy sign-off is not present.
- Compliance copy guard is not legal approval.
- Payment, membership fee collection, automatic rebate, and automatic settlement are intentionally not enabled.

## Review Packet By Audience

### Business Owner

Read these first:

- `outputs/zhongcheng-wenshang-current-status-dashboard.md`
- `outputs/zhongcheng-wenshang-unified-trial-gate-report.md`
- `outputs/zhongcheng-wenshang-release-review-packet-gate.md`
- `outputs/zhongcheng-wenshang-evidence-intake-checklist-gate.md`
- `outputs/zhongcheng-wenshang-source-control-readiness-gate.md`
- `outputs/zhongcheng-wenshang-remote-repository-evidence-gate.md`
- `outputs/zhongcheng-wenshang-remote-repository-evidence-template.md`
- `outputs/zhongcheng-wenshang-remote-repository-handoff-runbook.md`
- `outputs/zhongcheng-wenshang-remote-repository-handoff-runbook-gate.md`
- `outputs/zhongcheng-wenshang-ci-readiness-gate.md`
- `outputs/zhongcheng-wenshang-miniapp-api-flow-gate.md`
- `outputs/zhongcheng-wenshang-handoff-artifact-manifest-gate.md`
- `outputs/zhongcheng-wenshang-technical-go-live-handoff-pack.md`
- `outputs/zhongcheng-wenshang-technical-go-live-handoff-gate.md`
- `outputs/zhongcheng-wenshang-technical-deployment-evidence-gate.md`
- `outputs/zhongcheng-wenshang-technical-deployment-evidence-template.md`
- `outputs/zhongcheng-wenshang-business-decision-gate.md`
- `outputs/zhongcheng-wenshang-business-decision-evidence-template.md`
- `outputs/zhongcheng-wenshang-legal-privacy-signoff-gate.md`
- `outputs/zhongcheng-wenshang-legal-privacy-signoff-template.md`
- `outputs/zhongcheng-wenshang-operations-first-event-gate.md`
- `outputs/zhongcheng-wenshang-operations-first-event-evidence-template.md`
  - `outputs/zhongcheng-wenshang-operations-rehearsal-gate.md`
- `outputs/zhongcheng-wenshang-compliance-copy-gate.md`
- `outputs/zhongcheng-wenshang-repository-secret-redaction-gate.md`
- `outputs/zhongcheng-wenshang-pilot-metrics-evidence-template.md`
- `outputs/zhongcheng-wenshang-pilot-metrics-evidence-gate.md`
- `outputs/zhongcheng-wenshang-data-protection-runbook-gate.md`
- `outputs/zhongcheng-wenshang-wechat-platform-runbook-gate.md`
- `outputs/zhongcheng-wenshang-legal-privacy-wording-pack.md`
- `outputs/zhongcheng-wenshang-legal-privacy-wording-pack-gate.md`
- `outputs/zhongcheng-wenshang-release-provenance-report.md`
- `outputs/zhongcheng-wenshang-api-container-handoff-gate.md`
- `outputs/zhongcheng-wenshang-database-handoff-gate.md`
- `outputs/zhongcheng-wenshang-backup-restore-evidence-pack-gate.md`
- `outputs/zhongcheng-wenshang-migration-rollback-runbook-gate.md`
- `outputs/zhongcheng-wenshang-trial-config-template-gate.md`
- `outputs/zhongcheng-wenshang-trial-env-file-gate.md`
- `outputs/zhongcheng-wenshang-evidence-intake-checklist-gate.md`
- `outputs/zhongcheng-wenshang-evidence-intake-checklist.md`
- `outputs/zhongcheng-wenshang-evidence-intake-status-report.md`
- `outputs/zhongcheng-wenshang-accepted-evidence-template-pack.md`
- `outputs/zhongcheng-wenshang-legal-privacy-sequence.md`
- `outputs/zhongcheng-wenshang-legal-privacy-sequence-gate.md`
- `outputs/zhongcheng-wenshang-business-decision-sequence.md`
- `outputs/zhongcheng-wenshang-business-decision-sequence-gate.md`
- `outputs/zhongcheng-wenshang-technical-evidence-sequence.md`
- `outputs/zhongcheng-wenshang-technical-evidence-sequence-gate.md`
- `outputs/zhongcheng-wenshang-fake-evidence-sample-pack.md`
- `outputs/zhongcheng-wenshang-trial-readiness-gate.md`
- `outputs/zhongcheng-wenshang-launch-readiness-review.md`
- `outputs/zhongcheng-wenshang-next-30-days-plan.md`
- `outputs/zhongcheng-wenshang-development-backlog.md`

Decisions needed:

- Confirm whether Zhoukou is the first trial city.
- Confirm whether first release excludes WeChat Pay and paid membership.
- Confirm whether organizer role remains manual-review and service-based only.
- Assign owner for real WeChat Mini Program AppID and domain resources.
- Assign owner for legal/privacy sign-off.

### Operations Team

Read these first:

- `outputs/zhongcheng-wenshang-current-status-dashboard.md`
- `outputs/zhongcheng-wenshang-unified-trial-gate-report.md`
- `outputs/zhongcheng-wenshang-release-review-packet-gate.md`
- `outputs/zhongcheng-wenshang-source-control-readiness-gate.md`
- `outputs/zhongcheng-wenshang-remote-repository-evidence-gate.md`
- `outputs/zhongcheng-wenshang-remote-repository-evidence-template.md`
- `outputs/zhongcheng-wenshang-ci-readiness-gate.md`
- `outputs/zhongcheng-wenshang-miniapp-api-flow-gate.md`
- `outputs/zhongcheng-wenshang-handoff-artifact-manifest-gate.md`
- `outputs/zhongcheng-wenshang-technical-go-live-handoff-pack.md`
- `outputs/zhongcheng-wenshang-technical-go-live-handoff-gate.md`
- `outputs/zhongcheng-wenshang-technical-deployment-evidence-gate.md`
- `outputs/zhongcheng-wenshang-technical-deployment-evidence-template.md`
- `outputs/zhongcheng-wenshang-business-decision-gate.md`
- `outputs/zhongcheng-wenshang-business-decision-evidence-template.md`
- `outputs/zhongcheng-wenshang-legal-privacy-signoff-gate.md`
- `outputs/zhongcheng-wenshang-legal-privacy-signoff-template.md`
- `outputs/zhongcheng-wenshang-operations-first-event-gate.md`
- `outputs/zhongcheng-wenshang-operations-first-event-evidence-template.md`
- `outputs/zhongcheng-wenshang-release-provenance-report.md`
- `outputs/zhongcheng-wenshang-api-container-handoff-gate.md`
- `outputs/zhongcheng-wenshang-trial-config-template-gate.md`
- `outputs/zhongcheng-wenshang-backup-restore-evidence-pack-gate.md`
- `outputs/zhongcheng-wenshang-migration-rollback-runbook-gate.md`
- `outputs/zhongcheng-wenshang-trial-env-file-gate.md`
- `outputs/zhongcheng-wenshang-evidence-intake-checklist.md`
- `outputs/zhongcheng-wenshang-evidence-intake-status-report.md`
- `outputs/zhongcheng-wenshang-accepted-evidence-template-pack.md`
- `outputs/zhongcheng-wenshang-fake-evidence-sample-pack.md`
- `outputs/zhongcheng-wenshang-pilot-ops-playbook.md`
- `outputs/zhongcheng-wenshang-pilot-ops-manual.md`
- `outputs/zhongcheng-wenshang-user-journeys.md`
- `outputs/zhongcheng-wenshang-current-pilot-readiness-audit.md`

Actions needed:

- Prepare seed owner list.
- Prepare first event topic, venue, host, and invitation script.
- Prepare check-in and follow-up SOP.
- Prepare course-lead follow-up script.
- Define city organizer candidate criteria without income promises.

### Legal And Compliance

Read these first:

- `outputs/zhongcheng-wenshang-current-status-dashboard.md`
- `outputs/zhongcheng-wenshang-unified-trial-gate-report.md`
- `outputs/zhongcheng-wenshang-release-review-packet-gate.md`
- `outputs/zhongcheng-wenshang-source-control-readiness-gate.md`
- `outputs/zhongcheng-wenshang-remote-repository-evidence-gate.md`
- `outputs/zhongcheng-wenshang-remote-repository-evidence-template.md`
- `outputs/zhongcheng-wenshang-ci-readiness-gate.md`
- `outputs/zhongcheng-wenshang-miniapp-api-flow-gate.md`
- `outputs/zhongcheng-wenshang-handoff-artifact-manifest-gate.md`
- `outputs/zhongcheng-wenshang-technical-go-live-handoff-pack.md`
- `outputs/zhongcheng-wenshang-technical-go-live-handoff-gate.md`
- `outputs/zhongcheng-wenshang-technical-deployment-evidence-gate.md`
- `outputs/zhongcheng-wenshang-technical-deployment-evidence-template.md`
- `outputs/zhongcheng-wenshang-business-decision-gate.md`
- `outputs/zhongcheng-wenshang-business-decision-evidence-template.md`
- `outputs/zhongcheng-wenshang-legal-privacy-signoff-gate.md`
- `outputs/zhongcheng-wenshang-legal-privacy-signoff-template.md`
- `outputs/zhongcheng-wenshang-operations-first-event-gate.md`
- `outputs/zhongcheng-wenshang-operations-first-event-evidence-template.md`
- `outputs/zhongcheng-wenshang-release-provenance-report.md`
- `outputs/zhongcheng-wenshang-api-container-handoff-gate.md`
- `outputs/zhongcheng-wenshang-trial-config-template-gate.md`
- `outputs/zhongcheng-wenshang-backup-restore-evidence-pack-gate.md`
- `outputs/zhongcheng-wenshang-migration-rollback-runbook-gate.md`
- `outputs/zhongcheng-wenshang-trial-env-file-gate.md`
- `outputs/zhongcheng-wenshang-evidence-intake-checklist.md`
- `outputs/zhongcheng-wenshang-evidence-intake-status-report.md`
- `outputs/zhongcheng-wenshang-accepted-evidence-template-pack.md`
- `outputs/zhongcheng-wenshang-fake-evidence-sample-pack.md`
- `outputs/zhongcheng-wenshang-compliance-review.md`
- `outputs/zhongcheng-wenshang-risk-register.md`
- `outputs/zhongcheng-wenshang-privacy-consent-mechanism-closure.md`
- `outputs/zhongcheng-wenshang-pii-read-export-gate-closure.md`
- `outputs/zhongcheng-wenshang-pii-access-request-workflow-closure.md`

Sign-off needed:

- Privacy policy.
- User agreement.
- Personal-information collection scope.
- Member benefit wording.
- Course consultation and refund wording.
- Organizer agreement.
- Points/contribution wording.
- No multi-level distribution, no team commission, no automatic settlement, no permanent regional income.

### Technical Team

Read these first:

- `AGENTS.md`
- `scripts/verify.ps1`
- `outputs/zhongcheng-wenshang-current-status-dashboard.md`
- `outputs/zhongcheng-wenshang-unified-trial-gate-report.md`
- `outputs/zhongcheng-wenshang-release-review-packet-gate.md`
- `outputs/zhongcheng-wenshang-source-control-readiness-gate.md`
- `outputs/zhongcheng-wenshang-remote-repository-evidence-gate.md`
- `outputs/zhongcheng-wenshang-remote-repository-evidence-template.md`
- `outputs/zhongcheng-wenshang-ci-readiness-gate.md`
- `outputs/zhongcheng-wenshang-miniapp-api-flow-gate.md`
- `outputs/zhongcheng-wenshang-handoff-artifact-manifest-gate.md`
- `outputs/zhongcheng-wenshang-technical-go-live-handoff-pack.md`
- `outputs/zhongcheng-wenshang-technical-go-live-handoff-gate.md`
- `outputs/zhongcheng-wenshang-technical-deployment-evidence-gate.md`
- `outputs/zhongcheng-wenshang-technical-deployment-evidence-template.md`
- `outputs/zhongcheng-wenshang-business-decision-gate.md`
- `outputs/zhongcheng-wenshang-business-decision-evidence-template.md`
- `outputs/zhongcheng-wenshang-legal-privacy-signoff-gate.md`
- `outputs/zhongcheng-wenshang-legal-privacy-signoff-template.md`
- `outputs/zhongcheng-wenshang-operations-first-event-gate.md`
- `outputs/zhongcheng-wenshang-operations-first-event-evidence-template.md`
- `outputs/zhongcheng-wenshang-release-provenance-report.md`
- `outputs/zhongcheng-wenshang-api-container-handoff-gate.md`
- `outputs/zhongcheng-wenshang-trial-config-template-gate.md`
- `outputs/zhongcheng-wenshang-trial-env-file-gate.md`
- `outputs/zhongcheng-wenshang-evidence-intake-checklist.md`
- `outputs/zhongcheng-wenshang-evidence-intake-status-report.md`
- `outputs/zhongcheng-wenshang-accepted-evidence-template-pack.md`
- `outputs/zhongcheng-wenshang-fake-evidence-sample-pack.md`
- `work/zhongcheng-wenshang-api/docs/trial-deployment-handoff.md`
- `work/zhongcheng-wenshang-api/docs/container-deployment.md`
- `outputs/zhongcheng-wenshang-backup-restore-evidence-template.md`
- `work/zhongcheng-wenshang-api/docs/migration-rollback-runbook.md`
- `work/zhongcheng-wenshang-api/.env.trial.example`
- `work/zhongcheng-wenshang-api/scripts/verify-trial-env-file.mjs`
- `work/zhongcheng-wenshang-miniapp/docs/trial-environment-config.md`
- `work/zhongcheng-wenshang-miniapp/docs/wechat-devtools-trial-runbook.md`
- `outputs/zhongcheng-wenshang-technical-architecture.md`
- `outputs/zhongcheng-wenshang-database-schema.md`
- `outputs/zhongcheng-wenshang-api-spec.md`
- `outputs/zhongcheng-wenshang-miniapp-migration-plan.md`
- `outputs/zhongcheng-wenshang-api-handoff.md`
- `outputs/zhongcheng-wenshang-miniapp-handoff.md`

Must run before any owner-facing pilot:

- Root: `C:\Windows\System32\WindowsPowerShell\v1.0\powershell.exe -ExecutionPolicy Bypass -File scripts\verify.ps1`
- Miniapp unified: `node .\scripts\run-trial-gates.mjs --enforce`
- Miniapp: `node .\scripts\verify-go-live-handoff-pack.mjs`
- Miniapp: `node .\scripts\verify-remote-repository-evidence.mjs`
- Miniapp: `node .\scripts\verify-ci-readiness.mjs`
- Miniapp: `node .\scripts\verify-technical-deployment-evidence.mjs`
- Miniapp: `node .\scripts\verify-business-decision-evidence.mjs`
- Miniapp: `node .\scripts\verify-legal-privacy-signoff.mjs`
- Miniapp: `node .\scripts\verify-legal-privacy-wording-pack.mjs`
- Miniapp: `node .\scripts\verify-operations-first-event.mjs`
- Miniapp: `node .\scripts\verify-operations-rehearsal.mjs`
- Miniapp: `node .\scripts\verify-compliance-copy-guard.mjs`
- Miniapp: `node .\scripts\handoff-artifact-manifest.mjs`
- Miniapp: `node .\scripts\verify-source-control-readiness.mjs`
- Miniapp: `node .\scripts\verify-remote-repository-handoff-runbook.mjs`
- Miniapp: `node .\scripts\release-provenance-report.mjs`
- Miniapp: `node .\scripts\verify-release-review-packet.mjs`
- Miniapp: `node .\scripts\verify-owner-evidence-task-board.mjs`
- Miniapp: `node .\scripts\verify-owner-evidence-packet-map.mjs`
- Miniapp: `node .\scripts\verify-operations-evidence-sequence.mjs`
- Miniapp: `node .\scripts\verify-legal-privacy-sequence.mjs`
- Miniapp: `node .\scripts\verify-business-decision-sequence.mjs`
- Miniapp: `node .\scripts\verify-technical-evidence-sequence.mjs`
- Miniapp: `node .\scripts\verify-miniapp-api-flow-gate.mjs --enforce`
- Miniapp: `node .\scripts\verify-evidence-intake-checklist.mjs`
- Miniapp: `node .\scripts\verify-trial-config-template.mjs`
- API: `npm.cmd run verify`
- API: `npm.cmd run verify:container-handoff`
- API: `npm.cmd run verify:database-handoff`
- API: `npm.cmd run verify:trial-env-file`
- API: `npm.cmd run verify:backup-restore-evidence-pack`
- API: `npm.cmd run verify:migration-rollback-runbook`
- API: `npm.cmd run verify:trial-backend`
- API: `npm.cmd run verify:trial-smoke`
- Miniapp: `node .\scripts\verify-miniapp.mjs`
- Miniapp: `node .\scripts\verify-trial-environment.mjs`
- Miniapp: `node .\scripts\verify-wechat-screenshot-manifest.mjs`
- Miniapp: `node .\scripts\verify-wechat-evidence.mjs`
- Miniapp: `node .\scripts\verify-wechat-platform-runbook.mjs`
- Miniapp: `node .\scripts\trial-readiness-audit.mjs`

Required pass conditions:

- `TRIAL_BACKEND_READY`
- `TRIAL_API_SMOKE_READY`
- `HANDOFF_MANIFEST_READY`
- `GO_LIVE_HANDOFF_PACK_READY`
- `BACKUP_RESTORE_EVIDENCE_PACK_READY`
- `MIGRATION_ROLLBACK_RUNBOOK_READY`
- `TECHNICAL_DEPLOYMENT_EVIDENCE_READY`
- `BUSINESS_DECISION_READY`
- `OPERATIONS_FIRST_EVENT_READY`
- `LEGAL_PRIVACY_SIGNOFF_READY`
- `SOURCE_CONTROL_READY`
- `REMOTE_REPOSITORY_HANDOFF_RUNBOOK_READY`
- `REMOTE_REPOSITORY_EVIDENCE_READY`
- `CI_WORKFLOW_READY`
- `RELEASE_PROVENANCE_RECORDED`
- `RELEASE_REVIEW_PACKET_READY`
- `OWNER_EVIDENCE_TASK_BOARD_READY`
- `LEGAL_PRIVACY_SEQUENCE_READY`
- `BUSINESS_DECISION_SEQUENCE_READY`
- `TECHNICAL_EVIDENCE_SEQUENCE_READY`
- `MINIAPP_API_FLOW_READY`
- `EVIDENCE_INTAKE_CHECKLIST_READY`
- `API_CONTAINER_HANDOFF_READY`
- `TRIAL_CONFIG_TEMPLATE_READY`
- `WECHAT_PLATFORM_RUNBOOK_READY`
- `LEGAL_PRIVACY_WORDING_PACK_READY`
- `TRIAL_ENVIRONMENT_READY`
- `WECHAT_SCREENSHOT_MANIFEST_READY`
- `WECHAT_EVIDENCE_READY`
- `READY_FOR_CONTROLLED_WECHAT_TRIAL`

## Required Evidence Before Real Pilot

- Completed `outputs/zhongcheng-wenshang-evidence-intake-checklist.md` with accountable owners and accepted evidence.
- Passing evidence intake checklist gate proving the 49-item evidence source table is structurally complete.
- Passing owner evidence task board gate proving all 49 evidence tasks are trackable by ID, owner, blocking gates, and rerun command.
- Passing owner evidence packet map gate proving all 49 evidence tasks are routed to evidence packet files, verifier commands, reviewers, target gates, and redaction rules.
- Passing operations evidence sequence gate proving the seven Operations tasks are ordered for collection before filling first-event evidence.
- Passing legal/privacy sequence gate proving the eight Legal And Compliance tasks are ordered for collection before filling legal/privacy sign-off evidence.
- Passing business decision sequence gate proving the five Business Owner tasks are ordered for collection before filling business decision evidence.
- Passing technical evidence sequence gate proving the 29 Technical owner tasks are ordered for collection before filling deployment evidence.
- Real enterprise WeChat Mini Program AppID.
- Production HTTPS API URL in miniapp config.
- Deployed API with `NODE_ENV=production`.
- `DATA_STORE=postgres` with approved non-local database.
- `DEV_LOGIN_ENABLED=false`.
- Real `WECHAT_APP_ID`, `WECHAT_APP_SECRET`, and strong `JWT_SECRET`.
- Passing backend environment gate.
- Passing trial env file preflight for the template and any secure candidate env file.
- Passing remote API smoke gate.
- Passing miniapp environment gate.
- Filled technical deployment evidence file.
- Passing technical deployment evidence gate.
- Passing repository secret redaction guard before sharing handoff artifacts.
- Passing pilot metrics evidence gate before claiming PMF or pilot success.
- Passing data-protection runbook gate before attempting backup/restore/monitoring evidence collection.
- Passing WeChat platform runbook gate before attempting WeChat platform evidence collection.
- Passing legal/privacy wording pack gate before filling final legal/privacy sign-off evidence.
- Filled WeChat DevTools or phone evidence file.
- Filled screenshot manifest mapping F01-F18 to redacted screenshot references.
- Passing WeChat evidence gate.
- Passing business decision gate.
- Passing operations first-event gate.
- Passing source control readiness gate.
- Passing remote repository handoff runbook gate before collecting remote repository evidence.
- Passing remote repository evidence gate before treating source control as shareable external handoff evidence.
- Passing CI workflow readiness gate and real remote CI run URL before treating CI as external evidence.
- Passing legal/privacy sign-off gate.
- Legal/privacy sign-off.

## Do Not Claim

Do not claim any of the following until the evidence exists:

- Real external pilot ready.
- Production ready.
- WeChat login complete.
- Real backend complete.
- Real PostgreSQL deployment verified.
- Real owner data collection approved.
- Payment, membership fee, refund, or settlement ready.
- Organizer regional benefit ready.

## Review Meeting Agenda

1. Confirm current status: `NOT_READY_FOR_REAL_PILOT`.
2. Review what is real and what is still simulated.
3. Review hard blockers and owners.
4. Decide first city, first event, first owner cohort, and no-payment boundary.
5. Assign WeChat AppID, domain, backend, database, and legal/privacy owners.
6. Approve or revise next 30 days plan.
7. Schedule the next gate review after real environment evidence is collected.

## Next Action Register

| Action | Owner | Evidence Needed |
|---|---|---|
| Assign all 49 evidence tasks from the owner evidence task board | Business/Technical/Operations/Legal | `outputs/zhongcheng-wenshang-owner-evidence-task-board.md` and JSON export reviewed in kickoff meeting. |
| Route all 49 evidence tasks through packet files and verifiers | Business/Technical/Operations/Legal | `OWNER_EVIDENCE_PACKET_MAP_READY` map reviewed so every task has evidence file, verifier, reviewer, target gate, and redaction rule before evidence collection. |
| Collect the eight Legal And Compliance tasks in sequence | Legal | `LEGAL_PRIVACY_SEQUENCE_READY` sequence used before filling legal/privacy sign-off evidence; actual legal/privacy evidence still must pass the downstream gate. |
| Collect the five Business Owner decisions in sequence | Business | `BUSINESS_DECISION_SEQUENCE_READY` sequence used before filling business decision evidence; actual owner evidence still must pass the downstream gate. |
| Provide real WeChat Mini Program AppID | Business/Technical | Updated project config and environment gate report. |
| Fill business decision evidence | Business | `BUSINESS_DECISION_READY` gate report. |
| Fill pilot metrics evidence | Business/Ops/Technical/Legal | `PILOT_METRICS_EVIDENCE_READY` gate report. |
| Rehearse data protection controls | Technical/Legal/Ops | `DATA_PROTECTION_RUNBOOK_READY` and then `DATA_PROTECTION_EVIDENCE_READY` evidence. |
| Provide production HTTPS API URL | Technical | Miniapp env config and remote API smoke report. |
| Provision PostgreSQL trial database | Technical | Migration log and backend gate report. |
| Preflight candidate API env file | Technical | `TRIAL_ENV_FILE_READY` candidate output with no raw secrets. |
| Prepare backup restore evidence packet | Technical/Data protection | `BACKUP_RESTORE_EVIDENCE_PACK_READY` and filled restore drill evidence after real non-production restore. |
| Review migration rollback runbook | Technical | `MIGRATION_ROLLBACK_RUNBOOK_READY` and assigned rollback owner before database migration. |
| Configure WeChat code2Session credentials | Technical | Backend gate and WeChat login evidence. |
| Fill technical deployment evidence | Technical | `TECHNICAL_DEPLOYMENT_EVIDENCE_READY` gate report. |
| Collect the 29 Technical owner evidence tasks in sequence | Technical | `TECHNICAL_EVIDENCE_SEQUENCE_READY` sequence used before filling deployment evidence; actual evidence still must pass the downstream gates. |
| Put handoff code in real repository | Technical | Source control readiness gate and release provenance report. |
| Follow remote repository handoff runbook | Technical | `REMOTE_REPOSITORY_HANDOFF_RUNBOOK_READY` and then filled remote repository evidence. |
| Fill remote repository evidence | Technical | `REMOTE_REPOSITORY_EVIDENCE_READY` gate report. |
| Enable CI on remote repository | Technical | `CI_WORKFLOW_READY` gate report and successful remote CI run URL. |
| Prepare WeChat screenshot manifest | Technical/Ops | `WECHAT_SCREENSHOT_MANIFEST_READY` and filled screenshot manifest before final WeChat evidence review. |
| Fill WeChat DevTools/phone evidence package | Technical/Ops | `outputs/zhongcheng-wenshang-wechat-trial-evidence.md`. |
| Approve privacy and user agreements | Legal | Written sign-off note. |
| Approve organizer benefit wording | Legal/Business | Written sign-off note. |
| Fill legal/privacy sign-off file | Legal | `LEGAL_PRIVACY_SIGNOFF_READY` gate report. |
| Prepare first trial event | Operations | Event script, venue, invitation list, follow-up SOP. |
| Fill operations first-event evidence | Operations | `OPERATIONS_FIRST_EVENT_READY` gate report. |

## Final Review Rule

If any required gate is not ready, the release review packet conclusion remains:

`NOT_READY_FOR_REAL_PILOT`
