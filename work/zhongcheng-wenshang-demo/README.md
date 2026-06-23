# 中成文商书院真实试点 MVP

这是一个可本地运行、可真实试点前评审的中成文商书院小程序 MVP 底座。它仍是 H5/React 形态，但已经按微信小程序迁移思路拆出数据层、持久化层、服务层、页面导航、共享组件和验证脚本，后续可替换为真实后端 API 和小程序页面。

## 运行

```powershell
npm.cmd install
npm.cmd run dev
```

访问：

```text
http://127.0.0.1:5173
```

验证：

```powershell
npm.cmd run build
npm.cmd run lint
node scripts\visual-check.mjs
```

## 测试账号

页面顶部下拉框切换：

- 周口会员：用户端完整闭环，来源码 `ZC-0398-ZK`
- 运营后台：内容、活动、课程、归因、共创官审核、PMF 看板
- 共创官候选人：提交/更新城市共创官申请
- 游客：可浏览、报名、提交课程意向，但没有专属来源码

## 用户端路径

- 首页：`#/`
- 老板书房：`#/library`
- 老板书房详情：`#/book/book-service-profit`
- 同城活动：`#/events`
- 活动报名：`#/event/event-zhoukou-salon`
- 报名成功/签到：`#/signup/event-zhoukou-salon`
- 文商课程：`#/courses`
- 课程详情/意向：`#/course/course-store-growth`
- 我的文商台：`#/sales`
- 城市共创官申请：`#/organizer`

## 运营端路径

- 运营首页：`#/admin`
- 内容管理：`#/admin-content`
- 活动管理：`#/admin-events`
- 课程管理：`#/admin-courses`
- 归因管理：`#/admin-attribution`
- 城市共创官审核：`#/admin-organizers`
- PMF 看板：`#/pmf`

## 工程结构

- `src/data/schema.ts`：领域类型导出，便于未来后端表结构对齐
- `src/data/seed.ts`：本地种子数据
- `src/data/store.ts`：localStorage 持久化层，未来可替换 API repository
- `src/services/mvpService.ts`：指标、归因、状态、审核等业务服务函数
- `src/components/ui.tsx`：移动端和后台通用 UI 组件
- `src/pages/user/navigation.ts`：用户端入口导航
- `src/pages/admin/navigation.ts`：运营端入口导航
- `scripts/visual-check.mjs`：Playwright 关键路径验证和截图

## 数据持久化

当前用 localStorage 保存状态，刷新后不丢失。核心数据对象包括：

- users
- members
- learning_items
- activities
- registrations
- checkins
- courses
- course_leads
- conversions
- share_links
- attribution_events
- point_ledger
- organizer_applications

顶部重置按钮会恢复种子数据。

## 未来后端 API 接入点

把 `src/data/store.ts` 替换为 repository/API client 即可。建议后端 API 覆盖：

- 登录与用户：`POST /auth/wechat-login`、`GET /me`
- 会员：`GET /members/:id`、`GET /members/:id/dashboard`
- 内容：`GET/POST/PATCH /learning-items`
- 活动：`GET/POST/PATCH /activities`、`POST /activities/:id/register`、`POST /registrations/:id/checkin`
- 课程：`GET/POST/PATCH /courses`、`POST /courses/:id/leads`
- 成交：`POST /conversions`
- 分享归因：`POST /share-links`、`POST /attribution-events`
- 积分：`GET /point-ledger`
- 共创官：`POST /organizer-applications`、`PATCH /organizer-applications/:id/review`

## 当前边界

- 不接真实微信登录。
- 不接真实微信支付。
- 不接短信、地图、云服务、域名、备案。
- 不做多级分销，不展示躺赚、拉人头、无限返佣或永久区域收益。
- 课程先做意向登记和人工成交，正式支付接入需另做合规确认。
