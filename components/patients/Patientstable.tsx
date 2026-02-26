'use client'

import { useRouter } from 'next/navigation'
import type { Patient } from '@/types'
import { StatusBadge } from '@/components/ui/StatusBadge'
import RiskBar from '@/components/ui/RiskBar'

interface PatientsTableProps {
  patients: Patient[]
}

const COL = 'grid-cols-[90px_1fr_60px_1fr_90px_120px_80px]'

export default function PatientsTable({ patients }: PatientsTableProps) {
  const router = useRouter()

  return (
    <div>
      <div className={`grid ${COL} px-5 py-[10px] border-b font-mono text-[10px] uppercase tracking-[0.08em]`}
        style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}>
        <span>病患 ID</span>
        <span>姓名</span>
        <span>年齡</span>
        <span>科別</span>
        <span>狀態</span>
        <span>風險評分</span>
        <span>最後看診</span>
      </div>

      {/* Rows */}
      {patients.length === 0 ? (
        <div className="text-center py-12 text-[13px]" style={{ color: 'var(--text-muted)' }}>
          找不到符合條件的病患
        </div>
      ) : (
        patients.map((p) => (
          <div
            key={p.id}
            className={`grid ${COL} px-5 py-[14px] border-b items-center cursor-pointer transition-colors`}
            style={{ borderColor: 'var(--border)' }}
            onMouseEnter={(e) => (e.currentTarget as HTMLDivElement).style.background = 'var(--surface2)'}
            onMouseLeave={(e) => (e.currentTarget as HTMLDivElement).style.background = ''}
            onClick={() => router.push(`/patients/${p.id}`)}
          >
            <span className="font-mono text-[12px]" style={{ color: 'var(--text-muted)' }}>{p.id}</span>
            <span className="text-[13px] font-medium">{p.name}</span>
            <span className="font-mono text-[13px]" style={{ color: 'var(--text-dim)' }}>{p.age}</span>
            <span>
              <span className="text-[11px] px-2 py-[3px] rounded-full border"
                style={{ background: 'var(--surface2)', borderColor: 'var(--border)', color: 'var(--text-dim)' }}>
                {p.department}
              </span>
            </span>
            <span><StatusBadge status={p.status} /></span>
            <span><RiskBar score={p.riskScore} /></span>
            <span className="font-mono text-[12px]" style={{ color: 'var(--text-muted)' }}>{p.lastSeen}</span>
          </div>
        ))
      )}
    </div>
  )
}