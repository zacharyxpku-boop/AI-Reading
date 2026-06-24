# 中成文商书院小程序数据库 Schema

日期：2026-06-24
阶段：Phase 2 真实工程架构设计
状态：逻辑 schema，待技术团队落库

## 1. 设计原则

- 所有核心业务事实必须服务端入库。
- localStorage 只能作为 mock repository。
- 所有敏感状态变化必须有审计日志。
- 归因只做一线来源。
- 成交先做人工成交记录，不等同支付订单。
- 积分和贡献必须通过流水产生，不能直接改总值。

## 2. 核心表

### users

| 字段 | 类型 | 说明 |
|---|---|---|
| id | uuid | 用户 ID |
| openid | varchar | 微信 openid |
| unionid | varchar nullable | 微信 unionid |
| phone | varchar nullable | 手机号 |
| nickname | varchar nullable | 昵称 |
| avatar_url | text nullable | 头像 |
| industry | enum | restaurant/hotel/other |
| city | varchar nullable | 城市 |
| status | enum | active/disabled |
| created_at | timestamptz | 创建时间 |
| updated_at | timestamptz | 更新时间 |

索引：

- unique(openid)
- index(phone)
- index(city, industry)

### members

| 字段 | 类型 | 说明 |
|---|---|---|
| id | uuid | 会员 ID |
| user_id | uuid | 关联用户 |
| member_no | varchar | 会员编号 |
| level | enum | standard/vip/course_student |
| status | enum | active/expired/suspended |
| started_at | timestamptz | 生效时间 |
| expired_at | timestamptz nullable | 过期时间 |
| source | enum | manual/import/purchase/trial |
| created_at | timestamptz | 创建时间 |
| updated_at | timestamptz | 更新时间 |

索引：

- unique(user_id)
- unique(member_no)
- index(status, expired_at)

### roles

| 字段 | 类型 | 说明 |
|---|---|---|
| id | uuid | 角色 ID |
| code | varchar | guest/user/member/operator/super_admin 等 |
| name | varchar | 角色名 |

### user_roles

| 字段 | 类型 | 说明 |
|---|---|---|
| user_id | uuid | 用户 ID |
| role_id | uuid | 角色 ID |
| scope_type | enum nullable | global/city/activity |
| scope_id | uuid nullable | 授权范围 |
| created_at | timestamptz | 创建时间 |

## 3. 内容学习

### learning_items

| 字段 | 类型 | 说明 |
|---|---|---|
| id | uuid | 内容 ID |
| title | varchar | 标题 |
| cover_url | text nullable | 封面 |
| industry | enum | restaurant/hotel/general |
| scene | varchar | 获客/团队/成本/品牌等 |
| format | enum | article/audio/video/card |
| duration_minutes | int nullable | 时长 |
| summary | text | 摘要 |
| key_takeaways | jsonb | 关键收获 |
| related_course_id | uuid nullable | 关联课程 |
| status | enum | draft/published/archived |
| created_by | uuid | 创建人 |
| created_at | timestamptz | 创建时间 |
| updated_at | timestamptz | 更新时间 |

### learning_records

| 字段 | 类型 | 说明 |
|---|---|---|
| id | uuid | 记录 ID |
| user_id | uuid | 用户 |
| learning_item_id | uuid | 内容 |
| status | enum | started/completed |
| completed_at | timestamptz nullable | 完成时间 |
| source_share_id | uuid nullable | 来源分享 |
| created_at | timestamptz | 创建时间 |

唯一约束：

- unique(user_id, learning_item_id)

## 4. 活动

### activities

| 字段 | 类型 | 说明 |
|---|---|---|
| id | uuid | 活动 ID |
| title | varchar | 活动名 |
| city | varchar | 城市 |
| district | varchar nullable | 区县 |
| address | text | 地址 |
| starts_at | timestamptz | 开始时间 |
| ends_at | timestamptz | 结束时间 |
| capacity | int | 名额 |
| type | enum | public_salon/reading/visit/course_intro/private_board |
| target_industry | enum | restaurant/hotel/general |
| host_type | enum | headquarters/member/city_organizer |
| host_user_id | uuid nullable | 主办人 |
| status | enum | draft/pending_review/published/ended/archived |
| created_by | uuid | 创建人 |
| created_at | timestamptz | 创建时间 |
| updated_at | timestamptz | 更新时间 |

### registrations

| 字段 | 类型 | 说明 |
|---|---|---|
| id | uuid | 报名 ID |
| activity_id | uuid | 活动 |
| user_id | uuid nullable | 用户 |
| name | varchar | 姓名 |
| phone | varchar | 手机 |
| company_name | varchar nullable | 门店/酒店 |
| industry | enum | restaurant/hotel/other |
| status | enum | submitted/confirmed/cancelled/attended/no_show |
| source_member_id | uuid nullable | 一线来源会员 |
| source_share_id | uuid nullable | 来源分享 |
| created_at | timestamptz | 创建时间 |
| updated_at | timestamptz | 更新时间 |

索引：

- index(activity_id, status)
- index(phone)
- index(source_member_id)

### checkins

| 字段 | 类型 | 说明 |
|---|---|---|
| id | uuid | 签到 ID |
| registration_id | uuid | 报名 |
| activity_id | uuid | 活动 |
| user_id | uuid nullable | 用户 |
| checked_in_by | uuid | 操作人 |
| checked_in_at | timestamptz | 签到时间 |
| method | enum | manual/qr |
| note | text nullable | 备注 |

唯一约束：

- unique(registration_id)

## 5. 课程与成交

### courses

| 字段 | 类型 | 说明 |
|---|---|---|
| id | uuid | 课程 ID |
| title | varchar | 课程名 |
| category | varchar | 分类 |
| target_industry | enum | restaurant/hotel/general |
| original_price | decimal nullable | 原价 |
| member_price | decimal nullable | 会员价 |
| description | text | 描述 |
| teacher_name | varchar nullable | 讲师 |
| status | enum | draft/published/archived |
| created_at | timestamptz | 创建时间 |
| updated_at | timestamptz | 更新时间 |

### course_leads

| 字段 | 类型 | 说明 |
|---|---|---|
| id | uuid | 意向 ID |
| course_id | uuid | 课程 |
| user_id | uuid nullable | 用户 |
| name | varchar | 姓名 |
| phone | varchar | 手机 |
| source_member_id | uuid nullable | 一线来源 |
| source_share_id | uuid nullable | 分享 |
| source_activity_id | uuid nullable | 活动 |
| status | enum | pending/contacted/interested/not_interested/converted/dropped |
| assigned_operator_id | uuid nullable | 跟进人 |
| created_at | timestamptz | 创建时间 |
| updated_at | timestamptz | 更新时间 |

### conversions

| 字段 | 类型 | 说明 |
|---|---|---|
| id | uuid | 成交 ID |
| course_id | uuid nullable | 课程 |
| course_lead_id | uuid nullable | 意向 |
| user_id | uuid nullable | 用户 |
| amount | decimal | 成交金额 |
| conversion_type | enum | course/member/offline_service |
| source_member_id | uuid nullable | 一线来源 |
| source_share_id | uuid nullable | 分享 |
| source_activity_id | uuid nullable | 活动 |
| recorded_by | uuid | 录入人 |
| recorded_at | timestamptz | 录入时间 |
| note | text nullable | 备注 |

说明：

- conversions 是人工成交，不是支付订单。
- 接微信支付前需新增 orders/payments/refunds 表。

## 6. 分享与归因

### share_links

| 字段 | 类型 | 说明 |
|---|---|---|
| id | uuid | 分享 ID |
| source_member_id | uuid | 来源会员 |
| target_type | enum | learning/activity/course/invite |
| target_id | uuid nullable | 目标对象 |
| channel | varchar nullable | 渠道 |
| scene | varchar nullable | 场景 |
| path | text | 小程序路径 |
| status | enum | active/disabled |
| created_at | timestamptz | 创建时间 |

### attribution_events

| 字段 | 类型 | 说明 |
|---|---|---|
| id | uuid | 事件 ID |
| event_type | enum | visit/auth/register/checkin/course_lead/conversion |
| user_id | uuid nullable | 用户 |
| anonymous_id | varchar nullable | 匿名访客 |
| source_member_id | uuid nullable | 来源会员 |
| share_link_id | uuid nullable | 分享 |
| target_type | varchar nullable | 目标类型 |
| target_id | uuid nullable | 目标 ID |
| metadata | jsonb | 额外信息 |
| created_at | timestamptz | 创建时间 |

索引：

- index(source_member_id, created_at)
- index(share_link_id, event_type)
- index(user_id, created_at)

## 7. 积分与贡献

### point_ledger

| 字段 | 类型 | 说明 |
|---|---|---|
| id | uuid | 流水 ID |
| member_id | uuid | 会员 |
| event_type | enum | learning_completed/share_visit/activity_registration/checkin/course_lead/conversion/activity_assist/manual_adjust |
| source_type | varchar | 来源对象类型 |
| source_id | uuid | 来源对象 |
| points_delta | int | 积分变化 |
| contribution_score_delta | int | 贡献值变化 |
| reason | text | 原因 |
| created_by | uuid nullable | 创建人 |
| created_at | timestamptz | 创建时间 |

## 8. 共创官

### organizer_applications

| 字段 | 类型 | 说明 |
|---|---|---|
| id | uuid | 申请 ID |
| user_id | uuid | 用户 |
| member_id | uuid | 会员 |
| city | varchar | 申请城市 |
| resources_description | text | 资源说明 |
| operation_experience | text | 活动经验 |
| service_commitment | text | 服务承诺 |
| status | enum | submitted/needs_info/approved/rejected/trial/expired |
| reviewed_by | uuid nullable | 审核人 |
| reviewed_at | timestamptz nullable | 审核时间 |
| review_note | text nullable | 审核备注 |
| created_at | timestamptz | 创建时间 |
| updated_at | timestamptz | 更新时间 |

## 9. 审计日志

### audit_logs

| 字段 | 类型 | 说明 |
|---|---|---|
| id | uuid | 日志 ID |
| actor_user_id | uuid nullable | 操作人 |
| actor_role | varchar | 操作角色 |
| action | varchar | 操作 |
| object_type | varchar | 对象类型 |
| object_id | uuid nullable | 对象 ID |
| before_value | jsonb nullable | 操作前 |
| after_value | jsonb nullable | 操作后 |
| ip | varchar nullable | IP |
| user_agent | text nullable | 设备信息 |
| created_at | timestamptz | 创建时间 |

## 10. PMF 统计视图

建议用数据库视图或定时聚合表：

- `daily_city_metrics`
- `member_contribution_summary`
- `activity_funnel_summary`
- `share_link_funnel_summary`
- `course_lead_conversion_summary`

## 11. Privacy Governance Tables Addendum

The implemented PostgreSQL migration set now includes privacy governance tables beyond the original logical schema. These tables are required for controlled-trial handoff, but they do not prove legal/privacy approval or real data-protection evidence.

### pii_access_requests

Purpose: record operator requests for temporary unmasked PII export access.

| Field | Type | Notes |
|---|---|---|
| id | uuid | Request ID |
| requester_id | text | Operator requesting access |
| dataset | pii_dataset | `registrations` or `course-leads` |
| fields | text[] | Currently used for `phone` |
| date_range_from | timestamptz | Required lower bound |
| date_range_to | timestamptz | Required upper bound |
| reason | text | Operational reason |
| status | pii_access_request_status | `pending`, `approved`, `rejected` |
| reviewed_by | text nullable | Separate reviewer |
| reviewed_at | timestamptz nullable | Review time |
| review_note | text | Review evidence |
| created_at | timestamptz | Creation time |
| updated_at | timestamptz | Update time |

Constraint: `CHECK (reviewed_by IS NULL OR reviewed_by <> requester_id)`.

### pii_access_grants

Purpose: store approved, scoped, time-limited grants for unmasked export.

| Field | Type | Notes |
|---|---|---|
| id | uuid | Grant ID |
| request_id | uuid | Source PII request |
| grantee_id | text | Operator receiving access |
| dataset | pii_dataset | Dataset scope |
| fields | text[] | Field scope |
| date_range_from | timestamptz | Data scope lower bound |
| date_range_to | timestamptz | Data scope upper bound |
| expires_at | timestamptz | Required expiry |
| revoked_at | timestamptz nullable | Revocation time |
| revoked_by | text nullable | Reviewer revoking access |
| revoke_reason | text | Revocation evidence |
| created_at | timestamptz | Creation time |

### data_rights_requests

Purpose: record manual deletion, correction, withdrawal, and export-question handling. This table tracks review and manual handling evidence only; it does not automatically delete or correct source records.

| Field | Type | Notes |
|---|---|---|
| id | uuid | Request ID |
| requester_id | text | Operator recording the verified request |
| request_type | data_rights_request_type | `deletion`, `correction`, `withdrawal`, `export_question` |
| subject_name | text | Data subject name |
| subject_phone | text nullable | Optional phone; avoid copying into audit details |
| target_dataset | text | Source dataset or table |
| target_record_id | text nullable | Source record ID when known |
| requested_change | text | Requested deletion/correction/withdrawal detail |
| verification_note | text | Identity verification evidence without raw recordings |
| status | data_rights_request_status | `pending`, `in_review`, `completed`, `rejected` |
| resolution_note | text | Manual handling outcome |
| handled_by | text nullable | Separate reviewer/handler |
| handled_at | timestamptz nullable | Handling time |
| created_at | timestamptz | Creation time |
| updated_at | timestamptz | Update time |

Constraint: `CHECK (requester_id <> handled_by)`.

Indexes:

- `idx_data_rights_requests_status_created_at`
- `idx_data_rights_requests_requester_created_at`

这些表从真实事件和业务表计算，不允许用 mock 数据判断 PMF。
