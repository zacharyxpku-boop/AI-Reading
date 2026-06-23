# Zhongcheng Wenshang Source Control Local Baseline Closure

Date: 2026-06-24

Status: local provenance improved. This is not full source-control readiness and not pilot-ready approval.

## What Was Completed

- Initialized a local git repository for the handoff workspace.
- Added a root `.gitignore` to exclude dependency folders, build outputs, logs, and local secrets.
- Created local branch `main`.
- Created baseline commit `7ce5d78` with API, miniapp, H5 scaffold, outputs, scripts, and handoff reports.
- Created follow-up commit `abe99bc` for refreshed provenance gates and source-control gate logic.
- Updated source-control gate logic so regenerated `outputs/` gate reports are separated from non-output source changes.

## Current Source-Control Gate Result

`SOURCE_CONTROL_NOT_READY`

Improved checks:

- Git repository root exists: PASS
- Release commit exists: PASS
- Named branch exists: PASS
- Handoff source tree is clean except regenerated gate outputs: PASS
- Miniapp handoff files are tracked: PASS
- API handoff files are tracked: PASS

Remaining blockers:

- Origin remote exists: FAIL
- Origin remote is a shareable URL: FAIL

## Verification Run

- `git init -b main` -> repository created.
- `git commit -m "chore: establish zhongcheng wenshang handoff baseline"` -> commit `7ce5d78`.
- `git commit -m "chore: record source control provenance gates"` -> commit `abe99bc`.
- `node .\scripts\verify-source-control-readiness.mjs` -> `SOURCE_CONTROL_NOT_READY`.
- `node .\scripts\release-provenance-report.mjs` -> `RELEASE_PROVENANCE_RECORDED`.
- `node .\scripts\verify-miniapp.mjs` -> passed, 8 pages checked.
- `node .\scripts\trial-readiness-audit.mjs` -> `NOT_READY_FOR_REAL_PILOT`.
- `node .\scripts\run-trial-gates.mjs` -> `NOT_READY_FOR_REAL_PILOT`.

## Boundary

This local baseline gives the technical team a versioned handoff point inside the current workspace. It still does not provide a shareable repository, remote access, CI, protected branch rules, deployment provenance, WeChat upload version, backend image digest, real HTTPS deployment, database proof, or legal/privacy approval.

## Next Required Owner Action

The business or technical owner must create the approved remote repository, add it as `origin`, push `main`, and rerun:

```powershell
node .\scripts\verify-source-control-readiness.mjs --enforce
node .\scripts\release-provenance-report.mjs
node .\scripts\run-trial-gates.mjs
```
