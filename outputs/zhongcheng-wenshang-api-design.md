# 中成文商书院后端 API 设计

日期：2026-06-24

## Auth

- `POST /auth/wechat-login`：微信登录，入参 code、encryptedData、iv，返回 token、user、member。
- `POST /auth/test-login`：测试环境账号切换。
- `GET /me`：当前用户、角色、城市、会员信息。

## Users / Members

- `GET /users/:id`
- `PATCH /users/:id`
- `GET /members/:id`
- `GET /members/:id/dashboard`：来源码、访问、报名、签到、意向、成交、积分、贡献记录。

## Learning

- `GET /learning-items`
- `GET /learning-items/:id`
- `POST /learning-items`
- `PATCH /learning-items/:id`
- `PATCH /learning-items/:id/status`
- `POST /learning-items/:id/complete`：标记学习完成并写入积分。

## Activities

- `GET /activities?city=周口&status=published`
- `GET /activities/:id`
- `POST /activities`
- `PATCH /activities/:id`
- `PATCH /activities/:id/status`
- `POST /activities/:id/register`
- `GET /activities/:id/registrations`
- `POST /registrations/:id/checkin`

## Courses

- `GET /courses`
- `GET /courses/:id`
- `POST /courses`
- `PATCH /courses/:id`
- `PATCH /courses/:id/status`
- `POST /courses/:id/leads`
- `GET /course-leads`

## Conversions

- `POST /conversions`：人工成交录入，绑定 courseId、leadId、sourceMemberId、amount。
- `GET /conversions`

## Share / Attribution

- `POST /share-links`：生成分享链接或小程序码参数。
- `GET /members/:id/share-links`
- `POST /attribution-events`：记录 scan、auth、registration、checkin、course_lead、conversion。
- `GET /attribution/members`
- `GET /attribution/share-links/:id/funnel`

## Points

- `GET /members/:id/point-ledger`
- `POST /point-ledger`：服务端写入积分流水。

## Organizer Applications

- `GET /organizer-applications`
- `POST /organizer-applications`
- `PATCH /organizer-applications/:id`
- `PATCH /organizer-applications/:id/review`：approved、needs_info、rejected，并保留审核备注。

## PMF

- `GET /analytics/pmf?city=周口&range=30d`
- 返回登录率、学习完成率、报名数、到场率、分享访问、邀请报名转化、意向、成交、人均有效邀请、候选人数、达标判断。
