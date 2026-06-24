import { requirePermission, roles } from "../domain/permissions.mjs";

const requiredFields = {
  learningItem: ["title", "scene", "format", "duration", "keyTakeaway", "action"],
  activity: ["title", "city", "venue", "startsAt", "type", "seats", "host"],
  registration: ["name", "phone", "businessName"],
  lead: ["name", "phone", "note"],
  organizerApplication: ["city", "note"],
  piiAccessRequest: ["dataset", "fields", "dateRange", "reason"],
  dataRightsRequest: ["requestType", "subjectName", "targetDataset", "requestedChange", "verificationNote"],
};

const followUpStatuses = new Set(["new", "contacted", "closed"]);
const piiDatasets = new Set(["registrations", "course-leads"]);
const piiReviewStatuses = new Set(["approved", "rejected"]);
const dataRightsRequestTypes = new Set(["deletion", "correction", "withdrawal", "export_question"]);
const dataRightsStatuses = new Set(["in_review", "completed", "rejected"]);

function assertFields(payload, fields) {
  for (const field of fields) {
    if (!payload?.[field]) {
      const error = new Error(`Missing field: ${field}`);
      error.statusCode = 400;
      throw error;
    }
  }
}

function assertPrivacyConsent(payload) {
  if (payload?.privacyConsent !== true) {
    const error = new Error("Privacy consent is required before collecting phone or application details.");
    error.statusCode = 400;
    throw error;
  }
}

function notFound(message) {
  const error = new Error(message);
  error.statusCode = 404;
  return error;
}

function normalizeExportFilters(filters = {}) {
  return Object.fromEntries(
    Object.entries({
      city: filters.city,
      status: filters.status,
      activityId: filters.activityId,
      courseId: filters.courseId,
      from: filters.from,
      to: filters.to,
    }).filter(([, value]) => value !== undefined && value !== null && String(value).trim() !== ""),
  );
}

function shouldIncludePii(filters = {}) {
  return filters.includePii === true || String(filters.includePii || "").toLowerCase() === "true";
}

function assertFutureExpiry(expiresAt) {
  if (!expiresAt || Number.isNaN(Date.parse(expiresAt)) || Date.parse(expiresAt) <= Date.now()) {
    const error = new Error("approved PII access requires a future expiresAt timestamp");
    error.statusCode = 400;
    throw error;
  }
}

async function requireActivePiiGrantIfNeeded(repositories, user, dataset, normalizedFilters, includePii) {
  if (!includePii) return null;
  if (!normalizedFilters.from || !normalizedFilters.to) {
    const error = new Error("includePii export requires bounded from/to filters that fit an active PII access grant.");
    error.statusCode = 403;
    throw error;
  }
  const grant = await repositories.piiAccess.findActiveGrant(user, dataset, {
    fields: ["phone"],
    from: normalizedFilters.from,
    to: normalizedFilters.to,
    now: new Date().toISOString(),
  });
  if (!grant) {
    const error = new Error("Missing active PII access grant for this dataset, field, date range, or expiry.");
    error.statusCode = 403;
    throw error;
  }
  return grant;
}

function maskPhone(phone) {
  const text = phone === undefined || phone === null ? "" : String(phone);
  if (text.length < 7) return text ? "***" : "";
  return `${text.slice(0, 3)}****${text.slice(-4)}`;
}

function applyExportPrivacy(rows, { includePii = false } = {}) {
  if (includePii) return rows;
  return rows.map((row) => ({
    ...row,
    phone: maskPhone(row.phone),
  }));
}

function publicUser(user) {
  return {
    id: user.id,
    name: user.name,
    role: user.role,
    city: user.city,
  };
}

async function resolveSourcePayload(repositories, payload) {
  if (!payload?.sourceCode || payload.sourceMemberId) return payload;

  const share = await repositories.shares.findBySourceCode(payload.sourceCode);
  if (!share) throw notFound("Share source not found");
  return {
    ...payload,
    sourceMemberId: share.memberId,
  };
}

export function createMvpService(repositories) {
  return {
    async devLogin(role = roles.member) {
      const user = await repositories.users.findDevUser(role);
      const token = Buffer.from(JSON.stringify({ userId: user.id, role: user.role })).toString("base64url");
      return {
        token,
        user: publicUser(user),
        warning: "Development token only. Replace with WeChat code2Session before real pilot.",
      };
    },

    async wechatLogin({ code, code2SessionClient, tokenService }) {
      if (!code2SessionClient || !tokenService) {
        const error = new Error("WeChat login is not configured. Provide WECHAT_APP_ID, WECHAT_APP_SECRET, JWT_SECRET, backend session storage, and privacy policy first.");
        error.statusCode = 501;
        throw error;
      }

      const session = await code2SessionClient.exchange(code);
      let user = await repositories.users.findByOpenid(session.openid);
      if (!user) user = await repositories.users.createFromWechatProfile(session);
      const token = tokenService.issue({
        userId: user.id,
        role: user.role,
        authProvider: "wechat",
      });

      return {
        token,
        user: publicUser(user),
        warning: "WeChat login token issued by backend. Do not expose WeChat session key to the client.",
      };
    },

    async homeSummary() {
      return {
        northStar: "有效到场并产生课程意向的餐饮/酒店老板数",
        pmf: await repositories.analytics.pmf(),
      };
    },

    async listLearningItems() {
      return repositories.learning.list();
    },

    async createLearningItem(user, payload) {
      requirePermission(user, "content:create");
      assertFields(payload, requiredFields.learningItem);
      return repositories.learning.create(user, payload);
    },

    async completeLearning(user, itemId) {
      requirePermission(user, "learning:write");
      const completion = await repositories.learning.complete(user, itemId);
      if (!completion) throw notFound("Learning item not found");
      return completion;
    },

    async createShare(user, payload) {
      requirePermission(user, "share:write");
      assertFields(payload, ["targetType", "targetId"]);
      return repositories.shares.create(user, payload);
    },

    async resolveShareSource(sourceCode) {
      const share = await repositories.shares.findBySourceCode(sourceCode);
      if (!share) throw notFound("Share source not found");
      return {
        sourceCode: share.sourceCode,
        sourceMemberId: share.memberId,
        targetType: share.targetType,
        targetId: share.targetId,
      };
    },

    async listActivities() {
      return repositories.activities.list();
    },

    async createActivity(user, payload) {
      requirePermission(user, "activity:create");
      assertFields(payload, requiredFields.activity);
      return repositories.activities.create(user, payload);
    },

    async registerActivity(user, activityId, payload) {
      requirePermission(user, "activity:register");
      assertFields(payload, requiredFields.registration);
      assertPrivacyConsent(payload);
      const sourcedPayload = await resolveSourcePayload(repositories, payload);
      const registration = await repositories.activities.register(user, activityId, sourcedPayload);
      if (!registration) throw notFound("Activity not found");
      return registration;
    },

    async listRegistrations(user) {
      requirePermission(user, "activity:checkin");
      return repositories.activities.listRegistrations();
    },

    async listOrganizerRegistrations(user) {
      requirePermission(user, "activity:assist");
      const rows = await repositories.activities.listRegistrations({ city: user.city });
      return applyExportPrivacy(rows, { includePii: false });
    },

    async checkInActivity(user, registrationId) {
      requirePermission(user, "activity:checkin");
      const registration = await repositories.activities.checkIn(user, registrationId);
      if (!registration) throw notFound("Registration not found");
      return registration;
    },

    async assistCheckInActivity(user, registrationId) {
      requirePermission(user, "activity:assist");
      const registration = await repositories.activities.checkIn(user, registrationId, { city: user.city });
      if (!registration) throw notFound("Registration not found in organizer city scope");
      return registration;
    },

    async listCourses() {
      return repositories.courses.list();
    },

    async submitCourseLead(user, courseId, payload) {
      requirePermission(user, "course:lead");
      assertFields(payload, requiredFields.lead);
      assertPrivacyConsent(payload);
      const sourcedPayload = await resolveSourcePayload(repositories, payload);
      const lead = await repositories.courses.submitLead(user, courseId, sourcedPayload);
      if (!lead) throw notFound("Course not found");
      return lead;
    },

    async listCourseLeads(user) {
      requirePermission(user, "course:convert");
      return repositories.courses.listLeads();
    },

    async recordConversion(user, leadId, payload) {
      requirePermission(user, "course:convert");
      const conversion = await repositories.courses.convert(user, leadId, payload);
      if (!conversion) throw notFound("Course lead not found");
      return conversion;
    },

    async updateCourseLeadStatus(user, leadId, payload) {
      requirePermission(user, "course:convert");
      assertFields(payload, ["status"]);
      if (!followUpStatuses.has(payload.status)) {
        const error = new Error("status must be new, contacted, or closed");
        error.statusCode = 400;
        throw error;
      }
      const lead = await repositories.courses.updateStatus(user, leadId, payload);
      if (!lead) throw notFound("Course lead not found or already converted");
      return lead;
    },

    async submitOrganizerApplication(user, payload) {
      requirePermission(user, "organizer:apply");
      assertFields(payload, requiredFields.organizerApplication);
      assertPrivacyConsent(payload);
      return repositories.organizers.apply(user, payload);
    },

    async listOrganizerApplications(user) {
      requirePermission(user, "organizer:review");
      return repositories.organizers.list();
    },

    async reviewOrganizerApplication(user, applicationId, payload) {
      requirePermission(user, "organizer:review");
      assertFields(payload, ["status"]);
      if (!["approved", "rejected"].includes(payload.status)) {
        const error = new Error("status must be approved or rejected");
        error.statusCode = 400;
        throw error;
      }
      const application = await repositories.organizers.review(user, applicationId, payload);
      if (!application) throw notFound("Organizer application not found");
      return application;
    },

    async createPiiAccessRequest(user, payload) {
      requirePermission(user, "pii:request");
      assertFields(payload, requiredFields.piiAccessRequest);
      if (!piiDatasets.has(payload.dataset)) {
        const error = new Error("dataset must be registrations or course-leads");
        error.statusCode = 400;
        throw error;
      }
      if (!Array.isArray(payload.fields) || payload.fields.length === 0) {
        const error = new Error("fields must be a non-empty array");
        error.statusCode = 400;
        throw error;
      }
      return repositories.piiAccess.create(user, {
        dataset: payload.dataset,
        fields: payload.fields,
        dateRange: payload.dateRange,
        reason: payload.reason,
      });
    },

    async listPiiAccessRequests(user) {
      requirePermission(user, "pii:review");
      return repositories.piiAccess.list();
    },

    async reviewPiiAccessRequest(user, requestId, payload) {
      requirePermission(user, "pii:review");
      assertFields(payload, ["status"]);
      if (!piiReviewStatuses.has(payload.status)) {
        const error = new Error("status must be approved or rejected");
        error.statusCode = 400;
        throw error;
      }
      const existing = (await repositories.piiAccess.list()).find((entry) => entry.id === requestId);
      if (!existing) throw notFound("PII access request not found");
      if (existing.requesterId === user.id) {
        const error = new Error("PII access request cannot be self-reviewed.");
        error.statusCode = 403;
        throw error;
      }
      if (payload.status === "approved") assertFutureExpiry(payload.expiresAt);
      const request = await repositories.piiAccess.review(user, requestId, payload);
      if (!request) throw notFound("PII access request not found");
      return {
        ...request,
        grantsPiiRead: Boolean(request.grant),
        warning: request.grant
          ? "PII access is time-limited and scoped to dataset, fields, and date range. Revoke it when the operational need ends."
          : "Rejected requests do not grant PII access.",
      };
    },

    async revokePiiAccessGrant(user, grantId, payload = {}) {
      requirePermission(user, "pii:review");
      const grant = await repositories.piiAccess.revokeGrant(user, grantId, payload);
      if (!grant) throw notFound("PII access grant not found or already revoked");
      return grant;
    },

    async createDataRightsRequest(user, payload) {
      requirePermission(user, "dataRights:request");
      assertFields(payload, requiredFields.dataRightsRequest);
      if (!dataRightsRequestTypes.has(payload.requestType)) {
        const error = new Error("requestType must be deletion, correction, withdrawal, or export_question");
        error.statusCode = 400;
        throw error;
      }
      return repositories.dataRights.create(user, {
        requestType: payload.requestType,
        subjectName: payload.subjectName,
        subjectPhone: payload.subjectPhone ?? "",
        targetDataset: payload.targetDataset,
        targetRecordId: payload.targetRecordId ?? "",
        requestedChange: payload.requestedChange,
        verificationNote: payload.verificationNote,
      });
    },

    async listDataRightsRequests(user) {
      requirePermission(user, "dataRights:review");
      return repositories.dataRights.list();
    },

    async reviewDataRightsRequest(user, requestId, payload) {
      requirePermission(user, "dataRights:review");
      assertFields(payload, ["status", "resolutionNote"]);
      if (!dataRightsStatuses.has(payload.status)) {
        const error = new Error("status must be in_review, completed, or rejected");
        error.statusCode = 400;
        throw error;
      }
      const existing = (await repositories.dataRights.list()).find((entry) => entry.id === requestId);
      if (!existing) throw notFound("Data rights request not found");
      if (existing.requesterId === user.id) {
        const error = new Error("Data rights request cannot be self-reviewed.");
        error.statusCode = 403;
        throw error;
      }
      const request = await repositories.dataRights.review(user, requestId, payload);
      if (!request) throw notFound("Data rights request not found");
      return {
        ...request,
        warning: "This records manual handling only. Do not claim automated deletion, correction, or legal fulfillment without separate approval evidence.",
      };
    },

    async memberContribution(user) {
      requirePermission(user, "member:contribution:read");
      return repositories.analytics.memberContribution(user.id);
    },

    async pmfMetrics(user) {
      requirePermission(user, "analytics:read");
      return repositories.analytics.pmf();
    },

    async attributionSummary(user) {
      requirePermission(user, "analytics:read");
      return repositories.analytics.attributionSummary();
    },

    async listAuditLogs(user) {
      requirePermission(user, "audit:read");
      return repositories.audit.list();
    },

    async exportRegistrations(user, filters = {}) {
      requirePermission(user, "ops:export");
      const normalizedFilters = normalizeExportFilters(filters);
      const includePii = shouldIncludePii(filters);
      const grant = await requireActivePiiGrantIfNeeded(repositories, user, "registrations", normalizedFilters, includePii);
      const rows = await repositories.activities.listRegistrations(normalizedFilters);
      await repositories.audit.append(user, "export.registrations", "export", "registrations", {
        filters: normalizedFilters,
        count: rows.length,
        piiIncluded: includePii,
        piiAccessGrantId: grant?.id ?? null,
      });
      return applyExportPrivacy(rows, { includePii });
    },

    async exportCourseLeads(user, filters = {}) {
      requirePermission(user, "ops:export");
      const normalizedFilters = normalizeExportFilters(filters);
      const includePii = shouldIncludePii(filters);
      const grant = await requireActivePiiGrantIfNeeded(repositories, user, "course-leads", normalizedFilters, includePii);
      const rows = await repositories.courses.listLeads(normalizedFilters);
      await repositories.audit.append(user, "export.courseLeads", "export", "course-leads", {
        filters: normalizedFilters,
        count: rows.length,
        piiIncluded: includePii,
        piiAccessGrantId: grant?.id ?? null,
      });
      return applyExportPrivacy(rows, { includePii });
    },
  };
}
