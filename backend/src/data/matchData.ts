import { Player, MatchState } from '../types';

export const GUJARAT_PLAYERS: Player[] = [
  {
    id: 'gt-1', name: 'Shubman Gill', role: 'batsman', team: 'Gujarat',
    stats: { battingAvg: 46.2, strikeRate: 142.5, weakZones: ['fine-leg', 'third-man'], strongZones: ['cover', 'mid-off', 'point'] }
  },
  {
    id: 'gt-2', name: 'Wriddhiman Saha', role: 'wicketkeeper', team: 'Gujarat',
    stats: { battingAvg: 28.4, strikeRate: 132.1, weakZones: ['slip', 'gully'], strongZones: ['mid-wicket', 'square-leg'] }
  },
  {
    id: 'gt-3', name: 'Vijay Shankar', role: 'allrounder', team: 'Gujarat',
    stats: { battingAvg: 31.2, strikeRate: 138.7, bowlingEconomy: 8.4, weakZones: ['point', 'cover'], strongZones: ['mid-on', 'fine-leg'] }
  },
  {
    id: 'gt-4', name: 'David Miller', role: 'batsman', team: 'Gujarat',
    stats: { battingAvg: 39.8, strikeRate: 151.2, weakZones: ['gully', 'slip'], strongZones: ['deep-fine-leg', 'long-on', 'mid-wicket'] }
  },
  {
    id: 'gt-5', name: 'Hardik Pandya', role: 'allrounder', team: 'Gujarat',
    stats: { battingAvg: 35.6, strikeRate: 155.8, bowlingEconomy: 8.9, weakZones: ['third-man', 'deep-cover'], strongZones: ['long-on', 'long-off'] }
  },
  {
    id: 'gt-6', name: 'Rashid Khan', role: 'bowler', team: 'Gujarat',
    stats: { bowlingAvg: 20.4, bowlingEconomy: 6.3, wickets: 112 }
  },
  {
    id: 'gt-7', name: 'Mohammed Shami', role: 'bowler', team: 'Gujarat',
    stats: { bowlingAvg: 22.1, bowlingEconomy: 8.2, wickets: 89 }
  },
  {
    id: 'gt-8', name: 'Alzarri Joseph', role: 'bowler', team: 'Gujarat',
    stats: { bowlingAvg: 24.5, bowlingEconomy: 8.8, wickets: 67 }
  },
  {
    id: 'gt-9', name: 'Yash Dayal', role: 'bowler', team: 'Gujarat',
    stats: { bowlingAvg: 28.3, bowlingEconomy: 9.1, wickets: 43 }
  },
  {
    id: 'gt-10', name: 'Noor Ahmad', role: 'bowler', team: 'Gujarat',
    stats: { bowlingAvg: 26.7, bowlingEconomy: 7.4, wickets: 38 }
  },
  {
    id: 'gt-11', name: 'Sai Kishore', role: 'bowler', team: 'Gujarat',
    stats: { bowlingAvg: 29.1, bowlingEconomy: 7.8, wickets: 52 }
  }
];

export const HYDERABAD_PLAYERS: Player[] = [
  {
    id: 'srh-1', name: 'Travis Head', role: 'batsman', team: 'Hyderabad',
    stats: { battingAvg: 54.3, strikeRate: 191.5, weakZones: ['mid-on', 'mid-off'], strongZones: ['cover', 'point', 'deep-cover'] }
  },
  {
    id: 'srh-2', name: 'Abhishek Sharma', role: 'batsman', team: 'Hyderabad',
    stats: { battingAvg: 42.1, strikeRate: 175.8, weakZones: ['fine-leg', 'square-leg'], strongZones: ['long-on', 'deep-mid-wicket'] }
  },
  {
    id: 'srh-3', name: 'Aiden Markram', role: 'allrounder', team: 'Hyderabad',
    stats: { battingAvg: 37.4, strikeRate: 148.9, bowlingEconomy: 7.2, weakZones: ['gully', 'third-man'], strongZones: ['cover', 'mid-wicket'] }
  },
  {
    id: 'srh-4', name: 'Heinrich Klaasen', role: 'wicketkeeper', team: 'Hyderabad',
    stats: { battingAvg: 48.6, strikeRate: 183.2, weakZones: ['slip', 'gully'], strongZones: ['long-off', 'long-on', 'deep-cover'] }
  },
  {
    id: 'srh-5', name: 'Pat Cummins', role: 'allrounder', team: 'Hyderabad',
    stats: { battingAvg: 28.3, strikeRate: 159.4, bowlingEconomy: 8.7, wickets: 71, weakZones: ['point', 'cover'], strongZones: ['fine-leg', 'deep-square-leg'] }
  },
  {
    id: 'srh-6', name: 'T Natarajan', role: 'bowler', team: 'Hyderabad',
    stats: { bowlingAvg: 27.8, bowlingEconomy: 8.5, wickets: 84 }
  },
  {
    id: 'srh-7', name: 'Bhuvneshwar Kumar', role: 'bowler', team: 'Hyderabad',
    stats: { bowlingAvg: 23.4, bowlingEconomy: 7.8, wickets: 147 }
  },
  {
    id: 'srh-8', name: 'Shahbaz Ahmed', role: 'allrounder', team: 'Hyderabad',
    stats: { battingAvg: 22.1, strikeRate: 141.3, bowlingEconomy: 7.9, wickets: 38 }
  },
  {
    id: 'srh-9', name: 'Jaydev Unadkat', role: 'bowler', team: 'Hyderabad',
    stats: { bowlingAvg: 31.2, bowlingEconomy: 8.9, wickets: 56 }
  },
  {
    id: 'srh-10', name: 'Umran Malik', role: 'bowler', team: 'Hyderabad',
    stats: { bowlingAvg: 29.5, bowlingEconomy: 9.3, wickets: 61 }
  },
  {
    id: 'srh-11', name: 'Akeal Hosein', role: 'bowler', team: 'Hyderabad',
    stats: { bowlingAvg: 26.1, bowlingEconomy: 7.1, wickets: 45 }
  }
];

export const INITIAL_MATCH_STATE: MatchState = {
  matchId: 'apl-gt-srh-001',
  team1: 'Gujarat Titans',
  team2: 'Sunrisers Hyderabad',
  battingTeam: 'Sunrisers Hyderabad',
  bowlingTeam: 'Gujarat Titans',
  currentOver: 0,
  totalOvers: 20,
  score: 0,
  wickets: 0,
  runRate: 0,
  innings: 1,
  phase: 'powerplay',
  currentBatsmen: {
    striker: HYDERABAD_PLAYERS[0],    // Travis Head
    nonStriker: HYDERABAD_PLAYERS[1], // Abhishek Sharma
  },
  availableBowlers: [
    GUJARAT_PLAYERS[5],  // Rashid Khan
    GUJARAT_PLAYERS[6],  // Mohammed Shami
    GUJARAT_PLAYERS[7],  // Alzarri Joseph
    GUJARAT_PLAYERS[8],  // Yash Dayal
    GUJARAT_PLAYERS[9],  // Noor Ahmad
    GUJARAT_PLAYERS[10], // Sai Kishore
  ],
  overHistory: [],
  decisionWindowOpen: false,
  decisionWindowSecondsLeft: 0,
  status: 'waiting'
};

// Historical bowler vs batsman type matchup data
// Used by the scoring engine
export const HISTORICAL_MATCHUPS: Record<string, Record<string, number>> = {
  // bowlerId -> batsmanId -> wicketProbability (0-1)
  'gt-6': { // Rashid Khan
    'srh-1': 0.18, // vs Travis Head — Head struggles vs leg-spin
    'srh-2': 0.22, // vs Abhishek
    'srh-3': 0.15,
    'srh-4': 0.12,
    'srh-5': 0.20,
  },
  'gt-7': { // Mohammed Shami
    'srh-1': 0.25, // Shami is effective vs Head early
    'srh-2': 0.20,
    'srh-3': 0.18,
    'srh-4': 0.15,
    'srh-5': 0.22,
  },
  'gt-8': { // Alzarri Joseph
    'srh-1': 0.16,
    'srh-2': 0.18,
    'srh-3': 0.20,
    'srh-4': 0.17,
    'srh-5': 0.14,
  },
  'gt-9': { // Yash Dayal
    'srh-1': 0.12,
    'srh-2': 0.15,
    'srh-3': 0.14,
    'srh-4': 0.11,
    'srh-5': 0.13,
  },
  'gt-10': { // Noor Ahmad
    'srh-1': 0.19,
    'srh-2': 0.21,
    'srh-3': 0.16,
    'srh-4': 0.14,
    'srh-5': 0.18,
  },
  'gt-11': { // Sai Kishore
    'srh-1': 0.14,
    'srh-2': 0.17,
    'srh-3': 0.19,
    'srh-4': 0.13,
    'srh-5': 0.15,
  },
};

// Captain's pre-planned decisions for simulation (one per over)
export const SIMULATED_CAPTAIN_DECISIONS = [
  { overId: 1, bowlerId: 'gt-7', fieldEmphasis: ['slip', 'gully', 'cover', 'point', 'mid-off', 'mid-on'] },
  { overId: 2, bowlerId: 'gt-8', fieldEmphasis: ['fine-leg', 'mid-wicket', 'point', 'cover', 'mid-off', 'third-man'] },
  { overId: 3, bowlerId: 'gt-7', fieldEmphasis: ['slip', 'gully', 'cover', 'point', 'mid-off', 'mid-on'] },
  { overId: 4, bowlerId: 'gt-10', fieldEmphasis: ['mid-wicket', 'mid-on', 'mid-off', 'cover', 'slip', 'deep-fine-leg'] },
  { overId: 5, bowlerId: 'gt-11', fieldEmphasis: ['mid-wicket', 'mid-on', 'cover', 'point', 'fine-leg', 'slip'] },
  { overId: 6, bowlerId: 'gt-7', fieldEmphasis: ['deep-fine-leg', 'long-on', 'long-off', 'deep-cover', 'deep-point', 'mid-wicket'] },
  { overId: 7, bowlerId: 'gt-6', fieldEmphasis: ['cover', 'point', 'mid-off', 'mid-wicket', 'mid-on', 'fine-leg'] },
  { overId: 8, bowlerId: 'gt-10', fieldEmphasis: ['cover', 'point', 'mid-off', 'slip', 'mid-wicket', 'fine-leg'] },
  { overId: 9, bowlerId: 'gt-6', fieldEmphasis: ['deep-cover', 'long-off', 'mid-wicket', 'cover', 'point', 'slip'] },
  { overId: 10, bowlerId: 'gt-11', fieldEmphasis: ['mid-on', 'mid-off', 'mid-wicket', 'cover', 'fine-leg', 'deep-fine-leg'] },
  { overId: 11, bowlerId: 'gt-6', fieldEmphasis: ['cover', 'point', 'deep-cover', 'mid-wicket', 'mid-on', 'fine-leg'] },
  { overId: 12, bowlerId: 'gt-9', fieldEmphasis: ['fine-leg', 'square-leg', 'mid-wicket', 'cover', 'point', 'third-man'] },
  { overId: 13, bowlerId: 'gt-6', fieldEmphasis: ['deep-cover', 'long-off', 'long-on', 'mid-wicket', 'slip', 'cover'] },
  { overId: 14, bowlerId: 'gt-10', fieldEmphasis: ['mid-on', 'mid-off', 'cover', 'point', 'fine-leg', 'mid-wicket'] },
  { overId: 15, bowlerId: 'gt-7', fieldEmphasis: ['deep-fine-leg', 'fine-leg', 'long-on', 'long-off', 'deep-cover', 'mid-wicket'] },
  { overId: 16, bowlerId: 'gt-6', fieldEmphasis: ['long-on', 'long-off', 'deep-cover', 'deep-point', 'fine-leg', 'mid-wicket'] },
  { overId: 17, bowlerId: 'gt-9', fieldEmphasis: ['fine-leg', 'deep-fine-leg', 'long-on', 'long-off', 'deep-cover', 'third-man'] },
  { overId: 18, bowlerId: 'gt-7', fieldEmphasis: ['fine-leg', 'square-leg', 'long-on', 'long-off', 'deep-cover', 'third-man'] },
  { overId: 19, bowlerId: 'gt-9', fieldEmphasis: ['deep-fine-leg', 'fine-leg', 'long-on', 'long-off', 'third-man', 'deep-cover'] },
  { overId: 20, bowlerId: 'gt-7', fieldEmphasis: ['fine-leg', 'square-leg', 'long-on', 'long-off', 'deep-cover', 'deep-point'] },
];
