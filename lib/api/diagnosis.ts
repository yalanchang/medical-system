import type { AIAnalysisRequest, AIAnalysisResponse } from '@/types'

export async function analyzeDiagnosis(
  data: AIAnalysisRequest
): Promise<AIAnalysisResponse> {
  const res = await fetch('/api/diagnosis', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })

  const json = await res.json()
  if (!json.success) throw new Error(json.error)
  return json.data as AIAnalysisResponse
}