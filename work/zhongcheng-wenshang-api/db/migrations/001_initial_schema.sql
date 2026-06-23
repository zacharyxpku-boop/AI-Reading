-- Zhongcheng Wenshang Mini Program MVP database schema
-- Target: PostgreSQL 14+
-- Status: production migration draft. Review with backend/security before execution.

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TYPE user_role AS ENUM ('guest', 'member', 'operator', 'organizer_candidate', 'organizer');
CREATE TYPE publish_status AS ENUM ('draft', 'published', 'offline');
CREATE TYPE industry_type AS ENUM ('餐饮', '酒店', '通用经营');
CREATE TYPE application_status AS ENUM ('not_applied', 'pending', 'approved', 'needs_info', 'rejected');
CREATE TYPE attribution_event_type AS ENUM ('scan', 'auth', 'registration', 'checkin', 'course_lead', 'conversion');
CREATE TYPE target_type AS ENUM ('learning', 'activity', 'course');

CREATE TABLE users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  openid text UNIQUE,
  unionid text,
  name text NOT NULL,
  phone text,
  role user_role NOT NULL DEFAULT 'guest',
  city text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  deleted_at timestamptz
);

CREATE TABLE members (
  user_id uuid PRIMARY KEY REFERENCES users(id),
  invite_code text NOT NULL UNIQUE,
  level text NOT NULL DEFAULT '成长会员',
  points integer NOT NULL DEFAULT 0 CHECK (points >= 0),
  login_count integer NOT NULL DEFAULT 0 CHECK (login_count >= 0),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE learning_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  industries industry_type[] NOT NULL,
  scene text NOT NULL,
  format text NOT NULL,
  duration text NOT NULL,
  key_takeaway text NOT NULL,
  action text NOT NULL,
  related_course_id uuid,
  status publish_status NOT NULL DEFAULT 'draft',
  created_by uuid REFERENCES users(id),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE learning_completions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id),
  learning_item_id uuid NOT NULL REFERENCES learning_items(id),
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, learning_item_id)
);

CREATE TABLE activities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  city text NOT NULL,
  venue text NOT NULL,
  starts_at timestamptz NOT NULL,
  type text NOT NULL,
  audiences industry_type[] NOT NULL,
  seats integer NOT NULL CHECK (seats > 0),
  host text NOT NULL,
  status publish_status NOT NULL DEFAULT 'draft',
  created_by uuid REFERENCES users(id),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE share_links (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_member_id uuid NOT NULL REFERENCES members(user_id),
  target_type target_type NOT NULL,
  target_id uuid NOT NULL,
  title text NOT NULL,
  source_code text NOT NULL UNIQUE,
  visits integer NOT NULL DEFAULT 0 CHECK (visits >= 0),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE registrations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  activity_id uuid NOT NULL REFERENCES activities(id),
  user_id uuid REFERENCES users(id),
  name text NOT NULL,
  phone text NOT NULL,
  industry industry_type NOT NULL,
  business_name text NOT NULL,
  city text NOT NULL,
  source_member_id uuid REFERENCES members(user_id),
  status text NOT NULL DEFAULT 'registered' CHECK (status IN ('registered', 'cancelled', 'checked_in')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE checkins (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  registration_id uuid NOT NULL UNIQUE REFERENCES registrations(id),
  activity_id uuid NOT NULL REFERENCES activities(id),
  user_id uuid REFERENCES users(id),
  source_member_id uuid REFERENCES members(user_id),
  checked_in_by uuid NOT NULL REFERENCES users(id),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE courses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  category text NOT NULL,
  audiences industry_type[] NOT NULL,
  original_price integer NOT NULL CHECK (original_price >= 0),
  member_price integer NOT NULL CHECK (member_price >= 0),
  format text NOT NULL,
  starts_at text NOT NULL,
  teacher text NOT NULL,
  outcomes text[] NOT NULL DEFAULT '{}',
  status publish_status NOT NULL DEFAULT 'draft',
  created_by uuid REFERENCES users(id),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CHECK (member_price <= original_price)
);

CREATE TABLE course_leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id uuid NOT NULL REFERENCES courses(id),
  user_id uuid REFERENCES users(id),
  name text NOT NULL,
  phone text NOT NULL,
  business_name text NOT NULL,
  source_member_id uuid REFERENCES members(user_id),
  note text NOT NULL,
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'converted', 'closed')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE conversions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id uuid NOT NULL REFERENCES courses(id),
  lead_id uuid NOT NULL UNIQUE REFERENCES course_leads(id),
  user_id uuid REFERENCES users(id),
  source_member_id uuid REFERENCES members(user_id),
  amount integer NOT NULL CHECK (amount >= 0),
  operator_id uuid NOT NULL REFERENCES users(id),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE point_ledger (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  member_id uuid NOT NULL REFERENCES members(user_id),
  points integer NOT NULL,
  reason text NOT NULL,
  source_type text NOT NULL,
  source_id uuid,
  created_by uuid REFERENCES users(id),
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK (points <> 0)
);

CREATE TABLE attribution_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  member_id uuid REFERENCES members(user_id),
  type attribution_event_type NOT NULL,
  target_type target_type NOT NULL,
  target_id uuid NOT NULL,
  source_code text,
  visitor_openid text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE organizer_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id),
  city text NOT NULL,
  status application_status NOT NULL DEFAULT 'pending',
  note text NOT NULL,
  reviewer_note text NOT NULL DEFAULT '',
  reviewed_by uuid REFERENCES users(id),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, city)
);

CREATE TABLE audit_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id uuid REFERENCES users(id),
  action text NOT NULL,
  entity_type text NOT NULL,
  entity_id uuid,
  request_id text,
  ip_hash text,
  details jsonb NOT NULL DEFAULT '{}',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_users_openid ON users(openid) WHERE openid IS NOT NULL;
CREATE INDEX idx_users_role_city ON users(role, city);
CREATE INDEX idx_learning_items_status ON learning_items(status);
CREATE INDEX idx_activities_city_starts_at ON activities(city, starts_at);
CREATE INDEX idx_share_links_source_code ON share_links(source_code);
CREATE INDEX idx_registrations_activity_status ON registrations(activity_id, status);
CREATE INDEX idx_registrations_source_member ON registrations(source_member_id);
CREATE INDEX idx_checkins_activity ON checkins(activity_id);
CREATE INDEX idx_course_leads_course_status ON course_leads(course_id, status);
CREATE INDEX idx_course_leads_source_member ON course_leads(source_member_id);
CREATE INDEX idx_conversions_source_member ON conversions(source_member_id);
CREATE INDEX idx_point_ledger_member_created_at ON point_ledger(member_id, created_at DESC);
CREATE INDEX idx_attribution_member_created_at ON attribution_events(member_id, created_at DESC);
CREATE INDEX idx_organizer_applications_city_status ON organizer_applications(city, status);
CREATE INDEX idx_audit_logs_entity ON audit_logs(entity_type, entity_id);
CREATE INDEX idx_audit_logs_actor_created_at ON audit_logs(actor_id, created_at DESC);
