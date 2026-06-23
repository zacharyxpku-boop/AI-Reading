# 中成文商书院小程序：城市共创官数据范围闭环记录

日期：2026-06-24

## 本轮完成

- 后端新增城市共创官受限报名读取接口：`GET /organizer/registrations`。
- 后端新增城市共创官协助签到接口：`POST /organizer/registrations/:registrationId/check-in`。
- `organizer` 角色只能读取自己 `city` 范围内的报名。
- `organizer` 角色不能访问总部运营全量报名接口：`GET /registrations`。
- `organizer` 角色不能签到外市报名，外市报名返回 404，避免泄露外市数据是否存在。
- 城市共创官协助签到写入 `activity.checkIn` 审计日志，并记录 `cityScope`。
- 本地开发内存数据新增 `organizer` 用户，用于验证城市范围边界。
- API README 已补充 organizer city scope 说明。

## 为什么重要

产品目标里有“城市共创官/区域组织者”，但它不能被实现成区域代理或全量运营后台。
这轮把共创官权限从文档概念推进到后端可验证的城市数据边界：

- 总部运营仍保留全量运营能力。
- 城市共创官只能协助本城市活动报名和签到。
- 共创官不能导出名单、看全量归因、看审计日志或进入总部后台。

## 验证结果

已通过：

- `npm.cmd run verify`
- `node .\scripts\verify-miniapp.mjs`
- `node .\scripts\trial-readiness-audit.mjs`
- `npm.cmd run verify:api`

关键验证点：

- 普通会员访问 `/organizer/registrations` 返回 403。
- 城市共创官访问总部 `/registrations` 返回 403。
- 城市共创官只能看到自己城市的报名。
- 城市共创官看不到外市报名。
- 城市共创官签到外市报名返回 404。
- 城市共创官可以签到自己城市的报名。
- 总部运营原有全量报名、签到、导出、审计、归因能力不受影响。

## 当前边界

这不是生产级城市授权系统。

仍然缺：

- 真实微信身份与真实角色绑定。
- 城市共创官授权有效期、暂停、撤销、复核机制。
- 多城市、多活动授权模型。
- PostgreSQL seed 中的 organizer 开发用户仍需在真实数据库执行前同步确认。
- 数据范围审计报表和异常访问告警。
- 共创官协议、隐私授权和合规签字。

## 状态标记

- 城市共创官同城报名读取：MVP foundation
- 城市共创官同城协助签到：MVP foundation
- 城市共创官生产级授权体系：Not ready
- 真实单城试点：Not ready
- Production-ready：Not ready
