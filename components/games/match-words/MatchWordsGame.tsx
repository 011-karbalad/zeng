'use client'

import { useState, useEffect } from 'react'
import { GameProgressBar } from '../shared/GameProgressBar'
import { GameFeedback } from '../shared/GameFeedback'
import { ScoreDisplay } from '../shared/ScoreDisplay'
import { Button } from '@/components/ui/button'
import { Check, X } from 'lucide-react'
import { getLevelByNumber, getTotalLevels, shuffleArray } from '@/lib/games/match-words/data'
import {
  calculateScore,
  getInitialGameState,
  type MatchWordsGameState,
} from '@/lib/games/match-words/logic'
import { saveGameProgress } from '@/lib/games/storage'
import { GAME_IDS } from '@/lib/games/constants'
import type { MatchWordsLevel } from '@/lib/games/match-words/types'

export function MatchWordsGame() {
  const [gameState, setGameState] = useState<MatchWordsGameState>(
    getInitialGameState()
  )
  const [currentLevelData, setCurrentLevelData] = useState<
    MatchWordsLevel | undefined
  >(undefined)
  const [shuffledOptions, setShuffledOptions] = useState<
    MatchWordsLevel['options']
  >([])
  const [feedback, setFeedback] = useState<boolean | null>(null)
  const [completedLevels, setCompletedLevels] = useState<number[]>([])
  const [showResult, setShowResult] = useState(false)
  const [earnedPoints, setEarnedPoints] = useState(0)

  // Load level data
  useEffect(() => {
    const level = getLevelByNumber(gameState.currentLevel)
    if (level) {
      setCurrentLevelData(level)
      setShuffledOptions(shuffleArray(level.options))
      setGameState((prev) => ({ ...prev, selectedOption: null, isMatched: false }))
    }
  }, [gameState.currentLevel])

  const handleSelect = (optionId: string) => {
    if (!currentLevelData || feedback !== null || showResult) return

    const selectedOption = currentLevelData.options.find((opt) => opt.id === optionId)
    if (!selectedOption) return

    setGameState((prev) => ({ ...prev, selectedOption: optionId }))
    const isCorrect = selectedOption.isCorrect
    setFeedback(isCorrect)

    if (isCorrect) {
      const points = calculateScore(true, gameState.currentLevel)
      setEarnedPoints(points)
      setGameState((prev) => ({
        ...prev,
        score: prev.score + points,
        isMatched: true,
      }))
      setCompletedLevels((prev) => [...prev, gameState.currentLevel])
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
    if (gameState.currentLevel < getTotalLevels()) {
      setGameState((prev) => ({
        ...prev,
        currentLevel: prev.currentLevel + 1,
        isPlaying: false,
        selectedOption: null,
        isMatched: false,
      }))
      setShowResult(false)
      setEarnedPoints(0)
    } else {
      // Game finished
      setGameState((prev) => ({
        ...prev,
        isFinished: true,
        isPlaying: false,
      }))
      saveGameProgress(
        GAME_IDS.MATCH_WORDS,
        getTotalLevels(),
        gameState.score + earnedPoints
      )
    }
  }

  const startGame = () => {
    setGameState((prev) => ({ ...prev, isPlaying: true }))
  }

  const resetGame = () => {
    setGameState(getInitialGameState())
    setFeedback(null)
    setCompletedLevels([])
    setShowResult(false)
    setEarnedPoints(0)
  }

  if (!currentLevelData) {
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

  const correctAnswer = currentLevelData.options.find((opt) => opt.isCorrect)

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <ScoreDisplay score={gameState.score} />
      </div>

      {!gameState.isPlaying ? (
        <div className="flex flex-col items-center justify-center min-h-[300px] space-y-6">
          <div className="text-center space-y-4">
            <h3 className="text-2xl font-bold">Level {gameState.currentLevel}</h3>
            <p className="text-lg text-white/80">
              Match the English word with its correct translation
            </p>
          </div>
          <Button
            onClick={startGame}
            className="bg-[#00C853] hover:bg-[#00C853]/80 text-white px-8 py-6 text-lg font-bold"
          >
            Start Level
          </Button>
        </div>
      ) : showResult ? (
        <div className="flex flex-col items-center justify-center min-h-[400px] space-y-6">
          <div className="text-center space-y-4">
            {gameState.isMatched ? (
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
              <p className="text-lg text-white/80">
                Word: <span className="font-bold text-white">{currentLevelData.englishWord}</span>
              </p>
              <p className="text-lg text-white/80">
                Your answer:{' '}
                <span
                  className={`font-bold ${
                    gameState.isMatched ? 'text-[#00C853]' : 'text-red-400'
                  }`}
                >
                  {shuffledOptions.find((opt) => opt.id === gameState.selectedOption)?.text ||
                    'No answer'}
                </span>
              </p>
              <p className="text-lg text-white/80">
                Correct answer:{' '}
                <span className="font-bold text-[#00C853]">{correctAnswer?.text}</span>
              </p>
              {earnedPoints > 0 && (
                <p className="text-lg text-white/80">
                  Points earned:{' '}
                  <span className="font-bold text-[#00C853]">+{earnedPoints}</span>
                </p>
              )}
            </div>
          </div>
          <Button
            onClick={handleContinue}
            className="bg-[#00C853] hover:bg-[#00C853]/80 text-white px-8 py-6 text-lg font-bold"
          >
            {gameState.currentLevel < getTotalLevels() ? 'Continue' : 'Finish Game'}
          </Button>
        </div>
      ) : (
        <div className="space-y-8">
          <div className="text-center">
            <div className="inline-block px-6 py-4 bg-white/10 rounded-lg mb-6">
              <p className="text-4xl font-black text-white">{currentLevelData.englishWord}</p>
            </div>
            <p className="text-lg text-white/60">Select the correct translation:</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
            {shuffledOptions.map((option) => {
              const isSelected = gameState.selectedOption === option.id
              return (
                <button
                  key={option.id}
                  onClick={() => handleSelect(option.id)}
                  disabled={feedback !== null || showResult}
                  className={`p-6 rounded-lg border-2 transition-all duration-200 text-xl font-bold ${
                    isSelected
                      ? 'bg-[#00C853]/20 border-[#00C853] text-white'
                      : 'bg-white/10 border-white/20 hover:bg-white/20 hover:border-white/40 text-white'
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  {option.text}
                </button>
              )
            })}
          </div>
        </div>
      )}

      <GameProgressBar
        current={gameState.currentLevel}
        total={getTotalLevels()}
      />

      <GameFeedback isCorrect={feedback} />
    </div>
  )
}

