# Zhongcheng Wenshang PII Access Grant Closure

Conclusion: LOCAL_MVP_GOVERNANCE_IMPROVED_NOT_PRODUCTION_READY

## What Changed

- Replaced the old static `pii:read` export gate with an active PII access grant gate.
- Added a compliance reviewer role for separated PII review in the local API flow.
- Added `pii_access_grants` persistence for scoped, time-limited grants.
- Full phone export now requires:
  - `includePii=true`
  - bounded export date range
  - active grant for the requesting user
  - matching dataset
  - matching fields
  - grant date range covering the export date range
  - grant not expired and not revoked
- Added grant revocation API and audit trail.
- Miniapp admin desk now exposes request, approve active grant, reject request, and revoke active grant controls.
- Trial readiness audit now checks active-grant evidence instead of the old `pii:read` role wording.

## Verified Local Scope

- API request/review/revoke flow is covered by automated tests.
- Masked export remains default.
- Revoked grants no longer allow full-phone export.
- Export audit logs record `piiIncluded` and `piiAccessGrantId` without storing raw phone details.

## Still Not Real Pilot Ready

- No real legal/privacy sign-off exists.
- No filled data-protection evidence exists.
- No real WeChat AppID, production HTTPS API, PostgreSQL deployment evidence, or phone trial evidence exists.
- PostgreSQL integration remains skipped unless `DATABASE_URL` is provided.
- This is an MVP governance foundation, not approval to collect or export real owner PII.

## Verification Commands

- API: `npm.cmd run verify`
- Miniapp: `node .\scripts\verify-miniapp.mjs`
- Unified root gate: `C:\Windows\System32\WindowsPowerShell\v1.0\powershell.exe -ExecutionPolicy Bypass -File scripts\verify.ps1`

