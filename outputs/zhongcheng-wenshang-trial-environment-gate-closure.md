# 中成文商书院小程序试点环境门禁闭环

日期：2026-06-24

## 本轮真实完成

- 新增小程序试点环境门禁脚本：
  - `work/zhongcheng-wenshang-miniapp/scripts/verify-trial-environment.mjs`
- 脚本会检查：
  - `project.config.json` 是否使用企业主体真实 AppID。
  - `config/env.js` 是否配置生产 HTTPS API。
  - `getEnvironment()` 当前是否选择 production。
  - 当前运行 API 是否为生产 HTTPS，而不是 localhost。
  - 开发/生产安全提示是否存在。
- 脚本会输出：
  - `outputs/zhongcheng-wenshang-trial-environment-gate.md`
- `--enforce` 模式会在真实试点配置缺失时返回失败。
- `verify-miniapp.mjs` 已纳入脚本存在性和语法检查。
- `README.md` 已补充环境门禁使用方式。
- `trial-readiness-audit.mjs` 已把环境门禁脚本作为 readiness 证据项。

## 当前门禁结论

`TRIAL_ENVIRONMENT_NOT_READY`

当前失败项：

- `project.config.json` 仍为 `touristappid`。
- `production.apiBaseUrl` 为空，不是 HTTPS 后端。
- `getEnvironment()` 仍返回 development。
- 当前运行 API 为 `http://127.0.0.1:8787`，只能用于本地开发。

## 这一步的产品化意义

以前这些缺口主要写在文档和 readiness 报告里；现在它们变成了可执行的硬门禁。技术团队在准备真实微信试点包前，可以直接运行脚本，避免把 tourist AppID、localhost API 或 development 环境误打包给真实餐饮/酒店老板。

## 明确没有完成

- 没有配置真实 AppID。
- 没有配置 HTTPS 后端。
- 没有切换生产环境。
- 没有完成微信登录、真实数据库、真机证据包或合规签字。

## 验证结果

- 环境门禁：`node .\scripts\verify-trial-environment.mjs` 通过执行，结论为 `TRIAL_ENVIRONMENT_NOT_READY`。
- 环境强制门禁：`node .\scripts\verify-trial-environment.mjs --enforce` 正确因真实配置缺失失败。
- 小程序结构：`node .\scripts\verify-miniapp.mjs` 通过，8 个页面检查通过。
- 小程序 API 闭环：`node .\scripts\api-flow-check.mjs` 通过。
- API：`npm.cmd run verify` 通过，18 个测试通过。
- H5/API：`npm.cmd run verify:api` 通过。
- Readiness gate：`node .\scripts\trial-readiness-audit.mjs` 通过执行，结论仍为 `NOT_READY_FOR_REAL_PILOT`。
- Readiness enforce：`node .\scripts\trial-readiness-audit.mjs --enforce` 正确因真实试点硬阻塞失败。
- PostgreSQL：`npm.cmd run verify:postgres` 因未配置 `DATABASE_URL` 跳过，真实库仍未验证。

## 下一步

下一阶段应继续把真实试点门槛前移到可执行检查中，优先考虑：

1. 真实 WeChat 登录/code2Session 运行证据包模板与检查。
2. 生产后端部署配置检查：`CORS_ORIGIN`、`JWT_SECRET`、`DATA_STORE=postgres`、`DATABASE_URL`。
3. 微信 DevTools/真机证据包字段化校验。
