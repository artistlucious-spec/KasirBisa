CREATE TABLE IF NOT EXISTS smart_insight_daily_suggestions (
  business_id TEXT NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  cycle_key TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('generating', 'ready', 'failed')),
  claim_token TEXT,
  action TEXT,
  reason TEXT,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (business_id, cycle_key),
  CHECK (status != 'ready' OR action IS NOT NULL)
);
