const { dataSource } = require("../../services/data/mvp-data-source");

Page({
  data: {
    summary: {},
    sourceLabel: "LOADING",
    sourceWarning: "",
  },

  onLoad() {
    this.loadData();
  },

  async loadData() {
    const result = await dataSource.loadHome();
    this.setData({
      summary: result.data,
      sourceLabel: result.sourceLabel,
      sourceWarning: result.sourceWarning,
    });
  },
});
