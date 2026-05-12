'use client';
import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FieldZone, FIELD_ZONE_COORDS, Player, FieldPosition } from '@/types';

interface CricketFieldProps {
  availableFielders: Player[];
  placements: FieldPosition[];
  onPlacementChange: (placements: FieldPosition[]) => void;
  captainPlacements?: FieldPosition[];
  showCaptain?: boolean;
  readonly?: boolean;
  striker?: Player;
}

const ZONES = Object.keys(FIELD_ZONE_COORDS) as FieldZone[];

const ZONE_LABELS: Record<FieldZone, string> = {
  'slip': 'SL', 'gully': 'GU', 'point': 'PT', 'cover': 'CV',
  'mid-off': 'MO', 'mid-on': 'MN', 'mid-wicket': 'MW',
  'square-leg': 'SQL', 'fine-leg': 'FL', 'third-man': 'TM',
  'deep-fine-leg': 'DFL', 'deep-square-leg': 'DSL', 'long-on': 'LON',
  'long-off': 'LOF', 'deep-cover': 'DCV', 'deep-point': 'DPT',
  'deep-third-man': 'DTM',
};

export function CricketField({
  availableFielders, placements, onPlacementChange,
  captainPlacements, showCaptain, readonly, striker
}: CricketFieldProps) {
  const [selectedZone, setSelectedZone] = useState<FieldZone | null>(null);
  const [hoveredZone, setHoveredZone] = useState<FieldZone | null>(null);

  const getPlacementAtZone = (zone: FieldZone) =>
    placements.find(p => p.zone === zone);

  const getCaptainAtZone = (zone: FieldZone) =>
    captainPlacements?.find(p => p.zone === zone);

  const getFielderName = (playerId: string) => {
    const f = availableFielders.find(f => f.id === playerId);
    return f ? f.name.split(' ').pop() ?? f.name : '';
  };

  const handleZoneClick = useCallback((zone: FieldZone) => {
    if (readonly) return;

    if (selectedZone === zone) {
      // Remove fielder
      onPlacementChange(placements.filter(p => p.zone !== zone));
      setSelectedZone(null);
    } else if (getPlacementAtZone(zone)) {
      // Already has fielder — select it for moving
      setSelectedZone(zone);
    } else {
      // Place next available fielder
      const usedIds = new Set(placements.map(p => p.playerId));
      const next = availableFielders.find(f => !usedIds.has(f.id));
      if (!next) return;

      const newPlacements = [...placements, { zone, playerId: next.id }];
      onPlacementChange(newPlacements);
      setSelectedZone(null);
    }
  }, [placements, selectedZone, availableFielders, onPlacementChange, readonly]);

  const isWeakZone = (zone: FieldZone) => striker?.stats.weakZones?.includes(zone);
  const isStrongZone = (zone: FieldZone) => striker?.stats.strongZones?.includes(zone);

  return (
    <div className="relative w-full aspect-square max-w-[480px] mx-auto select-none">
      {/* SVG Cricket Oval */}
      <svg viewBox="0 0 100 100" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        {/* Outfield */}
        <ellipse cx="50" cy="52" rx="46" ry="44"
          fill="#1a4a2e" stroke="#2d7a4a" strokeWidth="0.5" />

        {/* 30-yard circle */}
        <ellipse cx="50" cy="52" rx="28" ry="26"
          fill="none" stroke="#2d7a4a" strokeWidth="0.4" strokeDasharray="1.5 1.5" opacity="0.6" />

        {/* Pitch */}
        <rect x="46" y="36" width="8" height="28" rx="1"
          fill="#c8a96e" stroke="#a08040" strokeWidth="0.3" />

        {/* Crease lines */}
        <line x1="44" y1="41" x2="56" y2="41" stroke="#fff" strokeWidth="0.4" />
        <line x1="44" y1="59" x2="56" y2="59" stroke="#fff" strokeWidth="0.4" />

        {/* Stumps */}
        <rect x="48.5" y="38" width="0.8" height="4" fill="#f5a623" />
        <rect x="50" y="38" width="0.8" height="4" fill="#f5a623" />
        <rect x="51.5" y="38" width="0.8" height="4" fill="#f5a623" />
        <rect x="48.5" y="56" width="0.8" height="4" fill="#f5a623" />
        <rect x="50" y="56" width="0.8" height="4" fill="#f5a623" />
        <rect x="51.5" y="56" width="0.8" height="4" fill="#f5a623" />

        {/* Batsman icon */}
        <circle cx="50" cy="44" r="1.5" fill="#f5a623" opacity="0.9" />

        {/* Zone overlays */}
        {ZONES.map(zone => {
          const { x, y } = FIELD_ZONE_COORDS[zone];
          const hasFielder = !!getPlacementAtZone(zone);
          const hasCaptain = showCaptain && !!getCaptainAtZone(zone);
          const isWeak = isWeakZone(zone);
          const isStrong = isStrongZone(zone);
          const isHovered = hoveredZone === zone;

          return (
            <g key={zone}>
              {/* Zone hint overlay */}
              {(isWeak || isStrong) && (
                <circle cx={x} cy={y} r="5"
                  fill={isWeak ? 'rgba(74,222,128,0.12)' : 'rgba(248,113,113,0.12)'}
                  stroke={isWeak ? 'rgba(74,222,128,0.3)' : 'rgba(248,113,113,0.3)'}
                  strokeWidth="0.3" />
              )}

              {/* Captain's zone (blue ghost) */}
              {hasCaptain && !hasFielder && (
                <circle cx={x} cy={y} r="3.5"
                  fill="rgba(59,130,246,0.25)"
                  stroke="rgba(59,130,246,0.6)"
                  strokeWidth="0.4" strokeDasharray="0.8 0.8" />
              )}

              {/* Clickable zone */}
              <circle
                cx={x} cy={y} r={isHovered && !readonly ? 4.5 : 4}
                fill={hasFielder ? 'rgba(245,166,35,0.2)' : 'rgba(255,255,255,0.03)'}
                stroke={hasFielder ? '#f5a623' : isHovered ? 'rgba(255,255,255,0.4)' : 'rgba(255,255,255,0.1)'}
                strokeWidth="0.3"
                style={{ cursor: readonly ? 'default' : 'pointer', transition: 'all 0.15s' }}
                onClick={() => handleZoneClick(zone)}
                onMouseEnter={() => setHoveredZone(zone)}
                onMouseLeave={() => setHoveredZone(null)}
              />

              {/* Fielder dot */}
              {hasFielder && (
                <g onClick={() => handleZoneClick(zone)} style={{ cursor: 'pointer' }}>
                  <circle cx={x} cy={y} r="3"
                    fill="#f5a623" stroke="#fff" strokeWidth="0.4" />
                  <text x={x} y={y + 0.8} textAnchor="middle"
                    fontSize="1.8" fill="#0a0e1a" fontWeight="bold">
                    {getFielderName(getPlacementAtZone(zone)!.playerId).charAt(0)}
                  </text>
                </g>
              )}

              {/* Zone label */}
              {isHovered && !hasFielder && (
                <text x={x} y={y - 5.5} textAnchor="middle"
                  fontSize="1.8" fill="rgba(255,255,255,0.8)" fontWeight="500">
                  {ZONE_LABELS[zone]}
                </text>
              )}
            </g>
          );
        })}
      </svg>

      {/* Legend */}
      {striker && (
        <div className="absolute bottom-0 left-0 right-0 flex justify-center gap-3 text-xs pb-1">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-green-400 opacity-60" />
            <span className="text-gray-400">Weak zone</span>
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-red-400 opacity-60" />
            <span className="text-gray-400">Strong zone</span>
          </span>
          {showCaptain && (
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-blue-400 opacity-60" />
              <span className="text-gray-400">Captain's field</span>
            </span>
          )}
        </div>
      )}

      {/* Placement count */}
      {!readonly && (
        <div className="absolute top-2 right-2 text-xs text-apl-gold font-mono bg-black/50 px-2 py-1 rounded">
          {placements.length}/6 fielders
        </div>
      )}
    </div>
  );
}
