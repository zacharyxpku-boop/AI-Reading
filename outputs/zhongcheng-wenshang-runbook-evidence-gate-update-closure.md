# Zhongcheng Wenshang Runbook Evidence Gate Update Closure

Date: 2026-06-24

## What Was Completed

- Updated the WeChat DevTools and phone trial runbook to connect manual evidence capture with automated gates.
- Added backend trial gate instructions to the runbook with `verify:trial-backend`.
- Added miniapp trial environment gate instructions with `verify-trial-environment.mjs`.
- Added WeChat evidence gate instructions with `verify-wechat-evidence.mjs`.
- Pointed the evidence package workflow to `zhongcheng-wenshang-wechat-trial-evidence-template-v2.md`.
- Corrected the runbook page count from 7 to 8 miniapp pages.
- Strengthened `verify-miniapp.mjs` so future changes must preserve the trial gate markers in the runbook.

## Files Changed

- `work/zhongcheng-wenshang-miniapp/docs/wechat-devtools-trial-runbook.md`
- `work/zhongcheng-wenshang-miniapp/scripts/verify-miniapp.mjs`

## Verification

Passed:

- `node .\scripts\verify-miniapp.mjs`
- `npm.cmd run verify`

Generated expected not-ready gate reports:

- `node .\scripts\verify-trial-environment.mjs`
  - Status: `TRIAL_ENVIRONMENT_NOT_READY`
- `node .\scripts\verify-wechat-evidence.mjs`
  - Status: `WECHAT_EVIDENCE_NOT_READY`
- `node .\scripts\trial-readiness-audit.mjs`
  - Status: `NOT_READY_FOR_REAL_PILOT`
- `npm.cmd run verify:trial-backend`
  - Status: `TRIAL_BACKEND_NOT_READY`

## Current Truth

This update improves the evidence and handoff process. It does not make the mini program ready for a real external pilot.

The project still cannot be called pilot-ready because the current workspace still lacks:

- Real WeChat Mini Program AppID.
- Production HTTPS API base URL selected in miniapp config.
- Production backend environment with PostgreSQL mode.
- Real `DATABASE_URL`, `JWT_SECRET`, `WECHAT_APP_ID`, and `WECHAT_APP_SECRET`.
- Filled DevTools or phone evidence file at `outputs/zhongcheng-wenshang-wechat-trial-evidence.md`.
- Privacy/legal sign-off for real user data and member benefit rules.

## Next Highest-Value Step

Build an API deployment smoke-test gate that can run against a provided trial backend URL and verify:

- `/health` is reachable over HTTPS.
- Repository mode is recorded.
- CORS origin matches the miniapp domain.
- WeChat login boundary is explicit.
- Dev login is not exposed in a trial/production environment.
- No obvious raw PII or secrets appear in health/error output.

This should produce another not-ready/ready report instead of relying on manual claims.
