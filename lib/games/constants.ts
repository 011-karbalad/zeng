export const GAME_IDS = {
  WORD_DASH: 'word-dash',
  GRAMMAR_QUEST: 'grammar-quest',
  MATCH_WORDS: 'match-words',
} as const

export const DEFAULT_TIMERS = {
  WORD_DASH_STAGE_3: 10, // seconds
  WORD_DASH_STAGE_7: 7, // seconds
  WORD_DASH_STAGE_10: 5, // seconds
} as const

export const SCORING = {
  BASE_POINTS: 100,
  SPEED_MULTIPLIER: 1.5,
  COMBO_MULTIPLIER: 1.2,
  PERFECT_BONUS: 50,
} as const

export const PASS_THRESHOLDS = {
  VOICE_MATCH: 70, // percentage
} as const

export type GameId = typeof GAME_IDS[keyof typeof GAME_IDS]

