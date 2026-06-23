# 中成文商书院小程序 Readiness Gate 隐私与 PII 审计闭环

日期：2026-06-24

## 本轮真实完成

- 重写 `work/zhongcheng-wenshang-miniapp/scripts/trial-readiness-audit.mjs`，替换原先编码损坏、报告可读性差的版本。
- 将隐私同意 UI、API 隐私同意落库、PII 导出权限闸门纳入试点门禁审计。
- 审计脚本现在会读取小程序端、API 服务、API 测试、数据库迁移证据，而不是只检查页面或文档是否存在。
- 修正课程意向 follow-up 检查逻辑，支持英文 `follow` 与中文“跟进/可跟进”，避免中文 checklist 被误判。
- 重新生成 `outputs/zhongcheng-wenshang-trial-readiness-gate.md`。

## 当前审计结论

状态仍为：`NOT_READY_FOR_REAL_PILOT`

这不是失败，而是正确的门禁结果。当前工程已经具备更多 MVP 底座能力，但仍不能被包装成真实外部试点或可上线小程序。

## 已通过的新增工程证据

- 小程序活动报名、课程意向、共创官申请均要求显式隐私同意。
- API 对缺失 `privacyConsent` 的个人信息提交进行拒绝。
- 数据库迁移包含 `privacy_consent_at` 字段。
- 默认导出和共创官报名列表手机号保持脱敏。
- 全量手机号导出需要 `includePii=true` 与独立 `pii:read` 权限；当前开发角色不授予该权限。

## 仍然不可上线/不可真实试点的原因

- `project.config.json` 仍是 `touristappid`，没有企业主体真实 AppID。
- `production.apiBaseUrl` 仍未配置 HTTPS 生产后端。
- 未提供真实 PostgreSQL 环境的 `DATABASE_URL`，PostgreSQL 集成测试仍只能跳过。
- 没有已填写的微信 DevTools/真机证据包。
- 没有隐私政策、用户协议、会员权益、共创官协议的法务/负责人签字证据。
- 没有获批的 PII 访问角色和运营审批流程，因此全量手机号导出仍应保持关闭。

## 验证结果

- API：`npm.cmd run verify` 通过，18 个测试通过。
- 小程序结构：`node .\scripts\verify-miniapp.mjs` 通过，8 个页面检查通过。
- 小程序 API 闭环：`node .\scripts\api-flow-check.mjs` 通过。
- H5/API 集成：`npm.cmd run verify:api` 通过。
- Readiness gate：`node .\scripts\trial-readiness-audit.mjs` 通过执行，结论为 `NOT_READY_FOR_REAL_PILOT`。
- PostgreSQL：`npm.cmd run verify:postgres` 因未配置 `DATABASE_URL` 跳过，未完成真实数据库验证。

## 下一步建议

下一阶段应继续补“真实试点门槛”，优先级建议：

1. 建立生产/试点环境配置清单：AppID、HTTPS API、数据库、CORS、JWT、code2Session。
2. 增加 PII 访问申请/审批/审计模型，而不是直接给角色授予 `pii:read`。
3. 准备真实微信 DevTools/真机证据包模板的填写流程。
4. 让法务或负责人确认隐私政策、用户协议、会员权益和共创官协议边界。
