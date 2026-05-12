'use client';
import { motion } from 'framer-motion';
import clsx from 'clsx';

interface DecisionTimerProps {
  secondsLeft: number;
  isOpen: boolean;
  isSubmitted: boolean;
}

export function DecisionTimer({ secondsLeft, isOpen, isSubmitted }: DecisionTimerProps) {
  const isUrgent = secondsLeft <= 7 && secondsLeft > 0;
  const pct = (secondsLeft / 20) * 100;

  if (!isOpen && !isSubmitted) return null;

  return (
    <div className={clsx(
      'rounded-xl p-3 border transition-all',
      isSubmitted
        ? 'bg-green-500/10 border-green-500/30'
        : isUrgent
          ? 'bg-red-500/10 border-red-500/40 timer-urgent'
          : 'bg-apl-gold/10 border-apl-gold/30 timer-ok'
    )}>
      {isSubmitted ? (
        <div className="flex items-center justify-center gap-2">
          <span className="text-green-400 text-lg">✓</span>
          <span className="text-green-400 font-display font-semibold text-sm tracking-wide">
            Decision Submitted! Waiting for Captain...
          </span>
        </div>
      ) : (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-widest text-gray-400">
              Decision Window
            </span>
            <span className={clsx(
              'font-display font-bold text-2xl tabular-nums',
              isUrgent ? 'text-red-400' : 'text-apl-gold'
            )}>
              {secondsLeft}s
            </span>
          </div>
          <div className="h-1 bg-white/5 rounded-full overflow-hidden">
            <motion.div
              animate={{ width: `${pct}%` }}
              transition={{ duration: 0.9, ease: 'linear' }}
              className={clsx(
                'h-full rounded-full',
                isUrgent ? 'bg-red-500' : 'bg-apl-gold'
              )}
            />
          </div>
          <p className="text-xs text-center text-gray-500">
            Set your field &amp; choose a bowler before time runs out!
          </p>
        </div>
      )}
    </div>
  );
}
