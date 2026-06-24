# Zhongcheng Wenshang Source Control Readiness Gate

Generated at: 2026-06-24T03:24:45.365Z

Conclusion: SOURCE_CONTROL_NOT_READY

This gate protects technical handoff provenance. A local generated folder is not enough for a real pilot handoff unless the miniapp and API are committed, clean, and available from a shareable remote repository.

## Checks

| ID | Check | Status | Evidence |
|---|---|---|---|
| git-root | Git repository root exists | PASS | Git root: C:/Users/86136/Documents/Codex/2026-06-23/ai-ai |
| commit | Release commit exists | PASS | HEAD: b922ecf7cc885cac54e7c6bb6b7338302d0707d6 |
| branch | Named branch exists | PASS | Branch: main |
| clean-working-tree | Handoff source tree is clean except regenerated gate outputs | FAIL | Uncommitted or untracked non-output changes exist, or git status failed: work/zhongcheng-wenshang-api/db/README.md, work/zhongcheng-wenshang-api/docs/data-protection-trial-runbook.md, work/zhongcheng-wenshang-api/scripts/verify-api-contract-collection.mjs, work/zhongcheng-wenshang-api/scripts/verify-api.mjs, work/zhongcheng-wenshang-api/scripts/verify-database-handoff.mjs, work/zhongcheng-wenshang-api/src/data/inMemoryDatabase.mjs, work/zhongcheng-wenshang-api/src/data/postgresRepositories.mjs, work/zhongcheng-wenshang-api/src/data/repositories.mjs, work/zhongcheng-wenshang-api/src/data/repositoryContract.mjs, work/zhongcheng-wenshang-api/src/domain/permissions.mjs, work/zhongcheng-wenshang-api/src/http/app.mjs, work/zhongcheng-wenshang-api/src/services/mvpService.mjs, work/zhongcheng-wenshang-api/tests/api.test.mjs, work/zhongcheng-wenshang-api/tests/rbac.test.mjs, work/zhongcheng-wenshang-miniapp/pages/admin/index.js, work/zhongcheng-wenshang-miniapp/pages/admin/index.wxml, work/zhongcheng-wenshang-miniapp/scripts/api-flow-check.mjs, work/zhongcheng-wenshang-miniapp/scripts/trial-readiness-audit.mjs, work/zhongcheng-wenshang-miniapp/scripts/verify-miniapp.mjs, work/zhongcheng-wenshang-miniapp/services/api/contracts.js, work/zhongcheng-wenshang-miniapp/services/data/mvp-data-source.js, work/zhongcheng-wenshang-api/db/migrations/005_data_rights_requests.sql |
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

