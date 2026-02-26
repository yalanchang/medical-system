"use client";

import AppShell from '@/components/layout/AppShell'
import KpiCard from '@/components/ui/KpiCard'
import { Panel, PanelHeader, PanelBody } from '@/components/ui/Panel'
import { AlertDot } from '@/components/ui/StatusBadge'
import PatientFlowChart from '@/components/charts/Patientflowchart'
import DepartmentChart from '@/components/charts/Departmentchart'
import VitalChart from '@/components/charts/Vitalchart'
import {
  MOCK_KPI, MOCK_PATIENT_FLOW, MOCK_DEPARTMENTS,
  MOCK_ALERTS, MOCK_VITALS,
} from '@/lib/mock/data'

export default function DashboardPage() {
  const kpis = [
    {
      variant: 'blue' as const, icon: '🫀',
      value: `${MOCK_KPI.todayPatients}`,
      label: '今日看診人數',
      delta: `↑ ${MOCK_KPI.todayPatientsDelta}% 較昨日`, deltaDir: 'up' as const,
    },
    {
      variant: 'red' as const, icon: '⚠️',
      value: `${MOCK_KPI.activeAlerts}`,
      label: '當前警報數',
      delta: '↑ 3 較上一小時', deltaDir: 'down' as const,
    },
    {
      variant: 'green' as const, icon: '🧠',
      value: `${MOCK_KPI.aiAccuracy}%`,
      label: 'AI 診斷準確率',
      delta: '↑ 1.4% 較上月', deltaDir: 'up' as const,
    },
    {
      variant: 'purple' as const, icon: '🏥',
      value: `${MOCK_KPI.inpatients}`,
      label: '住院中病患',
      delta: '→ 與昨日持平', deltaDir: 'neutral' as const,
    },
  ]

  return (
    <AppShell title="儀表板總覽">
      {/* KPI Row */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {kpis.map((k, i) => (
          <KpiCard key={i} {...k} />
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-[2fr_1fr] gap-4 mb-6">
        <Panel>
          <PanelHeader title="24 小時病患流量" tag="今日 · 即時" />
          <PanelBody>
            <PatientFlowChart data={MOCK_PATIENT_FLOW} />
          </PanelBody>
        </Panel>

        <Panel>
          <PanelHeader title="科別佔比" tag="今日" />
          <PanelBody>
            <DepartmentChart data={MOCK_DEPARTMENTS} />
          </PanelBody>
        </Panel>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Panel>
          <PanelHeader
            title="即時警報"
            tag={`${MOCK_ALERTS.filter(a => !a.read).length} 則`}
            tagVariant="danger"
          />
          <PanelBody padding={false}>
            {MOCK_ALERTS.map((a) => (
              <div key={a.id} className="flex gap-3 px-5 py-[14px] border-b items-start transition-colors cursor-pointer"
                style={{ borderColor: 'var(--border)' }}
                onMouseEnter={(e) => (e.currentTarget as HTMLDivElement).style.background = 'var(--surface2)'}
                onMouseLeave={(e) => (e.currentTarget as HTMLDivElement).style.background = ''}>
                <AlertDot level={a.level} />
                <div className="flex-1">
                  <div className="text-[13px]">{a.message}</div>
                  <div className="font-mono text-[11px] mt-[3px]" style={{ color: 'var(--text-muted)' }}>
                    <span style={{ color: 'var(--accent)' }}>{a.patientId}</span> · {a.time}
                  </div>
                </div>
              </div>
            ))}
          </PanelBody>
        </Panel>

        <Panel>
          <PanelHeader title="生命體徵趨勢" tag="P-00124 · 林○○" />
          <PanelBody>
            <VitalChart data={MOCK_VITALS} />
          </PanelBody>
        </Panel>
      </div>
    </AppShell>
  )
}