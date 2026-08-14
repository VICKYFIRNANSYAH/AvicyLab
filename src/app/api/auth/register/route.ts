import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { hashPassword, signJWT, logActivity } from '@/lib/auth';

export async function POST(request: Request) {
  try {
    const { name, email, password, role = 'STUDENT', classCode } = await request.json();

    if (!name || !email || !password) {
      return NextResponse.json({ error: 'Nama, email, dan password wajib diisi.' }, { status: 400 });
    }

    const existingUser = await prisma.user.findUnique({
      where: { email: email.toLowerCase().trim() },
    });

    if (existingUser) {
      return NextResponse.json({ error: 'Email sudah terdaftar. Silakan gunakan email lain atau login.' }, { status: 400 });
    }

    const passwordHash = await hashPassword(password);

    const newUser = await prisma.user.create({
      data: {
        name,
        email: email.toLowerCase().trim(),
        password: passwordHash,
        role: role === 'TEACHER' ? 'TEACHER' : 'STUDENT',
        avatar: `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(name)}`,
      },
    });

    // If student provided a class code, enroll them into the class
    if (classCode && newUser.role === 'STUDENT') {
      const classRoom = await prisma.classRoom.findUnique({
        where: { code: classCode.trim().toUpperCase() },
      });

      if (classRoom) {
        await prisma.enrollment.create({
          data: {
            studentId: newUser.id,
            classId: classRoom.id,
          },
        });
      }
    }

    await logActivity(newUser.id, 'REGISTER', `Pengguna baru mendaftar: ${newUser.name} (${newUser.role})`);

    const payload = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role as 'ADMIN' | 'TEACHER' | 'STUDENT',
      avatar: newUser.avatar,
    };

    const token = await signJWT(payload);

    const response = NextResponse.json({
      success: true,
      user: payload,
      token,
    });

    response.cookies.set('avicylab_session', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch (error) {
    console.error('Register error:', error);
    return NextResponse.json({ error: 'Terjadi kesalahan pada server saat registrasi.' }, { status: 500 });
  }
}
