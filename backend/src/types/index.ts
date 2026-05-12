// ─────────────────────────────────────────────
// APL Coaching Simulator — Shared Types
// ─────────────────────────────────────────────

export interface Player {
  id: string;
  name: string;
  role: 'batsman' | 'bowler' | 'allrounder' | 'wicketkeeper';
  team: string;
  stats: PlayerStats;
}

export interface PlayerStats {
  battingAvg?: number;
  strikeRate?: number;
  bowlingEconomy?: number;
  bowlingAvg?: number;
  wickets?: number;
  weakZones?: FieldZone[]; // zones where batsman scores less
  strongZones?: FieldZone[]; // zones where batsman scores more
}

export type FieldZone =
  | 'fine-leg' | 'square-leg' | 'mid-wicket' | 'mid-on' | 'mid-off'
  | 'cover' | 'point' | 'third-man' | 'slip' | 'gully'
  | 'deep-fine-leg' | 'deep-square-leg' | 'long-on' | 'long-off'
  | 'deep-cover' | 'deep-point' | 'deep-third-man';

export interface FieldPlacement {
  positions: { zone: FieldZone; playerId: string }[];
}

export interface BowlerSelection {
  playerId: string;
  playerName: string;
}

export interface UserDecision {
  userId: string;
  matchId: string;
  overId: number;
  fieldPlacement: FieldPlacement;
  bowlerSelection: BowlerSelection;
  submittedAt: number; // timestamp ms
}

export interface CaptainDecision {
  matchId: string;
  overId: number;
  fieldPlacement: FieldPlacement;
  bowlerSelection: BowlerSelection;
  rationale?: string; // Optional explanation
}

export interface TacticalScore {
  userId: string;
  overId: number;
  bowlerMatchupScore: number;   // 0-30
  fieldPlacementScore: number;  // 0-25
  pressureReadScore: number;    // 0-20
  economyDefenseScore: number;  // 0-15
  captainMatchBonus: number;    // 0-10
  total: number;                // 0-100
  breakdown: string[];          // Human-readable explanation
}

export interface UserScore {
  userId: string;
  name: string;
  totalScore: number;
  overScores: TacticalScore[];
  rank: number;
  avatar?: string;
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  name: string;
  totalScore: number;
  lastOverScore: number;
  trend: 'up' | 'down' | 'same';
}

export type InningsPhase = 'powerplay' | 'middle' | 'death';

export interface BallEvent {
  ball: number; // 1-6
  runs: number;
  isWicket: boolean;
  isWide: boolean;
  isNoBall: boolean;
  bowler: string;
  batsman: string;
  fieldZoneHit?: FieldZone;
}

export interface OverState {
  overId: number;
  phase: InningsPhase;
  balls: BallEvent[];
  totalRuns: number;
  wickets: number;
  bowler: string;
  isComplete: boolean;
}

export interface MatchState {
  matchId: string;
  team1: string;
  team2: string;
  battingTeam: string;
  bowlingTeam: string;
  currentOver: number;
  totalOvers: number;
  score: number;
  wickets: number;
  runRate: number;
  requiredRunRate?: number;
  target?: number;
  innings: 1 | 2;
  phase: InningsPhase;
  currentBatsmen: { striker: Player; nonStriker: Player };
  availableBowlers: Player[];
  overHistory: OverState[];
  decisionWindowOpen: boolean;
  decisionWindowSecondsLeft: number;
  captainDecision?: CaptainDecision;
  status: 'waiting' | 'live' | 'decision_window' | 'reveal' | 'completed';
}

export interface SocketEvents {
  // Client → Server
  join_match: { userId: string; name: string; matchId: string };
  submit_decision: { userId: string; matchId: string; decision: UserDecision };
  request_leaderboard: { matchId: string };

  // Server → Client
  match_state: MatchState;
  over_starting: { overId: number; battingTeam: string; bowlingTeam: string; phase: InningsPhase };
  decision_window_open: { overId: number; secondsLeft: number; currentBatsmen: { striker: Player; nonStriker: Player }; availableBowlers: Player[] };
  decision_window_closed: { overId: number };
  captain_decision: CaptainDecision;
  score_update: TacticalScore;
  leaderboard_update: LeaderboardEntry[];
  user_joined: { userId: string; name: string; totalUsers: number };
  error: { message: string };
}
