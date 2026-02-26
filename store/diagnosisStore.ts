import { create } from 'zustand'
import type { DiagnosisSession, AIAnalysisRequest } from '@/types'
import { analyzeDiagnosis } from '@/lib/api/diagnosis'
import { MOCK_DIAGNOSIS_SESSION } from '@/lib/mock/data'

interface DiagnosisState {
  session: DiagnosisSession | null
  isAnalyzing: boolean
  error: string | null
  useMockData: boolean
  startAnalysis: (req: AIAnalysisRequest) => Promise<void>
  resetSession: () => void
  loadMockSession: () => void
  setUseMockData: (v: boolean) => void
}

export const useDiagnosisStore = create<DiagnosisState>((set, get) => ({
  session: null,
  isAnalyzing: false,
  error: null,
  useMockData: false, 

  startAnalysis: async (req) => {
    set({ isAnalyzing: true, error: null, session: null })

    if (get().useMockData) {
      await new Promise((r) => setTimeout(r, 3500))
      set({
        session: { ...MOCK_DIAGNOSIS_SESSION, patientId: req.patientId },
        isAnalyzing: false,
      })
      return
    }

    try {
      const result = await analyzeDiagnosis(req)
      set({
        session: {
          id: `diag-${Date.now()}`,
          patientId: req.patientId,
          patientName: '',
          imagingType: req.imagingType,
          createdAt: new Date().toISOString(),
          status: 'completed',
          findings: result.findings,
          overallRisk: result.overallRisk,
          overallRiskLabel: result.overallRiskLabel,
          recommendation: result.recommendation,
        },
        isAnalyzing: false,
      })
    } catch (e: unknown) {
      set({
        error: e instanceof Error ? e.message : '分析失敗',
        isAnalyzing: false,
      })
    }
  },

  resetSession: () => set({ session: null, error: null }),

  loadMockSession: () =>
    set({ session: MOCK_DIAGNOSIS_SESSION, isAnalyzing: false }),

  setUseMockData: (v) => set({ useMockData: v }),
}))