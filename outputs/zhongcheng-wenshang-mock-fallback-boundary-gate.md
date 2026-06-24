# Zhongcheng Wenshang Mock Fallback Boundary Gate

Generated at: 2026-06-24T03:46:51.901Z

Conclusion: MOCK_FALLBACK_BOUNDARY_READY

This gate proves that the miniapp makes mock fallback an explicit development-only behavior and fails closed when the environment does not allow mock fallback. It does not prove real backend deployment, real WeChat login, PostgreSQL evidence, legal/privacy sign-off, or pilot readiness.

## Summary

- `development.allowMockFallback` is explicitly true for local development only.
- `production.allowMockFallback` is explicitly false.
- `withFallback` throws when API is unavailable and mock fallback is disabled.
- The trial environment runbook treats production mock fallback as a hard stop.

## Boundary

- Mock fallback is still allowed for local development and internal scaffolding checks.
- Mock fallback must not be used as real operations, pilot, PMF, attribution, registration, course lead, or check-in evidence.
- A real controlled trial still requires `TRIAL_ENVIRONMENT_READY`, `TRIAL_BACKEND_READY`, `TRIAL_API_SMOKE_READY`, WeChat evidence, legal/privacy sign-off, and data-protection evidence.

