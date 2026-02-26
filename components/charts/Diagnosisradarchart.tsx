'use client'

import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis,
  ResponsiveContainer,
} from 'recharts'

interface RadarDataPoint {
  subject: string
  value: number
  fullMark: number
}

interface DiagnosisRadarChartProps {
  data: RadarDataPoint[]
}

export default function DiagnosisRadarChart({ data }: DiagnosisRadarChartProps) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <RadarChart data={data} margin={{ top: 10, right: 30, bottom: 10, left: 30 }}>
        <PolarGrid stroke="rgba(255,255,255,0.06)" />
        <PolarAngleAxis
          dataKey="subject"
          tick={{ fill: '#8b96aa', fontSize: 12, fontFamily: 'DM Sans' }}
        />
        <Radar
          name="風險指數"
          dataKey="value"
          stroke="#00d4ff"
          fill="#00d4ff"
          fillOpacity={0.15}
          strokeWidth={2}
        />
      </RadarChart>
    </ResponsiveContainer>
  )
}