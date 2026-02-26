'use client'

import { useEffect, useState } from 'react'
import { Bell } from 'lucide-react'
import { formatTime } from '@/lib/utils'
import { useUIStore } from '@/store/uiStore'

interface TopbarProps {
  title: string
}

export default function Topbar({ title }: TopbarProps) {
  const [time, setTime] = useState<string>('')
  const activeAlertCount = useUIStore((s) => s.activeAlertCount)

  useEffect(() => {
    const update = () => setTime(formatTime(new Date()))
    update()
    const t = setInterval(update, 1000)
    return () => clearInterval(t)
  }, [])

  return (
    <header className="sticky top-0 z-40 flex items-center justify-between px-7 py-4 border-b"
      style={{ background: 'var(--bg)', borderColor: 'var(--border)' }}>
      <h1 className="font-display text-[18px] font-bold">{title}</h1>

      <div className="flex items-center gap-3">
        {/* System status */}
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full"
            style={{ background: 'var(--green)', boxShadow: '0 0 8px var(--green)', animation: 'pulse-dot 2s ease-in-out infinite' }} />
          <span className="font-mono text-[12px]" style={{ color: 'var(--text-muted)' }}>
            系統正常
          </span>
        </div>

        {/* Clock */}
        <div className="font-mono text-[12px] px-3 py-[6px] rounded-[8px] border"
          style={{ background: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--text-dim)' }}>
          {time}
        </div>

        {/* Notifications */}
        <button className="relative flex items-center gap-[6px] px-3 py-[7px] rounded-[8px] border text-[13px] transition-all"
          style={{ background: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--text-dim)' }}
          onMouseEnter={(e) => (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--border-bright)'}
          onMouseLeave={(e) => (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--border)'}>
          <Bell size={14} />
          {activeAlertCount > 0 && (
            <span className="font-mono text-[10px] font-bold px-[6px] py-[2px] rounded-full"
              style={{ background: 'var(--red)', color: 'white' }}>
              {activeAlertCount}
            </span>
          )}
        </button>
      </div>
    </header>
  )
}