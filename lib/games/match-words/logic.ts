import type { MatchWordsGameState } from './types'
import { SCORING } from '../constants'

export function calculateScore(isCorrect: boolean, level: number): number {
  if (!isCorrect) return 0
  const basePoints = SCORING.BASE_POINTS
  const levelMultiplier = 1 + (level - 1) * 0.1
  return Math.floor(basePoints * levelMultiplier)
}

export function getInitialGameState(): MatchWordsGameState {
  return {
    currentLevel: 1,
    score: 0,
    isPlaying: false,
    isFinished: false,
    selectedOption: null,
    isMatched: false,
  }
}

