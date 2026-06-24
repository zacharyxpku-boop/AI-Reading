# Zhongcheng Wenshang Source Control Readiness Gate

Generated at: 2026-06-24T07:23:51.369Z

Conclusion: SOURCE_CONTROL_NOT_READY

This gate protects technical handoff provenance. A local generated folder is not enough for a real pilot handoff unless the miniapp and API are committed, clean, and available from a shareable remote repository.

## Checks

| ID | Check | Status | Evidence |
|---|---|---|---|
| git-root | Git repository root exists | PASS | Git root: C:/Users/86136/Documents/Codex/2026-06-23/ai-ai |
| commit | Release commit exists | PASS | HEAD: 34c9d4305ee530f8662cca4ddc569b4aff2f12a1 |
| branch | Named branch exists | PASS | Branch: main |
| clean-working-tree | Handoff source tree is clean outside regenerated gate outputs | FAIL | Uncommitted or untracked non-output changes exist, or git status failed: .github/workflows/trial-readiness.yml, scripts/verify.ps1, work/zhongcheng-wenshang-miniapp/scripts/handoff-artifact-manifest.mjs, work/zhongcheng-wenshang-miniapp/scripts/project-status-dashboard.mjs, work/zhongcheng-wenshang-miniapp/scripts/release-provenance-report.mjs, work/zhongcheng-wenshang-miniapp/scripts/run-trial-gates.mjs, work/zhongcheng-wenshang-miniapp/scripts/trial-readiness-audit.mjs, work/zhongcheng-wenshang-miniapp/scripts/verify-ci-readiness.mjs, work/zhongcheng-wenshang-miniapp/scripts/verify-miniapp.mjs, work/zhongcheng-wenshang-miniapp/scripts/verify-release-review-packet.mjs, work/zhongcheng-wenshang-miniapp/scripts/verify-owner-evidence-packet-map.mjs |
| generated-outputs-committed | Regenerated gate outputs are committed for handoff | FAIL | Regenerated output reports are dirty and must be committed before handoff: outputs/zhongcheng-wenshang-accepted-evidence-template-pack-gate.md, outputs/zhongcheng-wenshang-api-container-handoff-gate.md, outputs/zhongcheng-wenshang-api-contract-collection-gate.md, outputs/zhongcheng-wenshang-api-observability-handoff-gate.md, outputs/zhongcheng-wenshang-api-trial-compose-gate.md, outputs/zhongcheng-wenshang-backup-restore-drill-gate.md, outputs/zhongcheng-wenshang-backup-restore-evidence-pack-gate.md, outputs/zhongcheng-wenshang-business-decision-gate.md, outputs/zhongcheng-wenshang-business-decision-sequence-gate.md, outputs/zhongcheng-wenshang-ci-readiness-gate.md, outputs/zhongcheng-wenshang-compliance-copy-gate.md, outputs/zhongcheng-wenshang-current-status-dashboard.md, outputs/zhongcheng-wenshang-data-protection-evidence-gate.md, outputs/zhongcheng-wenshang-data-protection-runbook-gate.md, outputs/zhongcheng-wenshang-database-handoff-gate.md, outputs/zhongcheng-wenshang-dev-login-boundary-gate.md, outputs/zhongcheng-wenshang-evidence-intake-checklist-gate.md, outputs/zhongcheng-wenshang-evidence-intake-status-report.md, outputs/zhongcheng-wenshang-external-blocker-dependency-map-gate.md, outputs/zhongcheng-wenshang-first-event-sop-pack-gate.md, outputs/zhongcheng-wenshang-first-pilot-resource-request-gate.md, outputs/zhongcheng-wenshang-handoff-artifact-manifest-gate.md, outputs/zhongcheng-wenshang-handoff-artifact-manifest.json, outputs/zhongcheng-wenshang-http-security-headers-gate.md, outputs/zhongcheng-wenshang-legal-privacy-sequence-gate.md, outputs/zhongcheng-wenshang-legal-privacy-signoff-gate.md, outputs/zhongcheng-wenshang-legal-privacy-wording-pack-gate.md, outputs/zhongcheng-wenshang-migration-rollback-runbook-gate.md, outputs/zhongcheng-wenshang-miniapp-api-contract-alignment-gate.md, outputs/zhongcheng-wenshang-mock-fallback-boundary-gate.md, outputs/zhongcheng-wenshang-operations-evidence-sequence-gate.md, outputs/zhongcheng-wenshang-operations-first-event-gate.md, outputs/zhongcheng-wenshang-operations-first-event-runbook-gate.md, outputs/zhongcheng-wenshang-operations-rehearsal-gate.md, outputs/zhongcheng-wenshang-owner-decision-runbook-gate.md, outputs/zhongcheng-wenshang-owner-evidence-task-board-gate.md, outputs/zhongcheng-wenshang-owner-evidence-workbench-gate.md, outputs/zhongcheng-wenshang-pilot-metrics-evidence-gate.md, outputs/zhongcheng-wenshang-pilot-metrics-runbook-gate.md, outputs/zhongcheng-wenshang-release-provenance-report.md, outputs/zhongcheng-wenshang-release-review-packet-gate.md, outputs/zhongcheng-wenshang-release-review-packet-index.md, outputs/zhongcheng-wenshang-remote-repository-evidence-gate.md, outputs/zhongcheng-wenshang-remote-repository-handoff-runbook-gate.md, outputs/zhongcheng-wenshang-repository-secret-redaction-gate.md, outputs/zhongcheng-wenshang-source-control-readiness-gate.md, outputs/zhongcheng-wenshang-technical-deployment-evidence-gate.md, outputs/zhongcheng-wenshang-technical-deployment-runbook-gate.md, outputs/zhongcheng-wenshang-technical-evidence-sequence-gate.md, outputs/zhongcheng-wenshang-technical-go-live-handoff-gate.md, outputs/zhongcheng-wenshang-trial-api-smoke-gate.md, outputs/zhongcheng-wenshang-trial-backend-gate.md, outputs/zhongcheng-wenshang-trial-config-handoff-gate.md, outputs/zhongcheng-wenshang-trial-config-template-gate.md, outputs/zhongcheng-wenshang-trial-env-file-gate.md, outputs/zhongcheng-wenshang-trial-environment-gate.md, outputs/zhongcheng-wenshang-trial-readiness-gate.md, outputs/zhongcheng-wenshang-unified-trial-gate-report.md, outputs/zhongcheng-wenshang-wechat-evidence-gate.md, outputs/zhongcheng-wenshang-wechat-login-chain-gate.md, outputs/zhongcheng-wenshang-wechat-platform-evidence-gate.md, outputs/zhongcheng-wenshang-wechat-platform-runbook-gate.md, outputs/zhongcheng-wenshang-wechat-screenshot-manifest-gate.md, outputs/zhongcheng-wenshang-owner-evidence-packet-map-gate.md, outputs/zhongcheng-wenshang-owner-evidence-packet-map.json, outputs/zhongcheng-wenshang-owner-evidence-packet-map.md |
| origin-remote | Origin remote exists | FAIL | No remote origin URL is configured. |
| origin-remote-url | Origin remote is a shareable URL | FAIL | origin remote is missing or does not look like a shareable remote URL. |
| miniapp-tracked | Miniapp handoff files are tracked | PASS | Miniapp app.json is tracked by git. |
| api-tracked | API handoff files are tracked | PASS | API package.json is tracked by git. |

## Required Before Technical Team Handoff

- Create or use the real project repository approved by the business owner.
- Commit the API scaffold, miniapp scaffold, scripts, docs, and gate outputs that are intended for handoff.
- Configure a shareable remote origin that the technical team can access.
- Keep source files clean at the handoff commit.
- Commit regenerated gate outputs before final handoff; dirty reports are not shareable handoff evidence.
- This gate uses `git status --short` and treats both non-output source changes and uncommitted generated outputs as handoff blockers.
- Rerun `node .\scripts\verify-source-control-readiness.mjs --enforce` and `node .\scripts\release-provenance-report.mjs`.

## Boundary

Do not claim release provenance is complete while this gate is `SOURCE_CONTROL_NOT_READY`.

