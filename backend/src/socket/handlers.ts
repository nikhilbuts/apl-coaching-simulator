import { Server, Socket } from 'socket.io';
import { matchSimulator } from '../services/matchSimulator';
import { scoringEngine } from '../services/scoringEngine';
import { leaderboardService } from '../services/leaderboard';
import { UserDecision } from '../types';

// ─────────────────────────────────────────────
// Socket Event Handlers
// ─────────────────────────────────────────────

interface ConnectedUser {
  userId: string;
  name: string;
  matchId: string;
  pendingDecision?: UserDecision;
}

const connectedUsers: Map<string, ConnectedUser> = new Map(); // socketId -> user

export function registerSocketHandlers(io: Server) {

  // Forward match simulator events to all clients in the match room
  matchSimulator.on('match_state', (state) => {
    io.to(state.matchId).emit('match_state', state);
  });

  matchSimulator.on('over_starting', (data) => {
    io.to(matchSimulator.getState().matchId).emit('over_starting', data);
  });

  matchSimulator.on('decision_window_open', (data) => {
    io.to(matchSimulator.getState().matchId).emit('decision_window_open', data);
  });

  matchSimulator.on('decision_tick', (data) => {
    io.to(matchSimulator.getState().matchId).emit('decision_tick', data);
  });

  matchSimulator.on('decision_window_closed', (data) => {
    io.to(matchSimulator.getState().matchId).emit('decision_window_closed', data);

    // Score all users who submitted decisions for this over
    scoreAllDecisions(io, data.overId);
  });

  matchSimulator.on('captain_decision', (decision) => {
    io.to(matchSimulator.getState().matchId).emit('captain_decision', decision);
  });

  matchSimulator.on('ball_event', ({ ball, matchState }) => {
    io.to(matchState.matchId).emit('ball_event', { ball, matchState });
  });

  matchSimulator.on('over_complete', ({ over, matchState }) => {
    io.to(matchState.matchId).emit('over_complete', { over, matchState });
  });

  matchSimulator.on('match_completed', (state) => {
    io.to(state.matchId).emit('match_completed', state);
  });

  // Per-socket handlers
  io.on('connection', (socket: Socket) => {
    console.log(`[Socket] Connected: ${socket.id}`);

    socket.on('join_match', ({ userId, name, matchId }) => {
      socket.join(matchId);
      connectedUsers.set(socket.id, { userId, name, matchId });
      leaderboardService.addUser(userId, name);

      const matchState = matchSimulator.getState();
      socket.emit('match_state', matchState);
      socket.emit('leaderboard_update', leaderboardService.getLeaderboard());

      // Broadcast new user joined
      const totalUsers = countUsersInMatch(matchId);
      io.to(matchId).emit('user_joined', { userId, name, totalUsers });

      console.log(`[Socket] ${name} (${userId}) joined match ${matchId}`);
    });

    socket.on('submit_decision', ({ userId, matchId, decision }: {
      userId: string; matchId: string; decision: UserDecision
    }) => {
      const user = connectedUsers.get(socket.id);
      if (!user) return;

      const matchState = matchSimulator.getState();
      if (!matchState.decisionWindowOpen) {
        socket.emit('error', { message: 'Decision window is closed' });
        return;
      }

      // Store the decision on the user
      user.pendingDecision = decision;
      connectedUsers.set(socket.id, user);

      socket.emit('decision_acknowledged', {
        overId: decision.overId,
        message: 'Decision submitted! Waiting for captain\'s call...'
      });

      console.log(`[Socket] Decision from ${user.name} for over ${decision.overId}`);
    });

    socket.on('request_leaderboard', () => {
      socket.emit('leaderboard_update', leaderboardService.getLeaderboard());
    });

    socket.on('disconnect', () => {
      connectedUsers.delete(socket.id);
      console.log(`[Socket] Disconnected: ${socket.id}`);
    });
  });
}

function scoreAllDecisions(io: Server, overId: number) {
  const matchState = matchSimulator.getState();
  const captainDecision = matchState.captainDecision;
  if (!captainDecision) return;

  connectedUsers.forEach((user, socketId) => {
    if (!user.pendingDecision || user.pendingDecision.overId !== overId) return;

    const tacticalScore = scoringEngine.scoreDecision(
      user.pendingDecision,
      captainDecision,
      matchState
    );

    const leaderboard = leaderboardService.updateScore(tacticalScore, user.name);

    // Send individual score to user
    io.to(socketId).emit('score_update', tacticalScore);

    // Broadcast updated leaderboard to all
    io.to(user.matchId).emit('leaderboard_update', leaderboard);

    // Clear pending decision
    user.pendingDecision = undefined;
  });
}

function countUsersInMatch(matchId: string): number {
  let count = 0;
  connectedUsers.forEach(u => { if (u.matchId === matchId) count++; });
  return count;
}
