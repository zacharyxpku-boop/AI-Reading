# 中成文商书院小程序迁移计划

日期：2026-06-24
阶段：Phase 2 真实工程架构设计
状态：迁移计划，不代表已迁移完成

## 1. 当前状态

当前代码位于：

```text
C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\work\zhongcheng-wenshang-demo
```

当前技术栈：

- Vite
- React
- Tailwind
- localStorage
- hash route
- 单体 `App.tsx` 承载大量页面和业务逻辑

当前结论：

- 可作为产品样机和流程参考。
- 不可直接作为微信小程序上线。
- 不可把 localStorage 当作后端。
- 不可把前端账号切换当作登录。

## 2. 迁移目标

把当前 H5 原型拆成可迁移的 MVP 底座，并为真实微信小程序建立：

- 小程序页面结构
- 业务 service 层
- repository 抽象
- mock repository
- 后端 API 替换点
- 权限边界
- 表单校验
- 埋点与归因模块

## 3. 技术路线选择

### 推荐路线 A：Taro + React

适合条件：

- 希望复用当前 React 思维和部分组件。
- 团队熟悉前端工程。
- 后续可能保留 H5 或多端能力。

代价：

- 需要处理 Taro 组件和微信能力适配。
- Tailwind 需要适配小程序样式方案。

### 备选路线 B：原生微信小程序

适合条件：

- 团队熟悉小程序原生开发。
- 首要目标是通过微信审核和稳定上线。

代价：

- 当前 React 代码复用较少。
- 页面和组件需要重写。

### 不推荐路线：H5 web-view 包装

原因：

- 分享、登录、小程序码、页面栈体验受限。
- 难以支撑活动报名和归因的微信原生体验。
- 容易继续把 H5 原型误报为小程序。

## 4. 迁移分阶段

### Phase A：当前 H5 原型工程整理

目标：先让当前代码可迁移。

动作：

- 拆 `App.tsx`。
- 建立 `domain/types`。
- 建立 `domain/entities`。
- 建立 `data/repositories`。
- 建立 `data/mockRepository`。
- 建立 `services`。
- 建立 `validation`。
- 建立 `analytics`。
- 建立 `attribution`。
- 页面只调用 service，不直接操作底层数据。

验收：

- build/lint 通过。
- 关键业务方法存在。
- localStorage 只存在于 mock repository。
- 所有 mock 行为标注未来 API 替换点。

### Phase B：小程序工程初始化

目标：建立真实小程序项目骨架。

动作：

- 初始化 Taro 或原生小程序项目。
- 建立页面路由。
- 建立 tabBar。
- 配置小程序 app 配置。
- 建立环境配置：dev/test/prod。
- 建立 API client。
- 建立 token 存储和刷新机制。

验收：

- 能在微信开发者工具打开。
- 首页、学习、活动、课程、我的页面可访问。
- 无真实业务也要能通过基础构建。

### Phase C：用户端核心流程迁移

目标：把用户端主链路迁移到小程序。

页面：

- 首页
- 学习列表
- 学习详情
- 活动列表
- 活动详情
- 活动报名
- 课程列表
- 课程详情
- 我的文商台
- 共创官申请

验收：

- 会员能学习内容。
- 会员能生成分享参数。
- 新用户能报名活动。
- 用户能提交课程意向。
- 我的文商台能展示贡献数据。

### Phase D：运营后台建设

目标：用 Web 后台承接真实运营。

模块：

- 内容管理
- 活动管理
- 报名签到
- 课程管理
- 意向跟进
- 人工成交
- 归因查询
- 共创官审核
- PMF 看板

验收：

- 运营可以完成一场活动从发布到复盘的基础操作。
- 运营可以录入人工成交。
- 运营可以查看归因变化。

### Phase E：后端和数据库接入

目标：替换 mock repository。

动作：

- 实现 Auth API。
- 实现 Learning API。
- 实现 Activity API。
- 实现 Course/Lead/Conversion API。
- 实现 Share/Attribution API。
- 实现 Organizer API。
- 实现 Analytics API。
- 接入数据库。

验收：

- 多用户数据一致。
- 换设备后数据仍存在。
- 权限由服务端控制。
- 关键操作有审计日志。

## 5. 当前文件迁移映射

| 当前文件 | 迁移方向 |
|---|---|
| `src/App.tsx` | 拆为 pages、routes、layout、feature modules |
| `src/data/mvp.ts` | 拆为 domain seed、mock fixtures |
| `src/data/store.ts` | 移入 data/mockRepository |
| `src/services/mvpService.ts` | 拆为 learning/activity/course/attribution/organizer services |
| `src/components/ui.tsx` | 迁移为跨端组件或重写为小程序组件 |
| `src/pages/user/navigation.ts` | 变为小程序 tab/page config |
| `src/pages/admin/navigation.ts` | 迁移到 Web 后台导航 |

## 6. 必须建立的 service 方法

- `completeLearning`
- `createShareLink`
- `registerActivity`
- `checkInActivity`
- `submitCourseLead`
- `recordConversion`
- `submitOrganizerApplication`
- `reviewOrganizerApplication`
- `calculatePmfMetrics`

## 7. 必须建立的 repository 接口

- `UserRepository`
- `MemberRepository`
- `LearningRepository`
- `ActivityRepository`
- `CourseRepository`
- `ShareRepository`
- `AttributionRepository`
- `PointLedgerRepository`
- `OrganizerRepository`
- `AnalyticsRepository`

每个 repository 至少有：

- mock 实现
- API 实现占位
- 类型定义
- 错误处理

## 8. 小程序分享迁移

当前：

- H5 hash route。
- 前端生成模拟链接。

目标：

- 使用小程序页面路径和 query 参数。
- 服务端生成 `share_links`。
- 小程序 `onShareAppMessage` 使用服务端返回参数。
- 小程序码由服务端或云函数生成。
- 新用户进入时记录 visit attribution event。

## 9. 表单校验迁移

必须校验：

- 活动报名
- 课程意向
- 人工成交
- 共创官申请
- 内容发布
- 活动发布

校验位置：

- 前端做即时提示。
- 后端做最终校验。
- 错误返回字段级 details。

## 10. 风险和停止点

必须暂停找用户确认的点：

- 微信主体认证。
- 微信支付。
- 课程虚拟支付。
- 会员费收取。
- 区域权益协议。
- 共创官合同。
- 个人信息处理规则。
- 备案和域名。

不得继续伪装完成的点：

- 未接微信登录却说已登录。
- 未接数据库却说可试点运营。
- 未接后端权限却说后台可用。
- 未接真实归因却说可结算。

## 11. 迁移验收标准

完成迁移计划不等于完成上线。进入下一阶段前，至少要有：

- 当前 H5 代码重构为 service/repository 结构。
- 小程序工程能跑。
- 后端 API spec 已确认。
- 数据库 schema 已确认。
- 用户端核心页面清单已确认。
- 运营后台模块清单已确认。
- mock 与真实 API 替换点已标注。
- 当前仍不能上线的原因继续保留在文档中。

