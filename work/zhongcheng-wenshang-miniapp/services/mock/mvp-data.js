const warning = "本页当前为小程序工程骨架的 mock 数据；真实试点前必须接入后端、微信登录、权限和审计日志。";

const summary = {
  northStar: "有效到场并产生课程意向的老板数",
  learned: 18,
  registrations: 12,
  checkIns: 7,
  leads: 5,
  conversions: 2,
  warning,
};

const learningItems = [
  {
    id: "learn-001",
    title: "餐饮老板如何把一次读书会变成一次真实到店邀约",
    minutes: 12,
    industry: "餐饮",
  },
  {
    id: "learn-002",
    title: "酒店老板的同城会员活动设计",
    minutes: 10,
    industry: "酒店",
  },
];

const activities = [
  {
    id: "act-zhoukou-001",
    title: "周口餐饮老板读书会",
    city: "周口",
    time: "2026-07-12 14:00",
    capacity: 30,
  },
];

const courses = [
  {
    id: "course-growth-001",
    title: "餐饮酒店老板增长课",
    priceLabel: "会员轻折扣，线下人工确认",
  },
];

module.exports = {
  warning,
  summary,
  learningItems,
  activities,
  courses,
};
