# Zhongcheng Wenshang WeChat Trial Evidence Template

Status: TEMPLATE_NOT_FILLED

This file is a required evidence package template. Copy its sections into `outputs/zhongcheng-wenshang-wechat-trial-evidence.md` after a real WeChat DevTools or phone run. Do not mark a pilot ready with this template alone.

## Run Metadata

- Run date:
- Evidence owner:
- Tester:
- Test type: DevTools / Phone Preview / Both
- WeChat AppID status: real enterprise AppID / test AppID / touristappid
- Miniapp project path:
- Backend API URL:
- Backend repository mode: postgres / memory
- Backend gate result: TRIAL_BACKEND_READY / TRIAL_BACKEND_NOT_READY
- Miniapp environment gate result: TRIAL_ENVIRONMENT_READY / TRIAL_ENVIRONMENT_NOT_READY
- Readiness gate result: READY_FOR_CONTROLLED_WECHAT_TRIAL / NOT_READY_FOR_REAL_PILOT

## Hard Stop Confirmation

Mark each item as PASS or FAIL.

| Gate | Result | Evidence |
|---|---|---|
| Real AppID is used when claiming WeChat login success | TODO | |
| `/auth/wechat-login` does not return 501 for real login test | TODO | |
| Backend `/health` shows non-memory repository for real user data | TODO | |
| Data source does not show MOCK during API verification | TODO | |
| Member token cannot perform operator actions | TODO | |
| No phone/openid/unionid appears in public screenshots, logs, or docs | TODO | |
| Environment gate was run | TODO | |
| Backend gate was run | TODO | |

## Required Flow Evidence

Use PASS, FAIL, or NOT_RUN. Real pilot requires PASS for every required flow.

| Flow ID | Flow | Result | Screenshot Ref | Notes |
|---|---|---|---|---|
| F01 | Import miniapp in WeChat DevTools | TODO | screenshot: | |
| F02 | Home page loads and data source is API | TODO | screenshot: | |
| F03 | WeChat login boundary or success is verified | TODO | screenshot: | |
| F04 | Operator creates learning content | TODO | screenshot: | |
| F05 | Member completes learning | TODO | screenshot: | |
| F06 | Member creates share/source attribution | TODO | screenshot: | |
| F07 | Operator creates offline activity | TODO | screenshot: | |
| F08 | Member registers for activity with privacy consent | TODO | screenshot: | |
| F09 | Operator check-in succeeds and member check-in fails | TODO | screenshot: | |
| F10 | Member submits course lead with privacy consent | TODO | screenshot: | |
| F11 | Operator marks follow-up and records manual conversion | TODO | screenshot: | |
| F12 | Member contribution updates and stays non-cash | TODO | screenshot: | |
| F13 | Attribution dashboard updates | TODO | screenshot: | |
| F14 | Organizer application and review are verified | TODO | screenshot: | |
| F15 | PMF metrics update from API state | TODO | screenshot: | |
| F16 | Audit logs contain key actions and no PII leak | TODO | screenshot: | |
| F17 | PII access request is recorded but does not grant full export | TODO | screenshot: | |
| F18 | Data deletion/correction/withdrawal request is recorded and manually reviewed | TODO | screenshot: | |

## Device and Build Evidence

Use real WeChat DevTools or phone preview evidence. Each row must include a screenshot/device/devtools/phone/preview/evidence/review reference, reviewer, date, and `Ready` status.

| Item | Evidence Reference | Reviewer | Date | Status |
|---|---|---|---|---|
| WeChat DevTools version and project import evidence | TODO | TODO | TODO | Missing |
| Phone preview device model or emulator profile | TODO | TODO | TODO | Missing |
| Miniapp upload or preview version evidence | TODO | TODO | TODO | Missing |
| Evidence reviewer confirms screenshots belong to this build | TODO | TODO | TODO | Missing |

## API and Data Source Evidence

Use redacted console, network, backend gate, or screenshot evidence that the miniapp is using the intended API path.

| Item | Evidence Reference | Reviewer | Date | Status |
|---|---|---|---|---|
| API base URL visible or recorded as production HTTPS | TODO | TODO | TODO | Missing |
| Home page data source shows API not MOCK | TODO | TODO | TODO | Missing |
| Network evidence for login or auth boundary | TODO | TODO | TODO | Missing |
| Backend /health repository mode captured | TODO | TODO | TODO | Missing |

## Share Attribution Evidence

Use evidence from the actual share/QR entry path and operator attribution view.

| Item | Evidence Reference | Reviewer | Date | Status |
|---|---|---|---|---|
| Share link or QR entry contains source attribution | TODO | TODO | TODO | Missing |
| New user entry preserves source member | TODO | TODO | TODO | Missing |
| Registration record shows attribution source | TODO | TODO | TODO | Missing |
| Operator dashboard shows attribution update | TODO | TODO | TODO | Missing |

## Privacy and Data Rights Evidence

Use evidence that privacy consent and manual data-rights flows are shown and audited without exposing raw PII.

| Item | Evidence Reference | Reviewer | Date | Status |
|---|---|---|---|---|
| Activity registration privacy consent captured | TODO | TODO | TODO | Missing |
| Course lead privacy consent captured | TODO | TODO | TODO | Missing |
| PII access request limited and audited | TODO | TODO | TODO | Missing |
| Deletion correction withdrawal request reviewed manually | TODO | TODO | TODO | Missing |

## Screenshot Inventory

Real pilot evidence requires at least 10 screenshot references. Use redacted filenames or local secure storage paths, not images that expose phone/openid/unionid.

Fill `outputs/zhongcheng-wenshang-wechat-screenshot-manifest-template.md` before this section is reviewed. The screenshot manifest structural gate must show `WECHAT_SCREENSHOT_MANIFEST_READY`; this proves only that the screenshot evidence format exists, not that screenshots are accepted.

- screenshot:
- screenshot:
- screenshot:
- screenshot:
- screenshot:
- screenshot:
- screenshot:
- screenshot:
- screenshot:
- screenshot:

## Command Evidence

Paste redacted command summaries, not secrets.

```text
npm.cmd run verify
node .\scripts\verify-miniapp.mjs
node .\scripts\api-flow-check.mjs
node .\scripts\verify-trial-environment.mjs
node .\scripts\verify-wechat-screenshot-manifest.mjs
npm.cmd run verify:trial-backend
node .\scripts\trial-readiness-audit.mjs
```

## Console And Network Summary

- Console errors:
- Network failures:
- API base URL:
- `/health` response summary:
- Repository mode:

## Final Evidence Conclusion

Choose one:

- NOT_READY_FOR_REAL_PILOT
- INTERNAL_TECHNICAL_PREVIEW_ONLY
- READY_FOR_CONTROLLED_WECHAT_TRIAL

Required statement:

This is not production-ready unless all hard stop conditions are cleared.

Evidence owner signature:

Business owner acknowledgement:

## Forbidden Evidence

Do not use sample-only, template-only, draft, screenshot-only, manual-note-only, local H5 screenshot, mock data source, or Playwright-only proof as real WeChat evidence.
