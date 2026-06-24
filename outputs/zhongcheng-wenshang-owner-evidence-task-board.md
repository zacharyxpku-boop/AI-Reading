# Zhongcheng Wenshang Owner Evidence Task Board

Status: OWNER_EVIDENCE_TASK_BOARD_READY

This task board is generated from `outputs/zhongcheng-wenshang-evidence-intake-checklist.md`. It assigns IDs and priorities to missing evidence items, but it is not evidence and does not approve any real pilot.

Current project label remains `NOT_READY_FOR_REAL_PILOT`.

## Boundary

- This task board does not mean any evidence file has been filled.
- This task board does not mean any legal, WeChat, deployment, operations, data-protection, source-control, or pilot-readiness gate is ready.
- Do not paste raw phone numbers, openid, unionid, session_key, AppSecret, access tokens, JWT secrets, database URLs with passwords, payment credentials, or owner contact lists into this board.
- Do not invite real users, collect real restaurant or hotel owner PII, publish a WeChat version, enable payment, or promise organizer income because this board exists.

## Summary

- Total tasks: 49
- Missing tasks: 49
- Completed tasks: 0
- Required final label before real pilot: `READY_FOR_CONTROLLED_WECHAT_TRIAL`

| Owner | Total | Missing | Completed |
|---|---:|---:|---:|
| Business Owner | 5 | 5 | 0 |
| Technical | 29 | 29 | 0 |
| Operations | 7 | 7 | 0 |
| Legal And Compliance | 8 | 8 | 0 |

## Highest Impact Tasks

| Rank | Task ID | Owner | Item | Blocks | Evidence Needed | Rerun / Review |
|---:|---|---|---|---|---|---|
| 1 | BUS-02 | Business Owner | WeChat Mini Program AppID ownership | BUSINESS_DECISION_READY, TRIAL_ENVIRONMENT_READY, TECHNICAL_DEPLOYMENT_EVIDENCE_READY, WECHAT_PLATFORM_EVIDENCE_READY | Redacted AppID screenshot or platform note. | Review packet / owner sign-off |
| 2 | LEGAL-01 | Legal And Compliance | Privacy policy | WECHAT_PLATFORM_EVIDENCE_READY, LEGAL_PRIVACY_SIGNOFF_READY, READY_FOR_CONTROLLED_WECHAT_TRIAL | Signed or accountable approval note. | Review packet / owner sign-off |
| 3 | LEGAL-02 | Legal And Compliance | User agreement | WECHAT_PLATFORM_EVIDENCE_READY, LEGAL_PRIVACY_SIGNOFF_READY, READY_FOR_CONTROLLED_WECHAT_TRIAL | Signed or accountable approval note. | Review packet / owner sign-off |
| 4 | TECH-01 | Technical | Production HTTPS API URL | TRIAL_API_SMOKE_READY, TRIAL_ENVIRONMENT_READY, TECHNICAL_DEPLOYMENT_EVIDENCE_READY | Redacted URL note and smoke gate report. | npm.cmd run verify:trial-smoke |
| 5 | TECH-07 | Technical | Miniapp production config | TRIAL_ENVIRONMENT_READY, TECHNICAL_DEPLOYMENT_EVIDENCE_READY, WECHAT_EVIDENCE_READY | Environment gate report. | node .\scripts\verify-trial-environment.mjs |
| 6 | BUS-01 | Business Owner | First trial city | BUSINESS_DECISION_READY, READY_FOR_CONTROLLED_WECHAT_TRIAL | Written decision note. | Review packet / owner sign-off |
| 7 | BUS-05 | Business Owner | Pilot success criteria | BUSINESS_DECISION_READY, READY_FOR_CONTROLLED_WECHAT_TRIAL | Written metric note. | Review packet / owner sign-off |
| 8 | LEGAL-05 | Legal And Compliance | Organizer agreement | LEGAL_PRIVACY_SIGNOFF_READY, READY_FOR_CONTROLLED_WECHAT_TRIAL | Approval note. | Review packet / owner sign-off |
| 9 | LEGAL-08 | Legal And Compliance | PII access process | LEGAL_PRIVACY_SIGNOFF_READY, READY_FOR_CONTROLLED_WECHAT_TRIAL | Approval note. | Review packet / owner sign-off |
| 10 | OPS-01 | Operations | First event topic | WECHAT_EVIDENCE_READY, OPERATIONS_FIRST_EVENT_READY | Event brief. | Review packet / owner sign-off |
| 11 | OPS-02 | Operations | Venue and host | WECHAT_EVIDENCE_READY, OPERATIONS_FIRST_EVENT_READY | Event plan note. | Review packet / owner sign-off |
| 12 | OPS-05 | Operations | Check-in SOP | WECHAT_EVIDENCE_READY, OPERATIONS_FIRST_EVENT_READY | SOP note. | Review packet / owner sign-off |

## Full Task Board

| Task ID | Owner | Item | Checklist Status | Priority Score | Next Action | Evidence Needed | Rerun / Review | Blocking Gates |
|---|---|---|---|---:|---|---|---|---|
| BUS-02 | Business Owner | WeChat Mini Program AppID ownership | Missing | 4 | Collect redacted evidence and rerun mapped gate | Redacted AppID screenshot or platform note. | Review packet / owner sign-off | BUSINESS_DECISION_READY, TRIAL_ENVIRONMENT_READY, TECHNICAL_DEPLOYMENT_EVIDENCE_READY, WECHAT_PLATFORM_EVIDENCE_READY |
| LEGAL-01 | Legal And Compliance | Privacy policy | Missing | 3 | Collect redacted evidence and rerun mapped gate | Signed or accountable approval note. | Review packet / owner sign-off | WECHAT_PLATFORM_EVIDENCE_READY, LEGAL_PRIVACY_SIGNOFF_READY, READY_FOR_CONTROLLED_WECHAT_TRIAL |
| LEGAL-02 | Legal And Compliance | User agreement | Missing | 3 | Collect redacted evidence and rerun mapped gate | Signed or accountable approval note. | Review packet / owner sign-off | WECHAT_PLATFORM_EVIDENCE_READY, LEGAL_PRIVACY_SIGNOFF_READY, READY_FOR_CONTROLLED_WECHAT_TRIAL |
| TECH-01 | Technical | Production HTTPS API URL | Missing | 3 | Collect redacted evidence and rerun mapped gate | Redacted URL note and smoke gate report. | npm.cmd run verify:trial-smoke | TRIAL_API_SMOKE_READY, TRIAL_ENVIRONMENT_READY, TECHNICAL_DEPLOYMENT_EVIDENCE_READY |
| TECH-07 | Technical | Miniapp production config | Missing | 3 | Collect redacted evidence and rerun mapped gate | Environment gate report. | node .\scripts\verify-trial-environment.mjs | TRIAL_ENVIRONMENT_READY, TECHNICAL_DEPLOYMENT_EVIDENCE_READY, WECHAT_EVIDENCE_READY |
| BUS-01 | Business Owner | First trial city | Missing | 2 | Collect redacted evidence and rerun mapped gate | Written decision note. | Review packet / owner sign-off | BUSINESS_DECISION_READY, READY_FOR_CONTROLLED_WECHAT_TRIAL |
| BUS-05 | Business Owner | Pilot success criteria | Missing | 2 | Collect redacted evidence and rerun mapped gate | Written metric note. | Review packet / owner sign-off | BUSINESS_DECISION_READY, READY_FOR_CONTROLLED_WECHAT_TRIAL |
| LEGAL-05 | Legal And Compliance | Organizer agreement | Missing | 2 | Collect redacted evidence and rerun mapped gate | Approval note. | Review packet / owner sign-off | LEGAL_PRIVACY_SIGNOFF_READY, READY_FOR_CONTROLLED_WECHAT_TRIAL |
| LEGAL-08 | Legal And Compliance | PII access process | Missing | 2 | Collect redacted evidence and rerun mapped gate | Approval note. | Review packet / owner sign-off | LEGAL_PRIVACY_SIGNOFF_READY, READY_FOR_CONTROLLED_WECHAT_TRIAL |
| OPS-01 | Operations | First event topic | Missing | 2 | Collect redacted evidence and rerun mapped gate | Event brief. | Review packet / owner sign-off | WECHAT_EVIDENCE_READY, OPERATIONS_FIRST_EVENT_READY |
| OPS-02 | Operations | Venue and host | Missing | 2 | Collect redacted evidence and rerun mapped gate | Event plan note. | Review packet / owner sign-off | WECHAT_EVIDENCE_READY, OPERATIONS_FIRST_EVENT_READY |
| OPS-05 | Operations | Check-in SOP | Missing | 2 | Collect redacted evidence and rerun mapped gate | SOP note. | Review packet / owner sign-off | WECHAT_EVIDENCE_READY, OPERATIONS_FIRST_EVENT_READY |
| OPS-06 | Operations | Follow-up SOP | Missing | 2 | Collect redacted evidence and rerun mapped gate | SOP note. | Review packet / owner sign-off | WECHAT_EVIDENCE_READY, OPERATIONS_FIRST_EVENT_READY |
| TECH-02 | Technical | Approved CORS origin | Missing | 2 | Collect redacted evidence and rerun mapped gate | Environment summary with secrets redacted. | npm.cmd run verify:trial-smoke | TRIAL_API_SMOKE_READY, TECHNICAL_DEPLOYMENT_EVIDENCE_READY |
| TECH-03 | Technical | PostgreSQL database | Missing | 2 | Collect redacted evidence and rerun mapped gate | Migration log and backend gate report. | npm.cmd run verify:trial-backend | TRIAL_BACKEND_READY, TECHNICAL_DEPLOYMENT_EVIDENCE_READY |
| TECH-04 | Technical | Production runtime config | Missing | 2 | Collect redacted evidence and rerun mapped gate | Backend gate report. | npm.cmd run verify:trial-backend | TRIAL_BACKEND_READY, TECHNICAL_DEPLOYMENT_EVIDENCE_READY |
| TECH-05 | Technical | WeChat login credentials | Missing | 2 | Collect redacted evidence and rerun mapped gate | Backend gate report and WeChat login evidence, values redacted. | npm.cmd run verify:trial-backend | TRIAL_BACKEND_READY, TECHNICAL_DEPLOYMENT_EVIDENCE_READY |
| TECH-06 | Technical | JWT secret | Missing | 2 | Collect redacted evidence and rerun mapped gate | Backend gate report, value redacted. | npm.cmd run verify:trial-backend | TRIAL_BACKEND_READY, TECHNICAL_DEPLOYMENT_EVIDENCE_READY |
| BUS-03 | Business Owner | No-payment first release decision | Missing | 1 | Collect redacted evidence and rerun mapped gate | Written decision note. | Review packet / owner sign-off | BUSINESS_DECISION_READY |
| BUS-04 | Business Owner | Organizer boundary | Missing | 1 | Collect redacted evidence and rerun mapped gate | Written decision note aligned with compliance review. | Review packet / owner sign-off | BUSINESS_DECISION_READY |
| LEGAL-04 | Legal And Compliance | Member benefit wording | Missing | 1 | Collect redacted evidence and rerun mapped gate | Approval note. | Review packet / owner sign-off | LEGAL_PRIVACY_SIGNOFF_READY |
| LEGAL-06 | Legal And Compliance | Points/contribution wording | Missing | 1 | Collect redacted evidence and rerun mapped gate | Approval note. | Review packet / owner sign-off | LEGAL_PRIVACY_SIGNOFF_READY |
| OPS-03 | Operations | Seed owner list | Missing | 1 | Collect redacted evidence and rerun mapped gate | Redacted count and segmentation note, not raw phone list. | Review packet / owner sign-off | OPERATIONS_FIRST_EVENT_READY |
| OPS-04 | Operations | Invitation script | Missing | 1 | Collect redacted evidence and rerun mapped gate | Script document. | Review packet / owner sign-off | OPERATIONS_FIRST_EVENT_READY |
| OPS-07 | Operations | Organizer candidate criteria | Missing | 1 | Collect redacted evidence and rerun mapped gate | Criteria note aligned with compliance review. | Review packet / owner sign-off | OPERATIONS_FIRST_EVENT_READY |
| TECH-08 | Technical | Mini Program category | Missing | 1 | Collect redacted evidence and rerun mapped gate | Redacted platform note or screenshot reference. | node .\scripts\verify-wechat-platform-evidence.mjs | WECHAT_PLATFORM_EVIDENCE_READY |
| TECH-09 | Technical | WeChat legal domain | Missing | 1 | Collect redacted evidence and rerun mapped gate | Redacted WeChat platform domain note. | node .\scripts\verify-wechat-platform-evidence.mjs | WECHAT_PLATFORM_EVIDENCE_READY |
| TECH-10 | Technical | ICP/domain/HTTPS evidence | Missing | 1 | Collect redacted evidence and rerun mapped gate | Redacted domain/ICP/certificate note. | node .\scripts\verify-wechat-platform-evidence.mjs | WECHAT_PLATFORM_EVIDENCE_READY |
| TECH-11 | Technical | WeChat privacy guide | Missing | 1 | Collect redacted evidence and rerun mapped gate | Redacted platform note or screenshot reference. | node .\scripts\verify-wechat-platform-evidence.mjs | WECHAT_PLATFORM_EVIDENCE_READY |
| TECH-12 | Technical | Developer/tester roles | Missing | 1 | Collect redacted evidence and rerun mapped gate | Redacted role list by role name only. | node .\scripts\verify-wechat-platform-evidence.mjs | WECHAT_PLATFORM_EVIDENCE_READY |
| TECH-13 | Technical | Upload version | Missing | 1 | Collect redacted evidence and rerun mapped gate | Version note and redacted upload screenshot reference. | node .\scripts\verify-wechat-platform-evidence.mjs | WECHAT_PLATFORM_EVIDENCE_READY |
| TECH-14 | Technical | WeChat Pay boundary | Missing | 1 | Collect redacted evidence and rerun mapped gate | Business/legal decision note and platform evidence. | node .\scripts\verify-wechat-platform-evidence.mjs | WECHAT_PLATFORM_EVIDENCE_READY |
| TECH-15 | Technical | Dev login disabled | Missing | 1 | Collect redacted evidence and rerun mapped gate | Smoke gate report. | npm.cmd run verify:trial-smoke | TRIAL_API_SMOKE_READY |
| TECH-16 | Technical | Repository mode | Missing | 1 | Collect redacted evidence and rerun mapped gate | Smoke gate report. | npm.cmd run verify:trial-smoke | TRIAL_API_SMOKE_READY |
| TECH-17 | Technical | Backup policy | Missing | 1 | Collect redacted evidence and rerun mapped gate | Redacted backup policy note. | node .\scripts\verify-data-protection-evidence.mjs | DATA_PROTECTION_EVIDENCE_READY |
| TECH-18 | Technical | Backup retention | Missing | 1 | Collect redacted evidence and rerun mapped gate | Redacted platform or owner note. | node .\scripts\verify-data-protection-evidence.mjs | DATA_PROTECTION_EVIDENCE_READY |
| TECH-19 | Technical | Restore drill | Missing | 1 | Collect redacted evidence and rerun mapped gate | Redacted restore drill log. | node .\scripts\verify-data-protection-evidence.mjs | DATA_PROTECTION_EVIDENCE_READY |
| TECH-20 | Technical | RTO/RPO | Missing | 1 | Collect redacted evidence and rerun mapped gate | Written decision note. | node .\scripts\verify-data-protection-evidence.mjs | DATA_PROTECTION_EVIDENCE_READY |
| TECH-21 | Technical | Monitoring owner | Missing | 1 | Collect redacted evidence and rerun mapped gate | Owner note with private contact redacted. | node .\scripts\verify-data-protection-evidence.mjs | DATA_PROTECTION_EVIDENCE_READY |
| TECH-22 | Technical | API health/error monitoring | Missing | 1 | Collect redacted evidence and rerun mapped gate | Redacted monitoring note or dashboard reference. | node .\scripts\verify-data-protection-evidence.mjs | DATA_PROTECTION_EVIDENCE_READY |
| TECH-23 | Technical | Audit log retention | Missing | 1 | Collect redacted evidence and rerun mapped gate | Legal/technical retention note. | node .\scripts\verify-data-protection-evidence.mjs | DATA_PROTECTION_EVIDENCE_READY |
| TECH-24 | Technical | PII export tracking | Missing | 1 | Collect redacted evidence and rerun mapped gate | Process note aligned with PII access workflow. | node .\scripts\verify-data-protection-evidence.mjs | DATA_PROTECTION_EVIDENCE_READY |
| TECH-25 | Technical | PII expiry/revocation | Missing | 1 | Collect redacted evidence and rerun mapped gate | Approval note. | node .\scripts\verify-data-protection-evidence.mjs | DATA_PROTECTION_EVIDENCE_READY |
| TECH-26 | Technical | Data deletion/correction process | Missing | 1 | Collect redacted evidence and rerun mapped gate | Process note and owner assignment. | node .\scripts\verify-data-protection-evidence.mjs | DATA_PROTECTION_EVIDENCE_READY |
| TECH-27 | Technical | Incident escalation | Missing | 1 | Collect redacted evidence and rerun mapped gate | Redacted escalation note. | node .\scripts\verify-data-protection-evidence.mjs | DATA_PROTECTION_EVIDENCE_READY |
| TECH-28 | Technical | Redaction review | Missing | 1 | Collect redacted evidence and rerun mapped gate | Review note. | node .\scripts\verify-data-protection-evidence.mjs | DATA_PROTECTION_EVIDENCE_READY |
| TECH-29 | Technical | WeChat evidence package | Missing | 1 | Collect redacted evidence and rerun mapped gate | `outputs/zhongcheng-wenshang-wechat-trial-evidence.md`. | node .\scripts\verify-wechat-evidence.mjs | WECHAT_EVIDENCE_READY |
| LEGAL-03 | Legal And Compliance | Personal-data scope | Missing | 0 | Collect redacted evidence and rerun mapped gate | Data scope approval note. | Review packet / owner sign-off | Owner packet prerequisite |
| LEGAL-07 | Legal And Compliance | Course consultation wording | Missing | 0 | Collect redacted evidence and rerun mapped gate | Approval note. | Review packet / owner sign-off | Owner packet prerequisite |

## Rerun Order

1. Fill only the mapped evidence files with redacted proof.
2. Rerun the mapped owner gate for each packet.
3. Rerun `node .\scripts\evidence-intake-status.mjs`.
4. Rerun `node .\scripts\run-trial-gates.mjs`.
5. Do not relabel the product until `outputs/zhongcheng-wenshang-trial-readiness-gate.md` says `READY_FOR_CONTROLLED_WECHAT_TRIAL`.

