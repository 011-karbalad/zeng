'use client'

import { Check, X } from 'lucide-react'
import { useEffect, useState } from 'react'

interface GameFeedbackProps {
  isCorrect: boolean | null
  duration?: number
}

export function GameFeedback({ isCorrect, duration = 1000 }: GameFeedbackProps) {
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (isCorrect !== null) {
      setShow(true)
      const timer = setTimeout(() => {
        setShow(false)
      }, duration)
      return () => clearTimeout(timer)
    }
  }, [isCorrect, duration])

  if (!show || isCorrect === null) return null

  return (
    <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-50">
      <div
        className={`flex items-center justify-center w-24 h-24 rounded-full transition-all duration-200 ${
          isCorrect
            ? 'bg-[#00C853] text-white'
            : 'bg-red-500 text-white'
        }`}
      >
        {isCorrect ? (
          <Check className="w-12 h-12" strokeWidth={3} />
        ) : (
          <X className="w-12 h-12" strokeWidth={3} />
        )}
      </div>
    </div>
  )
}

