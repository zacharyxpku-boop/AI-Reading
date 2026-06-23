# 中成文商书院开发 Backlog

日期：2026-06-24

## P0：真实 MVP 必需

1. 初始化微信小程序工程。
2. 实现微信登录。
3. 实现后端 API。
4. 实现数据库 schema。
5. 实现用户、会员、角色权限。
6. 实现内容学习。
7. 实现活动报名。
8. 实现运营签到。
9. 实现课程意向。
10. 实现人工成交录入。
11. 实现一线归因。
12. 实现积分/贡献流水。
13. 实现共创官申请和审核。
14. 实现运营后台基础模块。
15. 实现审计日志。

## P1：试点增强

1. 小程序码生成。
2. 活动报名导出。
3. 到场二维码核销。
4. 课程意向跟进状态。
5. 城市筛选。
6. 共创官试运营期。
7. PMF 真实数据看板。
8. 模板消息提醒。

## P2：商业化前

1. 微信支付评估。
2. 订单系统。
3. 退款系统。
4. 优惠券。
5. 会员续费。
6. 客服工单。
7. 运营数据导出。
8. 权限细分。

## 暂缓

- 多级分销。
- 自动返佣。
- 团队佣金。
- 积分商城。
- 全国代理系统。
- 开放社区。

## 当前代码下一步

1. 把新 `App.tsx` 再拆成 `pages/user` 和 `pages/admin`。
2. 增加 API repository 占位。
3. 把 Playwright 脚本扩展为正式 e2e。
4. 建立 `scripts/verify.ps1` 或 npm verify。
5. 开始小程序工程初始化前，确认技术选型。

## 2026-06-24 更新

已完成：

- API repository 占位已新增：`src/data/repositories/apiMvpRepository.ts`。
- 验证入口已新增：`scripts/verify.ps1` 和 `npm run verify`。
- Playwright 关键路径已覆盖 11 张截图。
- 微信小程序迁移工程骨架已新增：`work/zhongcheng-wenshang-miniapp`。
- 小程序页面结构已覆盖：首页、学习、活动、课程意向、我的文商台、运营后台、PMF。
- 小程序 API 契约占位已新增：`work/zhongcheng-wenshang-miniapp/services/api/contracts.js`。
- 小程序上线前检查清单已新增：`work/zhongcheng-wenshang-miniapp/docs/miniapp-readiness-checklist.md`。
- 小程序骨架验证脚本已新增：`work/zhongcheng-wenshang-miniapp/scripts/verify-miniapp.mjs`。
- Node API 后端工程骨架已新增：`work/zhongcheng-wenshang-api`。
- 后端已实现开发鉴权、角色权限、内存仓库、服务层和 HTTP 路由。
- 后端自动化测试已覆盖学习、分享、报名、签到、课程意向、人工成交、共创官审核、PMF 指标变化。
- H5 API client 已新增：`work/zhongcheng-wenshang-demo/src/data/repositories/apiMvpClient.ts`。
- H5 到后端 API 联调脚本已新增：`work/zhongcheng-wenshang-demo/scripts/api-integration-check.mjs`。
- 后端已支持开发 CORS 和 OPTIONS 预检，便于 H5 本地联调。
- 小程序开发环境配置已新增：`work/zhongcheng-wenshang-miniapp/config/env.js`，默认指向本地 API scaffold。
- 小程序 API 契约已补充 `devLogin`，仅用于开发联调。
- PostgreSQL 迁移草案已新增：`work/zhongcheng-wenshang-api/db/migrations/001_initial_schema.sql`。
- 后端生产仓库契约已新增：`work/zhongcheng-wenshang-api/src/data/repositoryContract.mjs`。
- 后端验证已覆盖迁移表、索引、约束和“内存仓库不可真实使用”的说明。
- 后端 service/http 已 async-safe，可承接异步数据库仓库。
- PostgreSQL repository 草案已新增：`work/zhongcheng-wenshang-api/src/data/postgresRepositories.mjs`。
- PostgreSQL repository 测试已新增：`work/zhongcheng-wenshang-api/tests/postgresRepository.test.mjs`。
- 后端测试入口已改为覆盖全部 `tests/*.test.mjs`。
- 运行时配置已新增：`work/zhongcheng-wenshang-api/src/config/runtimeConfig.mjs`，支持 `DATA_STORE=memory|postgres`。
- PostgreSQL Pool 工厂和仓库选择器已新增：`postgresPool.mjs`、`repositoryFactory.mjs`。
- `pg` 依赖已加入并生成 `package-lock.json`。
- `/health` 已返回 `repositoryMode`。
- 迁移/种子执行器已新增：`work/zhongcheng-wenshang-api/src/data/migrationRunner.mjs`。
- 开发种子数据已新增：`work/zhongcheng-wenshang-api/db/seeds/001_dev_seed.sql`。
- 数据库命令已新增：`db:migrate`、`db:seed`、`verify:postgres`。
- 可选 PostgreSQL 集成测试已新增；当前无 `DATABASE_URL`，所以只验证了入口和跳过逻辑。
- 小程序 API/mock 数据源切换层已新增：`work/zhongcheng-wenshang-miniapp/services/data/mvp-data-source.js`。
- 小程序首页、学习、活动、课程、我的、PMF 页面已显示数据源并优先尝试 API。
- 小程序关键动作已接入 API 调用入口：学习完成、分享、报名、签到、课程意向、成交、共创官申请、PMF。
- 小程序验证脚本已检查 data source、fallback 和数据源标识。
- H5 内部开发 API 面板已新增，可检查 API 健康状态、`repositoryMode` 和后端 PMF 指标。
- H5 API client 已补充 `/health` 检查能力。
- 后端微信登录边界已新增：`wechatCode2Session.mjs`、`tokenService.mjs`、`tests/auth.test.mjs`。
- `/auth/wechat-login` 已支持注入式 code2Session 和后端 token 签发；缺配置时明确失败。
- 小程序我的文商台已增加 `wx.login` 微信登录验证入口。

下一步调整为：

1. 拆分 `App.tsx` 到 `pages/user` 和 `pages/admin`，降低 H5 参考工程维护成本。
2. 在微信开发者工具里做小程序 API/mock 切换实机验证。
3. 准备开发 PostgreSQL 实例并配置 `DATABASE_URL`。
4. 运行 `npm.cmd run db:migrate`、`npm.cmd run db:seed`、`npm.cmd run verify:postgres`。
5. 提供 `WECHAT_APP_ID`、`WECHAT_APP_SECRET`、`JWT_SECRET`，在微信开发者工具里跑真实登录链路。
6. 增加审计日志持久化、数据备份、恢复和保留策略。

## 2026-06-24 运营导出更新

已完成：

- 活动报名 CSV 导出 API：`GET /exports/registrations.csv`。
- 课程意向 CSV 导出 API：`GET /exports/course-leads.csv`。
- 导出权限：仅 `operator` 拥有 `ops:export`。
- 导出响应带 `cache-control: no-store`。
- API 测试已覆盖会员不可导出、运营可导出。
- 导出成功后写入 `export.registrations` / `export.courseLeads` 审计事件。
- 报名导出支持 `city`、`status`、`activityId`、`from`、`to` 基础筛选。
- 课程意向导出支持 `status`、`courseId`、`from`、`to` 基础筛选。

仍未完成：

- 真实 PostgreSQL 环境执行证据。
- 字段脱敏、下载追踪、文件水印和合规签字。

## 2026-06-24 课程意向跟进更新

已完成：

- 后端新增 `PATCH /course-leads/:leadId/status`。
- 支持运营把课程意向标记为 `contacted` 或 `closed`，会员无权修改。
- 跟进动作写入 `courseLead.followUp` 审计日志。
- 小程序课程页新增 `Mark Contacted` 按钮。
- 小程序 data source 新增 `updateCourseLeadStatus`。
- 端到端 API flow 已覆盖：提交课程意向 -> 标记已跟进 -> 人工成交 -> 审计日志 -> PMF 更新。

仍未完成：

- 真实微信登录和真机环境验证。
- 云端 PostgreSQL 真实执行证据。
- 完整跟进记录列表、负责人、下次跟进时间。
- 隐私授权和课程销售合规确认。
