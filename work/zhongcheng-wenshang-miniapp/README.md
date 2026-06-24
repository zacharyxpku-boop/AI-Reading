# Zhongcheng Wenshang Mini Program MVP Scaffold

This folder is a WeChat Mini Program migration scaffold, not a production-ready app.

Current status:

- Native mini program file structure exists.
- Core MVP pages are mapped from the H5 prototype.
- API contracts are centralized in `services/api`.
- Mock fallbacks are marked and must be replaced by a real backend before launch.

Not completed:

- WeChat login is not implemented.
- Real backend and database are not connected.
- Local API role boundaries and MVP audit logs exist, but they are not verified with real WeChat login or production infrastructure.
- Payment, paid course sales, membership fees, and regional benefits are not enabled.

Open with WeChat DevTools:

1. Choose "Import Project".
2. Select this folder.
3. Use a real AppID only after the company has confirmed WeChat account ownership and compliance requirements.

Development API integration:

1. Start the local API scaffold:

```powershell
cd ..\zhongcheng-wenshang-api
npm.cmd start
```

2. The mini program reads `config/env.js` and points development calls to `http://127.0.0.1:8787`.
3. Use `api.devLogin("member")` or `api.devLogin("operator")` only for development.
4. Real pilot must replace dev login with `api.loginWithWechat(code)`, backed by WeChat `code2Session` and server-side token storage.

Local data source flow check:

```powershell
node .\scripts\api-flow-check.mjs
```

This simulates the mini program `wx.request` runtime in Node, starts the local API scaffold, and verifies that the miniapp data source can create learning content, create activities, complete learning, register, check in, submit course leads, record conversions, and update PMF metrics.

This is not WeChat DevTools or phone evidence. Real pilot still needs a WeChat AppID, real login, a real backend domain, HTTPS, and a database-backed API.

Trial readiness audit:

```powershell
node .\scripts\trial-readiness-audit.mjs
```

This writes `outputs/zhongcheng-wenshang-trial-readiness-gate.md` and should currently report `NOT_READY_FOR_REAL_PILOT` until real AppID, HTTPS backend, WeChat login, filled evidence package, and compliance sign-off exist.

Use the hard gate before any real owner pilot:

```powershell
node .\scripts\trial-readiness-audit.mjs --enforce
```

Trial environment gate:

```powershell
node .\scripts\verify-trial-environment.mjs
node .\scripts\verify-trial-environment.mjs --enforce
```

This writes `outputs/zhongcheng-wenshang-trial-environment-gate.md`. It should currently report `TRIAL_ENVIRONMENT_NOT_READY` because the app still uses `touristappid`, localhost development API, and no production HTTPS backend.

WeChat evidence gate:

```powershell
node .\scripts\verify-wechat-screenshot-manifest.mjs
node .\scripts\verify-wechat-evidence.mjs
node .\scripts\verify-wechat-evidence.mjs --enforce
```

The screenshot manifest gate writes `outputs/zhongcheng-wenshang-wechat-screenshot-manifest-gate.md` and verifies the screenshot intake template only. This does not prove real screenshots exist.

The evidence gate writes `outputs/zhongcheng-wenshang-wechat-evidence-gate.md`. It should currently report `WECHAT_EVIDENCE_NOT_READY` until `outputs/zhongcheng-wenshang-wechat-trial-evidence.md` is filled from a real WeChat DevTools or phone run with screenshots, gate results, repository mode, and redacted evidence.

Unified trial gate:

```powershell
node .\scripts\run-trial-gates.mjs
node .\scripts\run-trial-gates.mjs --enforce
```

This runs the API backend gate, remote API smoke gate, miniapp structure check, miniapp environment gate, WeChat evidence gate, evidence intake status, business/technical/operations/legal evidence gates, status dashboard, and final readiness audit. It writes `outputs/zhongcheng-wenshang-unified-trial-gate-report.md`.

The default command is a reporting command. The `--enforce` command exits non-zero until the final gate says `READY_FOR_CONTROLLED_WECHAT_TRIAL`.

Trial configuration templates:

- API: `work/zhongcheng-wenshang-api/.env.trial.example`
- Miniapp: `docs/trial-environment-config.md`

Verify the templates:

```powershell
node .\scripts\verify-trial-config-template.mjs
```

This writes `outputs/zhongcheng-wenshang-trial-config-template-gate.md`. Passing this gate only proves that safe placeholder templates exist; it does not prove real AppID, real secrets, database, HTTPS, or legal approval.

Release provenance report:

```powershell
node .\scripts\release-provenance-report.mjs
```

This writes `outputs/zhongcheng-wenshang-release-provenance-report.md`. It records git/version evidence when available, key handoff files, and the current gate snapshot. If this workspace is not a git repository, the report must remain `RELEASE_PROVENANCE_INCOMPLETE`.

Source control readiness gate:

```powershell
node .\scripts\verify-source-control-readiness.mjs
node .\scripts\verify-source-control-readiness.mjs --enforce
```

This writes `outputs/zhongcheng-wenshang-source-control-readiness-gate.md`. It should remain `SOURCE_CONTROL_NOT_READY` until the API and miniapp are inside a real git repository with a commit, named branch, clean working tree, shareable origin remote, and tracked handoff files.

Handoff artifact manifest:

```powershell
node .\scripts\handoff-artifact-manifest.mjs
node .\scripts\handoff-artifact-manifest.mjs --enforce
```

This writes `outputs/zhongcheng-wenshang-handoff-artifact-manifest.json` and `outputs/zhongcheng-wenshang-handoff-artifact-manifest-gate.md`. It records SHA-256 checksums for named handoff artifacts. Regenerate it after any code or document change that will be handed to the technical team.

Technical go-live handoff pack:

```powershell
node .\scripts\verify-go-live-handoff-pack.mjs
node .\scripts\verify-go-live-handoff-pack.mjs --enforce
```

This writes `outputs/zhongcheng-wenshang-technical-go-live-handoff-gate.md` and verifies `outputs/zhongcheng-wenshang-technical-go-live-handoff-pack.md`. Passing this gate only proves that the technical handoff guide covers owners, environment matrix, command order, evidence files, hard stops, rollback, and boundary language.

Technical deployment evidence gate:

```powershell
node .\scripts\verify-technical-deployment-evidence.mjs
node .\scripts\verify-technical-deployment-evidence.mjs --enforce
```

This writes `outputs/zhongcheng-wenshang-technical-deployment-evidence-gate.md`. It should remain `TECHNICAL_DEPLOYMENT_EVIDENCE_NOT_READY` until `outputs/zhongcheng-wenshang-technical-deployment-evidence.md` exists, has no TODO placeholders, marks production environment rows as `Ready`, records `TRIAL_BACKEND_READY`, `TRIAL_API_SMOKE_READY`, and `TRIAL_ENVIRONMENT_READY`, and confirms secrets/PII are redacted.

Business decision gate:

```powershell
node .\scripts\verify-business-decision-evidence.mjs
node .\scripts\verify-business-decision-evidence.mjs --enforce
```

This writes `outputs/zhongcheng-wenshang-business-decision-gate.md`. It should remain `BUSINESS_DECISION_NOT_READY` until `outputs/zhongcheng-wenshang-business-decision-evidence.md` exists, has no TODO placeholders, marks required decisions as `Approved`, provides measurable pilot success criteria, and confirms no-payment/no-commission/no-regional-income boundaries.

Legal/privacy sign-off gate:

```powershell
node .\scripts\verify-legal-privacy-signoff.mjs
node .\scripts\verify-legal-privacy-signoff.mjs --enforce
```

This writes `outputs/zhongcheng-wenshang-legal-privacy-signoff-gate.md`. It should remain `LEGAL_PRIVACY_SIGNOFF_NOT_READY` until `outputs/zhongcheng-wenshang-legal-privacy-signoff.md` exists, has no TODO placeholders, marks all required sign-off items as `Approved`, and marks all risky mechanisms as `Rejected`.

Operations first-event gate:

```powershell
node .\scripts\verify-operations-first-event.mjs
node .\scripts\verify-operations-first-event.mjs --enforce
```

This writes `outputs/zhongcheng-wenshang-operations-first-event-gate.md`. It should remain `OPERATIONS_FIRST_EVENT_NOT_READY` until `outputs/zhongcheng-wenshang-operations-first-event-evidence.md` contains approved event plan rows, redacted seed-owner evidence, ready scripts/SOPs, confirmed compliance boundaries, and no TODO placeholders.

Manual WeChat verification:

Use `docs/wechat-devtools-trial-runbook.md` before any real owner pilot. It defines the WeChat DevTools, phone preview, backend mode, login, operator permission, and evidence gates that cannot be proven by the Node flow check above.

Use `outputs/zhongcheng-wenshang-wechat-screenshot-manifest-template.md` to assign and review the required screenshots. Save the filled evidence package as `outputs/zhongcheng-wenshang-wechat-trial-evidence.md`.

WeChat platform submission runbook:

```powershell
node .\scripts\verify-wechat-platform-runbook.mjs
node .\scripts\verify-wechat-platform-runbook.mjs --enforce
```

This writes `outputs/zhongcheng-wenshang-wechat-platform-runbook-gate.md` and verifies that `docs/wechat-platform-submission-runbook.md` covers AppID ownership, service category, request legal domain, privacy guide, user agreement, privacy policy, tester/developer roles, upload version, payment boundary, command order, redaction, and hard stops. Passing this gate does not mean the WeChat platform evidence has been filled.

Legal/privacy wording pack:

```powershell
node .\scripts\verify-legal-privacy-wording-pack.mjs
node .\scripts\verify-legal-privacy-wording-pack.mjs --enforce
```

This writes `outputs/zhongcheng-wenshang-legal-privacy-wording-pack-gate.md` and verifies that `outputs/zhongcheng-wenshang-legal-privacy-wording-pack.md` covers privacy policy, user agreement, member benefits, points, organizer wording, course consultation, event registration, PII access, WeChat privacy guide mapping, and forbidden wording boundaries. Passing this gate does not mean legal/privacy sign-off exists.

Remote repository handoff runbook:

```powershell
node .\scripts\verify-remote-repository-handoff-runbook.mjs
node .\scripts\verify-remote-repository-handoff-runbook.mjs --enforce
```

This writes `outputs/zhongcheng-wenshang-remote-repository-handoff-runbook-gate.md` and verifies that `outputs/zhongcheng-wenshang-remote-repository-handoff-runbook.md` covers remote setup, push commands, CI, release provenance, redaction, required evidence, and hard stops. Passing this gate does not mean a remote repository, branch rule, technical-team access, or CI run URL exists.

Launch rule:

Do not mark this as pilot-ready or production-ready until `docs/miniapp-readiness-checklist.md` is fully passed with real evidence.
