# 中成文商书院小程序 API Spec

日期：2026-06-24
阶段：Phase 2 真实工程架构设计
状态：REST API 设计，不代表已实现

## 1. API 约定

Base URL：

```text
/api/v1
```

认证：

```http
Authorization: Bearer <access_token>
```

成功响应：

```json
{
  "data": {}
}
```

分页响应：

```json
{
  "data": [],
  "meta": {
    "page": 1,
    "per_page": 20,
    "total": 100
  }
}
```

错误响应：

```json
{
  "error": {
    "code": "validation_error",
    "message": "Request validation failed",
    "details": []
  }
}
```

### Implemented Trial Readiness Endpoints

These implemented endpoints are technical controls for controlled-trial handoff. They do not prove legal approval, WeChat platform approval, payment readiness, or real external pilot readiness.

#### GET `/health`

Purpose: process health and repository mode disclosure.

Expected response:

```json
{
  "ok": true,
  "service": "zhongcheng-wenshang-api",
  "repositoryMode": "postgres"
}
```

#### GET `/ready`

Purpose: strict controlled-trial backend readiness shape for remote smoke evidence.

Expected ready response:

```json
{
  "ok": true,
  "service": "zhongcheng-wenshang-api",
  "repositoryMode": "postgres",
  "nodeEnv": "production",
  "readiness": {
    "productionRuntime": true,
    "postgresRepository": true,
    "explicitHttpsCors": true,
    "devLoginDisabled": true,
    "wechatLoginConfigured": true,
    "tokenSigningConfigured": true,
    "rateLimitsConfigured": true
  }
}
```

Boundary: `/ready` returns `503` unless the deployment has production runtime, PostgreSQL repository, explicit HTTPS CORS, disabled development login, WeChat login configuration, token signing, and rate limits. It must not expose database URLs, WeChat secrets, JWT secrets, openid, unionid, session_key, or phone numbers.

## 2. Auth

### POST `/auth/wechat-login`

说明：微信登录，换取系统 token。

Body：

```json
{
  "code": "wx_login_code",
  "encryptedData": "optional",
  "iv": "optional"
}
```

返回：

```json
{
  "data": {
    "accessToken": "jwt",
    "refreshToken": "jwt",
    "user": {},
    "roles": ["member"]
  }
}
```

### POST `/auth/refresh`

### POST `/auth/logout`

### GET `/me`

返回当前用户、会员状态、角色和授权范围。

## 3. Users / Members

### GET `/users/:id`

权限：本人、总部运营、超级管理员。

### PATCH `/users/:id`

权限：本人可改基础资料，运营可改运营备注。

### GET `/members/:id`

权限：本人、运营。

### GET `/members/:id/dashboard`

说明：我的文商台。

返回：

```json
{
  "data": {
    "member": {},
    "contribution": {
      "learningCompleted": 0,
      "shareVisits": 0,
      "registrations": 0,
      "checkins": 0,
      "courseLeads": 0,
      "conversions": 0,
      "points": 0,
      "score": 0
    }
  }
}
```

## 4. Learning

### GET `/learning-items`

Query：

- `industry`
- `scene`
- `status`
- `page`
- `per_page`

### GET `/learning-items/:id`

### POST `/learning-items`

权限：总部运营。

### PATCH `/learning-items/:id`

权限：总部运营。

### POST `/learning-items/:id/complete`

权限：登录用户。

效果：

- 写入 `learning_records`
- 写入 `point_ledger`
- 写入 attribution event

## 5. Activities

### GET `/activities`

Query：

- `city`
- `status`
- `target_industry`
- `starts_after`
- `page`
- `per_page`

### GET `/activities/:id`

### POST `/activities`

权限：总部运营可直接创建；会员/共创官创建进入待审核。

### PATCH `/activities/:id`

权限：总部运营；共创官仅限草稿或授权活动。

### POST `/activities/:id/publish`

权限：总部运营。

### POST `/activities/:id/register`

Body：

```json
{
  "name": "张三",
  "phone": "13800000000",
  "industry": "restaurant",
  "companyName": "周口某餐厅",
  "shareId": "shr_001"
}
```

效果：

- 创建 registration。
- 绑定一线来源。
- 写 attribution event。

### GET `/activities/:id/registrations`

权限：总部运营；授权共创官。

### POST `/registrations/:id/checkin`

权限：总部运营；授权共创官。

效果：

- 更新 registration status。
- 创建 checkin。
- 写 point_ledger。
- 写 attribution event。

## 6. Courses / Leads / Conversions

### GET `/courses`

### GET `/courses/:id`

### POST `/courses`

权限：总部运营。

### PATCH `/courses/:id`

权限：总部运营。

### POST `/courses/:id/leads`

Body：

```json
{
  "name": "张三",
  "phone": "13800000000",
  "sourceActivityId": "evt_001",
  "shareId": "shr_001",
  "note": "想了解门店增长课"
}
```

效果：

- 创建 course_lead。
- 绑定来源。
- 写 attribution event。

### GET `/course-leads`

权限：总部运营。

Query：

- `status`
- `course_id`
- `source_member_id`
- `assigned_operator_id`

### PATCH `/course-leads/:id`

权限：总部运营。

### GET `/exports/registrations.csv`

权限：总部运营。

查询参数：

- `city`
- `status`
- `activityId`
- `from`
- `to`
- `includePii=true`

说明：

- 默认导出脱敏手机号，例如 `138****0009`。
- 只有显式传入 `includePii=true` 时才导出完整手机号。
- 响应头必须包含 `cache-control: no-store`。
- 导出审计记录 `export.registrations`，包含筛选条件、导出条数、`piiIncluded`，不记录手机号明细。

### GET `/exports/course-leads.csv`

权限：总部运营。

查询参数：

- `status`
- `courseId`
- `from`
- `to`
- `includePii=true`

说明：

- 默认导出脱敏手机号，例如 `138****0009`。
- 只有显式传入 `includePii=true` 时才导出完整手机号。
- 响应头必须包含 `cache-control: no-store`。
- 导出审计记录 `export.courseLeads`，包含筛选条件、导出条数、`piiIncluded`，不记录手机号明细。

### POST `/conversions`

说明：人工成交录入，不是支付。

权限：总部运营。

Body：

```json
{
  "courseId": "crs_001",
  "courseLeadId": "lead_001",
  "userId": "usr_001",
  "amount": 3980,
  "conversionType": "course",
  "note": "线下收款，运营确认"
}
```

效果：

- 创建 conversion。
- 写 attribution event。
- 写 point_ledger。
- 写 audit_log。

### GET `/conversions`

权限：总部运营。

## 7. Share / Attribution

### POST `/share-links`

权限：会员。

Body：

```json
{
  "targetType": "activity",
  "targetId": "evt_001",
  "channel": "wechat_group",
  "scene": "zhoukou_salon"
}
```

返回：

```json
{
  "data": {
    "id": "shr_001",
    "path": "/pages/events/detail?id=evt_001&share_id=shr_001",
    "sourceMemberId": "mem_001"
  }
}
```

### GET `/members/:id/share-links`

权限：本人、运营。

### POST `/attribution-events`

说明：记录 visit/auth/register/checkin/course_lead/conversion。

注意：客户端只能提交低风险事件，关键业务事件必须由服务端业务动作产生。

### GET `/attribution/members`

权限：总部运营。

### GET `/attribution/share-links/:id/funnel`

权限：分享所有者、运营。

## 8. Points

### GET `/members/:id/point-ledger`

权限：本人、运营。

### POST `/point-ledger/manual-adjust`

权限：超级管理员。

说明：人工调整必须写审计日志。

## 9. Organizer Applications

### POST `/organizer-applications`

权限：会员。

### GET `/organizer-applications`

权限：总部运营。

Query：

- `status`
- `city`

### GET `/organizer-applications/:id`

### PATCH `/organizer-applications/:id`

权限：申请人补资料，运营改审核字段。

### POST `/organizer-applications/:id/review`

权限：总部运营。

Body：

```json
{
  "decision": "approved",
  "note": "通过试运营",
  "trialEndsAt": "2026-09-30T23:59:59+08:00"
}
```

## 10. Admin / Analytics

### GET `/admin/dashboard`

权限：总部运营。

### GET `/analytics/pmf`

Query：

- `city`
- `range`

返回：

- 登录率
- 学习完成率
- 分享访问
- 活动报名
- 到场率
- 课程意向
- 人工成交
- 人均有效邀请
- 共创官候选人数

### GET `/audit-logs`

权限：超级管理员。

## 11. 状态码

- 200：读取或更新成功
- 201：创建成功
- 204：删除或无返回成功
- 400：请求格式错误
- 401：未登录
- 403：无权限
- 404：资源不存在
- 409：状态冲突或重复提交
- 422：业务校验失败
- 429：请求过于频繁
- 500：服务端错误

## 12. 关键安全要求

- 所有后台接口必须鉴权。
- 角色由后端判断。
- 关键事件由服务端产生。
- 归因和成交不可由客户端直接决定。
- 所有表单做服务端校验。
- 手机号、成交金额、审核记录属于敏感数据。
- 错误响应不能暴露内部 SQL、堆栈或密钥。
## 13. Privacy Consent Addendum

The following endpoints collect phone numbers, business names, course-interest details, or organizer-application details. The backend requires:

```json
{
  "privacyConsent": true
}
```

Covered endpoints:

- `POST /activities/:id/registrations`
- `POST /courses/:id/leads`
- `POST /organizer-applications`

If `privacyConsent` is not `true`, the backend returns `400` with `Privacy consent is required`.

Consent evidence fields:

- `registrations.privacy_consent_at`
- `course_leads.privacy_consent_at`
- `organizer_applications.privacy_consent_at`

This is an MVP consent-record mechanism only. It does not replace formal privacy policy, user agreement, organizer agreement, or legal sign-off.

## 14. PII Access Grant Addendum

Full-phone export remains masked by default. A caller must explicitly request `includePii=true` and must also hold an approved, active, time-limited PII access grant covering the requested dataset, field list, and date range.

The API now records PII access requests, independent reviews, scoped grants, export audit metadata, and revocations. This is still an MVP governance implementation only; production use still requires legal/privacy sign-off, real operator SOP, backup/restore evidence, incident response, and data-protection evidence.

### POST `/pii-access-requests`

Permission: `pii:request`

Body:

```json
{
  "dataset": "registrations",
  "fields": ["phone"],
  "dateRange": {
    "from": "2026-07-01",
    "to": "2026-07-31"
  },
  "reason": "Call checked-in owners for one approved offline event."
}
```

Allowed `dataset` values:

- `registrations`
- `course-leads`

The endpoint creates a pending request and writes `piiAccess.request` to audit logs. It does not unlock full-phone export by itself.

### GET `/pii-access-requests`

Permission: `pii:review`

Returns PII access request records for operator review.

### POST `/pii-access-requests/:requestId/review`

Permission: `pii:review`

Body:

```json
{
  "status": "approved",
  "expiresAt": "2026-08-01T00:00:00+08:00",
  "reviewNote": "Approved for one bounded offline event follow-up window."
}
```

Allowed `status` values:

- `approved`
- `rejected`

Self-review is blocked. A review writes `piiAccess.review` to audit logs. When `status=approved`, `expiresAt` is required and the API creates a scoped grant copied from the original request:

```json
{
  "grant": {
    "dataset": "registrations",
    "fields": ["phone"],
    "dateRange": {
      "from": "2026-07-01",
      "to": "2026-07-31"
    },
    "expiresAt": "2026-08-01T00:00:00+08:00",
    "revokedAt": null
  }
}
```

### POST `/pii-access-grants/:grantId/revoke`

Permission: `pii:review`

Body:

```json
{
  "reason": "Access window closed or no longer needed."
}
```

Revocation writes `piiAccess.revoke` to audit logs and prevents later `includePii=true` exports from using the grant.

## 15. Data Rights Request Addendum

The implemented MVP now includes a manual data-rights request workflow for deletion, correction, withdrawal, and export-question handling. This is an operational tracking workflow only. It does not automatically delete records, correct source tables, notify users, or prove legal fulfillment without approved data-protection evidence and legal/privacy sign-off.

### POST `/data-rights-requests`

Permission: `dataRights:request`

Body:

```json
{
  "requestType": "correction",
  "subjectName": "Trial Owner",
  "subjectPhone": "13800000009",
  "targetDataset": "registrations",
  "targetRecordId": "reg_001",
  "requestedChange": "Correct business name spelling after verified owner request.",
  "verificationNote": "Phone callback verified by operator; no raw recording stored."
}
```

Allowed `requestType` values:

- `deletion`
- `correction`
- `withdrawal`
- `export_question`

The endpoint creates a pending request and writes `dataRights.request` to audit logs. Audit details must not include raw phone numbers.

### GET `/data-rights-requests`

Permission: `dataRights:review`

Returns recorded data-rights requests for operator/compliance review. Member self-service is not enabled in this MVP; the operator records verified requests.

### POST `/data-rights-requests/:requestId/review`

Permission: `dataRights:review`

Body:

```json
{
  "status": "completed",
  "resolutionNote": "Manual correction completed in source system; audit retained."
}
```

Allowed `status` values:

- `in_review`
- `completed`
- `rejected`

Self-review is blocked. A review writes `dataRights.review` to audit logs and returns a warning that this records manual handling only. Production use still requires a reviewed owner notification process, retention policy, deletion/correction SOP, incident process, and legal/privacy approval.
