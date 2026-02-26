import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type { PatientStatus, AlertLevel } from '@/types'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getRiskColor(score: number): string {
  if (score >= 80) return '#ff4060'
  if (score >= 50) return '#ffb520'
  return '#00e5a0'
}

export function getConfidenceColor(confidence: number): string {
  if (confidence >= 80) return '#ff4060'
  if (confidence >= 60) return '#ffb520'
  return '#00e5a0'
}

export function getStatusLabel(status: PatientStatus): string {
  const map: Record<PatientStatus, string> = {
    critical: '危急',
    warning: '注意',
    stable: '穩定',
  }
  return map[status]
}

export function getAlertLevelLabel(level: AlertLevel): string {
  const map: Record<AlertLevel, string> = {
    critical: '危急',
    warning: '警告',
    info: '資訊',
  }
  return map[level]
}

export function formatTime(date: Date): string {
  return date.toLocaleTimeString('zh-TW', { hour12: false })
}

export function formatDate(dateStr: string): string {
  const d = new Date(dateStr)
  return d.toLocaleDateString('zh-TW', { year: 'numeric', month: '2-digit', day: '2-digit' })
}

export function getImagingTypeLabel(type: string): string {
  const map: Record<string, string> = {
    chest_xray: '胸部 X 光',
    ct_scan: 'CT 掃描',
    mri: 'MRI 核磁共振',
    ultrasound: '超音波',
  }
  return map[type] ?? type
}