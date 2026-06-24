# Zhongcheng Wenshang Dev Login Boundary Gate

Generated at: 2026-06-24T04:15:24.041Z

Conclusion: DEV_LOGIN_BOUNDARY_READY

This gate proves that miniapp development login is explicitly limited to the development environment and fails closed when the environment does not allow it. It does not prove real WeChat login, deployed HTTPS backend, PostgreSQL evidence, legal/privacy sign-off, or pilot readiness.

## Summary

- `development.allowDevLogin` is explicitly true for local development only.
- `production.allowDevLogin` is explicitly false.
- `ensureDevLogin` throws when development login is disabled.
- The trial environment runbook treats production dev-login as a hard stop.

## Boundary

- Dev login is still allowed for local development and internal scaffolding checks.
- Dev login must not be used as real authentication, role, permission, member, organizer, operator, or compliance evidence.
- A real controlled trial still requires WeChat `wx.login`, server-side `code2Session`, production JWT, deployed HTTPS API, and filled WeChat evidence.

