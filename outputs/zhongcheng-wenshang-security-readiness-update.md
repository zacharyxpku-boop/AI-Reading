# 中成文商书院小程序安全边界更新

日期：2026-06-24

## 本轮真实推进

- 后端新增安全模块：`work/zhongcheng-wenshang-api/src/http/security.mjs`。
- 后端新增安全测试：`work/zhongcheng-wenshang-api/tests/security.test.mjs`。
- API 已支持显式 `CORS_ORIGIN` 配置。
- 开发环境仍默认 `CORS_ORIGIN=*`，方便 H5 和小程序本地联调。
- `NODE_ENV=production` 时拒绝缺失或通配 `CORS_ORIGIN`，避免把开发跨域配置带到真实试点。
- API 已支持基础限流：`RATE_LIMIT_WINDOW_MS`、`RATE_LIMIT_MAX`、`AUTH_RATE_LIMIT_MAX`。
- 认证接口默认限流更严格，降低开发 API 误暴露后的刷接口风险。
- 生产环境只要配置微信登录相关能力，就必须配置 `JWT_SECRET`。
- 后端验证脚本已检查安全模块和关键运行配置。

## 已验证

- `npm.cmd run verify` 已通过。
- 后端测试：17 个通过。
- API 骨架验证通过。
- PostgreSQL 集成测试仍因缺少 `DATABASE_URL` 被跳过。

## 仍然只是本地 MVP 工程底座

不能把本轮更新理解为已经可上线，原因：

- 当前限流是单进程内存限流，不适合多实例生产；真实部署需要网关/WAF/Redis 限流。
- 没有真实 `DATABASE_URL`，PostgreSQL 迁移和集成测试没有在真实数据库上执行。
- 没有真实 `WECHAT_APP_ID`、`WECHAT_APP_SECRET`、`JWT_SECRET`，微信登录没有通过微信开发者工具和真机验证。
- 没有 HTTPS 正式域名、备案/合规域名配置、监控告警、审计日志留存和备份恢复。
- 没有正式隐私协议、用户协议、课程交易规则、共创官协议和积分贡献说明。

## 下一步 P0

1. 准备开发 PostgreSQL 实例，配置 `DATA_STORE=postgres` 和 `DATABASE_URL`。
2. 运行 `npm.cmd run db:migrate`、`npm.cmd run db:seed`、`npm.cmd run verify:postgres`。
3. 配置真实 `WECHAT_APP_ID`、`WECHAT_APP_SECRET`、`JWT_SECRET`。
4. 在微信开发者工具和真机上跑通 `wx.login -> /auth/wechat-login -> 后端 token`。
5. 把限流从单进程内存升级到部署层或 Redis。
6. 配置 HTTPS、正式域名、日志审计、监控告警和备份恢复。

## 当前结论

当前状态从“纯 mock/API 骨架”推进到“具备基础后端安全边界的本地 MVP 工程底座”。它可以继续交给技术团队做真实数据库、真实微信登录和部署联调，但仍不能声明为可公开上线的小程序。
