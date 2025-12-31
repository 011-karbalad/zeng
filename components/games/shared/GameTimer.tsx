'use client'

interface GameTimerProps {
  timeLeft: number
  totalTime: number
  className?: string
}

export function GameTimer({ timeLeft, totalTime, className }: GameTimerProps) {
  const percentage = totalTime > 0 ? (timeLeft / totalTime) * 100 : 0
  const isLow = timeLeft <= 3

  return (
    <div className={`flex items-center gap-3 ${className || ''}`}>
      <div className="flex-1">
        <div className="flex justify-between items-center mb-1">
          <span className="text-sm font-medium text-white/80">Time</span>
          <span
            className={`text-lg font-bold ${
              isLow ? 'text-red-400' : 'text-white'
            }`}
          >
            {timeLeft}s
          </span>
        </div>
        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-300 ${
              isLow ? 'bg-red-400' : 'bg-[#00C853]'
            }`}
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    </div>
  )
}

