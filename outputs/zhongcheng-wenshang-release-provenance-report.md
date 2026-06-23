# Zhongcheng Wenshang Release Provenance Report

Generated at: 2026-06-23T22:49:20.374Z

Conclusion: RELEASE_PROVENANCE_RECORDED

This report records which local source and handoff artifacts were present when the readiness reports were generated. It does not prove deployment, WeChat approval, real backend availability, database state, or legal sign-off.

## Git Provenance

- Git root: C:/Users/86136/Documents/Codex/2026-06-23/ai-ai
- Branch: main
- Commit: 6445b39aeb452ed7ad9386298ff389c481a6a188
- Dirty status: DIRTY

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
| API package manifest | YES | 1201 | 2026-06-23T22:41:53.726Z | work/zhongcheng-wenshang-api/package.json |
| API lockfile | YES | 5708 | 2026-06-23T18:15:02.134Z | work/zhongcheng-wenshang-api/package-lock.json |
| API Dockerfile | YES | 670 | 2026-06-23T21:21:04.589Z | work/zhongcheng-wenshang-api/Dockerfile |
| API trial env example | YES | 1211 | 2026-06-23T21:17:18.563Z | work/zhongcheng-wenshang-api/.env.trial.example |
| API trial deployment handoff | YES | 7935 | 2026-06-23T22:36:47.249Z | work/zhongcheng-wenshang-api/docs/trial-deployment-handoff.md |
| API container deployment handoff | YES | 2695 | 2026-06-23T21:21:04.590Z | work/zhongcheng-wenshang-api/docs/container-deployment.md |
| Miniapp project config | YES | 549 | 2026-06-23T17:54:44.172Z | work/zhongcheng-wenshang-miniapp/project.config.json |
| Miniapp env config | YES | 470 | 2026-06-23T18:05:20.853Z | work/zhongcheng-wenshang-miniapp/config/env.js |
| Miniapp trial config doc | YES | 2674 | 2026-06-23T21:17:18.564Z | work/zhongcheng-wenshang-miniapp/docs/trial-environment-config.md |
| Miniapp WeChat runbook | YES | 9703 | 2026-06-23T20:53:21.613Z | work/zhongcheng-wenshang-miniapp/docs/wechat-devtools-trial-runbook.md |
| Release review packet | YES | 22137 | 2026-06-23T22:48:29.688Z | outputs/zhongcheng-wenshang-release-review-packet-index.md |

## Release Claim Boundary

- `RELEASE_PROVENANCE_RECORDED` means this report found git version evidence and the named handoff files.
- `RELEASE_PROVENANCE_RECORDED` still does not mean pilot-ready or production-ready.
- If git root or commit is missing, this workspace cannot produce formal version provenance yet.
- The final product label must remain `NOT_READY_FOR_REAL_PILOT` until the final readiness gate says `READY_FOR_CONTROLLED_WECHAT_TRIAL` with real external evidence.

## Next Required Provenance Evidence

- Put the API and miniapp work into a real repository or approved source-control project.
- Record branch, commit hash, build artifact digest, image digest, deployment URL, migration version, and WeChat upload version.
- Re-run `node .\scripts\release-provenance-report.mjs` after source control and deployment evidence exist.

