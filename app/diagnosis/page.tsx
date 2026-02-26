'use client'

import { useEffect ,useRef} from 'react'
import toast from 'react-hot-toast'
import AppShell from '@/components/layout/AppShell'
import { Panel, PanelHeader, PanelBody } from '@/components/ui/Panel'
import XRayViewer from '@/components/diagnosis/XRayViewer'
import AIFindingsPanel from '@/components/diagnosis/AIFindingsPanel'
import DiagnosisRadarChart from '@/components/charts/Diagnosisradarchart'
import { useDiagnosisStore } from '@/store/diagnosisStore'
import { MOCK_RADAR_DATA } from '@/lib/mock/data'
import { getImagingTypeLabel } from '@/lib/utils'

export default function DiagnosisPage() {
  const { session, isAnalyzing, error, startAnalysis, resetSession, setUseMockData, useMockData } =
    useDiagnosisStore()

    const hasStarted = useRef(false) 


    useEffect(() => {
      if (!session && !isAnalyzing && !hasStarted.current) {
        hasStarted.current = true
        handleStartAnalysis()
      }
    }, [])

  useEffect(() => {
    if (error) toast.error(error)
  }, [error])

  const handleStartAnalysis = () => {
    console.log('handleStartAnalysis called, useMockData:', useMockData) 

    startAnalysis({
      patientId: 'P-00124',
      imagingType: 'chest_xray',
      imageDescription:
        '右下肺葉可見密度增加陰影，心臟輪廓略大，心胸比約 0.54，右側肋膈角略鈍。骨骼結構整體正常，無明顯骨折跡象。',
      clinicalNotes: '58 歲男性，有高血壓及糖尿病病史，主訴呼吸困難及胸痛',
    })
  }


  return (
    <AppShell title="AI 診斷分析">
      <div className="flex items-center justify-between mb-5">
        <div>
          <div className="font-display text-base font-bold">AI 影像診斷分析</div>
          <div className="font-mono text-[12px] mt-[2px]" style={{ color: 'var(--text-muted)' }}>
            病患 P-00124 · 林○○ · 58 歲 ·{' '}
            {session ? getImagingTypeLabel(session.imagingType) : '胸部 X 光'}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setUseMockData(!useMockData)}
            className="font-mono text-[11px] px-3 py-[6px] rounded-[8px] border transition-all"
            style={{
              background: useMockData ? 'var(--amber-dim)' : 'var(--green-dim)',
              borderColor: useMockData ? 'rgba(255,181,32,0.3)' : 'rgba(0,229,160,0.3)',
              color: useMockData ? 'var(--amber)' : 'var(--green)',
            }}
          >
            {useMockData ? '🔧 Demo 模式' : '🔴 Gemini API'}
          </button>

          <span className="font-mono text-[10px] px-2 py-[3px] rounded-full border"
            style={{ background: 'var(--green-dim)', color: 'var(--green)', borderColor: 'rgba(0,229,160,0.2)' }}>
            ✓ 影像已上傳
          </span>
          <span className="font-mono text-[10px] px-2 py-[3px] rounded-full border transition-all"
            style={{
              background: isAnalyzing ? 'var(--accent-dim)' : 'rgba(0,229,160,0.1)',
              color: isAnalyzing ? 'var(--accent)' : 'var(--green)',
              borderColor: isAnalyzing ? 'rgba(0,212,255,0.2)' : 'rgba(0,229,160,0.2)',
            }}>
            {isAnalyzing ? '🧠 AI 分析中...' : '✓ 分析完成'}
          </span>

          <button
            onClick={() => { resetSession(); setTimeout(handleStartAnalysis, 100) }}
            className="font-mono text-[11px] px-3 py-[6px] rounded-[8px] border transition-all"
            style={{ background: 'var(--surface2)', borderColor: 'var(--border)', color: 'var(--text-muted)' }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLButtonElement
              el.style.borderColor = 'var(--border-bright)'
              el.style.color = 'var(--text)'
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLButtonElement
              el.style.borderColor = 'var(--border)'
              el.style.color = 'var(--text-muted)'
            }}
          >
            重新分析
          </button>
        </div>
      </div>

      <div className="grid grid-cols-[1fr_380px] gap-5 mb-5">
        <XRayViewer
          isScanning={isAnalyzing}
          findings={session?.findings ?? []}
        />
        <AIFindingsPanel
          isScanning={isAnalyzing}
          session={session}
          onExport={() => toast.success('報告已匯出 PDF')}
          onReferral={() => toast.success('轉介單已建立')}
        />
      </div>

      {session && !isAnalyzing && (
        <Panel>
          <PanelHeader title="AI 多維度病變評估" tag="信心指數分佈" />
          <PanelBody>
            <DiagnosisRadarChart data={MOCK_RADAR_DATA} />
          </PanelBody>
        </Panel>
      )}
    </AppShell>
  )
}