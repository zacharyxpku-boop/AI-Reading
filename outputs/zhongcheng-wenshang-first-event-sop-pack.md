# Zhongcheng Wenshang First Event SOP Pack

Current boundary: this SOP pack is an operations preparation artifact. It is not filled first-event evidence, not legal approval, and not permission to invite real restaurant or hotel owners before the hard evidence gates pass.

## Required Pre-Event Gates

Before external invitations:

- `BUSINESS_DECISION_READY`
- `LEGAL_PRIVACY_SIGNOFF_READY`
- `TRIAL_ENVIRONMENT_READY`
- `WECHAT_PLATFORM_EVIDENCE_READY`
- `DATA_PROTECTION_EVIDENCE_READY`
- `OPERATIONS_FIRST_EVENT_READY`
- Final label `READY_FOR_CONTROLLED_WECHAT_TRIAL`

If any gate is not ready, run internal rehearsal only.

## Owner Roles

| Role | Owner | Responsibility |
|---|---|---|
| Event owner | Operations | Topic, venue, run-of-show, host coordination, owner invitation list |
| Compliance reviewer | Legal And Compliance | Invitation copy, privacy notice, member benefit wording, organizer wording |
| Technical owner | Technical | WeChat AppID, production miniapp config, backend smoke, data protection evidence |
| Business owner | Business Owner | First city, no-payment boundary, success criteria, organizer boundary |
| Follow-up owner | Operations | Course lead follow-up and 24-hour response tracking |

## Invitation Script

Use this only after the required gates pass.

```text
You are invited to a Zhongcheng Wenshang Academy local learning session for restaurant and hotel owners.

Topic: <event topic>
City: <city>
Time: <date and time>
Venue: <venue>

This session focuses on learning, local owner exchange, and follow-up consultation interest collection. It does not promise income, commission, regional rights, investment return, guaranteed deals, or cash-equivalent points.

If you are interested, please register through the mini program link. Your registration information will be used only for event confirmation, check-in, and follow-up with your consent.
```

Forbidden invitation claims:

- team commission
- multi-level distribution
- Automatic rebate
- permanent regional income
- Guaranteed transaction
- Guaranteed payback
- cash-equivalent points
- Paid membership benefit before legal approval
- WeChat Pay or course payment before payment boundary approval

## Registration Confirmation SOP

1. Confirm the attendee is a restaurant or hotel owner, manager, or invited operator.
2. Confirm privacy consent exists in the miniapp record.
3. Confirm the source attribution is captured from the share link when available.
4. Send neutral confirmation copy:

```text
Your Zhongcheng Wenshang Academy local learning session registration has been received.

Please arrive 15 minutes early for check-in. This activity is for learning and communication only. Any course consultation or organizer application will be handled separately after the session.
```

5. Do not collect extra phone numbers or identity data outside the approved miniapp process.

## Check-In SOP

1. Open the operator or organizer desk.
2. Search the registration list by masked phone suffix, company, or attendee name.
3. Confirm attendee consent and event match.
4. Mark check-in once.
5. If a person is not registered, create a late registration only through the approved miniapp path.
6. Never write raw phone numbers, openids, unionids, or payment notes into chat screenshots or public spreadsheets.

Evidence to capture:

- Redacted check-in count
- Redacted screenshot of check-in status
- Operator name and timestamp
- Issue log for failed check-in attempts

## Course Lead Follow-Up SOP

1. After the event, export only masked lead views unless an active approved PII grant exists.
2. Tag course interest as `new`, `contacted`, `converted`, or `not-fit`.
3. First follow-up SLA: within 24 hours after the event.
4. Record follow-up result in the admin desk.
5. Manual conversion may be recorded only after an offline business confirmation.
6. Do not imply that submitting interest equals purchase, payment, membership upgrade, or guaranteed benefit.

Follow-up script:

```text
Thank you for joining the Zhongcheng Wenshang Academy session. You submitted interest in course consultation. We are following up to understand your business learning needs and whether the current course is suitable.

This is a consultation follow-up only. Any purchase, membership, or service agreement will be confirmed separately under the approved business and legal process.
```

## Organizer Candidate Criteria

A member can be considered as an organizer candidate only when all criteria are met:

- Attended or hosted a real local learning activity
- Has clear restaurant or hotel owner network in the trial city
- Can support event invitation, registration confirmation, and on-site check-in
- Accepts headquarters review and compliance boundaries
- Has no income promise, regional monopoly promise, team commission claim, or cash-equivalent points claim
- Uses approved copy for invitation and follow-up
- Handles personal data only through approved miniapp and backend flows

Organizer candidate review outputs:

- Candidate name or masked member ID
- Trial city and service scope
- Event support evidence
- Compliance reviewer note
- Headquarters decision

## 24-Hour Follow-Up SLA

| Work Item | SLA | Owner | Evidence |
|---|---:|---|---|
| Registration confirmation | Same day | Operations | Redacted confirmation log |
| Check-in issue resolution | Same event day | Operations | Issue log |
| Course interest first follow-up | 24 hours | Follow-up owner | Admin status changed to `contacted` |
| Organizer candidate first review | 3 business days | Business Owner | Review note |
| PII access request review | Before export | Compliance reviewer | Approved active grant or rejection |

## Event-Day Run-Of-Show

| Time | Step | Owner |
|---|---|---|
| T-60 min | Venue, QR code, check-in device, and network check | Operations |
| T-30 min | Staff briefing: compliance boundaries and privacy rules | Event owner |
| T-15 min | Open miniapp check-in desk | Operator |
| Start | Host opening and learning topic | Host |
| Middle | Owner exchange and questions | Host |
| End | Course consultation interest reminder, no payment collection | Host |
| T+2 hours | Check-in reconciliation and issue log | Operations |
| T+24 hours | Lead follow-up and PMF notes | Follow-up owner |

## Evidence Package After Event

Submit `outputs/zhongcheng-wenshang-operations-first-event-evidence.md` only with accepted evidence:

- Event topic, city, venue, host, and date
- Redacted seed owner summary
- Approved invitation script
- Redacted registration count
- Redacted check-in count
- Course lead count and follow-up SLA evidence
- Organizer candidate criteria result
- Issue log
- Compliance reviewer note

## Hard Stop Conditions

Stop external operation if:

- Final readiness gate is not ready
- Legal/privacy sign-off is missing
- Data protection evidence is missing
- WeChat AppID or production API evidence is missing
- Staff uses income, commission, rebate, regional rights, or guaranteed transaction language
- Staff asks for personal data outside the approved miniapp process
- Payment, paid membership, or course purchase is requested before legal/payment boundary approval

## Current Status

This SOP pack is ready to support internal rehearsal and operations training. It does not replace `OPERATIONS_FIRST_EVENT_READY`, because that gate requires filled event evidence.
