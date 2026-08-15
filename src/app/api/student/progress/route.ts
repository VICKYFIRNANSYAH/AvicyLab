import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: 'Harap login terlebih dahulu.' }, { status: 401 });
    }

    const [modules, quizzes, attempts, recentArticles] = await Promise.all([
      prisma.module.findMany({
        where: { isPublished: true },
        orderBy: { order: 'asc' },
        select: { id: true, title: true, slug: true, category: true, summary: true, order: true },
      }),
      prisma.quiz.findMany({
        select: { id: true, moduleId: true, title: true, passingScore: true },
      }),
      prisma.quizAttempt.findMany({
        where: { studentId: user.id },
        orderBy: { completedAt: 'desc' },
        include: {
          quiz: {
            select: { id: true, title: true, passingScore: true, module: { select: { title: true, slug: true } } },
          },
        },
      }),
      prisma.article.findMany({
        where: { status: 'PUBLISHED' },
        take: 3,
        orderBy: { createdAt: 'desc' },
      }),
    ]);

    // Calculate progress
    const completedQuizIds = new Set(attempts.filter((a: any) => a.score >= 75).map((a: any) => a.quizId));
    const totalQuizzes = quizzes.length;
    const completedCount = completedQuizIds.size;
    const progressPercent = totalQuizzes > 0 ? Math.round((completedCount / totalQuizzes) * 100) : 0;

    const scores = attempts.map((a: any) => a.score);
    const averageScore = scores.length > 0 ? Math.round(scores.reduce((a: number, b: number) => a + b, 0) / scores.length) : 0;

    return NextResponse.json({
      student: {
        id: user.id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
      },
      progressPercent,
      completedQuizzes: completedCount,
      totalQuizzes,
      averageScore,
      modules,
      attempts,
      recentArticles,
    });
  } catch (error) {
    console.error('Fetch student progress error:', error);
    return NextResponse.json({ error: 'Gagal mengambil progres belajar.' }, { status: 500 });
  }
}
