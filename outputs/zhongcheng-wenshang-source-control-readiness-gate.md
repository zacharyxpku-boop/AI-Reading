# Zhongcheng Wenshang Source Control Readiness Gate

Generated at: 2026-06-24T03:08:46.658Z

Conclusion: SOURCE_CONTROL_NOT_READY

This gate protects technical handoff provenance. A local generated folder is not enough for a real pilot handoff unless the miniapp and API are committed, clean, and available from a shareable remote repository.

## Checks

| ID | Check | Status | Evidence |
|---|---|---|---|
| git-root | Git repository root exists | PASS | Git root: C:/Users/86136/Documents/Codex/2026-06-23/ai-ai |
| commit | Release commit exists | PASS | HEAD: 4c2977d3af215ff239722f40e233f51aaa355e73 |
| branch | Named branch exists | PASS | Branch: main |
| clean-working-tree | Handoff source tree is clean except regenerated gate outputs | FAIL | Uncommitted or untracked non-output changes exist, or git status failed: scripts/verify.ps1, work/zhongcheng-wenshang-api/README.md, work/zhongcheng-wenshang-api/docs/container-deployment.md, work/zhongcheng-wenshang-api/docs/trial-deployment-handoff.md, work/zhongcheng-wenshang-api/package.json, work/zhongcheng-wenshang-api/scripts/verify-api.mjs, work/zhongcheng-wenshang-miniapp/scripts/handoff-artifact-manifest.mjs, work/zhongcheng-wenshang-miniapp/scripts/project-status-dashboard.mjs, work/zhongcheng-wenshang-miniapp/scripts/run-trial-gates.mjs, work/zhongcheng-wenshang-miniapp/scripts/trial-readiness-audit.mjs, work/zhongcheng-wenshang-miniapp/scripts/verify-miniapp.mjs, work/zhongcheng-wenshang-api/docs/trial-config-handoff.md, work/zhongcheng-wenshang-api/scripts/verify-trial-config-handoff.mjs |
| origin-remote | Origin remote exists | FAIL | No remote origin URL is configured. |
| origin-remote-url | Origin remote is a shareable URL | FAIL | origin remote is missing or does not look like a shareable remote URL. |
| miniapp-tracked | Miniapp handoff files are tracked | PASS | Miniapp app.json is tracked by git. |
| api-tracked | API handoff files are tracked | PASS | API package.json is tracked by git. |

## Required Before Technical Team Handoff

- Create or use the real project repository approved by the business owner.
- Commit the API scaffold, miniapp scaffold, scripts, docs, and gate outputs that are intended for handoff.
- Configure a shareable remote origin that the technical team can access.
- Keep source files clean at the handoff commit; regenerated gate outputs may be refreshed during audit runs and should be committed before final handoff.
- This gate uses `git status --short` and treats non-output source changes as handoff blockers.
- Rerun `node .\scripts\verify-source-control-readiness.mjs --enforce` and `node .\scripts\release-provenance-report.mjs`.

## Boundary

Do not claim release provenance is complete while this gate is `SOURCE_CONTROL_NOT_READY`.

