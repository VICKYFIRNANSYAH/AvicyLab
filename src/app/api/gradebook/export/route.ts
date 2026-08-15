import { NextResponse } from 'next/server';
import * as XLSX from 'xlsx';
import prisma from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user || (user.role !== 'TEACHER' && user.role !== 'ADMIN')) {
      return NextResponse.json({ error: 'Akses ditolak.' }, { status: 403 });
    }

    const students = await prisma.user.findMany({
      where: { role: 'STUDENT' },
      include: {
        quizAttempts: true,
      },
    });

    const quizzes = await prisma.quiz.findMany({
      orderBy: { createdAt: 'asc' },
    });

    // Build rows for Excel
    const rows = students.map((student: any, idx: number) => {
      const row: Record<string, string | number> = {
        'No': idx + 1,
        'Nama Siswa': student.name,
        'Email': student.email,
      };

      const scores: number[] = [];
      quizzes.forEach((quiz: any, qIdx: number) => {
        const attempts = student.quizAttempts.filter((a: any) => a.quizId === quiz.id);
        if (attempts.length > 0) {
          const maxScore = Math.max(...attempts.map((a: any) => a.score));
          row[`Kuis ${qIdx + 1}: ${quiz.title}`] = maxScore;
          scores.push(maxScore);
        } else {
          row[`Kuis ${qIdx + 1}: ${quiz.title}`] = '-';
        }
      });

      const avg = scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
      row['Rata-Rata Nilai'] = avg;
      row['Status Kelulusan'] = avg >= 75 ? 'TUNTAS' : 'REMIDIAL';

      return row;
    });

    // Create Worksheet & Workbook
    const worksheet = XLSX.utils.json_to_sheet(rows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Buku_Nilai_AvicyLab');

    // Generate buffer
    const buf = XLSX.write(workbook, { type: 'buffer', bookType: 'xlsx' });

    return new NextResponse(buf, {
      status: 200,
      headers: {
        'Content-Disposition': `attachment; filename="Rekap_Nilai_Kimia_AvicyLab_${Date.now()}.xlsx"`,
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      },
    });
  } catch (error) {
    console.error('Export Excel error:', error);
    return NextResponse.json({ error: 'Gagal mengekspor file Excel.' }, { status: 500 });
  }
}
