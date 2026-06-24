# Zhongcheng Wenshang Source Control Readiness Gate

Generated at: 2026-06-24T05:43:01.252Z

Conclusion: SOURCE_CONTROL_NOT_READY

This gate protects technical handoff provenance. A local generated folder is not enough for a real pilot handoff unless the miniapp and API are committed, clean, and available from a shareable remote repository.

## Checks

| ID | Check | Status | Evidence |
|---|---|---|---|
| git-root | Git repository root exists | PASS | Git root: C:/Users/86136/Documents/Codex/2026-06-23/ai-ai |
| commit | Release commit exists | PASS | HEAD: f3fde8909c752f34a47dae0a663c016fd7e2a21b |
| branch | Named branch exists | PASS | Branch: main |
| clean-working-tree | Handoff source tree is clean outside regenerated gate outputs | PASS | No uncommitted source changes outside outputs/. Regenerated output reports: 2. |
| generated-outputs-committed | Regenerated gate outputs are committed for handoff | FAIL | Regenerated output reports are dirty and must be committed before handoff: outputs/zhongcheng-wenshang-current-status-dashboard.md, outputs/zhongcheng-wenshang-release-provenance-report.md |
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

