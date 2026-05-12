import { EventEmitter } from 'events';
import {
  MatchState, OverState, BallEvent, CaptainDecision,
  FieldPlacement, BowlerSelection, InningsPhase
} from '../types';
import {
  INITIAL_MATCH_STATE,
  HYDERABAD_PLAYERS,
  GUJARAT_PLAYERS,
  SIMULATED_CAPTAIN_DECISIONS
} from '../data/matchData';

// ─────────────────────────────────────────────
// Match Simulator — drives the mock live match
// ─────────────────────────────────────────────

export class MatchSimulator extends EventEmitter {
  private state: MatchState;
  private decisionTimer: NodeJS.Timeout | null = null;
  private overTimer: NodeJS.Timeout | null = null;
  private ballInterval: NodeJS.Timeout | null = null;
  private currentOverBalls: BallEvent[] = [];
  private decisionCountdown: NodeJS.Timeout | null = null;

  constructor() {
    super();
    this.state = JSON.parse(JSON.stringify(INITIAL_MATCH_STATE));
  }

  getState(): MatchState {
    return this.state;
  }

  start() {
    if (this.state.status !== 'waiting') return;
    this.state.status = 'live';
    this.emit('match_state', this.state);
    setTimeout(() => this.startNewOver(), 2000);
  }

  private getPhase(over: number): InningsPhase {
    if (over <= 6) return 'powerplay';
    if (over <= 15) return 'middle';
    return 'death';
  }

  private getCaptainDecision(overId: number): CaptainDecision {
    const planned = SIMULATED_CAPTAIN_DECISIONS.find(d => d.overId === overId);
    const bowlerPlanned = GUJARAT_PLAYERS.find(p => p.id === planned?.bowlerId);
    const zones = planned?.fieldEmphasis ?? ['mid-on', 'mid-off', 'cover', 'point', 'fine-leg', 'slip'];

    return {
      matchId: this.state.matchId,
      overId,
      fieldPlacement: {
        positions: zones.map((zone, i) => ({
          zone: zone as any,
          playerId: GUJARAT_PLAYERS[Math.min(5 + i, GUJARAT_PLAYERS.length - 1)].id
        }))
      },
      bowlerSelection: {
        playerId: bowlerPlanned?.id ?? 'gt-7',
        playerName: bowlerPlanned?.name ?? 'Mohammed Shami'
      },
      rationale: this.generateRationale(overId, planned?.bowlerId)
    };
  }

  private generateRationale(overId: number, bowlerId?: string): string {
    const rationales: Record<string, string> = {
      'gt-6': 'Rashid Khan in at a crucial phase — his leg-spin is tough to read for left-handers.',
      'gt-7': 'Shami opens with full swing, targeting the top of off-stump in the powerplay.',
      'gt-8': 'Joseph brings raw pace — the plan is short balls at the body.',
      'gt-9': 'Yash Dayal with the angle and swing, bowling into the pitch.',
      'gt-10': 'Noor Ahmad with his mystery spin, looking to slow the run-rate.',
      'gt-11': 'Sai Kishore flights it up, looking for the big drive.',
    };
    return rationales[bowlerId ?? ''] ?? 'Captain going with experience and match situation.';
  }

  private startNewOver() {
    const overId = this.state.currentOver + 1;
    if (overId > this.state.totalOvers) {
      this.endMatch();
      return;
    }

    this.state.currentOver = overId;
    this.state.phase = this.getPhase(overId);
    this.state.status = 'decision_window';
    this.state.decisionWindowOpen = true;
    this.state.decisionWindowSecondsLeft = 20;
    this.currentOverBalls = [];

    this.emit('over_starting', {
      overId,
      battingTeam: this.state.battingTeam,
      bowlingTeam: this.state.bowlingTeam,
      phase: this.state.phase
    });

    this.emit('decision_window_open', {
      overId,
      secondsLeft: 20,
      currentBatsmen: this.state.currentBatsmen,
      availableBowlers: this.state.availableBowlers
    });

    // Countdown tick
    let secondsLeft = 20;
    this.decisionCountdown = setInterval(() => {
      secondsLeft--;
      this.state.decisionWindowSecondsLeft = secondsLeft;
      this.emit('decision_tick', { secondsLeft, overId });
      if (secondsLeft <= 0) {
        clearInterval(this.decisionCountdown!);
        this.closeDecisionWindow(overId);
      }
    }, 1000);
  }

  private closeDecisionWindow(overId: number) {
    this.state.decisionWindowOpen = false;
    this.state.status = 'reveal';

    const captainDecision = this.getCaptainDecision(overId);
    this.state.captainDecision = captainDecision;

    this.emit('decision_window_closed', { overId });
    this.emit('captain_decision', captainDecision);

    // Start simulating balls after 3s reveal
    setTimeout(() => this.simulateOver(overId), 3000);
  }

  private simulateOver(overId: number) {
    this.state.status = 'live';
    let ballNum = 0;

    this.ballInterval = setInterval(() => {
      if (ballNum >= 6) {
        clearInterval(this.ballInterval!);
        this.completeOver(overId);
        return;
      }

      ballNum++;
      const ball = this.generateBall(ballNum, overId);
      this.currentOverBalls.push(ball);

      // Update match state
      this.state.score += ball.runs;
      if (ball.isWicket) {
        this.state.wickets++;
        this.rotateBatsmen();
      }
      this.state.runRate = this.state.score / this.state.currentOver;

      this.emit('ball_event', { ball, matchState: this.state });

      if (this.state.wickets >= 10) {
        clearInterval(this.ballInterval!);
        this.completeOver(overId);
      }
    }, 2500); // ball every 2.5s
  }

  private generateBall(ballNum: number, overId: number): BallEvent {
    const phase = this.state.phase;
    const striker = this.state.currentBatsmen.striker;

    // Weighted random based on phase
    const weights = phase === 'powerplay' ? [20, 35, 20, 10, 5, 8, 2] :
                    phase === 'death'     ? [15, 30, 20, 12, 8, 12, 3] :
                                           [25, 35, 22, 8,  3,  6, 1];
    // indices: 0=dot, 1=1run, 2=2runs, 3=3runs, 4=4, 5=4(boundary), 6=6
    const runsArr = [0, 1, 2, 3, 4, 4, 6];
    const total = weights.reduce((a, b) => a + b, 0);
    let rand = Math.random() * total;
    let idx = 0;
    for (let i = 0; i < weights.length; i++) {
      rand -= weights[i];
      if (rand <= 0) { idx = i; break; }
    }

    const runs = runsArr[idx];
    const isWicket = !runs && Math.random() < (phase === 'powerplay' ? 0.08 : 0.06);

    return {
      ball: ballNum,
      runs: isWicket ? 0 : runs,
      isWicket,
      isWide: false,
      isNoBall: false,
      bowler: this.state.captainDecision?.bowlerSelection.playerName ?? 'Bowler',
      batsman: striker.name,
      fieldZoneHit: striker.stats.strongZones?.[Math.floor(Math.random() * (striker.stats.strongZones.length ?? 1))]
    };
  }

  private rotateBatsmen() {
    const batting = this.state.battingTeam === 'Sunrisers Hyderabad' ? HYDERABAD_PLAYERS : GUJARAT_PLAYERS;
    const wicketCount = this.state.wickets;
    if (wicketCount < batting.length) {
      this.state.currentBatsmen.striker = batting[wicketCount + 1] ?? batting[batting.length - 1];
    }
  }

  private completeOver(overId: number) {
    const over: OverState = {
      overId,
      phase: this.state.phase,
      balls: this.currentOverBalls,
      totalRuns: this.currentOverBalls.reduce((s, b) => s + b.runs, 0),
      wickets: this.currentOverBalls.filter(b => b.isWicket).length,
      bowler: this.state.captainDecision?.bowlerSelection.playerName ?? '',
      isComplete: true
    };

    this.state.overHistory.push(over);
    this.emit('over_complete', { over, matchState: this.state });

    // Next over after 2s
    setTimeout(() => this.startNewOver(), 2000);
  }

  private endMatch() {
    this.state.status = 'completed';
    this.emit('match_completed', this.state);
  }

  reset() {
    if (this.decisionTimer) clearTimeout(this.decisionTimer);
    if (this.overTimer) clearTimeout(this.overTimer);
    if (this.ballInterval) clearInterval(this.ballInterval);
    if (this.decisionCountdown) clearInterval(this.decisionCountdown);
    this.state = JSON.parse(JSON.stringify(INITIAL_MATCH_STATE));
  }
}

export const matchSimulator = new MatchSimulator();
