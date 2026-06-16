export const QUIZ_CONFIG = {
  amount: 30,
  category: 12,
  categoryLabel: 'ENTERTAINMENT: MUSIC',
  difficulty: 'hard' as const,
  difficultyLabel: 'HARD',
  timePerQuestion: 10,
} as const

export function pointsFor(timeLeft: number): number {
  return 100 + timeLeft * 10
}
