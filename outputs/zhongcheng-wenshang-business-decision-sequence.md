# Zhongcheng Wenshang Business Decision Sequence

Status: BUSINESS_DECISION_SEQUENCE_READY

This sequence converts the Business Owner evidence tasks into a gate-aware decision order. It is generated from `outputs/zhongcheng-wenshang-owner-evidence-task-board.json`.

Current label remains `NOT_READY_FOR_REAL_PILOT`.

## Boundary

- This sequence does not prove business decision evidence.
- This sequence does not mean `BUSINESS_DECISION_READY`.
- Current business decision status remains `BUSINESS_DECISION_NOT_READY` until filled accountable owner evidence passes its gate.
- This sequence does not mean `TRIAL_ENVIRONMENT_READY`, `TECHNICAL_DEPLOYMENT_EVIDENCE_READY`, `WECHAT_PLATFORM_EVIDENCE_READY`, or `READY_FOR_CONTROLLED_WECHAT_TRIAL`.
- Do not treat this sequence as owner approval, legal approval, payment approval, organizer-benefit approval, or permission to invite real external owner users.
- Do not paste raw AppSecret, raw phone numbers, openid, unionid, owner contact lists, payment screenshots, or private legal drafts.

## Summary

- Business Owner tasks in owner board: 5
- Business Owner tasks sequenced: 5
- Missing Business Owner tasks from sequence: 0

## Phase Guidance

### Phase 1 - Pilot Scope

Decide where the first real controlled pilot can happen and how success or stop conditions will be judged.

### Phase 2 - Platform Ownership

Confirm the accountable enterprise AppID owner before technical teams configure WeChat, domains, upload, or real-device evidence.

### Phase 3 - Commercial Boundary

Lock the first-release no-payment and organizer-benefit boundaries before legal wording, event invitation, or operator scripts are approved.

## Sequenced Business Decision Tasks

| Phase | Task ID | Item | Current Status | Evidence Needed | Rerun / Review | Blocking Gates |
|---|---|---|---|---|---|---|
| Phase 1 - Pilot Scope | BUS-01 | First trial city | Missing | Written decision note. | Review packet / owner sign-off | BUSINESS_DECISION_READY, READY_FOR_CONTROLLED_WECHAT_TRIAL |
| Phase 1 - Pilot Scope | BUS-05 | Pilot success criteria | Missing | Written metric note. | Review packet / owner sign-off | BUSINESS_DECISION_READY, READY_FOR_CONTROLLED_WECHAT_TRIAL |
| Phase 2 - Platform Ownership | BUS-02 | WeChat Mini Program AppID ownership | Missing | Redacted AppID screenshot or platform note. | Review packet / owner sign-off | BUSINESS_DECISION_READY, TRIAL_ENVIRONMENT_READY, TECHNICAL_DEPLOYMENT_EVIDENCE_READY, WECHAT_PLATFORM_EVIDENCE_READY |
| Phase 3 - Commercial Boundary | BUS-03 | No-payment first release decision | Missing | Written decision note. | Review packet / owner sign-off | BUSINESS_DECISION_READY |
| Phase 3 - Commercial Boundary | BUS-04 | Organizer boundary | Missing | Written decision note aligned with compliance review. | Review packet / owner sign-off | BUSINESS_DECISION_READY |

## Minimum Decision Order

1. Confirm first trial city and first event boundary.
2. Confirm pilot success criteria and stop conditions.
3. Confirm enterprise WeChat Mini Program AppID ownership.
4. Confirm no-payment first-release decision.
5. Confirm organizer boundary with no multi-level distribution, no team commission, no automatic settlement, and no permanent regional income.
6. Fill `outputs/zhongcheng-wenshang-business-decision-evidence.md` with redacted accountable decision notes.
7. Run `node .\scripts\verify-business-decision-evidence.mjs`.
8. Run `node .\scripts\run-trial-gates.mjs`.

## Stop Rules

- Stop if the first city is not named.
- Stop if AppID ownership is unclear or still uses a tourist/development AppID.
- Stop if payment, membership fee, regional income, or organizer benefit promises are being treated as approved.
- Stop if success criteria do not define both pass and stop conditions for the first controlled pilot.
- Stop if legal/privacy wording has not been reviewed before external invitation copy is used.

