'use client'

import { useState } from 'react'
import { Search } from 'lucide-react'
import AppShell from '@/components/layout/AppShell'
import { Panel, PanelHeader, PanelBody } from '@/components/ui/Panel'
import PatientsTable from '@/components/patients/Patientstable'
import { MOCK_PATIENTS } from '@/lib/mock/data'
import type { PatientStatus } from '@/types'

const STATUS_FILTERS: { label: string; value: PatientStatus | 'all' }[] = [
  { label: '全部', value: 'all' },
  { label: '危急', value: 'critical' },
  { label: '注意', value: 'warning' },
  { label: '穩定', value: 'stable' },
]

export default function PatientsPage() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<PatientStatus | 'all'>('all')

  const filtered = MOCK_PATIENTS.filter((p) => {
    const matchSearch =
      !search ||
      p.name.includes(search) ||
      p.id.includes(search) ||
      p.department.includes(search)
    const matchStatus = statusFilter === 'all' || p.status === statusFilter
    return matchSearch && matchStatus
  })

  return (
    <AppShell title="病患管理">
      <Panel>
        <PanelHeader
          title="病患列表"
          tag={`${filtered.length} 位病患`}
          right={
            <div className="flex items-center gap-2">
              {/* Status filter */}
              <div className="flex items-center gap-1 p-[3px] rounded-[8px]"
                style={{ background: 'var(--surface2)', border: '1px solid var(--border)' }}>
                {STATUS_FILTERS.map((f) => (
                  <button
                    key={f.value}
                    onClick={() => setStatusFilter(f.value)}
                    className="px-3 py-[5px] rounded-[6px] text-[12px] transition-all font-mono"
                    style={{
                      background: statusFilter === f.value ? 'var(--surface)' : 'transparent',
                      color: statusFilter === f.value ? 'var(--text)' : 'var(--text-muted)',
                      border: statusFilter === f.value ? '1px solid var(--border-bright)' : '1px solid transparent',
                    }}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              {/* Search */}
              <div className="flex items-center gap-2 px-3 py-[7px] rounded-[8px] border"
                style={{ background: 'var(--surface2)', borderColor: 'var(--border)' }}>
                <Search size={13} style={{ color: 'var(--text-muted)' }} />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="搜尋病患、科別..."
                  className="bg-transparent text-[13px] outline-none w-[180px]"
                  style={{ color: 'var(--text)', fontFamily: 'var(--font-dm-sans)' }}
                />
              </div>
            </div>
          }
        />
        <PanelBody padding={false}>
          <PatientsTable patients={filtered} />
        </PanelBody>
      </Panel>
    </AppShell>
  )
}
