# 中成文商书院 Demo 到 MVP 工程实施计划

日期：2026-06-23

## 目标

在现有 H5 Demo 上继续演进，不另起项目，把静态演示升级为可登录、可交互、可持久化、可运营的本地试点 MVP。

## 技术路线

- 保留 Vite + React + TypeScript + Tailwind CSS。
- 不接真实微信登录、支付、短信、地图或云服务。
- 用 localStorage 做本地持久化，保证刷新后数据不丢失。
- 用测试账号模拟游客、会员、运营、城市共创官候选人。
- 用户端和运营端使用同一份应用状态，保证数据变化可互相看见。

## 阶段拆分

### 阶段 1：数据层与角色系统

- 建立 `src/data/mvp.ts`。
- 定义 users、members、learning_items、activities、registrations、checkins、courses、course_leads、conversions、share_links、attribution_events、point_ledger、organizer_applications。
- 增加测试账号和角色切换。
- 增加 localStorage 持久化。

### 阶段 2：用户端闭环

- 首页展示今日读书、同城活动、会员课程、我的文商台。
- 老板书房支持学习完成和积分。
- 活动支持报名、来源绑定、报名成功和签到。
- 课程支持会员价、意向提交和来源绑定。
- 我的文商台展示专属来源码和转化漏斗。
- 城市共创官支持申请提交和状态展示。

### 阶段 3：运营后台

- 运营首页展示试点核心数据。
- 内容管理支持新增、轻量编辑、上架、下架。
- 活动管理支持新增、轻量编辑、上下架、查看报名、标记签到。
- 课程管理支持新增、轻量编辑、上下架、查看意向、录入模拟成交。
- 归因管理查看会员一级贡献。
- 共创官审核支持通过、驳回、要求补充资料。

### 阶段 4：PMF 看板和验证

- PMF 看板展示 30/60/90 天试点指标。
- Playwright 脚本覆盖学习、报名、签到、课程意向、运营后台和 PMF 看板。
- 保存 6 张关键截图到 outputs。

## 验证命令

```powershell
npm.cmd run build
npm.cmd run lint
node scripts\visual-check.mjs
```

## 当前状态

本计划已经执行完成。当前版本可用于周口小范围试点前的产品演示、内部运营演练和流程校准。
