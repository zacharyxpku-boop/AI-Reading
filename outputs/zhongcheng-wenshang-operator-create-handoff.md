# 中成文商书院运营创建能力交接

日期：2026-06-24

## 本轮真实推进

本轮补上了单城试点运营闭环里的两个关键动作：

1. 运营创建学习内容。
2. 运营创建线下活动。

这对应原目标里的阶段 4：

- “运营创建内容”
- “运营创建活动”

## 新增后端 API

- `POST /learning-items`
- `POST /activities`

权限边界：

- 只有 `operator` 可以创建。
- 普通 `member` 调用会返回 `403`。
- 创建动作会进入 repository 层，并写入审计日志。

## 已覆盖代码

后端：

- `work/zhongcheng-wenshang-api/src/domain/permissions.mjs`
- `work/zhongcheng-wenshang-api/src/services/mvpService.mjs`
- `work/zhongcheng-wenshang-api/src/http/app.mjs`
- `work/zhongcheng-wenshang-api/src/data/repositories.mjs`
- `work/zhongcheng-wenshang-api/src/data/postgresRepositories.mjs`
- `work/zhongcheng-wenshang-api/src/data/repositoryContract.mjs`

H5/API 联调：

- `work/zhongcheng-wenshang-demo/src/data/repositories/apiMvpClient.ts`
- `work/zhongcheng-wenshang-demo/scripts/api-integration-check.mjs`

小程序 API 契约：

- `work/zhongcheng-wenshang-miniapp/services/api/contracts.js`
- `work/zhongcheng-wenshang-miniapp/services/data/mvp-data-source.js`

## 验证范围

已验证：

- 运营可以创建学习内容。
- 普通会员不能创建学习内容。
- 运营可以创建活动。
- 创建出的内容可以被会员学习和分享。
- 创建出的活动可以被会员报名。
- 报名后运营可以签到。
- 课程意向、人工成交、共创官申请、共创官审核、PMF 指标仍能跑通。
- PostgreSQL repository 的运营创建写入使用参数化 SQL，不拼接用户输入。

仍未验证：

- 真实 PostgreSQL 容器或云数据库执行这些新写入。
- 微信开发者工具或真机里由真实 operator 身份创建内容和活动。
- 运营后台页面表单直接调用这些新接口。

## 仍然不能上线

这次推进让“运营创建内容/活动”从页面概念变成后端 API 能力，但仍不是公开上线状态。

仍缺：

- 真实微信登录。
- 真实 PostgreSQL 验证。
- 运营后台页面接入创建表单。
- 内容发布审核流程。
- 活动修改、下线、取消、容量控制。
- 审计日志持久化留存策略。
- 隐私协议、用户协议、活动报名协议和合规确认。

## 下一步 P0

1. 小程序运营后台接入 `createLearningItem` 和 `createActivity` 表单。
2. 在 Docker/真实 PostgreSQL 环境跑 `npm.cmd run verify:postgres:local` 或 `verify:postgres`。
3. 在微信开发者工具里用真实登录 token 替换 `devLogin`。
4. 增加活动编辑/下线能力。
5. 增加运营后台报名列表和活动容量保护。
