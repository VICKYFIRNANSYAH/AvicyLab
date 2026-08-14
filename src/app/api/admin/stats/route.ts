import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Akses ditolak.' }, { status: 403 });
    }

    const [totalUsers, totalStudents, totalTeachers, totalModules, totalQuizzes, totalArticles, draftArticles, totalAttempts] = await Promise.all([
      prisma.user.count(),
      prisma.user.count({ where: { role: 'STUDENT' } }),
      prisma.user.count({ where: { role: 'TEACHER' } }),
      prisma.module.count(),
      prisma.quiz.count(),
      prisma.article.count(),
      prisma.article.count({ where: { status: 'DRAFT' } }),
      prisma.quizAttempt.count(),
    ]);

    const recentLogs = await prisma.activityLog.findMany({
      take: 6,
      orderBy: { createdAt: 'desc' },
      include: {
        user: { select: { name: true, role: true, avatar: true } },
      },
    });

    return NextResponse.json({
      stats: {
        totalUsers,
        totalStudents,
        totalTeachers,
        totalModules,
        totalQuizzes,
        totalArticles,
        draftArticles,
        totalAttempts,
        serverStatus: 'ONLINE (Healthy)',
        dbEngine: 'SQLite / PostgreSQL Ready',
        cronStatus: 'ACTIVE (Vercel Cron / Daily Ingestion)',
      },
      recentLogs,
    });
  } catch (error) {
    console.error('Fetch admin stats error:', error);
    return NextResponse.json({ error: 'Gagal mengambil statistik sistem.' }, { status: 500 });
  }
}
