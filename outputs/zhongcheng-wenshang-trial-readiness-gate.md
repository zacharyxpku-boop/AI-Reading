# Zhongcheng Wenshang Miniapp Trial Readiness Gate

Generated at: 2026-06-24T07:23:52.436Z

Conclusion: NOT_READY_FOR_REAL_PILOT

This gate is deliberately conservative. Passing local integration, API tests, or WeChat DevTools checks does not equal a real external pilot.

## Checks

| ID | Check | Status | Evidence |
|---|---|---|---|
| wechat-appid | Real WeChat Mini Program AppID | FAIL | project.config.json appid=touristappid is not a real enterprise AppID. |
| production-api-url | Production HTTPS API URL | FAIL | config/env.js production.apiBaseUrl is not configured with an HTTPS backend. |
| local-development-api | Local development API marker | WARN | development.apiBaseUrl still points to localhost and can only prove local integration. |
| trial-environment-gate | Trial environment hard gate | PASS | scripts/verify-trial-environment.mjs exists and can enforce AppID, production HTTPS API, and selected environment checks. |
| trial-backend-gate | Trial backend hard gate | PASS | API scripts/verify-trial-backend.mjs exists and can enforce production, PostgreSQL, CORS, WeChat credentials, and JWT checks. |
| api-container-handoff | API container packaging handoff | PASS | API Dockerfile, container deployment doc, and static container handoff verifier must exist before technical deployment handoff. |
| api-container-handoff-report | API container handoff gate report | PASS | outputs/zhongcheng-wenshang-api-container-handoff-gate.md exists. |
| api-trial-compose | API trial compose deployment-shape handoff | PASS | compose.trial.example.yml exists and the verifier checks PostgreSQL, disabled dev login, secret placeholders, healthcheck, and migration profile. |
| api-trial-compose-report | API trial compose gate report | PASS | outputs/zhongcheng-wenshang-api-trial-compose-gate.md says API_TRIAL_COMPOSE_READY. |
| database-handoff | Database migration and seed handoff | PASS | API scripts/verify-database-handoff.mjs exists and checks migration order, runner, seed boundary, local PostgreSQL verification, and database handoff docs. |
| database-handoff-report | Database handoff gate report | PASS | outputs/zhongcheng-wenshang-database-handoff-gate.md exists. |
| api-contract-collection | Implemented API contract collection | PASS | outputs/zhongcheng-wenshang-api-contract-collection-gate.md says API_CONTRACT_COLLECTION_READY. |
| wechat-login-chain | Backend WeChat login chain structural gate | PASS | outputs/zhongcheng-wenshang-wechat-login-chain-gate.md says WECHAT_LOGIN_CHAIN_READY. This does not prove a real AppID, deployed HTTPS backend, WeChat platform setup, or phone login evidence. |
| api-observability-handoff | API requestId and structured-log handoff gate | PASS | outputs/zhongcheng-wenshang-api-observability-handoff-gate.md says API_OBSERVABILITY_HANDOFF_READY. This does not prove cloud monitoring, alert routing, log retention, backup, restore, or incident-response evidence. |
| http-security-headers | HTTP no-store and nosniff security header gate | PASS | outputs/zhongcheng-wenshang-http-security-headers-gate.md says HTTP_SECURITY_HEADERS_READY. This does not prove HTTPS, WeChat legal-domain setup, legal/privacy approval, or production security review. |
| trial-config-handoff-gate | API trial config handoff gate | PASS | outputs/zhongcheng-wenshang-trial-config-handoff-gate.md says TRIAL_CONFIG_HANDOFF_READY. This proves only config checklist handoff, not real deployed values. |
| backup-restore-drill-gate | Backup restore drill handoff gate | PASS | outputs/zhongcheng-wenshang-backup-restore-drill-gate.md says BACKUP_RESTORE_DRILL_PACK_READY. This proves only a rehearsal pack, not real backup/restore evidence. |
| backup-restore-evidence-pack-gate | Backup restore evidence pack gate | PASS | outputs/zhongcheng-wenshang-backup-restore-evidence-pack-gate.md says BACKUP_RESTORE_EVIDENCE_PACK_READY. This proves only an evidence template, not real restore evidence. |
| migration-rollback-runbook-gate | Migration rollback runbook gate | PASS | outputs/zhongcheng-wenshang-migration-rollback-runbook-gate.md says MIGRATION_ROLLBACK_RUNBOOK_READY. This proves only a rollback procedure, not real migration or restore evidence. |
| miniapp-api-contract-alignment | Miniapp API wrapper and backend contract alignment | PASS | outputs/zhongcheng-wenshang-miniapp-api-contract-alignment-gate.md says MINIAPP_API_CONTRACT_ALIGNMENT_READY. |
| mock-fallback-boundary | Mock fallback disabled outside development | PASS | outputs/zhongcheng-wenshang-mock-fallback-boundary-gate.md says MOCK_FALLBACK_BOUNDARY_READY. |
| dev-login-boundary | Development login disabled outside development | PASS | outputs/zhongcheng-wenshang-dev-login-boundary-gate.md says DEV_LOGIN_BOUNDARY_READY. |
| trial-api-smoke-gate | Remote trial API smoke gate | PASS | API scripts/verify-trial-smoke.mjs exists and can verify deployed HTTPS health, PostgreSQL mode, CORS, dev-login boundary, WeChat login boundary, and public leak checks. |
| trial-api-smoke-report | Remote trial API smoke evidence report | PASS | outputs/zhongcheng-wenshang-trial-api-smoke-gate.md exists. |
| trial-deployment-handoff | Trial deployment handoff runbook | PASS | API docs/trial-deployment-handoff.md exists and covers deployment gates, rollback, and data handling. |
| trial-config-template | Trial API and miniapp config templates | PASS | API .env.trial.example, miniapp trial config handoff, and template verifier must exist before technical deployment handoff. |
| trial-config-template-report | Trial config template gate report | PASS | outputs/zhongcheng-wenshang-trial-config-template-gate.md exists. |
| wechat-evidence-gate | WeChat evidence hard gate | PASS | scripts/verify-wechat-evidence.mjs exists and can enforce filled DevTools/phone evidence, screenshot references, gate results, and PII redaction. |
| wechat-platform-evidence-gate | WeChat platform setup evidence hard gate | PASS | scripts/verify-wechat-platform-evidence.mjs exists and can enforce AppID ownership, service category, legal domains, privacy guide, legal text URLs, tester/developer roles, upload version, payment boundary, and redaction. |
| privacy-consent-ui | Miniapp privacy consent UI gates | PASS | Event registration, course lead, and organizer application pages require explicit privacy consent. |
| privacy-consent-api | API privacy consent persistence | PASS | API rejects missing consent and stores privacy_consent_at for registrations, course leads, and organizer applications. |
| pii-export-gate | PII export permission gate | PASS | Full-phone CSV export requires includePii=true plus an approved active PII access grant; default and organizer views are masked. |
| pii-access-workflow | PII access request workflow | PASS | API and miniapp admin desk record PII access requests, block self-review, create time-limited scoped grants after separate review, and support revocation. |
| data-rights-workflow | Data deletion/correction/withdrawal request workflow | PASS | API and miniapp admin desk record data rights requests, block self-review, retain audit logs, and mark manual handling outcomes without claiming automated legal fulfillment. |
| wechat-runbook | WeChat DevTools trial runbook | PASS | docs/wechat-devtools-trial-runbook.md exists. |
| release-review-packet | Owner-facing release review packet index | PASS | outputs/zhongcheng-wenshang-release-review-packet-index.md exists and can be used as the review meeting entrypoint. |
| unified-trial-gate-report | Unified API, miniapp, evidence, and readiness gate report | PASS | outputs/zhongcheng-wenshang-unified-trial-gate-report.md exists and can be used as the cross-gate technical handoff entrypoint. |
| handoff-artifact-manifest | Handoff artifact manifest and checksum gate | PASS | outputs/zhongcheng-wenshang-handoff-artifact-manifest-gate.md says HANDOFF_MANIFEST_READY. |
| technical-go-live-handoff | Technical go-live handoff pack | PASS | outputs/zhongcheng-wenshang-technical-go-live-handoff-gate.md says GO_LIVE_HANDOFF_PACK_READY. |
| business-decision-gate | Business decision hard gate | FAIL | outputs/zhongcheng-wenshang-business-decision-gate.md says BUSINESS_DECISION_NOT_READY. |
| technical-deployment-evidence-gate | Technical deployment evidence hard gate | FAIL | outputs/zhongcheng-wenshang-technical-deployment-evidence-gate.md says TECHNICAL_DEPLOYMENT_EVIDENCE_NOT_READY. |
| data-protection-evidence-gate | Data protection, restore, monitoring, retention, and incident-response hard gate | FAIL | outputs/zhongcheng-wenshang-data-protection-evidence-gate.md says DATA_PROTECTION_EVIDENCE_NOT_READY. |
| wechat-platform-evidence-status | WeChat platform setup evidence status | FAIL | outputs/zhongcheng-wenshang-wechat-platform-evidence-gate.md says WECHAT_PLATFORM_EVIDENCE_NOT_READY. |
| operations-first-event-gate | Operations first-event hard gate | FAIL | outputs/zhongcheng-wenshang-operations-first-event-gate.md says OPERATIONS_FIRST_EVENT_NOT_READY. |
| operations-rehearsal-gate | Local operations rehearsal gate | PASS | outputs/zhongcheng-wenshang-operations-rehearsal-gate.md says OPERATIONS_REHEARSAL_READY. |
| compliance-copy-guard | Miniapp compliance copy guard | PASS | outputs/zhongcheng-wenshang-compliance-copy-gate.md says COMPLIANCE_COPY_GUARD_READY. |
| external-blocker-dependency-map | External blocker dependency map | PASS | outputs/zhongcheng-wenshang-external-blocker-dependency-map-gate.md says BLOCKER_DEPENDENCY_MAP_READY. |
| first-event-sop-pack | First event SOP pack | PASS | outputs/zhongcheng-wenshang-first-event-sop-pack-gate.md says FIRST_EVENT_SOP_PACK_READY. |
| operations-first-event-runbook-gate | Operations first-event evidence runbook | PASS | outputs/zhongcheng-wenshang-operations-first-event-runbook-gate.md says OPERATIONS_FIRST_EVENT_RUNBOOK_READY. |
| repository-secret-redaction-guard | Repository secret redaction guard | PASS | outputs/zhongcheng-wenshang-repository-secret-redaction-gate.md says REPOSITORY_SECRET_REDACTION_GUARD_READY. |
| pilot-metrics-evidence-gate | Pilot metrics evidence gate | FAIL | outputs/zhongcheng-wenshang-pilot-metrics-evidence-gate.md says PILOT_METRICS_EVIDENCE_NOT_READY. |
| pilot-metrics-runbook-gate | Pilot metrics evidence runbook | PASS | outputs/zhongcheng-wenshang-pilot-metrics-runbook-gate.md says PILOT_METRICS_RUNBOOK_READY. |
| data-protection-runbook-gate | Data protection rehearsal runbook | PASS | outputs/zhongcheng-wenshang-data-protection-runbook-gate.md says DATA_PROTECTION_RUNBOOK_READY; backup restore drill pack says BACKUP_RESTORE_DRILL_PACK_READY; backup restore evidence pack says BACKUP_RESTORE_EVIDENCE_PACK_READY. |
| wechat-platform-runbook-gate | WeChat platform submission runbook | PASS | outputs/zhongcheng-wenshang-wechat-platform-runbook-gate.md says WECHAT_PLATFORM_RUNBOOK_READY. |
| legal-privacy-wording-pack-gate | Legal/privacy wording pack | PASS | outputs/zhongcheng-wenshang-legal-privacy-wording-pack-gate.md says LEGAL_PRIVACY_WORDING_PACK_READY. |
| remote-repository-handoff-runbook-gate | Remote repository handoff runbook | PASS | outputs/zhongcheng-wenshang-remote-repository-handoff-runbook-gate.md says REMOTE_REPOSITORY_HANDOFF_RUNBOOK_READY. |
| owner-decision-runbook-gate | Owner decision evidence runbook | PASS | outputs/zhongcheng-wenshang-owner-decision-runbook-gate.md says OWNER_DECISION_RUNBOOK_READY. |
| technical-deployment-runbook-gate | Technical deployment evidence runbook | PASS | outputs/zhongcheng-wenshang-technical-deployment-runbook-gate.md says TECHNICAL_DEPLOYMENT_RUNBOOK_READY. |
| technical-evidence-sequence | Technical owner evidence collection sequence | PASS | outputs/zhongcheng-wenshang-technical-evidence-sequence-gate.md says TECHNICAL_EVIDENCE_SEQUENCE_READY. The sequence orders the 29 Technical owner tasks before evidence collection; it is not accepted deployment evidence. |
| legal-privacy-signoff-gate | Legal/privacy sign-off hard gate | FAIL | outputs/zhongcheng-wenshang-legal-privacy-signoff-gate.md says LEGAL_PRIVACY_SIGNOFF_NOT_READY. |
| source-control-readiness | Source control readiness gate | FAIL | outputs/zhongcheng-wenshang-source-control-readiness-gate.md says SOURCE_CONTROL_NOT_READY. It must say SOURCE_CONTROL_READY before pilot handoff. |
| release-provenance-report | Release provenance and handoff artifact snapshot | FAIL | outputs/zhongcheng-wenshang-release-provenance-report.md says RELEASE_PROVENANCE_INCOMPLETE. It must say RELEASE_PROVENANCE_RECORDED with a clean source tree before pilot handoff. Dirty regenerated outputs remain covered by the source-control readiness gate. |
| evidence-intake-checklist | External evidence intake checklist | PASS | outputs/zhongcheng-wenshang-evidence-intake-checklist.md exists and can collect missing business, technical, operations, and legal evidence. |
| evidence-intake-status-report | Evidence intake status report | PASS | outputs/zhongcheng-wenshang-evidence-intake-status-report.md exists and summarizes missing owner evidence and hard-gate blockers. |
| accepted-evidence-template-pack | Accepted evidence template pack | PASS | outputs/zhongcheng-wenshang-accepted-evidence-template-pack-gate.md says ACCEPTED_EVIDENCE_TEMPLATE_PACK_READY. The pack must be structurally verified before it is used for evidence intake. |
| first-pilot-resource-request | First pilot external resource request packet | PASS | outputs/zhongcheng-wenshang-first-pilot-resource-request-gate.md says FIRST_PILOT_RESOURCE_REQUEST_READY. The packet must stay structurally verified before owner evidence intake. |
| owner-evidence-workbench | Owner-facing evidence collection workbench | PASS | outputs/zhongcheng-wenshang-owner-evidence-workbench-gate.md says OWNER_EVIDENCE_WORKBENCH_READY. The workbench must stay structurally verified before owner evidence review meetings. |
| owner-evidence-task-board | Owner-facing 49-item evidence task board | PASS | outputs/zhongcheng-wenshang-owner-evidence-task-board-gate.md says OWNER_EVIDENCE_TASK_BOARD_READY. The task board must stay structurally verified before assigning owner evidence tasks. |
| owner-evidence-packet-map | Owner-facing 49-item evidence packet map | PASS | outputs/zhongcheng-wenshang-owner-evidence-packet-map-gate.md says OWNER_EVIDENCE_PACKET_MAP_READY. The map must stay structurally verified before routing owner evidence tasks into packet files and verifier commands. |
| fake-evidence-sample-pack | Fake filled evidence sample pack | PASS | outputs/zhongcheng-wenshang-fake-evidence-sample-pack.md exists and is marked as NON_EVIDENCE_SAMPLE. |
| operations-evidence-sequence | Operations evidence collection sequence | PASS | outputs/zhongcheng-wenshang-operations-evidence-sequence-gate.md says OPERATIONS_EVIDENCE_SEQUENCE_READY. The sequence orders the seven Operations tasks before evidence collection; it is not accepted first-event operations evidence. |
| business-decision-sequence | Business owner evidence collection sequence | PASS | outputs/zhongcheng-wenshang-business-decision-sequence-gate.md says BUSINESS_DECISION_SEQUENCE_READY. The sequence orders the five Business Owner tasks before evidence collection; it is not accepted business decision evidence. |
| legal-privacy-sequence | Legal/privacy evidence collection sequence | PASS | outputs/zhongcheng-wenshang-legal-privacy-sequence-gate.md says LEGAL_PRIVACY_SEQUENCE_READY. The sequence orders the eight Legal And Compliance tasks before evidence collection; it is not accepted legal/privacy sign-off evidence. |
| current-status-dashboard | Current project status dashboard | PASS | outputs/zhongcheng-wenshang-current-status-dashboard.md exists and summarizes gates, intake, support packs, and next owner actions. |
| readiness-checklist | Miniapp pre-launch checklist | PASS | docs/miniapp-readiness-checklist.md exists. |
| course-follow-up-evidence | Course lead follow-up coverage | PASS | runbook covers follow-up. api-flow-check covers follow-up. checklist mentions follow-up. |
| evidence-template | Trial evidence template | PASS | outputs/zhongcheng-wenshang-wechat-trial-evidence-template.md exists. |
| wechat-screenshot-manifest | WeChat screenshot manifest template and structural gate | PASS | outputs/zhongcheng-wenshang-wechat-screenshot-manifest-gate.md says WECHAT_SCREENSHOT_MANIFEST_READY. This only proves screenshot intake structure, not real screenshots or phone evidence. |
| filled-evidence | Filled WeChat DevTools or real-device evidence package | FAIL | No filled WeChat DevTools or real-device evidence package was found. |
| wechat-platform-evidence-template | WeChat platform setup evidence template | PASS | outputs/zhongcheng-wenshang-wechat-platform-evidence-template.md exists. |
| data-protection-evidence-template | Data protection evidence template | PASS | outputs/zhongcheng-wenshang-data-protection-evidence-template.md exists. |
| api-flow-check | Local API closed-loop script | PASS | scripts/api-flow-check.mjs exists. |
| privacy-compliance-signoff | Legal privacy, membership rights, and organizer agreement sign-off | FAIL | Legal/privacy gate status is LEGAL_PRIVACY_SIGNOFF_NOT_READY. |
| payment-disabled | Payment and automatic rebate boundary | PASS | The miniapp does not enable WeChat Pay, automatic settlement, team commission, or multi-level distribution. |

## What Can Be Done Now

- Continue local API integration and native miniapp page development.
- Run internal WeChat DevTools previews only as development verification.
- Use the runbook to collect internal trial evidence.
- Run `node .\scripts\verify-trial-environment.mjs` before any WeChat owner-facing pilot package.
- Run API `npm.cmd run verify:trial-backend` before any owner-facing backend deployment.
- Run API `npm.cmd run verify:trial-smoke` against the deployed HTTPS backend before any owner-facing backend deployment.
- Run `node .\scripts\verify-wechat-screenshot-manifest.mjs` before assigning screenshot collection.
- Use `outputs/zhongcheng-wenshang-operations-evidence-sequence.md` to collect the seven Operations tasks in dependency order before filling first-event evidence.
- Use `outputs/zhongcheng-wenshang-legal-privacy-sequence.md` to collect the eight Legal And Compliance tasks in dependency order before filling legal/privacy sign-off evidence.
- Use `outputs/zhongcheng-wenshang-business-decision-sequence.md` to collect the five Business Owner tasks in dependency order before filling business decision evidence.
- Use `outputs/zhongcheng-wenshang-technical-evidence-sequence.md` to collect the 29 Technical owner tasks in dependency order before filling technical deployment evidence.
- Run `node .\scripts\verify-wechat-evidence.mjs` after any DevTools or phone trial evidence is collected.
- Validate privacy-consent and PII-masking mechanics in local API flows.
- Record local PII access requests and exercise time-limited scoped grants before any full-phone export test.

## What Cannot Be Claimed Yet

- Do not claim the product is ready for a real external pilot.
- Do not collect real restaurant or hotel owner phone numbers, openids, unionids, payment data, or paid membership data.
- Do not package localhost, touristappid, dev-login, or empty evidence files as real pilot completion.
- Do not enable membership fees, course payments, regional income commitments, or organizer benefit promises before legal review.

## Required Before Real Single-City Pilot

- Real enterprise WeChat Mini Program AppID.
- First pilot resource request packet reviewed by owners before filling evidence templates.
- Owner evidence workbench reviewed in the evidence kickoff meeting before assigning proof collection.
- Owner evidence task board says `OWNER_EVIDENCE_TASK_BOARD_READY` so all 49 evidence items can be assigned by task ID before collection.
- Owner evidence packet map says `OWNER_EVIDENCE_PACKET_MAP_READY` so all 49 evidence items can be routed to packet files, verifier commands, reviewers, target gates, and redaction rules before collection.
- Operations evidence sequence says `OPERATIONS_EVIDENCE_SEQUENCE_READY` before first-event operations evidence is filled.
- Legal/privacy sequence says `LEGAL_PRIVACY_SEQUENCE_READY` before legal/privacy sign-off evidence is filled.
- Business decision sequence says `BUSINESS_DECISION_SEQUENCE_READY` before business decision evidence is filled.
- Technical evidence sequence says `TECHNICAL_EVIDENCE_SEQUENCE_READY` before technical deployment evidence is filled.
- Pilot metrics runbook reviewed before filling PMF or pilot metric evidence.
- Business decision gate says `BUSINESS_DECISION_READY`.
- Technical deployment evidence gate says `TECHNICAL_DEPLOYMENT_EVIDENCE_READY`.
- API trial compose example reviewed as deployment-shape handoff, without treating it as deployed backend evidence.
- Migration rollback runbook reviewed before database migration, without treating it as real restore proof.
- HTTPS backend API domain.
- Passing remote API smoke report against the deployed HTTPS backend.
- PostgreSQL or equivalent real database environment.
- Data protection evidence gate says `DATA_PROTECTION_EVIDENCE_READY` for backup, restore drill, RTO/RPO, monitoring, audit retention, PII access expiry/revocation, data deletion/correction, and incident response.
- WeChat code2Session login chain.
- WeChat screenshot manifest gate says `WECHAT_SCREENSHOT_MANIFEST_READY`, then the filled evidence package links to the actual redacted screenshots.
- Filled WeChat DevTools and real-device evidence package.
- WeChat platform evidence gate says `WECHAT_PLATFORM_EVIDENCE_READY` for AppID ownership, service category, legal domains, privacy guide, legal text URLs, tester/developer roles, upload version, and payment boundary.
- Operations first-event gate says `OPERATIONS_FIRST_EVENT_READY`.
- Handoff artifact manifest regenerated after final changes.
- Technical go-live handoff pack reviewed by the technical owner.
- Passing source-control readiness gate and release provenance report.
- Privacy policy, user agreement, membership rights, and organizer agreement sign-off.
- Legal/privacy sign-off gate says `LEGAL_PRIVACY_SIGNOFF_READY`.
- Approved PII access process before any full-phone export is enabled.
- PII approval expiry, reviewer separation, active-grant revocation, and audit review process.

