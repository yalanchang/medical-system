import { GoogleGenerativeAI } from '@google/generative-ai'
import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '../auth/[...nextauth]/route'
import { connectDB } from '../../../lib/db/mongoose'
import Diagnosis from '../../../lib/models/Diagnosis'
import Patient from '../../../lib/models/Patient'
import mongoose from 'mongoose'

const client = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!)

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) return NextResponse.json({ error: '請先登入' }, { status: 401 })

    const userId = session.user?.id
    if (!userId) {
      return NextResponse.json({ error: '使用者資訊不完整' }, { status: 400 })
    }

    await connectDB()

    const { patientId, imagingType, imageDescription, clinicalNotes } = await req.json()
    if (!patientId || !imagingType || !imageDescription) {
      return NextResponse.json({ error: '缺少必要欄位' }, { status: 400 })
    }

    const query = mongoose.isValidObjectId(patientId)
      ? { $or: [{ _id: patientId }, { patientId }] }
      : { patientId }

    const patient = await Patient.findOne(query)
    if (!patient) return NextResponse.json({ error: '找不到病患' }, { status: 404 })

    const diagnosisRecord = await Diagnosis.create({
      patientId: patient._id,
      patientName: patient.name,
      imagingType,
      imageDescription,
      clinicalNotes,
      status: 'analyzing',
      createdBy: userId,
    })

    const imagingLabels: Record<string, string> = {
      chest_xray: '胸部 X 光', ct_scan: 'CT 掃描', mri: 'MRI 核磁共振', ultrasound: '超音波',
    }

    const prompt = `你是一位經驗豐富的放射科 AI 輔助診斷系統。請根據以下醫療影像描述，提供專業的診斷分析。

影像類型：${imagingLabels[imagingType] ?? imagingType}
病患資訊：${patient.name}，${patient.age} 歲，${patient.gender}
影像描述：${imageDescription}
${clinicalNotes ? `臨床備註：${clinicalNotes}` : ''}

請嚴格只回應以下 JSON 格式，不要有任何其他文字：
{
  "findings": [
    { "id": "f-001", "tag": "部位標籤", "description": "發現描述（繁體中文）", "confidence": 數字0到100 }
  ],
  "overallRisk": 數字0到100,
  "overallRiskLabel": "低風險或中風險或中高風險或高風險",
  "recommendation": "建議處置方式（繁體中文，2-3句話）"
}

請提供 3-5 個發現。`

const model = client.getGenerativeModel({ model: 'gemini-2.0-flash-lite' })
    const result = await model.generateContent(prompt)
    const rawText = result.response.text()

    const jsonMatch = rawText.match(/\{[\s\S]*\}/)
    if (!jsonMatch) throw new Error('AI 回應格式錯誤')
    const parsed = JSON.parse(jsonMatch[0])

    const updated = await Diagnosis.findByIdAndUpdate(
      diagnosisRecord._id,
      {
        $set: {
          status: 'completed',
          findings: parsed.findings,
          overallRisk: parsed.overallRisk,
          overallRiskLabel: parsed.overallRiskLabel,
          recommendation: parsed.recommendation,
        },
      },
      { new: true }
    ).lean()

    await Patient.findByIdAndUpdate(patient._id, {
      $set: { riskScore: parsed.overallRisk, lastSeen: new Date() },
    })

    return NextResponse.json({ success: true, data: updated })
  } catch (err) {
    console.error('Diagnosis API error:', err)
    return NextResponse.json({ error: '診斷分析失敗' }, { status: 500 })
  }
}

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) return NextResponse.json({ error: '請先登入' }, { status: 401 })
    await connectDB()
    const { searchParams } = new URL(req.url)
    const patientId = searchParams.get('patientId')
    const records = await Diagnosis.find(patientId ? { patientId } : {})
      .sort({ createdAt: -1 })
      .limit(20)
      .lean()
    return NextResponse.json({ success: true, data: records })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: '載入失敗' }, { status: 500 })
  }
}