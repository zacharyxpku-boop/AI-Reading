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
    const result = await dataSource.loadPmfMetrics();
    this.setData({
      summary: {
        checkIns: result.data.checkIns,
        leads: result.data.leads,
        conversions: result.data.conversions,
      },
      sourceLabel: result.sourceLabel,
      sourceWarning: result.sourceWarning,
    });
  },
});
