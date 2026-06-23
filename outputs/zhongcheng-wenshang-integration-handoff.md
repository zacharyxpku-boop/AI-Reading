# 中成文商书院前后端联调交接说明

日期：2026-06-24

## 本轮新增

本轮把 H5、小程序和 API 从“各自可运行”推进到“开发环境可联调”。

新增/更新内容：

- H5 API client：`work/zhongcheng-wenshang-demo/src/data/repositories/apiMvpClient.ts`
- H5 API adapter 边界：`work/zhongcheng-wenshang-demo/src/data/repositories/apiMvpRepository.ts`
- H5/API 联调脚本：`work/zhongcheng-wenshang-demo/scripts/api-integration-check.mjs`
- H5 package script：`npm.cmd run verify:api`
- H5 内部开发 API 面板：`work/zhongcheng-wenshang-demo/src/App.tsx`
- Vite 环境类型：`work/zhongcheng-wenshang-demo/src/vite-env.d.ts`
- 后端 CORS/OPTIONS：`work/zhongcheng-wenshang-api/src/http/app.mjs`
- 小程序开发环境配置：`work/zhongcheng-wenshang-miniapp/config/env.js`
- 小程序 dev login 契约：`work/zhongcheng-wenshang-miniapp/services/api/contracts.js`

## 已验证的联调能力

`npm.cmd run verify:api` 已跑通：

1. 启动 API scaffold。
2. 浏览器开发场景 CORS 预检。
3. 会员开发登录。
4. 运营开发登录。
5. 会员完成学习。
6. 会员生成分享来源。
7. 会员活动报名。
8. 运营签到。
9. 会员提交课程意向。
10. 运营录入人工成交。
11. 会员提交共创官申请。
12. 运营审核共创官。
13. PMF 指标随状态变化更新。
14. H5 页面可手动检查开发 API 健康状态、`repositoryMode` 和后端 PMF 指标。

## 当前边界

已经更接近真实产品化：

- 前端不再只能停在 localStorage/mock 思路。
- 后端 API 可被 H5 真实请求。
- H5 顶部已有“检查 API”内部按钮，默认指向 `VITE_ZHONGCHENG_API_URL` 或本地 `http://127.0.0.1:8787`。
- 小程序有开发环境 API 地址和契约。
- API client 和 mock repository 已经分开。

仍然不可上线：

- H5 页面默认仍使用本地 mock 状态。
- H5 内部 API 面板只是开发联调工具，不改变默认业务流。
- 小程序页面仍主要读取 mock 数据。
- 后端仍是内存仓库。
- 登录仍是开发 token。
- 微信 `code2Session`、生产数据库、审计日志持久化、HTTPS、域名、隐私协议和合规确认都未完成。

## 试点定义

现在可以做：

- 技术团队本地联调试点。
- 产品/运营验证 API 字段是否覆盖试点流程。
- 小程序开发者把页面按钮逐步接到 `services/api/contracts.js`。

现在不能做：

- 真实老板报名或留资。
- 真实课程成交。
- 真实共创官权益确认。
- 微信审核提交。
- 对外宣称“可试点运营”。

## 下一步

优先顺序：

1. 在微信开发者工具里做小程序 API/mock 切换实机验证。
2. 准备开发 PostgreSQL 实例并配置 `DATABASE_URL`。
3. 运行 `db:migrate`、`db:seed`、`verify:postgres`。
4. 接微信登录。
5. 补生产审计日志和数据权限。
