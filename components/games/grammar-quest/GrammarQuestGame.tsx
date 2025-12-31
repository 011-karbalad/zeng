'use client'

import { useState, useEffect } from 'react'
import { SentenceFixer } from './SentenceFixer'
import { QuestMap } from './QuestMap'
import { GameProgressBar } from '../shared/GameProgressBar'
import { GameFeedback } from '../shared/GameFeedback'
import { ScoreDisplay } from '../shared/ScoreDisplay'
import { Button } from '@/components/ui/button'
import { Check, X } from 'lucide-react'
import {
  getStageByNumber,
  getTotalStages,
  getShuffledOptions,
} from '@/lib/games/grammar-quest/data'
import {
  calculateScore,
  getInitialGameState,
} from '@/lib/games/grammar-quest/logic'
import { saveGameProgress } from '@/lib/games/storage'
import { GAME_IDS } from '@/lib/games/constants'
import type { GrammarQuestStage, GrammarQuestGameState } from '@/lib/games/grammar-quest/types'

export function GrammarQuestGame() {
  const [gameState, setGameState] = useState<GrammarQuestGameState>(
    getInitialGameState()
  )
  const [currentStageData, setCurrentStageData] = useState<
    GrammarQuestStage | undefined
  >(undefined)
  const [shuffledOptions, setShuffledOptions] = useState<string[]>([])
  const [feedback, setFeedback] = useState<boolean | null>(null)
  const [completedStages, setCompletedStages] = useState<number[]>([])
  const [showExplanation, setShowExplanation] = useState(false)
  const [showResult, setShowResult] = useState(false)
  const [earnedPoints, setEarnedPoints] = useState(0)

  // Load stage data
  useEffect(() => {
    const stage = getStageByNumber(gameState.currentStage)
    if (stage) {
      setCurrentStageData(stage)
      setShuffledOptions(getShuffledOptions(stage))
      setGameState((prev: GrammarQuestGameState) => ({ ...prev, selectedAnswer: null }))
      setShowExplanation(false)
    }
  }, [gameState.currentStage])

  const handleAnswer = (answer: string) => {
    if (!currentStageData || feedback !== null || showResult) return

    setGameState((prev: GrammarQuestGameState) => ({ ...prev, selectedAnswer: answer }))
    const isCorrect = answer === currentStageData.correctAnswer
    setFeedback(isCorrect)
    setShowExplanation(true)

    if (isCorrect) {
      const points = calculateScore(true)
      setEarnedPoints(points)
      setGameState((prev: GrammarQuestGameState) => ({
        ...prev,
        score: prev.score + points,
      }))
      setCompletedStages((prev) => [...prev, gameState.currentStage])
    } else {
      setEarnedPoints(0)
    }

    // Show result screen
    setTimeout(() => {
      setShowResult(true)
      setFeedback(null)
    }, 1000)
  }

  const handleContinue = () => {
    if (gameState.currentStage < getTotalStages()) {
      setGameState((prev: GrammarQuestGameState) => ({
        ...prev,
        currentStage: prev.currentStage + 1,
        isPlaying: false,
        selectedAnswer: null,
      }))
      setShowResult(false)
      setShowExplanation(false)
      setEarnedPoints(0)
    } else {
      // Game finished
      setGameState((prev: GrammarQuestGameState) => ({
        ...prev,
        isFinished: true,
        isPlaying: false,
      }))
      saveGameProgress(
        GAME_IDS.GRAMMAR_QUEST,
        getTotalStages(),
        gameState.score + earnedPoints
      )
    }
  }

  const startGame = () => {
    setGameState((prev: GrammarQuestGameState) => ({ ...prev, isPlaying: true }))
  }

  const resetGame = () => {
    setGameState(getInitialGameState())
    setFeedback(null)
    setCompletedStages([])
    setShowExplanation(false)
    setShowResult(false)
    setEarnedPoints(0)
  }

  if (!currentStageData) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-white/60">Loading...</div>
      </div>
    )
  }

  if (gameState.isFinished) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-6">
        <h2 className="text-4xl font-black">Quest Complete!</h2>
        <div className="text-2xl font-bold text-[#00C853]">
          Final Score: {gameState.score.toLocaleString()}
        </div>
        <Button
          onClick={resetGame}
          className="bg-[#00C853] hover:bg-[#00C853]/80 text-white px-8 py-6 text-lg font-bold"
        >
          Play Again
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <ScoreDisplay score={gameState.score} />
      </div>

      <QuestMap
        currentStage={gameState.currentStage}
        totalStages={getTotalStages()}
        completedStages={completedStages}
      />

      {!gameState.isPlaying ? (
        <div className="flex flex-col items-center justify-center min-h-[300px] space-y-6">
          <div className="text-center space-y-4">
            <h3 className="text-2xl font-bold">Stage {gameState.currentStage}</h3>
            <p className="text-lg text-white/80">{currentStageData.concept}</p>
            <p className="text-sm text-white/60">
              Fix the grammar mistake in the sentence
            </p>
          </div>
          <Button
            onClick={startGame}
            className="bg-[#00C853] hover:bg-[#00C853]/80 text-white px-8 py-6 text-lg font-bold"
          >
            Start Stage
          </Button>
        </div>
      ) : showResult ? (
        <div className="flex flex-col items-center justify-center min-h-[400px] space-y-6">
          <div className="text-center space-y-4">
            {gameState.selectedAnswer === currentStageData.correctAnswer ? (
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="w-16 h-16 rounded-full bg-[#00C853] flex items-center justify-center">
                  <Check className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-3xl font-black text-[#00C853]">Correct!</h3>
              </div>
            ) : (
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="w-16 h-16 rounded-full bg-red-500 flex items-center justify-center">
                  <X className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-3xl font-black text-red-400">Incorrect</h3>
              </div>
            )}
            <div className="bg-white/5 rounded-lg p-6 border border-white/10 space-y-4">
              <div className="space-y-2">
                <p className="text-lg text-white/80">Your answer: <span className={`font-bold ${gameState.selectedAnswer === currentStageData.correctAnswer ? 'text-[#00C853]' : 'text-red-400'}`}>{gameState.selectedAnswer || 'No answer'}</span></p>
                <p className="text-lg text-white/80">Correct answer: <span className="font-bold text-[#00C853]">{currentStageData.correctAnswer}</span></p>
                <p className="text-lg text-white/80">Correct sentence: <span className="font-bold text-[#00C853]">{currentStageData.correctSentence}</span></p>
                {earnedPoints > 0 && (
                  <p className="text-lg text-white/80">Points earned: <span className="font-bold text-[#00C853]">+{earnedPoints}</span></p>
                )}
              </div>
              {currentStageData.explanation && (
                <div className="bg-[#00C853]/10 border border-[#00C853]/30 rounded-lg p-4 mt-4">
                  <p className="text-sm text-white/90">{currentStageData.explanation}</p>
                </div>
              )}
            </div>
          </div>
          <Button
            onClick={handleContinue}
            className="bg-[#00C853] hover:bg-[#00C853]/80 text-white px-8 py-6 text-lg font-bold"
          >
            {gameState.currentStage < getTotalStages() ? 'Continue' : 'Finish Game'}
          </Button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="text-center">
            <div className="inline-block px-4 py-2 bg-white/10 rounded-lg mb-4">
              <span className="text-sm font-medium text-white/80">
                {currentStageData.concept}
              </span>
            </div>
          </div>

          <SentenceFixer
            stage={currentStageData}
            selectedAnswer={gameState.selectedAnswer}
            onSelect={handleAnswer}
            disabled={feedback !== null || showResult}
            showCorrect={showExplanation}
          />
        </div>
      )}

      <GameProgressBar
        current={gameState.currentStage}
        total={getTotalStages()}
      />

      <GameFeedback isCorrect={feedback} />
    </div>
  )
}

