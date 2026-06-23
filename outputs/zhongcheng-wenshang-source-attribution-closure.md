# 中成文商书院小程序：分享来源归因闭环交付记录

日期：2026-06-24

## 本轮真实推进

这轮把“会员生成分享来源 -> 新用户通过来源进入 -> 报名和课程意向自动归因到来源会员”的闭环，从手动传 `sourceMemberId` 推进为本地 API 可验证能力。

已完成：

- 后端新增 `GET /shares/:sourceCode`，可根据来源码解析：
  - `sourceCode`
  - `sourceMemberId`
  - `targetType`
  - `targetId`
- 后端报名和课程意向接口支持传 `sourceCode`，服务端自动解析为 `sourceMemberId`。
- 内存仓储和 PostgreSQL 仓储都实现 `findBySourceCode`。
- API 测试覆盖：
  - 会员生成分享码。
  - 通过分享码解析来源会员。
  - 活动报名通过 `sourceCode` 自动归因。
  - 课程意向通过 `sourceCode` 自动归因。
  - 我的文商台贡献统计随归因后的报名、到场、意向、成交变化。
- 小程序 data source 增加：
  - `captureAttribution(options)`
  - `withAttribution(payload)`
- 小程序学习、活动、课程页在 `onLoad(options)` 捕获 `sourceCode/ref/scene`。
- 小程序活动报名和课程意向提交会自动带上当前来源归因。
- miniapp API 流脚本覆盖：创建分享码 -> 捕获来源码 -> 自动归因报名 -> 自动归因课程意向 -> 贡献统计更新。

## 合规边界

当前实现只是一级来源归因，用于运营观察和贡献记录。

它不是：

- 多级分销。
- 团队佣金。
- 拉人头收益。
- 永久区域收益。
- 现金或现金等价物。

## 仍然不是上线证据

当前证明的是本地 API、权限、来源码解析、小程序数据源和贡献统计可以跑通。

仍未证明：

- 微信真实分享参数 `scene` 在 DevTools 和真机中被正确传入。
- 真机扫码进入页面后能保留来源归因。
- 真实 AppID、微信登录、HTTPS 域名、云数据库、隐私协议与合规审核完成。
- 真实活动现场的扫码、报名、签到、课程意向和成交归因已经被业务验证。
