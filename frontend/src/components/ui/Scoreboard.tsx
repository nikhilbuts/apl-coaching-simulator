'use client';
import { MatchState } from '@/types';
import clsx from 'clsx';

interface ScoreboardProps {
  matchState: MatchState;
  usersOnline: number;
}

export function Scoreboard({ matchState, usersOnline }: ScoreboardProps) {
  const {
    battingTeam, bowlingTeam, score, wickets,
    currentOver, totalOvers, runRate, requiredRunRate,
    phase, innings, target
  } = matchState;

  const battingShort = battingTeam.split(' ').map(w => w[0]).join('').slice(0, 3);
  const bowlingShort = bowlingTeam.split(' ').map(w => w[0]).join('').slice(0, 3);

  return (
    <div className="glass rounded-xl px-4 py-3">
      <div className="flex items-center justify-between">
        {/* Score block */}
        <div>
          <div className="flex items-baseline gap-2">
            <span className="font-display text-3xl font-bold text-white tabular-nums">
              {score}/{wickets}
            </span>
            <span className="text-gray-400 text-sm font-mono">
              ({currentOver}.0/{totalOvers})
            </span>
          </div>
          <div className="text-xs text-gray-500 mt-0.5">
            {battingTeam} batting
          </div>
        </div>

        {/* Center — phase + live indicator */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-1.5 mb-1">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            <span className="text-xs font-mono text-red-400 tracking-widest uppercase">Live</span>
          </div>
          <span className={clsx(
            'text-xs px-2 py-0.5 rounded-full font-mono uppercase',
            phase === 'powerplay' ? 'bg-blue-500/20 text-blue-400' :
            phase === 'death'     ? 'bg-red-500/20 text-red-400' :
                                    'bg-purple-500/20 text-purple-400'
          )}>
            {phase}
          </span>
          {innings === 2 && target && (
            <div className="text-xs text-gray-500 mt-0.5">
              Target: {target}
            </div>
          )}
        </div>

        {/* Rate block */}
        <div className="text-right">
          <div className="text-apl-gold font-mono font-semibold text-lg">
            {runRate.toFixed(2)}
          </div>
          <div className="text-xs text-gray-500">CRR</div>
          {requiredRunRate && (
            <div className="text-xs text-red-400 font-mono">
              RRR: {requiredRunRate.toFixed(2)}
            </div>
          )}
        </div>
      </div>

      {/* Online users */}
      <div className="mt-2 pt-2 border-t border-apl-border/50 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-xs text-gray-500">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
          <span>{usersOnline} coaches online</span>
        </div>
        <div className="text-xs text-gray-600 font-mono">
          {battingShort} vs {bowlingShort}
        </div>
      </div>
    </div>
  );
}
