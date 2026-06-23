# Zhongcheng Wenshang Trial Deployment Handoff Closure

Date: 2026-06-24

## What Was Completed

- Added a technical handoff runbook for preparing a real controlled-trial backend.
- The runbook defines hard stops for fake/local deployment states.
- The runbook lists required business, technical, and operations inputs.
- The runbook defines trial backend environment variables without storing real secrets.
- The runbook defines migration, deployment, backend gate, remote smoke gate, miniapp environment gate, WeChat evidence gate, and final readiness audit sequence.
- The runbook defines evidence package attachments, rollback plan, and data-handling rules.
- API README now points technical owners to the handoff before any owner-facing backend.
- API verification now requires the handoff file and key deployment markers.
- Miniapp WeChat DevTools runbook now cross-links to the API handoff.
- Miniapp verification now requires that cross-link.
- Trial readiness audit now recognizes the handoff as supporting evidence.

## Files Changed

- `work/zhongcheng-wenshang-api/docs/trial-deployment-handoff.md`
- `work/zhongcheng-wenshang-api/README.md`
- `work/zhongcheng-wenshang-api/scripts/verify-api.mjs`
- `work/zhongcheng-wenshang-miniapp/docs/wechat-devtools-trial-runbook.md`
- `work/zhongcheng-wenshang-miniapp/scripts/verify-miniapp.mjs`
- `work/zhongcheng-wenshang-miniapp/scripts/trial-readiness-audit.mjs`

## Verification

Passed:

- `npm.cmd run verify`
  - 19 tests passed.
  - PostgreSQL integration remains skipped because `DATABASE_URL` is not configured.
- `node .\scripts\verify-miniapp.mjs`

Generated expected not-ready reports:

- `npm.cmd run verify:trial-backend`
  - Status: `TRIAL_BACKEND_NOT_READY`
- `npm.cmd run verify:trial-smoke`
  - Status: `TRIAL_API_SMOKE_NOT_READY`
- `node .\scripts\verify-wechat-evidence.mjs`
  - Status: `WECHAT_EVIDENCE_NOT_READY`
- `node .\scripts\trial-readiness-audit.mjs`
  - Status: `NOT_READY_FOR_REAL_PILOT`

## Current Truth

This handoff makes the technical deployment path clearer and more auditable. It does not make the product ready for real external pilot users.

The project still lacks:

- Real deployed HTTPS API.
- Real enterprise WeChat Mini Program AppID.
- Production PostgreSQL credentials and verified migrations.
- Filled WeChat DevTools or phone evidence package.
- Legal/privacy sign-off for real personal-data collection and member/organizer benefit wording.
- Passing final readiness gate.

## Next Highest-Value Step

Add a release-review packet index that gathers all gate reports, closure documents, launch readiness notes, compliance notes, backlog, and next-30-day plan into one owner-facing review file. This will make it easier for the business owner, operations, legal, and technical team to see what is complete, what is still simulated, what is blocked by external credentials, and who owns each next action.
