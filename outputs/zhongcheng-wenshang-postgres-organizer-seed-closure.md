# 中成文商书院 API：PostgreSQL 共创官 seed 对齐闭环

更新时间：2026-06-24

## 本轮真实完成

本轮补齐了此前留下的 PostgreSQL 开发 seed 缺口，让真实数据库模式的开发环境也具备最小共创官账号，而不是只在内存仓库中存在共创官。

- `db/seeds/001_dev_seed.sql` 新增独立 upsert：
  - `openid`: `dev-organizer-openid`
  - `name`: `Zhoukou Organizer`
  - `phone`: `13800000003`
  - `role`: `organizer`
  - `city`: `Zhoukou`
- `scripts/verify-api.mjs` 新增 seed 门禁：
  - 必须包含 `dev-organizer-openid`
  - 必须包含 `Zhoukou Organizer`
  - 必须包含 `'organizer', 'Zhoukou'`
- `tests/postgresIntegration.test.mjs` 扩展 PostgreSQL 集成流：
  - 通过 `/auth/dev-login` 获取 `organizer` token。
  - 断言 seed 中共创官城市为 `Zhoukou`。
  - 创建周口活动和报名。
  - 创建南阳活动和报名。
  - 断言周口共创官列表包含周口报名。
  - 断言周口共创官列表不包含南阳报名。
  - 断言周口共创官对南阳报名签到返回 404。
  - 断言周口共创官对周口报名签到成功。

## 验证结果

已通过：

- `npm.cmd run verify`
- `node .\scripts\verify-miniapp.mjs`
- `node .\scripts\api-flow-check.mjs`
- `npm.cmd run verify:api`
- `node .\scripts\trial-readiness-audit.mjs`

单独运行：

- `npm.cmd run verify:postgres`

结果说明：

- 当前环境没有配置 `DATABASE_URL`。
- PostgreSQL integration suite 被跳过。
- 测试数为 0。
- 因此不能声称“真实 PostgreSQL 已实跑通过”。

## 当前可以说

- PostgreSQL seed 文件已经包含共创官最小开发账号。
- API 静态验证已把共创官 seed 设为必检项。
- PostgreSQL 集成测试代码已经覆盖共创官城市范围链路。
- 在配置真实 `DATABASE_URL` 后，`verify:postgres` 会执行这条链路。

## 当前不能说

- 不能说真实 PostgreSQL 数据库已经完成验证。
- 不能说云数据库、备份、迁移回滚、权限隔离已经可上线。
- 不能说共创官角色已经完成真实微信身份绑定。
- 不能说已经具备真实试点上线条件。

## 仍需补齐

1. 配置本地或云端 PostgreSQL `DATABASE_URL`。
2. 执行迁移和 seed：
   - `npm.cmd run db:migrate`
   - `npm.cmd run db:seed`
3. 执行真实 PostgreSQL 集成验证：
   - `npm.cmd run verify:postgres`
4. 保存数据库验证输出到试用版证据包。
5. 上线前补充数据库备份、回滚、最小权限账号、审计保留策略和脱敏导出策略。

试点准入闸门仍为：

`NOT_READY_FOR_REAL_PILOT`
