# Zhongcheng Wenshang Unified Trial Gate Report

Generated at: 2026-06-24T08:39:49.231Z

Conclusion: NOT_READY_FOR_REAL_PILOT

This report runs the current API, miniapp, evidence, dashboard, and readiness gates from one command. It does not replace real WeChat DevTools, phone, deployed-service, database, secret, or legal evidence.

## Command Results

| Step | Exit Code | Command |
|---|---:|---|
| API container handoff gate | 0 | `npm.cmd run verify:container-handoff` |
| API trial compose gate | 0 | `npm.cmd run verify:trial-compose` |
| API database handoff gate | 0 | `npm.cmd run verify:database-handoff` |
| API contract collection gate | 0 | `npm.cmd run verify:api-contract` |
| WeChat login chain gate | 0 | `npm.cmd run verify:wechat-login-chain` |
| API observability handoff gate | 0 | `npm.cmd run verify:observability-handoff` |
| HTTP security headers gate | 0 | `npm.cmd run verify:http-security-headers` |
| Trial config handoff gate | 0 | `npm.cmd run verify:trial-config-handoff` |
| Trial env file gate | 0 | `npm.cmd run verify:trial-env-file` |
| Backup restore drill gate | 0 | `npm.cmd run verify:backup-restore-drill` |
| Backup restore evidence pack gate | 0 | `npm.cmd run verify:backup-restore-evidence-pack` |
| Migration rollback runbook gate | 0 | `npm.cmd run verify:migration-rollback-runbook` |
| API backend environment gate | 0 | `npm.cmd run verify:trial-backend` |
| Remote API smoke gate | 0 | `npm.cmd run verify:trial-smoke` |
| Miniapp scaffold verification | 0 | `C:\Program Files\nodejs\node.exe scripts/verify-miniapp.mjs` |
| Miniapp API flow gate | 0 | `C:\Program Files\nodejs\node.exe scripts/verify-miniapp-api-flow-gate.mjs` |
| Miniapp API contract alignment gate | 0 | `C:\Program Files\nodejs\node.exe scripts/verify-miniapp-api-contract-alignment.mjs` |
| Mock fallback boundary gate | 0 | `C:\Program Files\nodejs\node.exe scripts/verify-mock-fallback-boundary.mjs` |
| Dev login boundary gate | 0 | `C:\Program Files\nodejs\node.exe scripts/verify-dev-login-boundary.mjs` |
| Operations rehearsal gate | 0 | `C:\Program Files\nodejs\node.exe scripts/verify-operations-rehearsal.mjs` |
| Compliance copy guard | 0 | `C:\Program Files\nodejs\node.exe scripts/verify-compliance-copy-guard.mjs` |
| External blocker dependency map | 0 | `C:\Program Files\nodejs\node.exe scripts/verify-external-blocker-dependency-map.mjs` |
| First event SOP pack gate | 0 | `C:\Program Files\nodejs\node.exe scripts/verify-first-event-sop-pack.mjs` |
| Operations first-event runbook gate | 0 | `C:\Program Files\nodejs\node.exe scripts/verify-operations-first-event-runbook.mjs` |
| Operations evidence sequence gate | 0 | `C:\Program Files\nodejs\node.exe scripts/verify-operations-evidence-sequence.mjs` |
| Repository secret redaction guard | 0 | `C:\Program Files\nodejs\node.exe scripts/verify-repository-secret-redaction-guard.mjs` |
| Pilot metrics evidence gate | 0 | `C:\Program Files\nodejs\node.exe scripts/verify-pilot-metrics-evidence.mjs` |
| Pilot metrics runbook gate | 0 | `C:\Program Files\nodejs\node.exe scripts/verify-pilot-metrics-runbook.mjs` |
| Data protection runbook gate | 0 | `C:\Program Files\nodejs\node.exe scripts/verify-data-protection-runbook.mjs` |
| WeChat platform runbook gate | 0 | `C:\Program Files\nodejs\node.exe scripts/verify-wechat-platform-runbook.mjs` |
| WeChat screenshot manifest gate | 0 | `C:\Program Files\nodejs\node.exe scripts/verify-wechat-screenshot-manifest.mjs` |
| Legal/privacy wording pack gate | 0 | `C:\Program Files\nodejs\node.exe scripts/verify-legal-privacy-wording-pack.mjs` |
| Legal/privacy sequence gate | 0 | `C:\Program Files\nodejs\node.exe scripts/verify-legal-privacy-sequence.mjs` |
| Remote repository handoff runbook gate | 0 | `C:\Program Files\nodejs\node.exe scripts/verify-remote-repository-handoff-runbook.mjs` |
| Owner decision runbook gate | 0 | `C:\Program Files\nodejs\node.exe scripts/verify-owner-decision-runbook.mjs` |
| Business decision sequence gate | 0 | `C:\Program Files\nodejs\node.exe scripts/verify-business-decision-sequence.mjs` |
| Technical deployment runbook gate | 0 | `C:\Program Files\nodejs\node.exe scripts/verify-technical-deployment-runbook.mjs` |
| Technical evidence sequence gate | 0 | `C:\Program Files\nodejs\node.exe scripts/verify-technical-evidence-sequence.mjs` |
| Accepted evidence template pack gate | 0 | `C:\Program Files\nodejs\node.exe scripts/verify-accepted-evidence-template-pack.mjs` |
| First pilot resource request gate | 0 | `C:\Program Files\nodejs\node.exe scripts/verify-first-pilot-resource-request.mjs` |
| Owner evidence workbench gate | 0 | `C:\Program Files\nodejs\node.exe scripts/verify-owner-evidence-workbench.mjs` |
| Owner evidence task board gate | 0 | `C:\Program Files\nodejs\node.exe scripts/verify-owner-evidence-task-board.mjs` |
| Owner evidence packet map gate | 0 | `C:\Program Files\nodejs\node.exe scripts/verify-owner-evidence-packet-map.mjs` |
| Evidence intake checklist gate | 0 | `C:\Program Files\nodejs\node.exe scripts/verify-evidence-intake-checklist.mjs` |
| Trial config template gate | 0 | `C:\Program Files\nodejs\node.exe scripts/verify-trial-config-template.mjs` |
| Miniapp trial environment gate | 0 | `C:\Program Files\nodejs\node.exe scripts/verify-trial-environment.mjs` |
| WeChat evidence gate | 0 | `C:\Program Files\nodejs\node.exe scripts/verify-wechat-evidence.mjs` |
| WeChat platform evidence gate | 0 | `C:\Program Files\nodejs\node.exe scripts/verify-wechat-platform-evidence.mjs` |
| Data protection evidence gate | 0 | `C:\Program Files\nodejs\node.exe scripts/verify-data-protection-evidence.mjs` |
| Evidence intake status | 0 | `C:\Program Files\nodejs\node.exe scripts/evidence-intake-status.mjs` |
| Business decision gate | 0 | `C:\Program Files\nodejs\node.exe scripts/verify-business-decision-evidence.mjs` |
| Technical deployment evidence gate | 0 | `C:\Program Files\nodejs\node.exe scripts/verify-technical-deployment-evidence.mjs` |
| Operations first-event gate | 0 | `C:\Program Files\nodejs\node.exe scripts/verify-operations-first-event.mjs` |
| Legal/privacy sign-off gate | 0 | `C:\Program Files\nodejs\node.exe scripts/verify-legal-privacy-signoff.mjs` |
| Source control readiness gate | 0 | `C:\Program Files\nodejs\node.exe scripts/verify-source-control-readiness.mjs` |
| Technical go-live handoff gate | 0 | `C:\Program Files\nodejs\node.exe scripts/verify-go-live-handoff-pack.mjs` |
| Release review packet gate | 0 | `C:\Program Files\nodejs\node.exe scripts/verify-release-review-packet.mjs` |
| Release provenance report | 0 | `C:\Program Files\nodejs\node.exe scripts/release-provenance-report.mjs` |
| Handoff artifact manifest gate | 0 | `C:\Program Files\nodejs\node.exe scripts/handoff-artifact-manifest.mjs` |
| Current status dashboard | 0 | `C:\Program Files\nodejs\node.exe scripts/project-status-dashboard.mjs` |
| Final trial readiness audit | 0 | `C:\Program Files\nodejs\node.exe scripts/trial-readiness-audit.mjs` |

## Gate Conclusions

| Gate | Status | Evidence |
|---|---|---|
| API container handoff | API_CONTAINER_HANDOFF_READY | outputs/zhongcheng-wenshang-api-container-handoff-gate.md |
| API trial compose | API_TRIAL_COMPOSE_READY | outputs/zhongcheng-wenshang-api-trial-compose-gate.md |
| API database handoff | DATABASE_HANDOFF_READY | outputs/zhongcheng-wenshang-database-handoff-gate.md |
| API contract collection | API_CONTRACT_COLLECTION_READY | outputs/zhongcheng-wenshang-api-contract-collection-gate.md |
| WeChat login chain | WECHAT_LOGIN_CHAIN_READY | outputs/zhongcheng-wenshang-wechat-login-chain-gate.md |
| API observability handoff | API_OBSERVABILITY_HANDOFF_READY | outputs/zhongcheng-wenshang-api-observability-handoff-gate.md |
| HTTP security headers | HTTP_SECURITY_HEADERS_READY | outputs/zhongcheng-wenshang-http-security-headers-gate.md |
| Trial config handoff | TRIAL_CONFIG_HANDOFF_READY | outputs/zhongcheng-wenshang-trial-config-handoff-gate.md |
| Trial env file | TRIAL_ENV_FILE_TEMPLATE_READY | outputs/zhongcheng-wenshang-trial-env-file-gate.md |
| Backup restore drill | BACKUP_RESTORE_DRILL_PACK_READY | outputs/zhongcheng-wenshang-backup-restore-drill-gate.md |
| Backup restore evidence pack | BACKUP_RESTORE_EVIDENCE_PACK_READY | outputs/zhongcheng-wenshang-backup-restore-evidence-pack-gate.md |
| Migration rollback runbook | MIGRATION_ROLLBACK_RUNBOOK_READY | outputs/zhongcheng-wenshang-migration-rollback-runbook-gate.md |
| API backend environment | TRIAL_BACKEND_NOT_READY | outputs/zhongcheng-wenshang-trial-backend-gate.md |
| Remote API smoke | TRIAL_API_SMOKE_NOT_READY | outputs/zhongcheng-wenshang-trial-api-smoke-gate.md |
| Miniapp API flow | MINIAPP_API_FLOW_READY | outputs/zhongcheng-wenshang-miniapp-api-flow-gate.md |
| Miniapp API contract alignment | MINIAPP_API_CONTRACT_ALIGNMENT_READY | outputs/zhongcheng-wenshang-miniapp-api-contract-alignment-gate.md |
| Mock fallback boundary | MOCK_FALLBACK_BOUNDARY_READY | outputs/zhongcheng-wenshang-mock-fallback-boundary-gate.md |
| Dev login boundary | DEV_LOGIN_BOUNDARY_READY | outputs/zhongcheng-wenshang-dev-login-boundary-gate.md |
| Operations rehearsal | OPERATIONS_REHEARSAL_READY | outputs/zhongcheng-wenshang-operations-rehearsal-gate.md |
| Compliance copy guard | COMPLIANCE_COPY_GUARD_READY | outputs/zhongcheng-wenshang-compliance-copy-gate.md |
| External blocker dependency map | BLOCKER_DEPENDENCY_MAP_READY | outputs/zhongcheng-wenshang-external-blocker-dependency-map-gate.md |
| First event SOP pack | FIRST_EVENT_SOP_PACK_READY | outputs/zhongcheng-wenshang-first-event-sop-pack-gate.md |
| Operations first-event runbook | OPERATIONS_FIRST_EVENT_RUNBOOK_READY | outputs/zhongcheng-wenshang-operations-first-event-runbook-gate.md |
| Operations evidence sequence | OPERATIONS_EVIDENCE_SEQUENCE_READY | outputs/zhongcheng-wenshang-operations-evidence-sequence-gate.md |
| Repository secret redaction guard | REPOSITORY_SECRET_REDACTION_GUARD_READY | outputs/zhongcheng-wenshang-repository-secret-redaction-gate.md |
| Pilot metrics evidence | PILOT_METRICS_EVIDENCE_NOT_READY | outputs/zhongcheng-wenshang-pilot-metrics-evidence-gate.md |
| Pilot metrics runbook | PILOT_METRICS_RUNBOOK_READY | outputs/zhongcheng-wenshang-pilot-metrics-runbook-gate.md |
| Data protection runbook | DATA_PROTECTION_RUNBOOK_READY | outputs/zhongcheng-wenshang-data-protection-runbook-gate.md |
| WeChat platform runbook | WECHAT_PLATFORM_RUNBOOK_READY | outputs/zhongcheng-wenshang-wechat-platform-runbook-gate.md |
| WeChat screenshot manifest | WECHAT_SCREENSHOT_MANIFEST_READY | outputs/zhongcheng-wenshang-wechat-screenshot-manifest-gate.md |
| Legal/privacy wording pack | LEGAL_PRIVACY_WORDING_PACK_READY | outputs/zhongcheng-wenshang-legal-privacy-wording-pack-gate.md |
| Legal/privacy sequence | LEGAL_PRIVACY_SEQUENCE_READY | outputs/zhongcheng-wenshang-legal-privacy-sequence-gate.md |
| Remote repository handoff runbook | REMOTE_REPOSITORY_HANDOFF_RUNBOOK_READY | outputs/zhongcheng-wenshang-remote-repository-handoff-runbook-gate.md |
| Owner decision runbook | OWNER_DECISION_RUNBOOK_READY | outputs/zhongcheng-wenshang-owner-decision-runbook-gate.md |
| Business decision sequence | BUSINESS_DECISION_SEQUENCE_READY | outputs/zhongcheng-wenshang-business-decision-sequence-gate.md |
| Technical deployment runbook | TECHNICAL_DEPLOYMENT_RUNBOOK_READY | outputs/zhongcheng-wenshang-technical-deployment-runbook-gate.md |
| Technical evidence sequence | TECHNICAL_EVIDENCE_SEQUENCE_READY | outputs/zhongcheng-wenshang-technical-evidence-sequence-gate.md |
| Accepted evidence template pack | ACCEPTED_EVIDENCE_TEMPLATE_PACK_READY | outputs/zhongcheng-wenshang-accepted-evidence-template-pack-gate.md |
| First pilot resource request | FIRST_PILOT_RESOURCE_REQUEST_READY | outputs/zhongcheng-wenshang-first-pilot-resource-request-gate.md |
| Owner evidence workbench | OWNER_EVIDENCE_WORKBENCH_READY | outputs/zhongcheng-wenshang-owner-evidence-workbench-gate.md |
| Owner evidence task board | OWNER_EVIDENCE_TASK_BOARD_READY | outputs/zhongcheng-wenshang-owner-evidence-task-board-gate.md |
| Owner evidence packet map | OWNER_EVIDENCE_PACKET_MAP_READY | outputs/zhongcheng-wenshang-owner-evidence-packet-map-gate.md |
| Evidence intake checklist | EVIDENCE_INTAKE_CHECKLIST_READY | outputs/zhongcheng-wenshang-evidence-intake-checklist-gate.md |
| Trial config template | TRIAL_CONFIG_TEMPLATE_READY | outputs/zhongcheng-wenshang-trial-config-template-gate.md |
| Miniapp trial environment | TRIAL_ENVIRONMENT_NOT_READY | outputs/zhongcheng-wenshang-trial-environment-gate.md |
| WeChat evidence | WECHAT_EVIDENCE_NOT_READY | outputs/zhongcheng-wenshang-wechat-evidence-gate.md |
| WeChat platform evidence | WECHAT_PLATFORM_EVIDENCE_NOT_READY | outputs/zhongcheng-wenshang-wechat-platform-evidence-gate.md |
| Data protection evidence | DATA_PROTECTION_EVIDENCE_NOT_READY | outputs/zhongcheng-wenshang-data-protection-evidence-gate.md |
| Business decision | BUSINESS_DECISION_NOT_READY | outputs/zhongcheng-wenshang-business-decision-gate.md |
| Technical deployment evidence | TECHNICAL_DEPLOYMENT_EVIDENCE_NOT_READY | outputs/zhongcheng-wenshang-technical-deployment-evidence-gate.md |
| Operations first event | OPERATIONS_FIRST_EVENT_NOT_READY | outputs/zhongcheng-wenshang-operations-first-event-gate.md |
| Legal/privacy sign-off | LEGAL_PRIVACY_SIGNOFF_NOT_READY | outputs/zhongcheng-wenshang-legal-privacy-signoff-gate.md |
| Source control readiness | SOURCE_CONTROL_NOT_READY | outputs/zhongcheng-wenshang-source-control-readiness-gate.md |
| Handoff artifact manifest | HANDOFF_MANIFEST_READY | outputs/zhongcheng-wenshang-handoff-artifact-manifest-gate.md |
| Technical go-live handoff | GO_LIVE_HANDOFF_PACK_READY | outputs/zhongcheng-wenshang-technical-go-live-handoff-gate.md |
| Release review packet | RELEASE_REVIEW_PACKET_READY | outputs/zhongcheng-wenshang-release-review-packet-gate.md |
| Release provenance | RELEASE_PROVENANCE_RECORDED | outputs/zhongcheng-wenshang-release-provenance-report.md |
| Final trial readiness | NOT_READY_FOR_REAL_PILOT | outputs/zhongcheng-wenshang-trial-readiness-gate.md |

## Evidence Intake

- Intake conclusion: INTAKE_EVIDENCE_MISSING
- Completed: 0/49
- Missing: 49

## Current Blocking Meaning

- Do not invite real restaurant or hotel owners into an external pilot while the final trial readiness gate is not ready.
- Do not treat local API, mock fallback, dev login, or Node flow checks as real WeChat pilot evidence.
- Technical evidence is still required before business or operations can safely run a controlled pilot.

## Next Required Evidence

- Real enterprise WeChat Mini Program AppID.
- Approved business decision evidence for first city, no-payment boundary, organizer boundary, and pilot success criteria.
- Production HTTPS API URL configured in the miniapp.
- Candidate trial env file preflighted without committing raw secrets.
- Deployed API with production settings and PostgreSQL.
- WeChat login credentials and server-side code2Session evidence.
- Filled WeChat DevTools or phone evidence package.
- WeChat screenshot manifest template must be used before filling the DevTools or phone evidence file.
- Filled WeChat platform setup evidence for AppID ownership, legal domains, privacy guide, user agreement, privacy policy, tester/developer roles, upload version, and payment boundary.
- WeChat platform submission runbook must be rehearsed before the WeChat platform evidence file is filled.
- Filled data-protection evidence for backup, restore drill, RTO/RPO, monitoring, audit retention, PII access expiry/revocation, data deletion/correction, and incident response.
- Approved first-city event plan, redacted seed-owner evidence, invitation scripts, check-in SOP, and follow-up SOP.
- Operations evidence sequence used to collect the seven Operations tasks in dependency order before first-event evidence is filled.
- Legal/privacy sign-off for data collection, member wording, organizer wording, and points wording.
- Legal/privacy wording pack must be reviewed before the legal/privacy sign-off file is filled.
- Legal/privacy sequence used to collect the eight Legal And Compliance tasks in dependency order before legal/privacy sign-off evidence is filled.
- Passing legal/privacy sign-off gate before collecting real owner personal data.
- Git repository, clean release commit, and shareable remote origin for technical handoff.
- Remote repository handoff runbook must be followed before filling remote repository evidence.
- Handoff artifact manifest with checksums regenerated after final changes.
- Technical go-live handoff pack with environment matrix, command order, rollback, and evidence rules.
- API trial compose example reviewed by the technical owner before deployment, without treating it as deployed backend evidence.
- Backup restore evidence pack template used for restore drill evidence before data protection evidence review, without treating it as real restore proof.
- Migration rollback runbook reviewed before database migration, without treating it as real restore proof.
- Business decision sequence used to collect the five Business Owner tasks in dependency order before business decision evidence is filled.
- Technical evidence sequence used to collect the 29 Technical owner tasks in dependency order before technical evidence is filled.
- First pilot resource request packet used as the owner-facing checklist for external resources before evidence files are filled.
- Owner evidence workbench used as the review meeting board for assigning business, technical, WeChat, data-protection, operations, legal, and metrics packets.
- Owner evidence task board used to track all 49 external evidence items by task ID, owner, blocking gates, and rerun command.
- Owner evidence packet map used to route all 49 evidence tasks to packet-level evidence files, verifier commands, reviewers, target gates, and redaction rules.
- Evidence intake checklist gate used to keep the 49-item external evidence source table structurally complete before owner evidence is reviewed.
- Pilot metrics runbook used before filling the metrics evidence file so PMF, conversion, organizer, attribution, and follow-up signals are not confused with mock or staff-only evidence.

## Raw Output Summary

### API container handoff gate

Exit code: 0

```text
> zhongcheng-wenshang-api@0.1.0 verify:container-handoff
> node scripts/verify-container-handoff.mjs

API container handoff status: API_CONTAINER_HANDOFF_READY
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-api-container-handoff-gate.md


```

### API trial compose gate

Exit code: 0

```text
> zhongcheng-wenshang-api@0.1.0 verify:trial-compose
> node scripts/verify-trial-compose.mjs

API trial compose status: API_TRIAL_COMPOSE_READY
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-api-trial-compose-gate.md


```

### API database handoff gate

Exit code: 0

```text
> zhongcheng-wenshang-api@0.1.0 verify:database-handoff
> node scripts/verify-database-handoff.mjs

Database handoff status: DATABASE_HANDOFF_READY
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-database-handoff-gate.md


```

### API contract collection gate

Exit code: 0

```text
> zhongcheng-wenshang-api@0.1.0 verify:api-contract
> node scripts/verify-api-contract-collection.mjs

API contract collection status: API_CONTRACT_COLLECTION_READY
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-api-contract-collection-gate.md


```

### WeChat login chain gate

Exit code: 0

```text
> zhongcheng-wenshang-api@0.1.0 verify:wechat-login-chain
> node scripts/verify-wechat-login-chain.mjs

WeChat login chain status: WECHAT_LOGIN_CHAIN_READY
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-wechat-login-chain-gate.md


```

### API observability handoff gate

Exit code: 0

```text
> zhongcheng-wenshang-api@0.1.0 verify:observability-handoff
> node scripts/verify-observability-handoff.mjs

API observability handoff status: API_OBSERVABILITY_HANDOFF_READY
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-api-observability-handoff-gate.md


```

### HTTP security headers gate

Exit code: 0

```text
> zhongcheng-wenshang-api@0.1.0 verify:http-security-headers
> node scripts/verify-http-security-headers.mjs

HTTP security headers status: HTTP_SECURITY_HEADERS_READY
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-http-security-headers-gate.md


```

### Trial config handoff gate

Exit code: 0

```text
> zhongcheng-wenshang-api@0.1.0 verify:trial-config-handoff
> node scripts/verify-trial-config-handoff.mjs

Trial config handoff status: TRIAL_CONFIG_HANDOFF_READY
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-trial-config-handoff-gate.md


```

### Trial env file gate

Exit code: 0

```text
> zhongcheng-wenshang-api@0.1.0 verify:trial-env-file
> node scripts/verify-trial-env-file.mjs

Trial env file status: TRIAL_ENV_FILE_TEMPLATE_READY
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-trial-env-file-gate.md


```

### Backup restore drill gate

Exit code: 0

```text
> zhongcheng-wenshang-api@0.1.0 verify:backup-restore-drill
> node scripts/verify-backup-restore-drill.mjs

Backup restore drill status: BACKUP_RESTORE_DRILL_PACK_READY
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-backup-restore-drill-gate.md


```

### Backup restore evidence pack gate

Exit code: 0

```text
> zhongcheng-wenshang-api@0.1.0 verify:backup-restore-evidence-pack
> node scripts/verify-backup-restore-evidence-pack.mjs

Backup restore evidence pack status: BACKUP_RESTORE_EVIDENCE_PACK_READY
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-backup-restore-evidence-pack-gate.md


```

### Migration rollback runbook gate

Exit code: 0

```text
> zhongcheng-wenshang-api@0.1.0 verify:migration-rollback-runbook
> node scripts/verify-migration-rollback-runbook.mjs

Migration rollback runbook status: MIGRATION_ROLLBACK_RUNBOOK_READY
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-migration-rollback-runbook-gate.md


```

### API backend environment gate

Exit code: 0

```text
> zhongcheng-wenshang-api@0.1.0 verify:trial-backend
> node scripts/verify-trial-backend.mjs

Trial backend status: TRIAL_BACKEND_NOT_READY
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-trial-backend-gate.md


```

### Remote API smoke gate

Exit code: 0

```text
> zhongcheng-wenshang-api@0.1.0 verify:trial-smoke
> node scripts/verify-trial-smoke.mjs

Trial API smoke status: TRIAL_API_SMOKE_NOT_READY
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-trial-api-smoke-gate.md


```

### Miniapp scaffold verification

Exit code: 0

```text
Miniapp scaffold verification passed: 8 pages checked.


```

### Miniapp API flow gate

Exit code: 0

```text
Miniapp API flow status: MINIAPP_API_FLOW_READY
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-miniapp-api-flow-gate.md


```

### Miniapp API contract alignment gate

Exit code: 0

```text
Miniapp API contract alignment status: MINIAPP_API_CONTRACT_ALIGNMENT_READY
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-miniapp-api-contract-alignment-gate.md


```

### Mock fallback boundary gate

Exit code: 0

```text
Mock fallback boundary status: MOCK_FALLBACK_BOUNDARY_READY
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-mock-fallback-boundary-gate.md


```

### Dev login boundary gate

Exit code: 0

```text
Dev login boundary status: DEV_LOGIN_BOUNDARY_READY
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-dev-login-boundary-gate.md


```

### Operations rehearsal gate

Exit code: 0

```text
Operations rehearsal status: OPERATIONS_REHEARSAL_READY
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-operations-rehearsal-gate.md


```

### Compliance copy guard

Exit code: 0

```text
Compliance copy guard status: COMPLIANCE_COPY_GUARD_READY
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-compliance-copy-gate.md


```

### External blocker dependency map

Exit code: 0

```text
External blocker dependency map: BLOCKER_DEPENDENCY_MAP_READY
Mapped blockers: 12
Ready blockers: 0/12
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-external-blocker-dependency-map-gate.md


```

### First event SOP pack gate

Exit code: 0

```text
First event SOP pack status: FIRST_EVENT_SOP_PACK_READY
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-first-event-sop-pack-gate.md


```

### Operations first-event runbook gate

Exit code: 0

```text
Operations first-event runbook status: OPERATIONS_FIRST_EVENT_RUNBOOK_READY
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-operations-first-event-runbook-gate.md


```

### Operations evidence sequence gate

Exit code: 0

```text
Operations evidence sequence status: OPERATIONS_EVIDENCE_SEQUENCE_READY
Sequence: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-operations-evidence-sequence.md
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-operations-evidence-sequence-gate.md


```

### Repository secret redaction guard

Exit code: 0

```text
Repository secret redaction status: REPOSITORY_SECRET_REDACTION_GUARD_READY
Scanned text files: 348
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-repository-secret-redaction-gate.md


```

### Pilot metrics evidence gate

Exit code: 0

```text
Pilot metrics evidence status: PILOT_METRICS_EVIDENCE_NOT_READY
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-pilot-metrics-evidence-gate.md


```

### Pilot metrics runbook gate

Exit code: 0

```text
Pilot metrics runbook status: PILOT_METRICS_RUNBOOK_READY
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-pilot-metrics-runbook-gate.md


```

### Data protection runbook gate

Exit code: 0

```text
Data protection runbook status: DATA_PROTECTION_RUNBOOK_READY
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-data-protection-runbook-gate.md


```

### WeChat platform runbook gate

Exit code: 0

```text
WeChat platform runbook status: WECHAT_PLATFORM_RUNBOOK_READY
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-wechat-platform-runbook-gate.md


```

### WeChat screenshot manifest gate

Exit code: 0

```text
WeChat screenshot manifest status: WECHAT_SCREENSHOT_MANIFEST_READY
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-wechat-screenshot-manifest-gate.md


```

### Legal/privacy wording pack gate

Exit code: 0

```text
Legal/privacy wording pack status: LEGAL_PRIVACY_WORDING_PACK_READY
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-legal-privacy-wording-pack-gate.md


```

### Legal/privacy sequence gate

Exit code: 0

```text
Legal/privacy sequence status: LEGAL_PRIVACY_SEQUENCE_READY
Sequence: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-legal-privacy-sequence.md
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-legal-privacy-sequence-gate.md


```

### Remote repository handoff runbook gate

Exit code: 0

```text
Remote repository handoff runbook status: REMOTE_REPOSITORY_HANDOFF_RUNBOOK_READY
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-remote-repository-handoff-runbook-gate.md


```

### Owner decision runbook gate

Exit code: 0

```text
Owner decision runbook status: OWNER_DECISION_RUNBOOK_READY
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-owner-decision-runbook-gate.md


```

### Business decision sequence gate

Exit code: 0

```text
Business decision sequence status: BUSINESS_DECISION_SEQUENCE_READY
Sequence: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-business-decision-sequence.md
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-business-decision-sequence-gate.md


```

### Technical deployment runbook gate

Exit code: 0

```text
Technical deployment runbook status: TECHNICAL_DEPLOYMENT_RUNBOOK_READY
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-technical-deployment-runbook-gate.md


```

### Technical evidence sequence gate

Exit code: 0

```text
Technical evidence sequence status: TECHNICAL_EVIDENCE_SEQUENCE_READY
Sequence: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-technical-evidence-sequence.md
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-technical-evidence-sequence-gate.md


```

### Accepted evidence template pack gate

Exit code: 0

```text
Accepted evidence template pack status: ACCEPTED_EVIDENCE_TEMPLATE_PACK_READY
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-accepted-evidence-template-pack-gate.md


```

### First pilot resource request gate

Exit code: 0

```text
First pilot resource request status: FIRST_PILOT_RESOURCE_REQUEST_READY
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-first-pilot-resource-request-gate.md


```

### Owner evidence workbench gate

Exit code: 0

```text
Owner evidence workbench status: OWNER_EVIDENCE_WORKBENCH_READY
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-owner-evidence-workbench-gate.md


```

### Owner evidence task board gate

Exit code: 0

```text
Owner evidence task board status: OWNER_EVIDENCE_TASK_BOARD_READY
Board: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-owner-evidence-task-board.md
JSON: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-owner-evidence-task-board.json
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-owner-evidence-task-board-gate.md


```

### Owner evidence packet map gate

Exit code: 0

```text
Owner evidence packet map status: OWNER_EVIDENCE_PACKET_MAP_READY
Map: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-owner-evidence-packet-map.md
JSON: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-owner-evidence-packet-map.json
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-owner-evidence-packet-map-gate.md


```

### Evidence intake checklist gate

Exit code: 0

```text
Evidence intake checklist status: EVIDENCE_INTAKE_CHECKLIST_READY
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-evidence-intake-checklist-gate.md


```

### Trial config template gate

Exit code: 0

```text
Trial config template status: TRIAL_CONFIG_TEMPLATE_READY
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-trial-config-template-gate.md


```

### Miniapp trial environment gate

Exit code: 0

```text
Trial environment status: TRIAL_ENVIRONMENT_NOT_READY
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-trial-environment-gate.md


```

### WeChat evidence gate

Exit code: 0

```text
WeChat evidence status: WECHAT_EVIDENCE_NOT_READY
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-wechat-evidence-gate.md


```

### WeChat platform evidence gate

Exit code: 0

```text
WeChat platform evidence status: WECHAT_PLATFORM_EVIDENCE_NOT_READY
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-wechat-platform-evidence-gate.md


```

### Data protection evidence gate

Exit code: 0

```text
Data protection evidence status: DATA_PROTECTION_EVIDENCE_NOT_READY
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-data-protection-evidence-gate.md


```

### Evidence intake status

Exit code: 0

```text
Evidence intake status: INTAKE_EVIDENCE_MISSING
Missing items: 49
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-evidence-intake-status-report.md


```

### Business decision gate

Exit code: 0

```text
Business decision status: BUSINESS_DECISION_NOT_READY
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-business-decision-gate.md


```

### Technical deployment evidence gate

Exit code: 0

```text
Technical deployment evidence status: TECHNICAL_DEPLOYMENT_EVIDENCE_NOT_READY
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-technical-deployment-evidence-gate.md


```

### Operations first-event gate

Exit code: 0

```text
Operations first-event status: OPERATIONS_FIRST_EVENT_NOT_READY
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-operations-first-event-gate.md


```

### Legal/privacy sign-off gate

Exit code: 0

```text
Legal/privacy sign-off status: LEGAL_PRIVACY_SIGNOFF_NOT_READY
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-legal-privacy-signoff-gate.md


```

### Source control readiness gate

Exit code: 0

```text
Source control readiness status: SOURCE_CONTROL_NOT_READY
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-source-control-readiness-gate.md


```

### Technical go-live handoff gate

Exit code: 0

```text
Technical go-live handoff status: GO_LIVE_HANDOFF_PACK_READY
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-technical-go-live-handoff-gate.md


```

### Release review packet gate

Exit code: 0

```text
Release review packet status: RELEASE_REVIEW_PACKET_READY
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-release-review-packet-gate.md


```

### Release provenance report

Exit code: 0

```text
Release provenance status: RELEASE_PROVENANCE_RECORDED
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-release-provenance-report.md


```

### Handoff artifact manifest gate

Exit code: 0

```text
Handoff artifact manifest status: HANDOFF_MANIFEST_READY
Manifest: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-handoff-artifact-manifest.json
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-handoff-artifact-manifest-gate.md


```

### Current status dashboard

Exit code: 0

```text
Project dashboard status: NOT_READY_FOR_REAL_PILOT
Missing intake items: 49
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-current-status-dashboard.md


```

### Final trial readiness audit

Exit code: 0

```text
Trial readiness status: NOT_READY_FOR_REAL_PILOT
Report: C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\outputs\zhongcheng-wenshang-trial-readiness-gate.md


```

