export type TennisScore = 0 | 1 | 2 | 3 | 4;

export const TennisScoreMap: Partial<Record<TennisScore, string>> = {
  0: 'Love',
  1: 'Fifteen',
  2: 'Thirty',
  3: 'Forty',
};

export const TennisScoreDrawMap: Record<TennisScore, string> = {
  0: 'Love-All',
  1: 'Fifteen-All',
  2: 'Thirty-All',
  3: 'Deuce',
  4: 'Deuce',
}