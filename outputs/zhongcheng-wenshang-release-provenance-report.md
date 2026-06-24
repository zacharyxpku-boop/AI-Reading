# Zhongcheng Wenshang Release Provenance Report

Generated at: 2026-06-24T04:12:17.669Z

Conclusion: RELEASE_PROVENANCE_INCOMPLETE

This report records which local source and handoff artifacts were present when the readiness reports were generated. It does not prove deployment, WeChat approval, real backend availability, database state, or legal sign-off.

## Git Provenance

- Git root: C:/Users/86136/Documents/Codex/2026-06-23/ai-ai
- Branch: main
- Commit: f008904828dc5d64c9b38a91d25debdbc22d5a06
- Dirty status: DIRTY

## Provenance Checks

| ID | Check | Status | Evidence |
|---|---|---|---|
| git-root | Git repository root is available | PASS | C:/Users/86136/Documents/Codex/2026-06-23/ai-ai |
| git-commit | Commit hash is available | PASS | f008904828dc5d64c9b38a91d25debdbc22d5a06 |
| clean-working-tree | Working tree is clean when provenance is recorded | FAIL | M outputs/zhongcheng-wenshang-api-container-handoff-gate.md
 M outputs/zhongcheng-wenshang-api-contract-collection-gate.md
 M outputs/zhongcheng-wenshang-api-observability-handoff-gate.md
 M outputs/zhongcheng-wenshang-backup-restore-drill-gate.md
 M outputs/zhongcheng-wenshang-business-decision-gate.md
 M outputs/zhongcheng-wenshang-ci-readiness-gate.md
 M outputs/zhongcheng-wenshang-compliance-copy-gate.md
 M outputs/zhongcheng-wenshang-current-status-dashboard.md
 M outputs/zhongcheng-wenshang-data-protection-evidence-gate.md
 M outputs/zhongcheng-wenshang-data-protection-runbook-gate.md
 M outputs/zhongcheng-wenshang-database-handoff-gate.md
 M outputs/zhongcheng-wenshang-dev-login-boundary-gate.md
 M outputs/zhongcheng-wenshang-evidence-intake-status-report.md
 M outputs/zhongcheng-wenshang-external-blocker-dependency-map-gate.md
 M outputs/zhongcheng-wenshang-first-event-sop-pack-gate.md
 M outputs/zhongcheng-wenshang-handoff-artifact-manifest-gate.md
 M outputs/zhongcheng-wenshang-handoff-artifact-manifest.json
 M outputs/zhongcheng-wenshang-http-security-headers-gate.md
 M outputs/zhongcheng-wenshang-legal-privacy-signoff-gate.md
 M outputs/zhongcheng-wenshang-legal-privacy-wording-pack-gate.md
 M outputs/zhongcheng-wenshang-miniapp-api-contract-alignment-gate.md
 M outputs/zhongcheng-wenshang-mock-fallback-boundary-gate.md
 M outputs/zhongcheng-wenshang-operations-first-event-gate.md
 M outputs/zhongcheng-wenshang-operations-rehearsal-gate.md
 M outputs/zhongcheng-wenshang-pilot-metrics-evidence-gate.md
 M outputs/zhongcheng-wenshang-release-provenance-report.md
 M outputs/zhongcheng-wenshang-remote-repository-evidence-gate.md
 M outputs/zhongcheng-wenshang-remote-repository-handoff-runbook-gate.md
 M outputs/zhongcheng-wenshang-repository-secret-redaction-gate.md
 M outputs/zhongcheng-wenshang-source-control-readiness-gate.md
 M outputs/zhongcheng-wenshang-technical-deployment-evidence-gate.md
 M outputs/zhongcheng-wenshang-technical-go-live-handoff-gate.md
 M outputs/zhongcheng-wenshang-trial-api-smoke-gate.md
 M outputs/zhongcheng-wenshang-trial-backend-gate.md
 M outputs/zhongcheng-wenshang-trial-config-handoff-gate.md
 M outputs/zhongcheng-wenshang-trial-config-template-gate.md
 M outputs/zhongcheng-wenshang-trial-environment-gate.md
 M outputs/zhongcheng-wenshang-trial-readiness-gate.md
 M outputs/zhongcheng-wenshang-unified-trial-gate-report.md
 M outputs/zhongcheng-wenshang-wechat-evidence-gate.md
 M outputs/zhongcheng-wenshang-wechat-login-chain-gate.md
 M outputs/zhongcheng-wenshang-wechat-platform-evidence-gate.md
 M outputs/zhongcheng-wenshang-wechat-platform-runbook-gate.md
 M work/zhongcheng-wenshang-miniapp/scripts/release-provenance-report.mjs
 M work/zhongcheng-wenshang-miniapp/scripts/trial-readiness-audit.mjs
 M work/zhongcheng-wenshang-miniapp/scripts/verify-miniapp.mjs |
| tracked-handoff-files | Tracked handoff files exist | PASS | All tracked handoff files exist. |

## Gate Snapshot

| Gate | Status | Evidence |
|---|---|---|
| Final readiness | NOT_READY_FOR_REAL_PILOT | outputs/zhongcheng-wenshang-trial-readiness-gate.md |
| Unified trial gate | NOT_READY_FOR_REAL_PILOT | outputs/zhongcheng-wenshang-unified-trial-gate-report.md |
| API container handoff | API_CONTAINER_HANDOFF_READY | outputs/zhongcheng-wenshang-api-container-handoff-gate.md |
| Trial config template | TRIAL_CONFIG_TEMPLATE_READY | outputs/zhongcheng-wenshang-trial-config-template-gate.md |
| API backend environment | TRIAL_BACKEND_NOT_READY | outputs/zhongcheng-wenshang-trial-backend-gate.md |
| Remote API smoke | TRIAL_API_SMOKE_NOT_READY | outputs/zhongcheng-wenshang-trial-api-smoke-gate.md |
| Miniapp trial environment | TRIAL_ENVIRONMENT_NOT_READY | outputs/zhongcheng-wenshang-trial-environment-gate.md |
| WeChat evidence | WECHAT_EVIDENCE_NOT_READY | outputs/zhongcheng-wenshang-wechat-evidence-gate.md |
| Evidence intake | INTAKE_EVIDENCE_MISSING | outputs/zhongcheng-wenshang-evidence-intake-status-report.md |

## Tracked Handoff Files

| Artifact | Exists | Bytes | Modified At | Path |
|---|---|---:|---|---|
| API package manifest | YES | 2586 | 2026-06-24T03:11:18.243Z | work/zhongcheng-wenshang-api/package.json |
| API lockfile | YES | 5708 | 2026-06-23T18:15:02.134Z | work/zhongcheng-wenshang-api/package-lock.json |
| API Dockerfile | YES | 670 | 2026-06-23T21:21:04.589Z | work/zhongcheng-wenshang-api/Dockerfile |
| API trial env example | YES | 1211 | 2026-06-23T21:17:18.563Z | work/zhongcheng-wenshang-api/.env.trial.example |
| API trial deployment handoff | YES | 8960 | 2026-06-24T03:06:07.301Z | work/zhongcheng-wenshang-api/docs/trial-deployment-handoff.md |
| API container deployment handoff | YES | 2890 | 2026-06-24T03:06:07.301Z | work/zhongcheng-wenshang-api/docs/container-deployment.md |
| Miniapp project config | YES | 549 | 2026-06-23T17:54:44.172Z | work/zhongcheng-wenshang-miniapp/project.config.json |
| Miniapp env config | YES | 580 | 2026-06-24T02:36:52.991Z | work/zhongcheng-wenshang-miniapp/config/env.js |
| Miniapp trial config doc | YES | 2902 | 2026-06-24T02:36:52.993Z | work/zhongcheng-wenshang-miniapp/docs/trial-environment-config.md |
| Miniapp WeChat runbook | YES | 10645 | 2026-06-24T03:37:31.821Z | work/zhongcheng-wenshang-miniapp/docs/wechat-devtools-trial-runbook.md |
| Release review packet | YES | 26968 | 2026-06-24T02:13:11.505Z | outputs/zhongcheng-wenshang-release-review-packet-index.md |

## Release Claim Boundary

- `RELEASE_PROVENANCE_RECORDED` means this report found git version evidence and the named handoff files.
- `RELEASE_PROVENANCE_RECORDED` also requires a clean working tree at the moment this report is generated.
- `RELEASE_PROVENANCE_RECORDED` still does not mean pilot-ready or production-ready.
- If git root, commit, clean working tree, or tracked handoff files are missing, this workspace cannot produce formal version provenance yet.
- The final product label must remain `NOT_READY_FOR_REAL_PILOT` until the final readiness gate says `READY_FOR_CONTROLLED_WECHAT_TRIAL` with real external evidence.

## Next Required Provenance Evidence

- Put the API and miniapp work into a real repository or approved source-control project.
- Record branch, commit hash, build artifact digest, image digest, deployment URL, migration version, and WeChat upload version.
- Re-run `node .\scripts\release-provenance-report.mjs` after source control and deployment evidence exist.

