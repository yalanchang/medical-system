'use client'

import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from 'recharts'
import CustomTooltip from './Customtooltip'
import type { VitalReading } from '@/types'

interface VitalChartProps {
  data: VitalReading[]
}

export default function VitalChart({ data }: VitalChartProps) {
  const LINES = [
    { key: 'heartRate', name: '心率',  color: '#ff4060' },
    { key: 'systolic',  name: '血壓',  color: '#00d4ff' },
    { key: 'oxygen',    name: '血氧%', color: '#00e5a0' },
  ]

  return (
    <div>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: -10 }}>
          <CartesianGrid stroke="rgba(255,255,255,0.04)" strokeDasharray="4 4" />
          <XAxis
            dataKey="time"
            tick={{ fill: '#5a6478', fontSize: 10, fontFamily: 'DM Mono' }}
            axisLine={false} tickLine={false}
          />
          <YAxis
            tick={{ fill: '#5a6478', fontSize: 10, fontFamily: 'DM Mono' }}
            axisLine={false} tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          {LINES.map((l) => (
            <Line
              key={l.key}
              type="monotone"
              dataKey={l.key}
              name={l.name}
              stroke={l.color}
              strokeWidth={2}
              dot={false}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>

      <div className="flex gap-4 mt-3 flex-wrap">
        {LINES.map((l) => (
          <div key={l.key} className="flex items-center gap-[6px] text-[12px]"
            style={{ color: 'var(--text-muted)' }}>
            <span className="w-2 h-2 rounded-full" style={{ background: l.color }} />
            {l.name}
          </div>
        ))}
      </div>
    </div>
  )
}