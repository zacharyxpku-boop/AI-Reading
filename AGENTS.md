# Zhongcheng Wenshang Mini Program Handoff Rules

This repository is a productization workspace for the Zhongcheng Wenshang Academy mini program.

## Product Boundary

- Do not describe the current project as production-ready or ready for a real external pilot.
- Do not package the H5 prototype, local mock data, localStorage, dev login, screenshots, or green local tests as proof of real WeChat pilot readiness.
- The current label is controlled by `outputs/zhongcheng-wenshang-trial-readiness-gate.md`.
- Real pilot readiness requires real WeChat AppID, HTTPS backend, production config, PostgreSQL or approved database, WeChat login evidence, WeChat DevTools or phone evidence, business approval, operations evidence, source-control handoff, and legal/privacy sign-off.
- Payment, paid membership, online course payment, automatic rebate, team commission, cash-equivalent points, and permanent regional income promises are out of scope until legal review approves them.

## Repository Map

- `work/zhongcheng-wenshang-api`: Node API scaffold, PostgreSQL repository layer, backend gates, container handoff, and API tests.
- `work/zhongcheng-wenshang-miniapp`: Native WeChat Mini Program scaffold, API data source, pages, runbooks, readiness gates, and unified trial gate.
- `work/zhongcheng-wenshang-demo`: H5/React prototype retained as migration reference, not the final mini program.
- `outputs`: PRD, audits, handoff packets, evidence templates, gate reports, closures, screenshots, and status dashboards.

## Verification

Run the root verifier from repository root:

```powershell
C:\Windows\System32\WindowsPowerShell\v1.0\powershell.exe -ExecutionPolicy Bypass -File scripts\verify.ps1
```

The verifier runs API checks, miniapp structural checks, source/provenance checks, the unified trial gate, and dashboard/readiness refreshes. It is expected to keep the final label as `NOT_READY_FOR_REAL_PILOT` until real external evidence exists.

Use project-specific commands when debugging:

```powershell
cd work\zhongcheng-wenshang-api
npm.cmd run verify
npm.cmd run verify:trial-backend
npm.cmd run verify:trial-smoke

cd ..\zhongcheng-wenshang-miniapp
node .\scripts\verify-miniapp.mjs
node .\scripts\run-trial-gates.mjs
node .\scripts\trial-readiness-audit.mjs
```

## Editing Rules

- Keep changes scoped to API, miniapp, handoff docs, evidence gates, or outputs required by the current task.
- Do not commit `node_modules`, build outputs, local `.env`, secrets, raw phone numbers, openid/unionid/session_key, access tokens, or raw database URLs.
- When adding a new gate or handoff artifact, wire it into the unified trial gate, current status dashboard, handoff artifact manifest, and release review packet when relevant.
- After modifying gates or handoff artifacts, rerun `scripts\verify.ps1` and commit regenerated reports only when they are useful handoff evidence.

## Source Control

- Local provenance exists, but full source-control readiness still requires an approved remote `origin`.
- CI workflow template exists, but real CI evidence still requires an approved remote repository and a successful remote CI run URL.
- Remote repository evidence must be recorded in `outputs/zhongcheng-wenshang-remote-repository-evidence.md` before treating source control as external handoff evidence.
- Keep source files clean at handoff. Regenerated `outputs/` gate reports may change during audits; commit the final report set before external handoff.
- Do not claim `SOURCE_CONTROL_READY` until `outputs/zhongcheng-wenshang-source-control-readiness-gate.md` says so.

## Final Readiness Rule

The goal is not complete until the final readiness gate is backed by real evidence. If any required gate is not ready, report the blocker honestly and continue improving the next highest-value control or implementation slice.
