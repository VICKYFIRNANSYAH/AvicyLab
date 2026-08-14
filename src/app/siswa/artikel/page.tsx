'use client';

import React, { useEffect, useState } from 'react';
import { Newspaper, ExternalLink, Calendar, User, Sparkles, Search } from 'lucide-react';
import StudentNavbar from '@/components/navbar/StudentNavbar';

interface ArticleItem {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  sourceName: string;
  sourceUrl: string;
  publishedAt: string;
  curatedBy?: { name: string; avatar?: string | null };
}

export default function StudentArticlesPage() {
  const [articles, setArticles] = useState<ArticleItem[]>([]);
  const [search, setSearch] = useState('');
  const [selectedArticle, setSelectedArticle] = useState<ArticleItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/articles?status=PUBLISHED')
      .then((res) => res.json())
      .then((data) => {
        if (data.articles) setArticles(data.articles);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filteredArticles = articles.filter(
    (a) =>
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.summary.toLowerCase().includes(search.toLowerCase()) ||
      a.sourceName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <StudentNavbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-8">
        {/* Header Bar */}
        <div className="p-8 rounded-3xl bg-white border border-emerald-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold mb-2">
              <Sparkles className="w-3.5 h-3.5" /> Terkurasi Oleh Guru Kimia
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Jurnal Sains & Artikel Kimia Terkini
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-xl">
              Koleksi artikel ilmiah, penemuan kimia baru, dan wawasan sains yang ditarik otomatis dari jurnal global dan telah disetujui oleh guru.
            </p>
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari topik artikel..."
              className="w-full pl-10 pr-4 py-2.5 text-xs rounded-2xl border border-slate-300 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all"
            />
          </div>
        </div>

        {/* Articles Grid & Modal */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((art) => (
            <div
              key={art.id}
              className="p-6 rounded-3xl bg-white border border-slate-200 hover:border-emerald-500 hover:shadow-xl transition-all flex flex-col justify-between group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-md text-[10px] font-extrabold bg-emerald-50 text-emerald-800 uppercase tracking-wider">
                    {art.sourceName}
                  </span>
                  <span className="text-[11px] text-slate-400 flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {new Date(art.publishedAt || Date.now()).toLocaleDateString('id-ID')}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-slate-900 leading-snug group-hover:text-emerald-700 transition-colors">
                  {art.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">{art.summary}</p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] text-slate-500 flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-emerald-600" />
                  {art.curatedBy?.name ? `Kurasi: ${art.curatedBy.name.split(',')[0]}` : 'Terkurasi Guru'}
                </span>

                <button
                  onClick={() => setSelectedArticle(art)}
                  className="px-3.5 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-700 hover:text-white text-emerald-800 text-xs font-bold transition-colors"
                >
                  Baca Ulasan
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Modal Article Reader */}
        {selectedArticle && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 md:p-8 space-y-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                  {selectedArticle.sourceName}
                </span>
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold flex items-center justify-center text-sm transition-colors"
                >
                  ✕
                </button>
              </div>

              <div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 leading-tight">
                  {selectedArticle.title}
                </h2>
                <div className="flex items-center gap-4 text-xs text-slate-500 mt-2">
                  <span>Dipublikasikan: {new Date(selectedArticle.publishedAt).toLocaleDateString('id-ID')}</span>
                  <span>Kurator: {selectedArticle.curatedBy?.name || 'Guru Kimia'}</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 text-xs text-emerald-950 font-medium leading-relaxed">
                <strong>Intisari Artikel:</strong> {selectedArticle.summary}
              </div>

              <div className="prose prose-slate max-w-none text-xs sm:text-sm text-slate-700 whitespace-pre-line leading-relaxed">
                {selectedArticle.content}
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <a
                  href={selectedArticle.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-emerald-700 hover:underline flex items-center gap-1.5"
                >
                  Lihat Sumber Publikasi Asli <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <button
                  onClick={() => setSelectedArticle(null)}
                  className="px-5 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition-colors"
                >
                  Tutup Bacaan
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
