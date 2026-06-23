const { dataSource } = require("../../services/data/mvp-data-source");

Page({
  data: {
    registrations: [],
    sourceLabel: "LOADING",
    sourceWarning: "",
    latestCheckIn: null,
    errorMessage: "",
    isLoading: false,
    isCheckingIn: false,
  },

  onLoad() {
    this.loadOrganizerRegistrations();
  },

  async loadOrganizerRegistrations() {
    this.setData({ isLoading: true, errorMessage: "" });
    try {
      const result = await dataSource.listOrganizerRegistrations();
      this.setData({
        registrations: result.data,
        sourceLabel: result.sourceLabel,
        sourceWarning: result.sourceWarning,
      });
    } catch (error) {
      this.setData({
        errorMessage: error.message || "Unable to load organizer registrations.",
        sourceLabel: "ERROR",
      });
    } finally {
      this.setData({ isLoading: false });
    }
  },

  async assistCheckInRegistration(event) {
    const registrationId = event.currentTarget.dataset.id;
    if (!registrationId) {
      wx.showToast({ title: "Missing registration ID", icon: "none" });
      return;
    }

    this.setData({ isCheckingIn: true, errorMessage: "" });
    try {
      const checkIn = await dataSource.assistCheckInActivity(registrationId);
      this.setData({ latestCheckIn: checkIn });
      await this.loadOrganizerRegistrations();
      wx.showToast({ title: "Check-in recorded", icon: "success" });
    } catch (error) {
      const message = error.message || "Organizer check-in failed.";
      this.setData({ errorMessage: message });
      wx.showToast({ title: message, icon: "none" });
    } finally {
      this.setData({ isCheckingIn: false });
    }
  },
});
