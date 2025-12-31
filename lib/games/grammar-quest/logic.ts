import type { GrammarQuestGameState } from './types'
import { SCORING } from '../constants'

export function calculateScore(isCorrect: boolean): number {
  if (!isCorrect) return 0
  return SCORING.BASE_POINTS
}

export function getInitialGameState(): GrammarQuestGameState {
  return {
    currentStage: 1,
    score: 0,
    isPlaying: false,
    isFinished: false,
    selectedAnswer: null,
  }
}

