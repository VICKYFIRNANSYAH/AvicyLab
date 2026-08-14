import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user || (user.role !== 'TEACHER' && user.role !== 'ADMIN')) {
      return NextResponse.json({ error: 'Akses ditolak.' }, { status: 403 });
    }

    const classes = await prisma.classRoom.findMany({
      include: {
        teacher: { select: { name: true } },
        enrollments: {
          include: {
            student: {
              select: {
                id: true,
                name: true,
                email: true,
                avatar: true,
                quizAttempts: {
                  select: { score: true },
                },
              },
            },
          },
        },
      },
    });

    return NextResponse.json({ classes });
  } catch (error) {
    console.error('Fetch classes error:', error);
    return NextResponse.json({ error: 'Gagal mengambil data kelas.' }, { status: 500 });
  }
}
