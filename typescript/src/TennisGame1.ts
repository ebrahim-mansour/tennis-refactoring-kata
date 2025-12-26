import { TennisGame } from './TennisGame';

export class TennisGame1 implements TennisGame {
  private m_score1: number = 0;
  private m_score2: number = 0;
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
    let tempScore: number = 0;
    if (this.m_score1 === this.m_score2) {
      score = this.handleDraw(score);
    }
    else if (this.m_score1 >= 4 || this.m_score2 >= 4) {
      score = this.handleEndGame(score);
    }
    else {
      ({ tempScore, score } = this.handleTempScore(tempScore, score));
    }
    return score;
  }

  private handleTempScore(tempScore: number, score: string) {
    for (let i = 1; i < 3; i++) {
      if (i === 1) tempScore = this.m_score1;
      else { score += '-'; tempScore = this.m_score2; }
      score = this.mapScore(tempScore, score);
    }
    return { tempScore, score };
  }

  private mapScore(tempScore: number, score: string) {
    switch (tempScore) {
      case 0:
        score += 'Love';
        break;
      case 1:
        score += 'Fifteen';
        break;
      case 2:
        score += 'Thirty';
        break;
      case 3:
        score += 'Forty';
        break;
    }
    return score;
  }

  private handleDraw(score: string) {
    switch (this.m_score1) {
      case 0:
        score = 'Love-All';
        break;
      case 1:
        score = 'Fifteen-All';
        break;
      case 2:
        score = 'Thirty-All';
        break;
      default:
        score = 'Deuce';
        break;

    }
    return score;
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
