export interface GrammarQuestStage {
  stage: number
  concept: string
  brokenSentence: string
  correctSentence: string
  options: string[]
  correctAnswer: string
  explanation?: string
}

export interface GrammarQuestGameState {
  currentStage: number
  score: number
  isPlaying: boolean
  isFinished: boolean
  selectedAnswer: string | null
}

