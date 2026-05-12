import {
  UserDecision, CaptainDecision, TacticalScore,
  MatchState, FieldZone, Player
} from '../types';
import { HISTORICAL_MATCHUPS } from '../data/matchData';

// ─────────────────────────────────────────────
// APL Tactical Scoring Engine
// ─────────────────────────────────────────────

export class ScoringEngine {

  /**
   * Score a fan's decision vs the captain's actual call
   */
  scoreDecision(
    userDecision: UserDecision,
    captainDecision: CaptainDecision,
    matchState: MatchState
  ): TacticalScore {
    const breakdown: string[] = [];

    // 1. Bowler Matchup Score (0-30)
    const bowlerScore = this.scoreBowlerMatchup(
      userDecision.bowlerSelection.playerId,
      matchState.currentBatsmen.striker.id,
      matchState.phase,
      breakdown
    );

    // 2. Field Placement Score (0-25)
    const fieldScore = this.scoreFieldPlacement(
      userDecision.fieldPlacement.positions.map(p => p.zone),
      matchState.currentBatsmen.striker,
      matchState.phase,
      breakdown
    );

    // 3. Pressure Read Score (0-20)
    const pressureScore = this.scorePressureRead(
      userDecision,
      matchState,
      breakdown
    );

    // 4. Economy Defense Score (0-15)
    const economyScore = this.scoreEconomyDefense(
      userDecision.bowlerSelection.playerId,
      matchState,
      breakdown
    );

    // 5. Captain Match Bonus (0-10)
    const captainBonus = this.scoreCaptainMatch(
      userDecision,
      captainDecision,
      breakdown
    );

    const total = Math.round(bowlerScore + fieldScore + pressureScore + economyScore + captainBonus);

    return {
      userId: userDecision.userId,
      overId: userDecision.overId,
      bowlerMatchupScore: Math.round(bowlerScore),
      fieldPlacementScore: Math.round(fieldScore),
      pressureReadScore: Math.round(pressureScore),
      economyDefenseScore: Math.round(economyScore),
      captainMatchBonus: Math.round(captainBonus),
      total: Math.min(100, total),
      breakdown
    };
  }

  private scoreBowlerMatchup(
    bowlerId: string,
    batsmanId: string,
    phase: string,
    breakdown: string[]
  ): number {
    const matchups = HISTORICAL_MATCHUPS[bowlerId];
    if (!matchups) {
      breakdown.push('❌ Bowler matchup: No historical data (10/30)');
      return 10;
    }

    const probability = matchups[batsmanId] ?? 0.14;

    // Phase multiplier — spinners more valuable in middle, pacers in death/powerplay
    let score = probability * 120; // scale 0.12–0.25 → 14–30

    // Clamp to 0–30
    score = Math.max(0, Math.min(30, score));

    if (probability >= 0.22) {
      breakdown.push(`✅ Bowler matchup: Excellent choice vs this batsman (${Math.round(score)}/30)`);
    } else if (probability >= 0.17) {
      breakdown.push(`👍 Bowler matchup: Good choice vs this batsman (${Math.round(score)}/30)`);
    } else {
      breakdown.push(`⚠️ Bowler matchup: Sub-optimal choice vs this batsman (${Math.round(score)}/30)`);
    }

    return score;
  }

  private scoreFieldPlacement(
    userZones: FieldZone[],
    striker: Player,
    phase: string,
    breakdown: string[]
  ): number {
    const weakZones = striker.stats.weakZones ?? [];
    const strongZones = striker.stats.strongZones ?? [];

    // Count how many weak zones are covered
    const weakZonesCovered = userZones.filter(z => weakZones.includes(z)).length;
    // Count how many strong zones have defense
    const strongZonesCovered = userZones.filter(z => strongZones.includes(z)).length;

    const weakCoverage = weakZones.length > 0 ? weakZonesCovered / weakZones.length : 0;
    const strongDefense = strongZones.length > 0 ? strongZonesCovered / strongZones.length : 0;

    // Phase adjustment: death overs need boundary protection
    let score = (weakCoverage * 15) + (strongDefense * 10);

    if (phase === 'death') {
      // In death overs, boundary protection matters more
      const boundaryZones: FieldZone[] = ['deep-fine-leg', 'deep-square-leg', 'long-on', 'long-off', 'deep-cover', 'deep-point', 'deep-third-man'];
      const boundaryCount = userZones.filter(z => boundaryZones.includes(z)).length;
      score += Math.min(5, boundaryCount * 1.5);
      if (boundaryCount >= 3) {
        breakdown.push(`✅ Field: Good boundary protection in death overs (${Math.round(score)}/25)`);
      }
    } else if (phase === 'powerplay') {
      // Powerplay: catching positions matter
      const catchingZones: FieldZone[] = ['slip', 'gully', 'cover', 'point'];
      const catchingCount = userZones.filter(z => catchingZones.includes(z)).length;
      score += Math.min(5, catchingCount * 1.5);
    }

    score = Math.max(0, Math.min(25, score));

    if (weakCoverage >= 0.6) {
      breakdown.push(`✅ Field: Effectively plugging batsman's weak zones (${Math.round(score)}/25)`);
    } else {
      breakdown.push(`⚠️ Field: Not fully targeting batsman's weak zones (${Math.round(score)}/25)`);
    }

    return score;
  }

  private scorePressureRead(
    decision: UserDecision,
    state: MatchState,
    breakdown: string[]
  ): number {
    let score = 10; // base

    const rrr = state.requiredRunRate;
    const crr = state.runRate;

    if (state.innings === 2 && rrr && crr) {
      const gap = rrr - crr;

      if (gap > 3) {
        // Batting team needs big hits — bowling team should set defensive fields
        const boundaryZones: FieldZone[] = ['deep-fine-leg', 'deep-square-leg', 'long-on', 'long-off', 'deep-cover', 'deep-point'];
        const hasBoundaryDefense = decision.fieldPlacement.positions.some(p => boundaryZones.includes(p.zone));
        if (hasBoundaryDefense) {
          score += 10;
          breakdown.push(`✅ Pressure: Correctly set boundary defense when RRR is high (${score}/20)`);
        } else {
          breakdown.push(`⚠️ Pressure: Should protect boundaries when batting team needs big hits (${score}/20)`);
        }
      } else if (gap < -2) {
        // Batting team is ahead — wickets matter more
        const catchingZones: FieldZone[] = ['slip', 'gully', 'cover', 'point', 'mid-off'];
        const hasCatching = decision.fieldPlacement.positions.some(p => catchingZones.includes(p.zone));
        if (hasCatching) {
          score += 10;
          breakdown.push(`✅ Pressure: Correctly attacked when batting team is ahead (${score}/20)`);
        } else {
          breakdown.push(`⚠️ Pressure: Should attack when batting team is comfortable (${score}/20)`);
        }
      } else {
        score += 7;
        breakdown.push(`👍 Pressure: Balanced read of the game situation (${score}/20)`);
      }
    } else {
      // First innings — phase-based
      if (state.phase === 'powerplay') {
        score += 6;
        breakdown.push(`👍 Pressure: Powerplay read is contextual (${score}/20)`);
      } else if (state.phase === 'death') {
        score += 8;
        breakdown.push(`👍 Pressure: Death over tactics applied (${score}/20)`);
      } else {
        score += 7;
        breakdown.push(`👍 Pressure: Middle overs tactical read (${score}/20)`);
      }
    }

    return Math.max(0, Math.min(20, score));
  }

  private scoreEconomyDefense(
    bowlerId: string,
    state: MatchState,
    breakdown: string[]
  ): number {
    const bowler = state.availableBowlers.find(b => b.id === bowlerId);
    if (!bowler) {
      breakdown.push('⚠️ Economy: Chosen bowler not available (5/15)');
      return 5;
    }

    const economy = bowler.stats.bowlingEconomy ?? 9.0;

    let score: number;
    if (economy <= 7.0) {
      score = 15;
      breakdown.push(`✅ Economy: Chose a very economical bowler (${economy}) (15/15)`);
    } else if (economy <= 8.0) {
      score = 11;
      breakdown.push(`👍 Economy: Decent economy bowler (${economy}) (11/15)`);
    } else if (economy <= 9.0) {
      score = 7;
      breakdown.push(`⚠️ Economy: Average economy (${economy}) (7/15)`);
    } else {
      score = 4;
      breakdown.push(`❌ Economy: Expensive bowler choice (${economy}) (4/15)`);
    }

    return score;
  }

  private scoreCaptainMatch(
    user: UserDecision,
    captain: CaptainDecision,
    breakdown: string[]
  ): number {
    const bowlerMatch = user.bowlerSelection.playerId === captain.bowlerSelection.playerId;

    if (bowlerMatch) {
      breakdown.push('🎯 CAPTAIN MATCH: You chose the exact same bowler as the captain! (+10)');
      return 10;
    }

    // Partial match — same field philosophy
    const userZones = new Set(user.fieldPlacement.positions.map(p => p.zone));
    const captainZones = new Set(captain.fieldPlacement.positions.map(p => p.zone));
    const overlap = [...userZones].filter(z => captainZones.has(z)).length;
    const similarity = overlap / Math.max(userZones.size, captainZones.size);

    if (similarity >= 0.5) {
      breakdown.push(`🤝 Field philosophy matches captain's (~${Math.round(similarity * 100)}% similar) (+5)`);
      return 5;
    }

    breakdown.push('📊 Different approach from captain — divergent tactics (0/10)');
    return 0;
  }
}

export const scoringEngine = new ScoringEngine();
