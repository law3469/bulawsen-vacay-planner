-- Cloudflare D1 schema for A BuLawSen Kinda Vacay Planner
CREATE TABLE IF NOT EXISTS app_state (
  id TEXT PRIMARY KEY,
  state_json TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
