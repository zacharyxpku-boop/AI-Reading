const { dataSource } = require("../../services/data/mvp-data-source");
const { summary } = require("../../services/mock/mvp-data");

const defaultLearningForm = {
  title: "周口老板试点内容",
  scene: "同城邀约",
  format: "图文",
  duration: "8 分钟",
  keyTakeaway: "内容必须能带到线下活动",
  action: "列出 3 位可邀约老板",
};

const defaultActivityForm = {
  title: "周口餐饮酒店老板公益读书会",
  city: "周口",
  venue: "淮阳区示范门店",
  startsAt: "2026-07-12T14:00:00+08:00",
  type: "公益读书会",
  seats: "30",
  host: "中成文商书院总部",
};

const defaultPiiRequestForm = {
  dataset: "registrations",
  fields: "phone",
  from: "2026-07-01",
  to: "2026-07-31",
  reason: "Call checked-in owners for one approved offline event.",
};

const defaultPiiReviewForm = {
  expiresAt: "2026-08-01T00:00:00+08:00",
  reviewNote: "Approved for one bounded offline event follow-up window.",
  revokeReason: "Access window closed or no longer needed.",
};

const defaultDataRightsRequestForm = {
  requestType: "correction",
  subjectName: "Trial Owner",
  subjectPhone: "13800000009",
  targetDataset: "registrations",
  targetRecordId: "",
  requestedChange: "Correct business name spelling after verified owner request.",
  verificationNote: "Phone callback verified by operator; no raw recording stored.",
};

const defaultDataRightsReviewForm = {
  resolutionNote: "Manual handling completed in source system; audit retained.",
};

function updateField(page, formName, event) {
  const field = event.currentTarget.dataset.field;
  page.setData({ [`${formName}.${field}`]: event.detail.value });
}

function requireFields(payload, fields) {
  return fields.every((field) => String(payload[field] || "").trim());
}

Page({
  data: {
    summary,
    sourceLabel: "API",
    sourceWarning: "",
    learningForm: { ...defaultLearningForm },
    activityForm: { ...defaultActivityForm },
    createdLearning: null,
    createdActivity: null,
    attributionSummary: [],
    auditLogs: [],
    organizerApplications: [],
    reviewedOrganizer: null,
    isSubmittingLearning: false,
    isSubmittingActivity: false,
    isRefreshingAttribution: false,
    isRefreshingAuditLogs: false,
    isReviewingOrganizer: false,
    piiRequestForm: { ...defaultPiiRequestForm },
    piiReviewForm: { ...defaultPiiReviewForm },
    piiAccessRequests: [],
    createdPiiRequest: null,
    reviewedPiiRequest: null,
    isSubmittingPiiRequest: false,
    isRefreshingPiiRequests: false,
    isReviewingPiiRequest: false,
    dataRightsRequestForm: { ...defaultDataRightsRequestForm },
    dataRightsReviewForm: { ...defaultDataRightsReviewForm },
    dataRightsRequests: [],
    createdDataRightsRequest: null,
    reviewedDataRightsRequest: null,
    isSubmittingDataRightsRequest: false,
    isRefreshingDataRightsRequests: false,
    isReviewingDataRightsRequest: false,
  },

  onLoad() {
    this.refreshPmf();
    this.refreshAttributionSummary();
    this.refreshAuditLogs();
    this.refreshOrganizerApplications();
    this.refreshPiiAccessRequests();
    this.refreshDataRightsRequests();
  },

  async refreshPmf() {
    const result = await dataSource.loadPmfMetrics();
    this.setData({
      summary: {
        learned: result.data.learnedMembers,
        registrations: result.data.registrations,
        checkIns: result.data.checkIns,
        leads: result.data.leads,
        conversions: result.data.conversions,
      },
      sourceLabel: result.sourceLabel,
      sourceWarning: result.sourceWarning,
    });
  },

  async refreshAttributionSummary() {
    this.setData({ isRefreshingAttribution: true });
    try {
      const result = await dataSource.loadAttributionSummary();
      this.setData({
        attributionSummary: result.data,
        sourceLabel: result.sourceLabel,
        sourceWarning: result.sourceWarning,
      });
    } finally {
      this.setData({ isRefreshingAttribution: false });
    }
  },

  async refreshAuditLogs() {
    this.setData({ isRefreshingAuditLogs: true });
    try {
      const result = await dataSource.listAuditLogs();
      this.setData({
        auditLogs: result.data,
        sourceLabel: result.sourceLabel,
        sourceWarning: result.sourceWarning,
      });
    } finally {
      this.setData({ isRefreshingAuditLogs: false });
    }
  },

  async refreshOrganizerApplications() {
    const result = await dataSource.listOrganizerApplications();
    this.setData({
      organizerApplications: result.data,
      sourceLabel: result.sourceLabel,
      sourceWarning: result.sourceWarning,
    });
  },

  setLearningField(event) {
    updateField(this, "learningForm", event);
  },

  setActivityField(event) {
    updateField(this, "activityForm", event);
  },

  setPiiRequestField(event) {
    updateField(this, "piiRequestForm", event);
  },

  setPiiReviewField(event) {
    updateField(this, "piiReviewForm", event);
  },

  setDataRightsRequestField(event) {
    updateField(this, "dataRightsRequestForm", event);
  },

  setDataRightsReviewField(event) {
    updateField(this, "dataRightsReviewForm", event);
  },

  async createLearningItem() {
    if (!requireFields(this.data.learningForm, ["title", "scene", "format", "duration", "keyTakeaway", "action"])) {
      wx.showToast({ title: "内容信息未填完整", icon: "none" });
      return;
    }

    this.setData({ isSubmittingLearning: true });
    try {
      const item = await dataSource.createLearningItem({
        ...this.data.learningForm,
        industries: ["餐饮", "酒店"],
        status: "published",
      });
      this.setData({ createdLearning: item });
      await this.refreshAuditLogs();
      wx.showToast({ title: "内容已发布", icon: "success" });
    } catch (error) {
      wx.showToast({ title: error.message || "发布失败", icon: "none" });
    } finally {
      this.setData({ isSubmittingLearning: false });
    }
  },

  async createActivity() {
    if (!requireFields(this.data.activityForm, ["title", "city", "venue", "startsAt", "type", "seats", "host"])) {
      wx.showToast({ title: "活动信息未填完整", icon: "none" });
      return;
    }

    this.setData({ isSubmittingActivity: true });
    try {
      const activity = await dataSource.createActivity({
        ...this.data.activityForm,
        audiences: ["餐饮", "酒店"],
        seats: Number(this.data.activityForm.seats),
        status: "published",
      });
      this.setData({ createdActivity: activity });
      await this.refreshPmf();
      await this.refreshAttributionSummary();
      await this.refreshAuditLogs();
      wx.showToast({ title: "活动已发布", icon: "success" });
    } catch (error) {
      wx.showToast({ title: error.message || "发布失败", icon: "none" });
    } finally {
      this.setData({ isSubmittingActivity: false });
    }
  },

  async approveOrganizer(event) {
    const applicationId = event.currentTarget.dataset.id;
    if (!applicationId) {
      wx.showToast({ title: "缺少申请 ID", icon: "none" });
      return;
    }

    this.setData({ isReviewingOrganizer: true });
    try {
      const reviewed = await dataSource.reviewOrganizerApplication(applicationId, {
        status: "approved",
        reviewNote: "进入试运营观察期，按真实报名、到场、意向和服务质量复核。",
      });
      this.setData({ reviewedOrganizer: reviewed });
      await this.refreshOrganizerApplications();
      await this.refreshPmf();
      await this.refreshAttributionSummary();
      await this.refreshAuditLogs();
      wx.showToast({ title: "已审核通过", icon: "success" });
    } catch (error) {
      wx.showToast({ title: error.message || "审核失败", icon: "none" });
    } finally {
      this.setData({ isReviewingOrganizer: false });
    }
  },

  async refreshPiiAccessRequests() {
    this.setData({ isRefreshingPiiRequests: true });
    try {
      const result = await dataSource.listPiiAccessRequests();
      this.setData({
        piiAccessRequests: result.data,
        sourceLabel: result.sourceLabel,
        sourceWarning: result.sourceWarning,
      });
    } finally {
      this.setData({ isRefreshingPiiRequests: false });
    }
  },

  async createPiiAccessRequest() {
    if (!requireFields(this.data.piiRequestForm, ["dataset", "fields", "from", "to", "reason"])) {
      wx.showToast({ title: "PII request is incomplete", icon: "none" });
      return;
    }

    this.setData({ isSubmittingPiiRequest: true });
    try {
      const request = await dataSource.createPiiAccessRequest({
        dataset: this.data.piiRequestForm.dataset,
        fields: this.data.piiRequestForm.fields.split(",").map((field) => field.trim()).filter(Boolean),
        dateRange: {
          from: this.data.piiRequestForm.from,
          to: this.data.piiRequestForm.to,
        },
        reason: this.data.piiRequestForm.reason,
      });
      this.setData({ createdPiiRequest: request });
      await this.refreshPiiAccessRequests();
      await this.refreshAuditLogs();
      wx.showToast({ title: "PII request recorded", icon: "success" });
    } catch (error) {
      wx.showToast({ title: error.message || "PII request failed", icon: "none" });
    } finally {
      this.setData({ isSubmittingPiiRequest: false });
    }
  },

  async rejectPiiAccessRequest(event) {
    const requestId = event.currentTarget.dataset.id;
    if (!requestId) {
      wx.showToast({ title: "Missing request ID", icon: "none" });
      return;
    }

    this.setData({ isReviewingPiiRequest: true });
    try {
      const reviewed = await dataSource.reviewPiiAccessRequest(requestId, {
        status: "rejected",
        reviewNote: "Rejected until legal sign-off, reviewer separation, bounded scope, and expiry are confirmed.",
      });
      this.setData({ reviewedPiiRequest: reviewed });
      await this.refreshPiiAccessRequests();
      await this.refreshAuditLogs();
      wx.showToast({ title: "PII review recorded", icon: "success" });
    } catch (error) {
      wx.showToast({ title: error.message || "PII review failed", icon: "none" });
    } finally {
      this.setData({ isReviewingPiiRequest: false });
    }
  },

  async approvePiiAccessRequest(event) {
    const requestId = event.currentTarget.dataset.id;
    if (!requestId) {
      wx.showToast({ title: "Missing request ID", icon: "none" });
      return;
    }
    if (!requireFields(this.data.piiReviewForm, ["expiresAt", "reviewNote"])) {
      wx.showToast({ title: "PII approval is incomplete", icon: "none" });
      return;
    }

    this.setData({ isReviewingPiiRequest: true });
    try {
      const reviewed = await dataSource.approvePiiAccessRequest(requestId, {
        expiresAt: this.data.piiReviewForm.expiresAt,
        reviewNote: this.data.piiReviewForm.reviewNote,
      });
      this.setData({ reviewedPiiRequest: reviewed });
      await this.refreshPiiAccessRequests();
      await this.refreshAuditLogs();
      wx.showToast({ title: "PII grant approved", icon: "success" });
    } catch (error) {
      wx.showToast({ title: error.message || "PII approval failed", icon: "none" });
    } finally {
      this.setData({ isReviewingPiiRequest: false });
    }
  },

  async revokePiiAccessGrant(event) {
    const grantId = event.currentTarget.dataset.grantId;
    if (!grantId) {
      wx.showToast({ title: "Missing grant ID", icon: "none" });
      return;
    }

    this.setData({ isReviewingPiiRequest: true });
    try {
      const revoked = await dataSource.revokePiiAccessGrant(grantId, {
        reason: this.data.piiReviewForm.revokeReason,
      });
      this.setData({ reviewedPiiRequest: revoked });
      await this.refreshPiiAccessRequests();
      await this.refreshAuditLogs();
      wx.showToast({ title: "PII grant revoked", icon: "success" });
    } catch (error) {
      wx.showToast({ title: error.message || "PII revoke failed", icon: "none" });
    } finally {
      this.setData({ isReviewingPiiRequest: false });
    }
  },

  async refreshDataRightsRequests() {
    this.setData({ isRefreshingDataRightsRequests: true });
    try {
      const result = await dataSource.listDataRightsRequests();
      this.setData({
        dataRightsRequests: result.data,
        sourceLabel: result.sourceLabel,
        sourceWarning: result.sourceWarning,
      });
    } finally {
      this.setData({ isRefreshingDataRightsRequests: false });
    }
  },

  async createDataRightsRequest() {
    if (!requireFields(this.data.dataRightsRequestForm, ["requestType", "subjectName", "targetDataset", "requestedChange", "verificationNote"])) {
      wx.showToast({ title: "Data rights request is incomplete", icon: "none" });
      return;
    }

    this.setData({ isSubmittingDataRightsRequest: true });
    try {
      const request = await dataSource.createDataRightsRequest(this.data.dataRightsRequestForm);
      this.setData({ createdDataRightsRequest: request });
      await this.refreshDataRightsRequests();
      await this.refreshAuditLogs();
      wx.showToast({ title: "Data rights request recorded", icon: "success" });
    } catch (error) {
      wx.showToast({ title: error.message || "Data rights request failed", icon: "none" });
    } finally {
      this.setData({ isSubmittingDataRightsRequest: false });
    }
  },

  async markDataRightsInReview(event) {
    await this.reviewDataRightsRequest(event, "in_review");
  },

  async completeDataRightsRequest(event) {
    await this.reviewDataRightsRequest(event, "completed");
  },

  async rejectDataRightsRequest(event) {
    await this.reviewDataRightsRequest(event, "rejected");
  },

  async reviewDataRightsRequest(event, status) {
    const requestId = event.currentTarget.dataset.id;
    if (!requestId) {
      wx.showToast({ title: "Missing request ID", icon: "none" });
      return;
    }
    if (!requireFields(this.data.dataRightsReviewForm, ["resolutionNote"])) {
      wx.showToast({ title: "Resolution note is required", icon: "none" });
      return;
    }

    this.setData({ isReviewingDataRightsRequest: true });
    try {
      const payload = {
        status,
        resolutionNote: this.data.dataRightsReviewForm.resolutionNote,
      };
      const reviewed = await dataSource.completeDataRightsRequest(requestId, payload);
      this.setData({ reviewedDataRightsRequest: reviewed });
      await this.refreshDataRightsRequests();
      await this.refreshAuditLogs();
      wx.showToast({ title: "Data rights review recorded", icon: "success" });
    } catch (error) {
      wx.showToast({ title: error.message || "Data rights review failed", icon: "none" });
    } finally {
      this.setData({ isReviewingDataRightsRequest: false });
    }
  },
});
