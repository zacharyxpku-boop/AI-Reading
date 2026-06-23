# 中成文商书院 API：完整手机号导出权限闸门闭环

更新时间：2026-06-24

## 本轮真实完成

本轮把完整手机号导出从普通运营导出中拆出独立权限边界，避免“只要能导出 CSV 就能拿完整手机号”。

后端完成：

- 新增 `requirePiiReadIfNeeded(user, includePii)`。
- 默认 CSV 导出仍然可用，但手机号脱敏。
- 当请求带 `includePii=true` 时，后端额外要求 `pii:read` 权限。
- 当前开发角色没有授予 `pii:read`。
- 因此当前完整手机号导出会返回 `403`，错误包含 `pii:read`。
- 失败的完整 PII 导出不会被记录为成功导出。

测试完成：

- `GET /exports/registrations.csv` 默认导出仍返回脱敏手机号。
- `GET /exports/course-leads.csv` 默认导出仍返回脱敏手机号。
- `includePii=true` 的报名导出返回 `403`。
- `includePii=true` 的课程意向导出返回 `403`。
- 审计日志中只出现 `piiIncluded=false` 的成功导出记录。
- 审计日志中不出现 `piiIncluded=true` 的成功导出记录。

文档完成：

- API README 已更新：
  - 完整手机号导出需要 `includePii=true` 和 `pii:read`。
  - 当前开发角色不授予 `pii:read`。
  - 完整手机号导出需要未来定义经批准的 PII 访问角色。

## 验证结果

已通过：

- `npm.cmd run verify`
- `npm.cmd run verify:api`
- `node .\scripts\api-flow-check.mjs`
- `node .\scripts\verify-miniapp.mjs`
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

- 默认运营导出不会暴露完整手机号。
- 完整手机号导出已经有独立权限闸门。
- 当前开发环境没有任何角色能导出完整手机号。

## 当前不能说

- 不能说已经完成生产级 PII 审批系统。
- 不能说已经定义了谁可以查看完整手机号。
- 不能说已有真实负责人审批、下载水印、访问理由、留存周期和撤销机制。
- 不能说真实数据库、真机、微信登录、HTTPS 和合规签字已经完成。

## 下一步

1. 定义正式 PII 访问角色，例如 `pii_operator` 或 `compliance_admin`。
2. 为完整手机号查看/导出增加访问理由、审批编号、水印和下载记录。
3. 将 `pii:read` 授权流程写入运营 SOP 和隐私合规材料。
4. 真实 PostgreSQL 环境配置后，执行 `npm.cmd run verify:postgres` 验证这条权限闸门在真库路径生效。
