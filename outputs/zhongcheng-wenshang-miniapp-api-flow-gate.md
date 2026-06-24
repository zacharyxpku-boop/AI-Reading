# Zhongcheng Wenshang Miniapp API Flow Gate

Generated at: 2026-06-24T08:39:43.179Z

Conclusion: MINIAPP_API_FLOW_READY

This gate runs the miniapp data-source API flow against an in-process local API server. It proves that the current miniapp service layer can exercise the local MVP business loop through API contracts. It does not prove WeChat login, real devices, deployed infrastructure, PostgreSQL, legal/privacy approval, or real owner pilot readiness.

## Checks

| ID | Check | Status | Evidence |
|---|---|---|---|
| flow-markers | Miniapp API flow covers the MVP closed loop | PASS | The script covers learning, sharing, attribution, registration, check-in, organizer scope, course lead, manual conversion, organizer review, contribution, PMF, audit, PII access, and data-rights flows. |
| flow-executes | Miniapp API flow executes successfully | PASS | api-flow-check exited 0. |
| success-marker | Flow output contains success marker | PASS | Success marker found. |
| root-entrypoint | Root verification runs this gate | PASS | scripts/verify.ps1 invokes verify-miniapp-api-flow-gate.mjs. |
| unified-entrypoint | Unified trial gate runs this gate | PASS | run-trial-gates.mjs invokes verify-miniapp-api-flow-gate.mjs. |
| local-boundary | Gate keeps local-only boundary explicit | PASS | This gate is local API contract evidence only; it is not WeChat DevTools, real-device, deployed API, PostgreSQL, legal/privacy, or real owner pilot evidence. |

## Covered Local Flow

- Operator creates learning content and activity.
- Member completes learning, creates share link, and carries attribution into registration and course lead.
- Operator sees registrations, checks in owners, follows course lead, and records manual conversion.
- Organizer sees only city-scoped masked registrations and can assist check-in inside scope.
- Member contribution, attribution summary, PMF metrics, audit logs, PII access, and data-rights governance update from API state.

## Boundary

- This is local contract and service-layer evidence only.
- It must not be used as proof of WeChat DevTools, phone, deployed backend, PostgreSQL, WeChat login, or real event evidence.
- Final product label must remain `NOT_READY_FOR_REAL_PILOT` until the final readiness gate passes with real external evidence.

## Raw Output

```text
Miniapp data source API flow check passed.
```

