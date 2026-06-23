-- Development seed for local PostgreSQL integration testing.
-- Do not run this in production.

INSERT INTO users (id, openid, name, phone, role, city)
VALUES
  ('00000000-0000-0000-0000-000000000001', 'dev-member-openid', '周口餐饮老板王总', '13800000001', 'member', '周口'),
  ('00000000-0000-0000-0000-000000000002', 'dev-operator-openid', '总部运营', '13800000002', 'operator', '郑州')
ON CONFLICT (id) DO UPDATE
SET name = EXCLUDED.name,
    phone = EXCLUDED.phone,
    role = EXCLUDED.role,
    city = EXCLUDED.city,
    updated_at = now();

INSERT INTO users (id, openid, name, phone, role, city)
VALUES
  ('00000000-0000-0000-0000-000000000004', 'dev-compliance-openid', 'Compliance Reviewer', '13800000004', 'compliance', 'HQ')
ON CONFLICT (id) DO UPDATE
SET name = EXCLUDED.name,
    phone = EXCLUDED.phone,
    role = EXCLUDED.role,
    city = EXCLUDED.city,
    updated_at = now();

INSERT INTO users (id, openid, name, phone, role, city)
VALUES
  ('00000000-0000-0000-0000-000000000003', 'dev-organizer-openid', 'Zhoukou Organizer', '13800000003', 'organizer', 'Zhoukou')
ON CONFLICT (id) DO UPDATE
SET name = EXCLUDED.name,
    phone = EXCLUDED.phone,
    role = EXCLUDED.role,
    city = EXCLUDED.city,
    updated_at = now();

INSERT INTO members (user_id, invite_code, level, points, login_count)
VALUES
  ('00000000-0000-0000-0000-000000000001', 'ZC-0398-ZK', '成长会员', 2860, 8)
ON CONFLICT (user_id) DO UPDATE
SET invite_code = EXCLUDED.invite_code,
    level = EXCLUDED.level,
    points = EXCLUDED.points,
    login_count = EXCLUDED.login_count,
    updated_at = now();

INSERT INTO courses (id, title, category, audiences, original_price, member_price, format, starts_at, teacher, outcomes, status, created_by)
VALUES
  (
    '10000000-0000-0000-0000-000000000001',
    '餐饮门店增长 30 天实战营',
    '获客与复购',
    ARRAY['餐饮']::industry_type[],
    3980,
    3380,
    '混合课',
    '2026-07-20',
    '文商书院经营导师组',
    ARRAY['设计一套复购卡', '搭建门店活动 SOP', '训练店长每日复盘'],
    'published',
    '00000000-0000-0000-0000-000000000002'
  )
ON CONFLICT (id) DO UPDATE
SET title = EXCLUDED.title,
    status = EXCLUDED.status,
    updated_at = now();

INSERT INTO learning_items (id, title, industries, scene, format, duration, key_takeaway, action, related_course_id, status, created_by)
VALUES
  (
    '20000000-0000-0000-0000-000000000001',
    '餐饮老板如何把一次读书会变成一次真实到店邀约',
    ARRAY['餐饮', '酒店']::industry_type[],
    '同城邀约',
    '图文',
    '12 分钟',
    '老板学习内容必须能转成一次真实邀约。',
    '写出一个本周可邀约的老板名单。',
    '10000000-0000-0000-0000-000000000001',
    'published',
    '00000000-0000-0000-0000-000000000002'
  )
ON CONFLICT (id) DO UPDATE
SET title = EXCLUDED.title,
    status = EXCLUDED.status,
    updated_at = now();

INSERT INTO activities (id, title, city, venue, starts_at, type, audiences, seats, host, status, created_by)
VALUES
  (
    '30000000-0000-0000-0000-000000000001',
    '周口餐饮酒店老板公益读书会',
    '周口',
    '淮阳区示范门店',
    '2026-07-12 14:00:00+08',
    '公益讲座',
    ARRAY['餐饮', '酒店']::industry_type[],
    30,
    '中成文商书院总部',
    'published',
    '00000000-0000-0000-0000-000000000002'
  )
ON CONFLICT (id) DO UPDATE
SET title = EXCLUDED.title,
    status = EXCLUDED.status,
    updated_at = now();
