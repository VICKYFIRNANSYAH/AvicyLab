import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { comparePassword, signJWT, logActivity } from '@/lib/auth';

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ error: 'Email dan password wajib diisi.' }, { status: 400 });
    }

    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase().trim() },
    });

    if (!user) {
      return NextResponse.json({ error: 'Email atau password salah.' }, { status: 401 });
    }

    if (!user.isActive) {
      return NextResponse.json({ error: 'Akun Anda sedang dinonaktifkan oleh Admin.' }, { status: 403 });
    }

    const isMatch = await comparePassword(password, user.password);
    if (!isMatch) {
      return NextResponse.json({ error: 'Email atau password salah.' }, { status: 401 });
    }

    const payload = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role as 'ADMIN' | 'TEACHER' | 'STUDENT',
      avatar: user.avatar,
    };

    const token = await signJWT(payload);

    await logActivity(user.id, 'LOGIN', `User ${user.name} (${user.role}) berhasil login.`);

    const response = NextResponse.json({
      success: true,
      user: payload,
      token, // Also returned for Mobile App clients!
    });

    // Set HTTP-only Cookie for Web
    response.cookies.set('avicylab_session', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return response;
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json({ error: 'Terjadi kesalahan pada server saat login.' }, { status: 500 });
  }
}
