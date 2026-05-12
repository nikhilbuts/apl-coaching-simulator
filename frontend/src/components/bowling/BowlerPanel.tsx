'use client';
import { motion } from 'framer-motion';
import { Player, BowlerSelection, InningsPhase } from '@/types';
import clsx from 'clsx';

interface BowlerPanelProps {
  bowlers: Player[];
  selected: BowlerSelection | null;
  onSelect: (b: BowlerSelection) => void;
  phase: InningsPhase;
  captainChoice?: BowlerSelection;
  showCaptain?: boolean;
  disabled?: boolean;
}

function getRoleColor(role: string) {
  if (role === 'bowler') return 'text-blue-400';
  if (role === 'allrounder') return 'text-purple-400';
  return 'text-gray-400';
}

function getEconomyColor(eco?: number) {
  if (!eco) return 'text-gray-500';
  if (eco <= 7) return 'text-green-400';
  if (eco <= 8) return 'text-yellow-400';
  return 'text-red-400';
}

export function BowlerPanel({
  bowlers, selected, onSelect, phase, captainChoice, showCaptain, disabled
}: BowlerPanelProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-display text-lg font-semibold text-white tracking-wide">
          Choose Your Bowler
        </h3>
        <span className={clsx(
          'text-xs px-2 py-0.5 rounded-full font-mono uppercase tracking-wider',
          phase === 'powerplay' ? 'bg-blue-500/20 text-blue-400' :
          phase === 'death'     ? 'bg-red-500/20 text-red-400' :
                                  'bg-purple-500/20 text-purple-400'
        )}>
          {phase}
        </span>
      </div>

      {bowlers.map((bowler, i) => {
        const isSelected = selected?.playerId === bowler.id;
        const isCaptainChoice = captainChoice?.playerId === bowler.id;

        return (
          <motion.button
            key={bowler.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => !disabled && onSelect({ playerId: bowler.id, playerName: bowler.name })}
            disabled={disabled}
            className={clsx(
              'w-full text-left px-4 py-3 rounded-lg border transition-all duration-200',
              'flex items-center justify-between group',
              isSelected
                ? 'bg-apl-gold/15 border-apl-gold text-white'
                : 'bg-white/3 border-apl-border hover:border-apl-gold/50 hover:bg-white/5',
              disabled && 'opacity-50 cursor-not-allowed'
            )}
          >
            <div className="flex items-center gap-3">
              {/* Selection indicator */}
              <div className={clsx(
                'w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0',
                isSelected ? 'border-apl-gold bg-apl-gold' : 'border-gray-600'
              )}>
                {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-apl-dark" />}
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <span className="font-medium text-sm">{bowler.name}</span>
                  {isCaptainChoice && showCaptain && (
                    <span className="text-xs bg-blue-500/20 text-blue-400 px-1.5 py-0.5 rounded font-mono">
                      ← Captain
                    </span>
                  )}
                </div>
                <span className={clsx('text-xs', getRoleColor(bowler.role))}>
                  {bowler.role}
                </span>
              </div>
            </div>

            {/* Stats */}
            <div className="text-right">
              {bowler.stats.bowlingEconomy && (
                <div className={clsx('text-sm font-mono font-semibold', getEconomyColor(bowler.stats.bowlingEconomy))}>
                  {bowler.stats.bowlingEconomy.toFixed(1)}
                </div>
              )}
              <div className="text-xs text-gray-500">economy</div>
            </div>
          </motion.button>
        );
      })}

      {selected && (
        <motion.div
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 text-center text-sm text-apl-gold/80 font-mono"
        >
          ✓ {selected.playerName} selected
        </motion.div>
      )}
    </div>
  );
}
