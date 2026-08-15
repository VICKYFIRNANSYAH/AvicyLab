import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user || (user.role !== 'TEACHER' && user.role !== 'ADMIN')) {
      return NextResponse.json({ error: 'Akses ditolak.' }, { status: 403 });
    }

    // Get all students
    const students = await prisma.user.findMany({
      where: { role: 'STUDENT' },
      select: {
        id: true,
        name: true,
        email: true,
        avatar: true,
        quizAttempts: {
          orderBy: { completedAt: 'desc' },
          include: {
            quiz: {
              select: {
                id: true,
                title: true,
                passingScore: true,
                module: { select: { title: true, category: true } },
              },
            },
          },
        },
      },
    });

    // Get all quizzes
    const quizzes = await prisma.quiz.findMany({
      select: {
        id: true,
        title: true,
        passingScore: true,
        module: { select: { title: true } },
      },
    });

    const reportData = students.map((student: any) => {
      const attempts = student.quizAttempts;
      // Best score per quiz
      const quizScores: Record<string, number | null> = {};
      quizzes.forEach((q: any) => {
        const studentAttemptsForQuiz = attempts.filter((a: any) => a.quizId === q.id);
        if (studentAttemptsForQuiz.length > 0) {
          const maxScore = Math.max(...studentAttemptsForQuiz.map((a: any) => a.score));
          quizScores[q.id] = maxScore;
        } else {
          quizScores[q.id] = null;
        }
      });

      const completedScores = Object.values(quizScores).filter((s): s is number => s !== null);
      const averageScore = completedScores.length > 0
        ? Math.round(completedScores.reduce((a, b) => a + b, 0) / completedScores.length)
        : 0;

      return {
        id: student.id,
        name: student.name,
        email: student.email,
        avatar: student.avatar,
        quizScores,
        quizzesTaken: completedScores.length,
        totalQuizzes: quizzes.length,
        averageScore,
        status: averageScore >= 75 ? 'TUNTAS' : 'REMIDIAL',
      };
    });

    return NextResponse.json({
      students: reportData,
      quizzes,
    });
  } catch (error) {
    console.error('Fetch gradebook error:', error);
    return NextResponse.json({ error: 'Gagal mengambil data buku nilai.' }, { status: 500 });
  }
}
