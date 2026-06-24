-- Tracks deletion/correction/withdrawal requests for trial data operations.
-- This is an operational workflow record, not automated legal fulfillment.

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'data_rights_request_type') THEN
    CREATE TYPE data_rights_request_type AS ENUM ('deletion', 'correction', 'withdrawal', 'export_question');
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'data_rights_request_status') THEN
    CREATE TYPE data_rights_request_status AS ENUM ('pending', 'in_review', 'completed', 'rejected');
  END IF;
END $$;

CREATE TABLE IF NOT EXISTS data_rights_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  requester_id text NOT NULL REFERENCES users(id),
  request_type data_rights_request_type NOT NULL,
  subject_name text NOT NULL,
  subject_phone text,
  target_dataset text NOT NULL,
  target_record_id text,
  requested_change text NOT NULL,
  verification_note text NOT NULL,
  status data_rights_request_status NOT NULL DEFAULT 'pending',
  resolution_note text NOT NULL DEFAULT '',
  handled_by text REFERENCES users(id),
  handled_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CHECK (requester_id <> handled_by)
);

CREATE INDEX IF NOT EXISTS idx_data_rights_requests_status_created_at
  ON data_rights_requests(status, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_data_rights_requests_requester_created_at
  ON data_rights_requests(requester_id, created_at DESC);
