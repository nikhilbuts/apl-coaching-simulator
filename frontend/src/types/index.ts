// Re-export all types from backend for frontend use
export type FieldZone =
  | 'fine-leg' | 'square-leg' | 'mid-wicket' | 'mid-on' | 'mid-off'
  | 'cover' | 'point' | 'third-man' | 'slip' | 'gully'
  | 'deep-fine-leg' | 'deep-square-leg' | 'long-on' | 'long-off'
  | 'deep-cover' | 'deep-point' | 'deep-third-man';

export interface Player {
  id: string;
  name: string;
  role: 'batsman' | 'bowler' | 'allrounder' | 'wicketkeeper';
  team: string;
  stats: {
    battingAvg?: number;
    strikeRate?: number;
    bowlingEconomy?: number;
    bowlingAvg?: number;
    wickets?: number;
    weakZones?: FieldZone[];
    strongZones?: FieldZone[];
  };
}

export interface FieldPosition {
  zone: FieldZone;
  playerId: string;
}

export interface FieldPlacement {
  positions: FieldPosition[];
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
  submittedAt: number;
}

export interface CaptainDecision {
  matchId: string;
  overId: number;
  fieldPlacement: FieldPlacement;
  bowlerSelection: BowlerSelection;
  rationale?: string;
}

export interface TacticalScore {
  userId: string;
  overId: number;
  bowlerMatchupScore: number;
  fieldPlacementScore: number;
  pressureReadScore: number;
  economyDefenseScore: number;
  captainMatchBonus: number;
  total: number;
  breakdown: string[];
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
  ball: number;
  runs: number;
  isWicket: boolean;
  isWide: boolean;
  isNoBall: boolean;
  bowler: string;
  batsman: string;
  fieldZoneHit?: FieldZone;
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

export interface OverState {
  overId: number;
  phase: InningsPhase;
  balls: BallEvent[];
  totalRuns: number;
  wickets: number;
  bowler: string;
  isComplete: boolean;
}

// Field zone coordinates on the SVG pitch (percentage-based)
export const FIELD_ZONE_COORDS: Record<FieldZone, { x: number; y: number }> = {
  'slip':           { x: 62, y: 38 },
  'gully':          { x: 68, y: 44 },
  'point':          { x: 72, y: 52 },
  'cover':          { x: 68, y: 60 },
  'mid-off':        { x: 55, y: 70 },
  'mid-on':         { x: 45, y: 70 },
  'mid-wicket':     { x: 32, y: 60 },
  'square-leg':     { x: 28, y: 52 },
  'fine-leg':       { x: 32, y: 38 },
  'third-man':      { x: 60, y: 28 },
  'deep-fine-leg':  { x: 25, y: 22 },
  'deep-square-leg':{ x: 18, y: 50 },
  'long-on':        { x: 40, y: 88 },
  'long-off':       { x: 60, y: 88 },
  'deep-cover':     { x: 78, y: 65 },
  'deep-point':     { x: 82, y: 50 },
  'deep-third-man': { x: 75, y: 20 },
};
