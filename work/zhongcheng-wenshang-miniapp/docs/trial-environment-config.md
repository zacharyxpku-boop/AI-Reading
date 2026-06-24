# Zhongcheng Wenshang Miniapp Trial Environment Config

Status: configuration handoff for a controlled WeChat trial. This is not production approval.

## Purpose

Use this document when replacing local development settings with a real WeChat Mini Program AppID and a deployed HTTPS API for a controlled trial.

## Required Inputs

- Real enterprise WeChat Mini Program AppID.
- Approved deployed API origin, such as `https://api.example.com`.
- Approved trial CORS origin used by the backend.
- Passing API backend gate: `TRIAL_BACKEND_READY`.
- Passing remote API smoke gate: `TRIAL_API_SMOKE_READY`.
- Legal/privacy sign-off before collecting real owner personal data.

## Config Mapping

| Area | File Or Setting | Trial Value |
|---|---|---|
| WeChat AppID | `project.config.json` | Real enterprise mini program AppID, not `touristappid`. |
| Production API | `config/env.js` `production.apiBaseUrl` | Approved deployed HTTPS API origin. |
| Selected environment | `config/env.js` `getEnvironment()` | Return `environments.production` for the controlled trial build only. |
| Backend CORS | API `CORS_ORIGIN` | Approved HTTPS origin that matches the trial client. |
| Backend smoke | `TRIAL_API_BASE_URL` | Same deployed API origin used by the miniapp. |

## Example Miniapp Config Shape

Do not paste secrets into the miniapp. The miniapp only needs the public AppID and API origin.

```js
const environments = {
  development: {
    apiBaseUrl: "http://127.0.0.1:8787",
    mode: "development",
    allowMockFallback: true,
    allowDevLogin: true,
    warning: "Development API only. Do not use for real user pilot.",
  },
  production: {
    apiBaseUrl: "https://<deployed-api-origin>",
    mode: "production",
    allowMockFallback: false,
    allowDevLogin: false,
    warning: "Production API URL must be used only after backend, domain, HTTPS, privacy, and compliance are ready.",
  },
};

function getEnvironment() {
  return environments.production;
}
```

## Hard Stop Conditions

- `project.config.json` still uses `touristappid`.
- `production.apiBaseUrl` is empty, HTTP, localhost, or an example domain.
- `getEnvironment()` still returns the development environment for the trial build.
- `allowMockFallback` is true in the production environment.
- `allowDevLogin` is true in the production environment.
- API smoke gate does not show `TRIAL_API_SMOKE_READY`.
- WeChat DevTools or phone evidence is not filled.
- Legal/privacy sign-off is missing.

## Verification Commands

Run these from `work/zhongcheng-wenshang-miniapp`:

```powershell
node .\scripts\verify-trial-environment.mjs
node .\scripts\verify-wechat-evidence.mjs
node .\scripts\run-trial-gates.mjs --enforce
```

Required final pass condition:

- `outputs/zhongcheng-wenshang-trial-readiness-gate.md` says `READY_FOR_CONTROLLED_WECHAT_TRIAL`.

Until that is true, the correct label remains `NOT_READY_FOR_REAL_PILOT`.
