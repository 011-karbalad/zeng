'use client'

import { useState, useEffect, useCallback } from 'react'
import { WordChoice } from './WordChoice'
import { StageIndicator } from './StageIndicator'
import { GameProgressBar } from '../shared/GameProgressBar'
import { GameFeedback } from '../shared/GameFeedback'
import { GameTimer } from '../shared/GameTimer'
import { ScoreDisplay } from '../shared/ScoreDisplay'
import { Button } from '@/components/ui/button'
import { Check, X } from 'lucide-react'
import {
  getStageByNumber,
  getTotalStages,
} from '@/lib/games/word-dash/data'
import {
  calculateScore,
  getInitialGameState,
  shuffleArray,
  type WordDashGameState,
} from '@/lib/games/word-dash/logic'
import { saveGameProgress } from '@/lib/games/storage'
import { GAME_IDS } from '@/lib/games/constants'
import type { WordDashStage } from '@/lib/games/word-dash/types'

export function WordDashGame() {
  const [gameState, setGameState] = useState<WordDashGameState>(
    getInitialGameState()
  )
  const [currentStageData, setCurrentStageData] = useState<
    WordDashStage | undefined
  >(undefined)
  const [shuffledChoices, setShuffledChoices] = useState<string[]>([])
  const [feedback, setFeedback] = useState<boolean | null>(null)
  const [completedStages, setCompletedStages] = useState<number[]>([])
  const [showResult, setShowResult] = useState(false)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [earnedPoints, setEarnedPoints] = useState(0)

  // Load stage data
  useEffect(() => {
    const stage = getStageByNumber(gameState.currentStage)
    if (stage) {
      setCurrentStageData(stage)
      setShuffledChoices(shuffleArray(stage.choices))
      if (stage.timer) {
        setGameState((prev) => ({ ...prev, timeLeft: stage.timer }))
      } else {
        setGameState((prev) => ({ ...prev, timeLeft: undefined }))
      }
    }
  }, [gameState.currentStage])

  // Timer countdown
  useEffect(() => {
    if (
      !gameState.isPlaying ||
      gameState.isFinished ||
      gameState.timeLeft === undefined ||
      gameState.timeLeft <= 0
    ) {
      return
    }

    const timer = setInterval(() => {
      setGameState((prev) => {
        if (prev.timeLeft === undefined || prev.timeLeft <= 0) {
          return prev
        }
        const newTime = prev.timeLeft - 1
        if (newTime <= 0) {
          // Time's up - wrong answer
          handleAnswer('')
          return { ...prev, timeLeft: 0 }
        }
        return { ...prev, timeLeft: newTime }
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [gameState.isPlaying, gameState.isFinished, gameState.timeLeft])

  const handleAnswer = useCallback(
    (answer: string) => {
      if (!currentStageData || feedback !== null || showResult) return

      const isCorrect = answer === currentStageData.correctAnswer
      setSelectedAnswer(answer)
      setFeedback(isCorrect)

      if (isCorrect) {
        const points = calculateScore(
          true,
          gameState.timeLeft,
          currentStageData.timer,
          gameState.combo + 1
        )
        setEarnedPoints(points)
        setGameState((prev) => ({
          ...prev,
          score: prev.score + points,
          combo: prev.combo + 1,
        }))
        setCompletedStages((prev) => [...prev, gameState.currentStage])
      } else {
        setEarnedPoints(0)
        setGameState((prev) => ({
          ...prev,
          combo: 0,
        }))
      }

      // Show result screen
      setTimeout(() => {
        setShowResult(true)
        setFeedback(null)
      }, 1000)
    },
    [currentStageData, gameState, feedback, showResult]
  )

  const handleContinue = () => {
    if (gameState.currentStage < getTotalStages()) {
      setGameState((prev) => ({
        ...prev,
        currentStage: prev.currentStage + 1,
        isPlaying: false,
      }))
      setShowResult(false)
      setSelectedAnswer(null)
      setEarnedPoints(0)
    } else {
      // Game finished
      setGameState((prev) => ({
        ...prev,
        isFinished: true,
        isPlaying: false,
      }))
      saveGameProgress(GAME_IDS.WORD_DASH, getTotalStages(), gameState.score)
    }
  }

  const startGame = () => {
    setGameState((prev) => ({ ...prev, isPlaying: true }))
  }

  const resetGame = () => {
    setGameState(getInitialGameState())
    setFeedback(null)
    setCompletedStages([])
    setShowResult(false)
    setSelectedAnswer(null)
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
        <h2 className="text-4xl font-black">Game Complete!</h2>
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
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <ScoreDisplay score={gameState.score} combo={gameState.combo} />
        {currentStageData.timer && gameState.isPlaying && (
          <GameTimer
            timeLeft={gameState.timeLeft || 0}
            totalTime={currentStageData.timer}
          />
        )}
      </div>

      <StageIndicator
        currentStage={gameState.currentStage}
        totalStages={getTotalStages()}
        completedStages={completedStages}
      />

      {!gameState.isPlaying ? (
        <div className="flex flex-col items-center justify-center min-h-[300px] space-y-6">
          <div className="text-center space-y-4">
            <h3 className="text-2xl font-bold">Stage {gameState.currentStage}</h3>
            <p className="text-lg text-white/80">{currentStageData.question}</p>
            {currentStageData.timer && (
              <p className="text-sm text-white/60">
                Time limit: {currentStageData.timer}s
              </p>
            )}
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
            {selectedAnswer === currentStageData.correctAnswer ? (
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
            <div className="bg-white/5 rounded-lg p-6 border border-white/10 space-y-3">
              <p className="text-lg text-white/80">Your answer: <span className={`font-bold ${selectedAnswer === currentStageData.correctAnswer ? 'text-[#00C853]' : 'text-red-400'}`}>{selectedAnswer || 'No answer'}</span></p>
              <p className="text-lg text-white/80">Correct answer: <span className="font-bold text-[#00C853]">{currentStageData.correctAnswer}</span></p>
              {earnedPoints > 0 && (
                <p className="text-lg text-white/80">Points earned: <span className="font-bold text-[#00C853]">+{earnedPoints}</span></p>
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
            <h3 className="text-3xl font-bold mb-4">{currentStageData.question}</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
            {shuffledChoices.map((choice, index) => (
              <WordChoice
                key={index}
                word={choice}
                onClick={() => handleAnswer(choice)}
                disabled={feedback !== null || showResult}
              />
            ))}
          </div>
        </div>
      )}

      <GameFeedback isCorrect={feedback} />
    </div>
  )
}

