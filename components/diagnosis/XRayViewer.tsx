'use client'

import { useState } from 'react'
import type { Finding } from '@/types'

interface XRayViewerProps {
  isScanning: boolean
  findings: Finding[]
}

const MODES = ['AI 分析', '原始影像', '對比圖']

export default function XRayViewer({ isScanning, findings }: XRayViewerProps) {
  const [activeMode, setActiveMode] = useState('AI 分析')

  const annotatedFindings = findings.filter((f) => f.annotation)

  return (
    <div className="rounded-[12px] overflow-hidden border" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
      <div className="flex gap-1 px-5 border-b" style={{ borderColor: 'var(--border)' }}>
        {MODES.map((m) => (
          <button
            key={m}
            onClick={() => setActiveMode(m)}
            className="px-4 py-3 text-[13px] font-medium border-b-2 transition-all -mb-px"
            style={{
              borderColor: activeMode === m ? 'var(--accent)' : 'transparent',
              color: activeMode === m ? 'var(--accent)' : 'var(--text-muted)',
            }}
          >
            {m}
          </button>
        ))}
      </div>

      <div className="relative overflow-hidden" style={{ aspectRatio: '1', background: '#000' }}>
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse at 40% 35%, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 40%, transparent 70%), radial-gradient(ellipse at 60% 40%, rgba(255,255,255,0.06) 0%, transparent 50%)',
        }} />

        <svg className="absolute inset-0 w-full h-full" style={{ opacity: 0.15 }} viewBox="0 0 400 400">
          <ellipse cx="150" cy="200" rx="70" ry="110" fill="white" />
          <ellipse cx="250" cy="200" rx="70" ry="110" fill="white" />
          <rect x="185" y="100" width="30" height="200" fill="#000" />
          <ellipse cx="200" cy="200" rx="22" ry="60" fill="rgba(255,255,255,0.5)" />
        </svg>

        {/* Labels */}
        <div className="absolute top-[14px] left-[14px] font-mono text-[10px] tracking-[0.1em]"
          style={{ color: 'rgba(255,255,255,0.4)' }}>
          CHEST · PA · UPRIGHT
        </div>
        <div className="absolute top-[14px] right-[14px] font-mono text-[10px] tracking-[0.08em]"
          style={{ color: 'rgba(0,212,255,0.5)' }}>
          AI · v3.2.1
        </div>

        {isScanning && (
          <div className="absolute left-0 right-0 h-[2px]"
            style={{
              background: 'linear-gradient(90deg, transparent, var(--accent), transparent)',
              opacity: 0.4,
              animation: 'scan 3s linear infinite',
            }}
          />
        )}

        {!isScanning && activeMode === 'AI 分析' && annotatedFindings.map((f) => {
          const a = f.annotation!
          return (
            <div key={f.id} style={{ position: 'absolute', top: a.top, left: a.left }}>
              <div style={{
                width: a.width, height: a.height,
                border: `1px solid ${a.color}`,
                borderRadius: '50%',
                boxShadow: `0 0 12px ${a.color}40`,
                animation: 'annotate 2s ease-in-out infinite alternate',
              }} />
              <div className="absolute font-mono text-[9px] px-[6px] py-[3px] rounded whitespace-nowrap"
                style={{
                  top: -18, left: 0,
                  background: `${a.color}22`,
                  color: a.color,
                  border: `1px solid ${a.color}44`,
                  letterSpacing: '0.05em',
                }}>
                {f.tag}
              </div>
            </div>
          )
        })}
      </div>

      <div className="flex gap-2 p-4 border-t" style={{ borderColor: 'var(--border)' }}>
        {['放大', '調整對比', '亮度', '重置'].map((btn) => (
          <button
            key={btn}
            className="flex-1 py-2 text-center rounded-[8px] text-[12px] border transition-all"
            style={{ background: 'var(--surface2)', borderColor: 'var(--border)', color: 'var(--text-dim)' }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLButtonElement
              el.style.borderColor = 'var(--accent)'
              el.style.color = 'var(--accent)'
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLButtonElement
              el.style.borderColor = 'var(--border)'
              el.style.color = 'var(--text-dim)'
            }}
          >
            {btn}
          </button>
        ))}
      </div>
    </div>
  )
}