import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getCurrentUser, logActivity } from '@/lib/auth';

export async function GET() {
  try {
    const modules = await prisma.module.findMany({
      orderBy: { order: 'asc' },
      include: {
        quizzes: {
          select: {
            id: true,
            title: true,
            durationMinutes: true,
            passingScore: true,
            _count: { select: { questions: true } },
          },
        },
      },
    });

    return NextResponse.json({ modules });
  } catch (error) {
    console.error('Fetch modules error:', error);
    return NextResponse.json({ error: 'Gagal mengambil data modul.' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser();
    if (!user || (user.role !== 'TEACHER' && user.role !== 'ADMIN')) {
      return NextResponse.json({ error: 'Akses ditolak. Hanya Guru atau Admin yang dapat membuat modul.' }, { status: 403 });
    }

    const { title, slug, category, summary, content, videoUrl, phetUrl, order, isPublished } = await request.json();

    if (!title || !slug || !content) {
      return NextResponse.json({ error: 'Judul, slug, dan isi materi wajib diisi.' }, { status: 400 });
    }

    const newModule = await prisma.module.create({
      data: {
        title,
        slug: slug.toLowerCase().trim().replace(/\s+/g, '-'),
        category: category || 'Umum',
        summary: summary || '',
        content,
        videoUrl: videoUrl || null,
        phetUrl: phetUrl || null,
        order: Number(order) || 1,
        isPublished: isPublished !== false,
      },
    });

    await logActivity(user.id, 'CREATE_MODULE', `User ${user.name} membuat modul baru: "${title}"`);

    return NextResponse.json({ success: true, module: newModule });
  } catch (error) {
    console.error('Create module error:', error);
    return NextResponse.json({ error: 'Gagal menyimpan modul materi.' }, { status: 500 });
  }
}
