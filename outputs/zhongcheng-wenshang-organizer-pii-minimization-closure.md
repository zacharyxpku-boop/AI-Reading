# 中成文商书院：共创官手机号脱敏闭环

更新时间：2026-06-24

## 本轮真实完成

本轮收紧了城市共创官的数据最小化边界：共创官工作台只用于本城活动服务和签到协助，不再默认返回完整手机号。

后端完成：

- `listOrganizerRegistrations(user)` 仍只返回共创官所在城市的报名。
- 返回前统一走 `applyExportPrivacy(rows, { includePii: false })`。
- 共创官报名列表中的手机号返回为脱敏格式，例如 `138****0010`。
- 完整手机号不会出现在共创官报名列表响应中。
- 总部运营完整报名列表能力没有在本轮移除；这是另一个权限边界，后续仍需正式隐私授权和审计策略。

测试完成：

- API 主测试新增断言：
  - 共创官能看到本城报名。
  - 共创官看不到外城报名。
  - 共创官看到的本城手机号是 `138****0010`。
  - 共创官响应体不包含 `13800000010`。
- PostgreSQL 集成测试同步加入相同断言。
- 小程序 API flow 同步验证共创官 data source 拿不到完整手机号。
- `verify-api` 增加门禁，要求服务层保留 `applyExportPrivacy(rows, { includePii: false })`。

## 验证结果

已通过：

- `npm.cmd run verify`
- `node .\scripts\api-flow-check.mjs`
- `npm.cmd run verify:api`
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

- 开发环境 API 已经对共创官本城报名列表做手机号脱敏。
- 小程序共创官工作台通过 data source 获取到的是脱敏手机号。
- 这降低了共创官角色在试点服务中的个人信息暴露面。

## 当前不能说

- 不能说已经完成生产级个人信息保护。
- 不能说总部运营查看/导出完整手机号已经有正式授权、留痕和审批制度。
- 不能说真实数据库、真实微信登录、真机试用版已经验证通过。
- 不能说已经完成隐私政策、用户协议、共创官协议和法务签字。

## 下一步

1. 为总部运营查看完整手机号增加更细的权限和审计，例如 `pii:read`。
2. 对运营后台普通列表默认脱敏，仅在明确授权场景查看完整手机号。
3. 在真实 PostgreSQL 环境执行 `verify:postgres`，确认脱敏断言在真库路径生效。
4. 将“共创官只能看脱敏手机号”写入共创官协议和运营 SOP。
