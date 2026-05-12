import { Router } from 'express';
import { matchSimulator } from '../services/matchSimulator';
import { leaderboardService } from '../services/leaderboard';

const router = Router();

// GET /api/match/:id — get current match state
router.get('/match/:id', (req, res) => {
  const state = matchSimulator.getState();
  if (state.matchId !== req.params.id) {
    return res.status(404).json({ error: 'Match not found' });
  }
  res.json(state);
});

// GET /api/leaderboard — get leaderboard
router.get('/leaderboard', (req, res) => {
  res.json(leaderboardService.getLeaderboard());
});

// POST /api/match/start — start match simulation (admin use)
router.post('/match/start', (req, res) => {
  matchSimulator.start();
  res.json({ message: 'Match started', matchId: matchSimulator.getState().matchId });
});

// POST /api/match/reset — reset match (admin)
router.post('/match/reset', (req, res) => {
  matchSimulator.reset();
  res.json({ message: 'Match reset' });
});

export default router;
