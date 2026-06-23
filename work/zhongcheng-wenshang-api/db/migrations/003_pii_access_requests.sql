-- PII access request workflow.
-- This records approval evidence only; it does not grant pii:read by itself.

CREATE TABLE IF NOT EXISTS pii_access_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  requester_id uuid NOT NULL REFERENCES users(id),
  dataset text NOT NULL CHECK (dataset IN ('registrations', 'course-leads')),
  fields text[] NOT NULL CHECK (array_length(fields, 1) > 0),
  date_range jsonb NOT NULL DEFAULT '{}',
  reason text NOT NULL,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  review_note text NOT NULL DEFAULT '',
  reviewed_by uuid REFERENCES users(id),
  reviewed_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CHECK (reviewed_by IS NULL OR reviewed_by <> requester_id)
);

CREATE INDEX IF NOT EXISTS idx_pii_access_requests_status_created_at
  ON pii_access_requests(status, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_pii_access_requests_requester_created_at
  ON pii_access_requests(requester_id, created_at DESC);
