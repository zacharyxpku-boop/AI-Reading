# 中成文商书院后端 API 工程骨架交接说明

日期：2026-06-24

## 本轮新增

新增 Node API 工程：

`work/zhongcheng-wenshang-api`

包含：

- `src/http/app.mjs`：HTTP 路由和统一错误响应。
- `src/server.mjs`：本地启动入口。
- `src/domain/permissions.mjs`：会员、运营、共创官角色和权限。
- `src/data/inMemoryDatabase.mjs`：开发用内存状态，不是生产数据库。
- `src/data/repositories.mjs`：数据访问层。
- `src/data/repositoryContract.mjs`：生产数据库仓库契约和安全要求。
- `src/data/postgresRepositories.mjs`：可接 `pg.Pool` 的 PostgreSQL repository 实现草案。
- `src/config/runtimeConfig.mjs`：运行时配置，支持 `DATA_STORE=memory|postgres`。
- `src/data/postgresPool.mjs`：`pg.Pool` 工厂，要求 `DATABASE_URL`。
- `src/data/repositoryFactory.mjs`：根据配置选择内存仓库或 PostgreSQL 仓库。
- `src/data/migrationRunner.mjs`：共享迁移/种子执行器，记录 `schema_migrations`。
- `src/services/mvpService.mjs`：核心 MVP 业务服务。
- `src/services/wechatCode2Session.mjs`：微信 `code2Session` 后端 client。
- `src/services/tokenService.mjs`：后端 HMAC token 签发和验证。
- `db/migrations/001_initial_schema.sql`：PostgreSQL 生产 schema 迁移草案。
- `db/seeds/001_dev_seed.sql`：开发库联调种子数据。
- `db/README.md`：数据库上线前注意事项。
- `tests/api.test.mjs`：API 关键闭环自动化测试。
- `tests/auth.test.mjs`：微信登录配置边界、token 签发、注入式 code2Session 测试。
- `tests/postgresIntegration.test.mjs`：可选 PostgreSQL 集成测试，有 `DATABASE_URL` 时执行。
- `tests/postgresRepository.test.mjs`：PostgreSQL repository 参数化 SQL 和事务测试。
- `tests/runtimeConfig.test.mjs`：运行时仓库模式切换测试。
- `scripts/verify-api.mjs`：后端骨架验证脚本。

## 已跑通的 API 闭环

自动化测试已经覆盖：

1. 健康检查。
2. 明确拒绝未配置的微信登录。
3. 开发登录获取本地 token。
4. 会员完成学习。
5. 会员生成分享来源。
6. 会员报名活动。
7. 普通会员无法签到。
8. 运营签到核销。
9. 会员提交课程意向。
10. 运营录入人工成交。
11. 会员提交共创官申请。
12. 运营审核共创官。
13. PMF 指标随状态变化更新。

## 当前真实状态

已经更接近真实产品化的地方：

- H5 和小程序不再只能依赖本地状态。
- 核心业务动作已经有 HTTP API 形态。
- 运营专属动作有权限校验。
- 微信登录没有被伪装成已完成，接口会返回 `501` 并说明缺少配置。
- 验证脚本可以证明 API 闭环真的跑过。
- 生产数据库 schema 已有 PostgreSQL 迁移草案，覆盖用户、会员、学习、分享、活动、签到、课程意向、成交、贡献流水、归因、共创官和审计日志。
- 后端验证会检查数据库迁移关键表、索引和约束是否存在。
- Service 和 HTTP 层已改成 async-safe，后续可以替换为异步数据库仓库。
- PostgreSQL repository 草案已包含参数化查询，并对签到、成交等关键写操作使用事务。
- 后端测试已覆盖参数化 SQL 防注入和签到事务。
- API 启动入口已支持 `DATA_STORE=memory|postgres`。
- `DATA_STORE=postgres` 时必须提供 `DATABASE_URL`，否则启动失败。
- `pg` 依赖已加入，并已生成 `package-lock.json`。
- `/health` 会返回当前 `repositoryMode`，便于部署后确认运行模式。
- 已提供 `npm.cmd run db:migrate`、`npm.cmd run db:seed`、`npm.cmd run verify:postgres`。
- PostgreSQL 集成测试入口已存在；当前环境没有 `DATABASE_URL`，所以真实数据库路径未执行。
- `/auth/wechat-login` 已接入可配置的 `code2Session` client 和后端 token 签发。
- 缺少 `WECHAT_APP_ID`、`WECHAT_APP_SECRET` 或 `JWT_SECRET` 时，微信登录会明确失败，不伪装成真实登录。

仍然只是开发骨架的地方：

- 使用内存仓库，重启即丢失数据。
- 开发登录 token 不是生产鉴权。
- 没有真实微信 AppID/AppSecret/JWT_SECRET 配置，也没有真实微信 code2Session 调用记录。
- 没有连接真实数据库，迁移脚本也尚未在云数据库执行。
- 尚未在真实 PostgreSQL 实例上跑迁移和集成测试。
- 没有备份、恢复、数据保留策略和生产审计留存。
- 没有 HTTPS、域名、日志、监控和告警。
- 没有真实隐私政策、用户协议和数据合规流程。

## 可以做的试点

可以做：

- 技术团队 API 联调试点。
- 小程序开发环境替换 mock 数据。
- 产品/运营基于接口字段确认业务闭环。

不能做：

- 真实用户试点。
- 真实手机号采集。
- 真实活动报名。
- 真实课程成交。
- 真实共创官权益发放。

## 验证命令

```powershell
cd work\zhongcheng-wenshang-api
npm.cmd run verify
```

当前验证结果：

- API 测试：通过。
- 骨架验证：通过。

## 下一步

1. 把小程序 `services/api/contracts.js` 切到开发 API 地址。
2. 把 H5 `ApiMvpRepository` 从占位实现改成可调用后端。
3. 增加真实数据库 schema 和迁移脚本。
4. 选择迁移工具并在开发数据库执行 `db/migrations/001_initial_schema.sql`。
5. 准备开发 PostgreSQL 实例，配置 `DATABASE_URL`。
6. 运行 `npm.cmd run db:migrate` 和 `npm.cmd run db:seed`。
7. 运行 `npm.cmd run verify:postgres`，确认真实数据库链路。
8. 提供 `WECHAT_APP_ID`、`WECHAT_APP_SECRET`、`JWT_SECRET`，在开发环境跑真实微信登录。
9. 增加生产级审计日志和数据权限。
