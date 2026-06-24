# Zhongcheng Wenshang Evidence Intake Status Report

Generated at: 2026-06-24T05:30:35.426Z

Conclusion: INTAKE_EVIDENCE_MISSING

This report is generated from `outputs/zhongcheng-wenshang-evidence-intake-checklist.md`. It does not inspect screenshots, secrets, WeChat DevTools, a real backend, or legal signatures.

## Summary

- Total intake items: 49
- Missing intake items: 49
- Completed intake items: 0
- Owner with most missing items: Technical (29)
- Current readiness label remains `NOT_READY_FOR_REAL_PILOT` until all hard gates pass.

## Owner Status

| Owner | Total | Missing | Completed |
|---|---:|---:|---:|
| Business Owner | 5 | 5 | 0 |
| Technical | 29 | 29 | 0 |
| Operations | 7 | 7 | 0 |
| Legal And Compliance | 8 | 8 | 0 |

## Missing Items

| Owner | Item | Evidence Needed | Gate To Rerun | Blocking Gates |
|---|---|---|---|---|
| Business Owner | WeChat Mini Program AppID ownership | Redacted AppID screenshot or platform note. | Review packet / owner sign-off | BUSINESS_DECISION_READY, TRIAL_ENVIRONMENT_READY, TECHNICAL_DEPLOYMENT_EVIDENCE_READY, WECHAT_PLATFORM_EVIDENCE_READY |
| Legal And Compliance | Privacy policy | Signed or accountable approval note. | Review packet / owner sign-off | WECHAT_PLATFORM_EVIDENCE_READY, LEGAL_PRIVACY_SIGNOFF_READY, READY_FOR_CONTROLLED_WECHAT_TRIAL |
| Legal And Compliance | User agreement | Signed or accountable approval note. | Review packet / owner sign-off | WECHAT_PLATFORM_EVIDENCE_READY, LEGAL_PRIVACY_SIGNOFF_READY, READY_FOR_CONTROLLED_WECHAT_TRIAL |
| Technical | Miniapp production config | Environment gate report. | node .\scripts\verify-trial-environment.mjs | TRIAL_ENVIRONMENT_READY, TECHNICAL_DEPLOYMENT_EVIDENCE_READY, WECHAT_EVIDENCE_READY |
| Technical | Production HTTPS API URL | Redacted URL note and smoke gate report. | npm.cmd run verify:trial-smoke | TRIAL_API_SMOKE_READY, TRIAL_ENVIRONMENT_READY, TECHNICAL_DEPLOYMENT_EVIDENCE_READY |
| Business Owner | First trial city | Written decision note. | Review packet / owner sign-off | BUSINESS_DECISION_READY, READY_FOR_CONTROLLED_WECHAT_TRIAL |
| Business Owner | Pilot success criteria | Written metric note. | Review packet / owner sign-off | BUSINESS_DECISION_READY, READY_FOR_CONTROLLED_WECHAT_TRIAL |
| Legal And Compliance | Organizer agreement | Approval note. | Review packet / owner sign-off | LEGAL_PRIVACY_SIGNOFF_READY, READY_FOR_CONTROLLED_WECHAT_TRIAL |
| Legal And Compliance | PII access process | Approval note. | Review packet / owner sign-off | LEGAL_PRIVACY_SIGNOFF_READY, READY_FOR_CONTROLLED_WECHAT_TRIAL |
| Operations | Check-in SOP | SOP note. | Review packet / owner sign-off | WECHAT_EVIDENCE_READY, OPERATIONS_FIRST_EVENT_READY |
| Operations | First event topic | Event brief. | Review packet / owner sign-off | WECHAT_EVIDENCE_READY, OPERATIONS_FIRST_EVENT_READY |
| Operations | Follow-up SOP | SOP note. | Review packet / owner sign-off | WECHAT_EVIDENCE_READY, OPERATIONS_FIRST_EVENT_READY |
| Operations | Venue and host | Event plan note. | Review packet / owner sign-off | WECHAT_EVIDENCE_READY, OPERATIONS_FIRST_EVENT_READY |
| Technical | Approved CORS origin | Environment summary with secrets redacted. | npm.cmd run verify:trial-smoke | TRIAL_API_SMOKE_READY, TECHNICAL_DEPLOYMENT_EVIDENCE_READY |
| Technical | JWT secret | Backend gate report, value redacted. | npm.cmd run verify:trial-backend | TRIAL_BACKEND_READY, TECHNICAL_DEPLOYMENT_EVIDENCE_READY |
| Technical | PostgreSQL database | Migration log and backend gate report. | npm.cmd run verify:trial-backend | TRIAL_BACKEND_READY, TECHNICAL_DEPLOYMENT_EVIDENCE_READY |
| Technical | Production runtime config | Backend gate report. | npm.cmd run verify:trial-backend | TRIAL_BACKEND_READY, TECHNICAL_DEPLOYMENT_EVIDENCE_READY |
| Technical | WeChat login credentials | Backend gate report and WeChat login evidence, values redacted. | npm.cmd run verify:trial-backend | TRIAL_BACKEND_READY, TECHNICAL_DEPLOYMENT_EVIDENCE_READY |
| Business Owner | No-payment first release decision | Written decision note. | Review packet / owner sign-off | BUSINESS_DECISION_READY |
| Business Owner | Organizer boundary | Written decision note aligned with compliance review. | Review packet / owner sign-off | BUSINESS_DECISION_READY |
| Legal And Compliance | Member benefit wording | Approval note. | Review packet / owner sign-off | LEGAL_PRIVACY_SIGNOFF_READY |
| Legal And Compliance | Points/contribution wording | Approval note. | Review packet / owner sign-off | LEGAL_PRIVACY_SIGNOFF_READY |
| Operations | Invitation script | Script document. | Review packet / owner sign-off | OPERATIONS_FIRST_EVENT_READY |
| Operations | Organizer candidate criteria | Criteria note aligned with compliance review. | Review packet / owner sign-off | OPERATIONS_FIRST_EVENT_READY |
| Operations | Seed owner list | Redacted count and segmentation note, not raw phone list. | Review packet / owner sign-off | OPERATIONS_FIRST_EVENT_READY |
| Technical | API health/error monitoring | Redacted monitoring note or dashboard reference. | node .\scripts\verify-data-protection-evidence.mjs | DATA_PROTECTION_EVIDENCE_READY |
| Technical | Audit log retention | Legal/technical retention note. | node .\scripts\verify-data-protection-evidence.mjs | DATA_PROTECTION_EVIDENCE_READY |
| Technical | Backup policy | Redacted backup policy note. | node .\scripts\verify-data-protection-evidence.mjs | DATA_PROTECTION_EVIDENCE_READY |
| Technical | Backup retention | Redacted platform or owner note. | node .\scripts\verify-data-protection-evidence.mjs | DATA_PROTECTION_EVIDENCE_READY |
| Technical | Data deletion/correction process | Process note and owner assignment. | node .\scripts\verify-data-protection-evidence.mjs | DATA_PROTECTION_EVIDENCE_READY |
| Technical | Dev login disabled | Smoke gate report. | npm.cmd run verify:trial-smoke | TRIAL_API_SMOKE_READY |
| Technical | Developer/tester roles | Redacted role list by role name only. | node .\scripts\verify-wechat-platform-evidence.mjs | WECHAT_PLATFORM_EVIDENCE_READY |
| Technical | ICP/domain/HTTPS evidence | Redacted domain/ICP/certificate note. | node .\scripts\verify-wechat-platform-evidence.mjs | WECHAT_PLATFORM_EVIDENCE_READY |
| Technical | Incident escalation | Redacted escalation note. | node .\scripts\verify-data-protection-evidence.mjs | DATA_PROTECTION_EVIDENCE_READY |
| Technical | Mini Program category | Redacted platform note or screenshot reference. | node .\scripts\verify-wechat-platform-evidence.mjs | WECHAT_PLATFORM_EVIDENCE_READY |
| Technical | Monitoring owner | Owner note with private contact redacted. | node .\scripts\verify-data-protection-evidence.mjs | DATA_PROTECTION_EVIDENCE_READY |
| Technical | PII expiry/revocation | Approval note. | node .\scripts\verify-data-protection-evidence.mjs | DATA_PROTECTION_EVIDENCE_READY |
| Technical | PII export tracking | Process note aligned with PII access workflow. | node .\scripts\verify-data-protection-evidence.mjs | DATA_PROTECTION_EVIDENCE_READY |
| Technical | Redaction review | Review note. | node .\scripts\verify-data-protection-evidence.mjs | DATA_PROTECTION_EVIDENCE_READY |
| Technical | Repository mode | Smoke gate report. | npm.cmd run verify:trial-smoke | TRIAL_API_SMOKE_READY |
| Technical | Restore drill | Redacted restore drill log. | node .\scripts\verify-data-protection-evidence.mjs | DATA_PROTECTION_EVIDENCE_READY |
| Technical | RTO/RPO | Written decision note. | node .\scripts\verify-data-protection-evidence.mjs | DATA_PROTECTION_EVIDENCE_READY |
| Technical | Upload version | Version note and redacted upload screenshot reference. | node .\scripts\verify-wechat-platform-evidence.mjs | WECHAT_PLATFORM_EVIDENCE_READY |
| Technical | WeChat evidence package | `outputs/zhongcheng-wenshang-wechat-trial-evidence.md`. | node .\scripts\verify-wechat-evidence.mjs | WECHAT_EVIDENCE_READY |
| Technical | WeChat legal domain | Redacted WeChat platform domain note. | node .\scripts\verify-wechat-platform-evidence.mjs | WECHAT_PLATFORM_EVIDENCE_READY |
| Technical | WeChat Pay boundary | Business/legal decision note and platform evidence. | node .\scripts\verify-wechat-platform-evidence.mjs | WECHAT_PLATFORM_EVIDENCE_READY |
| Technical | WeChat privacy guide | Redacted platform note or screenshot reference. | node .\scripts\verify-wechat-platform-evidence.mjs | WECHAT_PLATFORM_EVIDENCE_READY |
| Legal And Compliance | Course consultation wording | Approval note. | Review packet / owner sign-off | Owner packet prerequisite |
| Legal And Compliance | Personal-data scope | Data scope approval note. | Review packet / owner sign-off | Owner packet prerequisite |

## Highest Impact Missing Evidence

These are the first intake items to collect because they unblock the most downstream hard gates. A row here is still not accepted evidence until the mapped gate passes.

| Rank | Owner | Item | Blocks | Evidence Needed | Rerun |
|---:|---|---|---|---|---|
| 1 | Business Owner | WeChat Mini Program AppID ownership | BUSINESS_DECISION_READY, TRIAL_ENVIRONMENT_READY, TECHNICAL_DEPLOYMENT_EVIDENCE_READY, WECHAT_PLATFORM_EVIDENCE_READY | Redacted AppID screenshot or platform note. | Review packet / owner sign-off |
| 2 | Legal And Compliance | Privacy policy | WECHAT_PLATFORM_EVIDENCE_READY, LEGAL_PRIVACY_SIGNOFF_READY, READY_FOR_CONTROLLED_WECHAT_TRIAL | Signed or accountable approval note. | Review packet / owner sign-off |
| 3 | Legal And Compliance | User agreement | WECHAT_PLATFORM_EVIDENCE_READY, LEGAL_PRIVACY_SIGNOFF_READY, READY_FOR_CONTROLLED_WECHAT_TRIAL | Signed or accountable approval note. | Review packet / owner sign-off |
| 4 | Technical | Miniapp production config | TRIAL_ENVIRONMENT_READY, TECHNICAL_DEPLOYMENT_EVIDENCE_READY, WECHAT_EVIDENCE_READY | Environment gate report. | node .\scripts\verify-trial-environment.mjs |
| 5 | Technical | Production HTTPS API URL | TRIAL_API_SMOKE_READY, TRIAL_ENVIRONMENT_READY, TECHNICAL_DEPLOYMENT_EVIDENCE_READY | Redacted URL note and smoke gate report. | npm.cmd run verify:trial-smoke |
| 6 | Business Owner | First trial city | BUSINESS_DECISION_READY, READY_FOR_CONTROLLED_WECHAT_TRIAL | Written decision note. | Review packet / owner sign-off |
| 7 | Business Owner | Pilot success criteria | BUSINESS_DECISION_READY, READY_FOR_CONTROLLED_WECHAT_TRIAL | Written metric note. | Review packet / owner sign-off |
| 8 | Legal And Compliance | Organizer agreement | LEGAL_PRIVACY_SIGNOFF_READY, READY_FOR_CONTROLLED_WECHAT_TRIAL | Approval note. | Review packet / owner sign-off |
| 9 | Legal And Compliance | PII access process | LEGAL_PRIVACY_SIGNOFF_READY, READY_FOR_CONTROLLED_WECHAT_TRIAL | Approval note. | Review packet / owner sign-off |
| 10 | Operations | Check-in SOP | WECHAT_EVIDENCE_READY, OPERATIONS_FIRST_EVENT_READY | SOP note. | Review packet / owner sign-off |
| 11 | Operations | First event topic | WECHAT_EVIDENCE_READY, OPERATIONS_FIRST_EVENT_READY | Event brief. | Review packet / owner sign-off |
| 12 | Operations | Follow-up SOP | WECHAT_EVIDENCE_READY, OPERATIONS_FIRST_EVENT_READY | SOP note. | Review packet / owner sign-off |

## Owner Action Packs

### Business Owner

Missing: 5

| Priority | Item | Evidence Needed | Rerun / Review | Blocks |
|---:|---|---|---|---|
| 1 | WeChat Mini Program AppID ownership | Redacted AppID screenshot or platform note. | Review packet / owner sign-off | BUSINESS_DECISION_READY, TRIAL_ENVIRONMENT_READY, TECHNICAL_DEPLOYMENT_EVIDENCE_READY, WECHAT_PLATFORM_EVIDENCE_READY |
| 2 | First trial city | Written decision note. | Review packet / owner sign-off | BUSINESS_DECISION_READY, READY_FOR_CONTROLLED_WECHAT_TRIAL |
| 3 | Pilot success criteria | Written metric note. | Review packet / owner sign-off | BUSINESS_DECISION_READY, READY_FOR_CONTROLLED_WECHAT_TRIAL |
| 4 | No-payment first release decision | Written decision note. | Review packet / owner sign-off | BUSINESS_DECISION_READY |
| 5 | Organizer boundary | Written decision note aligned with compliance review. | Review packet / owner sign-off | BUSINESS_DECISION_READY |

### Technical

Missing: 29

| Priority | Item | Evidence Needed | Rerun / Review | Blocks |
|---:|---|---|---|---|
| 1 | Miniapp production config | Environment gate report. | node .\scripts\verify-trial-environment.mjs | TRIAL_ENVIRONMENT_READY, TECHNICAL_DEPLOYMENT_EVIDENCE_READY, WECHAT_EVIDENCE_READY |
| 2 | Production HTTPS API URL | Redacted URL note and smoke gate report. | npm.cmd run verify:trial-smoke | TRIAL_API_SMOKE_READY, TRIAL_ENVIRONMENT_READY, TECHNICAL_DEPLOYMENT_EVIDENCE_READY |
| 3 | Approved CORS origin | Environment summary with secrets redacted. | npm.cmd run verify:trial-smoke | TRIAL_API_SMOKE_READY, TECHNICAL_DEPLOYMENT_EVIDENCE_READY |
| 4 | JWT secret | Backend gate report, value redacted. | npm.cmd run verify:trial-backend | TRIAL_BACKEND_READY, TECHNICAL_DEPLOYMENT_EVIDENCE_READY |
| 5 | PostgreSQL database | Migration log and backend gate report. | npm.cmd run verify:trial-backend | TRIAL_BACKEND_READY, TECHNICAL_DEPLOYMENT_EVIDENCE_READY |
| 6 | Production runtime config | Backend gate report. | npm.cmd run verify:trial-backend | TRIAL_BACKEND_READY, TECHNICAL_DEPLOYMENT_EVIDENCE_READY |
| 7 | WeChat login credentials | Backend gate report and WeChat login evidence, values redacted. | npm.cmd run verify:trial-backend | TRIAL_BACKEND_READY, TECHNICAL_DEPLOYMENT_EVIDENCE_READY |
| 8 | API health/error monitoring | Redacted monitoring note or dashboard reference. | node .\scripts\verify-data-protection-evidence.mjs | DATA_PROTECTION_EVIDENCE_READY |
| 9 | Audit log retention | Legal/technical retention note. | node .\scripts\verify-data-protection-evidence.mjs | DATA_PROTECTION_EVIDENCE_READY |
| 10 | Backup policy | Redacted backup policy note. | node .\scripts\verify-data-protection-evidence.mjs | DATA_PROTECTION_EVIDENCE_READY |
| 11 | Backup retention | Redacted platform or owner note. | node .\scripts\verify-data-protection-evidence.mjs | DATA_PROTECTION_EVIDENCE_READY |
| 12 | Data deletion/correction process | Process note and owner assignment. | node .\scripts\verify-data-protection-evidence.mjs | DATA_PROTECTION_EVIDENCE_READY |
| 13 | Dev login disabled | Smoke gate report. | npm.cmd run verify:trial-smoke | TRIAL_API_SMOKE_READY |
| 14 | Developer/tester roles | Redacted role list by role name only. | node .\scripts\verify-wechat-platform-evidence.mjs | WECHAT_PLATFORM_EVIDENCE_READY |
| 15 | ICP/domain/HTTPS evidence | Redacted domain/ICP/certificate note. | node .\scripts\verify-wechat-platform-evidence.mjs | WECHAT_PLATFORM_EVIDENCE_READY |
| 16 | Incident escalation | Redacted escalation note. | node .\scripts\verify-data-protection-evidence.mjs | DATA_PROTECTION_EVIDENCE_READY |
| 17 | Mini Program category | Redacted platform note or screenshot reference. | node .\scripts\verify-wechat-platform-evidence.mjs | WECHAT_PLATFORM_EVIDENCE_READY |
| 18 | Monitoring owner | Owner note with private contact redacted. | node .\scripts\verify-data-protection-evidence.mjs | DATA_PROTECTION_EVIDENCE_READY |
| 19 | PII expiry/revocation | Approval note. | node .\scripts\verify-data-protection-evidence.mjs | DATA_PROTECTION_EVIDENCE_READY |
| 20 | PII export tracking | Process note aligned with PII access workflow. | node .\scripts\verify-data-protection-evidence.mjs | DATA_PROTECTION_EVIDENCE_READY |
| 21 | Redaction review | Review note. | node .\scripts\verify-data-protection-evidence.mjs | DATA_PROTECTION_EVIDENCE_READY |
| 22 | Repository mode | Smoke gate report. | npm.cmd run verify:trial-smoke | TRIAL_API_SMOKE_READY |
| 23 | Restore drill | Redacted restore drill log. | node .\scripts\verify-data-protection-evidence.mjs | DATA_PROTECTION_EVIDENCE_READY |
| 24 | RTO/RPO | Written decision note. | node .\scripts\verify-data-protection-evidence.mjs | DATA_PROTECTION_EVIDENCE_READY |
| 25 | Upload version | Version note and redacted upload screenshot reference. | node .\scripts\verify-wechat-platform-evidence.mjs | WECHAT_PLATFORM_EVIDENCE_READY |
| 26 | WeChat evidence package | `outputs/zhongcheng-wenshang-wechat-trial-evidence.md`. | node .\scripts\verify-wechat-evidence.mjs | WECHAT_EVIDENCE_READY |
| 27 | WeChat legal domain | Redacted WeChat platform domain note. | node .\scripts\verify-wechat-platform-evidence.mjs | WECHAT_PLATFORM_EVIDENCE_READY |
| 28 | WeChat Pay boundary | Business/legal decision note and platform evidence. | node .\scripts\verify-wechat-platform-evidence.mjs | WECHAT_PLATFORM_EVIDENCE_READY |
| 29 | WeChat privacy guide | Redacted platform note or screenshot reference. | node .\scripts\verify-wechat-platform-evidence.mjs | WECHAT_PLATFORM_EVIDENCE_READY |

### Operations

Missing: 7

| Priority | Item | Evidence Needed | Rerun / Review | Blocks |
|---:|---|---|---|---|
| 1 | Check-in SOP | SOP note. | Review packet / owner sign-off | WECHAT_EVIDENCE_READY, OPERATIONS_FIRST_EVENT_READY |
| 2 | First event topic | Event brief. | Review packet / owner sign-off | WECHAT_EVIDENCE_READY, OPERATIONS_FIRST_EVENT_READY |
| 3 | Follow-up SOP | SOP note. | Review packet / owner sign-off | WECHAT_EVIDENCE_READY, OPERATIONS_FIRST_EVENT_READY |
| 4 | Venue and host | Event plan note. | Review packet / owner sign-off | WECHAT_EVIDENCE_READY, OPERATIONS_FIRST_EVENT_READY |
| 5 | Invitation script | Script document. | Review packet / owner sign-off | OPERATIONS_FIRST_EVENT_READY |
| 6 | Organizer candidate criteria | Criteria note aligned with compliance review. | Review packet / owner sign-off | OPERATIONS_FIRST_EVENT_READY |
| 7 | Seed owner list | Redacted count and segmentation note, not raw phone list. | Review packet / owner sign-off | OPERATIONS_FIRST_EVENT_READY |

### Legal And Compliance

Missing: 8

| Priority | Item | Evidence Needed | Rerun / Review | Blocks |
|---:|---|---|---|---|
| 1 | Privacy policy | Signed or accountable approval note. | Review packet / owner sign-off | WECHAT_PLATFORM_EVIDENCE_READY, LEGAL_PRIVACY_SIGNOFF_READY, READY_FOR_CONTROLLED_WECHAT_TRIAL |
| 2 | User agreement | Signed or accountable approval note. | Review packet / owner sign-off | WECHAT_PLATFORM_EVIDENCE_READY, LEGAL_PRIVACY_SIGNOFF_READY, READY_FOR_CONTROLLED_WECHAT_TRIAL |
| 3 | Organizer agreement | Approval note. | Review packet / owner sign-off | LEGAL_PRIVACY_SIGNOFF_READY, READY_FOR_CONTROLLED_WECHAT_TRIAL |
| 4 | PII access process | Approval note. | Review packet / owner sign-off | LEGAL_PRIVACY_SIGNOFF_READY, READY_FOR_CONTROLLED_WECHAT_TRIAL |
| 5 | Member benefit wording | Approval note. | Review packet / owner sign-off | LEGAL_PRIVACY_SIGNOFF_READY |
| 6 | Points/contribution wording | Approval note. | Review packet / owner sign-off | LEGAL_PRIVACY_SIGNOFF_READY |
| 7 | Course consultation wording | Approval note. | Review packet / owner sign-off | Owner packet prerequisite |
| 8 | Personal-data scope | Data scope approval note. | Review packet / owner sign-off | Owner packet prerequisite |


## Hard Gate Blockers

| Gate | Missing Blockers | Rerun After Evidence |
|---|---|---|
| BUSINESS_DECISION_READY | First trial city, WeChat Mini Program AppID ownership, No-payment first release decision, Organizer boundary, Pilot success criteria | Miniapp: node .\scripts\verify-business-decision-evidence.mjs |
| TRIAL_BACKEND_READY | PostgreSQL database, Production runtime config, WeChat login credentials, JWT secret | API: npm.cmd run verify:trial-backend |
| TRIAL_API_SMOKE_READY | Production HTTPS API URL, Approved CORS origin, Dev login disabled, Repository mode | API: npm.cmd run verify:trial-smoke |
| TRIAL_ENVIRONMENT_READY | WeChat Mini Program AppID ownership, Miniapp production config, Production HTTPS API URL | Miniapp: node .\scripts\verify-trial-environment.mjs |
| TECHNICAL_DEPLOYMENT_EVIDENCE_READY | Production HTTPS API URL, Approved CORS origin, PostgreSQL database, Production runtime config, WeChat login credentials, JWT secret, Miniapp production config, WeChat Mini Program AppID ownership, TRIAL_BACKEND_READY, TRIAL_API_SMOKE_READY, TRIAL_ENVIRONMENT_READY | Miniapp: node .\scripts\verify-technical-deployment-evidence.mjs |
| DATA_PROTECTION_EVIDENCE_READY | Backup policy, Backup retention, Restore drill, RTO/RPO, Monitoring owner, API health/error monitoring, Audit log retention, PII export tracking, PII expiry/revocation, Data deletion/correction process, Incident escalation, Redaction review, TRIAL_BACKEND_READY, TRIAL_API_SMOKE_READY, TECHNICAL_DEPLOYMENT_EVIDENCE_READY, LEGAL_PRIVACY_SIGNOFF_READY | Miniapp: node .\scripts\verify-data-protection-evidence.mjs |
| WECHAT_EVIDENCE_READY | WeChat evidence package, Miniapp production config, First event topic, Venue and host, Check-in SOP, Follow-up SOP | Miniapp: node .\scripts\verify-wechat-evidence.mjs |
| WECHAT_PLATFORM_EVIDENCE_READY | WeChat Mini Program AppID ownership, Mini Program category, WeChat legal domain, ICP/domain/HTTPS evidence, WeChat privacy guide, User agreement, Privacy policy, Developer/tester roles, Upload version, WeChat Pay boundary, BUSINESS_DECISION_READY, TRIAL_ENVIRONMENT_READY, WECHAT_EVIDENCE_READY, LEGAL_PRIVACY_SIGNOFF_READY | Miniapp: node .\scripts\verify-wechat-platform-evidence.mjs |
| OPERATIONS_FIRST_EVENT_READY | First event topic, Venue and host, Seed owner list, Invitation script, Check-in SOP, Follow-up SOP, Organizer candidate criteria | Miniapp: node .\scripts\verify-operations-first-event.mjs |
| LEGAL_PRIVACY_SIGNOFF_READY | Privacy policy, User agreement, Organizer agreement, PII access process, Member benefit wording, Points/contribution wording | Miniapp: node .\scripts\verify-legal-privacy-signoff.mjs |
| READY_FOR_CONTROLLED_WECHAT_TRIAL | First trial city, Pilot success criteria, Privacy policy, User agreement, Organizer agreement, PII access process, TRIAL_BACKEND_READY, TRIAL_API_SMOKE_READY, TRIAL_ENVIRONMENT_READY, WECHAT_EVIDENCE_READY, WECHAT_PLATFORM_EVIDENCE_READY, DATA_PROTECTION_EVIDENCE_READY | Miniapp: node .\scripts\trial-readiness-audit.mjs |

## Next Control Move

- Collect the missing evidence from the owner with the most blockers first, then rerun the mapped gates.

## Non-Negotiable Boundary

Do not change the project label to `READY_FOR_CONTROLLED_WECHAT_TRIAL` until the final readiness gate says so.

