export interface MatchWordsLevel {
  level: number
  englishWord: string
  options: Array<{
    id: string
    text?: string
    image?: string
    isCorrect: boolean
  }>
  difficulty: 'easy' | 'medium' | 'hard'
  type: 'text' | 'image' | 'mixed'
}

export interface MatchWordsGameState {
  currentLevel: number
  score: number
  isPlaying: boolean
  isFinished: boolean
  selectedOption: string | null
  isMatched: boolean
}

