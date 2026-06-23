# 中成文商书院小程序：当前试点 Readiness 审计摘要

日期：2026-06-24

## 结论

当前项目已经从 H5 Demo 推进到了“小程序工程骨架 + Node API + 本地 API 闭环 + 试点证据闸门”的状态。

但当前仍然不是 Production-ready，也不能宣称已经完成真实微信试点。最新机器闸门结论为：

`NOT_READY_FOR_REAL_PILOT`

硬性缺口：

- 真实企业主体微信小程序 AppID 仍未配置，当前 `project.config.json` 使用 `touristappid`。
- 生产 HTTPS API 地址仍未配置，当前开发环境仍指向 localhost。
- 尚未形成已填写的微信开发者工具/真机试跑证据包。
- 隐私、会员权益、共创官协议仍缺少法务或负责人签字证据。

## 已真实完成

- 小程序原生工程骨架已经存在，包含首页、学习、活动、课程、我的文商台、运营后台、PMF 看板。
- Node API 已覆盖学习、分享、活动报名、签到、课程意向、人工成交、共创官申请/审核、PMF、会员贡献、运营归因。
- 关键动作已经进入 service/repository/API 层，不再只是页面本地状态。
- 小程序数据源可以优先走 API，并在本地开发时保留 mock fallback 标识。
- 运营后台已能看到来源归因看板。
- 本地 API 闭环脚本已经覆盖完整试点路径。
- 新增 `scripts/trial-readiness-audit.mjs`，用于生成试点 readiness gate。

## 只是本地验证

- `dev-login` 仍然只是开发登录，不是真实微信登录。
- 当前本地 API 闭环不等同于微信开发者工具试跑。
- 当前 Node 脚本不等同于真机预览。
- 当前 PostgreSQL 能力仍需要真实 `DATABASE_URL` 环境验证。
- 当前人工成交只代表线下成交记录能力，不代表线上支付、订单、退款或发票能力。

## 仍不可上线

不可上线原因不是页面不够，而是关键生产条件缺失：

- 未接企业真实 AppID。
- 未完成微信 code2Session 真实登录链路。
- 未配置生产 HTTPS 后端域名。
- 未完成云端数据库、备份、恢复、审计日志持久化验证。
- 未完成隐私政策、用户协议、会员权益、共创官权益的合规确认。
- 未完成微信支付、课程交易、会员费、退款和发票边界评估。

## 新增机器闸门

脚本：

```powershell
node .\scripts\trial-readiness-audit.mjs
```

输出：

`outputs/zhongcheng-wenshang-trial-readiness-gate.md`

发布前硬闸门：

```powershell
node .\scripts\trial-readiness-audit.mjs --enforce
```

当前 `--enforce` 会失败，这是正确结果。失败项为：

- `wechat-appid`
- `production-api-url`
- `filled-evidence`
- `privacy-compliance`

## 下一步必须由谁做

老板/业务负责人：

- 确认企业主体微信小程序 AppID。
- 确认是否第一版不接支付，只做线下人工成交记录。
- 确认共创官权益不承诺永久区域收益、不做多级分销、不做团队佣金。

技术负责人：

- 配置真实 HTTPS API 环境。
- 配置 PostgreSQL 或等价云数据库。
- 提供 `WECHAT_APP_ID`、`WECHAT_APP_SECRET`、`JWT_SECRET` 的安全部署方案。
- 在微信开发者工具中按 runbook 完成试跑。

运营负责人：

- 准备周口试点内容、活动、邀约话术、签到 SOP、课程意向跟进 SOP。
- 准备 5-10 位种子老板访谈名单。
- 填写微信 DevTools/真机试跑证据包。

法务/合规负责人：

- 审核隐私政策、用户协议、会员权益说明、共创官协议。
- 审核积分/贡献分不等同现金、不承诺收益、不做分销返利的表达。

## 本轮验证

已通过：

- `node .\scripts\trial-readiness-audit.mjs`
- `node .\scripts\trial-readiness-audit.mjs --enforce` 按预期失败并拦截当前状态
- `node .\scripts\verify-miniapp.mjs`
- `node .\scripts\api-flow-check.mjs`

## 状态标记

- H5：Prototype / Engineering reference
- 小程序工程：MVP foundation，不是 Pilot-ready
- Node API：MVP foundation，本地验证通过，不是 Production-ready
- 试点运营闭环：Local API verified，不是 WeChat verified
- 上线状态：Not ready
