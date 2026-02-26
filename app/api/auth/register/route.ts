import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db/mongoose';
import User from '@/lib/models/User';
import bcrypt from 'bcryptjs';  

export async function POST(req: NextRequest) {
  try {
    const { name, email, password, role, department } = await req.json();

    if (!name || !email || !password || !department) {
      return NextResponse.json(
        { error: '請填寫所有必填欄位' }, 
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: '密碼至少需要 6 個字元' }, 
        { status: 400 }
      );
    }

    await connectDB();

    const existing = await User.findOne({ email });
    if (existing) {
      return NextResponse.json(
        { error: '此 Email 已被註冊' }, 
        { status: 409 }
      );
    }


    const user = await User.create({ 
      name, 
      email, 
      password,  
      role: role ?? 'doctor', 
      department 
    });

    return NextResponse.json({
      success: true,
      user: { 
        id: user._id, 
        name: user.name, 
        email: user.email, 
        role: user.role 
      },
    }, { status: 201 });

  } catch (err) {
    console.error('Register error:', err);
    return NextResponse.json(
      { error: '註冊失敗，請稍後再試' }, 
      { status: 500 }
    );
  }
}