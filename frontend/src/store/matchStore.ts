import { create } from 'zustand';
import {
  MatchState, TacticalScore, LeaderboardEntry,
  CaptainDecision, BallEvent, FieldPlacement,
  BowlerSelection
} from '@/types';

interface UserInfo {
  userId: string;
  name: string;
}

interface DecisionDraft {
  fieldPlacement: FieldPlacement;
  bowlerSelection: BowlerSelection | null;
  isSubmitted: boolean;
}

interface MatchStore {
  // User
  user: UserInfo | null;
  setUser: (user: UserInfo) => void;

  // Match
  matchState: MatchState | null;
  setMatchState: (state: MatchState) => void;
  updateMatchState: (partial: Partial<MatchState>) => void;

  // Decision draft
  decision: DecisionDraft;
  setFieldPlacement: (placement: FieldPlacement) => void;
  setBowlerSelection: (bowler: BowlerSelection) => void;
  submitDecision: () => void;
  resetDecision: () => void;

  // Score
  latestScore: TacticalScore | null;
  setLatestScore: (score: TacticalScore) => void;
  scoreHistory: TacticalScore[];

  // Captain's reveal
  captainDecision: CaptainDecision | null;
  setCaptainDecision: (d: CaptainDecision) => void;

  // Leaderboard
  leaderboard: LeaderboardEntry[];
  setLeaderboard: (entries: LeaderboardEntry[]) => void;

  // Live feed
  ballFeed: BallEvent[];
  addBallEvent: (ball: BallEvent) => void;

  // Timer
  decisionSecondsLeft: number;
  setDecisionSecondsLeft: (n: number) => void;

  // UI state
  activeTab: 'field' | 'bowler' | 'leaderboard';
  setActiveTab: (tab: 'field' | 'bowler' | 'leaderboard') => void;
  showScoreReveal: boolean;
  setShowScoreReveal: (v: boolean) => void;
  totalUsersOnline: number;
  setTotalUsersOnline: (n: number) => void;
}

export const useMatchStore = create<MatchStore>((set, get) => ({
  user: null,
  setUser: (user) => set({ user }),

  matchState: null,
  setMatchState: (matchState) => set({ matchState }),
  updateMatchState: (partial) => set(state => ({
    matchState: state.matchState ? { ...state.matchState, ...partial } : null
  })),

  decision: {
    fieldPlacement: { positions: [] },
    bowlerSelection: null,
    isSubmitted: false
  },
  setFieldPlacement: (fieldPlacement) => set(state => ({
    decision: { ...state.decision, fieldPlacement }
  })),
  setBowlerSelection: (bowlerSelection) => set(state => ({
    decision: { ...state.decision, bowlerSelection }
  })),
  submitDecision: () => set(state => ({
    decision: { ...state.decision, isSubmitted: true }
  })),
  resetDecision: () => set({
    decision: { fieldPlacement: { positions: [] }, bowlerSelection: null, isSubmitted: false }
  }),

  latestScore: null,
  setLatestScore: (score) => set(state => ({
    latestScore: score,
    scoreHistory: [...state.scoreHistory, score]
  })),
  scoreHistory: [],

  captainDecision: null,
  setCaptainDecision: (captainDecision) => set({ captainDecision }),

  leaderboard: [],
  setLeaderboard: (leaderboard) => set({ leaderboard }),

  ballFeed: [],
  addBallEvent: (ball) => set(state => ({
    ballFeed: [ball, ...state.ballFeed].slice(0, 30) // keep last 30
  })),

  decisionSecondsLeft: 0,
  setDecisionSecondsLeft: (n) => set({ decisionSecondsLeft: n }),

  activeTab: 'field',
  setActiveTab: (activeTab) => set({ activeTab }),
  showScoreReveal: false,
  setShowScoreReveal: (v) => set({ showScoreReveal: v }),
  totalUsersOnline: 0,
  setTotalUsersOnline: (n) => set({ totalUsersOnline: n }),
}));
