# 中成文商书院小程序：课程意向跟进闭环记录

日期：2026-06-24

## 本轮完成

- 后端新增课程意向跟进状态接口：`PATCH /course-leads/:leadId/status`。
- 跟进状态当前支持：`new`、`contacted`、`closed`。
- 跟进接口仅运营角色可调用，会员调用会返回 403。
- 跟进动作写入审计日志：`courseLead.followUp`。
- 跟进后仍可继续录入人工成交，形成：课程意向 -> 运营跟进 -> 人工成交。
- 内存仓储和 PostgreSQL 仓储草案均补齐 `updateStatus`。
- 小程序课程页新增运营按钮：`Mark Contacted`，只在 `new` 状态显示。
- 小程序 API 合约和 data source 已接入 `updateCourseLeadStatus`。
- 小程序端到端检查已覆盖跟进状态和审计日志。

## 为什么重要

原先课程意向只能从“提交”直接跳到“成交”，不符合真实运营流程。
单城试点时，运营至少需要知道哪些意向已经电话跟进、哪些还没跟进、哪些最终人工成交。
这一轮把课程销售线索从“可记录”推进到“可运营跟进”，但仍然只是本地 API + 小程序脚手架的 MVP 底座能力。

## 验证结果

已通过：

- `npm.cmd run verify`
- `node .\scripts\verify-miniapp.mjs`
- `node .\scripts\api-flow-check.mjs`
- `node .\scripts\trial-readiness-audit.mjs`
- `npm.cmd run verify:api`

关键验证点：

- 会员不能修改课程意向跟进状态。
- 运营可以把课程意向从 `new` 标记为 `contacted`。
- 标记跟进后可以继续录入人工成交。
- 审计日志包含 `courseLead.followUp` 和 `courseLead.convert`。
- 审计日志不包含测试手机号明细。
- PMF 和归因指标在人工成交后继续更新。

## 当前边界

这不是生产级 CRM，也不是可真实上线的小程序。

仍然缺：

- 真实微信 AppID、微信登录和真机验证。
- 生产 HTTPS API 域名。
- 云端 PostgreSQL 实例和真实迁移执行证据。
- 数据备份、恢复、保留、删除策略。
- 更细的运营跟进字段，例如负责人、下次跟进时间、跟进记录列表。
- 隐私政策、个人信息处理授权和法务合规签字。

## 状态标记

- 课程意向提交：MVP foundation
- 课程意向运营跟进：MVP foundation
- 人工成交录入：MVP foundation
- 生产级课程销售 CRM：Not ready
- 真实微信小程序试点：Not ready
