# Zhongcheng Wenshang Remote Repository Evidence Template

Status: template. Fill with redacted remote repository and CI evidence only.

## Submission Metadata

- Submitted by:
- Role:
- Date:
- Repository owner:
- Related handoff commit:

## Remote Repository Evidence

| Item | Redacted Value Or Reference | Evidence File | Status |
|---|---|---|---|
| Approved remote origin URL | TODO | TODO | Missing |
| Main branch pushed | TODO | TODO | Missing |
| Handoff commit exists on remote | TODO | TODO | Missing |
| Technical team has repository access | TODO | TODO | Missing |
| Branch protection or review rule configured | TODO | TODO | Missing |
| CI workflow visible on remote | TODO | TODO | Missing |
| Successful CI run URL | TODO | TODO | Missing |
| Readiness report artifact available | TODO | TODO | Missing |

## Remote Origin Evidence

Use real redacted remote repository evidence. Each row must include a remote/origin/commit/branch/CI/workflow/run/artifact/access/permission/review/ticket/evidence/report reference, reviewer, date, and `Ready` status.

| Item | Evidence Reference | Reviewer | Date | Status |
|---|---|---|---|---|
| Approved remote provider and organization | TODO | TODO | TODO | Missing |
| Origin URL matches approved repository | TODO | TODO | TODO | Missing |
| Remote repository visibility confirmed | TODO | TODO | TODO | Missing |
| Default branch is main | TODO | TODO | TODO | Missing |

## Commit and Branch Evidence

Use command output or remote UI evidence proving the actual handoff commit exists on the protected remote branch.

| Item | Evidence Reference | Reviewer | Date | Status |
|---|---|---|---|---|
| Local handoff commit hash | TODO | TODO | TODO | Missing |
| Remote main branch contains handoff commit | TODO | TODO | TODO | Missing |
| Clean working tree captured after handoff commit | TODO | TODO | TODO | Missing |
| Protected branch rule evidence | TODO | TODO | TODO | Missing |

## CI Run Evidence

Use the real remote CI run, not only a local workflow file or template.

| Item | Evidence Reference | Reviewer | Date | Status |
|---|---|---|---|---|
| CI workflow file exists on remote | TODO | TODO | TODO | Missing |
| Successful CI run URL | TODO | TODO | TODO | Missing |
| CI run commit matches handoff commit | TODO | TODO | TODO | Missing |
| CI artifact or log retention reference | TODO | TODO | TODO | Missing |

## Team Access Evidence

Use redacted evidence that the receiving technical team can actually access and continue the repository.

| Item | Evidence Reference | Reviewer | Date | Status |
|---|---|---|---|---|
| Technical owner access approved | TODO | TODO | TODO | Missing |
| Reviewer or maintainer role assigned | TODO | TODO | TODO | Missing |
| Access invite acceptance confirmed | TODO | TODO | TODO | Missing |
| Handoff receipt confirmation recorded | TODO | TODO | TODO | Missing |

## Required Command Outputs

Paste command outputs with secrets redacted.

```powershell
git remote -v
git branch --show-current
git rev-parse HEAD
git status --short
git ls-remote --heads origin main
node .\work\zhongcheng-wenshang-miniapp\scripts\verify-ci-readiness.mjs
```

## Required Gate Results

| Gate | Required Result | Actual Result | Evidence File |
|---|---|---|---|
| Source control readiness gate | `SOURCE_CONTROL_READY` | TODO | `outputs/zhongcheng-wenshang-source-control-readiness-gate.md` |
| CI workflow readiness gate | `CI_WORKFLOW_READY` | TODO | `outputs/zhongcheng-wenshang-ci-readiness-gate.md` |
| Release provenance report | `RELEASE_PROVENANCE_RECORDED` | TODO | `outputs/zhongcheng-wenshang-release-provenance-report.md` |

## Redaction Checklist

Confirm each as `Redacted` or `Not Applicable`.

| Sensitive Item | Status |
|---|---|
| Personal GitHub account email | TODO |
| Private access token | TODO |
| Invite-only collaborator list beyond role names | TODO |
| CI logs containing secrets | TODO |
| Deployment secrets | TODO |

## Forbidden Content

Do not include:

- Personal access tokens.
- Private SSH keys.
- Raw CI secrets.
- Raw deployment credentials.
- Personal phone numbers or private emails.
- Screenshots that expose unrelated repositories or personal account data.
- sample-only or template-only evidence.
- Draft, pending access, not yet pushed, not yet run, to be confirmed, or TBC evidence.
- screenshot-only or manual-note-only evidence.
- local-only, local commit only, CI template only, or fake remote evidence.

## After Submission

Rerun:

- `node .\work\zhongcheng-wenshang-miniapp\scripts\verify-remote-repository-evidence.mjs`
- `node .\work\zhongcheng-wenshang-miniapp\scripts\verify-source-control-readiness.mjs`
- `node .\work\zhongcheng-wenshang-miniapp\scripts\release-provenance-report.mjs`
- `C:\Windows\System32\WindowsPowerShell\v1.0\powershell.exe -ExecutionPolicy Bypass -File scripts\verify.ps1`
