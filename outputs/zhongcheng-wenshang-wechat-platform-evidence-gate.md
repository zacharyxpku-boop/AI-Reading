# Zhongcheng Wenshang WeChat Platform Evidence Gate

Generated at: 2026-06-24T08:58:27.938Z

Conclusion: WECHAT_PLATFORM_EVIDENCE_NOT_READY

This gate verifies whether redacted WeChat platform setup evidence has been submitted. It does not log into the WeChat platform, create domains, upload a version, approve legal text, enable payments, or prove pilot readiness.

## Checks

| ID | Check | Status | Evidence |
|---|---|---|---|
| template-ready | WeChat platform evidence template exists and covers required sections | PASS | Template covers metadata, platform setup, commands, gates, redaction, and forbidden content. |
| filled-evidence-exists | Filled WeChat platform evidence exists | FAIL | Missing outputs/zhongcheng-wenshang-wechat-platform-evidence.md. |
| metadata-ready | Submission metadata is complete | FAIL | Submission metadata is missing. |
| platform-evidence-ready | WeChat platform setup rows are ready with references | FAIL | One or more platform evidence rows is missing Ready status, redacted value/reference, or evidence file. |
| appid-ownership-evidence-ready | Enterprise AppID ownership evidence is traceable and reviewed | FAIL | One or more AppID ownership rows is missing traceable evidence, reviewer, date, or Ready status. |
| domain-https-evidence-ready | Domain and HTTPS evidence is traceable and reviewed | FAIL | One or more domain/HTTPS rows is missing traceable evidence, reviewer, date, or Ready status. |
| privacy-legal-platform-evidence-ready | Privacy and legal platform evidence is traceable and reviewed | FAIL | One or more privacy/legal platform rows is missing traceable evidence, reviewer, date, or Ready status. |
| upload-tester-evidence-ready | Upload and tester evidence is traceable and reviewed | FAIL | One or more upload/tester rows is missing traceable evidence, reviewer, date, or Ready status. |
| commands-present | Required command outputs are present | FAIL | One or more required command output blocks is missing. |
| gate-results-ready | Required business, environment, WeChat, and legal gates passed | FAIL | One or more required gate result rows is missing or not ready. |
| redaction-ready | Secrets, private account data, and tester data are redacted | FAIL | One or more redaction rows is incomplete. |
| no-placeholders | Filled evidence has no TODO or Missing placeholders | FAIL | Evidence is absent or still contains TODO/Missing placeholders. |
| no-forbidden-content | Filled evidence does not include secrets, raw PII, payment credentials, tourist AppID, or localhost proof | FAIL | Forbidden content appears, or evidence is absent. |

## Required Evidence

- Fill `outputs/zhongcheng-wenshang-wechat-platform-evidence.md` from the template.
- Mark all platform setup rows as `Ready`.
- Provide traceable AppID ownership evidence with enterprise ownership, redacted real AppID reference, service category approval, developer role assignment, reviewer, and date.
- Provide traceable domain/HTTPS evidence with request domain console record, production API URL approval, ICP/domain ownership, TLS certificate validity, upload/download/socket review, reviewer, and date.
- Provide traceable privacy/legal platform evidence with privacy guide console record, agreement URL review, privacy policy URL review, personal-data field mapping review, reviewer, and date.
- Provide traceable upload/tester evidence with DevTools upload record, version alignment, tester role list, phone evidence packet, payment-disabled or separate-approval record, reviewer, and date.
- Include redacted command outputs for the required environment, WeChat evidence, legal/privacy, business, and platform gates.
- Record `BUSINESS_DECISION_READY`, `TRIAL_ENVIRONMENT_READY`, `WECHAT_EVIDENCE_READY`, and `LEGAL_PRIVACY_SIGNOFF_READY`.
- Redact AppSecret, tokens, session_key, openid/unionid, private account data, merchant/payment credentials, and tester personal data.
- Keep tourist AppID, test AppID, localhost, unapproved domains, raw screenshots with unrelated account data, sample-only, template-only, draft, screenshot-only, verbal-approval, manual-note-only, fake-AppID, and pending-verification evidence out of the file.
- Rerun this gate and then rerun `scripts\verify.ps1`.

## Boundary

Do not claim real WeChat platform readiness while this gate is `WECHAT_PLATFORM_EVIDENCE_NOT_READY`.

