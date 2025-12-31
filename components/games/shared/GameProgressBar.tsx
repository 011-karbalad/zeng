'use client'

import { Progress } from '@/components/ui/progress'

interface GameProgressBarProps {
  current: number
  total: number
  className?: string
}

export function GameProgressBar({
  current,
  total,
  className,
}: GameProgressBarProps) {
  const percentage = total > 0 ? (current / total) * 100 : 0

  return (
    <div className={`space-y-2 ${className || ''}`}>
      <div className="flex justify-between items-center text-sm">
        <span className="text-white/80 font-medium">
          Stage {current} of {total}
        </span>
        <span className="text-white/60">{Math.round(percentage)}%</span>
      </div>
      <Progress value={percentage} className="h-2" />
    </div>
  )
}

