import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import { connectDB } from '@/lib/db/mongoose'
import Patient from '@/lib/models/Patient'

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) return NextResponse.json({ error: '請先登入' }, { status: 401 })

    await connectDB()
    const patient = await Patient.findOne({
      $or: [{ _id: params.id }, { patientId: params.id }],
    }).lean()

    if (!patient) return NextResponse.json({ error: '找不到病患' }, { status: 404 })
    return NextResponse.json({ success: true, data: patient })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: '載入失敗' }, { status: 500 })
  }
}

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) return NextResponse.json({ error: '請先登入' }, { status: 401 })

    await connectDB()
    const body = await req.json()

    const patient = await Patient.findOneAndUpdate(
      { $or: [{ _id: params.id }, { patientId: params.id }] },
      { $set: { ...body, lastSeen: new Date() } },
      { new: true }
    ).lean()

    if (!patient) return NextResponse.json({ error: '找不到病患' }, { status: 404 })
    return NextResponse.json({ success: true, data: patient })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: '更新失敗' }, { status: 500 })
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) return NextResponse.json({ error: '請先登入' }, { status: 401 })
    if ((session.user as any).role !== 'admin') {
      return NextResponse.json({ error: '權限不足' }, { status: 403 })
    }

    await connectDB()
    await Patient.findOneAndDelete({ $or: [{ _id: params.id }, { patientId: params.id }] })
    return NextResponse.json({ success: true })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: '刪除失敗' }, { status: 500 })
  }
}