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

  private isDraw() {
    return this.m_score1 === this.m_score2;
  }

  private isEndGame() {
    const maxGameScore: TennisScore = 4
    return this.m_score1 >= maxGameScore || this.m_score2 >= maxGameScore
  }

  wonPoint(playerName: string): void {
    if (playerName === this.player1Name)
      this.m_score1 += 1;
    else
      this.m_score2 += 1;
  }

  getScore(): string {
    let score: string = '';
    if (this.isDraw()) return this.handleDraw();
    if (this.isEndGame()) return this.handleEndGame(score);
    return this.calculateTempScore(score)
  }

  private calculateTempScore(score: string) {
    score = this.appendScore(this.m_score1, score);
    score += '-';
    score = this.appendScore(this.m_score2, score);
    return score;
  }

  private appendScore(tempScore: TennisScore, score: string) {
    return score + TennisScoreMap[tempScore];
  }

  private handleDraw() {
    return TennisScoreDrawMap[this.m_score1];
  }

  private handleEndGame(score: string) {
    const scoreDifference: number = this.m_score1 - this.m_score2;
    if (this.player1HasAdvantage(scoreDifference)) score = `Advantage ${this.player1Name}`;
    else if (this.player2HasAdvantage(scoreDifference)) score = `Advantage ${this.player2Name}`;
    else if (this.player1Wins(scoreDifference)) score = `Win for ${this.player1Name}`;
    else score = `Win for ${this.player2Name}`;
    return score;
  }
  
  private player1HasAdvantage(diff: number): boolean {
    return diff === 1;
  }
  
  private player2HasAdvantage(diff: number): boolean {
    return diff === -1;
  }
  
  private player1Wins(diff: number): boolean {
    return diff >= 2;
  }
}
