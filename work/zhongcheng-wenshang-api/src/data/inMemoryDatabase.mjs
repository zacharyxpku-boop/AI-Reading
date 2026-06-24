import { roles } from "../domain/permissions.mjs";

export function createInitialState() {
  return {
    users: [
      { id: "user-member-001", name: "Member Owner", role: roles.member, city: "Zhoukou" },
      { id: "user-operator-001", name: "HQ Operator", role: roles.operator, city: "HQ" },
      { id: "user-compliance-001", name: "Compliance Reviewer", role: roles.compliance, city: "HQ" },
      { id: "user-organizer-001", name: "Zhoukou Organizer", role: roles.organizer, city: "Zhoukou" },
    ],
    learningItems: [
      {
        id: "learn-001",
        title: "Turn a reading session into a real store visit",
        minutes: 12,
        industry: "restaurant",
      },
      {
        id: "learn-002",
        title: "Same-city member activity design for hotel owners",
        minutes: 10,
        industry: "hotel",
      },
    ],
    learningCompletions: [],
    shares: [],
    activities: [
      {
        id: "act-zhoukou-001",
        title: "Zhoukou Owner Reading Session",
        city: "Zhoukou",
        time: "2026-07-12 14:00",
        capacity: 30,
      },
    ],
    registrations: [],
    courses: [
      {
        id: "course-growth-001",
        title: "Restaurant and Hotel Owner Growth Course",
        priceLabel: "Member light discount, offline manual confirmation",
      },
    ],
    courseLeads: [],
    conversions: [],
    organizerApplications: [],
    piiAccessRequests: [],
    piiAccessGrants: [],
    dataRightsRequests: [],
    auditLogs: [],
  };
}

// Development-only in-memory database.
// It proves API flow and test behavior, but it is not a production database:
// data is lost on restart, there is no transaction isolation, no backup, and
// no durable audit retention.
export function createDatabase(seed = createInitialState()) {
  const state = structuredClone(seed);

  function nextId(prefix) {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  }

  function audit(actor, action, entityType, entityId, details = {}) {
    state.auditLogs.push({
      id: nextId("audit"),
      actorId: actor?.id ?? "system",
      action,
      entityType,
      entityId,
      details,
      createdAt: new Date().toISOString(),
    });
  }

  return {
    state,
    nextId,
    audit,
  };
}
