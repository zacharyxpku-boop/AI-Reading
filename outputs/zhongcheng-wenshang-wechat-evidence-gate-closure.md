# 中成文商书院微信试点证据包门禁闭环

日期：2026-06-24

## 本轮真实完成

- 新增稳定证据模板：
  - `outputs/zhongcheng-wenshang-wechat-trial-evidence-template-v2.md`
- 新增微信 DevTools/真机证据包校验脚本：
  - `work/zhongcheng-wenshang-miniapp/scripts/verify-wechat-evidence.mjs`
- 脚本会生成：
  - `outputs/zhongcheng-wenshang-wechat-evidence-gate.md`
- 校验项覆盖：
  - 正式证据文件是否存在：`outputs/zhongcheng-wenshang-wechat-trial-evidence.md`
  - 是否仍是未填写模板。
  - 是否至少有 10 个截图引用。
  - 是否有关键流程 PASS 记录。
  - 是否记录环境门禁/后端门禁结果。
  - 是否记录 repository mode。
  - 是否包含“非生产完成”必要声明。
  - 是否出现明显未脱敏手机号、openid、unionid。
- `verify-miniapp.mjs` 已纳入脚本存在性、语法和 README marker 检查。
- 小程序 README 已补充证据门禁命令。
- `trial-readiness-audit.mjs` 已把 WeChat evidence gate 纳入 readiness 证据项。

## 当前门禁结论

`WECHAT_EVIDENCE_NOT_READY`

当前失败项：

- 尚无正式填写的 `outputs/zhongcheng-wenshang-wechat-trial-evidence.md`。
- 没有截图引用。
- 没有关键信息流 PASS 记录。
- 没有环境/后端 gate 结果。
- 没有 repository mode 证据。
- 没有最终证据结论。

## 产品化意义

此前“微信 DevTools/真机试跑证据”主要靠模板和人工自觉。现在变成可执行门禁，可以防止空模板、截图不足、没有环境证据、没有后端证据、没有 repository mode 的材料被包装成真实试点完成。

## 明确没有完成

- 没有打开微信 DevTools。
- 没有扫描真机预览二维码。
- 没有生成真实截图。
- 没有证明真实 AppID、真实登录、真实数据库或真实后端可用。

## 验证结果

- WeChat evidence gate：`node .\scripts\verify-wechat-evidence.mjs` 通过执行，结论为 `WECHAT_EVIDENCE_NOT_READY`。
- WeChat evidence enforce：`node .\scripts\verify-wechat-evidence.mjs --enforce` 正确因缺少正式证据包失败。
- 小程序结构：`node .\scripts\verify-miniapp.mjs` 通过，8 个页面检查通过。
- 小程序 API 闭环：`node .\scripts\api-flow-check.mjs` 通过。
- API：`npm.cmd run verify` 通过，18 个测试通过。
- H5/API：`npm.cmd run verify:api` 通过。
- Miniapp environment enforce：正确因真实 AppID/HTTPS/production 配置缺失失败。
- API backend enforce：正确因生产后端配置缺失失败。
- Readiness enforce：正确因真实试点硬阻塞失败。
- PostgreSQL：`npm.cmd run verify:postgres` 因未配置 `DATABASE_URL` 跳过，真实库仍未验证。

## 下一步

下一阶段建议把 evidence gate 和真实试跑流程进一步打通：

1. 由人工在微信 DevTools/真机完成 runbook。
2. 按 `wechat-trial-evidence-template-v2.md` 填写正式证据文件。
3. 再运行 `verify-wechat-evidence.mjs --enforce`，让证据包成为真实试点评审会议材料。
