const { request } = require("./client");

const api = {
  devLogin(role) {
    return request({ url: "/auth/dev-login", method: "POST", data: { role }, auth: false });
  },

  loginWithWechat(code) {
    return request({ url: "/auth/wechat-login", method: "POST", data: { code }, auth: false });
  },

  getHomeSummary() {
    return request({ url: "/mvp/home-summary" });
  },

  listLearningItems() {
    return request({ url: "/learning-items" });
  },

  createLearningItem(payload) {
    return request({ url: "/learning-items", method: "POST", data: payload });
  },

  completeLearning(itemId) {
    return request({ url: `/learning-items/${itemId}/complete`, method: "POST" });
  },

  createShareLink(payload) {
    return request({ url: "/shares", method: "POST", data: payload });
  },

  resolveShareSource(sourceCode) {
    return request({ url: `/shares/${sourceCode}`, auth: false });
  },

  listActivities() {
    return request({ url: "/activities" });
  },

  createActivity(payload) {
    return request({ url: "/activities", method: "POST", data: payload });
  },

  registerActivity(activityId, payload) {
    return request({ url: `/activities/${activityId}/registrations`, method: "POST", data: payload });
  },

  listRegistrations() {
    return request({ url: "/registrations" });
  },

  checkInActivity(registrationId) {
    return request({ url: `/registrations/${registrationId}/check-in`, method: "POST" });
  },

  listOrganizerRegistrations() {
    return request({ url: "/organizer/registrations" });
  },

  assistCheckInActivity(registrationId) {
    return request({ url: `/organizer/registrations/${registrationId}/check-in`, method: "POST" });
  },

  listCourses() {
    return request({ url: "/courses" });
  },

  submitCourseLead(courseId, payload) {
    return request({ url: `/courses/${courseId}/leads`, method: "POST", data: payload });
  },

  listCourseLeads() {
    return request({ url: "/course-leads" });
  },

  updateCourseLeadStatus(leadId, payload) {
    return request({ url: `/course-leads/${leadId}/status`, method: "PATCH", data: payload });
  },

  recordConversion(leadId, payload) {
    return request({ url: `/course-leads/${leadId}/conversion`, method: "POST", data: payload });
  },

  submitOrganizerApplication(payload) {
    return request({ url: "/organizer-applications", method: "POST", data: payload });
  },

  listOrganizerApplications() {
    return request({ url: "/organizer-applications" });
  },

  reviewOrganizerApplication(applicationId, payload) {
    return request({ url: `/organizer-applications/${applicationId}/review`, method: "POST", data: payload });
  },

  getMemberContribution() {
    return request({ url: "/member/contribution" });
  },

  getPmfMetrics() {
    return request({ url: "/analytics/pmf" });
  },

  getAttributionSummary() {
    return request({ url: "/analytics/attribution" });
  },

  listAuditLogs() {
    return request({ url: "/audit-logs" });
  },

  createPiiAccessRequest(payload) {
    return request({ url: "/pii-access-requests", method: "POST", data: payload });
  },

  listPiiAccessRequests() {
    return request({ url: "/pii-access-requests" });
  },

  reviewPiiAccessRequest(requestId, payload) {
    return request({ url: `/pii-access-requests/${requestId}/review`, method: "POST", data: payload });
  },

  revokePiiAccessGrant(grantId, payload) {
    return request({ url: `/pii-access-grants/${grantId}/revoke`, method: "POST", data: payload });
  },

  createDataRightsRequest(payload) {
    return request({ url: "/data-rights-requests", method: "POST", data: payload });
  },

  listDataRightsRequests() {
    return request({ url: "/data-rights-requests" });
  },

  reviewDataRightsRequest(requestId, payload) {
    return request({ url: `/data-rights-requests/${requestId}/review`, method: "POST", data: payload });
  },
};

module.exports = { api };
