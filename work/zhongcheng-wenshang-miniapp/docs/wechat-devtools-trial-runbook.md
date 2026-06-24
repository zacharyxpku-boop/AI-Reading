# WeChat DevTools and Phone Trial Runbook

Status: pre-launch verification runbook. This is not proof that the mini program is ready for public release.

## Purpose

Use this runbook to verify the Zhongcheng Wenshang mini program in WeChat DevTools and on a phone before any real restaurant or hotel owner pilot.

The runbook must produce evidence for:

- Mini program can be imported and previewed.
- Development API can be reached from the mini program.
- WeChat login failure/success boundary is visible.
- Operator can create learning content and an activity.
- Member can complete learning, share, register, submit a course lead, and apply for organizer review.
- Operator can check in, mark course lead follow-up, record conversion, and review organizer application.
- Operations can record PII access requests and data deletion/correction/withdrawal requests without granting self-review or automatic legal fulfillment.
- PMF metrics update from actual API state.

## Hard Stop Conditions

Stop and do not continue to real users if any of these are true:

- Using fake AppID while claiming real WeChat login is complete.
- `/auth/wechat-login` returns 501 or uses missing `WECHAT_APP_ID`, `WECHAT_APP_SECRET`, or `JWT_SECRET`.
- API health shows `repositoryMode=memory` while testing real user data.
- Any user phone/openid/unionid appears in console logs, screenshots, public docs, or chat messages.
- Operator-only actions work with a member token.
- Data source shows `MOCK` while the tester claims API pilot is verified.
- No screenshot or written evidence is captured for each gate.

## Required Inputs

Technical owner must provide:

- WeChat Mini Program AppID.
- WeChat developer account with preview permission.
- Backend API base URL reachable from WeChat DevTools.
- HTTPS domain for any non-local real device test.
- `WECHAT_APP_ID`, `WECHAT_APP_SECRET`, and `JWT_SECRET` configured on the backend.
- PostgreSQL `DATABASE_URL` or a clear note that the run is local API only.
- Test operator account and expected role mapping.
- Test member account.

Product/ops owner must provide:

- Test learning content title.
- Test activity title, city, venue, start time, seat count, and host.
- Test course lead script.
- Organizer application test note.
- Evidence owner who saves screenshots and logs.

## DevTools Setup

1. Open WeChat DevTools.
2. Import project folder:

   `C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\work\zhongcheng-wenshang-miniapp`

3. Use a real AppID only after the business owner confirms the WeChat account belongs to the company.
4. Confirm the project loads all 8 pages.
5. Open `config/env.js`.
6. Confirm the API base URL points to the intended backend for this run.
7. If testing local HTTP only, mark the run as local development evidence, not phone/pilot evidence.
8. Clear storage and relaunch the mini program.

## Backend Preflight

Before preparing any owner-facing backend, technical owners must complete:

`C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\work\zhongcheng-wenshang-api\docs\trial-deployment-handoff.md`

Run from the API folder:

```powershell
npm.cmd run verify
npm.cmd run verify:trial-backend
```

For a real controlled WeChat trial, the backend gate must show `TRIAL_BACKEND_READY`.
If it shows `TRIAL_BACKEND_NOT_READY`, keep the run as internal technical preview evidence only.

After deploying a trial backend, run the remote smoke gate from the API folder:

```powershell
$env:TRIAL_API_BASE_URL="https://api.example.com"
$env:TRIAL_EXPECTED_CORS_ORIGIN="https://miniapp.example.com"
npm.cmd run verify:trial-smoke
```

For a real controlled WeChat trial, the smoke gate must show `TRIAL_API_SMOKE_READY`.
If it shows `TRIAL_API_SMOKE_NOT_READY`, do not use that backend for owner-facing testing.

If using local simulated data source flow:

```powershell
cd C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\work\zhongcheng-wenshang-miniapp
node .\scripts\api-flow-check.mjs
```

If using PostgreSQL:

```powershell
cd C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\work\zhongcheng-wenshang-api
$env:DATA_STORE="postgres"
$env:DATABASE_URL="<development-postgres-url>"
npm.cmd run db:migrate
npm.cmd run db:seed
npm.cmd run verify:postgres
```

Required evidence:

- `/health` response screenshot or log.
- `repositoryMode` value.
- Test command output.
- Backend environment summary with secrets redacted.
- `outputs/zhongcheng-wenshang-trial-backend-gate.md` conclusion.
- `outputs/zhongcheng-wenshang-trial-api-smoke-gate.md` conclusion after a deployed backend exists.

## Miniapp Environment Gate

Run from the miniapp folder before opening WeChat DevTools:

```powershell
cd C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\work\zhongcheng-wenshang-miniapp
node .\scripts\verify-miniapp.mjs
node .\scripts\verify-trial-environment.mjs
```

For a real controlled WeChat trial, the environment gate must show `TRIAL_ENVIRONMENT_READY`.
If it shows `TRIAL_ENVIRONMENT_NOT_READY`, do not invite restaurant or hotel owners as real users.

Required evidence:

- `outputs/zhongcheng-wenshang-trial-environment-gate.md` conclusion.
- AppID status.
- Selected API environment.
- API base URL, with secrets and tokens redacted.

## DevTools Verification Flow

### 1. Home

- Open home tab.
- Confirm data source label.
- Confirm north star text and PMF numbers render.
- Capture screenshot.

Pass:

- Page loads without console error.
- Data source is `API` for API verification.

### 2. WeChat Login Boundary

- Open "My Wenshang" page.
- Tap WeChat login verification.
- Capture result.

Pass for configured WeChat test:

- `wx.login -> /auth/wechat-login -> backend token` succeeds.
- Backend does not expose `session_key`.

Pass for unconfigured local test:

- Failure clearly says WeChat login is not configured.
- The tester does not mark login complete.

### 3. Operator Creates Learning Content

- Open admin tab.
- Fill learning content fields.
- Tap publish content.
- Confirm success toast.
- Open learning tab.
- Confirm the created content appears.

Pass:

- Content is returned from API.
- Console has no error.
- Data source is `API`.

### 4. Member Completes Learning and Shares

- Tap "mark learned".
- Tap share/create source action where available.
- Confirm successful feedback.

Pass:

- Completion writes to backend.
- Share source code is created.

### 5. Operator Creates Activity

- Open admin tab.
- Fill activity fields.
- Tap publish activity.
- Confirm success toast.
- Open events tab.
- Confirm the created activity appears.

Pass:

- Activity is returned from API.
- City, venue, time, seats, and host match entered values.

### 6. Member Registers

- Fill name, phone, and business name.
- Submit registration.

Pass:

- Registration writes to backend.
- No real user phone is used unless privacy and legal review are complete.

### 7. Operator Checks In

- Use operator check-in action.
- Confirm status changes to checked in.

Pass:

- Member token cannot check in.
- Operator token can check in.

### 8. Course Lead, Follow-up, and Manual Conversion

- Open courses tab.
- Submit course lead.
- Use operator follow-up action and mark the lead as contacted.
- Use operator conversion action.
- Confirm PMF metrics update.

Pass:

- Lead, follow-up status, and conversion are written through API.
- Audit logs contain `courseLead.followUp` and `courseLead.convert`.
- No payment is collected in the mini program.
- Conversion is marked as manual offline confirmation.

### 9. Organizer Application and Review

- Submit organizer application from My page.
- Review as operator only if an application ID is available.

Pass:

- Application state is persisted.
- Approval does not promise permanent regional income.

### 10. Privacy Governance Requests

- Open admin privacy/governance controls.
- Record a PII access request and confirm it does not grant full-phone export by itself.
- Approve a scoped PII grant only with a separate reviewer account.
- Revoke the scoped PII grant after the test.
- Record a data deletion/correction/withdrawal request.
- Complete manual handling with a separate reviewer account.

Pass:

- PII access request, approval, grant, and revocation are persisted through API.
- Data rights request is persisted through API.
- The same user cannot self-review either PII access or data rights requests.
- Evidence notes clearly state data rights handling is manual and does not prove legal fulfillment until approved data-protection evidence and legal/privacy sign-off exist.

## Phone Preview

Only run phone preview after DevTools passes.

1. Generate preview QR in WeChat DevTools.
2. Scan with an authorized WeChat account.
3. Repeat the Home, Login, Admin create, Learning, Activity registration, Course lead, and PMF checks.
4. Record phone model, WeChat version, network type, and tester role.

Pass:

- Pages load on phone.
- No layout overlap blocks primary actions.
- API requests work on the configured domain.
- No mock fallback appears during API run.

## Evidence Package

Save evidence to:

`outputs/zhongcheng-wenshang-wechat-trial-evidence.md`

Start from the stable template:

`outputs/zhongcheng-wenshang-wechat-trial-evidence-template-v2.md`

Fill the screenshot manifest before final evidence review:

`outputs/zhongcheng-wenshang-wechat-screenshot-manifest-template.md`

Then run:

```powershell
node .\scripts\verify-wechat-screenshot-manifest.mjs
```

The required structural pass condition is `WECHAT_SCREENSHOT_MANIFEST_READY`. This does not prove that screenshots were captured or accepted; it only proves the screenshot collection template and mapping exist.

Required evidence:

- Date/time.
- Tester.
- AppID status.
- Backend URL with secrets redacted.
- Repository mode.
- DevTools screenshots.
- Phone screenshots if performed.
- Console/network error summary.
- Pass/fail for every flow above.
- Explicit statement: "This is not production-ready unless all hard stop conditions are cleared."

After filling the evidence file, run:

```powershell
cd C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\work\zhongcheng-wenshang-miniapp
node .\scripts\verify-wechat-evidence.mjs
```

For a real controlled WeChat trial, the evidence gate must show `WECHAT_EVIDENCE_READY`.
If it shows `WECHAT_EVIDENCE_NOT_READY`, keep the conclusion as not ready and fix the missing evidence before any external pilot.

Required evidence gate output:

- `outputs/zhongcheng-wenshang-wechat-evidence-gate.md` conclusion.
- At least 10 screenshot references.
- Required flow rows marked PASS or explicitly kept as not ready.
- Environment and backend gate results.
- Repository mode.
- No raw phone number, openid, unionid, token, or secret in the evidence file.

## Current Workspace Note

Current Codex environment cannot open WeChat DevTools or scan a phone QR code. The current workspace can only provide:

- Mini program source code.
- Node-based miniapp data source API flow verification.
- Backend API verification.
- H5/API verification.
- Runbooks and evidence templates for the human/manual WeChat verification step.
