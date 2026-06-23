# 中成文商书院小程序：试点闸门与证据包治理记录

日期：2026-06-24

## 本轮完成

- 重写 `scripts/trial-readiness-audit.mjs`，让试点闸门输出更清晰、可维护。
- 试点闸门新增 `course-follow-up-evidence` 检查，确认课程意向跟进已经进入 runbook、API flow 和 checklist。
- 重写 `outputs/zhongcheng-wenshang-wechat-trial-evidence-template.md`，补齐人工试跑证据项。
- 证据模板新增：
  - 运营标记课程意向已跟进
  - 共创官审核
  - 我的文商台贡献变化
  - 运营归因看板变化
  - 审计日志含跟进/成交且不泄露手机号
- 更新微信 DevTools runbook，把课程线索步骤改为：提交课程意向 -> 标记跟进 -> 人工成交。
- 保持试点硬闸门：没有真实 AppID、生产 HTTPS API、已填写证据包和合规签字时，`--enforce` 必须失败。

## 验证结果

已通过：

- `node .\scripts\verify-miniapp.mjs`
- `node .\scripts\api-flow-check.mjs`
- `node .\scripts\trial-readiness-audit.mjs`

已确认按预期失败：

- `node .\scripts\trial-readiness-audit.mjs --enforce`

失败原因仍是硬门槛缺失：

- `wechat-appid`
- `production-api-url`
- `filled-evidence`
- `privacy-compliance`

## 当前边界

这次增强的是“上线前闸门”和“人工证据包”，不是生产能力本身。

当前仍不能声称真实试点就绪，因为缺：

- 企业主体真实微信小程序 AppID。
- 生产 HTTPS API 域名。
- 云端真实数据库执行证据。
- 微信 DevTools/真机试跑证据包。
- 隐私政策、用户协议、会员权益和共创官协议的合规确认。

## 状态标记

- 本地小程序 API 闭环验证：MVP foundation
- 课程意向跟进证据覆盖：MVP foundation
- 微信 DevTools/真机证据包：Not ready
- 真实单城试点：Not ready
- Production-ready：Not ready
