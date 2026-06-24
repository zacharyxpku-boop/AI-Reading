# Zhongcheng Wenshang First Pilot Resource Request

Status: RESOURCE_REQUEST_PACKET_READY

This packet is the owner-facing request list for moving Zhongcheng Wenshang from local productization work toward a controlled WeChat Mini Program pilot. It is not evidence that the requested resources already exist, and it does not make the product pilot-ready or production-ready.

## Purpose

Create one clear entrypoint for the business owner, technical owner, operations owner, legal/privacy owner, and source-control owner to provide the external resources that Codex cannot create locally.

Use this packet before filling the evidence files. After each owner provides proof, copy only redacted proof into the mapped evidence file and rerun the mapped gate.

## Hard Boundary

- This packet does not replace `outputs/zhongcheng-wenshang-evidence-intake-checklist.md`.
- This packet does not mean `READY_FOR_CONTROLLED_WECHAT_TRIAL`.
- This packet does not mean `BUSINESS_DECISION_READY`.
- This packet does not mean `TECHNICAL_DEPLOYMENT_EVIDENCE_READY`.
- This packet does not mean `WECHAT_PLATFORM_EVIDENCE_READY`.
- This packet does not mean `DATA_PROTECTION_EVIDENCE_READY`.
- This packet does not mean `OPERATIONS_FIRST_EVENT_READY`.
- This packet does not mean `LEGAL_PRIVACY_SIGNOFF_READY`.
- This packet does not mean `SOURCE_CONTROL_READY`.
- This packet does not mean `REMOTE_REPOSITORY_EVIDENCE_READY`.
- Do not invite real restaurant or hotel owners, collect real owner PII, publish a WeChat version, enable payment, or promise regional income because this request packet exists.

## Owner Resource Requests

| Owner | Required resource | Why it is needed | Evidence file | Gate |
|---|---|---|---|---|
| Business owner | First pilot city and scope | Fixes where the first controlled pilot happens and what is excluded | `outputs/zhongcheng-wenshang-business-decision-evidence.md` | `verify-business-decision-evidence.mjs` |
| Business owner | No-payment first-release decision | Prevents accidental course payment, membership fee, rebate, or settlement claims | `outputs/zhongcheng-wenshang-business-decision-evidence.md` | `verify-business-decision-evidence.mjs` |
| Business owner | Organizer boundary and approval criteria | Keeps city organizer as service/operations role, not income promise | `outputs/zhongcheng-wenshang-business-decision-evidence.md` | `verify-business-decision-evidence.mjs` |
| Business owner | Pilot success criteria and stop criteria | Defines PMF learning window without claiming PMF early | `outputs/zhongcheng-wenshang-pilot-metrics-evidence.md` | `verify-pilot-metrics-evidence.mjs` |
| WeChat platform owner | Enterprise WeChat Mini Program AppID | Replaces `touristappid` and enables real platform configuration | `outputs/zhongcheng-wenshang-wechat-platform-evidence.md` | `verify-wechat-platform-evidence.mjs` |
| WeChat platform owner | Service category, legal domain, privacy guide, tester/developer roles, uploaded version | Proves platform setup beyond local DevTools | `outputs/zhongcheng-wenshang-wechat-platform-evidence.md` | `verify-wechat-platform-evidence.mjs` |
| Technical owner | Production HTTPS API URL | Replaces localhost and enables phone/WeChat trial traffic | `outputs/zhongcheng-wenshang-technical-deployment-evidence.md` | `verify-technical-deployment-evidence.mjs` |
| Technical owner | Deployed API environment variables | Proves production config, `DEV_LOGIN_ENABLED=false`, real CORS, JWT, and WeChat credentials exist | `outputs/zhongcheng-wenshang-technical-deployment-evidence.md` | `verify-technical-deployment-evidence.mjs` |
| Technical owner | PostgreSQL or approved database deployment | Replaces memory repository mode for real state | `outputs/zhongcheng-wenshang-technical-deployment-evidence.md` | `verify-technical-deployment-evidence.mjs` |
| Technical owner | Remote API smoke result against deployed HTTPS backend | Proves the external API is reachable beyond local tests | `outputs/zhongcheng-wenshang-technical-deployment-evidence.md` | `verify-technical-deployment-evidence.mjs` |
| Source-control owner | Approved remote origin URL, branch rule, reviewer access, CI run URL | Proves the technical team can continue from a shareable repository | `outputs/zhongcheng-wenshang-remote-repository-evidence.md` | `verify-remote-repository-evidence.mjs` |
| Data protection owner | Backup policy, restore drill, RTO/RPO, monitoring, audit retention | Required before real owner data enters the system | `outputs/zhongcheng-wenshang-data-protection-evidence.md` | `verify-data-protection-evidence.mjs` |
| Data protection owner | PII export expiry/revocation and data deletion/correction process | Required before full-phone export or owner data-rights handling | `outputs/zhongcheng-wenshang-data-protection-evidence.md` | `verify-data-protection-evidence.mjs` |
| Legal/privacy owner | Privacy policy, user agreement, data scope, member wording, organizer wording, points wording | Required before real owner personal data, membership language, or organizer language is used | `outputs/zhongcheng-wenshang-legal-privacy-signoff.md` | `verify-legal-privacy-signoff.mjs` |
| Operations owner | First event plan, redacted seed-owner summary, invitation script, check-in SOP, follow-up SOP | Required before a single-city offline activity can be invited through the miniapp | `outputs/zhongcheng-wenshang-operations-first-event-evidence.md` | `verify-operations-first-event.mjs` |
| Metrics owner | Measurement window, denominators, baselines, exclusions, targets | Required before claiming pilot learning, traction, or PMF signal | `outputs/zhongcheng-wenshang-pilot-metrics-evidence.md` | `verify-pilot-metrics-evidence.mjs` |

## Submission Order

1. Business owner confirms first city, no-payment boundary, organizer boundary, success criteria, and stop criteria.
2. Legal/privacy owner reviews data scope, wording, and PII handling before any real owner data is collected.
3. WeChat platform owner provides AppID and platform setup proof.
4. Technical owner deploys HTTPS API, production config, PostgreSQL, WeChat login credentials, and remote smoke proof.
5. Source-control owner pushes the clean release to an approved remote repository and records CI evidence.
6. Data protection owner completes backup, restore, monitoring, retention, PII access, and incident-response proof.
7. Operations owner prepares the first event evidence only after business, legal, technical, WeChat, and data-protection hard gates are ready.
8. Metrics owner fills measurement evidence only after the controlled pilot is approved and the measurement window is fixed.

## Redaction Rules

- Do not paste raw AppSecret, access tokens, JWT secrets, database URLs, session keys, openid, unionid, raw phone lists, or payment credentials into this repository.
- Use masked values, screenshots with secrets removed, hashed references, or signed summaries.
- Store real secrets only in the approved deployment platform or secret manager.
- Evidence files may contain proof labels, owner names/roles, approval dates, redacted screenshots, and command outputs with secrets removed.

## Command Order After Evidence Is Submitted

Run from the miniapp directory unless noted otherwise:

```powershell
node .\scripts\verify-business-decision-evidence.mjs
node .\scripts\verify-wechat-platform-evidence.mjs
node .\scripts\verify-technical-deployment-evidence.mjs
node .\scripts\verify-data-protection-evidence.mjs
node .\scripts\verify-legal-privacy-signoff.mjs
node .\scripts\verify-operations-first-event.mjs
node .\scripts\verify-pilot-metrics-evidence.mjs
node .\scripts\verify-remote-repository-evidence.mjs
node .\scripts\evidence-intake-status.mjs
node .\scripts\run-trial-gates.mjs
node .\scripts\trial-readiness-audit.mjs
```

Run the full repository verifier before any handoff claim:

```powershell
C:\Windows\System32\WindowsPowerShell\v1.0\powershell.exe -ExecutionPolicy Bypass -File scripts\verify.ps1
```

## Current Meaning

This packet means the project now has a single owner-facing resource request entrypoint. The current product remains `NOT_READY_FOR_REAL_PILOT` until the mapped evidence files are filled, the mapped gates pass, source control is ready, and the final readiness gate says `READY_FOR_CONTROLLED_WECHAT_TRIAL`.
