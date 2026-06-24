// Repository contract for the real database implementation.
//
// The current API uses createRepositories(createDatabase()) for local
// development. A production implementation must replace it with a repository
// backed by PostgreSQL transactions, parameterized queries, durable audit logs,
// backups, and row/data-scope checks.

export const repositoryContract = {
  users: [
    "findById(id)",
    "findByOpenid(openid)",
    "createFromWechatProfile(profile)",
    "updateRole(userId, role, actor)",
  ],
  learning: ["listPublished(filters)", "create(operator, payload)", "complete(user, itemId)"],
  shares: ["create(user, payload)", "findBySourceCode(sourceCode)", "recordVisit(sourceCode, visitor)"],
  activities: ["listPublished(filters)", "create(operator, payload)", "listRegistrations(operator, filters)", "register(user, activityId, payload)", "checkIn(operator, registrationId)"],
  courses: ["listPublished(filters)", "listLeads(operator, filters)", "submitLead(user, courseId, payload)", "updateStatus(operator, leadId, payload)", "convert(operator, leadId, payload)"],
  organizers: ["list(operator, filters)", "apply(user, payload)", "review(operator, applicationId, payload)"],
  piiAccess: [
    "list(operator, filters)",
    "create(operator, payload)",
    "review(reviewer, requestId, payload)",
    "findActiveGrant(user, dataset, scope)",
    "revokeGrant(reviewer, grantId, payload)",
  ],
  dataRights: [
    "list(operator, filters)",
    "create(operator, payload)",
    "review(reviewer, requestId, payload)",
  ],
  analytics: ["pmf(filters)", "memberContribution(memberId, filters)", "attributionSummary(filters)"],
  audit: ["append(actor, action, entityType, entityId, details)", "list(filters)"],
};

export const productionRepositoryRequirements = [
  "Use parameterized SQL or a safe query builder; never concatenate user input into SQL.",
  "Wrap check-in, conversion, point ledger, and audit writes in transactions.",
  "Do not expose phone/openid/unionid in logs or frontend payloads unless explicitly required.",
  "Enforce role and city/data-scope checks on the server side.",
  "Require a separate time-limited PII access approval grant before any unmasked export.",
  "Record deletion, correction, and withdrawal requests with reviewer separation before manual fulfillment.",
  "Keep audit logs append-only and durable.",
  "Use DATABASE_URL from environment variables only.",
  "Define backup, restore, retention, and deletion policies before real pilot.",
];
