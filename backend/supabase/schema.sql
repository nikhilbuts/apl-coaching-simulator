-- ─────────────────────────────────────────────
-- APL Coaching Simulator — Supabase Schema
-- Run this in your Supabase SQL editor
-- ─────────────────────────────────────────────

-- Users / Participants
CREATE TABLE IF NOT EXISTS apl_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  match_id TEXT NOT NULL,
  total_score INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- User Decisions per over
CREATE TABLE IF NOT EXISTS apl_decisions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT NOT NULL REFERENCES apl_users(user_id),
  match_id TEXT NOT NULL,
  over_id INTEGER NOT NULL,
  field_placement JSONB NOT NULL,
  bowler_selection JSONB NOT NULL,
  submitted_at BIGINT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tactical Scores per over
CREATE TABLE IF NOT EXISTS apl_scores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT NOT NULL REFERENCES apl_users(user_id),
  match_id TEXT NOT NULL,
  over_id INTEGER NOT NULL,
  bowler_matchup_score INTEGER NOT NULL,
  field_placement_score INTEGER NOT NULL,
  pressure_read_score INTEGER NOT NULL,
  economy_defense_score INTEGER NOT NULL,
  captain_match_bonus INTEGER NOT NULL,
  total INTEGER NOT NULL,
  breakdown JSONB NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Leaderboard view
CREATE OR REPLACE VIEW apl_leaderboard AS
SELECT
  u.user_id,
  u.name,
  u.match_id,
  COALESCE(SUM(s.total), 0) AS total_score,
  COUNT(s.id) AS overs_decided,
  RANK() OVER (ORDER BY COALESCE(SUM(s.total), 0) DESC) AS rank
FROM apl_users u
LEFT JOIN apl_scores s ON u.user_id = s.user_id
GROUP BY u.user_id, u.name, u.match_id
ORDER BY total_score DESC;

-- Enable Realtime on leaderboard scores
ALTER TABLE apl_scores REPLICA IDENTITY FULL;
ALTER PUBLICATION supabase_realtime ADD TABLE apl_scores;

-- Indexes
CREATE INDEX IF NOT EXISTS idx_decisions_user_over ON apl_decisions(user_id, over_id);
CREATE INDEX IF NOT EXISTS idx_scores_user ON apl_scores(user_id);
CREATE INDEX IF NOT EXISTS idx_scores_match ON apl_scores(match_id);

-- RLS Policies (enable RLS then apply)
ALTER TABLE apl_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE apl_decisions ENABLE ROW LEVEL SECURITY;
ALTER TABLE apl_scores ENABLE ROW LEVEL SECURITY;

-- Allow service role full access
CREATE POLICY "service_role_all" ON apl_users FOR ALL USING (true);
CREATE POLICY "service_role_all" ON apl_decisions FOR ALL USING (true);
CREATE POLICY "service_role_all" ON apl_scores FOR ALL USING (true);
