'use client';
import { useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useMatchStore } from '@/store/matchStore';
import { useMatch } from '@/hooks/useMatch';
import { CricketField } from '@/components/field/CricketField';
import { BowlerPanel } from '@/components/bowling/BowlerPanel';
import { Scoreboard } from '@/components/ui/Scoreboard';
import { DecisionTimer } from '@/components/ui/DecisionTimer';
import { BallFeed } from '@/components/ui/BallFeed';
import { Leaderboard } from '@/components/leaderboard/Leaderboard';
import { ScoreReveal } from '@/components/scoring/ScoreReveal';
import clsx from 'clsx';

export default function MatchPage() {
  const params = useParams();
  const router = useRouter();
  const matchId = params?.id as string ?? 'apl-gt-srh-001';

  const {
    user, matchState, decision, decisionSecondsLeft,
    captainDecision, latestScore, showScoreReveal,
    leaderboard, ballFeed, activeTab, totalUsersOnline,
    setFieldPlacement, setBowlerSelection,
    setActiveTab, setShowScoreReveal,
  } = useMatchStore();

  const { submitDecision } = useMatch(matchId);

  // Redirect if no user
  useEffect(() => {
    if (!user) router.push('/');
  }, [user]);

  if (!user) return null;

  const canSubmit = (
    matchState?.decisionWindowOpen &&
    !decision.isSubmitted &&
    decision.fieldPlacement.positions.length >= 3 &&
    decision.bowlerSelection !== null
  );

  const isWindowOpen = matchState?.decisionWindowOpen ?? false;
  const isReveal = matchState?.status === 'reveal';

  return (
    <main className="min-h-screen max-w-lg mx-auto px-3 py-4 space-y-3 pb-24">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-xl font-bold text-apl-gold tracking-wide">APL Coach</h1>
          <p className="text-xs text-gray-500">Coaching as <span className="text-white">{user.name}</span></p>
        </div>
        <button
          onClick={() => router.push('/')}
          className="text-xs text-gray-600 hover:text-gray-400 transition-colors"
        >
          ← Exit
        </button>
      </div>

      {/* Scoreboard */}
      {matchState ? (
        <Scoreboard matchState={matchState} usersOnline={totalUsersOnline} />
      ) : (
        <div className="glass rounded-xl p-4 text-center text-gray-500 animate-pulse text-sm">
          Connecting to live match...
        </div>
      )}

      {/* Decision timer */}
      {matchState && (
        <DecisionTimer
          secondsLeft={decisionSecondsLeft}
          isOpen={isWindowOpen}
          isSubmitted={decision.isSubmitted}
        />
      )}

      {/* Captain reveal banner */}
      <AnimatePresence>
        {isReveal && captainDecision && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="glass rounded-xl p-3 border border-blue-500/30 bg-blue-500/5"
          >
            <div className="flex items-center gap-2 mb-1">
              <span className="text-blue-400 text-sm">👨‍✈️</span>
              <span className="text-xs font-mono uppercase tracking-wider text-blue-400">
                Captain's Decision
              </span>
            </div>
            <p className="text-sm text-white font-medium">
              Bowler: <span className="text-blue-300">{captainDecision.bowlerSelection.playerName}</span>
            </p>
            {captainDecision.rationale && (
              <p className="text-xs text-gray-500 mt-1 italic">"{captainDecision.rationale}"</p>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tab Navigation */}
      <div className="flex gap-1 bg-white/3 rounded-xl p-1">
        {(['field', 'bowler', 'leaderboard'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={clsx(
              'flex-1 py-2 rounded-lg text-xs font-mono uppercase tracking-wider transition-all',
              activeTab === tab
                ? 'bg-apl-gold text-apl-dark font-bold'
                : 'text-gray-400 hover:text-white'
            )}
          >
            {tab === 'field' ? '🏟️ Field' : tab === 'bowler' ? '🎳 Bowler' : '🏆 Board'}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <AnimatePresence mode="wait">
        {activeTab === 'field' && (
          <motion.div
            key="field"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="space-y-3"
          >
            <div className="glass rounded-xl p-3">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-display font-semibold text-white">Field Placement</h3>
                {matchState && (
                  <div className="text-xs text-gray-500">
                    Striker: <span className="text-white">{matchState.currentBatsmen.striker.name}</span>
                  </div>
                )}
              </div>

              {matchState ? (
                <CricketField
                  availableFielders={matchState.availableBowlers}
                  placements={decision.fieldPlacement.positions}
                  onPlacementChange={(positions) => setFieldPlacement({ positions })}
                  captainPlacements={captainDecision?.fieldPlacement.positions}
                  showCaptain={!!captainDecision}
                  readonly={!isWindowOpen || decision.isSubmitted}
                  striker={matchState.currentBatsmen.striker}
                />
              ) : (
                <div className="aspect-square bg-pitch-green/20 rounded-full animate-pulse" />
              )}

              {!isWindowOpen && !isReveal && (
                <p className="text-center text-xs text-gray-600 mt-2">
                  Waiting for the next over decision window...
                </p>
              )}
            </div>
          </motion.div>
        )}

        {activeTab === 'bowler' && (
          <motion.div
            key="bowler"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="glass rounded-xl p-4"
          >
            {matchState ? (
              <BowlerPanel
                bowlers={matchState.availableBowlers}
                selected={decision.bowlerSelection}
                onSelect={setBowlerSelection}
                phase={matchState.phase}
                captainChoice={captainDecision?.bowlerSelection}
                showCaptain={!!captainDecision}
                disabled={!isWindowOpen || decision.isSubmitted}
              />
            ) : (
              <div className="text-center text-gray-500 text-sm py-8">Loading bowlers...</div>
            )}
          </motion.div>
        )}

        {activeTab === 'leaderboard' && (
          <motion.div
            key="leaderboard"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="glass rounded-xl p-4"
          >
            <Leaderboard
              entries={leaderboard}
              currentUserId={user.userId}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Ball feed */}
      {ballFeed.length > 0 && (
        <div className="glass rounded-xl p-4">
          <BallFeed balls={ballFeed} />
        </div>
      )}

      {/* Submit button — sticky at bottom */}
      {isWindowOpen && !decision.isSubmitted && (
        <motion.div
          initial={{ y: 80 }}
          animate={{ y: 0 }}
          className="fixed bottom-0 left-0 right-0 max-w-lg mx-auto px-3 pb-4"
        >
          <button
            onClick={submitDecision}
            disabled={!canSubmit}
            className={clsx(
              'w-full py-4 rounded-xl font-display font-bold text-lg tracking-wider uppercase transition-all',
              canSubmit
                ? 'bg-apl-gold text-apl-dark hover:bg-apl-amber active:scale-98 shadow-lg shadow-apl-gold/20'
                : 'bg-white/5 text-gray-600 cursor-not-allowed border border-apl-border'
            )}
          >
            {canSubmit
              ? '🏏 Submit My Decision'
              : decision.fieldPlacement.positions.length < 3
                ? `Place ${3 - decision.fieldPlacement.positions.length} more fielders`
                : 'Choose a Bowler First'}
          </button>
        </motion.div>
      )}

      {/* Score reveal modal */}
      <AnimatePresence>
        {showScoreReveal && latestScore && (
          <ScoreReveal
            score={latestScore}
            onClose={() => setShowScoreReveal(false)}
          />
        )}
      </AnimatePresence>
    </main>
  );
}
