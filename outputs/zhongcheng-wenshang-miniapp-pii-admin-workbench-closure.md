# 中成文商书院小程序 PII 运营工作台闭环

日期：2026-06-24

## 本轮真实完成

- 小程序 API contract 新增：
  - `createPiiAccessRequest`
  - `listPiiAccessRequests`
  - `reviewPiiAccessRequest`
- 小程序 dataSource 新增对应方法，统一走 operator dev token 和真实 API。
- 总部运营 admin 页新增 PII access requests 面板：
  - 填写 dataset、fields、from、to、reason。
  - 提交 PII 访问申请。
  - 刷新 PII 申请列表。
  - 对 pending 申请发起拒绝操作。
  - 页面明确提示：审批记录不等于全量手机号导出授权，生产仍需法务、审批人分离、有效期和 `pii:read` 角色授予。
- `scripts/api-flow-check.mjs` 覆盖小程序 dataSource 的 PII 申请闭环：
  - 创建 pending PII 申请。
  - 拉取申请列表。
  - 验证自审会被 403 阻断。
  - 验证存在 `piiAccess.request` 审计日志，且未成功审核时没有 `piiAccess.review`。
- `scripts/verify-miniapp.mjs` 增加 PII contract、dataSource、admin 页面 marker。
- `trial-readiness-audit.mjs` 的 `pii-access-workflow` 证据升级为 API + miniapp admin desk 双侧检查。

## 仍然没有完成/没有越权

- 没有授予任何角色 `pii:read`。
- 没有开放全量手机号导出。
- 没有真实企业审批人、法务签字、审批有效期、角色撤销流程。
- 没有真实微信 AppID、HTTPS 后端、真实数据库或真机证据包。

## 验证结果

- 小程序结构：`node .\scripts\verify-miniapp.mjs` 通过，8 个页面检查通过。
- 小程序 API 闭环：`node .\scripts\api-flow-check.mjs` 通过。
- API：`npm.cmd run verify` 通过，18 个测试通过。
- H5/API：`npm.cmd run verify:api` 通过。
- Readiness gate：`node .\scripts\trial-readiness-audit.mjs` 通过执行，结论仍为 `NOT_READY_FOR_REAL_PILOT`。
- Enforce gate：`node .\scripts\trial-readiness-audit.mjs --enforce` 正确因真实试点硬阻塞失败。
- PostgreSQL：`npm.cmd run verify:postgres` 因未配置 `DATABASE_URL` 跳过，真实库仍未验证。

## 当前产品化意义

PII 治理现在不只是后端接口，而是运营工作台里可见、可提交、可拉取、可被自动化闭环验证的流程。它仍是本地 MVP 底座，不能替代真实隐私合规和生产授权流程。
