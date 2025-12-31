'use client'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface WordChoiceProps {
  word: string
  onClick: () => void
  disabled?: boolean
  isSelected?: boolean
}

export function WordChoice({
  word,
  onClick,
  disabled = false,
  isSelected = false,
}: WordChoiceProps) {
  return (
    <Button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'w-full py-6 text-xl font-bold transition-all duration-200',
        'bg-white/10 hover:bg-white/20 text-white border-2 border-white/20',
        'hover:border-white/40 hover:scale-[1.02]',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        isSelected && 'bg-[#00C853]/20 border-[#00C853]'
      )}
    >
      {word}
    </Button>
  )
}

