'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { TacticalScore } from '@/types';
import clsx from 'clsx';

interface ScoreRevealProps {
  score: TacticalScore;
  onClose: () => void;
}

interface ScoreBarProps {
  label: string;
  value: number;
  max: number;
  color: string;
}

function ScoreBar({ label, value, max, color }: ScoreBarProps) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs">
        <span className="text-gray-400">{label}</span>
        <span className={clsx('font-mono font-semibold', color)}>{value}/{max}</span>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${(value / max) * 100}%` }}
          transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
          className={clsx('h-full rounded-full', color.replace('text-', 'bg-'))}
        />
      </div>
    </div>
  );
}

function getScoreGrade(total: number): { label: string; color: string; emoji: string } {
  if (total >= 85) return { label: 'TACTICAL GENIUS', color: 'text-apl-gold', emoji: '🏆' };
  if (total >= 70) return { label: 'SHARP MIND', color: 'text-green-400', emoji: '🎯' };
  if (total >= 55) return { label: 'GOOD READ', color: 'text-blue-400', emoji: '👍' };
  if (total >= 40) return { label: 'DECENT CALL', color: 'text-yellow-400', emoji: '🤔' };
  return { label: 'NEEDS WORK', color: 'text-red-400', emoji: '📚' };
}

export function ScoreReveal({ score, onClose }: ScoreRevealProps) {
  const grade = getScoreGrade(score.total);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.8, y: 30 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.8, y: 30 }}
        transition={{ type: 'spring', damping: 20 }}
        className="w-full max-w-sm glass rounded-2xl p-6 space-y-5"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', damping: 12 }}
            className="text-5xl mb-2"
          >
            {grade.emoji}
          </motion.div>
          <div className={clsx('font-display text-lg font-bold tracking-widest', grade.color)}>
            {grade.label}
          </div>
          <div className="text-xs text-gray-500 mt-1">Over {score.overId} Decision</div>
        </div>

        {/* Big score */}
        <div className="text-center">
          <motion.div
            className="score-reveal inline-block"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            <span className={clsx('font-display text-7xl font-bold tabular-nums', grade.color)}>
              {score.total}
            </span>
            <span className="text-2xl text-gray-500">/100</span>
          </motion.div>
        </div>

        {/* Breakdown bars */}
        <div className="space-y-3">
          <ScoreBar label="Bowler Matchup" value={score.bowlerMatchupScore} max={30} color="text-blue-400" />
          <ScoreBar label="Field Placement" value={score.fieldPlacementScore} max={25} color="text-green-400" />
          <ScoreBar label="Pressure Read" value={score.pressureReadScore} max={20} color="text-purple-400" />
          <ScoreBar label="Economy Defense" value={score.economyDefenseScore} max={15} color="text-yellow-400" />
          <ScoreBar label="Captain Match Bonus" value={score.captainMatchBonus} max={10} color="text-apl-gold" />
        </div>

        {/* Breakdown text */}
        <div className="space-y-1.5 pt-1 border-t border-apl-border">
          {score.breakdown.map((line, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.08 }}
              className="text-xs text-gray-400"
            >
              {line}
            </motion.p>
          ))}
        </div>

        <button
          onClick={onClose}
          className="w-full py-2.5 rounded-lg bg-apl-gold/20 border border-apl-gold/40 text-apl-gold font-display font-semibold tracking-wider hover:bg-apl-gold/30 transition-colors"
        >
          CONTINUE
        </button>
      </motion.div>
    </motion.div>
  );
}
