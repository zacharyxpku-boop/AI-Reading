const { dataSource } = require("../../services/data/mvp-data-source");

Page({
  data: {
    activities: [],
    registrations: [],
    sourceLabel: "LOADING",
    sourceWarning: "",
    latestRegistration: null,
    latestCheckIn: null,
    isSubmitting: false,
    isLoadingRegistrations: false,
    form: {
      name: "张老板",
      phone: "13800000009",
      privacyConsent: false,
      businessName: "周口样板餐厅",
    },
  },

  onLoad(options = {}) {
    dataSource.captureAttribution(options).catch(() => {});
    this.loadData();
  },

  async loadData() {
    await Promise.all([this.loadActivities(), this.loadRegistrations()]);
  },

  async loadActivities() {
    const result = await dataSource.loadActivities();
    this.setData({
      activities: result.data,
      sourceLabel: result.sourceLabel,
      sourceWarning: result.sourceWarning,
    });
  },

  async loadRegistrations() {
    this.setData({ isLoadingRegistrations: true });
    try {
      const result = await dataSource.listRegistrations();
      this.setData({
        registrations: result.data,
        sourceLabel: result.sourceLabel,
        sourceWarning: result.sourceWarning,
      });
    } finally {
      this.setData({ isLoadingRegistrations: false });
    }
  },

  setName(event) {
    this.setData({ "form.name": event.detail.value });
  },

  setPhone(event) {
    this.setData({ "form.phone": event.detail.value });
  },

  setBusinessName(event) {
    this.setData({ "form.businessName": event.detail.value });
  },

  setPrivacyConsent(event) {
    this.setData({ "form.privacyConsent": event.detail.value.includes("accepted") });
  },

  async registerActivity(event) {
    const activityId = event.currentTarget.dataset.id;
    if (!this.data.form.privacyConsent) {
      wx.showToast({ title: "Please accept privacy consent first", icon: "none" });
      return;
    }
    this.setData({ isSubmitting: true });
    try {
      const registration = await dataSource.registerActivity(activityId, this.data.form);
      this.setData({ latestRegistration: registration });
      await this.loadRegistrations();
      wx.showToast({ title: "报名已写入 API", icon: "none" });
    } catch (error) {
      wx.showToast({ title: error.message || "报名失败", icon: "none" });
    } finally {
      this.setData({ isSubmitting: false });
    }
  },

  async checkInRegistration(event) {
    const registrationId = event.currentTarget.dataset.id;
    if (!registrationId) {
      wx.showToast({ title: "缺少报名 ID，无法签到", icon: "none" });
      return;
    }

    try {
      const checkIn = await dataSource.checkInActivity(registrationId);
      this.setData({ latestCheckIn: checkIn });
      await this.loadRegistrations();
      wx.showToast({ title: "签到已写入 API", icon: "success" });
    } catch (error) {
      wx.showToast({ title: error.message || "签到失败", icon: "none" });
    }
  },
});
