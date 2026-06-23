# Zhongcheng Wenshang Source Control Readiness Gate

Generated at: 2026-06-23T21:57:42.080Z

Conclusion: SOURCE_CONTROL_NOT_READY

This gate protects technical handoff provenance. A local generated folder is not enough for a real pilot handoff unless the miniapp and API are committed, clean, and available from a shareable remote repository.

## Checks

| ID | Check | Status | Evidence |
|---|---|---|---|
| git-root | Git repository root exists | FAIL | Workspace is not inside a git repository. |
| commit | Release commit exists | FAIL | No git commit can be resolved from this workspace. |
| branch | Named branch exists | FAIL | No named branch can be resolved, or repository is detached. |
| clean-working-tree | Working tree is clean | FAIL | Uncommitted or untracked changes exist, or git status failed: fatal: not a git repository (or any of the parent directories): .git |
| origin-remote | Origin remote exists | FAIL | No remote origin URL is configured. |
| origin-remote-url | Origin remote is a shareable URL | FAIL | origin remote is missing or does not look like a shareable remote URL. |
| miniapp-tracked | Miniapp handoff files are tracked | FAIL | Miniapp app.json is not tracked by git. |
| api-tracked | API handoff files are tracked | FAIL | API package.json is not tracked by git. |

## Required Before Technical Team Handoff

- Create or use the real project repository approved by the business owner.
- Commit the API scaffold, miniapp scaffold, scripts, docs, and gate outputs that are intended for handoff.
- Configure a shareable remote origin that the technical team can access.
- Keep the working tree clean at the handoff commit.
- Rerun `node .\scripts\verify-source-control-readiness.mjs --enforce` and `node .\scripts\release-provenance-report.mjs`.

## Boundary

Do not claim release provenance is complete while this gate is `SOURCE_CONTROL_NOT_READY`.

