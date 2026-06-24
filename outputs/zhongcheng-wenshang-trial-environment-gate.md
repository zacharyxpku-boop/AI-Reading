# Zhongcheng Wenshang Miniapp Trial Environment Gate

Generated at: 2026-06-24T09:11:45.899Z

Conclusion: TRIAL_ENVIRONMENT_NOT_READY

This gate checks whether the miniapp is configured for a real controlled WeChat trial. It does not prove legal, privacy, payment, or production database readiness.

## Checks

| ID | Check | Status | Evidence |
|---|---|---|---|
| real-appid | Real enterprise WeChat AppID | FAIL | project.config.json appid=touristappid is not a real enterprise AppID. |
| production-api-https | Configured production HTTPS API | FAIL | production.apiBaseUrl=(empty) is not a usable HTTPS backend. |
| selected-production-mode | Selected runtime mode is production | FAIL | getEnvironment() returns mode=development. |
| production-mock-fallback-disabled | Production mock fallback is disabled | PASS | production.allowMockFallback=false. |
| production-dev-login-disabled | Production development login is disabled | PASS | production.allowDevLogin=false. |
| selected-production-api | Selected runtime API is production HTTPS | FAIL | selected apiBaseUrl=http://127.0.0.1:8787 is not production HTTPS. |
| environment-warnings | Development and production warnings exist | PASS | config/env.js explicitly warns about development API and production readiness. |

## Current Meaning

- FAIL means the app must stay in local development or internal preview only.
- PASS would only mean the miniapp environment points at a real AppID and HTTPS backend; it would still need login, database, evidence, and compliance gates.

## Required To Clear This Gate

- Replace `touristappid` with the company's real WeChat Mini Program AppID.
- Configure `production.apiBaseUrl` with the approved HTTPS backend domain.
- Make `getEnvironment()` select the production environment only for the controlled trial build.
- Keep `production.allowMockFallback=false`; mock fallback is development-only and cannot be used for trial evidence.
- Keep `production.allowDevLogin=false`; development login is not real WeChat authentication evidence.
- Keep localhost and development warnings out of any real owner-facing pilot build.

