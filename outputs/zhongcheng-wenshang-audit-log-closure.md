# 中成文商书院小程序：审计日志查询闭环记录

日期：2026-06-24

## 本轮完成

- 后端新增运营只读审计日志接口：`GET /audit-logs`。
- 会员访问审计日志会返回 403，仅运营角色可访问。
- 内存仓储新增 `audit.list()`，用于本地 API 闭环验证。
- PostgreSQL 仓储新增 `audit.list()`，按 `audit_logs.created_at DESC` 返回最近 50 条操作记录。
- 小程序 API 契约新增 `listAuditLogs`。
- 小程序数据源新增 `listAuditLogs`。
- 小程序运营后台新增“最近审计日志”面板，可查看动作、操作人、对象和时间。
- 自动化流检查覆盖审计日志：
  - 运营签到后可看到 `activity.checkIn`
  - 运营记录成交后可看到 `courseLead.convert`
  - 返回审计日志不包含测试手机号

## 为什么这一步重要

真实单城试点里，运营动作必须能追踪：

- 谁发布了内容
- 谁创建了活动
- 谁给报名用户签到
- 谁录入了课程成交
- 谁审核了共创官申请

这一步把原本“只写不查”的审计日志，推进成技术团队和运营后台都能接入的只读能力。

## 验证结果

已通过：

- `npm.cmd run verify`
- `node .\scripts\verify-miniapp.mjs`
- `node .\scripts\api-flow-check.mjs`
- `node .\scripts\trial-readiness-audit.mjs`

## 当前边界

这仍不是生产级审计能力。

仍缺：

- 真实 PostgreSQL 环境执行证据
- 审计日志保留周期
- 日志导出和检索筛选
- 异常告警
- 操作 IP、设备、UA 等安全上下文
- 数据脱敏策略的正式合规确认
- 备份、恢复、删除和留存政策

## 状态标记

- 审计日志写入：MVP foundation
- 审计日志查询：MVP foundation
- 生产审计合规：Not ready
