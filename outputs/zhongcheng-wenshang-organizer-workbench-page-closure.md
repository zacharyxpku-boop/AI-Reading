# 中成文商书院小程序：共创官工作台页面闭环

更新时间：2026-06-24

## 本轮真实完成

本轮把“共创官城市范围能力”从小程序 data source 继续推进到可进入、可交互的小程序页面。

- `app.json` 新增页面：`pages/organizer/index`。
- 新增共创官工作台页面：
  - `pages/organizer/index.js`
  - `pages/organizer/index.json`
  - `pages/organizer/index.wxml`
  - `pages/organizer/index.wxss`
- “我的文商”页新增入口：`Open city organizer desk`。
- 共创官工作台支持：
  - 加载当前共创官城市范围内的报名列表。
  - 显示数据源、加载状态、错误提示。
  - 对本城报名执行辅助签到。
  - 显示最新签到结果。
  - 明确提示该页面用于活动服务和签到支持，不是区域收益或佣金结算。
- `pages/mine/index.wxml` 已清理为可读 ASCII 版本，保留贡献概览、共创官申请、微信登录验证和新增工作台入口。
- `scripts/verify-miniapp.mjs` 已加入页面级门禁，要求新增页面、入口、共创官 scoped 方法和合规边界文案必须存在。

## 验证结果

已通过：

- `node .\scripts\verify-miniapp.mjs`
- `node .\scripts\api-flow-check.mjs`
- `npm.cmd run verify`（API）
- `npm.cmd run verify:api`（H5/API 集成）
- `node .\scripts\trial-readiness-audit.mjs`

小程序结构验证结果：

- 当前小程序页面数：8
- 新增共创官页面已被 `app.json` 注册
- 新增页面 JS 语法通过
- 页面内必须出现 `loadOrganizerRegistrations`、`assistCheckInRegistration`、`assistCheckInActivity`

试点准入闸门仍为：

`NOT_READY_FOR_REAL_PILOT`

## 当前能力边界

可以说：

- 开发环境小程序已有共创官工作台页面。
- 共创官可以从“我的文商”进入本城活动服务台。
- 页面通过 data source 调用后端城市范围接口。
- 自动化已验证本城可协助签到、外城不可越权签到。

不能说：

- 不能说这已经是可真实发布的微信小程序。
- 不能说共创官身份已经完成真实微信 openid/unionid 绑定。
- 不能说已经能做区域代理收益、佣金、折扣结算或会员权益发放。
- 不能说该页面已经过微信开发者工具和真机试用版验证。

## 仍需补齐

1. 真机/微信开发者工具验证：打开共创官页、刷新列表、执行签到、截图或录屏留证。
2. 真实微信登录绑定：共创官身份不能长期依赖 `dev-login`。
3. PostgreSQL seed 同步：真实数据库环境需具备共创官最小测试账号和城市字段。
4. 页面权限提示：真实上线前需要根据后端 403/404 展示更清晰的“无权限/非本城”提示。
5. 合规确认：共创官页面必须持续只表达活动组织、客户服务和签到支持，不表达多级分销、区域返佣或现金化积分。
