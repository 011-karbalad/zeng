'use client'

import { cn } from '@/lib/utils'

interface StageIndicatorProps {
  currentStage: number
  totalStages: number
  completedStages: number[]
}

export function StageIndicator({
  currentStage,
  totalStages,
  completedStages,
}: StageIndicatorProps) {
  return (
    <div className="flex items-center gap-2 mb-6">
      {Array.from({ length: totalStages }, (_, i) => i + 1).map((stage) => {
        const isCompleted = completedStages.includes(stage)
        const isCurrent = stage === currentStage
        const isPast = stage < currentStage

        return (
          <div
            key={stage}
            className={cn(
              'flex-1 h-2 rounded-full transition-all duration-300',
              isCompleted || isPast
                ? 'bg-[#00C853]'
                : isCurrent
                  ? 'bg-white/40'
                  : 'bg-white/10'
            )}
          />
        )
      })}
    </div>
  )
}

