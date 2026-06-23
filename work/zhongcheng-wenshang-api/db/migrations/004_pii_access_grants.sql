-- Time-limited PII access grants.
-- Approval is scoped by requester, dataset, fields, date range, expiry, and revocation state.

ALTER TYPE user_role ADD VALUE IF NOT EXISTS 'compliance';

CREATE TABLE IF NOT EXISTS pii_access_grants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  request_id uuid NOT NULL REFERENCES pii_access_requests(id),
  grantee_id uuid NOT NULL REFERENCES users(id),
  granted_by uuid NOT NULL REFERENCES users(id),
  dataset text NOT NULL CHECK (dataset IN ('registrations', 'course-leads')),
  fields text[] NOT NULL CHECK (array_length(fields, 1) > 0),
  date_range jsonb NOT NULL DEFAULT '{}',
  reason text NOT NULL,
  expires_at timestamptz NOT NULL,
  revoked_at timestamptz,
  revoked_by uuid REFERENCES users(id),
  revoke_reason text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK (granted_by <> grantee_id),
  CHECK (revoked_by IS NULL OR revoked_by <> grantee_id),
  CHECK (expires_at > created_at)
);

CREATE INDEX IF NOT EXISTS idx_pii_access_grants_grantee_dataset_expiry
  ON pii_access_grants(grantee_id, dataset, expires_at DESC)
  WHERE revoked_at IS NULL;

CREATE INDEX IF NOT EXISTS idx_pii_access_grants_request
  ON pii_access_grants(request_id);
