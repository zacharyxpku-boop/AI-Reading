# Zhongcheng Wenshang CI Readiness Gate

Generated at: 2026-06-24T04:15:13.370Z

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
| artifact-ready | Workflow preserves key readiness reports | PASS | Workflow uploads key readiness reports as artifacts. |
| root-verify-covers-gates | Root verification entrypoint covers API, miniapp, source, provenance, unified gate, and dashboard | PASS | scripts/verify.ps1 contains the required gate commands. |
| no-secrets | Workflow does not hard-code secrets | PASS | No obvious secret markers found in workflow. |

## Required Before CI Can Be Treated As Real Evidence

- Add an approved remote `origin` repository.
- Push `main` and open a pull request or push to main.
- Confirm GitHub Actions or the selected CI provider ran this workflow successfully.
- Attach the run URL and artifacts to the technical deployment evidence file.
- Keep the final product label controlled by `outputs/zhongcheng-wenshang-trial-readiness-gate.md`.

## Boundary

Do not claim real CI evidence while this gate is `CI_WORKFLOW_NOT_READY`, or before a remote CI run URL exists.

