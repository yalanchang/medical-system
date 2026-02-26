'use client'
import type { PatientStatus, AlertLevel } from '@/types'
import { getStatusLabel } from '@/lib/utils'

interface StatusBadgeProps {
  status: PatientStatus
}

const STYLES: Record<PatientStatus, React.CSSProperties> = {
  critical: { background: 'var(--red-dim)',   color: 'var(--red)',   border: '1px solid rgba(255,64,96,0.2)'  },
  warning:  { background: 'var(--amber-dim)', color: 'var(--amber)', border: '1px solid rgba(255,181,32,0.2)' },
  stable:   { background: 'var(--green-dim)', color: 'var(--green)', border: '1px solid rgba(0,229,160,0.2)'  },
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span className="inline-flex items-center gap-[5px] font-mono text-[11px] font-medium px-[10px] py-1 rounded-full"
      style={STYLES[status]}>
      <span className="w-[6px] h-[6px] rounded-full" style={{ background: 'currentColor' }} />
      {getStatusLabel(status)}
    </span>
  )
}

interface AlertDotProps {
  level: AlertLevel
}

export function AlertDot({ level }: AlertDotProps) {
  const color = level === 'critical' ? 'var(--red)' : level === 'warning' ? 'var(--amber)' : 'var(--accent)'
  const shadow = level === 'critical' ? '0 0 8px var(--red)' : level === 'warning' ? '0 0 8px var(--amber)' : '0 0 8px var(--accent)'
  return (
    <span className="w-2 h-2 rounded-full flex-shrink-0 mt-[5px]"
      style={{ background: color, boxShadow: shadow }} />
  )
}