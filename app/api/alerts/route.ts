import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import { connectDB } from '@/lib/db/mongoose'
import Alert from '@/lib/models/Alert'

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) return NextResponse.json({ error: '請先登入' }, { status: 401 })

    await connectDB()
    const { searchParams } = new URL(req.url)
    const unreadOnly = searchParams.get('unread') === 'true'

    const query = unreadOnly ? { read: false } : {}
    const alerts = await Alert.find(query).sort({ createdAt: -1 }).limit(20).lean()
    const unreadCount = await Alert.countDocuments({ read: false })

    return NextResponse.json({ success: true, data: alerts, unreadCount })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: '載入失敗' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) return NextResponse.json({ error: '請先登入' }, { status: 401 })

    await connectDB()
    const body = await req.json()
    const alert = await Alert.create(body)
    return NextResponse.json({ success: true, data: alert }, { status: 201 })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: '建立失敗' }, { status: 500 })
  }
}

// PATCH /api/alerts?id=xxx → mark as read
export async function PATCH(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) return NextResponse.json({ error: '請先登入' }, { status: 401 })

    await connectDB()
    const { searchParams } = new URL(req.url)
    const id = searchParams.get('id')

    if (id) {
      await Alert.findByIdAndUpdate(id, { read: true })
    } else {
      // Mark all as read
      await Alert.updateMany({ read: false }, { read: true })
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: '更新失敗' }, { status: 500 })
  }
}