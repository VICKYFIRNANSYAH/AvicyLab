import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getCurrentUser, logActivity } from '@/lib/auth';

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: 'Harap login terlebih dahulu untuk menyimpan nilai kuis.' }, { status: 401 });
    }

    const { id: quizId } = await context.params;
    const { answers } = await request.json(); // Map of { questionId: "A" | "B" | "C" | "D" }

    const quiz = await prisma.quiz.findUnique({
      where: { id: quizId },
      include: {
        questions: true,
      },
    });

    if (!quiz) {
      return NextResponse.json({ error: 'Kuis tidak ditemukan.' }, { status: 404 });
    }

    const totalQuestions = quiz.questions.length;
    let correctCount = 0;

    const evaluatedQuestions = quiz.questions.map((q: any) => {
      const studentAnswer = answers[q.id];
      const isCorrect = studentAnswer === q.correctAnswer;
      if (isCorrect) correctCount++;

      return {
        id: q.id,
        questionText: q.questionText,
        optionA: q.optionA,
        optionB: q.optionB,
        optionC: q.optionC,
        optionD: q.optionD,
        studentAnswer: studentAnswer || null,
        correctAnswer: q.correctAnswer,
        isCorrect,
        explanation: q.explanation,
      };
    });

    const score = Math.round((correctCount / (totalQuestions || 1)) * 100);
    const passed = score >= quiz.passingScore;

    // Record quiz attempt
    const attempt = await prisma.quizAttempt.create({
      data: {
        studentId: user.id,
        quizId,
        score,
        answersJson: JSON.stringify(answers),
      },
    });

    await logActivity(
      user.id,
      'SUBMIT_QUIZ',
      `Siswa ${user.name} menyelesaikan kuis "${quiz.title}" dengan skor ${score} (Status: ${passed ? 'LULUS' : 'BELUM LULUS'})`
    );

    return NextResponse.json({
      success: true,
      attemptId: attempt.id,
      score,
      correctCount,
      totalQuestions,
      passed,
      passingScore: quiz.passingScore,
      results: evaluatedQuestions,
    });
  } catch (error) {
    console.error('Quiz submit error:', error);
    return NextResponse.json({ error: 'Gagal memproses hasil kuis.' }, { status: 500 });
  }
}
