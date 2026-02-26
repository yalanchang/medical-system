'use client'
import { cn } from '@/lib/utils'

interface PanelProps {
  children: React.ReactNode
  className?: string
}

export function Panel({ children, className }: PanelProps) {
  return (
    <div
      className={cn('rounded-[12px] overflow-hidden border', className)}
      style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
    >
      {children}
    </div>
  )
}

interface PanelHeaderProps {
  title: string
  tag?: string
  tagVariant?: 'default' | 'danger' | 'success' | 'accent'
  right?: React.ReactNode
}

export function PanelHeader({ title, tag, tagVariant = 'default', right }: PanelHeaderProps) {
  const tagStyles: Record<string, React.CSSProperties> = {
    default: { background: 'var(--surface2)', borderColor: 'var(--border)', color: 'var(--text-muted)' },
    danger:  { background: 'var(--red-dim)',  borderColor: 'rgba(255,64,96,0.2)',   color: 'var(--red)'   },
    success: { background: 'var(--green-dim)',borderColor: 'rgba(0,229,160,0.2)',   color: 'var(--green)' },
    accent:  { background: 'var(--accent-dim)',borderColor: 'rgba(0,212,255,0.2)', color: 'var(--accent)'},
  }

  return (
    <div className="flex items-center justify-between px-5 py-4 border-b"
      style={{ borderColor: 'var(--border)' }}>
      <span className="font-display text-[14px] font-semibold">{title}</span>
      <div className="flex items-center gap-2">
        {tag && (
          <span className="font-mono text-[10px] uppercase tracking-[0.06em] px-2 py-[3px] rounded-full border"
            style={tagStyles[tagVariant]}>
            {tag}
          </span>
        )}
        {right}
      </div>
    </div>
  )
}

export function PanelBody({
  children,
  padding = true,
}: {
  children: React.ReactNode
  padding?: boolean
}) {
  return (
    <div className={padding ? 'p-5' : ''}>
      {children}
    </div>
  )
}