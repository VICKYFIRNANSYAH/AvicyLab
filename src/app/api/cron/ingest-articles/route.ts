import { NextResponse } from 'next/server';
import Parser from 'rss-parser';
import prisma from '@/lib/prisma';
import { logActivity } from '@/lib/auth';

const parser = new Parser({
  headers: {
    'User-Agent': 'AvicyLab-Chemistry-Bot/1.0',
    Accept: 'application/rss+xml, application/xml, text/xml',
  },
  timeout: 10000,
});

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const force = searchParams.get('force') === 'true';

    // Get all active RSS sources
    const sources = await prisma.rssSource.findMany({
      where: { isActive: true },
    });

    if (sources.length === 0) {
      return NextResponse.json({ message: 'Tidak ada sumber RSS aktif.', ingestedCount: 0 });
    }

    let totalIngested = 0;
    const errors: string[] = [];

    for (const source of sources) {
      try {
        const feed = await parser.parseURL(source.feedUrl);

        if (feed && feed.items) {
          // Take top 5 items per source
          for (const item of feed.items.slice(0, 5)) {
            if (!item.title) continue;

            const slug = `${item.title
              .toLowerCase()
              .trim()
              .replace(/[^a-z0-9]+/g, '-')
              .substring(0, 80)}-${Date.now()}`;

            // Check if article with same title already exists
            const existing = await prisma.article.findFirst({
              where: {
                title: item.title,
              },
            });

            if (!existing) {
              const summary = item.contentSnippet || item.summary || item.title;
              const content = item.content || item['content:encoded'] || item.contentSnippet || summary;

              await prisma.article.create({
                data: {
                  title: item.title,
                  slug,
                  summary: summary.substring(0, 300),
                  content: content || 'Konten selengkapnya dapat diakses melalui tautan sumber artikel di bawah.',
                  sourceName: source.name,
                  sourceUrl: item.link || source.feedUrl,
                  status: 'DRAFT', // Always enters as DRAFT for Teacher curation!
                },
              });
              totalIngested++;
            }
          }
        }

        // Update lastFetchedAt
        await prisma.rssSource.update({
          where: { id: source.id },
          data: { lastFetchedAt: new Date() },
        });
      } catch (feedErr: unknown) {
        const msg = feedErr instanceof Error ? feedErr.message : 'Unknown feed error';
        console.error(`Error parsing feed ${source.feedUrl}:`, msg);
        errors.push(`${source.name}: ${msg}`);
      }
    }

    await logActivity(
      null,
      'CRON_INGEST_ARTICLES',
      `Sistem otomatis menarik ${totalIngested} artikel kimia baru ke status DRAFT (Menunggu Kurasi Guru).`
    );

    return NextResponse.json({
      success: true,
      ingestedCount: totalIngested,
      sourcesChecked: sources.length,
      errors: errors.length > 0 ? errors : undefined,
    });
  } catch (error) {
    console.error('Ingest cron error:', error);
    return NextResponse.json({ error: 'Gagal menjalankan cron ingestion artikel.' }, { status: 500 });
  }
}
