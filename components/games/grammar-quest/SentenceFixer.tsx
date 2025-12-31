'use client'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { GrammarQuestStage } from '@/lib/games/grammar-quest/types'

interface SentenceFixerProps {
  stage: GrammarQuestStage
  selectedAnswer: string | null
  onSelect: (answer: string) => void
  disabled?: boolean
  showCorrect?: boolean
}

export function SentenceFixer({
  stage,
  selectedAnswer,
  onSelect,
  disabled = false,
  showCorrect = false,
}: SentenceFixerProps) {
  const sentenceParts = stage.brokenSentence.split(/\s+/)
  const wrongWordIndex = sentenceParts.findIndex(
    (word) => !stage.correctSentence.includes(word)
  )

  return (
    <div className="space-y-6">
      <div className="bg-white/5 rounded-lg p-6 border border-white/10">
        <p className="text-lg text-white/80 mb-2">Fix this sentence:</p>
        <p className="text-2xl font-medium leading-relaxed">
          {sentenceParts.map((word, index) => {
            const isWrong = index === wrongWordIndex
            return (
              <span
                key={index}
                className={cn(
                  isWrong && 'bg-red-500/20 px-2 py-1 rounded',
                  isWrong && showCorrect && 'bg-[#00C853]/20'
                )}
              >
                {word}{' '}
              </span>
            )
          })}
        </p>
      </div>

      <div className="space-y-3">
        <p className="text-sm text-white/60 font-medium">
          Select the correct word:
        </p>
        <div className="grid grid-cols-2 gap-3">
          {stage.options.map((option, index) => {
            const isSelected = selectedAnswer === option
            const isCorrect = option === stage.correctAnswer
            const showResult = showCorrect && isSelected

            return (
              <Button
                key={index}
                onClick={() => onSelect(option)}
                disabled={disabled}
                className={cn(
                  'py-4 text-lg font-medium transition-all duration-200',
                  'bg-white/10 hover:bg-white/20 text-white border-2 border-white/20',
                  'hover:border-white/40',
                  'disabled:opacity-50 disabled:cursor-not-allowed',
                  isSelected && !showCorrect && 'bg-[#00C853]/20 border-[#00C853]',
                  showResult && isCorrect && 'bg-[#00C853] border-[#00C853]',
                  showResult && !isCorrect && 'bg-red-500 border-red-500'
                )}
              >
                {option}
              </Button>
            )
          })}
        </div>
      </div>

      {showCorrect && stage.explanation && (
        <div className="bg-[#00C853]/10 border border-[#00C853]/30 rounded-lg p-4">
          <p className="text-sm text-white/90">{stage.explanation}</p>
        </div>
      )}
    </div>
  )
}

