
'use client'
import AppShell from '@/components/layout/AppShell'
import { Panel, PanelHeader, PanelBody } from '@/components/ui/Panel'
import { MOCK_REPORTS } from '@/lib/mock/data'
import { formatDate } from '@/lib/utils'

const TYPE_LABELS: Record<string, string> = {
  diagnosis: 'AI 診斷報告',
  discharge: '出院報告',
  referral: '轉介單',
}

const STATUS_STYLE: Record<string, React.CSSProperties> = {
  finalized: { background: 'var(--green-dim)', color: 'var(--green)', border: '1px solid rgba(0,229,160,0.2)' },
  draft:     { background: 'var(--amber-dim)', color: 'var(--amber)', border: '1px solid rgba(255,181,32,0.2)' },
}

export default function ReportsPage() {
  return (
    <AppShell title="報告管理">
      <Panel>
        <PanelHeader title="所有報告" tag={`${MOCK_REPORTS.length} 份`} />
        <PanelBody padding={false}>
          <div className="grid grid-cols-[1fr_120px_100px_120px_80px] px-5 py-[10px] border-b font-mono text-[10px] uppercase tracking-[0.08em]"
            style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}>
            <span>報告標題</span>
            <span>病患</span>
            <span>類型</span>
            <span>建立日期</span>
            <span>狀態</span>
          </div>

          {MOCK_REPORTS.map((r) => (
            <div
              key={r.id}
              className="grid grid-cols-[1fr_120px_100px_120px_80px] px-5 py-[14px] border-b items-center cursor-pointer transition-colors"
              style={{ borderColor: 'var(--border)' }}
              onMouseEnter={(e) => (e.currentTarget as HTMLDivElement).style.background = 'var(--surface2)'}
              onMouseLeave={(e) => (e.currentTarget as HTMLDivElement).style.background = ''}
            >
              <span className="text-[13px] font-medium">{r.title}</span>
              <span className="text-[13px]" style={{ color: 'var(--text-dim)' }}>{r.patientName}</span>
              <span className="text-[12px] px-2 py-1 rounded-full border inline-block"
                style={{ background: 'var(--surface2)', borderColor: 'var(--border)', color: 'var(--text-muted)' }}>
                {TYPE_LABELS[r.type]}
              </span>
              <span className="font-mono text-[12px]" style={{ color: 'var(--text-muted)' }}>
                {formatDate(r.createdAt)}
              </span>
              <span className="font-mono text-[11px] px-2 py-1 rounded-full inline-block"
                style={STATUS_STYLE[r.status]}>
                {r.status === 'finalized' ? '已定稿' : '草稿'}
              </span>
            </div>
          ))}
        </PanelBody>
      </Panel>
    </AppShell>
  )
}
