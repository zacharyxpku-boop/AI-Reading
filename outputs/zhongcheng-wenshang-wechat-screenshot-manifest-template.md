# Zhongcheng Wenshang WeChat Screenshot Manifest Template

Status: template. Fill only after a real WeChat DevTools or authorized phone preview run.

This manifest maps screenshot evidence to the required WeChat evidence flows. It does not prove that WeChat DevTools, phone preview, backend deployment, real AppID, or legal/privacy approval exists.

## Submission Metadata

- Evidence owner:
- Tester:
- Date:
- Test type: DevTools / Phone Preview / Both
- WeChat AppID status:
- Miniapp project path:
- Backend API URL:
- Backend repository mode:
- WeChat evidence file:

## Screenshot Storage Rules

- Store screenshots in an approved secure evidence folder, not in public chat.
- Use redacted filenames or secure storage references.
- Do not include raw phone numbers, openid, unionid, session_key, JWT, AppSecret, database URL, access token, or private incident contacts.
- Do not use screenshots from H5 demo, browser mock, localhost-only evidence, or localStorage prototype as WeChat evidence.
- Do not mark screenshots as pilot evidence when `project.config.json` still uses `touristappid`.

## Flow Screenshot Map

Every required flow must have at least one screenshot reference or an explicit `NOT_RUN` status. Real controlled trial evidence requires every flow to be `PASS`.

| Flow ID | Required Flow | Screenshot Ref | Device/Tool | Result | Redaction Status | Notes |
|---|---|---|---|---|---|---|
| F01 | Import miniapp in WeChat DevTools | TODO | TODO | TODO | TODO | TODO |
| F02 | Home page loads and data source is API | TODO | TODO | TODO | TODO | TODO |
| F03 | WeChat login boundary or success is verified | TODO | TODO | TODO | TODO | TODO |
| F04 | Operator creates learning content | TODO | TODO | TODO | TODO | TODO |
| F05 | Member completes learning | TODO | TODO | TODO | TODO | TODO |
| F06 | Member creates share/source attribution | TODO | TODO | TODO | TODO | TODO |
| F07 | Operator creates offline activity | TODO | TODO | TODO | TODO | TODO |
| F08 | Member registers for activity with privacy consent | TODO | TODO | TODO | TODO | TODO |
| F09 | Operator check-in succeeds and member check-in fails | TODO | TODO | TODO | TODO | TODO |
| F10 | Member submits course lead with privacy consent | TODO | TODO | TODO | TODO | TODO |
| F11 | Operator marks follow-up and records manual conversion | TODO | TODO | TODO | TODO | TODO |
| F12 | Member contribution updates and stays non-cash | TODO | TODO | TODO | TODO | TODO |
| F13 | Attribution dashboard updates | TODO | TODO | TODO | TODO | TODO |
| F14 | Organizer application and review are verified | TODO | TODO | TODO | TODO | TODO |
| F15 | PMF metrics update from API state | TODO | TODO | TODO | TODO | TODO |
| F16 | Audit logs contain key actions and no PII leak | TODO | TODO | TODO | TODO | TODO |
| F17 | PII access request is recorded but does not grant full export | TODO | TODO | TODO | TODO | TODO |
| F18 | Data deletion/correction/withdrawal request is recorded and manually reviewed | TODO | TODO | TODO | TODO | TODO |

## Required Screenshot Count

Real controlled trial evidence requires at least 10 non-empty screenshot references, and every screenshot reference must map to a flow ID above.

| Metric | Required | Actual |
|---|---:|---:|
| Non-empty screenshot references | 10 | TODO |
| Required flow IDs covered | 18 | TODO |
| Screenshots passing redaction review | 10 | TODO |

## Hard Stop Review

| Hard Stop | Result | Evidence |
|---|---|---|
| Real AppID is used when claiming WeChat login success | TODO | TODO |
| `/auth/wechat-login` does not return 501 for real login test | TODO | TODO |
| Backend `/health` shows non-memory repository for real user data | TODO | TODO |
| Data source does not show MOCK during API verification | TODO | TODO |
| Member token cannot perform operator actions | TODO | TODO |
| No phone/openid/unionid appears in screenshots, logs, docs, or chat | TODO | TODO |
| Environment gate was run | TODO | TODO |
| Backend gate was run | TODO | TODO |

## Required Gate Results

| Gate | Required Result | Actual Result | Evidence File |
|---|---|---|---|
| Miniapp environment gate | `TRIAL_ENVIRONMENT_READY` | TODO | `outputs/zhongcheng-wenshang-trial-environment-gate.md` |
| Backend environment gate | `TRIAL_BACKEND_READY` | TODO | `outputs/zhongcheng-wenshang-trial-backend-gate.md` |
| Remote API smoke gate | `TRIAL_API_SMOKE_READY` | TODO | `outputs/zhongcheng-wenshang-trial-api-smoke-gate.md` |
| WeChat screenshot manifest gate | `WECHAT_SCREENSHOT_MANIFEST_READY` | TODO | `outputs/zhongcheng-wenshang-wechat-screenshot-manifest-gate.md` |
| WeChat evidence gate | `WECHAT_EVIDENCE_READY` | TODO | `outputs/zhongcheng-wenshang-wechat-evidence-gate.md` |

## Boundary

`WECHAT_SCREENSHOT_MANIFEST_READY` means only that the repository has a structured screenshot manifest template and verifier. It does not mean screenshots have been captured, reviewed, or accepted.
