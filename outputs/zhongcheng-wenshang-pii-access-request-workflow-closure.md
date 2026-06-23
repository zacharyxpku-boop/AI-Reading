# 中成文商书院小程序 PII 访问申请流程闭环

日期：2026-06-24

## 本轮真实完成

- 新增 PII 访问申请权限：`pii:request`、`pii:review`。
- 新增 API：
  - `POST /pii-access-requests`
  - `GET /pii-access-requests`
  - `POST /pii-access-requests/:requestId/review`
- 新增内存仓储 `piiAccess`，支持申请、列表、审核记录。
- 新增 PostgreSQL 迁移 `db/migrations/003_pii_access_requests.sql`。
- 新增 PostgreSQL 仓储实现，表结构与 API 行为对齐。
- API 测试覆盖：
  - 普通会员不能申请 PII 访问。
  - 非法 dataset 会被拒绝。
  - 运营可创建 pending 申请。
  - 普通会员不能查看申请列表。
  - 运营不能审核自己的 PII 申请。
  - 申请写入 `piiAccess.request` 审计日志。
  - 未成功审核时不会出现 `piiAccess.review` 审计日志。
- 更新 API README、数据库 README、API spec 和试点 readiness gate。

## 明确没有完成/没有越权

- 没有给任何开发角色授予 `pii:read`。
- PII 申请被记录后，也不会自动开放全量手机号导出。
- 当前仍没有企业审批人、法务签字、审批有效期、角色授予/撤销机制。
- 当前仍没有真实 PostgreSQL 环境验证，因为未配置 `DATABASE_URL`。

## 当前状态

这一步把“全量手机号导出”从单纯阻塞推进为“有申请记录、有审核记录、有审计日志的治理底座”。但它仍只是 MVP 工程底座，不是生产级隐私治理。

试点门禁仍保持：`NOT_READY_FOR_REAL_PILOT`

## 验证结果

- API：`npm.cmd run verify` 通过，18 个测试通过。
- H5/API：`npm.cmd run verify:api` 通过。
- 小程序 API 闭环：`node .\scripts\api-flow-check.mjs` 通过。
- 小程序结构：`node .\scripts\verify-miniapp.mjs` 通过，8 个页面检查通过。
- Readiness gate：`node .\scripts\trial-readiness-audit.mjs` 通过执行，结论为 `NOT_READY_FOR_REAL_PILOT`。
- Enforce gate：`node .\scripts\trial-readiness-audit.mjs --enforce` 正确因真实试点硬阻塞失败。
- PostgreSQL：`npm.cmd run verify:postgres` 因未配置 `DATABASE_URL` 跳过，真实库仍未验证。

## 仍需补齐

1. 明确谁可以审批 PII 访问，以及审批人与申请人分离规则。
2. 定义 PII 访问审批有效期、最小字段范围、最小时间范围。
3. 建立 `pii:read` 生产角色的授予、过期、撤销和二次审计流程。
4. 在真实 PostgreSQL 环境运行迁移和集成测试。
5. 让法务或负责人确认隐私政策、用户协议、会员权益和共创官协议。
