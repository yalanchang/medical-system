import type {
    Patient,
    Alert,
    PatientFlowPoint,
    DepartmentStat,
    VitalReading,
    DiagnosisSession,
    KpiData,
    Report,
    User,
  } from '@/types'
  
  // ─── Current User ─────────────────────────────────────────────────────────────
  export const MOCK_USER: User = {
    id: 'u-001',
    name: '王建明',
    role: 'doctor',
    department: '心臟內科',
    avatarInitial: '王',
  }
  
  // ─── KPI ─────────────────────────────────────────────────────────────────────
  export const MOCK_KPI: KpiData = {
    todayPatients: 247,
    todayPatientsDelta: 12,
    activeAlerts: 8,
    aiAccuracy: 94.2,
    inpatients: 31,
  }
  
  // ─── Patient Flow ─────────────────────────────────────────────────────────────
  export const MOCK_PATIENT_FLOW: PatientFlowPoint[] = [
    { time: '00:00', patients: 4,  critical: 1 },
    { time: '03:00', patients: 2,  critical: 0 },
    { time: '06:00', patients: 8,  critical: 2 },
    { time: '09:00', patients: 24, critical: 3 },
    { time: '12:00', patients: 31, critical: 4 },
    { time: '15:00', patients: 28, critical: 2 },
    { time: '18:00', patients: 19, critical: 3 },
    { time: '21:00', patients: 11, critical: 1 },
  ]
  
  // ─── Departments ──────────────────────────────────────────────────────────────
  export const MOCK_DEPARTMENTS: DepartmentStat[] = [
    { name: '急診',  value: 28, color: '#ef4444' },
    { name: '內科',  value: 22, color: '#3b82f6' },
    { name: '外科',  value: 18, color: '#10b981' },
    { name: '兒科',  value: 15, color: '#f59e0b' },
    { name: '婦科',  value: 17, color: '#a855f7' },
  ]
  
  // ─── Patients ─────────────────────────────────────────────────────────────────
  export const MOCK_PATIENTS: Patient[] = [
    {
      id: 'P-00124', name: '林○○', age: 58, gender: '男',
      department: '心臟內科', status: 'critical', riskScore: 87,
      lastSeen: '14:32', admittedAt: '2025-02-20',
      diagnosis: '急性心肌梗塞', bloodType: 'A', phone: '0912-345-678',
    },
    {
      id: 'P-00231', name: '王○○', age: 34, gender: '女',
      department: '急診', status: 'warning', riskScore: 62,
      lastSeen: '13:55', admittedAt: '2025-02-24',
      diagnosis: '急性腹痛待查', bloodType: 'O', phone: '0923-456-789',
    },
    {
      id: 'P-00318', name: '陳○○', age: 71, gender: '男',
      department: '神經外科', status: 'critical', riskScore: 91,
      lastSeen: '14:10', admittedAt: '2025-02-18',
      diagnosis: '腦出血', bloodType: 'B', phone: '0934-567-890',
    },
    {
      id: 'P-00445', name: '張○○', age: 45, gender: '女',
      department: '內科', status: 'stable', riskScore: 28,
      lastSeen: '12:40', admittedAt: '2025-02-25',
      diagnosis: '高血壓複診', bloodType: 'AB', phone: '0945-678-901',
    },
    {
      id: 'P-00512', name: '李○○', age: 62, gender: '男',
      department: '心臟內科', status: 'warning', riskScore: 55,
      lastSeen: '14:01', admittedAt: '2025-02-22',
      diagnosis: '心房顫動', bloodType: 'A', phone: '0956-789-012',
    },
    {
      id: 'P-00634', name: '吳○○', age: 29, gender: '女',
      department: '婦科', status: 'stable', riskScore: 15,
      lastSeen: '11:20', admittedAt: '2025-02-26',
      diagnosis: '定期回診', bloodType: 'O', phone: '0967-890-123',
    },
    {
      id: 'P-00712', name: '黃○○', age: 53, gender: '男',
      department: '外科', status: 'warning', riskScore: 67,
      lastSeen: '13:15', admittedAt: '2025-02-21',
      diagnosis: '術後恢復觀察', bloodType: 'B', phone: '0978-901-234',
    },
  ]
  
  // ─── Alerts ───────────────────────────────────────────────────────────────────
  export const MOCK_ALERTS: Alert[] = [
    { id: 'a-001', patientId: 'P-00318', patientName: '陳○○', message: '心率異常：147 bpm', time: '2 分鐘前', level: 'critical', read: false },
    { id: 'a-002', patientId: 'P-00124', patientName: '林○○', message: 'AI 偵測心電圖異常波形', time: '8 分鐘前', level: 'critical', read: false },
    { id: 'a-003', patientId: 'P-00231', patientName: '王○○', message: '血壓升高：158/95 mmHg', time: '15 分鐘前', level: 'warning', read: false },
    { id: 'a-004', patientId: 'P-00512', patientName: '李○○', message: '血氧濃度下降至 93%', time: '22 分鐘前', level: 'warning', read: false },
    { id: 'a-005', patientId: 'P-00712', patientName: '黃○○', message: '術後體溫偏高：38.4°C', time: '35 分鐘前', level: 'warning', read: true },
  ]
  
  // ─── Vital Signs ─────────────────────────────────────────────────────────────
  export const MOCK_VITALS: VitalReading[] = [
    { time: '08:00', heartRate: 72,  systolic: 120, diastolic: 78,  oxygen: 98, temperature: 36.5 },
    { time: '09:00', heartRate: 75,  systolic: 118, diastolic: 76,  oxygen: 97, temperature: 36.6 },
    { time: '10:00', heartRate: 88,  systolic: 135, diastolic: 88,  oxygen: 95, temperature: 37.1 },
    { time: '11:00', heartRate: 92,  systolic: 142, diastolic: 92,  oxygen: 94, temperature: 37.3 },
    { time: '12:00', heartRate: 85,  systolic: 138, diastolic: 89,  oxygen: 96, temperature: 37.0 },
    { time: '13:00', heartRate: 78,  systolic: 125, diastolic: 82,  oxygen: 97, temperature: 36.8 },
    { time: '14:00', heartRate: 74,  systolic: 122, diastolic: 80,  oxygen: 98, temperature: 36.7 },
  ]
  
  // ─── AI Diagnosis ─────────────────────────────────────────────────────────────
  export const MOCK_DIAGNOSIS_SESSION: DiagnosisSession = {
    id: 'diag-001',
    patientId: 'P-00124',
    patientName: '林○○',
    imagingType: 'chest_xray',
    createdAt: '2025-02-26T14:00:00',
    status: 'completed',
    overallRisk: 72,
    overallRiskLabel: '中高風險',
    recommendation: '建議安排進一步 CT 掃描及心臟科會診，優先處理右下肺葉病變，並評估心臟肥大情形。',
    findings: [
      {
        id: 'f-001', tag: '肺部', confidence: 82,
        description: '右下肺葉密度增加，建議排除肺炎',
        annotation: { top: '55%', left: '60%', width: 60, height: 60, color: '#ff4060' },
      },
      {
        id: 'f-002', tag: '心臟', confidence: 71,
        description: '心臟輪廓略大，心胸比 0.54',
        annotation: { top: '35%', left: '38%', width: 70, height: 65, color: '#ffb520' },
      },
      {
        id: 'f-003', tag: '積液', confidence: 58,
        description: '右側肋膈角略鈍，少量積液可能',
        annotation: { top: '70%', left: '58%', width: 35, height: 30, color: '#ffb520' },
      },
      {
        id: 'f-004', tag: '骨骼', confidence: 94,
        description: '骨骼結構正常，無明顯骨折跡象',
      },
    ],
  }
  
  // ─── Radar data ───────────────────────────────────────────────────────────────
  export const MOCK_RADAR_DATA = [
    { subject: '心臟病變', value: 82, fullMark: 100 },
    { subject: '肺部病變', value: 67, fullMark: 100 },
    { subject: '骨骼異常', value: 45, fullMark: 100 },
    { subject: '腫瘤偵測', value: 23, fullMark: 100 },
    { subject: '血管阻塞', value: 71, fullMark: 100 },
    { subject: '神經病變', value: 38, fullMark: 100 },
  ]
  
  // ─── Reports ─────────────────────────────────────────────────────────────────
  export const MOCK_REPORTS: Report[] = [
    { id: 'r-001', title: '胸部 X 光 AI 診斷報告', patientId: 'P-00124', patientName: '林○○', createdAt: '2025-02-26', type: 'diagnosis', status: 'finalized' },
    { id: 'r-002', title: '腦部 CT 診斷報告',       patientId: 'P-00318', patientName: '陳○○', createdAt: '2025-02-25', type: 'diagnosis', status: 'finalized' },
    { id: 'r-003', title: '術後恢復評估報告',       patientId: 'P-00712', patientName: '黃○○', createdAt: '2025-02-24', type: 'discharge', status: 'draft' },
    { id: 'r-004', title: '心臟科轉介單',           patientId: 'P-00512', patientName: '李○○', createdAt: '2025-02-23', type: 'referral', status: 'finalized' },
  ]