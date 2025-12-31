export interface WordDashStage {
  stage: number
  question: string
  choices: string[]
  correctAnswer: string
  timer?: number // in seconds, undefined means no timer
  difficulty: 'easy' | 'medium' | 'hard'
  type: 'basic' | 'verb-noun' | 'synonym' | 'similar' | 'mixed' | 'speed'
}

export interface WordDashGameState {
  currentStage: number
  score: number
  combo: number
  timeLeft?: number
  isPlaying: boolean
  isFinished: boolean
}

