'use client'

import { useParams, useRouter } from 'next/navigation'
import { ArrowLeft, Brain } from 'lucide-react'
import AppShell from '@/components/layout/AppShell'
import { Panel, PanelHeader, PanelBody } from '@/components/ui/Panel'
import { StatusBadge } from '@/components/ui/StatusBadge'
import RiskBar from '@/components/ui/RiskBar'
import VitalChart from '@/components/charts/Vitalchart'
import { MOCK_PATIENTS, MOCK_VITALS } from '@/lib/mock/data'

export default function PatientDetailPage() {
  const params = useParams()
  const router = useRouter()
  const patient = MOCK_PATIENTS.find((p) => p.id === params.id)

  if (!patient) {
    return (
      <AppShell title="病患資料">
        <div className="text-center py-20" style={{ color: 'var(--text-muted)' }}>
          找不到病患 {params.id}
        </div>
      </AppShell>
    )
  }

  const INFO_ROWS = [
    { label: '病患 ID', value: patient.id },
    { label: '年齡', value: `${patient.age} 歲` },
    { label: '性別', value: patient.gender },
    { label: '血型', value: patient.bloodType ?? '—' },
    { label: '科別', value: patient.department },
    { label: '入院日期', value: patient.admittedAt },
    { label: '聯絡電話', value: patient.phone ?? '—' },
    { label: '診斷', value: patient.diagnosis ?? '—' },
  ]

  return (
    <AppShell title={`病患詳情 — ${patient.name}`}>
      {/* Back */}
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-[13px] mb-5 transition-colors"
        style={{ color: 'var(--text-muted)' }}
        onMouseEnter={(e) => (e.currentTarget as HTMLButtonElement).style.color = 'var(--text)'}
        onMouseLeave={(e) => (e.currentTarget as HTMLButtonElement).style.color = 'var(--text-muted)'}
      >
        <ArrowLeft size={14} />
        返回病患列表
      </button>

      <div className="grid grid-cols-[320px_1fr] gap-5">
        {/* Profile */}
        <div className="flex flex-col gap-4">
          <Panel>
            <PanelBody>
              <div className="flex flex-col items-center text-center py-4">
                <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold text-white mb-4"
                  style={{ background: 'linear-gradient(135deg, #3b82f6, var(--purple))' }}>
                  {patient.name[0]}
                </div>
                <div className="font-display text-xl font-bold mb-1">{patient.name}</div>
                <div className="font-mono text-[12px] mb-3" style={{ color: 'var(--text-muted)' }}>
                  {patient.id}
                </div>
                <StatusBadge status={patient.status} />
              </div>

              <div className="mt-4 pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
                <div className="text-[12px] mb-2" style={{ color: 'var(--text-muted)' }}>風險評分</div>
                <RiskBar score={patient.riskScore} />
              </div>
            </PanelBody>
          </Panel>

          <Panel>
            <PanelHeader title="病患資訊" />
            <PanelBody padding={false}>
              {INFO_ROWS.map((row) => (
                <div key={row.label} className="flex justify-between px-5 py-3 border-b text-[13px]"
                  style={{ borderColor: 'var(--border)' }}>
                  <span style={{ color: 'var(--text-muted)' }}>{row.label}</span>
                  <span className="font-medium">{row.value}</span>
                </div>
              ))}
            </PanelBody>
          </Panel>

          <button
            onClick={() => router.push('/diagnosis')}
            className="flex items-center justify-center gap-2 py-3 rounded-[12px] text-[14px] font-medium border transition-all"
            style={{
              background: 'var(--accent-dim)',
              borderColor: 'rgba(0,212,255,0.3)',
              color: 'var(--accent)',
            }}
          >
            <Brain size={16} />
            啟動 AI 診斷分析
          </button>
        </div>

        {/* Vitals */}
        <div className="flex flex-col gap-4">
          <Panel>
            <PanelHeader title="生命體徵趨勢" tag="今日" />
            <PanelBody>
              <VitalChart data={MOCK_VITALS} />
            </PanelBody>
          </Panel>

          <Panel>
            <PanelHeader title="最新量測數值" tag="14:32" />
            <PanelBody>
              <div className="grid grid-cols-4 gap-4">
                {[
                  { label: '心率', value: '74', unit: 'bpm', color: 'var(--red)' },
                  { label: '血壓', value: '122/80', unit: 'mmHg', color: 'var(--accent)' },
                  { label: '血氧', value: '98', unit: '%', color: 'var(--green)' },
                  { label: '體溫', value: '36.7', unit: '°C', color: 'var(--amber)' },
                ].map((v) => (
                  <div key={v.label} className="p-4 rounded-[10px] text-center"
                    style={{ background: 'var(--surface2)', border: '1px solid var(--border)' }}>
                    <div className="font-mono text-[11px] mb-2" style={{ color: 'var(--text-muted)' }}>
                      {v.label}
                    </div>
                    <div className="font-display text-2xl font-extrabold" style={{ color: v.color }}>
                      {v.value}
                    </div>
                    <div className="font-mono text-[10px] mt-1" style={{ color: 'var(--text-muted)' }}>
                      {v.unit}
                    </div>
                  </div>
                ))}
              </div>
            </PanelBody>
          </Panel>
        </div>
      </div>
    </AppShell>
  )
}
