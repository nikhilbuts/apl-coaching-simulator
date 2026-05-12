'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { LeaderboardEntry } from '@/types';
import clsx from 'clsx';

interface LeaderboardProps {
  entries: LeaderboardEntry[];
  currentUserId?: string;
  compact?: boolean;
}

function TrendIcon({ trend }: { trend: 'up' | 'down' | 'same' }) {
  if (trend === 'up') return <span className="text-green-400 text-xs">▲</span>;
  if (trend === 'down') return <span className="text-red-400 text-xs">▼</span>;
  return <span className="text-gray-600 text-xs">—</span>;
}

function RankBadge({ rank }: { rank: number }) {
  if (rank === 1) return <span className="text-lg">🥇</span>;
  if (rank === 2) return <span className="text-lg">🥈</span>;
  if (rank === 3) return <span className="text-lg">🥉</span>;
  return (
    <span className="text-sm font-mono text-gray-500 w-6 text-center">
      {rank}
    </span>
  );
}

export function Leaderboard({ entries, currentUserId, compact }: LeaderboardProps) {
  const display = compact ? entries.slice(0, 8) : entries;

  return (
    <div className="space-y-2">
      {!compact && (
        <div className="flex items-center justify-between pb-2 border-b border-apl-border">
          <h3 className="font-display text-lg font-semibold text-white tracking-wide">
            🏆 Leaderboard
          </h3>
          <span className="text-xs text-gray-500 font-mono">{entries.length} coaches</span>
        </div>
      )}

      <AnimatePresence mode="popLayout">
        {display.map((entry) => {
          const isMe = entry.userId === currentUserId;

          return (
            <motion.div
              key={entry.userId}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={clsx(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg border transition-colors',
                isMe
                  ? 'bg-apl-gold/10 border-apl-gold/40'
                  : 'bg-white/3 border-apl-border'
              )}
            >
              {/* Rank */}
              <div className="w-7 flex justify-center flex-shrink-0">
                <RankBadge rank={entry.rank} />
              </div>

              {/* Name */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className={clsx(
                    'text-sm font-medium truncate',
                    isMe ? 'text-apl-gold' : 'text-white'
                  )}>
                    {entry.name}
                  </span>
                  {isMe && (
                    <span className="text-xs bg-apl-gold/20 text-apl-gold px-1 rounded flex-shrink-0">
                      YOU
                    </span>
                  )}
                </div>
                {!compact && (
                  <div className="text-xs text-gray-500">
                    +{entry.lastOverScore} last over
                  </div>
                )}
              </div>

              {/* Trend */}
              <TrendIcon trend={entry.trend} />

              {/* Score */}
              <div className="text-right flex-shrink-0">
                <div className={clsx(
                  'font-mono font-bold text-sm',
                  isMe ? 'text-apl-gold' : entry.rank <= 3 ? 'text-white' : 'text-gray-300'
                )}>
                  {entry.totalScore}
                </div>
                {!compact && <div className="text-xs text-gray-600">pts</div>}
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>

      {entries.length === 0 && (
        <div className="text-center text-gray-500 text-sm py-6">
          Be the first to submit a decision!
        </div>
      )}
    </div>
  );
}
