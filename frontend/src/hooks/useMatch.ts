'use client';
import { useEffect, useRef } from 'react';
import { getSocket } from '@/lib/socket/client';
import { useMatchStore } from '@/store/matchStore';
import { UserDecision } from '@/types';

export function useMatch(matchId: string) {
  const store = useMatchStore();
  const socketRef = useRef(getSocket());

  useEffect(() => {
    const socket = socketRef.current;
    const user = store.user;
    if (!user) return;

    // Join match room
    socket.emit('join_match', { userId: user.userId, name: user.name, matchId });

    // Event listeners
    socket.on('match_state', store.setMatchState);
    socket.on('decision_window_open', ({ secondsLeft }) => {
      store.setDecisionSecondsLeft(secondsLeft);
      store.resetDecision();
      store.setShowScoreReveal(false);
      store.setActiveTab('field');
    });
    socket.on('decision_tick', ({ secondsLeft }) => {
      store.setDecisionSecondsLeft(secondsLeft);
    });
    socket.on('decision_window_closed', () => {
      store.setDecisionSecondsLeft(0);
    });
    socket.on('captain_decision', store.setCaptainDecision);
    socket.on('score_update', (score) => {
      store.setLatestScore(score);
      store.setShowScoreReveal(true);
    });
    socket.on('leaderboard_update', store.setLeaderboard);
    socket.on('ball_event', ({ ball }) => store.addBallEvent(ball));
    socket.on('user_joined', ({ totalUsers }) => store.setTotalUsersOnline(totalUsers));

    return () => {
      socket.off('match_state');
      socket.off('decision_window_open');
      socket.off('decision_tick');
      socket.off('decision_window_closed');
      socket.off('captain_decision');
      socket.off('score_update');
      socket.off('leaderboard_update');
      socket.off('ball_event');
      socket.off('user_joined');
    };
  }, [store.user?.userId]);

  const submitDecision = () => {
    const { user, matchState, decision } = store;
    if (!user || !matchState || !decision.bowlerSelection) return;

    const payload: UserDecision = {
      userId: user.userId,
      matchId,
      overId: matchState.currentOver,
      fieldPlacement: decision.fieldPlacement,
      bowlerSelection: decision.bowlerSelection,
      submittedAt: Date.now()
    };

    socketRef.current.emit('submit_decision', { userId: user.userId, matchId, decision: payload });
    store.submitDecision();
  };

  return { submitDecision };
}
