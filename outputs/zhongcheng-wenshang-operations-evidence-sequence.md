# Zhongcheng Wenshang Operations Evidence Sequence

Status: OPERATIONS_EVIDENCE_SEQUENCE_READY

This sequence converts the Operations evidence tasks into a gate-aware first-event collection order. It is generated from `outputs/zhongcheng-wenshang-owner-evidence-task-board.json`.

Current label remains `NOT_READY_FOR_REAL_PILOT`.

## Boundary

- This sequence does not prove first-event operations evidence.
- This sequence does not mean `OPERATIONS_FIRST_EVENT_READY`.
- Current first-event operations status remains `OPERATIONS_FIRST_EVENT_NOT_READY` until filled accountable operations evidence passes its gate.
- This sequence does not mean `WECHAT_EVIDENCE_READY`, `OPERATIONS_FIRST_EVENT_READY`, or `READY_FOR_CONTROLLED_WECHAT_TRIAL`.
- Do not treat this sequence as operations approval, venue approval, invitation approval, organizer approval, WeChat release approval, or permission to invite real restaurant/hotel owners.
- Do not paste raw phone lists, private owner names, openid, unionid, session_key, access tokens, AppSecret, payment credentials, or unredacted venue contracts.

## Summary

- Operations tasks in owner board: 7
- Operations tasks sequenced: 7
- Missing Operations tasks from sequence: 0

## Phase Guidance

### Phase 1 - Event Definition

Confirm the first event's owner pain point, city, venue, host, date, capacity, and operating boundary before outreach copy or owner lists are used.

### Phase 2 - Outreach Preparation

Prepare redacted restaurant/hotel owner segmentation and invitation copy only after business/legal boundaries are reviewed.

### Phase 3 - Onsite And Follow-up SOP

Define check-in responsibility, exception handling, and 24-hour course-lead follow-up ownership before the first controlled event rehearsal.

### Phase 4 - Organizer Candidate Boundary

Define service-based organizer candidate criteria aligned with the no-commission, no-regional-income compliance boundary.

## Sequenced Operations Tasks

| Phase | Task ID | Item | Current Status | Evidence Needed | Rerun / Review | Blocking Gates |
|---|---|---|---|---|---|---|
| Phase 1 - Event Definition | OPS-01 | First event topic | Missing | Event brief. | Review packet / owner sign-off | WECHAT_EVIDENCE_READY, OPERATIONS_FIRST_EVENT_READY |
| Phase 1 - Event Definition | OPS-02 | Venue and host | Missing | Event plan note. | Review packet / owner sign-off | WECHAT_EVIDENCE_READY, OPERATIONS_FIRST_EVENT_READY |
| Phase 2 - Outreach Preparation | OPS-03 | Seed owner list | Missing | Redacted count and segmentation note, not raw phone list. | Review packet / owner sign-off | OPERATIONS_FIRST_EVENT_READY |
| Phase 2 - Outreach Preparation | OPS-04 | Invitation script | Missing | Script document. | Review packet / owner sign-off | OPERATIONS_FIRST_EVENT_READY |
| Phase 3 - Onsite And Follow-up SOP | OPS-05 | Check-in SOP | Missing | SOP note. | Review packet / owner sign-off | WECHAT_EVIDENCE_READY, OPERATIONS_FIRST_EVENT_READY |
| Phase 3 - Onsite And Follow-up SOP | OPS-06 | Follow-up SOP | Missing | SOP note. | Review packet / owner sign-off | WECHAT_EVIDENCE_READY, OPERATIONS_FIRST_EVENT_READY |
| Phase 4 - Organizer Candidate Boundary | OPS-07 | Organizer candidate criteria | Missing | Criteria note aligned with compliance review. | Review packet / owner sign-off | OPERATIONS_FIRST_EVENT_READY |

## Minimum Operations Order

1. Confirm first event topic, owner pain point, city, venue, host, date, capacity, and event boundary.
2. Confirm seed owner segmentation with redacted counts only, not raw phone lists.
3. Review invitation script against approved business and legal/privacy boundaries.
4. Define check-in owner, method, exception handling, and fallback recording process.
5. Define 24-hour course-lead follow-up owner, SLA, status options, and escalation process.
6. Define organizer candidate criteria as service contribution criteria only, with no commission, no team income, no automatic settlement, and no permanent regional rights.
7. Fill `outputs/zhongcheng-wenshang-operations-first-event-evidence.md` with redacted accountable operations evidence.
8. Run `node .\scripts\verify-operations-first-event.mjs`.
9. Run `node .\scripts\run-trial-gates.mjs`.

## Stop Rules

- Stop if the first event city, venue, host, date, or capacity is not confirmed.
- Stop if invitation copy implies payment readiness, guaranteed returns, commission, regional income, or automatic organizer qualification.
- Stop if raw owner contact lists would be pasted into the repo or evidence packet.
- Stop if legal/privacy sign-off and WeChat evidence gates have not passed before real external owner invitations.
- Stop if check-in and follow-up ownership are unclear.

