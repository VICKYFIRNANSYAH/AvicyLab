import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getCurrentUser, logActivity } from '@/lib/auth';

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getCurrentUser();
    if (!user || (user.role !== 'TEACHER' && user.role !== 'ADMIN')) {
      return NextResponse.json({ error: 'Hanya Guru atau Admin yang berwenang mengkurasi artikel.' }, { status: 403 });
    }

    const { id } = await context.params;
    const { action, title, summary, content } = await request.json(); // action: "PUBLISH" | "REJECT" | "EDIT"

    let status = 'DRAFT';
    let publishedAt: Date | null = null;

    if (action === 'PUBLISH') {
      status = 'PUBLISHED';
      publishedAt = new Date();
    } else if (action === 'REJECT') {
      status = 'REJECTED';
      publishedAt = null;
    }

    const updated = await prisma.article.update({
      where: { id },
      data: {
        status: status as 'DRAFT' | 'PUBLISHED' | 'REJECTED',
        curatedById: user.id,
        publishedAt: action === 'PUBLISH' ? publishedAt : undefined,
        ...(title && { title }),
        ...(summary && { summary }),
        ...(content && { content }),
      },
    });

    await logActivity(
      user.id,
      'CURATE_ARTICLE',
      `Guru ${user.name} mengkurasi artikel "${updated.title}" -> Status: ${status}`
    );

    return NextResponse.json({ success: true, article: updated });
  } catch (error) {
    console.error('Curate article error:', error);
    return NextResponse.json({ error: 'Gagal mengkurasi artikel.' }, { status: 500 });
  }
}
