# 中成文商书院 API 试点后端门禁闭环

日期：2026-06-24

## 本轮真实完成

- 新增 API 试点后端环境门禁脚本：
  - `work/zhongcheng-wenshang-api/scripts/verify-trial-backend.mjs`
- 新增 package scripts：
  - `npm.cmd run verify:trial-backend`
  - `npm.cmd run verify:trial-backend:enforce`
- 脚本会生成：
  - `outputs/zhongcheng-wenshang-trial-backend-gate.md`
- 检查项覆盖：
  - `NODE_ENV=production`
  - `DATA_STORE=postgres`
  - 非本地/非开发 `DATABASE_URL`
  - 显式 HTTPS `CORS_ORIGIN`
  - 强 `JWT_SECRET`
  - 真实 `WECHAT_APP_ID` / `WECHAT_APP_SECRET`
  - 非本地绑定 `HOST`
  - API 和 auth 限流配置
- `scripts/verify-api.mjs` 已纳入脚本存在性、语法和关键 marker 检查。
- API README 已补充试点后端门禁命令。
- 小程序 `trial-readiness-audit.mjs` 已把 API 后端门禁作为 readiness 证据项。

## 当前门禁结论

`TRIAL_BACKEND_NOT_READY`

当前失败项：

- `NODE_ENV=development`
- `DATA_STORE=memory`
- `DATABASE_URL` 缺失
- `CORS_ORIGIN=*`
- `JWT_SECRET` 缺失
- `WECHAT_APP_ID` / `WECHAT_APP_SECRET` 缺失
- `HOST=127.0.0.1`

## 产品化意义

此前后端是否可试点主要靠 README 和人工判断。现在技术团队在准备 owner-facing 后端部署前，可以直接运行强制门禁，防止把本地内存仓储、通配 CORS、缺 JWT、缺微信凭据的开发服务误当成真实试点后端。

## 明确没有完成

- 没有部署真实 HTTPS 后端。
- 没有配置真实 PostgreSQL `DATABASE_URL`。
- 没有配置真实微信登录凭据。
- 没有生产级 JWT/session 轮换与撤销。
- 没有云备份、监控、日志保留或合规签字证据。

## 验证结果

- 后端门禁：`npm.cmd run verify:trial-backend` 通过执行，结论为 `TRIAL_BACKEND_NOT_READY`。
- 后端强制门禁：`npm.cmd run verify:trial-backend:enforce` 正确因真实配置缺失失败。
- API：`npm.cmd run verify` 通过，18 个测试通过。
- 小程序结构：`node .\scripts\verify-miniapp.mjs` 通过，8 个页面检查通过。
- 小程序 API 闭环：`node .\scripts\api-flow-check.mjs` 通过。
- H5/API：`npm.cmd run verify:api` 通过。
- Readiness gate：`node .\scripts\trial-readiness-audit.mjs` 通过执行，结论仍为 `NOT_READY_FOR_REAL_PILOT`。
- Readiness enforce：`node .\scripts\trial-readiness-audit.mjs --enforce` 正确因真实试点硬阻塞失败。
- PostgreSQL：`npm.cmd run verify:postgres` 因未配置 `DATABASE_URL` 跳过，真实库仍未验证。

## 下一步

下一阶段建议继续补“部署前证据包”：

1. 生产后端 smoke test 脚本：检查 `/health`、真实 repositoryMode、CORS、auth rate limit。
2. 微信登录证据包模板：记录 code2Session、token 签发、session_key 不下发。
3. PostgreSQL 迁移/回滚/备份验证记录。
