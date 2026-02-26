// ─── Patient ──────────────────────────────────────────────────────────────────
export type PatientStatus = 'critical' | 'warning' | 'stable'

export interface Patient {
  id: string
  name: string
  age: number
  gender: '男' | '女'
  department: string
  status: PatientStatus
  riskScore: number
  lastSeen: string
  admittedAt: string
  diagnosis?: string
  phone?: string
  bloodType?: string
}

// ─── Vital Signs ──────────────────────────────────────────────────────────────
export interface VitalReading {
  time: string
  heartRate: number
  systolic: number
  diastolic: number
  oxygen: number
  temperature: number
}

// ─── Alert ────────────────────────────────────────────────────────────────────
export type AlertLevel = 'critical' | 'warning' | 'info'

export interface Alert {
  id: string
  patientId: string
  patientName: string
  message: string
  time: string
  level: AlertLevel
  read: boolean
}

// ─── Chart Data ───────────────────────────────────────────────────────────────
export interface PatientFlowPoint {
  time: string
  patients: number
  critical: number
}

export interface DepartmentStat {
  name: string
  value: number
  color: string
}

// ─── AI Diagnosis ─────────────────────────────────────────────────────────────
export type ImagingType = 'chest_xray' | 'ct_scan' | 'mri' | 'ultrasound'

export interface DiagnosisSession {
  id: string
  patientId: string
  patientName: string
  imagingType: ImagingType
  createdAt: string
  status: 'pending' | 'analyzing' | 'completed' | 'failed'
  findings: Finding[]
  overallRisk: number
  overallRiskLabel: string
  recommendation: string
}

export interface Finding {
  id: string
  tag: string
  description: string
  confidence: number
  annotation?: AnnotationRegion
}

export interface AnnotationRegion {
  top: string
  left: string
  width: number
  height: number
  color: string
}

// ─── AI API ───────────────────────────────────────────────────────────────────
export interface AIAnalysisRequest {
  patientId: string
  imagingType: ImagingType
  imageDescription: string
  clinicalNotes?: string
}

export interface AIAnalysisResponse {
  findings: Finding[]
  overallRisk: number
  overallRiskLabel: string
  recommendation: string
  rawResponse?: string
}

// ─── Dashboard KPI ────────────────────────────────────────────────────────────
export interface KpiData {
  todayPatients: number
  todayPatientsDelta: number
  activeAlerts: number
  aiAccuracy: number
  inpatients: number
}

// ─── Report ───────────────────────────────────────────────────────────────────
export interface Report {
  id: string
  title: string
  patientId: string
  patientName: string
  createdAt: string
  type: 'diagnosis' | 'discharge' | 'referral'
  status: 'draft' | 'finalized'
}

// ─── Auth / User ──────────────────────────────────────────────────────────────
export type UserRole = 'doctor' | 'nurse' | 'admin'

export interface User {
  id: string
  name?: string | null
  role: UserRole
  department: string
  avatarInitial: string
}

// ─── NextAuth Type Extensions ─────────────────────────────────────────────────
import NextAuth from 'next-auth'

declare module 'next-auth' {
  interface User {
    id: string
    name?: string | null
    role: UserRole
    department: string
    avatarInitial: string
  }

  interface Session {
    user: User
  }
}