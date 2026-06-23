# 中成文商书院小程序：共创官审核闭环交付记录

日期：2026-06-24

## 本轮真实推进

这轮把“用户提交共创官申请 -> 运营查看申请 -> 运营审核通过 -> PMF 指标保持更新”的闭环从占位推进为本地 API 可验证能力。

已完成：

- 后端新增 `GET /organizer-applications`，仅运营角色可查看申请列表。
- 内存仓储和 PostgreSQL 仓储都实现了共创官申请列表查询。
- 后端测试覆盖：普通会员不能查看申请列表，运营可以看到新提交申请并审核。
- 小程序 API contract 增加 `listOrganizerApplications`。
- 小程序 data source 增加 `listOrganizerApplications` 和 `reviewOrganizerApplication`。
- 小程序运营后台不再显示“审核占位”，改为展示申请列表并支持点击审核通过。
- 小程序 API 流脚本覆盖：会员提交申请、运营拉取申请列表、运营审核、PMF 统计更新。
- 首页和运营后台 WXML 清理为可读中文模板，降低微信开发者工具导入时的模板风险。

## 仍然只是本地工程验证

当前验证证明的是：

- Node 模拟的 miniapp runtime 可以调用本地 API。
- API 权限、申请列表、审核动作和 PMF 状态变更在本地可运行。
- 小程序源码结构和 JS 语法检查通过。

当前验证不证明：

- 微信开发者工具已导入成功。
- 真机扫码预览已通过。
- 真实微信登录已完成。
- 真实 AppID、HTTPS 域名、云数据库、隐私协议、合规审核已完成。
- 共创官区域权益可对外承诺。

## 验证结果

已通过：

```powershell
cd C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\work\zhongcheng-wenshang-miniapp
node .\scripts\verify-miniapp.mjs
node .\scripts\api-flow-check.mjs
```

已通过：

```powershell
cd C:\Users\86136\Documents\Codex\2026-06-23\ai-ai\work\zhongcheng-wenshang-api
npm.cmd run verify
```

后端 PostgreSQL 集成测试仍因当前环境没有 `DATABASE_URL` 而跳过，不能视为真实数据库试点已验证。

## 下一步必须由谁做

技术负责人：

- 用微信开发者工具导入 `work/zhongcheng-wenshang-miniapp`。
- 配置真实或测试 AppID、后端 API 地址和 HTTPS 域名。
- 按 `docs/wechat-devtools-trial-runbook.md` 跑 DevTools 和真机证据。

产品/运营负责人：

- 准备真实周口试点的共创官申请标准。
- 明确“审核通过”只代表进入试运营观察期，不承诺永久区域收益。
- 填写 `outputs/zhongcheng-wenshang-wechat-trial-evidence.md`。

法务/老板：

- 确认共创官权益表达、课程成交归因、积分贡献值不构成多级分销、团队佣金或保本收益承诺。
