import { GAME_IDS, type GameId } from './constants'

export interface GameProgress {
  gameId: GameId
  currentStage: number
  bestScore: number
  completedStages: number[]
  lastPlayed?: number
}

const STORAGE_PREFIX = 'zen_game_'

function getStorageKey(gameId: GameId): string {
  return `${STORAGE_PREFIX}${gameId}`
}

export function saveGameProgress(
  gameId: GameId,
  stage: number,
  score: number
): void {
  if (typeof window === 'undefined') return

  const key = getStorageKey(gameId)
  const existing = getGameProgress(gameId)

  const updated: GameProgress = {
    gameId,
    currentStage: Math.max(existing.currentStage, stage),
    bestScore: Math.max(existing.bestScore, score),
    completedStages: [
      ...new Set([...existing.completedStages, stage]),
    ].sort((a, b) => a - b),
    lastPlayed: Date.now(),
  }

  try {
    localStorage.setItem(key, JSON.stringify(updated))
  } catch (error) {
    console.error('Failed to save game progress:', error)
  }
}

export function getGameProgress(gameId: GameId): GameProgress {
  if (typeof window === 'undefined') {
    return {
      gameId,
      currentStage: 1,
      bestScore: 0,
      completedStages: [],
    }
  }

  const key = getStorageKey(gameId)
  const stored = localStorage.getItem(key)

  if (!stored) {
    return {
      gameId,
      currentStage: 1,
      bestScore: 0,
      completedStages: [],
    }
  }

  try {
    const parsed = JSON.parse(stored) as GameProgress
    return {
      ...parsed,
      gameId, // Ensure gameId matches
    }
  } catch (error) {
    console.error('Failed to parse game progress:', error)
    return {
      gameId,
      currentStage: 1,
      bestScore: 0,
      completedStages: [],
    }
  }
}

export function clearGameProgress(gameId: GameId): void {
  if (typeof window === 'undefined') return

  const key = getStorageKey(gameId)
  try {
    localStorage.removeItem(key)
  } catch (error) {
    console.error('Failed to clear game progress:', error)
  }
}

export function getAllGameProgress(): Record<GameId, GameProgress> {
  return {
    [GAME_IDS.WORD_DASH]: getGameProgress(GAME_IDS.WORD_DASH),
    [GAME_IDS.GRAMMAR_QUEST]: getGameProgress(GAME_IDS.GRAMMAR_QUEST),
    [GAME_IDS.MATCH_WORDS]: getGameProgress(GAME_IDS.MATCH_WORDS),
  }
}

