'use client'

import { cn } from '@/lib/utils'

type KpiVariant = 'blue' | 'green' | 'red' | 'purple'

interface KpiCardProps {
  variant: KpiVariant
  icon: string
  value: string
  label: string
  delta: string
  deltaDir?: 'up' | 'down' | 'neutral'
}

const TOP_COLORS: Record<KpiVariant, string> = {
  blue:   'linear-gradient(90deg, var(--accent), transparent)',
  green:  'linear-gradient(90deg, var(--green), transparent)',
  red:    'linear-gradient(90deg, var(--red), transparent)',
  purple: 'linear-gradient(90deg, var(--purple), transparent)',
}

const ICON_BG: Record<KpiVariant, string> = {
  blue:   'var(--accent-dim)',
  green:  'var(--green-dim)',
  red:    'var(--red-dim)',
  purple: 'var(--purple-dim)',
}

const DELTA_COLORS = {
  up:      'var(--green)',
  down:    'var(--red)',
  neutral: 'var(--text-muted)',
}

export default function KpiCard({ variant, icon, value, label, delta, deltaDir = 'neutral' }: KpiCardProps) {
  return (
    <div className="relative rounded-[12px] p-5 border overflow-hidden transition-all duration-200 hover:border-white/10"
      style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
      <div className="absolute top-0 left-0 right-0 h-[2px]"
        style={{ background: TOP_COLORS[variant] }} />

      <div className="w-9 h-9 rounded-[10px] flex items-center justify-center text-base mb-[14px]"
        style={{ background: ICON_BG[variant] }}>
        {icon}
      </div>

      <div className="font-display text-[28px] font-extrabold tracking-[-0.03em] leading-none">
        {value}
      </div>

      <div className="text-[12px] mt-1" style={{ color: 'var(--text-muted)' }}>{label}</div>

      <div className="font-mono text-[11px] mt-[10px]"
        style={{ color: DELTA_COLORS[deltaDir] }}>
        {delta}
      </div>
    </div>
  )
}