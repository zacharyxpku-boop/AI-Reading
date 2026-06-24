const { api } = require("../api/contracts");
const mock = require("../mock/mvp-data");

function unwrap(response) {
  if (response && response.ok === true) return response.data;
  return response;
}

function apiUnavailableMessage(error) {
  return `API 不可用，已回退 mock：${error.message || "unknown error"}`;
}

function mockFallbackAllowed() {
  const app = getApp();
  return app.globalData.mode === "development" && app.globalData.allowMockFallback === true;
}

function devLoginAllowed() {
  const app = getApp();
  return app.globalData.mode === "development" && app.globalData.allowDevLogin === true;
}

async function withFallback(loadApi, loadMock) {
  try {
    const data = unwrap(await loadApi());
    return {
      sourceLabel: "API",
      sourceWarning: "",
      data,
    };
  } catch (error) {
    if (!mockFallbackAllowed()) {
      throw new Error(`API unavailable and mock fallback is disabled for this environment: ${error.message || "unknown error"}`);
    }
    return {
      sourceLabel: "MOCK",
      sourceWarning: apiUnavailableMessage(error),
      data: loadMock(),
    };
  }
}

async function ensureDevLogin(role = "member") {
  const app = getApp();
  if (!devLoginAllowed()) {
    throw new Error("Development login is disabled for this environment. Use WeChat login before real pilot.");
  }
  if (app.globalData.authToken && app.globalData.authRole === role) return app.globalData.authToken;

  const response = unwrap(await api.devLogin(role));
  app.globalData.authToken = response.token;
  app.globalData.authRole = role;
  app.globalData.currentUser = response.user;
  app.globalData.authWarning = response.warning;
  return response.token;
}

function currentAttribution() {
  const app = getApp();
  return app.globalData.attribution || null;
}

function withAttribution(payload) {
  const attribution = currentAttribution();
  if (!attribution || payload.sourceMemberId || payload.sourceCode) return payload;
  return {
    ...payload,
    sourceCode: attribution.sourceCode,
    sourceMemberId: attribution.sourceMemberId,
  };
}

function wxLoginCode() {
  return new Promise((resolve, reject) => {
    if (!wx.login) {
      reject(new Error("wx.login 不可用，请在微信开发者工具或真机中验证"));
      return;
    }
    wx.login({
      success(response) {
        if (response.code) resolve(response.code);
        else reject(new Error(response.errMsg || "wx.login 未返回 code"));
      },
      fail(error) {
        reject(new Error(error.errMsg || "wx.login 调用失败"));
      },
    });
  });
}

const dataSource = {
  async loginWithWechat() {
    const code = await wxLoginCode();
    const response = unwrap(await api.loginWithWechat(code));
    const app = getApp();
    app.globalData.authToken = response.token;
    app.globalData.authRole = response.user?.role || "";
    app.globalData.currentUser = response.user;
    app.globalData.authWarning = response.warning;
    return response;
  },

  async loadHome() {
    return withFallback(
      async () => {
        const summary = unwrap(await api.getHomeSummary());
        return {
          northStar: summary.northStar,
          learned: summary.pmf.learnedMembers,
          registrations: summary.pmf.registrations,
          checkIns: summary.pmf.checkIns,
          leads: summary.pmf.leads,
          conversions: summary.pmf.conversions,
          warning: "当前数据来自开发 API；真实试点前仍需微信登录、真实数据库和合规确认。",
        };
      },
      () => mock.summary,
    );
  },

  async loadLearningItems() {
    return withFallback(
      async () => unwrap(await api.listLearningItems()),
      () => mock.learningItems,
    );
  },

  async createLearningItem(payload) {
    await ensureDevLogin("operator");
    return unwrap(await api.createLearningItem(payload));
  },

  async completeLearning(itemId) {
    await ensureDevLogin("member");
    return unwrap(await api.completeLearning(itemId));
  },

  async createShareLink(targetId) {
    await ensureDevLogin("member");
    return unwrap(await api.createShareLink({ targetType: "learning", targetId }));
  },

  async captureAttribution(options = {}) {
    const sourceCode = options.sourceCode || options.ref || options.scene;
    if (!sourceCode) return null;

    const attribution = unwrap(await api.resolveShareSource(sourceCode));
    const app = getApp();
    app.globalData.attribution = attribution;
    return attribution;
  },

  async loadActivities() {
    return withFallback(
      async () => unwrap(await api.listActivities()),
      () => mock.activities,
    );
  },

  async createActivity(payload) {
    await ensureDevLogin("operator");
    return unwrap(await api.createActivity(payload));
  },

  async registerActivity(activityId, payload) {
    await ensureDevLogin("member");
    return unwrap(await api.registerActivity(activityId, withAttribution(payload)));
  },

  async listRegistrations() {
    await ensureDevLogin("operator");
    return withFallback(
      async () => unwrap(await api.listRegistrations()),
      () => [],
    );
  },

  async checkInActivity(registrationId) {
    await ensureDevLogin("operator");
    return unwrap(await api.checkInActivity(registrationId));
  },

  async listOrganizerRegistrations() {
    await ensureDevLogin("organizer");
    return withFallback(
      async () => unwrap(await api.listOrganizerRegistrations()),
      () => [],
    );
  },

  async assistCheckInActivity(registrationId) {
    await ensureDevLogin("organizer");
    return unwrap(await api.assistCheckInActivity(registrationId));
  },

  async loadCourses() {
    return withFallback(
      async () => unwrap(await api.listCourses()),
      () => mock.courses,
    );
  },

  async submitCourseLead(courseId, payload) {
    await ensureDevLogin("member");
    return unwrap(await api.submitCourseLead(courseId, withAttribution(payload)));
  },

  async listCourseLeads() {
    await ensureDevLogin("operator");
    return withFallback(
      async () => unwrap(await api.listCourseLeads()),
      () => [],
    );
  },

  async recordConversion(leadId, amount) {
    await ensureDevLogin("operator");
    return unwrap(await api.recordConversion(leadId, { amount }));
  },

  async updateCourseLeadStatus(leadId, status, note) {
    await ensureDevLogin("operator");
    return unwrap(await api.updateCourseLeadStatus(leadId, { status, note }));
  },

  async loadPmfMetrics() {
    return withFallback(
      async () => {
        await ensureDevLogin("operator");
        return unwrap(await api.getPmfMetrics());
      },
      () => ({
        learnedMembers: mock.summary.learned,
        shares: 0,
        registrations: mock.summary.registrations,
        checkIns: mock.summary.checkIns,
        leads: mock.summary.leads,
        conversions: mock.summary.conversions,
        organizerApplications: 0,
      }),
    );
  },

  async loadAttributionSummary() {
    return withFallback(
      async () => {
        await ensureDevLogin("operator");
        return unwrap(await api.getAttributionSummary());
      },
      () => [],
    );
  },

  async listAuditLogs() {
    return withFallback(
      async () => {
        await ensureDevLogin("operator");
        return unwrap(await api.listAuditLogs());
      },
      () => [],
    );
  },

  async createPiiAccessRequest(payload) {
    await ensureDevLogin("operator");
    return unwrap(await api.createPiiAccessRequest(payload));
  },

  async listPiiAccessRequests() {
    await ensureDevLogin("operator");
    return withFallback(
      async () => unwrap(await api.listPiiAccessRequests()),
      () => [],
    );
  },

  async reviewPiiAccessRequest(requestId, payload) {
    await ensureDevLogin("operator");
    return unwrap(await api.reviewPiiAccessRequest(requestId, payload));
  },

  async approvePiiAccessRequest(requestId, payload) {
    await ensureDevLogin("compliance");
    return unwrap(await api.reviewPiiAccessRequest(requestId, {
      status: "approved",
      ...payload,
    }));
  },

  async revokePiiAccessGrant(grantId, payload) {
    await ensureDevLogin("compliance");
    return unwrap(await api.revokePiiAccessGrant(grantId, payload));
  },

  async createDataRightsRequest(payload) {
    await ensureDevLogin("operator");
    return unwrap(await api.createDataRightsRequest(payload));
  },

  async listDataRightsRequests() {
    await ensureDevLogin("operator");
    return withFallback(
      async () => unwrap(await api.listDataRightsRequests()),
      () => [],
    );
  },

  async reviewDataRightsRequest(requestId, payload) {
    await ensureDevLogin("operator");
    return unwrap(await api.reviewDataRightsRequest(requestId, payload));
  },

  async completeDataRightsRequest(requestId, payload) {
    await ensureDevLogin("compliance");
    return unwrap(await api.reviewDataRightsRequest(requestId, {
      status: "completed",
      ...payload,
    }));
  },

  async submitOrganizerApplication(payload) {
    await ensureDevLogin("member");
    return unwrap(await api.submitOrganizerApplication(payload));
  },

  async loadMemberContribution() {
    return withFallback(
      async () => {
        await ensureDevLogin("member");
        return unwrap(await api.getMemberContribution());
      },
      () => ({
        learned: mock.summary.learned,
        shares: 0,
        registrations: mock.summary.registrations,
        checkIns: mock.summary.checkIns,
        leads: mock.summary.leads,
        conversions: mock.summary.conversions,
        contributionPoints: 0,
        organizerApplications: 0,
        cashEquivalent: false,
        warning: mock.summary.warning,
      }),
    );
  },

  async listOrganizerApplications() {
    await ensureDevLogin("operator");
    return withFallback(
      async () => unwrap(await api.listOrganizerApplications()),
      () => [],
    );
  },

  async reviewOrganizerApplication(applicationId, payload) {
    await ensureDevLogin("operator");
    return unwrap(await api.reviewOrganizerApplication(applicationId, payload));
  },
};

module.exports = { dataSource };
