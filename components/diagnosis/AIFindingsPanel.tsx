'use client'

import type { Finding, DiagnosisSession } from '@/types'
import { getConfidenceColor } from '@/lib/utils'

interface AIFindingsPanelProps {
  isScanning: boolean
  session: DiagnosisSession | null
  onExport?: () => void
  onReferral?: () => void
}

function FindingItem({ finding }: { finding: Finding }) {
  const color = getConfidenceColor(finding.confidence)
  return (
    <div className="p-[14px_18px] border-b transition-colors"
      style={{ borderColor: 'var(--border)' }}
      onMouseEnter={(e) => (e.currentTarget as HTMLDivElement).style.background = 'var(--surface2)'}
      onMouseLeave={(e) => (e.currentTarget as HTMLDivElement).style.background = ''}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.06em] px-[7px] py-[2px] rounded-full border"
          style={{ background: 'var(--surface2)', borderColor: 'var(--border)', color: 'var(--text-muted)' }}>
          {finding.tag}
        </span>
        <span className="font-mono text-[12px] font-medium" style={{ color }}>
          {finding.confidence}%
        </span>
      </div>
      <p className="text-[12px] mb-2 leading-relaxed" style={{ color: 'var(--text-dim)' }}>
        {finding.description}
      </p>
      <div className="h-[3px] rounded-full overflow-hidden" style={{ background: 'var(--surface2)' }}>
        <div
          className="h-full rounded-full transition-all duration-1000"
          style={{ width: `${finding.confidence}%`, background: color }}
        />
      </div>
    </div>
  )
}

export default function AIFindingsPanel({ isScanning, session, onExport, onReferral }: AIFindingsPanelProps) {
  return (
    <div className="rounded-[12px] overflow-hidden border flex flex-col"
      style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>

      <div className="flex items-center gap-[10px] p-[14px_18px] border-b"
        style={{ background: 'rgba(0,212,255,0.04)', borderColor: 'var(--border)' }}>
        <div className="w-7 h-7 rounded-[8px] flex items-center justify-center text-sm flex-shrink-0"
          style={{
            background: 'linear-gradient(135deg, var(--accent), var(--purple))',
            animation: 'glow 3s ease-in-out infinite',
          }}>
          🧠
        </div>
        <div>
          <div className="text-[13px] font-medium flex items-center gap-2">
            MediSight AI
            {isScanning && (
              <span className="inline-block w-[6px] h-[6px] rounded-full"
                style={{ background: 'var(--accent)', animation: 'blink 1.2s infinite' }} />
            )}
          </div>
          <div className="font-mono text-[10px]" style={{ color: 'var(--text-muted)' }}>
            {isScanning ? '正在分析影像...' : `分析完成 · ${session?.findings.length ?? 0} 項發現`}
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {isScanning ? (
          <div className="flex flex-col items-center justify-center py-16 gap-3">
            <div className="text-3xl">🧠</div>
            <div className="text-[13px]" style={{ color: 'var(--accent)' }}>AI 正在分析影像...</div>
            <div className="font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>深度學習模型處理中</div>
          </div>
        ) : !session ? (
          <div className="flex flex-col items-center justify-center py-16 gap-3">
            <div className="text-3xl">📋</div>
            <div className="text-[13px]" style={{ color: 'var(--text-muted)' }}>等待影像分析</div>
          </div>
        ) : (
          session.findings.map((f) => <FindingItem key={f.id} finding={f} />)
        )}
      </div>

      {session && !isScanning && (
        <div className="p-4 border-t" style={{ background: 'var(--surface2)', borderColor: 'var(--border)' }}>
          <div className="font-mono text-[10px] uppercase tracking-[0.08em] mb-[10px]"
            style={{ color: 'var(--text-muted)' }}>
            綜合風險評估
          </div>
          <div className="flex items-center gap-[14px]">
            <div className="font-display text-[38px] font-extrabold tracking-[-0.04em]"
              style={{ color: 'var(--amber)' }}>
              {session.overallRisk}
            </div>
            <div>
              <div className="text-[13px] font-semibold mb-1" style={{ color: 'var(--amber)' }}>
                {session.overallRiskLabel}
              </div>
              <div className="text-[12px] leading-relaxed" style={{ color: 'var(--text-dim)' }}>
                {session.recommendation}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="p-4 border-t flex gap-2" style={{ borderColor: 'var(--border)' }}>
        <button
          onClick={onExport}
          disabled={!session}
          className="flex-1 py-[10px] rounded-[8px] text-[13px] font-medium border transition-all disabled:opacity-40 disabled:cursor-not-allowed"
          style={{ background: 'var(--accent-dim)', borderColor: 'rgba(0,212,255,0.3)', color: 'var(--accent)' }}
        >
          匯出報告
        </button>
        <button
          onClick={onReferral}
          disabled={!session}
          className="flex-1 py-[10px] rounded-[8px] text-[13px] border transition-all disabled:opacity-40 disabled:cursor-not-allowed"
          style={{ background: 'var(--surface2)', borderColor: 'var(--border)', color: 'var(--text-dim)' }}
        >
          轉介醫師
        </button>
      </div>
    </div>
  )
}