'use client'

interface ScoreDisplayProps {
  score: number
  combo?: number
  className?: string
}

export function ScoreDisplay({ score, combo, className }: ScoreDisplayProps) {
  return (
    <div className={`flex items-center gap-6 ${className || ''}`}>
      <div>
        <div className="text-sm text-white/60 mb-1">Score</div>
        <div className="text-3xl font-black text-white">{score.toLocaleString()}</div>
      </div>
      {combo !== undefined && combo > 0 && (
        <div>
          <div className="text-sm text-white/60 mb-1">Combo</div>
          <div className="text-2xl font-bold text-[#00C853]">x{combo}</div>
        </div>
      )}
    </div>
  )
}

