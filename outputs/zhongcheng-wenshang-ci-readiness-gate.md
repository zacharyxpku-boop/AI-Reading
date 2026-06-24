# Zhongcheng Wenshang CI Readiness Gate

Generated at: 2026-06-24T07:13:27.700Z

Conclusion: CI_WORKFLOW_READY

This gate verifies that a CI workflow template exists and points at the repository verification entrypoint. It does not prove a remote repository exists, GitHub Actions has run, deployment has happened, or the product is pilot-ready.

## Checks

| ID | Check | Status | Evidence |
|---|---|---|---|
| workflow-exists | GitHub Actions trial-readiness workflow exists | PASS | .github/workflows/trial-readiness.yml exists. |
| root-verify-exists | Root verification entrypoint exists | PASS | scripts/verify.ps1 exists. |
| triggers-ready | Workflow runs on pull request and main push | PASS | Workflow includes pull_request and push to main triggers. |
| node-ready | Workflow installs Node dependencies with npm ci | PASS | Workflow sets up Node.js 24 and runs npm ci. |
| root-verify-ready | Workflow runs the root verification entrypoint and uploads reports | PASS | Workflow runs scripts\verify.ps1 and uploads readiness reports. |
| artifact-ready | Workflow preserves the curated readiness review artifact set | PASS | Workflow uploads 38 curated readiness artifacts. |
| artifact-scope-ready | Workflow does not upload broad or filled-evidence artifact globs | PASS | Workflow uploads named gate/review reports instead of broad output globs or filled external-evidence files. |
| root-verify-covers-gates | Root verification entrypoint covers API, miniapp, source, provenance, unified gate, and dashboard | PASS | scripts/verify.ps1 contains the required gate commands. |
| no-secrets | Workflow does not hard-code secrets | PASS | No hard-coded sensitive variable assignments found in workflow. |

## Required Before CI Can Be Treated As Real Evidence

- Add an approved remote `origin` repository.
- Push `main` and open a pull request or push to main.
- Confirm GitHub Actions or the selected CI provider ran this workflow successfully.
- Attach the run URL and curated readiness artifact archive to the technical deployment evidence file.
- Do not upload broad `outputs/*.md` artifacts or filled evidence files that may contain secrets, raw PII, or unredacted screenshots.
- Keep the final product label controlled by `outputs/zhongcheng-wenshang-trial-readiness-gate.md`.

## Boundary

Do not claim real CI evidence while this gate is `CI_WORKFLOW_NOT_READY`, or before a remote CI run URL exists.

