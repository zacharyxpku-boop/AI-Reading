# 中成文商书院小程序：活动报名列表与签到闭环交付记录

日期：2026-06-24

## 本轮真实推进

这轮把“新用户报名活动 -> 运营看到报名列表 -> 运营从列表中签到核销”的闭环，从只依赖本地页面状态的弱实现，推进为本地 API 可验证能力。

已完成：

- 后端新增 `GET /registrations`，仅运营角色可查看报名列表。
- 内存仓储和 PostgreSQL 仓储都实现了报名列表查询。
- 后端测试覆盖：普通会员不能查看报名列表，运营可以看到新报名记录。
- 小程序 API contract 增加 `listRegistrations`。
- 小程序 data source 增加 `listRegistrations`。
- 小程序活动页重写为：
  - 会员填写报名信息。
  - 会员提交活动报名。
  - 运营加载报名列表。
  - 运营按报名记录点击签到核销。
- miniapp API 流脚本改为从报名列表中获取报名记录后再签到，不再依赖刚提交后的本地 `lastRegistrationId`。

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

当前证明的是本地 API、权限、报名列表、签到状态变化和 miniapp 数据源可以跑通。

当前不证明：

- 微信开发者工具导入成功。
- 真机扫码报名和签到可用。
- 真实微信登录、HTTPS 域名、云数据库和隐私合规已完成。
- 现场扫码核销体验已经适合真实活动高峰。

## 下一步建议

下一轮优先补“课程意向列表与人工成交跟进”闭环，让运营不是只靠刚提交的 `leadId` 做成交录入，而是能在后台看到课程意向列表并从列表中记录人工成交。
