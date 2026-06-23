# 中成文商书院小程序运营后台创建能力交接

日期：2026-06-24

## 本轮真实推进

小程序运营后台从“mock 待办占位页”推进到“可填写并提交运营创建动作”的页面。

已接入：

- 发布学习内容。
- 发布线下活动。
- 查看 PMF/运营待办摘要。
- 调用 `dataSource.createLearningItem`。
- 调用 `dataSource.createActivity`。
- API 不可用时显示数据源/回退提示，不把 mock 伪装成真实发布。

## 改动文件

- `work/zhongcheng-wenshang-miniapp/pages/admin/index.js`
- `work/zhongcheng-wenshang-miniapp/pages/admin/index.wxml`
- `work/zhongcheng-wenshang-miniapp/pages/admin/index.wxss`
- `work/zhongcheng-wenshang-miniapp/scripts/verify-miniapp.mjs`

依赖上一轮已完成的 API 契约：

- `work/zhongcheng-wenshang-miniapp/services/api/contracts.js`
- `work/zhongcheng-wenshang-miniapp/services/data/mvp-data-source.js`
- `work/zhongcheng-wenshang-api/src/http/app.mjs`

## 当前能证明什么

可以证明：

- 小程序后台页面已经有运营发布入口。
- 页面提交会走 data source，而不是只改本地页面状态。
- data source 会使用 operator 开发登录后调用后端创建接口。
- 验证脚本会检查后台页不能退回纯占位。

不能证明：

- 真实微信 operator 身份已经完成。
- 发布数据已经进入真实 PostgreSQL。
- 后台已经适合真实运营每天使用。
- 内容审核、活动编辑、活动下线、活动容量锁定已经完成。

## 验证结果

已通过：

- 小程序骨架验证：`node .\scripts\verify-miniapp.mjs`
- H5/API 联调验证：`npm.cmd run verify:api`
- 后端验证：`npm.cmd run verify`

仍未完成：

- 微信开发者工具实机预览。
- 真机提交内容/活动。
- 真实 PostgreSQL 写入。
- 真实微信登录鉴权。

## 下一步 P0

1. 在微信开发者工具中打开小程序工程，验证后台表单可操作。
2. 启动 API 服务，确认后台创建内容/活动能写入后端。
3. 在有 Docker 或真实 `DATABASE_URL` 的环境中跑 PostgreSQL 链路。
4. 替换开发登录为真实微信登录和真实 operator 角色。
5. 增加活动编辑、下线、报名列表和容量保护。

## 结论

当前小程序后台已经从“看起来像后台”推进到“能调用后端创建试点运营资产”的 MVP 底座。但它仍依赖开发登录和开发 API，不是可公开上线状态。
