# Zhongcheng Wenshang Legal Privacy Sequence

Status: LEGAL_PRIVACY_SEQUENCE_READY

This sequence converts the Legal And Compliance evidence tasks into a gate-aware review order. It is generated from `outputs/zhongcheng-wenshang-owner-evidence-task-board.json`.

Current label remains `NOT_READY_FOR_REAL_PILOT`.

## Boundary

- This sequence does not prove legal/privacy sign-off evidence.
- This sequence does not mean `LEGAL_PRIVACY_SIGNOFF_READY`.
- Current legal/privacy sign-off status remains `LEGAL_PRIVACY_SIGNOFF_NOT_READY` until filled accountable legal evidence passes its gate.
- This sequence does not mean `WECHAT_PLATFORM_EVIDENCE_READY`, `LEGAL_PRIVACY_SIGNOFF_READY`, or `READY_FOR_CONTROLLED_WECHAT_TRIAL`.
- Do not treat this sequence as legal approval, privacy approval, payment approval, organizer-benefit approval, WeChat release approval, or permission to collect real owner PII.
- Do not paste raw phone numbers, openid, unionid, session_key, AppSecret, access tokens, owner contact lists, payment credentials, or private legal drafts.

## Summary

- Legal And Compliance tasks in owner board: 8
- Legal And Compliance tasks sequenced: 8
- Missing Legal And Compliance tasks from sequence: 0

## Phase Guidance

### Phase 1 - Data Scope

Approve what personal data may be collected, why it is collected, how users are informed, and where legal text is hosted.

### Phase 2 - Commercial And Benefit Wording

Review member, points, contribution, and course-consultation wording before any external invitation or sales follow-up script is used.

### Phase 3 - Organizer And PII Process

Approve organizer boundaries and PII access handling before real owner contacts, applications, or regional organizer review are collected.

## Sequenced Legal Privacy Tasks

| Phase | Task ID | Item | Current Status | Evidence Needed | Rerun / Review | Blocking Gates |
|---|---|---|---|---|---|---|
| Phase 1 - Data Scope | LEGAL-03 | Personal-data scope | Missing | Data scope approval note. | Review packet / owner sign-off |  |
| Phase 1 - Data Scope | LEGAL-01 | Privacy policy | Missing | Signed or accountable approval note. | Review packet / owner sign-off | WECHAT_PLATFORM_EVIDENCE_READY, LEGAL_PRIVACY_SIGNOFF_READY, READY_FOR_CONTROLLED_WECHAT_TRIAL |
| Phase 1 - Data Scope | LEGAL-02 | User agreement | Missing | Signed or accountable approval note. | Review packet / owner sign-off | WECHAT_PLATFORM_EVIDENCE_READY, LEGAL_PRIVACY_SIGNOFF_READY, READY_FOR_CONTROLLED_WECHAT_TRIAL |
| Phase 2 - Commercial And Benefit Wording | LEGAL-04 | Member benefit wording | Missing | Approval note. | Review packet / owner sign-off | LEGAL_PRIVACY_SIGNOFF_READY |
| Phase 2 - Commercial And Benefit Wording | LEGAL-06 | Points/contribution wording | Missing | Approval note. | Review packet / owner sign-off | LEGAL_PRIVACY_SIGNOFF_READY |
| Phase 2 - Commercial And Benefit Wording | LEGAL-07 | Course consultation wording | Missing | Approval note. | Review packet / owner sign-off |  |
| Phase 3 - Organizer And PII Process | LEGAL-05 | Organizer agreement | Missing | Approval note. | Review packet / owner sign-off | LEGAL_PRIVACY_SIGNOFF_READY, READY_FOR_CONTROLLED_WECHAT_TRIAL |
| Phase 3 - Organizer And PII Process | LEGAL-08 | PII access process | Missing | Approval note. | Review packet / owner sign-off | LEGAL_PRIVACY_SIGNOFF_READY, READY_FOR_CONTROLLED_WECHAT_TRIAL |

## Minimum Review Order

1. Confirm personal-data scope for learning, activity signup, attribution, course lead, organizer application, and PII access flows.
2. Approve privacy policy and user agreement text and URLs for WeChat platform configuration.
3. Review member benefit, points/contribution, and course-consultation wording against first-release compliance boundaries.
4. Approve organizer agreement wording with no multi-level distribution, no team commission, no automatic settlement, and no permanent regional income.
5. Approve PII access, expiry, revocation, deletion/correction, and escalation process.
6. Fill `outputs/zhongcheng-wenshang-legal-privacy-signoff.md` with redacted accountable approval notes.
7. Run `node .\scripts\verify-legal-privacy-signoff.mjs`.
8. Run `node .\scripts\run-trial-gates.mjs`.

## Stop Rules

- Stop if privacy policy or user agreement URLs are missing.
- Stop if member benefits, points, organizer wording, course consultation, or regional rights imply cash, commission, guaranteed income, or payment readiness.
- Stop if PII access approval does not separate requester, reviewer, and exporter responsibilities.
- Stop if real owner PII would be collected before legal/privacy and data-protection gates pass.
- Stop if WeChat platform privacy guide fields are not aligned to the approved data scope.

