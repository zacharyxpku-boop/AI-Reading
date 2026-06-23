# 中成文商书院小程序 API 流程验证记录

日期：2026-06-24

## 本轮真实推进

新增小程序 data source 到后端 API 的自动化流程验证，不再只依赖页面静态检查。

新增文件：

- `work/zhongcheng-wenshang-miniapp/scripts/api-flow-check.mjs`

更新文件：

- `work/zhongcheng-wenshang-miniapp/services/data/mvp-data-source.js`
- `work/zhongcheng-wenshang-miniapp/scripts/verify-miniapp.mjs`
- `work/zhongcheng-wenshang-miniapp/README.md`

## 修复的问题

修复了开发登录 token 复用问题：

- 之前：只要已有 `authToken`，`ensureDevLogin` 就直接复用，不检查角色。
- 风险：后台用 `operator` 登录后，会员动作也可能继续使用 operator token，权限边界会被联调脚本掩盖。
- 现在：`ensureDevLogin(role)` 会检查 `authRole`，角色不一致时重新登录。

## 新验证覆盖

`node .\scripts\api-flow-check.mjs` 会：

1. 启动本地后端 API scaffold。
2. 模拟小程序 `getApp` 和 `wx.request`。
3. 通过小程序 `dataSource` 发布学习内容。
4. 切换为会员身份完成学习。
5. 会员生成分享。
6. 切换为运营身份发布活动。
7. 切换为会员身份报名活动。
8. 切换为运营身份签到。
9. 会员提交课程意向。
10. 运营录入人工成交。
11. 验证 PMF 指标更新。

## 已通过验证

- `node .\scripts\api-flow-check.mjs`
- `node .\scripts\verify-miniapp.mjs`
- 后端 `npm.cmd run verify`
- H5/API `npm.cmd run verify:api`

## 仍不能证明

这不是以下证据：

- 微信开发者工具预览证据。
- 真机验证证据。
- 真实微信登录证据。
- 真实 PostgreSQL 数据库证据。
- 生产域名、HTTPS、备案、隐私协议、用户协议和合规证据。

## 当前结论

小程序数据层已经能在自动化环境中真实调用后端 API 完成试点核心闭环。它让“小程序端已接 API”这件事有了更强证据，但仍不能替代微信开发者工具、真机、真实数据库和真实微信登录验证。
