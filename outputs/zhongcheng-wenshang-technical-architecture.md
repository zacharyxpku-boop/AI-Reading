# 中成文商书院小程序技术架构

日期：2026-06-24
阶段：Phase 2 真实工程架构设计
状态：架构设计，不代表已实现

## 1. 架构结论

当前 `work/zhongcheng-wenshang-demo` 是 Vite + React H5 原型，不是微信小程序工程。真实 MVP 建议采用：

- 小程序端：Taro + React 或原生微信小程序。
- 后端：Node.js + NestJS/Fastify/Express 之一。
- 数据库：PostgreSQL 或 MySQL。
- 管理后台：React Admin 或轻量内部后台。
- 对象存储：课程封面、内容封面、分享海报、音视频素材。
- 鉴权：微信登录 + 服务端 session/JWT + RBAC。

第一阶段不接真实支付，课程成交先做“意向提交 + 人工成交录入”。

## 2. 系统边界

```mermaid
flowchart LR
  MP["微信小程序端"] --> API["后端 API"]
  ADMIN["总部运营后台"] --> API
  API --> DB["关系型数据库"]
  API --> OSS["对象存储"]
  API --> WX["微信能力"]
  API --> LOG["审计日志/监控"]
```

## 3. 微信小程序端页面结构

### 3.1 用户端页面

- `/pages/home/index`：首页
- `/pages/learning/index`：学习内容列表
- `/pages/learning/detail`：内容详情
- `/pages/events/index`：活动列表
- `/pages/events/detail`：活动详情
- `/pages/events/register`：活动报名
- `/pages/courses/index`：课程列表
- `/pages/courses/detail`：课程详情
- `/pages/courses/lead`：课程意向提交
- `/pages/my/index`：我的文商台
- `/pages/my/share-links`：我的分享
- `/pages/my/contributions`：贡献记录
- `/pages/organizer/apply`：共创官申请
- `/pages/organizer/status`：申请状态

### 3.2 运营端页面

建议第一版后台不放在小程序里，而是做 Web 管理后台。若必须在小程序内提供轻量运营能力，只保留：

- `/pages/admin/dashboard`
- `/pages/admin/events`
- `/pages/admin/checkin`
- `/pages/admin/leads`

敏感后台操作应在 Web 管理后台完成。

## 4. 后端服务边界

| 服务域 | 职责 |
|---|---|
| Auth | 微信登录、token、角色、会话 |
| User/Member | 用户资料、会员状态、会员权益 |
| Learning | 内容、学习记录、内容分享 |
| Activity | 活动发布、报名、签到、活动复盘 |
| Course | 课程展示、课程意向、人工成交 |
| Share/Attribution | 分享链接、小程序码参数、一线归因 |
| Points | 积分/贡献流水 |
| Organizer | 共创官申请、审核、试运营 |
| Admin | 后台管理接口 |
| Analytics | PMF 指标、漏斗、城市试点数据 |
| Audit | 敏感操作审计日志 |

## 5. 鉴权方案

### 5.1 登录流程

1. 小程序端调用 `wx.login` 获取 code。
2. 小程序端把 code 发给后端。
3. 后端调用微信接口换取 openid/unionid。
4. 后端创建或更新用户。
5. 后端返回 access token 和 refresh token。
6. 小程序端后续请求带 `Authorization: Bearer <token>`。

### 5.2 角色权限

角色：

- guest
- user
- member
- organizer_candidate
- city_organizer
- operator
- super_admin

原则：

- 前端只做体验层判断。
- 后端必须做最终权限判断。
- 后台接口默认需要 operator 或 super_admin。
- 城市共创官只能访问授权城市或活动范围内的数据。

## 6. 分享参数和归因机制

### 6.1 分享参数

推荐参数：

- `share_id`
- `source_member_id`
- `target_type`
- `target_id`
- `channel`
- `scene`

示例：

```text
pages/events/detail?id=evt_001&share_id=shr_001&source_member_id=mem_001
```

### 6.2 归因规则

第一版只做一线归因：

1. 用户通过分享进入时记录 `visit` 事件。
2. 用户登录或报名时绑定 first valid source。
3. 报名、签到、课程意向、人工成交继承该来源。
4. 来源有效期建议 30-90 天。
5. 运营可在审计日志下人工纠错。
6. 不做多级团队链路。

## 7. 活动报名机制

活动状态：

- draft
- pending_review
- published
- registration_open
- full
- ended
- archived

报名状态：

- submitted
- confirmed
- cancelled
- attended
- no_show

第一版必须支持：

- 活动列表和详情。
- 报名表单。
- 报名来源记录。
- 运营查看报名。
- 运营手动签到。

## 8. 签到机制

第一版：

- 运营后台手动签到。
- 记录操作人、时间、设备和备注。

后续：

- 活动签到二维码。
- 动态核销码。
- 现场工作人员扫码核销。

验收要求：

- 签到改变报名状态。
- 签到写入 attribution event。
- 签到影响贡献和 PMF 指标。

## 9. 课程意向和人工成交机制

课程意向：

- 用户提交课程意向。
- 系统记录课程、用户、活动来源、会员来源。
- 运营跟进状态流转。

人工成交：

- 运营录入成交。
- 记录成交金额、课程、来源、录入人、时间。
- 不接真实支付。
- 不自动结算。
- 不自动分账。

## 10. 积分/贡献流水机制

积分不是现金。所有积分和贡献必须有流水：

- event_type
- source_type
- source_id
- member_id
- points_delta
- contribution_score_delta
- reason
- created_by
- created_at

可计入：

- 完成学习
- 有效分享访问
- 活动报名
- 活动到场
- 课程意向
- 人工成交
- 活动协助

不可计入：

- 纯浏览
- 未核实成交
- 多级团队人数
- 未审核的收益承诺

## 11. 共创官审核机制

流程：

1. 会员提交申请。
2. 系统生成候选人数据摘要。
3. 运营初审。
4. 总部复审。
5. 通过后进入试运营期。
6. 试运营期复核。

审核依据：

- 学习记录
- 邀约记录
- 活动报名和到场
- 课程意向和人工成交服务记录
- 活动组织能力
- 合规宣传记录

## 12. 后台管理端结构

Web 后台模块：

- 工作台
- 内容管理
- 活动管理
- 报名与签到
- 课程管理
- 意向跟进
- 人工成交
- 会员管理
- 归因管理
- 积分/贡献流水
- 共创官审核
- PMF 看板
- 审计日志
- 系统配置

## 13. 当前 React H5 原型迁移边界

可复用：

- 页面信息架构
- 业务文案
- 数据模型雏形
- 部分组件风格
- 核心流程顺序

不可直接复用为上线能力：

- hash route
- localStorage
- 前端账号切换
- 前端模拟后台
- 前端归因计算
- 前端成交模拟

## 14. 当前无法完成真实上线的原因

当前环境未接入：

- 微信登录
- 微信小程序主体认证
- 真实后端
- 真实数据库
- 云存储
- 线上域名和备案
- 微信支付
- 短信或模板消息
- 法务确认后的协议

所以当前只能完成架构设计、本地 MVP 底座和上线前评审包，不能声明真实上线。

