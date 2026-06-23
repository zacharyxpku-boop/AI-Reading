# Zhongcheng Wenshang Operations Rehearsal Gate

Generated at: 2026-06-23T23:13:23.062Z

Conclusion: OPERATIONS_REHEARSAL_READY

This gate runs the local miniapp data-source API rehearsal against an in-process API server. It proves the local MVP operations loop can execute through API contracts. It does not prove WeChat DevTools, real phone, deployed backend, PostgreSQL, legal/privacy, or first-event readiness.

## Checks

| ID | Check | Status | Evidence |
|---|---|---|---|
| api-flow-script | Local API operations flow script exists and covers the MVP loop | PASS | api-flow-check covers learning, share attribution, activity registration, check-in, course lead, conversion, organizer review, contribution, PMF, audit, and PII request boundaries. |
| api-flow-execution | Local API operations rehearsal executes successfully | PASS | api-flow-check exited 0. |
| success-marker | Rehearsal output contains success marker | PASS | Success marker found. |
| local-boundary | Gate preserves local-only boundary | PASS | This rehearsal must remain clearly local and must not be treated as WeChat DevTools, phone, deployed API, or real owner evidence. |

## Rehearsed Flow

- Operator publishes learning content.
- Member completes learning and creates a share link.
- New user enters through attribution and registers for an activity.
- Operator checks in the registration.
- Organizer sees only city-scoped masked registrations and assists check-in.
- Member submits a course lead.
- Operator marks follow-up and records a manual conversion.
- Member submits organizer application and operator reviews it.
- Contribution, attribution, PMF, audit logs, and PII request governance update from API state.

## Boundary

- This is local rehearsal evidence only.
- Do not use this gate as real owner activity evidence.
- Do not relabel the project as pilot-ready unless the final trial readiness gate passes with real external evidence.

## Raw Output

```text
Miniapp data source API flow check passed.
```

