const { dataSource } = require("../../services/data/mvp-data-source");

Page({
  data: {
    contribution: {
      learned: 0,
      shares: 0,
      registrations: 0,
      checkIns: 0,
      leads: 0,
      conversions: 0,
      contributionPoints: 0,
      organizerApplications: 0,
      cashEquivalent: false,
      warning: "",
    },
    sourceLabel: "LOADING",
    sourceWarning: "",
    note: "I can help organize local reading events and store visits.",
    organizerPrivacyConsent: false,
    latestApplication: null,
  },

  onLoad() {
    this.loadContribution();
  },

  async loadContribution() {
    const result = await dataSource.loadMemberContribution();
    this.setData({
      contribution: result.data,
      sourceLabel: result.sourceLabel,
      sourceWarning: result.sourceWarning,
    });
  },

  setNote(event) {
    this.setData({ note: event.detail.value });
  },

  setOrganizerPrivacyConsent(event) {
    this.setData({ organizerPrivacyConsent: event.detail.value.includes("accepted") });
  },

  openOrganizerDesk() {
    wx.navigateTo({ url: "/pages/organizer/index" });
  },

  async loginWechat() {
    try {
      await dataSource.loginWithWechat();
      await this.loadContribution();
      wx.showToast({ title: "WeChat login saved", icon: "none" });
    } catch (error) {
      wx.showToast({ title: error.message || "WeChat login not ready", icon: "none" });
    }
  },

  async submitApplication() {
    if (!this.data.organizerPrivacyConsent) {
      wx.showToast({ title: "Please accept privacy consent first", icon: "none" });
      return;
    }

    try {
      const application = await dataSource.submitOrganizerApplication({
        city: "Zhoukou",
        note: this.data.note,
        privacyConsent: true,
      });
      this.setData({ latestApplication: application });
      await this.loadContribution();
      wx.showToast({ title: "Application saved to API", icon: "none" });
    } catch (error) {
      wx.showToast({ title: error.message || "Application failed", icon: "none" });
    }
  },
});
