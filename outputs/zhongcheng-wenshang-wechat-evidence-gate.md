# Zhongcheng Wenshang WeChat Evidence Gate

Generated at: 2026-06-24T06:40:03.868Z

Conclusion: WECHAT_EVIDENCE_NOT_READY

This gate checks the written WeChat DevTools/phone evidence package. It cannot open WeChat DevTools, inspect real devices, or verify screenshot pixels.

## Checks

| ID | Check | Status | Evidence |
|---|---|---|---|
| evidence-file | Filled evidence file exists | FAIL | Filled evidence file is missing. |
| template-v2 | Stable evidence template exists and covers privacy governance flows | PASS | outputs/zhongcheng-wenshang-wechat-trial-evidence-template-v2.md exists and includes PII access plus data rights request evidence rows. |
| not-template | Evidence is not an unfilled template | FAIL | No evidence file to inspect. |
| screenshot-count | At least 10 non-empty screenshot references | FAIL | Found 0 non-empty screenshot references. |
| screenshot-manifest | Screenshot manifest structural gate is ready | PASS | outputs/zhongcheng-wenshang-wechat-screenshot-manifest-gate.md says WECHAT_SCREENSHOT_MANIFEST_READY. |
| flow-pass-count | Required flow rows are marked PASS without gaps | FAIL | Found 0 required flow PASS rows; missing PASS for: F01, F02, F03, F04, F05, F06, F07, F08, F09, F10, F11, F12, F13, F14, F15, F16, F17, F18. |
| hard-stop-confirmation | Hard stop confirmations are marked PASS without gaps | FAIL | Missing hard stop PASS for: Real AppID is used when claiming WeChat login success; `/auth/wechat-login` does not return 501 for real login test; Backend `/health` shows non-memory repository for real user data; Data source does not show MOCK during API verification; Member token cannot perform operator actions; No phone/openid/unionid appears in public screenshots, logs, or docs; Environment gate was run; Backend gate was run. |
| gate-results | Environment/backend gate results are recorded | FAIL | Missing trial environment/backend gate status. |
| repository-mode | Repository mode is recorded | FAIL | Missing repository mode evidence. |
| required-statement | Required non-production statement exists | FAIL | Missing required non-production statement. |
| no-pii-leak | No obvious phone/openid/unionid leak | PASS | No obvious phone/openid/unionid pattern found. |
| conclusion-present | Final conclusion is present | FAIL | Missing final evidence conclusion. |

## Required To Clear This Gate

- Fill `outputs/zhongcheng-wenshang-wechat-trial-evidence.md` from a real DevTools or phone run.
- Include at least 10 non-empty screenshot references.
- Mark every hard stop confirmation PASS.
- Mark every required flow F01-F18 PASS or explicitly keep the final conclusion as not ready.
- Record trial environment/backend gate results and repository mode.
- Redact phone numbers, openid, unionid, secrets, and access tokens.

