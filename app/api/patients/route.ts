import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import { connectDB } from '@/lib/db/mongoose'
import Patient from '@/lib/models/Patient'

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) return NextResponse.json({ error: '請先登入' }, { status: 401 })

    await connectDB()

    const { searchParams } = new URL(req.url)
    const status = searchParams.get('status')
    const search = searchParams.get('search')
    const page   = parseInt(searchParams.get('page') ?? '1')
    const limit  = parseInt(searchParams.get('limit') ?? '20')

    const query: any = {}
    if (status && status !== 'all') query.status = status
    if (search) {
      query.$or = [
        { name:       { $regex: search, $options: 'i' } },
        { patientId:  { $regex: search, $options: 'i' } },
        { department: { $regex: search, $options: 'i' } },
      ]
    }

    const [patients, total] = await Promise.all([
      Patient.find(query)
        .sort({ lastSeen: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      Patient.countDocuments(query),
    ])

    return NextResponse.json({ success: true, data: patients, total, page, limit })
  } catch (err) {
    console.error('GET /api/patients error:', err)
    return NextResponse.json({ error: '載入失敗' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) return NextResponse.json({ error: '請先登入' }, { status: 401 })

    await connectDB()
    const body = await req.json()

    const patient = await Patient.create({
      ...body,
      createdBy: session.user.id,
    })

    return NextResponse.json({ success: true, data: patient }, { status: 201 })
  } catch (err) {
    console.error('POST /api/patients error:', err)
    return NextResponse.json({ error: '建立失敗' }, { status: 500 })
  }
}