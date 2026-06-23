# 中成文商书院数据库实现交接说明

日期：2026-06-24

## 本轮新增

新增数据库落地交付物：

- PostgreSQL 迁移草案：`work/zhongcheng-wenshang-api/db/migrations/001_initial_schema.sql`
- 数据库说明：`work/zhongcheng-wenshang-api/db/README.md`
- 生产仓库契约：`work/zhongcheng-wenshang-api/src/data/repositoryContract.mjs`
- PostgreSQL repository 草案：`work/zhongcheng-wenshang-api/src/data/postgresRepositories.mjs`
- PostgreSQL repository 测试：`work/zhongcheng-wenshang-api/tests/postgresRepository.test.mjs`
- 运行时配置：`work/zhongcheng-wenshang-api/src/config/runtimeConfig.mjs`
- PostgreSQL Pool 工厂：`work/zhongcheng-wenshang-api/src/data/postgresPool.mjs`
- 仓库选择器：`work/zhongcheng-wenshang-api/src/data/repositoryFactory.mjs`
- 迁移/种子执行器：`work/zhongcheng-wenshang-api/src/data/migrationRunner.mjs`
- 开发种子数据：`work/zhongcheng-wenshang-api/db/seeds/001_dev_seed.sql`
- 运行时配置测试：`work/zhongcheng-wenshang-api/tests/runtimeConfig.test.mjs`
- 可选 PostgreSQL 集成测试：`work/zhongcheng-wenshang-api/tests/postgresIntegration.test.mjs`
- 后端验证增强：`work/zhongcheng-wenshang-api/scripts/verify-api.mjs`

## 覆盖的数据表

迁移草案覆盖 MVP 核心闭环：

- `users`
- `members`
- `learning_items`
- `learning_completions`
- `activities`
- `share_links`
- `registrations`
- `checkins`
- `courses`
- `course_leads`
- `conversions`
- `point_ledger`
- `attribution_events`
- `organizer_applications`
- `audit_logs`

## 已经更接近真实产品化

- 数据模型已经从文档推进到 SQL 迁移草案。
- 核心状态表、枚举、唯一约束、检查约束和索引已落地。
- 审计日志被列为独立表，不再只是口头要求。
- 验证脚本会检查关键表和约束是否存在。
- 代码里增加了生产 repository contract，明确技术团队要替换哪些内存实现。
- 后端 service/http 已 async-safe，可以承接异步数据库仓库。
- PostgreSQL repository 草案已覆盖学习、分享、活动报名、签到、课程意向、人工成交、共创官申请/审核和 PMF 指标。
- 签到和成交这类关键写操作已设计为事务。
- 参数化 SQL 和签到事务已有自动化测试覆盖。
- API 可以通过 `DATA_STORE=postgres` 切到 PostgreSQL repository。
- `DATA_STORE=postgres` 强制要求 `DATABASE_URL`。
- `pg` 依赖和 lockfile 已生成。
- `/health` 暴露 `repositoryMode`，避免误判运行时仓库。
- 已提供迁移命令、种子命令和 PostgreSQL 集成验证命令。
- 集成测试没有 `DATABASE_URL` 时会跳过，并明确不能作为真实数据库验证证据。

## 仍不可上线

这不是已连接的真实生产数据库。

仍缺：

- 云数据库实例。
- `DATABASE_URL` 环境变量。
- 迁移工具选择和执行记录。
- 开发库/生产库迁移执行记录。
- 真实数据库集成测试执行记录。
- 备份、恢复、保留策略。
- PII 加密/脱敏策略。
- 生产审计日志留存策略。
- 数据删除和用户隐私请求流程。

## 下一步

技术团队下一步应做：

1. 选择数据库和迁移工具。
2. 在开发数据库执行 `001_initial_schema.sql`。
3. 准备开发 PostgreSQL 实例。
4. 配置 `DATA_STORE=postgres` 和 `DATABASE_URL`。
5. 运行 `npm.cmd run db:migrate`。
6. 运行 `npm.cmd run db:seed`。
7. 运行 `npm.cmd run verify:postgres`。
8. 接微信登录后，把 openid/unionid 写入 `users` 表。

老板/法务/运营下一步应确认：

1. 手机号、门店名、活动记录、课程意向属于哪些个人信息和经营信息。
2. 数据保存多久。
3. 用户能否申请删除。
4. 共创官贡献记录是否可能被误解为返佣。
5. 课程成交金额是否进入系统，以及是否涉及支付/发票/退款。
