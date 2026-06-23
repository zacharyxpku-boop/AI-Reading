# 中成文商书院小程序：课程意向列表与人工成交闭环交付记录

日期：2026-06-24

## 本轮真实推进

这轮把“用户提交课程意向 -> 运营查看课程意向列表 -> 运营从列表录入人工成交 -> PMF 指标更新”的闭环，从依赖页面内 `lastLeadId` 的弱实现，推进为本地 API 可验证能力。

已完成：

- 后端新增 `GET /course-leads`，仅运营角色可查看课程意向列表。
- 内存仓储和 PostgreSQL 仓储都实现课程意向列表查询。
- 后端测试覆盖：普通会员不能查看课程意向列表，运营可以看到新提交线索并录入成交。
- 小程序 API contract 增加 `listCourseLeads`。
- 小程序 data source 增加 `listCourseLeads`。
- 小程序课程页重写为：
  - 会员填写课程意向。
  - 会员提交课程意向。
  - 运营加载课程意向列表。
  - 运营从线索列表录入人工成交。
- miniapp API 流脚本改为从课程意向列表中获取线索后再录入成交。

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

## 仍然只是本地工程验证

当前证明的是：

- 本地 API 权限、课程意向列表、人工成交写入和 PMF 统计可以跑通。
- 小程序课程页已经具备运营查看线索并录入成交的工程路径。

当前不证明：

- 真实微信开发者工具导入通过。
- 真机扫码提交课程意向通过。
- 真实微信登录、HTTPS 域名、云数据库、隐私协议和合规审核完成。
- 真实支付、会员费、课程商城或区域权益可以上线。

## 合规边界

当前版本只做“课程意向”和“人工成交记录”，不做小程序内支付，不承诺保本回报，不把积分等同现金，不承诺永久区域收益。

真实课程售卖、微信支付、会员费、区域收益、共创官激励，需要在上线前由老板、法务、财务和技术共同确认。
