'use client'

import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'
import type { DepartmentStat } from '@/types'

interface DepartmentChartProps {
  data: DepartmentStat[]
}

export default function DepartmentChart({ data }: DepartmentChartProps) {
  return (
    <div className="flex items-center gap-4">
      <ResponsiveContainer width={160} height={160}>
        <PieChart>
          <Pie
            data={data} cx="50%" cy="50%"
            innerRadius={45} outerRadius={72}
            dataKey="value" strokeWidth={0}
          >
            {data.map((d, i) => (
              <Cell key={i} fill={d.color} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>

      <div className="flex flex-col gap-[10px] flex-1">
        {data.map((d) => (
          <div key={d.name} className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-[13px]">
              <div className="w-[3px] h-[14px] rounded-full" style={{ background: d.color }} />
              <span style={{ color: 'var(--text)' }}>{d.name}</span>
            </div>
            <span className="font-mono text-[12px]" style={{ color: 'var(--text-muted)' }}>
              {d.value}%
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}