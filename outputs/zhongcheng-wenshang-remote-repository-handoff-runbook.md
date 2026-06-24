# Zhongcheng Wenshang Remote Repository Handoff Runbook

Status: technical handoff runbook. This is not remote repository evidence, CI evidence, deployment evidence, or pilot readiness.

## Purpose

Use this runbook when the business owner approves a real source-control destination for the Zhongcheng Wenshang mini program MVP.

The goal is to move from a local Codex workspace to a shareable repository that the technical team can inspect, continue, run CI against, and use as the source for WeChat Mini Program and API deployment work.

## Required Owners

| Owner | Responsibility | Evidence Target |
|---|---|---|
| Business owner | Approves repository host, organization/account, project visibility, and access policy. | `outputs/zhongcheng-wenshang-remote-repository-evidence.md` |
| Technical owner | Creates remote repository, pushes release branch, configures CI, branch rules, and evidence artifacts. | `outputs/zhongcheng-wenshang-remote-repository-evidence.md` |
| Security/privacy owner | Confirms no secrets, raw PII, private account details, or local-only proof are committed. | `outputs/zhongcheng-wenshang-repository-secret-redaction-gate.md` |
| Release reviewer | Confirms commit, tag, CI run URL, readiness reports, and handoff artifact manifest. | `outputs/zhongcheng-wenshang-release-provenance-report.md` |

## Preflight Rules

- Do not push raw `.env` files, secrets, AppSecret, access tokens, database URLs with passwords, private keys, JWT secrets, raw phone numbers, openid, unionid, session_key, or local-only screenshots.
- Do not use a personal throwaway repository for formal handoff unless the business owner explicitly approves it.
- Do not treat a local commit, local CI template, or screenshot of a folder as remote repository evidence.
- Do not use `git reset --hard`, destructive cleanup, or broad deletion as part of handoff.
- Regenerate reports only from the verified source tree and commit them before final handoff.

## Command Order

Run from the workspace root before adding a remote:

```powershell
git status --short
git branch --show-current
git rev-parse HEAD
```

Run project verification:

```powershell
C:\Windows\System32\WindowsPowerShell\v1.0\powershell.exe -ExecutionPolicy Bypass -File scripts\verify.ps1
```

Run focused source-control checks from the miniapp folder:

```powershell
cd work\zhongcheng-wenshang-miniapp
node .\scripts\verify-source-control-readiness.mjs
node .\scripts\verify-ci-readiness.mjs
node .\scripts\release-provenance-report.mjs
node .\scripts\handoff-artifact-manifest.mjs
node .\scripts\verify-repository-secret-redaction-guard.mjs
```

After a business-approved remote repository exists, configure the origin and push:

```powershell
git remote add origin <approved-remote-url>
git remote -v
git push -u origin main
git ls-remote --heads origin main
```

If the remote already exists:

```powershell
git remote set-url origin <approved-remote-url>
git remote -v
git push -u origin main
git ls-remote --heads origin main
```

## Required Remote Settings

| Setting | Minimum Requirement |
|---|---|
| Repository owner | Approved organization or business-controlled account. |
| Main branch | `main` pushed with the handoff commit. |
| Access | Technical team has least-privilege access by role. |
| Branch protection | Pull request review or equivalent review rule enabled before production work. |
| CI workflow | `.github/workflows/trial-readiness.yml` visible on remote and runnable. |
| CI run | Successful run URL recorded after push or pull request. |
| Artifact | Readiness reports uploaded or attached to remote CI evidence. |
| Secrets | No required production secrets are stored in the repository. |

## Required Evidence To Fill

Fill `outputs/zhongcheng-wenshang-remote-repository-evidence.md` from the template after the remote exists.

Required evidence rows:

- Approved remote origin URL
- Main branch pushed
- Handoff commit exists on remote
- Technical team has repository access
- Branch protection or review rule configured
- CI workflow visible on remote
- Successful CI run URL
- Readiness report artifact available

Required command outputs:

- `git remote -v`
- `git branch --show-current`
- `git rev-parse HEAD`
- `git status --short`
- `git ls-remote --heads origin main`
- `verify-ci-readiness.mjs`

Required gate labels:

- `SOURCE_CONTROL_READY`
- `CI_WORKFLOW_READY`
- `RELEASE_PROVENANCE_RECORDED`
- `REMOTE_REPOSITORY_EVIDENCE_READY`

## Redaction Rules

Redact or omit:

- Personal account email and private profile data
- Private access token
- SSH private key
- CI secret values
- Deployment secrets
- Database URL with password
- JWT secret
- WeChat AppSecret
- Raw phone numbers
- Raw openid, unionid, or session_key
- Invite-only collaborator list beyond role names

## Handoff Package Checklist

| Artifact | Required |
|---|---|
| `AGENTS.md` | Yes |
| `scripts/verify.ps1` | Yes |
| `.github/workflows/trial-readiness.yml` | Yes |
| API scaffold and migrations | Yes |
| Miniapp scaffold and config docs | Yes |
| Release review packet | Yes |
| Unified trial gate report | Yes |
| Current status dashboard | Yes |
| Handoff artifact manifest JSON and gate | Yes |
| Remote repository evidence gate | Yes |
| Repository secret redaction gate | Yes |
| Release provenance report | Yes |

## Hard Stop Conditions

Stop handoff if any condition is true:

- Source files outside `outputs/` are dirty or untracked without review.
- `REPOSITORY_SECRET_REDACTION_GUARD_READY` is not present.
- `CI_WORKFLOW_READY` is not present.
- `SOURCE_CONTROL_READY` is not present after remote is configured.
- The remote URL is not business-approved.
- The technical team cannot access the repository.
- The CI run URL is missing.
- Evidence contains raw secrets, raw PII, personal tokens, or private keys.

## Boundary

This runbook prepares source-control handoff only. It does not create a remote repository, grant access, run CI, deploy the API, configure WeChat, approve legal/privacy terms, or make the product pilot-ready.

The current product label remains `NOT_READY_FOR_REAL_PILOT` until the final readiness gate says `READY_FOR_CONTROLLED_WECHAT_TRIAL`.
