'use client'
import { getRiskColor } from '@/lib/utils'

interface RiskBarProps {
  score: number
  showValue?: boolean
}

export default function RiskBar({ score, showValue = true }: RiskBarProps) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1 rounded-full overflow-hidden"
        style={{ background: 'var(--surface2)' }}>
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${score}%`, background: getRiskColor(score) }}
        />
      </div>
      {showValue && (
        <span className="font-mono text-[11px] w-7 text-right"
          style={{ color: getRiskColor(score) }}>
          {score}
        </span>
      )}
    </div>
  )
}