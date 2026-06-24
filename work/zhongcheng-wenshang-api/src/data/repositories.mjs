export function createRepositories(db) {
  const { state, nextId, audit } = db;

  return {
    users: {
      findById(id) {
        return state.users.find((user) => user.id === id) ?? null;
      },
      findDevUser(role) {
        return state.users.find((user) => user.role === role) ?? state.users[0];
      },
      findByOpenid(openid) {
        return state.users.find((user) => user.openid === openid) ?? null;
      },
      createFromWechatProfile(profile) {
        const user = {
          id: nextId("user"),
          openid: profile.openid,
          unionid: profile.unionid ?? "",
          name: "微信用户",
          role: "guest",
          city: "未填写",
          createdAt: new Date().toISOString(),
        };
        state.users.push(user);
        audit(user, "auth.wechatCreateUser", "user", user.id);
        return user;
      },
    },

    learning: {
      list() {
        return state.learningItems;
      },
      create(user, payload) {
        const item = {
          id: nextId("learn"),
          title: payload.title,
          industries: payload.industries ?? ["餐饮", "酒店"],
          scene: payload.scene,
          format: payload.format,
          duration: payload.duration,
          keyTakeaway: payload.keyTakeaway,
          action: payload.action,
          relatedCourseId: payload.relatedCourseId ?? null,
          status: payload.status ?? "published",
          createdBy: user.id,
          createdAt: new Date().toISOString(),
        };
        state.learningItems.unshift(item);
        audit(user, "learning.create", "learningItem", item.id);
        return item;
      },
      complete(user, itemId) {
        const item = state.learningItems.find((entry) => entry.id === itemId);
        if (!item) return null;

        const existing = state.learningCompletions.find(
          (entry) => entry.userId === user.id && entry.itemId === itemId,
        );
        if (existing) return existing;

        const completion = { id: nextId("lc"), userId: user.id, itemId, createdAt: new Date().toISOString() };
        state.learningCompletions.push(completion);
        audit(user, "learning.complete", "learningItem", itemId);
        return completion;
      },
    },

    shares: {
      findBySourceCode(sourceCode) {
        return state.shares.find((entry) => entry.sourceCode === sourceCode) ?? null;
      },
      create(user, payload) {
        const share = {
          id: nextId("share"),
          memberId: user.id,
          targetType: payload.targetType,
          targetId: payload.targetId,
          sourceCode: `ref_${user.id}_${Date.now().toString(36)}`,
          createdAt: new Date().toISOString(),
        };
        state.shares.push(share);
        audit(user, "share.create", payload.targetType, payload.targetId, { sourceCode: share.sourceCode });
        return share;
      },
    },

    activities: {
      list() {
        return state.activities;
      },
      listRegistrations(filters = {}) {
        return state.registrations
          .filter((entry) => !filters.city || entry.city === filters.city)
          .filter((entry) => !filters.status || entry.status === filters.status)
          .filter((entry) => !filters.activityId || entry.activityId === filters.activityId)
          .filter((entry) => !filters.from || String(entry.createdAt || "") >= filters.from)
          .filter((entry) => !filters.to || String(entry.createdAt || "") <= filters.to)
          .sort((left, right) =>
          String(right.createdAt || "").localeCompare(String(left.createdAt || "")),
        );
      },
      create(user, payload) {
        const activity = {
          id: nextId("act"),
          title: payload.title,
          city: payload.city,
          venue: payload.venue,
          startsAt: payload.startsAt,
          type: payload.type,
          audiences: payload.audiences ?? ["餐饮", "酒店"],
          seats: Number(payload.seats),
          host: payload.host,
          status: payload.status ?? "published",
          createdBy: user.id,
          createdAt: new Date().toISOString(),
        };
        state.activities.unshift(activity);
        audit(user, "activity.create", "activity", activity.id);
        return activity;
      },
      register(user, activityId, payload) {
        const activity = state.activities.find((entry) => entry.id === activityId);
        if (!activity) return null;

        const registration = {
          id: nextId("reg"),
          activityId,
          sourceMemberId: payload.sourceMemberId ?? user.id,
          name: payload.name,
          phone: payload.phone,
          businessName: payload.businessName,
          city: payload.city ?? activity.city,
          status: "registered",
          privacyConsentAt: new Date().toISOString(),
          createdAt: new Date().toISOString(),
        };
        state.registrations.push(registration);
        audit(user, "activity.register", "activity", activityId, { registrationId: registration.id });
        return registration;
      },
      checkIn(user, registrationId, options = {}) {
        const registration = state.registrations.find((entry) => entry.id === registrationId);
        if (!registration) return null;
        if (options.city && registration.city !== options.city) return null;
        registration.status = "checked_in";
        registration.checkedInAt = new Date().toISOString();
        registration.checkedInBy = user.id;
        audit(user, "activity.checkIn", "registration", registrationId, options.city ? { cityScope: options.city } : {});
        return registration;
      },
    },

    courses: {
      list() {
        return state.courses;
      },
      listLeads(filters = {}) {
        return state.courseLeads
          .filter((entry) => !filters.status || entry.status === filters.status)
          .filter((entry) => !filters.courseId || entry.courseId === filters.courseId)
          .filter((entry) => !filters.from || String(entry.createdAt || "") >= filters.from)
          .filter((entry) => !filters.to || String(entry.createdAt || "") <= filters.to)
          .sort((left, right) =>
          String(right.createdAt || "").localeCompare(String(left.createdAt || "")),
        );
      },
      submitLead(user, courseId, payload) {
        const course = state.courses.find((entry) => entry.id === courseId);
        if (!course) return null;

        const lead = {
          id: nextId("lead"),
          courseId,
          sourceMemberId: payload.sourceMemberId ?? user.id,
          name: payload.name,
          phone: payload.phone,
          businessName: payload.businessName,
          note: payload.note,
          status: "new",
          privacyConsentAt: new Date().toISOString(),
          createdAt: new Date().toISOString(),
        };
        state.courseLeads.push(lead);
        audit(user, "courseLead.create", "course", courseId, { leadId: lead.id });
        return lead;
      },
      convert(user, leadId, payload) {
        const lead = state.courseLeads.find((entry) => entry.id === leadId);
        if (!lead) return null;
        lead.status = "converted";
        const conversion = {
          id: nextId("conv"),
          leadId,
          amount: Number(payload.amount ?? 0),
          operatorId: user.id,
          createdAt: new Date().toISOString(),
        };
        state.conversions.push(conversion);
        audit(user, "courseLead.convert", "courseLead", leadId, { conversionId: conversion.id });
        return conversion;
      },
      updateStatus(user, leadId, payload) {
        const lead = state.courseLeads.find((entry) => entry.id === leadId);
        if (!lead) return null;
        lead.status = payload.status;
        lead.followUpNote = payload.note ?? "";
        lead.updatedAt = new Date().toISOString();
        audit(user, "courseLead.followUp", "courseLead", leadId, { status: payload.status, note: payload.note ?? "" });
        return lead;
      },
    },

    organizers: {
      list() {
        return [...state.organizerApplications].sort((left, right) =>
          String(right.createdAt || "").localeCompare(String(left.createdAt || "")),
        );
      },
      apply(user, payload) {
        const application = {
          id: nextId("orgapp"),
          userId: user.id,
          city: payload.city,
          note: payload.note,
          status: "pending",
          privacyConsentAt: new Date().toISOString(),
          createdAt: new Date().toISOString(),
        };
        state.organizerApplications.push(application);
        audit(user, "organizer.apply", "organizerApplication", application.id);
        return application;
      },
      review(user, applicationId, payload) {
        const application = state.organizerApplications.find((entry) => entry.id === applicationId);
        if (!application) return null;
        application.status = payload.status;
        application.reviewNote = payload.reviewNote ?? "";
        application.reviewedBy = user.id;
        application.reviewedAt = new Date().toISOString();
        audit(user, "organizer.review", "organizerApplication", applicationId, { status: payload.status });
        return application;
      },
    },

    piiAccess: {
      list() {
        return [...state.piiAccessRequests].sort((left, right) =>
          String(right.createdAt || "").localeCompare(String(left.createdAt || "")),
        );
      },
      create(user, payload) {
        const request = {
          id: nextId("piireq"),
          requesterId: user.id,
          dataset: payload.dataset,
          fields: payload.fields,
          dateRange: payload.dateRange,
          reason: payload.reason,
          status: "pending",
          reviewNote: "",
          reviewedBy: null,
          reviewedAt: null,
          createdAt: new Date().toISOString(),
        };
        state.piiAccessRequests.push(request);
        audit(user, "piiAccess.request", "piiAccessRequest", request.id, {
          dataset: request.dataset,
          fields: request.fields,
          dateRange: request.dateRange,
        });
        return request;
      },
      review(user, requestId, payload) {
        const request = state.piiAccessRequests.find((entry) => entry.id === requestId);
        if (!request) return null;
        request.status = payload.status;
        request.reviewNote = payload.reviewNote ?? "";
        request.reviewedBy = user.id;
        request.reviewedAt = new Date().toISOString();
        let grant = null;
        if (payload.status === "approved") {
          grant = {
            id: nextId("piigrant"),
            requestId: request.id,
            granteeId: request.requesterId,
            grantedBy: user.id,
            dataset: request.dataset,
            fields: request.fields,
            dateRange: request.dateRange,
            reason: request.reason,
            expiresAt: payload.expiresAt,
            revokedAt: null,
            revokedBy: null,
            revokeReason: "",
            createdAt: new Date().toISOString(),
          };
          state.piiAccessGrants.push(grant);
          request.grantId = grant.id;
        }
        audit(user, "piiAccess.review", "piiAccessRequest", requestId, {
          status: payload.status,
          grantId: grant?.id ?? null,
          expiresAt: grant?.expiresAt ?? null,
        });
        return grant ? { ...request, grant } : request;
      },
      findActiveGrant(user, dataset, scope = {}) {
        const now = scope.now ?? new Date().toISOString();
        return (
          state.piiAccessGrants.find((grant) => {
            if (grant.granteeId !== user.id) return false;
            if (grant.dataset !== dataset) return false;
            if (grant.revokedAt) return false;
            if (String(grant.expiresAt) <= String(now)) return false;
            if (!(scope.fields ?? []).every((field) => grant.fields.includes(field))) return false;
            if (scope.from && grant.dateRange?.from && String(scope.from) < String(grant.dateRange.from)) return false;
            if (scope.to && grant.dateRange?.to && String(scope.to) > String(grant.dateRange.to)) return false;
            return true;
          }) ?? null
        );
      },
      revokeGrant(user, grantId, payload = {}) {
        const grant = state.piiAccessGrants.find((entry) => entry.id === grantId);
        if (!grant) return null;
        grant.revokedAt = new Date().toISOString();
        grant.revokedBy = user.id;
        grant.revokeReason = payload.reason ?? "";
        audit(user, "piiAccess.revoke", "piiAccessGrant", grantId, { reason: grant.revokeReason });
        return grant;
      },
    },

    dataRights: {
      list() {
        return [...state.dataRightsRequests].sort((left, right) =>
          String(right.createdAt || "").localeCompare(String(left.createdAt || "")),
        );
      },
      create(user, payload) {
        const request = {
          id: nextId("datarights"),
          requesterId: user.id,
          requestType: payload.requestType,
          subjectName: payload.subjectName,
          subjectPhone: payload.subjectPhone ?? "",
          targetDataset: payload.targetDataset,
          targetRecordId: payload.targetRecordId ?? "",
          requestedChange: payload.requestedChange,
          verificationNote: payload.verificationNote,
          status: "pending",
          resolutionNote: "",
          handledBy: null,
          handledAt: null,
          createdAt: new Date().toISOString(),
          updatedAt: null,
        };
        state.dataRightsRequests.push(request);
        audit(user, "dataRights.request", "dataRightsRequest", request.id, {
          requestType: request.requestType,
          targetDataset: request.targetDataset,
          targetRecordId: request.targetRecordId,
        });
        return request;
      },
      review(user, requestId, payload) {
        const request = state.dataRightsRequests.find((entry) => entry.id === requestId);
        if (!request || request.requesterId === user.id) return null;
        request.status = payload.status;
        request.resolutionNote = payload.resolutionNote ?? "";
        request.handledBy = user.id;
        request.handledAt = new Date().toISOString();
        request.updatedAt = request.handledAt;
        audit(user, "dataRights.review", "dataRightsRequest", requestId, { status: payload.status });
        return request;
      },
    },

    audit: {
      append(actor, action, entityType, entityId, details = {}) {
        audit(actor, action, entityType, entityId, details);
      },
      list() {
        return [...state.auditLogs]
          .sort((left, right) => String(right.createdAt || "").localeCompare(String(left.createdAt || "")))
          .slice(0, 50)
          .map((entry) => {
            const actor = state.users.find((user) => user.id === entry.actorId);
            return {
              id: entry.id,
              actorId: entry.actorId,
              actorName: actor?.name ?? entry.actorId,
              action: entry.action,
              entityType: entry.entityType,
              entityId: entry.entityId,
              details: entry.details ?? {},
              createdAt: entry.createdAt,
            };
          });
      },
    },

    analytics: {
      attributionSummary() {
        const sourceMemberIds = new Set([
          ...state.shares.map((entry) => entry.memberId),
          ...state.registrations.map((entry) => entry.sourceMemberId).filter(Boolean),
          ...state.courseLeads.map((entry) => entry.sourceMemberId).filter(Boolean),
          ...state.conversions
            .map((conversion) => state.courseLeads.find((entry) => entry.id === conversion.leadId)?.sourceMemberId)
            .filter(Boolean),
        ]);

        return [...sourceMemberIds]
          .map((memberId) => {
            const registrations = state.registrations.filter((entry) => entry.sourceMemberId === memberId);
            const leads = state.courseLeads.filter((entry) => entry.sourceMemberId === memberId);
            const conversions = state.conversions.filter((conversion) => {
              const lead = state.courseLeads.find((entry) => entry.id === conversion.leadId);
              return lead?.sourceMemberId === memberId;
            });
            const user = state.users.find((entry) => entry.id === memberId);

            return {
              memberId,
              memberName: user?.name ?? memberId,
              shares: state.shares.filter((entry) => entry.memberId === memberId).length,
              registrations: registrations.length,
              checkIns: registrations.filter((entry) => entry.status === "checked_in").length,
              leads: leads.length,
              conversions: conversions.length,
              contributionPoints: conversions.length * 300,
            };
          })
          .sort(
            (left, right) =>
              right.conversions - left.conversions ||
              right.checkIns - left.checkIns ||
              right.registrations - left.registrations,
          );
      },

      memberContribution(memberId) {
        const registrations = state.registrations.filter((entry) => entry.sourceMemberId === memberId);
        const leads = state.courseLeads.filter((entry) => entry.sourceMemberId === memberId);
        const conversions = state.conversions.filter((conversion) => {
          const lead = state.courseLeads.find((entry) => entry.id === conversion.leadId);
          return lead?.sourceMemberId === memberId;
        });

        return {
          memberId,
          learned: state.learningCompletions.filter((entry) => entry.userId === memberId).length,
          shares: state.shares.filter((entry) => entry.memberId === memberId).length,
          registrations: registrations.length,
          checkIns: registrations.filter((entry) => entry.status === "checked_in").length,
          leads: leads.length,
          conversions: conversions.length,
          contributionPoints: conversions.length * 300,
          organizerApplications: state.organizerApplications.filter((entry) => entry.userId === memberId).length,
          cashEquivalent: false,
          warning: "Contribution records are operational signals only. They are not cash, commission, or guaranteed regional income.",
        };
      },
      pmf() {
        return {
          learnedMembers: new Set(state.learningCompletions.map((entry) => entry.userId)).size,
          shares: state.shares.length,
          registrations: state.registrations.length,
          checkIns: state.registrations.filter((entry) => entry.status === "checked_in").length,
          leads: state.courseLeads.length,
          conversions: state.conversions.length,
          organizerApplications: state.organizerApplications.length,
        };
      },
    },
  };
}
