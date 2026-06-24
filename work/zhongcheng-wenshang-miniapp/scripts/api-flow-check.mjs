import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { createServer } from "../../zhongcheng-wenshang-api/src/http/app.mjs";

const require = createRequire(import.meta.url);
let server;

function installMiniappRuntime(apiBaseUrl) {
  const app = {
    globalData: {
      apiBaseUrl,
      mode: "development",
      allowMockFallback: true,
      allowDevLogin: true,
      authToken: "",
      authRole: "",
      currentUser: null,
    },
  };

  globalThis.getApp = () => app;
  globalThis.wx = {
    request({ url, method = "GET", data, header = {}, success, fail }) {
      fetch(url, {
        method,
        headers: header,
        body: method === "GET" ? undefined : JSON.stringify(data || {}),
      })
        .then(async (response) => {
          const payload = await response.json();
          success?.({ statusCode: response.status, data: payload });
        })
        .catch((error) => fail?.(error));
    },
    login({ fail }) {
      fail?.({ errMsg: "wx.login is not available in node miniapp flow check" });
    },
  };

  return app;
}

async function main() {
  server = createServer({ accessLogger: () => {}, errorLogger: () => {} });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();
  const app = installMiniappRuntime(`http://127.0.0.1:${port}`);
  const { dataSource } = require("../services/data/mvp-data-source.js");

  const learning = await dataSource.createLearningItem({
    title: "周口小程序端发布内容",
    industries: ["餐饮", "酒店"],
    scene: "同城邀约",
    format: "图文",
    duration: "8 分钟",
    keyTakeaway: "小程序后台发布内容必须进入后端",
    action: "列出 3 位可邀约老板",
    status: "published",
  });
  assert.equal(learning.title, "周口小程序端发布内容");
  assert.equal(app.globalData.authRole, "operator");

  await dataSource.completeLearning(learning.id);
  assert.equal(app.globalData.authRole, "member");

  const share = await dataSource.createShareLink(learning.id);
  assert.match(share.sourceCode, /^ref_/);
  assert.equal(app.globalData.authRole, "member");

  const attribution = await dataSource.captureAttribution({ sourceCode: share.sourceCode });
  assert.equal(attribution.sourceMemberId, "user-member-001");
  assert.equal(app.globalData.attribution.sourceCode, share.sourceCode);

  const activity = await dataSource.createActivity({
    title: "周口小程序端发布活动",
    city: "周口",
    venue: "淮阳区示范门店",
    startsAt: "2026-07-12T14:00:00+08:00",
    type: "公益读书会",
    audiences: ["餐饮", "酒店"],
    seats: 30,
    host: "中成文商书院总部",
    status: "published",
  });
  assert.equal(activity.title, "周口小程序端发布活动");
  assert.equal(app.globalData.authRole, "operator");

  const registration = await dataSource.registerActivity(activity.id, {
    name: "张老板",
    phone: "13800000009",
    privacyConsent: true,
    businessName: "周口样板餐厅",
  });
  assert.equal(registration.status, "registered");
  assert.equal(registration.sourceMemberId, "user-member-001");
  assert.equal(app.globalData.authRole, "member");

  const registrations = await dataSource.listRegistrations();
  assert.equal(registrations.sourceLabel, "API");
  assert.equal(app.globalData.authRole, "operator");
  const registrationFromList = registrations.data.find((entry) => entry.id === registration.id);
  assert.ok(registrationFromList);

  const checkIn = await dataSource.checkInActivity(registrationFromList.id);
  assert.equal(checkIn.status, "checked_in");
  assert.equal(app.globalData.authRole, "operator");

  const organizerActivity = await dataSource.createActivity({
    title: "Zhoukou Organizer Scope Activity",
    city: "Zhoukou",
    venue: "Zhoukou Demo Store",
    startsAt: "2026-07-20T14:00:00+08:00",
    type: "Reading salon",
    audiences: ["restaurant", "hotel"],
    seats: 20,
    host: "HQ",
    status: "published",
  });
  assert.equal(app.globalData.authRole, "operator");

  const organizerRegistration = await dataSource.registerActivity(organizerActivity.id, {
    name: "Organizer Scope Owner",
    phone: "13800000010",
    privacyConsent: true,
    businessName: "Zhoukou Scope Restaurant",
  });
  assert.equal(organizerRegistration.status, "registered");
  assert.equal(organizerRegistration.sourceMemberId, "user-member-001");
  assert.equal(app.globalData.authRole, "member");

  const outCityActivity = await dataSource.createActivity({
    title: "Nanyang Scope Activity",
    city: "Nanyang",
    venue: "Nanyang Demo Store",
    startsAt: "2026-07-21T14:00:00+08:00",
    type: "Reading salon",
    audiences: ["restaurant", "hotel"],
    seats: 20,
    host: "HQ",
    status: "published",
  });
  assert.equal(app.globalData.authRole, "operator");

  const outCityRegistration = await dataSource.registerActivity(outCityActivity.id, {
    name: "Out City Owner",
    phone: "13800000011",
    privacyConsent: true,
    businessName: "Nanyang Scope Restaurant",
  });
  assert.equal(outCityRegistration.status, "registered");
  assert.equal(outCityRegistration.sourceMemberId, "user-member-001");
  assert.equal(app.globalData.authRole, "member");

  const organizerRegistrations = await dataSource.listOrganizerRegistrations();
  assert.equal(organizerRegistrations.sourceLabel, "API");
  assert.equal(app.globalData.authRole, "organizer");
  assert.equal(organizerRegistrations.data.some((entry) => entry.id === organizerRegistration.id), true);
  assert.equal(organizerRegistrations.data.some((entry) => entry.id === outCityRegistration.id), false);
  const organizerVisibleRegistration = organizerRegistrations.data.find((entry) => entry.id === organizerRegistration.id);
  assert.equal(organizerVisibleRegistration.phone, "138****0010");
  assert.equal(JSON.stringify(organizerRegistrations.data).includes("13800000010"), false);
  await assert.rejects(
    () => dataSource.assistCheckInActivity(outCityRegistration.id),
    /API POST \/organizer\/registrations\/.+\/check-in failed with 404/,
  );
  assert.equal(app.globalData.authRole, "organizer");

  const organizerCheckIn = await dataSource.assistCheckInActivity(organizerRegistration.id);
  assert.equal(organizerCheckIn.status, "checked_in");
  assert.equal(app.globalData.authRole, "organizer");

  const courses = await dataSource.loadCourses();
  assert.equal(courses.sourceLabel, "API");
  const lead = await dataSource.submitCourseLead(courses.data[0].id, {
    name: "Zhang Boss",
    phone: "13800000009",
    privacyConsent: true,
    businessName: "Zhoukou Pilot Restaurant",
    note: "Wants to learn store growth course.",
  });
  assert.equal(lead.sourceMemberId, "user-member-001");
  assert.equal(app.globalData.authRole, "member");

  const courseLeads = await dataSource.listCourseLeads();
  assert.equal(courseLeads.sourceLabel, "API");
  assert.equal(app.globalData.authRole, "operator");
  const leadFromList = courseLeads.data.find((entry) => entry.id === lead.id);
  assert.ok(leadFromList);

  const contactedLead = await dataSource.updateCourseLeadStatus(
    leadFromList.id,
    "contacted",
    "Called and confirmed interest.",
  );
  assert.equal(contactedLead.status, "contacted");
  assert.equal(app.globalData.authRole, "operator");

  await dataSource.recordConversion(leadFromList.id, 3980);
  assert.equal(app.globalData.authRole, "operator");

  const application = await dataSource.submitOrganizerApplication({
    city: "Zhoukou",
    note: "Can help organize local reading events and store visits.",
    privacyConsent: true,
  });
  assert.equal(application.status, "pending");
  assert.equal(app.globalData.authRole, "member");

  const applications = await dataSource.listOrganizerApplications();
  assert.equal(applications.sourceLabel, "API");
  assert.equal(app.globalData.authRole, "operator");
  assert.equal(applications.data.some((entry) => entry.id === application.id), true);

  const reviewedApplication = await dataSource.reviewOrganizerApplication(application.id, {
    status: "approved",
    reviewNote: "Approved for trial operations observation.",
  });
  assert.equal(reviewedApplication.status, "approved");
  assert.equal(app.globalData.authRole, "operator");

  const contribution = await dataSource.loadMemberContribution();
  assert.equal(contribution.sourceLabel, "API");
  assert.equal(app.globalData.authRole, "member");
  assert.equal(contribution.data.learned, 1);
  assert.equal(contribution.data.shares, 1);
  assert.equal(contribution.data.registrations, 3);
  assert.equal(contribution.data.checkIns, 2);
  assert.equal(contribution.data.leads, 1);
  assert.equal(contribution.data.conversions, 1);
  assert.equal(contribution.data.contributionPoints, 300);
  assert.equal(contribution.data.organizerApplications, 1);
  assert.equal(contribution.data.cashEquivalent, false);

  const attributionSummary = await dataSource.loadAttributionSummary();
  assert.equal(attributionSummary.sourceLabel, "API");
  assert.equal(app.globalData.authRole, "operator");
  const attributionRow = attributionSummary.data.find((entry) => entry.memberId === "user-member-001");
  assert.ok(attributionRow);
  assert.equal(attributionRow.shares, 1);
  assert.equal(attributionRow.registrations, 3);
  assert.equal(attributionRow.checkIns, 2);
  assert.equal(attributionRow.leads, 1);
  assert.equal(attributionRow.conversions, 1);
  assert.equal(attributionRow.contributionPoints, 300);

  const auditLogs = await dataSource.listAuditLogs();
  assert.equal(auditLogs.sourceLabel, "API");
  assert.equal(app.globalData.authRole, "operator");
  assert.equal(auditLogs.data.some((entry) => entry.action === "activity.checkIn"), true);
  assert.equal(auditLogs.data.some((entry) => entry.action === "courseLead.followUp"), true);
  assert.equal(auditLogs.data.some((entry) => entry.action === "courseLead.convert"), true);
  assert.equal(auditLogs.data.some((entry) => entry.details?.cityScope === "Zhoukou"), true);
  assert.equal(JSON.stringify(auditLogs.data).includes("13800000009"), false);

  const piiRequest = await dataSource.createPiiAccessRequest({
    dataset: "registrations",
    fields: ["phone"],
    dateRange: { from: "2026-07-01", to: "2026-07-31" },
    reason: "Call checked-in owners for one approved offline event.",
  });
  assert.equal(piiRequest.status, "pending");
  assert.equal(app.globalData.authRole, "operator");

  const piiRequests = await dataSource.listPiiAccessRequests();
  assert.equal(piiRequests.sourceLabel, "API");
  assert.equal(app.globalData.authRole, "operator");
  assert.equal(piiRequests.data.some((entry) => entry.id === piiRequest.id), true);

  await assert.rejects(
    () => dataSource.reviewPiiAccessRequest(piiRequest.id, {
      status: "approved",
      reviewNote: "Self-review should be blocked.",
    }),
    /PII access request cannot be self-reviewed|API POST \/pii-access-requests\/.+\/review failed with 403/,
  );
  assert.equal(app.globalData.authRole, "operator");

  const piiAuditLogs = await dataSource.listAuditLogs();
  assert.equal(piiAuditLogs.data.some((entry) => entry.action === "piiAccess.request"), true);
  assert.equal(piiAuditLogs.data.some((entry) => entry.action === "piiAccess.review"), false);

  const dataRightsRequest = await dataSource.createDataRightsRequest({
    requestType: "correction",
    subjectName: "Trial Owner",
    subjectPhone: "13800000009",
    targetDataset: "registrations",
    targetRecordId: registration.id,
    requestedChange: "Correct business name spelling after verified owner request.",
    verificationNote: "Phone callback verified by operator; no raw recording stored.",
  });
  assert.equal(dataRightsRequest.status, "pending");
  assert.equal(app.globalData.authRole, "operator");

  const dataRightsRequests = await dataSource.listDataRightsRequests();
  assert.equal(dataRightsRequests.sourceLabel, "API");
  assert.equal(app.globalData.authRole, "operator");
  assert.equal(dataRightsRequests.data.some((entry) => entry.id === dataRightsRequest.id), true);

  await assert.rejects(
    () => dataSource.reviewDataRightsRequest(dataRightsRequest.id, {
      status: "completed",
      resolutionNote: "Self-review should be blocked.",
    }),
    /Data rights request cannot be self-reviewed|API POST \/data-rights-requests\/.+\/review failed with 403/,
  );
  assert.equal(app.globalData.authRole, "operator");

  const completedDataRightsRequest = await dataSource.completeDataRightsRequest(dataRightsRequest.id, {
    status: "completed",
    resolutionNote: "Manual correction completed in source system; audit retained.",
  });
  assert.equal(completedDataRightsRequest.status, "completed");
  assert.equal(completedDataRightsRequest.handledBy, "user-compliance-001");
  assert.match(completedDataRightsRequest.warning, /manual handling only/);
  assert.equal(app.globalData.authRole, "compliance");

  const dataRightsAuditLogs = await dataSource.listAuditLogs();
  assert.equal(dataRightsAuditLogs.data.some((entry) => entry.action === "dataRights.request"), true);
  assert.equal(dataRightsAuditLogs.data.some((entry) => entry.action === "dataRights.review"), true);
  assert.equal(JSON.stringify(dataRightsAuditLogs.data).includes("13800000009"), false);

  const pmf = await dataSource.loadPmfMetrics();
  assert.equal(pmf.sourceLabel, "API");
  assert.equal(pmf.data.learnedMembers, 1);
  assert.equal(pmf.data.registrations, 3);
  assert.equal(pmf.data.checkIns, 2);
  assert.equal(pmf.data.leads, 1);
  assert.equal(pmf.data.conversions, 1);
  assert.equal(pmf.data.organizerApplications, 1);

  console.log("Miniapp data source API flow check passed.");
}

try {
  await main();
} finally {
  if (server) await new Promise((resolve) => server.close(resolve));
}
