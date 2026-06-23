# 中成文商书院小程序工程骨架交接说明

日期：2026-06-24

## 本轮新增

新增微信小程序迁移工程骨架：

`work/zhongcheng-wenshang-miniapp`

包含：

- `app.json`：小程序页面和 tabBar 配置。
- `project.config.json`：微信开发者工具导入配置。
- `pages/home`：首页和北极星指标说明。
- `pages/learning`：会员学习和分享入口。
- `pages/events`：活动报名和签到入口。
- `pages/courses`：课程意向和人工成交入口。
- `pages/mine`：我的贡献和共创官申请入口。
- `pages/admin`：运营后台入口。
- `pages/pmf`：PMF 看板入口。
- `services/api/contracts.js`：后端 API 契约占位。
- `services/api/client.js`：真实 API 调用封装。
- `services/data/mvp-data-source.js`：API/mock 数据源切换层。
- `services/mock/mvp-data.js`：明确标注的 mock 数据。
- `docs/miniapp-readiness-checklist.md`：上线前检查清单。
- `scripts/verify-miniapp.mjs`：小程序骨架结构验证脚本。

## 当前真实状态

这是“小程序工程骨架”，不是最终小程序。

已经更接近真实产品化的地方：

- 技术团队可以直接用微信开发者工具导入目录。
- 页面结构已经从 H5 原型映射到小程序原生页面。
- 真实后端替换点集中在 `services/api`。
- 页面已通过 `services/data/mvp-data-source.js` 优先请求开发 API，失败后明确回退 mock。
- 页面上已显示“数据源：API/MOCK”，避免把 mock 误判为真实数据。
- 学习、分享、报名、签到、课程意向、成交、共创官申请、PMF 指标已有 API 调用入口。
- 我的文商台已增加 `wx.login` 微信登录验证入口，调用后端 `/auth/wechat-login`。
- mock 数据被集中隔离在 `services/mock`。
- 上线前检查清单明确阻止把 mock 工程误判为生产可用。

仍然只是本地模拟的地方：

- 没有微信登录。
- 没有真实微信 AppID/AppSecret/JWT_SECRET 配置。
- 没有经过微信开发者工具或真机验证。
- 没有真实生产后端。
- 没有已执行迁移的真实数据库。
- 没有真实权限和审计日志。
- 没有真实支付、退款、订单和课程售卖。
- 没有真实小程序码生成和来源绑定。

## 可以做的试点

可以做“内部工程评审试点”：

- 产品、技术、运营一起确认小程序页面结构。
- 技术团队按 API 契约拆后端任务。
- 运营团队按页面路径检查试点流程是否完整。
- 技术团队在开发环境验证 API/mock 数据源切换。

不能做“真实用户运营试点”：

- 不能让真实老板报名活动。
- 不能收集真实手机号和门店信息。
- 不能承诺会员折扣或区域权益。
- 不能记录真实课程成交。
- 不能作为微信小程序提交审核版本。

## 下一步责任分工

产品负责：

- 确认小程序端是否保留 7 个页面，还是把 `admin`/`pmf` 迁到 Web 后台。
- 冻结第一批字段：报名字段、课程意向字段、共创官申请字段。

技术负责：

- 选择后端技术栈。
- 在微信开发者工具里启动小程序，确认 `apiBaseUrl` 能访问开发 API。
- 给小程序补登录态切换 UI，区分 devLogin 和真实微信登录。
- 在微信开发者工具里验证 `wx.login -> /auth/wechat-login -> token` 链路。
- 准备开发 PostgreSQL 实例并跑迁移/种子/集成测试。
- 接微信登录和 token 鉴权。

运营负责：

- 准备首批学习内容。
- 准备周口活动的报名、签到、跟进 SOP。
- 定义共创官审核材料和人工标准。

法务/老板负责：

- 确认会员折扣、课程售卖、积分、共创官权益边界。
- 确认是否接微信支付，以及何时接。
