import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getCurrentUser, logActivity } from '@/lib/auth';

export async function GET(
  request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await context.params;

    const moduleItem = await prisma.module.findUnique({
      where: { slug },
      include: {
        quizzes: {
          include: {
            questions: {
              select: {
                id: true,
                questionText: true,
                optionA: true,
                optionB: true,
                optionC: true,
                optionD: true,
                // Don't expose correctAnswer directly on GET module
              },
            },
          },
        },
      },
    });

    if (!moduleItem) {
      return NextResponse.json({ error: 'Modul tidak ditemukan.' }, { status: 404 });
    }

    return NextResponse.json({ module: moduleItem });
  } catch (error) {
    console.error('Fetch module error:', error);
    return NextResponse.json({ error: 'Gagal mengambil data modul.' }, { status: 500 });
  }
}

export async function PUT(
  request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const user = await getCurrentUser();
    if (!user || (user.role !== 'TEACHER' && user.role !== 'ADMIN')) {
      return NextResponse.json({ error: 'Akses ditolak.' }, { status: 403 });
    }

    const { slug } = await context.params;
    const body = await request.json();

    const updated = await prisma.module.update({
      where: { slug },
      data: {
        title: body.title,
        category: body.category,
        summary: body.summary,
        content: body.content,
        videoUrl: body.videoUrl,
        phetUrl: body.phetUrl,
        order: Number(body.order) || 1,
        isPublished: body.isPublished,
      },
    });

    await logActivity(user.id, 'UPDATE_MODULE', `User ${user.name} memperbarui modul: "${updated.title}"`);

    return NextResponse.json({ success: true, module: updated });
  } catch (error) {
    console.error('Update module error:', error);
    return NextResponse.json({ error: 'Gagal memperbarui modul.' }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const user = await getCurrentUser();
    if (!user || (user.role !== 'TEACHER' && user.role !== 'ADMIN')) {
      return NextResponse.json({ error: 'Akses ditolak.' }, { status: 403 });
    }

    const { slug } = await context.params;

    const deleted = await prisma.module.delete({
      where: { slug },
    });

    await logActivity(user.id, 'DELETE_MODULE', `User ${user.name} menghapus modul: "${deleted.title}"`);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Delete module error:', error);
    return NextResponse.json({ error: 'Gagal menghapus modul.' }, { status: 500 });
  }
}
