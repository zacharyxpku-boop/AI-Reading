const { dataSource } = require("../../services/data/mvp-data-source");

Page({
  data: {
    courses: [],
    courseLeads: [],
    sourceLabel: "LOADING",
    sourceWarning: "",
    latestLead: null,
    latestConversion: null,
    isSubmittingLead: false,
    isLoadingLeads: false,
    lead: {
      name: "Zhang Boss",
      phone: "13800000009",
      businessName: "Zhoukou Pilot Restaurant",
      note: "Wants to learn store growth course.",
      privacyConsent: false,
    },
  },

  onLoad(options = {}) {
    dataSource.captureAttribution(options).catch(() => {});
    this.loadData();
  },

  async loadData() {
    await Promise.all([this.loadCourses(), this.loadCourseLeads()]);
  },

  async loadCourses() {
    const result = await dataSource.loadCourses();
    this.setData({
      courses: result.data,
      sourceLabel: result.sourceLabel,
      sourceWarning: result.sourceWarning,
    });
  },

  async loadCourseLeads() {
    this.setData({ isLoadingLeads: true });
    try {
      const result = await dataSource.listCourseLeads();
      this.setData({
        courseLeads: result.data,
        sourceLabel: result.sourceLabel,
        sourceWarning: result.sourceWarning,
      });
    } finally {
      this.setData({ isLoadingLeads: false });
    }
  },

  setLeadName(event) {
    this.setData({ "lead.name": event.detail.value });
  },

  setLeadPhone(event) {
    this.setData({ "lead.phone": event.detail.value });
  },

  setLeadBusinessName(event) {
    this.setData({ "lead.businessName": event.detail.value });
  },

  setLeadNote(event) {
    this.setData({ "lead.note": event.detail.value });
  },

  setLeadPrivacyConsent(event) {
    this.setData({ "lead.privacyConsent": event.detail.value.includes("accepted") });
  },

  async submitLead(event) {
    const courseId = event.currentTarget.dataset.id;
    if (!this.data.lead.privacyConsent) {
      wx.showToast({ title: "Please accept privacy consent first", icon: "none" });
      return;
    }
    this.setData({ isSubmittingLead: true });
    try {
      const lead = await dataSource.submitCourseLead(courseId, this.data.lead);
      this.setData({ latestLead: lead });
      await this.loadCourseLeads();
      wx.showToast({ title: "Lead saved to API", icon: "none" });
    } catch (error) {
      wx.showToast({ title: error.message || "Lead submit failed", icon: "none" });
    } finally {
      this.setData({ isSubmittingLead: false });
    }
  },

  async markLeadContacted(event) {
    const leadId = event.currentTarget.dataset.id;
    if (!leadId) {
      wx.showToast({ title: "Missing lead ID", icon: "none" });
      return;
    }

    try {
      await dataSource.updateCourseLeadStatus(leadId, "contacted", "Operator called and confirmed interest.");
      await this.loadCourseLeads();
      wx.showToast({ title: "Follow-up marked", icon: "success" });
    } catch (error) {
      wx.showToast({ title: error.message || "Follow-up failed", icon: "none" });
    }
  },

  async recordConversion(event) {
    const leadId = event.currentTarget.dataset.id;
    if (!leadId) {
      wx.showToast({ title: "Missing lead ID", icon: "none" });
      return;
    }

    try {
      const conversion = await dataSource.recordConversion(leadId, 3980);
      this.setData({ latestConversion: conversion });
      await this.loadCourseLeads();
      wx.showToast({ title: "Conversion saved", icon: "success" });
    } catch (error) {
      wx.showToast({ title: error.message || "Conversion failed", icon: "none" });
    }
  },
});
