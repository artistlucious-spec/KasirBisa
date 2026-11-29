CREATE TABLE IF NOT EXISTS smart_insight_usage (
  business_id TEXT NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  month TEXT NOT NULL,
  provider_requests INTEGER NOT NULL DEFAULT 0 CHECK (provider_requests >= 0),
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (business_id, month)
);
