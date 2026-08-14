import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getCurrentUser, logActivity } from '@/lib/auth';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const statusParam = searchParams.get('status');
    const user = await getCurrentUser();

    // If student or unauthenticated, only return PUBLISHED articles
    const isTeacherOrAdmin = user && (user.role === 'TEACHER' || user.role === 'ADMIN');
    const statusFilter = isTeacherOrAdmin && statusParam ? statusParam : isTeacherOrAdmin ? undefined : 'PUBLISHED';

    const articles = await prisma.article.findMany({
      where: statusFilter ? { status: statusFilter } : undefined,
      orderBy: { createdAt: 'desc' },
      include: {
        curatedBy: {
          select: { name: true, avatar: true },
        },
      },
    });

    const pendingCount = await prisma.article.count({
      where: { status: 'DRAFT' },
    });

    return NextResponse.json({ articles, pendingCount });
  } catch (error) {
    console.error('Fetch articles error:', error);
    return NextResponse.json({ error: 'Gagal mengambil data artikel.' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser();
    if (!user || (user.role !== 'TEACHER' && user.role !== 'ADMIN')) {
      return NextResponse.json({ error: 'Akses ditolak.' }, { status: 403 });
    }

    const { title, summary, content, sourceName, sourceUrl, status = 'PUBLISHED' } = await request.json();

    if (!title || !content) {
      return NextResponse.json({ error: 'Judul dan isi artikel wajib diisi.' }, { status: 400 });
    }

    const slug = `${title.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`;

    const newArticle = await prisma.article.create({
      data: {
        title,
        slug,
        summary: summary || title.substring(0, 150),
        content,
        sourceName: sourceName || 'AvicyLab Editorial',
        sourceUrl: sourceUrl || 'https://avicylab.com',
        status,
        curatedById: status === 'PUBLISHED' ? user.id : null,
        publishedAt: status === 'PUBLISHED' ? new Date() : null,
      },
    });

    await logActivity(user.id, 'CREATE_ARTICLE', `User ${user.name} membuat artikel: "${title}"`);

    return NextResponse.json({ success: true, article: newArticle });
  } catch (error) {
    console.error('Create article error:', error);
    return NextResponse.json({ error: 'Gagal menyimpan artikel.' }, { status: 500 });
  }
}
