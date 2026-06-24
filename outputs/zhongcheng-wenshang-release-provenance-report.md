# Zhongcheng Wenshang Release Provenance Report

Generated at: 2026-06-24T07:23:52.022Z

Conclusion: RELEASE_PROVENANCE_INCOMPLETE

This report records which local source and handoff artifacts were present when the readiness reports were generated. It does not prove deployment, WeChat approval, real backend availability, database state, or legal sign-off.

## Git Provenance

- Git root: C:/Users/86136/Documents/Codex/2026-06-23/ai-ai
- Branch: main
- Commit: 34c9d4305ee530f8662cca4ddc569b4aff2f12a1
- Dirty status: DIRTY
- Dirty non-output source paths: 11
- Dirty generated output reports: 66

## Provenance Checks

| ID | Check | Status | Evidence |
|---|---|---|---|
| git-root | Git repository root is available | PASS | C:/Users/86136/Documents/Codex/2026-06-23/ai-ai |
| git-commit | Commit hash is available | PASS | 34c9d4305ee530f8662cca4ddc569b4aff2f12a1 |
| clean-source-tree | Source tree is clean outside regenerated output reports | FAIL | Non-output source changes exist: .github/workflows/trial-readiness.yml, scripts/verify.ps1, work/zhongcheng-wenshang-miniapp/scripts/handoff-artifact-manifest.mjs, work/zhongcheng-wenshang-miniapp/scripts/project-status-dashboard.mjs, work/zhongcheng-wenshang-miniapp/scripts/release-provenance-report.mjs, work/zhongcheng-wenshang-miniapp/scripts/run-trial-gates.mjs, work/zhongcheng-wenshang-miniapp/scripts/trial-readiness-audit.mjs, work/zhongcheng-wenshang-miniapp/scripts/verify-ci-readiness.mjs, work/zhongcheng-wenshang-miniapp/scripts/verify-miniapp.mjs, work/zhongcheng-wenshang-miniapp/scripts/verify-release-review-packet.mjs, work/zhongcheng-wenshang-miniapp/scripts/verify-owner-evidence-packet-map.mjs |
| generated-output-state | Regenerated output reports are tracked by source-control readiness | PASS | Dirty generated reports must still be committed before handoff: outputs/zhongcheng-wenshang-accepted-evidence-template-pack-gate.md, outputs/zhongcheng-wenshang-api-container-handoff-gate.md, outputs/zhongcheng-wenshang-api-contract-collection-gate.md, outputs/zhongcheng-wenshang-api-observability-handoff-gate.md, outputs/zhongcheng-wenshang-api-trial-compose-gate.md, outputs/zhongcheng-wenshang-backup-restore-drill-gate.md, outputs/zhongcheng-wenshang-backup-restore-evidence-pack-gate.md, outputs/zhongcheng-wenshang-business-decision-gate.md, outputs/zhongcheng-wenshang-business-decision-sequence-gate.md, outputs/zhongcheng-wenshang-ci-readiness-gate.md, outputs/zhongcheng-wenshang-compliance-copy-gate.md, outputs/zhongcheng-wenshang-current-status-dashboard.md, outputs/zhongcheng-wenshang-data-protection-evidence-gate.md, outputs/zhongcheng-wenshang-data-protection-runbook-gate.md, outputs/zhongcheng-wenshang-database-handoff-gate.md, outputs/zhongcheng-wenshang-dev-login-boundary-gate.md, outputs/zhongcheng-wenshang-evidence-intake-checklist-gate.md, outputs/zhongcheng-wenshang-evidence-intake-status-report.md, outputs/zhongcheng-wenshang-external-blocker-dependency-map-gate.md, outputs/zhongcheng-wenshang-first-event-sop-pack-gate.md, outputs/zhongcheng-wenshang-first-pilot-resource-request-gate.md, outputs/zhongcheng-wenshang-handoff-artifact-manifest-gate.md, outputs/zhongcheng-wenshang-handoff-artifact-manifest.json, outputs/zhongcheng-wenshang-http-security-headers-gate.md, outputs/zhongcheng-wenshang-legal-privacy-sequence-gate.md, outputs/zhongcheng-wenshang-legal-privacy-signoff-gate.md, outputs/zhongcheng-wenshang-legal-privacy-wording-pack-gate.md, outputs/zhongcheng-wenshang-migration-rollback-runbook-gate.md, outputs/zhongcheng-wenshang-miniapp-api-contract-alignment-gate.md, outputs/zhongcheng-wenshang-mock-fallback-boundary-gate.md, outputs/zhongcheng-wenshang-operations-evidence-sequence-gate.md, outputs/zhongcheng-wenshang-operations-first-event-gate.md, outputs/zhongcheng-wenshang-operations-first-event-runbook-gate.md, outputs/zhongcheng-wenshang-operations-rehearsal-gate.md, outputs/zhongcheng-wenshang-owner-decision-runbook-gate.md, outputs/zhongcheng-wenshang-owner-evidence-task-board-gate.md, outputs/zhongcheng-wenshang-owner-evidence-workbench-gate.md, outputs/zhongcheng-wenshang-pilot-metrics-evidence-gate.md, outputs/zhongcheng-wenshang-pilot-metrics-runbook-gate.md, outputs/zhongcheng-wenshang-release-provenance-report.md, outputs/zhongcheng-wenshang-release-review-packet-gate.md, outputs/zhongcheng-wenshang-release-review-packet-index.md, outputs/zhongcheng-wenshang-remote-repository-evidence-gate.md, outputs/zhongcheng-wenshang-remote-repository-handoff-runbook-gate.md, outputs/zhongcheng-wenshang-repository-secret-redaction-gate.md, outputs/zhongcheng-wenshang-source-control-readiness-gate.md, outputs/zhongcheng-wenshang-technical-deployment-evidence-gate.md, outputs/zhongcheng-wenshang-technical-deployment-runbook-gate.md, outputs/zhongcheng-wenshang-technical-evidence-sequence-gate.md, outputs/zhongcheng-wenshang-technical-go-live-handoff-gate.md, outputs/zhongcheng-wenshang-trial-api-smoke-gate.md, outputs/zhongcheng-wenshang-trial-backend-gate.md, outputs/zhongcheng-wenshang-trial-config-handoff-gate.md, outputs/zhongcheng-wenshang-trial-config-template-gate.md, outputs/zhongcheng-wenshang-trial-env-file-gate.md, outputs/zhongcheng-wenshang-trial-environment-gate.md, outputs/zhongcheng-wenshang-trial-readiness-gate.md, outputs/zhongcheng-wenshang-unified-trial-gate-report.md, outputs/zhongcheng-wenshang-wechat-evidence-gate.md, outputs/zhongcheng-wenshang-wechat-login-chain-gate.md, outputs/zhongcheng-wenshang-wechat-platform-evidence-gate.md, outputs/zhongcheng-wenshang-wechat-platform-runbook-gate.md, outputs/zhongcheng-wenshang-wechat-screenshot-manifest-gate.md, outputs/zhongcheng-wenshang-owner-evidence-packet-map-gate.md, outputs/zhongcheng-wenshang-owner-evidence-packet-map.json, outputs/zhongcheng-wenshang-owner-evidence-packet-map.md |
| tracked-handoff-files | Tracked handoff files exist | PASS | All tracked handoff files exist. |

## Gate Snapshot

| Gate | Status | Evidence |
|---|---|---|
| Final readiness | NOT_READY_FOR_REAL_PILOT | outputs/zhongcheng-wenshang-trial-readiness-gate.md |
| Unified trial gate | NOT_READY_FOR_REAL_PILOT | outputs/zhongcheng-wenshang-unified-trial-gate-report.md |
| API container handoff | API_CONTAINER_HANDOFF_READY | outputs/zhongcheng-wenshang-api-container-handoff-gate.md |
| Trial config template | TRIAL_CONFIG_TEMPLATE_READY | outputs/zhongcheng-wenshang-trial-config-template-gate.md |
| Trial env file preflight | TRIAL_ENV_FILE_TEMPLATE_READY | outputs/zhongcheng-wenshang-trial-env-file-gate.md |
| Backup restore evidence pack | BACKUP_RESTORE_EVIDENCE_PACK_READY | outputs/zhongcheng-wenshang-backup-restore-evidence-pack-gate.md |
| Migration rollback runbook | MIGRATION_ROLLBACK_RUNBOOK_READY | outputs/zhongcheng-wenshang-migration-rollback-runbook-gate.md |
| Release review packet | RELEASE_REVIEW_PACKET_READY | outputs/zhongcheng-wenshang-release-review-packet-gate.md |
| API backend environment | TRIAL_BACKEND_NOT_READY | outputs/zhongcheng-wenshang-trial-backend-gate.md |
| Remote API smoke | TRIAL_API_SMOKE_NOT_READY | outputs/zhongcheng-wenshang-trial-api-smoke-gate.md |
| Miniapp trial environment | TRIAL_ENVIRONMENT_NOT_READY | outputs/zhongcheng-wenshang-trial-environment-gate.md |
| WeChat evidence | WECHAT_EVIDENCE_NOT_READY | outputs/zhongcheng-wenshang-wechat-evidence-gate.md |
| WeChat screenshot manifest | WECHAT_SCREENSHOT_MANIFEST_READY | outputs/zhongcheng-wenshang-wechat-screenshot-manifest-gate.md |
| Operations evidence sequence | OPERATIONS_EVIDENCE_SEQUENCE_READY | outputs/zhongcheng-wenshang-operations-evidence-sequence-gate.md |
| Legal/privacy sequence | LEGAL_PRIVACY_SEQUENCE_READY | outputs/zhongcheng-wenshang-legal-privacy-sequence-gate.md |
| Owner evidence task board | OWNER_EVIDENCE_TASK_BOARD_READY | outputs/zhongcheng-wenshang-owner-evidence-task-board-gate.md |
| Owner evidence packet map | OWNER_EVIDENCE_PACKET_MAP_READY | outputs/zhongcheng-wenshang-owner-evidence-packet-map-gate.md |
| Business decision sequence | BUSINESS_DECISION_SEQUENCE_READY | outputs/zhongcheng-wenshang-business-decision-sequence-gate.md |
| Technical evidence sequence | TECHNICAL_EVIDENCE_SEQUENCE_READY | outputs/zhongcheng-wenshang-technical-evidence-sequence-gate.md |
| Evidence intake checklist | EVIDENCE_INTAKE_CHECKLIST_READY | outputs/zhongcheng-wenshang-evidence-intake-checklist-gate.md |
| Evidence intake | INTAKE_EVIDENCE_MISSING | outputs/zhongcheng-wenshang-evidence-intake-status-report.md |

## Tracked Handoff Files

| Artifact | Exists | Bytes | Modified At | Path |
|---|---|---:|---|---|
| API package manifest | YES | 3519 | 2026-06-24T06:14:59.109Z | work/zhongcheng-wenshang-api/package.json |
| API lockfile | YES | 5708 | 2026-06-23T18:15:02.134Z | work/zhongcheng-wenshang-api/package-lock.json |
| API Dockerfile | YES | 670 | 2026-06-23T21:21:04.589Z | work/zhongcheng-wenshang-api/Dockerfile |
| API trial env example | YES | 1211 | 2026-06-23T21:17:18.563Z | work/zhongcheng-wenshang-api/.env.trial.example |
| API trial env preflight verifier | YES | 8735 | 2026-06-24T05:27:25.047Z | work/zhongcheng-wenshang-api/scripts/verify-trial-env-file.mjs |
| API backup restore evidence pack verifier | YES | 6920 | 2026-06-24T06:14:07.623Z | work/zhongcheng-wenshang-api/scripts/verify-backup-restore-evidence-pack.mjs |
| API migration rollback runbook | YES | 7666 | 2026-06-24T06:04:54.555Z | work/zhongcheng-wenshang-api/docs/migration-rollback-runbook.md |
| API migration rollback verifier | YES | 5705 | 2026-06-24T06:04:54.556Z | work/zhongcheng-wenshang-api/scripts/verify-migration-rollback-runbook.mjs |
| API trial deployment handoff | YES | 11102 | 2026-06-24T06:05:38.174Z | work/zhongcheng-wenshang-api/docs/trial-deployment-handoff.md |
| API container deployment handoff | YES | 3717 | 2026-06-24T05:20:00.871Z | work/zhongcheng-wenshang-api/docs/container-deployment.md |
| Miniapp project config | YES | 549 | 2026-06-23T17:54:44.172Z | work/zhongcheng-wenshang-miniapp/project.config.json |
| Miniapp env config | YES | 580 | 2026-06-24T02:36:52.991Z | work/zhongcheng-wenshang-miniapp/config/env.js |
| Miniapp trial config doc | YES | 2902 | 2026-06-24T02:36:52.993Z | work/zhongcheng-wenshang-miniapp/docs/trial-environment-config.md |
| Miniapp WeChat runbook | YES | 11070 | 2026-06-24T06:23:29.229Z | work/zhongcheng-wenshang-miniapp/docs/wechat-devtools-trial-runbook.md |
| Miniapp WeChat screenshot manifest verifier | YES | 5430 | 2026-06-24T06:23:11.880Z | work/zhongcheng-wenshang-miniapp/scripts/verify-wechat-screenshot-manifest.mjs |
| Operations evidence sequence verifier | YES | 9696 | 2026-06-24T07:08:44.416Z | work/zhongcheng-wenshang-miniapp/scripts/verify-operations-evidence-sequence.mjs |
| Operations evidence sequence | YES | 4703 | 2026-06-24T07:23:47.974Z | outputs/zhongcheng-wenshang-operations-evidence-sequence.md |
| Legal/privacy sequence verifier | YES | 9427 | 2026-06-24T07:00:23.487Z | work/zhongcheng-wenshang-miniapp/scripts/verify-legal-privacy-sequence.mjs |
| Legal/privacy sequence | YES | 4746 | 2026-06-24T07:23:48.751Z | outputs/zhongcheng-wenshang-legal-privacy-sequence.md |
| Owner evidence task board verifier | YES | 12547 | 2026-06-24T06:34:29.164Z | work/zhongcheng-wenshang-miniapp/scripts/verify-owner-evidence-task-board.mjs |
| Owner evidence task board | YES | 15698 | 2026-06-24T07:23:49.574Z | outputs/zhongcheng-wenshang-owner-evidence-task-board.md |
| Owner evidence task board JSON | YES | 26742 | 2026-06-24T07:23:49.575Z | outputs/zhongcheng-wenshang-owner-evidence-task-board.json |
| Owner evidence packet map verifier | YES | 14864 | 2026-06-24T07:17:59.117Z | work/zhongcheng-wenshang-miniapp/scripts/verify-owner-evidence-packet-map.mjs |
| Owner evidence packet map | YES | 25006 | 2026-06-24T07:23:49.670Z | outputs/zhongcheng-wenshang-owner-evidence-packet-map.md |
| Owner evidence packet map JSON | YES | 47203 | 2026-06-24T07:23:49.672Z | outputs/zhongcheng-wenshang-owner-evidence-packet-map.json |
| Business decision sequence verifier | YES | 9044 | 2026-06-24T06:51:58.391Z | work/zhongcheng-wenshang-miniapp/scripts/verify-business-decision-sequence.mjs |
| Business decision sequence | YES | 3911 | 2026-06-24T07:23:49.021Z | outputs/zhongcheng-wenshang-business-decision-sequence.md |
| Technical evidence sequence verifier | YES | 10696 | 2026-06-24T06:43:15.942Z | work/zhongcheng-wenshang-miniapp/scripts/verify-technical-evidence-sequence.mjs |
| Technical evidence sequence | YES | 9113 | 2026-06-24T07:23:49.200Z | outputs/zhongcheng-wenshang-technical-evidence-sequence.md |
| Evidence intake checklist verifier | YES | 10262 | 2026-06-24T05:48:50.699Z | work/zhongcheng-wenshang-miniapp/scripts/verify-evidence-intake-checklist.mjs |
| Release review packet verifier | YES | 8208 | 2026-06-24T07:21:09.687Z | work/zhongcheng-wenshang-miniapp/scripts/verify-release-review-packet.mjs |
| Release review packet | YES | 37409 | 2026-06-24T07:21:44.575Z | outputs/zhongcheng-wenshang-release-review-packet-index.md |

## Release Claim Boundary

- `RELEASE_PROVENANCE_RECORDED` means this report found git version evidence and the named handoff files.
- `RELEASE_PROVENANCE_RECORDED` requires the source tree to be clean outside regenerated `outputs/` reports at the moment this report is generated.
- Dirty generated output reports are still handoff blockers through `outputs/zhongcheng-wenshang-source-control-readiness-gate.md` until they are committed.
- `RELEASE_PROVENANCE_RECORDED` still does not mean pilot-ready or production-ready.
- If git root, commit, clean source tree, or tracked handoff files are missing, this workspace cannot produce formal version provenance yet.
- The final product label must remain `NOT_READY_FOR_REAL_PILOT` until the final readiness gate says `READY_FOR_CONTROLLED_WECHAT_TRIAL` with real external evidence.

## Next Required Provenance Evidence

- Put the API and miniapp work into a real repository or approved source-control project.
- Record branch, commit hash, build artifact digest, image digest, deployment URL, migration version, and WeChat upload version.
- Re-run `node .\scripts\release-provenance-report.mjs` after source control and deployment evidence exist.

