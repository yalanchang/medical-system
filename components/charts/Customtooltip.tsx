'use client'

interface CustomTooltipProps {
  active?: boolean
  payload?: Array<{ name: string; value: number; color: string }>
  label?: string
}

export default function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-[8px] p-[10px_14px] border"
      style={{
        background: 'var(--surface2)',
        borderColor: 'var(--border-bright)',
        fontFamily: 'var(--font-dm-mono)',
        fontSize: 12,
      }}>
      {label && (
        <div className="mb-[6px]" style={{ color: 'var(--text-muted)' }}>{label}</div>
      )}
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color ?? 'var(--text)' }}>
          {p.name}: <span style={{ color: 'var(--text)', fontWeight: 500 }}>{p.value}</span>
        </div>
      ))}
    </div>
  )
}