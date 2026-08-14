import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getCurrentUser, logActivity } from '@/lib/auth';

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Akses ditolak.' }, { status: 403 });
    }

    const sources = await prisma.rssSource.findMany({
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ sources });
  } catch (error) {
    console.error('Fetch RSS sources error:', error);
    return NextResponse.json({ error: 'Gagal mengambil data sumber RSS.' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Akses ditolak.' }, { status: 403 });
    }

    const { name, feedUrl } = await request.json();

    if (!name || !feedUrl) {
      return NextResponse.json({ error: 'Nama sumber dan URL RSS wajib diisi.' }, { status: 400 });
    }

    const newSource = await prisma.rssSource.create({
      data: {
        name,
        feedUrl,
        isActive: true,
      },
    });

    await logActivity(user.id, 'ADD_RSS_SOURCE', `Admin ${user.name} menambahkan sumber RSS: ${name}`);

    return NextResponse.json({ success: true, source: newSource });
  } catch (error) {
    console.error('Add RSS source error:', error);
    return NextResponse.json({ error: 'Gagal menambahkan sumber RSS.' }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Akses ditolak.' }, { status: 403 });
    }

    const { id, isActive } = await request.json();

    const updated = await prisma.rssSource.update({
      where: { id },
      data: { isActive },
    });

    return NextResponse.json({ success: true, source: updated });
  } catch (error) {
    console.error('Update RSS source error:', error);
    return NextResponse.json({ error: 'Gagal memperbarui status sumber RSS.' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Akses ditolak.' }, { status: 403 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) return NextResponse.json({ error: 'ID wajib disertakan.' }, { status: 400 });

    await prisma.rssSource.delete({ where: { id } });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Delete RSS source error:', error);
    return NextResponse.json({ error: 'Gagal menghapus sumber RSS.' }, { status: 500 });
  }
}
