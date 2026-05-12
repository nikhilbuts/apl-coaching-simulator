import { TacticalScore, UserScore, LeaderboardEntry } from '../types';

// ─────────────────────────────────────────────
// In-memory leaderboard (backed by Supabase)
// ─────────────────────────────────────────────

export class LeaderboardService {
  private scores: Map<string, UserScore> = new Map();

  addUser(userId: string, name: string) {
    if (!this.scores.has(userId)) {
      this.scores.set(userId, {
        userId,
        name,
        totalScore: 0,
        overScores: [],
        rank: 0
      });
    }
  }

  updateScore(tacticalScore: TacticalScore, name: string) {
    const existing = this.scores.get(tacticalScore.userId);
    if (!existing) {
      this.scores.set(tacticalScore.userId, {
        userId: tacticalScore.userId,
        name,
        totalScore: tacticalScore.total,
        overScores: [tacticalScore],
        rank: 0
      });
    } else {
      existing.totalScore += tacticalScore.total;
      existing.overScores.push(tacticalScore);
    }
    return this.getLeaderboard();
  }

  getLeaderboard(): LeaderboardEntry[] {
    const sorted = Array.from(this.scores.values())
      .sort((a, b) => b.totalScore - a.totalScore);

    return sorted.map((user, index) => {
      const prevRank = user.rank;
      user.rank = index + 1;
      const lastScore = user.overScores[user.overScores.length - 1]?.total ?? 0;

      return {
        rank: index + 1,
        userId: user.userId,
        name: user.name,
        totalScore: user.totalScore,
        lastOverScore: lastScore,
        trend: prevRank === 0 ? 'same' :
               index + 1 < prevRank ? 'up' :
               index + 1 > prevRank ? 'down' : 'same'
      };
    });
  }

  getUserScore(userId: string): UserScore | undefined {
    return this.scores.get(userId);
  }
}

export const leaderboardService = new LeaderboardService();
