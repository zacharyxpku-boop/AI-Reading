# 中成文商书院小程序：运营导出闭环记录

日期：2026-06-24

## 本轮完成

- 后端新增运营导出权限：`ops:export`。
- 后端新增报名 CSV 导出接口：`GET /exports/registrations.csv`。
- 后端新增课程意向 CSV 导出接口：`GET /exports/course-leads.csv`。
- 导出接口仅运营角色可访问，会员访问返回 403。
- CSV 响应设置 `cache-control: no-store`，避免浏览器缓存运营名单。
- 导出接口支持基础筛选：
  - 报名导出：`city`、`status`、`activityId`、`from`、`to`
  - 课程意向导出：`status`、`courseId`、`from`、`to`
- 导出成功后写入审计日志：
  - `export.registrations`
  - `export.courseLeads`
- 导出审计只记录筛选条件和导出条数，不记录手机号明细。
- 报名导出包含报名时间、活动标题、姓名、手机号、门店/酒店名称、城市、状态、来源会员；手机号默认脱敏。
- 课程意向导出包含提交时间、课程标题、姓名、手机号、门店/酒店名称、需求备注、状态、来源会员；手机号默认脱敏。
- 如运营确需完整手机号，必须显式传入 `includePii=true`。
- 导出审计已记录 `piiIncluded`，用于区分普通脱敏导出和包含完整手机号的导出。
- 小程序 README 已更新：本地 API 已有角色边界和 MVP 审计日志，但仍未经过真实微信登录和生产环境验证。

## 为什么这一步重要

周口或单城试点不只需要页面可看，还需要运营能把报名名单、签到名单、课程意向名单交给现场执行、电话跟进和活动复盘人员。

这一步把“运营只能在页面里看数据”推进为“运营可以通过受权限保护的 API 导出试点名单”。

## 验证结果

已通过：

- `npm.cmd run verify`
- `node .\scripts\verify-miniapp.mjs`
- `node .\scripts\api-flow-check.mjs`
- `node .\scripts\trial-readiness-audit.mjs`

API 测试已覆盖：

- 会员不能导出报名名单。
- 运营可以导出报名 CSV。
- 会员不能导出课程意向名单。
- 运营可以导出课程意向 CSV。
- 导出响应带 `cache-control: no-store`。
- 导出后生成审计日志。
- 审计日志中不包含测试手机号明细。
- 时间窗口 `from` / `to` 会进入导出筛选和审计记录。
- 默认 CSV 不包含完整手机号，只包含脱敏手机号。
- 显式 `includePii=true` 时才会导出完整手机号，并在审计日志中记录 `piiIncluded: true`。

## 当前边界

这仍不是生产级数据导出能力。

仍缺：

- 真实 PostgreSQL 环境执行证据。
- 更细的权限分级，例如“可导出脱敏名单”和“可导出完整手机号名单”拆成两个权限。
- 导出文件水印、有效期、下载追踪。
- 个人信息处理授权和隐私合规确认。
- 数据保留、删除、备份和恢复策略。

## 状态标记

- 活动报名导出：MVP foundation
- 课程意向导出：MVP foundation
- 生产级运营数据导出：Not ready
