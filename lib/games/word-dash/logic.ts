import type { WordDashStage, WordDashGameState } from './types'
import { SCORING } from '../constants'

export function calculateScore(
  isCorrect: boolean,
  timeLeft: number | undefined,
  totalTime: number | undefined,
  combo: number
): number {
  if (!isCorrect) return 0

  let points = SCORING.BASE_POINTS

  // Speed bonus (if timer exists)
  if (timeLeft !== undefined && totalTime !== undefined) {
    const speedRatio = timeLeft / totalTime
    points = Math.floor(points * (1 + speedRatio * SCORING.SPEED_MULTIPLIER))
  }

  // Combo bonus
  if (combo > 1) {
    points = Math.floor(points * (1 + (combo - 1) * 0.1 * SCORING.COMBO_MULTIPLIER))
  }

  // Perfect timing bonus (answered very quickly)
  if (timeLeft !== undefined && totalTime !== undefined) {
    const timeRatio = timeLeft / totalTime
    if (timeRatio > 0.8) {
      points += SCORING.PERFECT_BONUS
    }
  }

  return points
}

export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

export function getInitialGameState(): WordDashGameState {
  return {
    currentStage: 1,
    score: 0,
    combo: 0,
    timeLeft: undefined,
    isPlaying: false,
    isFinished: false,
  }
}

