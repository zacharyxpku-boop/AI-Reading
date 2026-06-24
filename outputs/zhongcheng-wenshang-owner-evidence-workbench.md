# Zhongcheng Wenshang Owner Evidence Workbench

Status: OWNER_EVIDENCE_WORKBENCH_READY

This workbench converts the evidence intake checklist into an owner-facing execution board. It is not accepted evidence, does not approve any pilot, and does not make the project production-ready.

Current project label remains:

`NOT_READY_FOR_REAL_PILOT`

## Purpose

Use this as the evidence collection workbench for the first real review meeting. The goal is to move from broad missing-evidence lists into owner-specific packets that can be assigned, collected, redacted, reviewed, and verified.

This workbench does not replace:

- `outputs/zhongcheng-wenshang-evidence-intake-checklist.md`
- `outputs/zhongcheng-wenshang-evidence-intake-status-report.md`
- `outputs/zhongcheng-wenshang-first-pilot-resource-request.md`
- `outputs/zhongcheng-wenshang-accepted-evidence-template-pack.md`

## Hard Boundary

- This workbench does not mean `BUSINESS_DECISION_READY`.
- This workbench does not mean `TECHNICAL_DEPLOYMENT_EVIDENCE_READY`.
- This workbench does not mean `WECHAT_PLATFORM_EVIDENCE_READY`.
- This workbench does not mean `WECHAT_EVIDENCE_READY`.
- This workbench does not mean `DATA_PROTECTION_EVIDENCE_READY`.
- This workbench does not mean `OPERATIONS_FIRST_EVENT_READY`.
- This workbench does not mean `LEGAL_PRIVACY_SIGNOFF_READY`.
- This workbench does not mean `PILOT_METRICS_EVIDENCE_READY`.
- This workbench does not mean `REMOTE_REPOSITORY_EVIDENCE_READY`.
- This workbench does not mean `SOURCE_CONTROL_READY`.
- This workbench does not mean `READY_FOR_CONTROLLED_WECHAT_TRIAL`.
- This workbench does not permit collecting real restaurant or hotel owner PII.
- This workbench does not permit inviting real users.
- This workbench does not permit publishing WeChat versions.
- This workbench does not permit enabling payment.
- This workbench does not permit organizer income claims.

## 48-Hour Evidence Kickoff Board

| Priority | Owner | Evidence Packet | First Acceptable Output | Target Gate |
|---:|---|---|---|---|
| 1 | Business Owner | First trial city, AppID ownership, no-payment decision, organizer boundary, pilot success criteria | `outputs/zhongcheng-wenshang-business-decision-evidence.md` filled with redacted proof and owner approval | `BUSINESS_DECISION_READY` |
| 2 | Legal And Compliance | Privacy policy, user agreement, organizer agreement, PII process, member benefit wording, points wording | `outputs/zhongcheng-wenshang-legal-privacy-signoff.md` filled with approved wording and rejected mechanisms | `LEGAL_PRIVACY_SIGNOFF_READY` |
| 3 | Technical | Remote origin, CI run URL, production HTTPS API, PostgreSQL, WeChat credentials, production miniapp config | `outputs/zhongcheng-wenshang-technical-deployment-evidence.md` and `outputs/zhongcheng-wenshang-remote-repository-evidence.md` filled with redacted proof | `TECHNICAL_DEPLOYMENT_EVIDENCE_READY`, `REMOTE_REPOSITORY_EVIDENCE_READY` |
| 4 | WeChat Platform Owner | AppID platform setup, service category, legal domain, privacy guide, tester/developer roles, upload version, payment boundary | `outputs/zhongcheng-wenshang-wechat-platform-evidence.md` filled with redacted platform proof | `WECHAT_PLATFORM_EVIDENCE_READY` |
| 5 | Data Protection Owner | Backup policy, restore drill, RTO/RPO, monitoring, audit retention, PII export/revocation, data rights, incident escalation | `outputs/zhongcheng-wenshang-data-protection-evidence.md` filled with redacted operational proof | `DATA_PROTECTION_EVIDENCE_READY` |
| 6 | Operations Owner | First event topic, venue, host, seed owner count/segment, invitation script, check-in SOP, follow-up SOP, organizer criteria | `outputs/zhongcheng-wenshang-operations-first-event-evidence.md` filled with redacted event proof | `OPERATIONS_FIRST_EVENT_READY` |
| 7 | Metrics Owner | Measurement window, denominators, targets, baselines, exclusions, reviewer notes | `outputs/zhongcheng-wenshang-pilot-metrics-evidence.md` filled only after hard gates and first event proof exist | `PILOT_METRICS_EVIDENCE_READY` |

## Owner Packets

### Business Owner Packet

Required source files:

- `outputs/zhongcheng-wenshang-business-decision-evidence-template.md`
- `outputs/zhongcheng-wenshang-owner-decision-evidence-runbook.md`
- `outputs/zhongcheng-wenshang-first-pilot-resource-request.md`

Required decisions:

- First trial city and scope.
- WeChat Mini Program AppID ownership.
- No-payment first release decision.
- Organizer boundary as service/review/operations role only.
- Pilot success criteria with measurable targets.

Run after packet is filled:

```powershell
node .\scripts\verify-business-decision-evidence.mjs
```

### Legal And Compliance Packet

Required source files:

- `outputs/zhongcheng-wenshang-legal-privacy-signoff-template.md`
- `outputs/zhongcheng-wenshang-legal-privacy-wording-pack.md`
- `outputs/zhongcheng-wenshang-compliance-review.md`

Required approvals and rejections:

- Privacy policy.
- User agreement.
- Personal-data scope.
- Organizer agreement.
- Member benefit wording.
- Points/contribution wording.
- Course consultation wording.
- PII access process.
- Explicit rejection of multi-level distribution, team commission, pull-head income, permanent regional income, guaranteed return, cash-equivalent points, and automatic settlement.

Run after packet is filled:

```powershell
node .\scripts\verify-legal-privacy-signoff.mjs
```

### Technical Packet

Required source files:

- `outputs/zhongcheng-wenshang-technical-deployment-evidence-template.md`
- `outputs/zhongcheng-wenshang-technical-deployment-evidence-runbook.md`
- `outputs/zhongcheng-wenshang-remote-repository-evidence-template.md`
- `outputs/zhongcheng-wenshang-remote-repository-handoff-runbook.md`
- `outputs/zhongcheng-wenshang-technical-go-live-handoff-pack.md`

Required proof:

- Approved remote origin URL, branch rule, reviewer access, and successful CI run URL.
- Production HTTPS API URL.
- `NODE_ENV=production`.
- `DATA_STORE=postgres`.
- `DEV_LOGIN_ENABLED=false`.
- Approved CORS origin.
- PostgreSQL or approved database deployment.
- WeChat code2Session credentials configured in secret store.
- Strong `JWT_SECRET` configured in secret store.
- Remote smoke proof.
- Miniapp real AppID and production `apiBaseUrl`.

Run after packet is filled:

```powershell
npm.cmd run verify:trial-backend
npm.cmd run verify:trial-smoke
node .\scripts\verify-trial-environment.mjs
node .\scripts\verify-technical-deployment-evidence.mjs
node .\scripts\verify-remote-repository-evidence.mjs
node .\scripts\verify-source-control-readiness.mjs
```

### WeChat Platform Packet

Required source files:

- `outputs/zhongcheng-wenshang-wechat-platform-evidence-template.md`
- `work/zhongcheng-wenshang-miniapp/docs/wechat-platform-submission-runbook.md`
- `outputs/zhongcheng-wenshang-wechat-trial-evidence-template-v2.md`

Required proof:

- AppID ownership.
- Mini Program category.
- Request legal domain.
- ICP/domain/HTTPS proof.
- Privacy protection guide.
- User agreement and privacy policy URLs.
- Developer/tester roles.
- Upload version.
- WeChat Pay disabled or legally approved boundary.
- DevTools or phone evidence package.

Run after packet is filled:

```powershell
node .\scripts\verify-wechat-evidence.mjs
node .\scripts\verify-wechat-platform-evidence.mjs
```

### Data Protection Packet

Required source files:

- `outputs/zhongcheng-wenshang-data-protection-evidence-template.md`
- `work/zhongcheng-wenshang-api/docs/data-protection-trial-runbook.md`
- `work/zhongcheng-wenshang-api/docs/backup-restore-drill.md`

Required proof:

- Backup policy.
- Backup retention.
- Restore drill.
- RTO/RPO.
- Monitoring owner.
- API health/error monitoring.
- Audit log retention.
- PII export tracking.
- PII expiry/revocation.
- Data deletion/correction process.
- Incident escalation.
- Redaction review.

Run after packet is filled:

```powershell
node .\scripts\verify-data-protection-evidence.mjs
```

### Operations Packet

Required source files:

- `outputs/zhongcheng-wenshang-operations-first-event-evidence-template.md`
- `outputs/zhongcheng-wenshang-operations-first-event-evidence-runbook.md`
- `outputs/zhongcheng-wenshang-first-event-sop-pack.md`
- `outputs/zhongcheng-wenshang-pilot-ops-playbook.md`

Required proof:

- First event topic.
- Venue and host.
- Redacted seed owner count and segmentation, not raw phone lists.
- Invitation script.
- Check-in SOP.
- Follow-up SOP.
- Organizer candidate criteria without income promise.

Run after packet is filled:

```powershell
node .\scripts\verify-operations-first-event.mjs
```

### Metrics Packet

Required source files:

- `outputs/zhongcheng-wenshang-pilot-metrics-evidence-template.md`
- `outputs/zhongcheng-wenshang-pilot-metrics-evidence-runbook.md`

Required proof:

- Measurement window.
- Metric definitions.
- Source of truth.
- Denominator.
- Numeric targets.
- Current baselines.
- Exclusion rules.
- Reviewer owners.

Run after packet is filled:

```powershell
node .\scripts\verify-pilot-metrics-evidence.mjs
```

## Redaction Rules

Never paste these values into this repository:

- Raw AppSecret.
- Access tokens.
- JWT secrets.
- database URLs with passwords.
- session_key.
- openid.
- unionid.
- raw phone numbers.
- owner contact lists.
- payment credentials.

Use masked screenshots, redacted command output, gate report paths, reviewer notes, version references, export IDs, and aggregate counts instead.

## Review Meeting Flow

1. Start with `outputs/zhongcheng-wenshang-current-status-dashboard.md`.
2. Confirm the label remains `NOT_READY_FOR_REAL_PILOT`.
3. Assign one accountable owner for each packet in this workbench.
4. Collect only redacted proof into the mapped evidence file.
5. Rerun the mapped gate for the packet.
6. Rerun `node .\scripts\evidence-intake-status.mjs`.
7. Rerun `node .\scripts\run-trial-gates.mjs`.
8. Rerun `node .\scripts\trial-readiness-audit.mjs`.
9. Do not invite real restaurant or hotel owners until the final readiness gate says `READY_FOR_CONTROLLED_WECHAT_TRIAL`.

## Final Boundary

This workbench can become `OWNER_EVIDENCE_WORKBENCH_READY`.

- It does not fill any evidence file.
- It does not approve any legal document.
- It does not configure any WeChat platform resource.
- It does not deploy any backend.
- It does not create any remote repository.
- It does not prove any phone test.
- It does not clear any PII/data-protection control.
- It does not authorize a real external pilot.
