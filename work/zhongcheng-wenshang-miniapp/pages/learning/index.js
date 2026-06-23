const { dataSource } = require("../../services/data/mvp-data-source");

Page({
  data: {
    items: [],
    sourceLabel: "LOADING",
    sourceWarning: "",
  },

  onLoad(options = {}) {
    dataSource.captureAttribution(options).catch(() => {});
    this.loadData();
  },

  async loadData() {
    const result = await dataSource.loadLearningItems();
    this.setData({
      items: result.data,
      sourceLabel: result.sourceLabel,
      sourceWarning: result.sourceWarning,
    });
  },

  async completeLearning(event) {
    const itemId = event.currentTarget.dataset.id;
    try {
      await dataSource.completeLearning(itemId);
      wx.showToast({ title: "学习已写入 API", icon: "none" });
    } catch (error) {
      wx.showToast({ title: `未写入：${error.message}`, icon: "none" });
    }
  },

  async createShare(event) {
    const itemId = event.currentTarget.dataset.id;
    try {
      await dataSource.createShareLink(itemId);
      wx.showToast({ title: "分享来源已写入 API", icon: "none" });
    } catch (error) {
      wx.showToast({ title: `未写入：${error.message}`, icon: "none" });
    }
  },
});
