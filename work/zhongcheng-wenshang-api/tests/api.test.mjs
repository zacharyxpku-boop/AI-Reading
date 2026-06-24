import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { createServer } from "../src/http/app.mjs";

let server;
let baseUrl;

function request(path, { method = "GET", token, body } = {}) {
  return fetch(`${baseUrl}${path}`, {
    method,
    headers: {
      "content-type": "application/json",
      ...(token ? { authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
}

async function json(path, options) {
  const response = await request(path, options);
  const payload = await response.json();
  return { response, payload };
}

async function text(path, options) {
  const response = await request(path, options);
  const body = await response.text();
  return { response, body };
}

async function login(role) {
  const { response, payload } = await json("/auth/dev-login", { method: "POST", body: { role } });
  assert.equal(response.status, 200);
  return payload.data.token;
}

describe("Zhongcheng Wenshang API scaffold", () => {
  before(async () => {
    server = createServer({ accessLogger: () => {}, errorLogger: () => {} });
    await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
    const address = server.address();
    baseUrl = `http://127.0.0.1:${address.port}`;
  });

  after(async () => {
    await new Promise((resolve) => server.close(resolve));
  });

  it("exposes health and refuses fake WeChat login until credentials exist", async () => {
    const health = await json("/health");
    assert.equal(health.response.status, 200);
    assert.equal(health.payload.ok, true);

    const readiness = await json("/ready");
    assert.equal(readiness.response.status, 503);
    assert.equal(readiness.payload.ok, false);
    assert.equal(readiness.payload.readiness.postgresRepository, false);
    assert.equal(readiness.payload.readiness.wechatLoginConfigured, false);
    assert.equal(readiness.payload.readiness.tokenSigningConfigured, false);

    const wechat = await json("/auth/wechat-login", { method: "POST", body: { code: "mock-code" } });
    assert.equal(wechat.response.status, 501);
    assert.match(wechat.payload.error, /WeChat login is not configured/);
  });

  it("runs the MVP business flow through authenticated API calls", async () => {
    const memberToken = await login("member");
    const operatorToken = await login("operator");
    const complianceToken = await login("compliance");
    const organizerToken = await login("organizer");

    const deniedCreateLearning = await json("/learning-items", {
      method: "POST",
      token: memberToken,
      body: {
        title: "会员不能发布的内容",
        scene: "权限验证",
        format: "图文",
        duration: "5 分钟",
        keyTakeaway: "普通会员不能创建总部内容",
        action: "联系运营",
      },
    });
    assert.equal(deniedCreateLearning.response.status, 403);

    const createdLearning = await json("/learning-items", {
      method: "POST",
      token: operatorToken,
      body: {
        title: "周口餐饮老板活动邀约 SOP",
        industries: ["餐饮", "酒店"],
        scene: "同城邀约",
        format: "图文",
        duration: "9 分钟",
        keyTakeaway: "先约到场，再谈课程意向",
        action: "写出 3 位本周可邀约老板名单",
      },
    });
    assert.equal(createdLearning.response.status, 201);
    assert.equal(createdLearning.payload.data.title, "周口餐饮老板活动邀约 SOP");

    const learning = await json("/learning-items");
    assert.equal(learning.response.status, 200);
    const learningItemId = createdLearning.payload.data.id;

    const completion = await json(`/learning-items/${learningItemId}/complete`, {
      method: "POST",
      token: memberToken,
    });
    assert.equal(completion.response.status, 200);
    assert.equal(completion.payload.data.itemId, learningItemId);

    const share = await json("/shares", {
      method: "POST",
      token: memberToken,
      body: { targetType: "learning", targetId: learningItemId },
    });
    assert.equal(share.response.status, 201);
    assert.match(share.payload.data.sourceCode, /^ref_/);

    const resolvedShare = await json(`/shares/${share.payload.data.sourceCode}`);
    assert.equal(resolvedShare.response.status, 200);
    assert.equal(resolvedShare.payload.data.sourceMemberId, "user-member-001");
    assert.equal(resolvedShare.payload.data.targetId, learningItemId);

    const createdActivity = await json("/activities", {
      method: "POST",
      token: operatorToken,
      body: {
        title: "周口餐饮酒店老板公益读书会",
        city: "Zhoukou",
        venue: "淮阳区示范门店",
        startsAt: "2026-07-12T14:00:00+08:00",
        type: "公益读书会",
        audiences: ["餐饮", "酒店"],
        seats: 30,
        host: "中成文商书院总部",
      },
    });
    assert.equal(createdActivity.response.status, 201);

    const activities = await json("/activities");
    assert.equal(activities.payload.data.some((activity) => activity.id === createdActivity.payload.data.id), true);
    const activityId = createdActivity.payload.data.id;
    const deniedRegistrationWithoutConsent = await json(`/activities/${activityId}/registrations`, {
      method: "POST",
      token: memberToken,
      body: {
        name: "No Consent Owner",
        phone: "13800000008",
        businessName: "No Consent Store",
      },
    });
    assert.equal(deniedRegistrationWithoutConsent.response.status, 400);
    assert.match(deniedRegistrationWithoutConsent.payload.error, /Privacy consent is required/);

    const registration = await json(`/activities/${activityId}/registrations`, {
      method: "POST",
      token: memberToken,
      body: {
        name: "张老板",
        phone: "13800000009",
        businessName: "周口样板餐厅",
        privacyConsent: true,
        sourceCode: share.payload.data.sourceCode,
      },
    });
    assert.equal(registration.response.status, 201);

    const organizerScopedRegistration = await json(`/activities/${activityId}/registrations`, {
      method: "POST",
      token: memberToken,
      body: {
        name: "Organizer Scope Owner",
        phone: "13800000010",
        businessName: "Zhoukou Scope Restaurant",
        privacyConsent: true,
        sourceCode: share.payload.data.sourceCode,
      },
    });
    assert.equal(organizerScopedRegistration.response.status, 201);

    const outCityActivity = await json("/activities", {
      method: "POST",
      token: operatorToken,
      body: {
        title: "Nanyang Owner Salon",
        city: "Nanyang",
        venue: "Nanyang Demo Store",
        startsAt: "2026-07-19T14:00:00+08:00",
        type: "Reading salon",
        audiences: ["restaurant", "hotel"],
        seats: 20,
        host: "HQ",
      },
    });
    assert.equal(outCityActivity.response.status, 201);

    const outCityRegistration = await json(`/activities/${outCityActivity.payload.data.id}/registrations`, {
      method: "POST",
      token: memberToken,
      body: {
        name: "Out City Owner",
        phone: "13800000011",
        businessName: "Nanyang Scope Restaurant",
        privacyConsent: true,
      },
    });
    assert.equal(outCityRegistration.response.status, 201);

    const deniedRegistrations = await json("/registrations", {
      token: memberToken,
    });
    assert.equal(deniedRegistrations.response.status, 403);

    const deniedOrganizerFullList = await json("/registrations", {
      token: organizerToken,
    });
    assert.equal(deniedOrganizerFullList.response.status, 403);

    const deniedMemberOrganizerList = await json("/organizer/registrations", {
      token: memberToken,
    });
    assert.equal(deniedMemberOrganizerList.response.status, 403);

    const organizerRegistrations = await json("/organizer/registrations", {
      token: organizerToken,
    });
    assert.equal(organizerRegistrations.response.status, 200);
    assert.equal(organizerRegistrations.payload.data.some((entry) => entry.id === organizerScopedRegistration.payload.data.id), true);
    assert.equal(organizerRegistrations.payload.data.some((entry) => entry.id === outCityRegistration.payload.data.id), false);
    const organizerVisibleRegistration = organizerRegistrations.payload.data.find((entry) => entry.id === organizerScopedRegistration.payload.data.id);
    assert.equal(organizerVisibleRegistration.phone, "138****0010");
    assert.equal(JSON.stringify(organizerRegistrations.payload.data).includes("13800000010"), false);

    const deniedOrganizerOutCityCheckIn = await json(`/organizer/registrations/${outCityRegistration.payload.data.id}/check-in`, {
      method: "POST",
      token: organizerToken,
    });
    assert.equal(deniedOrganizerOutCityCheckIn.response.status, 404);

    const organizerCheckIn = await json(`/organizer/registrations/${organizerScopedRegistration.payload.data.id}/check-in`, {
      method: "POST",
      token: organizerToken,
    });
    assert.equal(organizerCheckIn.response.status, 200);
    assert.equal(organizerCheckIn.payload.data.status, "checked_in");

    const registrations = await json("/registrations", {
      token: operatorToken,
    });
    assert.equal(registrations.response.status, 200);
    assert.equal(registrations.payload.data.some((entry) => entry.id === registration.payload.data.id), true);

    const deniedCheckIn = await json(`/registrations/${registration.payload.data.id}/check-in`, {
      method: "POST",
      token: memberToken,
    });
    assert.equal(deniedCheckIn.response.status, 403);

    const checkIn = await json(`/registrations/${registration.payload.data.id}/check-in`, {
      method: "POST",
      token: operatorToken,
    });
    assert.equal(checkIn.response.status, 200);
    assert.equal(checkIn.payload.data.status, "checked_in");

    const courses = await json("/courses");
    const courseId = courses.payload.data[0].id;
    const deniedLeadWithoutConsent = await json(`/courses/${courseId}/leads`, {
      method: "POST",
      token: memberToken,
      body: {
        name: "No Consent Lead",
        phone: "13800000008",
        businessName: "No Consent Store",
        note: "No privacy consent.",
      },
    });
    assert.equal(deniedLeadWithoutConsent.response.status, 400);
    assert.match(deniedLeadWithoutConsent.payload.error, /Privacy consent is required/);

    const lead = await json(`/courses/${courseId}/leads`, {
      method: "POST",
      token: memberToken,
      body: {
        name: "张老板",
        phone: "13800000009",
        businessName: "周口样板餐厅",
        note: "想了解门店增长课程",
        privacyConsent: true,
        sourceCode: share.payload.data.sourceCode,
      },
    });
    assert.equal(lead.response.status, 201);

    const deniedCourseLeads = await json("/course-leads", {
      token: memberToken,
    });
    assert.equal(deniedCourseLeads.response.status, 403);

    const courseLeads = await json("/course-leads", {
      token: operatorToken,
    });
    assert.equal(courseLeads.response.status, 200);
    const leadFromList = courseLeads.payload.data.find((entry) => entry.id === lead.payload.data.id);
    assert.ok(leadFromList);

    const deniedFollowUp = await json(`/course-leads/${leadFromList.id}/status`, {
      method: "PATCH",
      token: memberToken,
      body: { status: "contacted", note: "member cannot update follow-up" },
    });
    assert.equal(deniedFollowUp.response.status, 403);

    const followUp = await json(`/course-leads/${leadFromList.id}/status`, {
      method: "PATCH",
      token: operatorToken,
      body: { status: "contacted", note: "电话确认，对增长课有兴趣" },
    });
    assert.equal(followUp.response.status, 200);
    assert.equal(followUp.payload.data.status, "contacted");

    const conversion = await json(`/course-leads/${leadFromList.id}/conversion`, {
      method: "POST",
      token: operatorToken,
      body: { amount: 3980 },
    });
    assert.equal(conversion.response.status, 201);
    assert.equal(conversion.payload.data.amount, 3980);

    const application = await json("/organizer-applications", {
      method: "POST",
      token: memberToken,
      body: {
        city: "周口",
        note: "可以协助本地读书会和到店参访。",
        privacyConsent: true,
      },
    });
    assert.equal(application.response.status, 201);

    const deniedApplicationList = await json("/organizer-applications", {
      token: memberToken,
    });
    assert.equal(deniedApplicationList.response.status, 403);

    const applicationList = await json("/organizer-applications", {
      token: operatorToken,
    });
    assert.equal(applicationList.response.status, 200);
    assert.equal(applicationList.payload.data.some((entry) => entry.id === application.payload.data.id), true);

    const review = await json(`/organizer-applications/${application.payload.data.id}/review`, {
      method: "POST",
      token: operatorToken,
      body: { status: "approved", reviewNote: "进入试运营观察期" },
    });
    assert.equal(review.response.status, 200);
    assert.equal(review.payload.data.status, "approved");

    const contribution = await json("/member/contribution", { token: memberToken });
    assert.equal(contribution.response.status, 200);
    assert.deepEqual(
      {
        learned: contribution.payload.data.learned,
        shares: contribution.payload.data.shares,
        registrations: contribution.payload.data.registrations,
        checkIns: contribution.payload.data.checkIns,
        leads: contribution.payload.data.leads,
        conversions: contribution.payload.data.conversions,
        contributionPoints: contribution.payload.data.contributionPoints,
        organizerApplications: contribution.payload.data.organizerApplications,
        cashEquivalent: contribution.payload.data.cashEquivalent,
      },
      {
        learned: 1,
        shares: 1,
        registrations: 3,
        checkIns: 2,
        leads: 1,
        conversions: 1,
        contributionPoints: 300,
        organizerApplications: 1,
        cashEquivalent: false,
      },
    );

    const deniedAttribution = await json("/analytics/attribution", { token: memberToken });
    assert.equal(deniedAttribution.response.status, 403);

    const attribution = await json("/analytics/attribution", { token: operatorToken });
    assert.equal(attribution.response.status, 200);
    const memberAttribution = attribution.payload.data.find((entry) => entry.memberId === "user-member-001");
    assert.ok(memberAttribution);
    assert.deepEqual(
      {
        shares: memberAttribution.shares,
        registrations: memberAttribution.registrations,
        checkIns: memberAttribution.checkIns,
        leads: memberAttribution.leads,
        conversions: memberAttribution.conversions,
        contributionPoints: memberAttribution.contributionPoints,
      },
      {
        shares: 1,
        registrations: 3,
        checkIns: 2,
        leads: 1,
        conversions: 1,
        contributionPoints: 300,
      },
    );

    const deniedAuditLogs = await json("/audit-logs", { token: memberToken });
    assert.equal(deniedAuditLogs.response.status, 403);

    const auditLogs = await json("/audit-logs", { token: operatorToken });
    assert.equal(auditLogs.response.status, 200);
    assert.equal(auditLogs.payload.data.some((entry) => entry.action === "activity.checkIn"), true);
    assert.equal(auditLogs.payload.data.some((entry) => entry.action === "courseLead.followUp"), true);
    assert.equal(auditLogs.payload.data.some((entry) => entry.action === "courseLead.convert"), true);
    assert.equal(JSON.stringify(auditLogs.payload.data).includes("13800000009"), false);

    const deniedRegistrationExport = await request("/exports/registrations.csv", { token: memberToken });
    assert.equal(deniedRegistrationExport.status, 403);

    const from = encodeURIComponent("2020-01-01T00:00:00.000Z");
    const to = encodeURIComponent("2099-12-31T23:59:59.999Z");
    const registrationExport = await text(`/exports/registrations.csv?status=checked_in&from=${from}&to=${to}`, { token: operatorToken });
    assert.equal(registrationExport.response.status, 200);
    assert.match(registrationExport.response.headers.get("content-type"), /text\/csv/);
    assert.equal(registrationExport.response.headers.get("cache-control"), "no-store");
    assert.match(registrationExport.body, /activityTitle,name,phone,businessName/);
    assert.match(registrationExport.body, /138\*\*\*\*0009/);
    assert.doesNotMatch(registrationExport.body, /13800000009/);
    assert.match(registrationExport.body, /checked_in/);

    const registrationExportWithPii = await json(`/exports/registrations.csv?status=checked_in&from=${from}&to=${to}&includePii=true`, { token: operatorToken });
    assert.equal(registrationExportWithPii.response.status, 403);
    assert.match(registrationExportWithPii.payload.error, /active PII access grant/);

    const deniedLeadExport = await request("/exports/course-leads.csv", { token: memberToken });
    assert.equal(deniedLeadExport.status, 403);

    const leadExport = await text(`/exports/course-leads.csv?status=converted&from=${from}&to=${to}`, { token: operatorToken });
    assert.equal(leadExport.response.status, 200);
    assert.match(leadExport.response.headers.get("content-type"), /text\/csv/);
    assert.equal(leadExport.response.headers.get("cache-control"), "no-store");
    assert.match(leadExport.body, /courseTitle,name,phone,businessName,note/);
    assert.match(leadExport.body, /138\*\*\*\*0009/);
    assert.doesNotMatch(leadExport.body, /13800000009/);
    assert.match(leadExport.body, /converted/);

    const leadExportWithPii = await json(`/exports/course-leads.csv?status=converted&from=${from}&to=${to}&includePii=true`, { token: operatorToken });
    assert.equal(leadExportWithPii.response.status, 403);
    assert.match(leadExportWithPii.payload.error, /active PII access grant/);

    const deniedMemberPiiRequest = await json("/pii-access-requests", {
      method: "POST",
      token: memberToken,
      body: {
        dataset: "registrations",
        fields: ["phone"],
        dateRange: { from: "2020-01-01T00:00:00.000Z", to: "2099-12-31T23:59:59.999Z" },
        reason: "member must not request PII export access",
      },
    });
    assert.equal(deniedMemberPiiRequest.response.status, 403);

    const invalidPiiRequest = await json("/pii-access-requests", {
      method: "POST",
      token: operatorToken,
      body: {
        dataset: "members",
        fields: ["phone"],
        dateRange: { from: "2020-01-01T00:00:00.000Z", to: "2099-12-31T23:59:59.999Z" },
        reason: "invalid dataset should be rejected",
      },
    });
    assert.equal(invalidPiiRequest.response.status, 400);
    assert.match(invalidPiiRequest.payload.error, /dataset/);

    const piiRequest = await json("/pii-access-requests", {
      method: "POST",
      token: operatorToken,
      body: {
        dataset: "registrations",
        fields: ["phone"],
        dateRange: { from: "2020-01-01T00:00:00.000Z", to: "2099-12-31T23:59:59.999Z" },
        reason: "Call checked-in owners for one approved offline event.",
      },
    });
    assert.equal(piiRequest.response.status, 201);
    assert.equal(piiRequest.payload.data.status, "pending");
    assert.deepEqual(piiRequest.payload.data.fields, ["phone"]);

    const deniedMemberPiiList = await json("/pii-access-requests", { token: memberToken });
    assert.equal(deniedMemberPiiList.response.status, 403);

    const piiRequests = await json("/pii-access-requests", { token: operatorToken });
    assert.equal(piiRequests.response.status, 200);
    assert.equal(piiRequests.payload.data.some((entry) => entry.id === piiRequest.payload.data.id), true);

    const deniedSelfReview = await json(`/pii-access-requests/${piiRequest.payload.data.id}/review`, {
      method: "POST",
      token: operatorToken,
      body: { status: "approved", reviewNote: "self review must be blocked" },
    });
    assert.equal(deniedSelfReview.response.status, 403);
    assert.match(deniedSelfReview.payload.error, /self-reviewed/);

    const approvedPiiRequest = await json(`/pii-access-requests/${piiRequest.payload.data.id}/review`, {
      method: "POST",
      token: complianceToken,
      body: {
        status: "approved",
        reviewNote: "limited event follow-up export",
        expiresAt: "2099-12-31T23:59:59.999Z",
      },
    });
    assert.equal(approvedPiiRequest.response.status, 200);
    assert.equal(approvedPiiRequest.payload.data.grantsPiiRead, true);
    assert.equal(approvedPiiRequest.payload.data.grant.dataset, "registrations");
    assert.equal(approvedPiiRequest.payload.data.grant.granteeId, "user-operator-001");

    const approvedRegistrationExport = await text(`/exports/registrations.csv?status=checked_in&from=${from}&to=${to}&includePii=true`, {
      token: operatorToken,
    });
    assert.equal(approvedRegistrationExport.response.status, 200);
    assert.match(approvedRegistrationExport.body, /13800000009/);

    const revokedGrant = await json(`/pii-access-grants/${approvedPiiRequest.payload.data.grant.id}/revoke`, {
      method: "POST",
      token: complianceToken,
      body: { reason: "follow-up complete" },
    });
    assert.equal(revokedGrant.response.status, 200);
    assert.equal(revokedGrant.payload.data.revokedBy, "user-compliance-001");

    const exportAfterRevoke = await json(`/exports/registrations.csv?status=checked_in&from=${from}&to=${to}&includePii=true`, {
      token: operatorToken,
    });
    assert.equal(exportAfterRevoke.response.status, 403);
    assert.match(exportAfterRevoke.payload.error, /active PII access grant/);

    const exportAuditLogs = await json("/audit-logs", { token: operatorToken });
    assert.equal(exportAuditLogs.response.status, 200);
    assert.equal(exportAuditLogs.payload.data.some((entry) => entry.action === "export.registrations"), true);
    assert.equal(exportAuditLogs.payload.data.some((entry) => entry.action === "export.courseLeads"), true);
    assert.equal(exportAuditLogs.payload.data.some((entry) => entry.action === "piiAccess.request"), true);
    assert.equal(exportAuditLogs.payload.data.some((entry) => entry.action === "piiAccess.review"), true);
    assert.equal(exportAuditLogs.payload.data.some((entry) => entry.action === "piiAccess.revoke"), true);
    const registrationExportAudit = exportAuditLogs.payload.data.find((entry) => entry.action === "export.registrations");
    assert.equal(registrationExportAudit.details.filters.from, "2020-01-01T00:00:00.000Z");
    assert.equal(registrationExportAudit.details.filters.to, "2099-12-31T23:59:59.999Z");
    assert.equal(exportAuditLogs.payload.data.some((entry) => entry.action === "export.registrations" && entry.details.piiIncluded === false), true);
    assert.equal(exportAuditLogs.payload.data.some((entry) => entry.action === "export.registrations" && entry.details.piiIncluded === true), true);
    assert.equal(exportAuditLogs.payload.data.some((entry) => entry.action === "export.courseLeads" && entry.details.piiIncluded === false), true);
    assert.equal(exportAuditLogs.payload.data.some((entry) => entry.action === "export.courseLeads" && entry.details.piiIncluded === true), false);
    assert.equal(JSON.stringify(exportAuditLogs.payload.data).includes("13800000009"), false);

    const deniedMemberDataRightsRequest = await json("/data-rights-requests", {
      method: "POST",
      token: memberToken,
      body: {
        requestType: "correction",
        subjectName: "Trial Owner",
        subjectPhone: "13800000009",
        targetDataset: "registrations",
        targetRecordId: registration.payload.data.id,
        requestedChange: "Correct business name spelling after verified owner request.",
        verificationNote: "Member-side self-service is not enabled in this MVP.",
      },
    });
    assert.equal(deniedMemberDataRightsRequest.response.status, 403);

    const invalidDataRightsRequest = await json("/data-rights-requests", {
      method: "POST",
      token: operatorToken,
      body: {
        requestType: "erase_everything",
        subjectName: "Trial Owner",
        targetDataset: "registrations",
        requestedChange: "Invalid request type must be rejected.",
        verificationNote: "Operator checked identity boundary.",
      },
    });
    assert.equal(invalidDataRightsRequest.response.status, 400);
    assert.match(invalidDataRightsRequest.payload.error, /requestType/);

    const dataRightsRequest = await json("/data-rights-requests", {
      method: "POST",
      token: operatorToken,
      body: {
        requestType: "correction",
        subjectName: "Trial Owner",
        subjectPhone: "13800000009",
        targetDataset: "registrations",
        targetRecordId: registration.payload.data.id,
        requestedChange: "Correct business name spelling after verified owner request.",
        verificationNote: "Phone callback verified by operator; no raw recording stored.",
      },
    });
    assert.equal(dataRightsRequest.response.status, 201);
    assert.equal(dataRightsRequest.payload.data.status, "pending");
    assert.equal(dataRightsRequest.payload.data.requesterId, "user-operator-001");

    const deniedMemberDataRightsList = await json("/data-rights-requests", { token: memberToken });
    assert.equal(deniedMemberDataRightsList.response.status, 403);

    const dataRightsRequests = await json("/data-rights-requests", { token: complianceToken });
    assert.equal(dataRightsRequests.response.status, 200);
    assert.equal(dataRightsRequests.payload.data.some((entry) => entry.id === dataRightsRequest.payload.data.id), true);

    const deniedDataRightsSelfReview = await json(`/data-rights-requests/${dataRightsRequest.payload.data.id}/review`, {
      method: "POST",
      token: operatorToken,
      body: { status: "completed", resolutionNote: "self review must be blocked" },
    });
    assert.equal(deniedDataRightsSelfReview.response.status, 403);
    assert.match(deniedDataRightsSelfReview.payload.error, /Data rights request cannot be self-reviewed/);

    const completedDataRightsRequest = await json(`/data-rights-requests/${dataRightsRequest.payload.data.id}/review`, {
      method: "POST",
      token: complianceToken,
      body: {
        status: "completed",
        resolutionNote: "Manual correction completed in source system; audit retained.",
      },
    });
    assert.equal(completedDataRightsRequest.response.status, 200);
    assert.equal(completedDataRightsRequest.payload.data.status, "completed");
    assert.equal(completedDataRightsRequest.payload.data.handledBy, "user-compliance-001");
    assert.match(completedDataRightsRequest.payload.data.warning, /manual handling only/);

    const dataRightsAuditLogs = await json("/audit-logs", { token: operatorToken });
    assert.equal(dataRightsAuditLogs.response.status, 200);
    assert.equal(dataRightsAuditLogs.payload.data.some((entry) => entry.action === "dataRights.request"), true);
    assert.equal(dataRightsAuditLogs.payload.data.some((entry) => entry.action === "dataRights.review"), true);
    assert.equal(JSON.stringify(dataRightsAuditLogs.payload.data).includes("13800000009"), false);

    const pmf = await json("/analytics/pmf", { token: operatorToken });
    assert.equal(pmf.response.status, 200);
    assert.deepEqual(
      {
        learnedMembers: pmf.payload.data.learnedMembers,
        shares: pmf.payload.data.shares,
        registrations: pmf.payload.data.registrations,
        checkIns: pmf.payload.data.checkIns,
        leads: pmf.payload.data.leads,
        conversions: pmf.payload.data.conversions,
        organizerApplications: pmf.payload.data.organizerApplications,
      },
      {
        learnedMembers: 1,
        shares: 1,
        registrations: 3,
        checkIns: 2,
        leads: 1,
        conversions: 1,
        organizerApplications: 1,
      },
    );
  });
});
