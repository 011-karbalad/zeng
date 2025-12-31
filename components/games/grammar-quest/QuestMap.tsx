'use client'

import { Check, Lock } from 'lucide-react'
import { cn } from '@/lib/utils'

interface QuestMapProps {
  currentStage: number
  totalStages: number
  completedStages: number[]
}

export function QuestMap({
  currentStage,
  totalStages,
  completedStages,
}: QuestMapProps) {
  return (
    <div className="flex items-center justify-between gap-2 mb-6">
      {Array.from({ length: totalStages }, (_, i) => i + 1).map((stage) => {
        const isCompleted = completedStages.includes(stage)
        const isCurrent = stage === currentStage
        const isLocked = stage > currentStage && !isCompleted

        return (
          <div
            key={stage}
            className={cn(
              'flex-1 flex flex-col items-center gap-2 transition-all duration-300',
              isLocked && 'opacity-40'
            )}
          >
            <div
              className={cn(
                'w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg border-2 transition-all duration-300',
                isCompleted
                  ? 'bg-[#00C853] border-[#00C853] text-white'
                  : isCurrent
                    ? 'bg-white/20 border-white/40 text-white'
                    : 'bg-white/5 border-white/10 text-white/40'
              )}
            >
              {isCompleted ? (
                <Check className="w-6 h-6" />
              ) : isLocked ? (
                <Lock className="w-5 h-5" />
              ) : (
                stage
              )}
            </div>
            <span
              className={cn(
                'text-xs font-medium',
                isCurrent ? 'text-white' : 'text-white/60'
              )}
            >
              {stage}
            </span>
          </div>
        )
      })}
    </div>
  )
}

