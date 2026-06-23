# 中成文商书院：隐私授权机制闭环

更新时间：2026-06-24

## 本轮真实完成

本轮把“隐私合规”从纯文档提示推进到最小产品机制：凡是会收集手机号、门店/酒店名称、课程意向或共创官申请信息的提交，都必须带隐私授权。

后端完成：

- `registerActivity` 强制要求 `privacyConsent === true`。
- `submitCourseLead` 强制要求 `privacyConsent === true`。
- `submitOrganizerApplication` 强制要求 `privacyConsent === true`。
- 未授权时后端返回 `400`，错误信息包含 `Privacy consent is required`。
- 内存仓库记录：
  - `registration.privacyConsentAt`
  - `courseLead.privacyConsentAt`
  - `organizerApplication.privacyConsentAt`
- PostgreSQL 新增迁移：
  - `db/migrations/002_privacy_consent.sql`
  - `registrations.privacy_consent_at`
  - `course_leads.privacy_consent_at`
  - `organizer_applications.privacy_consent_at`
- PostgreSQL 仓库写入和返回 `privacyConsentAt`。
- `verify-api` 增加隐私授权机制门禁。

小程序完成：

- 活动报名表单新增隐私授权勾选。
- 课程意向表单新增隐私授权勾选。
- 共创官申请表单新增隐私授权勾选。
- 未勾选时小程序不提交，并提示先完成授权。
- `verify-miniapp` 增加页面级隐私授权门禁。

集成脚本完成：

- 小程序 API flow 已带 `privacyConsent: true`。
- H5/API 集成脚本已重写为 ASCII 稳定版，并带 `privacyConsent: true`。
- API 主测试增加了未授权报名和未授权课程意向的 400 断言。
- PostgreSQL 集成测试 payload 已补隐私授权字段。

## 验证结果

已通过：

- `npm.cmd run verify`
- `node .\scripts\verify-miniapp.mjs`
- `node .\scripts\api-flow-check.mjs`
- `npm.cmd run verify:api`
- `node .\scripts\trial-readiness-audit.mjs`

单独运行：

- `npm.cmd run verify:postgres`

结果：

- 当前没有配置 `DATABASE_URL`。
- PostgreSQL integration suite 被跳过，测试数为 0。
- 因此不能声称真实 PostgreSQL 已实跑通过。

试点准入闸门仍为：

`NOT_READY_FOR_REAL_PILOT`

## 当前可以说

- MVP API 已经强制隐私授权后才收集手机号/报名/课程意向/共创官申请信息。
- 开发环境小程序表单已经加入授权勾选和提交拦截。
- 数据模型已经预留授权时间证据。

## 当前不能说

- 不能说已经完成正式隐私政策。
- 不能说已经完成用户协议、会员协议、共创官协议。
- 不能说已经完成法务或负责人签字。
- 不能说已经满足真实微信小程序上线合规要求。

## 下一步

1. 准备正式隐私政策和用户协议文本。
2. 准备共创官协议，明确只做活动组织和客户服务，不做区域返佣或多级分销。
3. 在真机/微信开发者工具中验证授权勾选、未勾选拦截、授权后提交。
4. 配置真实 `DATABASE_URL` 后执行 `npm.cmd run verify:postgres`，确认 `privacy_consent_at` 迁移和写入在真实数据库中生效。
5. 将隐私政策、用户协议、共创官协议的签字证据纳入试点证据包。
