import { TennisGame } from './TennisGame';

export class TennisGame5 implements TennisGame {
  private player2Name : string;
  private player1Name : string;
  private player1Score: number;
  private player2Score: number;

  constructor(player1Name: string, player2Name: string) {
    this.player1Name = player1Name;
    this.player2Name = player2Name;
    this.player1Score = 0;
    this.player2Score = 0;
  }

  getScore(): string {
    let p1 = this.player1Score;
    let p2 = this.player2Score;

    while (p1 > 4 || p2 > 4) {
      p1--;
      p2--;
    }

    const lookup = {
      0: {0: "Love-All",
        1: "Love-Fifteen",
        2: "Love-Thirty",
        3: "Love-Forty",
        4: `Win for ${this.player2Name}`},

      1: {0: "Fifteen-Love",
        1: "Fifteen-All",
        2: "Fifteen-Thirty",
        3: "Fifteen-Forty",
        4: `Win for ${this.player2Name}`},

      2: {0: "Thirty-Love",
        1: "Thirty-Fifteen",
        2: "Thirty-All",
        3: "Thirty-Forty",
        4: `Win for ${this.player2Name}`},

      3: {0: "Forty-Love",
        1: "Forty-Fifteen",
        2: "Forty-Thirty",
        3: "Deuce",
        4: `Advantage ${this.player2Name}`},

      4: {0: `Win for ${this.player1Name}`,
        1: `Win for ${this.player1Name}`,
        2: `Win for ${this.player1Name}`,
        3: `Advantage ${this.player1Name}`,
        4: `Deuce`}
    }

    // @ts-ignore
    return lookup[p1][p2]

  }

  wonPoint(playerName: string): void {
    if (playerName === this.player1Name)
      this.player1Score += 1;
    else
      this.player2Score += 1;
  }
}
