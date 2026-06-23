-- Add minimum consent evidence for MVP personal-information collection.
-- This is not a substitute for signed privacy policy/legal review.

ALTER TABLE registrations
  ADD COLUMN IF NOT EXISTS privacy_consent_at timestamptz;

ALTER TABLE course_leads
  ADD COLUMN IF NOT EXISTS privacy_consent_at timestamptz;

ALTER TABLE organizer_applications
  ADD COLUMN IF NOT EXISTS privacy_consent_at timestamptz;
