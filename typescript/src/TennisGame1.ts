import { TennisGame } from './TennisGame';
import { TennisScore, TennisScoreDrawMap, TennisScoreMap } from './TennisScore.type';

export class TennisGame1 implements TennisGame {
  private m_score1: TennisScore = 0;
  private m_score2: TennisScore = 0;
  private player1Name: string;
  private player2Name: string;

  constructor(player1Name: string, player2Name: string) {
    this.player1Name = player1Name;
    this.player2Name = player2Name;
  }

  wonPoint(playerName: string): void {
    if (playerName === this.player1Name)
      this.m_score1 += 1;
    else
      this.m_score2 += 1;
  }

  getScore(): string {
    let score: string = '';
    let tempScore: TennisScore = 0;
    const maxGameScore: TennisScore = 4

    if (this.m_score1 === this.m_score2) {
      score = this.handleDraw();
    }
    else if (this.m_score1 >= maxGameScore || this.m_score2 >= maxGameScore) {
      score = this.handleEndGame(score);
    }
    else {
      ({ tempScore, score } = this.calculateTempScore(tempScore, score));
    }
    return score;
  }

  private calculateTempScore(tempScore: TennisScore, score: string) {
    for (let i = 1; i < 3; i++) {
      if (i === 1) tempScore = this.m_score1;
      else { score += '-'; tempScore = this.m_score2; }
      score = this.appendScore(tempScore, score);
    }
    return { tempScore, score };
  }

  private appendScore(tempScore: TennisScore, score: string) {
    return score + TennisScoreMap[tempScore];
  }

  private handleDraw() {
    return TennisScoreDrawMap[this.m_score1];
  }

  private handleEndGame(score: string) {
    const minusResult: number = this.m_score1 - this.m_score2;
    if (minusResult === 1) score = `Advantage ${this.player1Name}`;
    else if (minusResult === -1) score = `Advantage ${this.player2Name}`;
    else if (minusResult >= 2) score = `Win for ${this.player1Name}`;
    else score = `Win for ${this.player2Name}`;
    return score;
  }
}
