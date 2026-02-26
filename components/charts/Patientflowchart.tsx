'use client'

import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from 'recharts'
import CustomTooltip from './Customtooltip'
import type { PatientFlowPoint } from '@/types'

interface PatientFlowChartProps {
  data: PatientFlowPoint[]
}

export default function PatientFlowChart({ data }: PatientFlowChartProps) {
  return (
    <div>
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: -10 }}>
          <defs>
            <linearGradient id="gradBlue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#00d4ff" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#00d4ff" stopOpacity={0}   />
            </linearGradient>
            <linearGradient id="gradRed" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#ff4060" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#ff4060" stopOpacity={0}   />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(255,255,255,0.04)" strokeDasharray="4 4" />
          <XAxis
            dataKey="time"
            tick={{ fill: '#5a6478', fontSize: 11, fontFamily: 'DM Mono' }}
            axisLine={false} tickLine={false}
          />
          <YAxis
            tick={{ fill: '#5a6478', fontSize: 11, fontFamily: 'DM Mono' }}
            axisLine={false} tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone" dataKey="patients" name="病患數"
            stroke="#00d4ff" strokeWidth={2} fill="url(#gradBlue)" dot={false}
          />
          <Area
            type="monotone" dataKey="critical" name="危急"
            stroke="#ff4060" strokeWidth={2} fill="url(#gradRed)" dot={false}
          />
        </AreaChart>
      </ResponsiveContainer>

      <div className="flex gap-4 mt-3">
        {[
          { color: '#00d4ff', label: '病患總數' },
          { color: '#ff4060', label: '危急病患' },
        ].map((l) => (
          <div key={l.label} className="flex items-center gap-[6px] text-[12px]"
            style={{ color: 'var(--text-muted)' }}>
            <span className="w-2 h-2 rounded-full" style={{ background: l.color }} />
            {l.label}
          </div>
        ))}
      </div>
    </div>
  )
}