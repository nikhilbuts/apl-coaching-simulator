'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { BallEvent } from '@/types';
import clsx from 'clsx';

interface BallFeedProps {
  balls: BallEvent[];
}

function BallBadge({ ball }: { ball: BallEvent }) {
  if (ball.isWicket) return (
    <div className="w-7 h-7 rounded-full bg-red-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
      W
    </div>
  );
  if (ball.runs === 6) return (
    <div className="w-7 h-7 rounded-full bg-apl-gold flex items-center justify-center text-apl-dark text-xs font-bold flex-shrink-0">
      6
    </div>
  );
  if (ball.runs === 4) return (
    <div className="w-7 h-7 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
      4
    </div>
  );
  if (ball.runs === 0) return (
    <div className="w-7 h-7 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-gray-400 text-xs font-bold flex-shrink-0">
      •
    </div>
  );
  return (
    <div className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
      {ball.runs}
    </div>
  );
}

export function BallFeed({ balls }: BallFeedProps) {
  if (!balls.length) return null;

  return (
    <div className="space-y-1.5 max-h-48 overflow-y-auto">
      <h4 className="text-xs text-gray-500 font-mono uppercase tracking-wider sticky top-0 bg-apl-darker py-1">
        Live Commentary
      </h4>
      <AnimatePresence mode="popLayout">
        {balls.slice(0, 12).map((ball, i) => (
          <motion.div
            key={`${ball.ball}-${i}`}
            initial={{ opacity: 0, x: -10, height: 0 }}
            animate={{ opacity: 1, x: 0, height: 'auto' }}
            className="flex items-center gap-2.5"
          >
            <BallBadge ball={ball} />
            <div className="text-xs text-gray-400">
              <span className="text-white">{ball.bowler}</span> to{' '}
              <span className="text-gray-300">{ball.batsman}</span>
              {ball.isWicket
                ? ' — WICKET! 🎉'
                : ball.runs === 6
                  ? ' — SIX! 🚀'
                  : ball.runs === 4
                    ? ' — FOUR! 💥'
                    : ball.runs === 0
                      ? ' — dot ball'
                      : ` — ${ball.runs} run${ball.runs > 1 ? 's' : ''}`}
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
