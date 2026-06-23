# Zhongcheng Wenshang Release Provenance Closure

Date: 2026-06-24

Status: completed as a release traceability artifact. This is not a real release, deployment, or pilot approval.

## What Was Completed

- Added `work/zhongcheng-wenshang-miniapp/scripts/release-provenance-report.mjs`.
- Added `outputs/zhongcheng-wenshang-release-provenance-report.md`.
- Added release provenance into the unified trial gate report.
- Added release provenance into the current status dashboard.
- Added release provenance into the final readiness audit.
- Added release provenance into the release review packet index for business, operations, legal/compliance, and technical readers.
- Added miniapp verification markers so the provenance script and report references are not silently removed.

## Verified Result

- `node .\scripts\release-provenance-report.mjs`: `RELEASE_PROVENANCE_INCOMPLETE`.
- `node .\scripts\verify-miniapp.mjs`: passed, 8 pages checked.
- `node .\scripts\run-trial-gates.mjs`: `NOT_READY_FOR_REAL_PILOT`.
- `node .\scripts\trial-readiness-audit.mjs`: `NOT_READY_FOR_REAL_PILOT`.

## What Is Real Now

The project now produces a local provenance report that records:

- Whether a git root exists.
- Branch and commit when available.
- Dirty status when available.
- Current gate statuses.
- Presence, size, and modified time for key handoff files.

## Current Provenance Gap

The current workspace is not a git repository, so the report correctly says:

- Git root: missing.
- Branch: missing.
- Commit: missing.
- Dirty status: unknown.
- Conclusion: `RELEASE_PROVENANCE_INCOMPLETE`.

## Required Next Evidence

- Put the API and miniapp work into a real source-control repository.
- Record branch, commit hash, build artifact digest, container image digest, deployment URL, migration version, and WeChat upload version.
- Re-run `node .\scripts\release-provenance-report.mjs`.

## Boundary

`RELEASE_PROVENANCE_INCOMPLETE` is an intentional hard truth. The project still cannot be called pilot-ready or production-ready. The overall label remains `NOT_READY_FOR_REAL_PILOT`.
