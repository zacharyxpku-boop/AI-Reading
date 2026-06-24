# Zhongcheng Wenshang WeChat Platform Evidence Template

Status: template. Fill with redacted WeChat platform evidence only. Do not paste secrets.

## Submission Metadata

- Submitted by:
- Role:
- Date:
- WeChat Mini Program account:
- Related AppID:
- Related upload version:

## Platform Evidence

| Item | Redacted Value Or Reference | Evidence File | Status |
|---|---|---|---|
| Enterprise Mini Program AppID ownership approved | TODO | TODO | Missing |
| Mini Program category/service category confirmed | TODO | TODO | Missing |
| Mini Program name/logo/basic info submitted or approved | TODO | TODO | Missing |
| Request legal domain configured for production HTTPS API | TODO | TODO | Missing |
| Upload/download/socket domains reviewed as not needed or configured | TODO | TODO | Missing |
| ICP/domain ownership/HTTPS certificate evidence | TODO | TODO | Missing |
| Privacy protection guide configured in WeChat platform | TODO | TODO | Missing |
| User agreement URL approved | TODO | TODO | Missing |
| Privacy policy URL approved | TODO | TODO | Missing |
| Developer and tester roles configured | TODO | TODO | Missing |
| WeChat DevTools upload version recorded | TODO | TODO | Missing |
| WeChat Pay disabled for first release or separately approved | TODO | TODO | Missing |

## AppID Ownership Evidence

Use real redacted WeChat platform evidence. Each row must include a screenshot/record/approval/ticket/console/audit/review/artifact/evidence reference, reviewer, date, and `Ready` status.

| Item | Evidence Reference | Reviewer | Date | Status |
|---|---|---|---|---|
| Enterprise account ownership screenshot or approval record | TODO | TODO | TODO | Missing |
| Real AppID redacted reference | TODO | TODO | TODO | Missing |
| Service category approval record | TODO | TODO | TODO | Missing |
| Developer role assignment record | TODO | TODO | TODO | Missing |

## Domain and HTTPS Evidence

Use redacted platform/domain/ICP/TLS evidence for the exact trial backend URL and Mini Program platform settings.

| Item | Evidence Reference | Reviewer | Date | Status |
|---|---|---|---|---|
| Request domain console record | TODO | TODO | TODO | Missing |
| Production HTTPS API URL approval record | TODO | TODO | TODO | Missing |
| ICP or domain ownership record | TODO | TODO | TODO | Missing |
| TLS certificate validity record | TODO | TODO | TODO | Missing |
| Upload download socket domain review record | TODO | TODO | TODO | Missing |

## Privacy and Legal Platform Evidence

Use redacted platform and legal-review evidence for privacy, agreement URLs, and personal-data field mapping.

| Item | Evidence Reference | Reviewer | Date | Status |
|---|---|---|---|---|
| Privacy protection guide console record | TODO | TODO | TODO | Missing |
| User agreement URL review record | TODO | TODO | TODO | Missing |
| Privacy policy URL review record | TODO | TODO | TODO | Missing |
| Personal data collection field mapping review | TODO | TODO | TODO | Missing |

## Upload and Tester Evidence

Use redacted upload, version, tester, phone-test, and payment-boundary evidence.

| Item | Evidence Reference | Reviewer | Date | Status |
|---|---|---|---|---|
| WeChat DevTools upload record | TODO | TODO | TODO | Missing |
| Upload version matches trial config | TODO | TODO | TODO | Missing |
| Tester role list redacted record | TODO | TODO | TODO | Missing |
| Phone test evidence packet reference | TODO | TODO | TODO | Missing |
| Payment disabled or separate approval record | TODO | TODO | TODO | Missing |

## Required Commands

Paste command outputs with secrets redacted.

```powershell
node .\scripts\verify-trial-environment.mjs
node .\scripts\verify-wechat-evidence.mjs
node .\scripts\verify-legal-privacy-signoff.mjs
node .\scripts\verify-business-decision-evidence.mjs
node .\scripts\verify-wechat-platform-evidence.mjs
```

## Required Gate Results

| Gate | Required Result | Actual Result | Evidence File |
|---|---|---|---|
| Business decision gate | `BUSINESS_DECISION_READY` | TODO | `outputs/zhongcheng-wenshang-business-decision-gate.md` |
| Miniapp environment gate | `TRIAL_ENVIRONMENT_READY` | TODO | `outputs/zhongcheng-wenshang-trial-environment-gate.md` |
| WeChat DevTools/phone evidence gate | `WECHAT_EVIDENCE_READY` | TODO | `outputs/zhongcheng-wenshang-wechat-evidence-gate.md` |
| Legal/privacy sign-off gate | `LEGAL_PRIVACY_SIGNOFF_READY` | TODO | `outputs/zhongcheng-wenshang-legal-privacy-signoff-gate.md` |

## Redaction Checklist

Confirm each as `Redacted` or `Not Applicable`.

| Sensitive Item | Status |
|---|---|
| WeChat AppSecret | TODO |
| Access token | TODO |
| session_key | TODO |
| OpenID / UnionID | TODO |
| Private account phone/email | TODO |
| Merchant ID or payment credentials | TODO |
| Raw tester personal data | TODO |

## Forbidden Content

Do not include:

- Raw `WECHAT_APP_SECRET`.
- Raw access token.
- Raw `session_key`.
- Raw openid or unionid.
- Raw phone numbers or private account email addresses.
- WeChat Pay merchant secret, certificate, API key, or private key.
- Screenshots exposing unrelated account, tester, or merchant data.
- Tourist AppID, localhost, or unapproved domain evidence as real platform evidence.
- sample-only or template-only evidence.
- Draft, pending verification, not yet verified, to be confirmed, or TBC evidence.
- screenshot-only, verbal approval, or manual-note-only evidence.
- fake AppID, test AppID, or unapproved domain evidence.

## After Submission

Update:

- `outputs/zhongcheng-wenshang-evidence-intake-checklist.md`

Then rerun:

- `node .\scripts\verify-trial-environment.mjs`
- `node .\scripts\verify-wechat-evidence.mjs`
- `node .\scripts\verify-legal-privacy-signoff.mjs`
- `node .\scripts\verify-business-decision-evidence.mjs`
- `node .\scripts\verify-wechat-platform-evidence.mjs`
- `node .\scripts\run-trial-gates.mjs`
