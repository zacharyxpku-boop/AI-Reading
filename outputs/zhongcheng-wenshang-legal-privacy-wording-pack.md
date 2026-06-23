# Zhongcheng Wenshang Legal And Privacy Wording Pack

Status: review-preparation wording pack. This is not legal advice, not legal sign-off, and not approval to collect real owner personal data.

## Purpose

This pack gives the business, operations, product, and technical teams a consistent set of first-release wording boundaries before legal/privacy review.

It is based on the current MVP scope: member learning, first-line source attribution, offline event registration, check-in, course consultation lead capture, manual conversion record, contribution points, city organizer candidate review, and headquarters operations.

Legal/privacy sign-off still requires `outputs/zhongcheng-wenshang-legal-privacy-signoff.md` and the gate `LEGAL_PRIVACY_SIGNOFF_READY`.

## Source Principles For Review

| Principle | How The Pack Applies It |
|---|---|
| Lawful, proper, necessary, and good-faith processing | Collect only fields needed for registration, course lead follow-up, organizer application, attribution, and audit. |
| Clear and reasonable purpose | Each data field must map to a visible business purpose. |
| Minimum necessary scope | Do not collect ID card, payment data, address book, precise location, facial data, or unrelated business information in first release. |
| minimum necessary operating rule | Every field must have an approved purpose, visible consent wording, access owner, retention rule, and deletion/correction path before real pilot. |
| Transparency and consent | Show privacy-consent language before event registration, course lead submission, and organizer application. |
| User rights and service channel | Provide a visible route for correction, deletion, withdrawal, and contact requests before real pilot. |
| Accountable internal control | Full-phone export requires request, review, expiry, revocation, and audit trail. |

Reference for legal review: PRC Personal Information Protection Law, published by the Cyberspace Administration of China: https://www.cac.gov.cn/2021-08/20/c_1631050028355286.htm

## Privacy Policy Minimum Wording

Recommended first-release position:

> We collect only the information needed to provide event registration, course consultation follow-up, learning records, source attribution, organizer candidate review, and service audit for Zhongcheng Wenshang.

Required coverage:

| Topic | Required Boundary |
|---|---|
| Collected fields | Name, phone, business name, city, role type, event registration record, check-in status, course lead, organizer application, share source, audit log, WeChat login identifier after real login is enabled. |
| Purpose | Registration, check-in, follow-up, learning service, attribution, organizer review, operations audit, and customer service. |
| Not collected in first release | ID card, payment card, bank account, precise location, face image, address book, unrelated financial records, raw transaction data. |
| Retention | Keep only for the approved trial purpose and retention period; define deletion/correction request owner before real pilot. |
| Access | Mask phone by default; full phone requires approved active PII grant with expiry and revocation. |
| Sharing | Do not sell, rent, or publicly disclose personal information. Do not share with city organizers except scoped event service data approved by headquarters. |

## User Agreement Minimum Wording

Recommended first-release position:

> This mini program is used for member learning, event registration, course consultation, and headquarters-reviewed service records. It does not provide online payment, automatic rebate, automatic settlement, or guaranteed regional income in the first release.

Required coverage:

| Topic | Required Boundary |
|---|---|
| Service scope | Learning content, event invitation, registration, check-in, course consultation, manual conversion record, contribution record, organizer application. |
| Account/login | WeChat login is required before real pilot; dev login is only for development and cannot be used as real user identity proof. |
| Content rights | Learning materials are for members; redistribution rules need separate business/legal approval. |
| No payment boundary | First release records course interest only; payment, refund, invoice, membership fee, and online transaction terms require separate approval. |
| Misuse | No false registration, no unauthorized PII export, no impersonation, no income-promise marketing. |

## Member Benefit Wording

Allowed wording:

- Members can access selected Zhongcheng Wenshang learning content.
- Members may receive course consultation priority or light discount after headquarters review.
- Benefits are subject to course rules, activity rules, and legal/privacy review.
- First release records interest and follow-up; it does not complete online payment.

Forbidden wording:

- Membership guarantees income.
- Membership gives permanent regional rights.
- Member points can be exchanged for cash.
- Invite more people to earn team commission.
- Automatic rebate, automatic settlement, or guaranteed return.

## Points And Contribution Wording

Allowed wording:

- Contribution points record learning, sharing, event service, and follow-up contribution.
- Points may support internal growth records, service recognition, or reviewed non-cash benefits.
- Points are not balance, cash, commission, rebate, or settlement proof.
- Points rules can change after headquarters review and legal/privacy review.

Forbidden wording:

- Points equal money.
- Points can be withdrawn.
- Points are calculated from team size or downline revenue.
- Points prove a commission or rebate.
- Points guarantee course discounts, regional rights, or organizer income.

## Organizer Agreement Wording

Allowed wording:

- City organizer is a headquarters-reviewed event service role.
- Organizer may help invite, register, check in, and follow up approved local events.
- Organizer scope is limited by city, event, dataset, time window, and headquarters review.
- Organizer access can be suspended or revoked.
- Any benefits require separate written policy and legal/privacy approval.

Forbidden wording:

- City organizer is an automatic agent.
- Organizer owns the region permanently.
- Organizer receives automatic settlement from every local deal.
- Organizer earns from team recruitment.
- Organizer can export full phone numbers without approved active grant.

## Course Consultation Wording

Allowed wording:

- Submit course interest and wait for manual follow-up.
- Operations can mark contacted status and manual conversion after offline confirmation.
- Online course sale, WeChat Pay, refund, invoice, and paid membership are not enabled in first release.
- Any payment workflow requires separate order, payment, refund, invoice, and legal review.

Forbidden wording:

- Pay directly in this mini program.
- Guaranteed course result.
- Course purchase creates regional rights.
- Course deal triggers automatic rebate.
- Refund terms are approved if no legal/payment approval exists.

## Event Registration Wording

Allowed wording:

- Registration data is used for event attendance, check-in, and 24-hour follow-up.
- Phone is masked in normal operations views.
- City organizer can only support scoped event service after headquarters approval.
- Real owner data collection waits for final readiness gates and legal/privacy sign-off.

Forbidden wording:

- Registration automatically makes the referrer an agent.
- Attendees become paid leads for regional settlement.
- Event invitation promises income, return, or regional rights.

## PII Access Process Wording

Required wording:

- Full-phone export is off by default.
- PII access requires requester, purpose, dataset, fields, date range, reviewer, expiry, and revocation path.
- Self-review is not allowed.
- Approved access is time-limited and scoped.
- Every access request, approval, export, and revocation must be audit logged.

Forbidden wording:

- Operators can export all phones anytime.
- City organizers can download full owner lists.
- Approval never expires.
- Screenshots or CSV files can contain raw phone/openid/unionid in handoff evidence.

## WeChat Platform Privacy Guide Mapping

| Platform Item | First-Release Mapping |
|---|---|
| Phone number | Event registration, course consultation, and service follow-up after explicit consent. |
| WeChat identifier | Login and account association after real WeChat login is enabled. |
| User-submitted business info | Business name, city, and role for event and course service. |
| Activity/check-in records | Event operations and attendance confirmation. |
| Course lead records | Manual course consultation follow-up. |
| Organizer application | Headquarters review of service role candidates. |

## Review Questions For Legal/Privacy Owner

1. Are the collected fields necessary for the stated MVP purpose?
2. Are event registration, course lead, and organizer application consent prompts sufficient?
3. Is phone masking plus active PII grant enough for controlled trial operations?
4. What retention period should apply to registrations, leads, audit logs, and PII grants?
5. What user channel handles correction, deletion, withdrawal, and complaints?
6. Does member benefit wording avoid payment, refund, income, and regional-right claims?
7. Does organizer wording avoid agency, distribution, commission, and permanent territory claims?
8. Is the WeChat privacy guide mapping complete for the selected service category?

## Final Boundary

This wording pack can be used to prepare legal review and align product copy. It does not replace the legal/privacy sign-off file, WeChat platform review, privacy policy publication, user agreement publication, or final readiness gate.

The current product label remains `NOT_READY_FOR_REAL_PILOT` until all hard evidence gates pass.
