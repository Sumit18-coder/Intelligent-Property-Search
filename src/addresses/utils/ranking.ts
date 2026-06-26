export interface RankInput {
  streetSimilarity: number;
  citySimilarity: number;
  zipMatch: boolean;
  houseMatch: boolean;
  stateMatch: boolean;
}

export function calculateScore(input: RankInput): number {
  let score = 0;

  // Similarity contributes up to 80 points
  score += input.streetSimilarity * 60;
  score += input.citySimilarity * 20;

  // Exact matches add bonus points
  if (input.houseMatch) score += 15;
  if (input.zipMatch) score += 10;
  if (input.stateMatch) score += 5;

  return score;
}