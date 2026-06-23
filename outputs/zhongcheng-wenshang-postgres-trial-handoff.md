# 中成文商书院 PostgreSQL 试点链路交接

日期：2026-06-24

## 本轮真实推进

后端工程已经从“只有 PostgreSQL schema 和跳过式集成测试”推进到“技术团队可启动本地 PostgreSQL 并跑真实数据库链路”的状态。

新增文件：

- `work/zhongcheng-wenshang-api/docker-compose.yml`
- `work/zhongcheng-wenshang-api/.env.local.example`
- `work/zhongcheng-wenshang-api/scripts/verify-postgres-local.mjs`

更新文件：

- `work/zhongcheng-wenshang-api/package.json`
- `work/zhongcheng-wenshang-api/README.md`
- `work/zhongcheng-wenshang-api/db/README.md`
- `work/zhongcheng-wenshang-api/scripts/verify-api.mjs`

## 技术团队如何验证

在已安装 Docker Desktop 的机器上：

```powershell
cd C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\work\zhongcheng-wenshang-api
npm.cmd run verify:postgres:local
```

这个命令会做四件事：

1. 启动本地 PostgreSQL 16 容器。
2. 等待数据库可连接。
3. 执行 `db/migrations/001_initial_schema.sql`。
4. 执行 `db/seeds/001_dev_seed.sql`。
5. 运行 `tests/postgresIntegration.test.mjs`，验证 MVP API 流程使用 `repositoryMode=postgres`。

## 跑通后能证明什么

可以证明：

- 数据库迁移能在真实 PostgreSQL 上执行。
- 开发种子数据能写入 PostgreSQL。
- API 能通过 PostgreSQL repository 跑通学习、报名、签到、课程意向、人工成交、PMF 指标。
- 内存仓库和真实数据库仓库之间的接口形状基本一致。

不能证明：

- 生产数据库已经准备好。
- 备份、恢复、审计留存、脱敏、加密已经准备好。
- 微信真实登录已经完成。
- 真实用户数据可以进入系统。
- 小程序可以公开上线。

## 当前机器验证状态

已验证：

- `npm.cmd run verify` 通过。
- 后端 17 个测试通过。
- API 骨架验证通过。
- 新增本地 PostgreSQL 试点脚本已通过语法和结构校验。

未验证：

- 已运行 `npm.cmd run verify:postgres:local`，当前机器没有可用的 `docker` 命令，所以脚本明确停止，没有真实启动 PostgreSQL 容器。
- 没有真实 `DATABASE_URL`，所以云数据库/外部数据库链路仍未验证。

## 下一步 P0

1. 在安装 Docker Desktop 的开发机上跑 `npm.cmd run verify:postgres:local`。
2. 如果本地 PostgreSQL 跑通，再准备开发云数据库。
3. 配置真实开发库 `DATABASE_URL`。
4. 运行 `npm.cmd run db:migrate`、`npm.cmd run db:seed`、`npm.cmd run verify:postgres`。
5. 再接微信开发者工具真实登录。

## 结论

当前推进让项目更接近“可交付技术团队继续上线”的 MVP 底座，但仍然不是可公开上线的小程序。它现在具备了清晰的本地 PostgreSQL 验证路径，下一步需要在有 Docker 或真实数据库凭据的环境中执行并保存验证结果。
