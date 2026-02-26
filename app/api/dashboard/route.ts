import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import { connectDB } from '@/lib/db/mongoose'
import Patient from '@/lib/models/Patient'
import Alert from '@/lib/models/Alert'
import Diagnosis from '@/lib/models/Diagnosis'

export async function GET(req: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) return NextResponse.json({ error: '請先登入' }, { status: 401 })

    await connectDB()

    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const [
      totalPatients,
      criticalCount,
      activeAlerts,
      todayDiagnoses,
      departmentStats,
    ] = await Promise.all([
      Patient.countDocuments(),
      Patient.countDocuments({ status: 'critical' }),
      Alert.countDocuments({ read: false }),
      Diagnosis.countDocuments({ createdAt: { $gte: today } }),
      Patient.aggregate([
        { $group: { _id: '$department', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),
    ])

    return NextResponse.json({
      success: true,
      data: {
        totalPatients,
        criticalCount,
        activeAlerts,
        todayDiagnoses,
        aiAccuracy: 94.2, // could be computed from real diagnosis history
        departmentStats: departmentStats.map((d) => ({
          name:  d._id,
          value: d.count,
        })),
      },
    })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: '載入失敗' }, { status: 500 })
  }
}
