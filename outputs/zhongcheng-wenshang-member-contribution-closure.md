# 中成文商书院小程序：我的文商台贡献统计闭环交付记录

日期：2026-06-24

## 本轮真实推进

这轮把“我的文商台看到贡献变化”从 mock 汇总推进为本地 API 可验证能力。

已完成：

- 后端新增 `GET /member/contribution`，登录会员可查看自己的贡献统计。
- 权限新增 `member:contribution:read`，会员、共创官、运营角色均可读取自己的贡献汇总。
- 内存仓储和 PostgreSQL 仓储都实现会员贡献统计。
- 统计项包括：
  - 学习完成数。
  - 分享邀约数。
  - 来源报名数。
  - 到场核销数。
  - 课程意向数。
  - 人工成交数。
  - 贡献分。
  - 共创官申请数。
  - `cashEquivalent=false` 合规标识。
- 小程序 `我的文商台` 页面改为读取 API 贡献汇总，不再只展示 mock 汇总。
- miniapp API 流脚本覆盖完整闭环后读取会员贡献，并断言贡献数据发生变化。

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

## 合规边界

当前贡献统计只用于运营观察和会员成长记录。

它不代表：

- 现金。
- 佣金。
- 团队收益。
- 保本回报。
- 永久区域权益。

页面与 API 均保留 `cashEquivalent=false` 和警示文案。

## 仍然不是上线证据

当前证明的是本地 API、权限、贡献统计和小程序数据源可运行。

仍未证明：

- 微信开发者工具导入通过。
- 真机扫码链路通过。
- 真实 AppID、微信登录、HTTPS 域名、云数据库、隐私协议与合规审核完成。
- 真实来源扫码归因在微信分享场景中验证完成。
