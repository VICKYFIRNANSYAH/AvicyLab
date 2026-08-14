'use client';

import React, { useEffect, useState } from 'react';
import {
  FileCheck2,
  CheckCircle,
  XCircle,
  Edit,
  ExternalLink,
  RefreshCw,
  Sparkles,
  Search,
  Calendar,
  AlertCircle
} from 'lucide-react';
import DashboardSidebar from '@/components/sidebar/DashboardSidebar';

interface ArticleItem {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  sourceName: string;
  sourceUrl: string;
  status: 'DRAFT' | 'PUBLISHED' | 'REJECTED';
  publishedAt?: string | null;
  createdAt: string;
  curatedBy?: { name: string };
}

export default function TeacherArticleCurationPage() {
  const [articles, setArticles] = useState<ArticleItem[]>([]);
  const [statusFilter, setStatusFilter] = useState<'DRAFT' | 'PUBLISHED' | 'REJECTED' | 'ALL'>('DRAFT');
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedArticle, setSelectedArticle] = useState<ArticleItem | null>(null);

  const fetchArticles = () => {
    setLoading(true);
    const query = statusFilter === 'ALL' ? '' : `?status=${statusFilter}`;
    fetch(`/api/articles${query}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.articles) setArticles(data.articles);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchArticles();
  }, [statusFilter]);

  const handleCurate = async (id: string, action: 'PUBLISH' | 'REJECT') => {
    try {
      const res = await fetch(`/api/articles/${id}/curate`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action }),
      });

      if (res.ok) {
        setSelectedArticle(null);
        fetchArticles();
      } else {
        alert('Gagal memperbarui status artikel.');
      }
    } catch {
      alert('Terjadi kesalahan jaringan.');
    }
  };

  const handleManualSync = async () => {
    setSyncing(true);
    try {
      const res = await fetch('/api/cron/ingest-articles?force=true');
      const data = await res.json();
      if (res.ok) {
        alert(`Berhasil menarik ${data.ingestedCount} artikel kimia baru!`);
        fetchArticles();
      } else {
        alert(data.error || 'Gagal menarik artikel.');
      }
    } catch {
      alert('Terjadi kesalahan jaringan saat sync artikel.');
    } finally {
      setSyncing(false);
    }
  };

  const filtered = articles.filter(
    (a) =>
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.summary.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-100 flex">
      <DashboardSidebar role="TEACHER" />

      <main className="flex-1 p-6 md:p-8 space-y-8 overflow-y-auto max-h-screen">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider block">
              Kurasi Konten Otomatis
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Pusat Kurasi Artikel Kimia
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Tinjau artikel hasil penarikan crawler otomatis. Artikel yang Anda <strong>Terbitkan</strong> akan langsung muncul di menu bacaan Siswa.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleManualSync}
              disabled={syncing}
              className="px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition-all shadow-md shadow-emerald-700/20 flex items-center gap-2 disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${syncing ? 'animate-spin' : ''}`} />
              {syncing ? 'Menarik Artikel...' : 'Tarik Artikel Baru (Sync RSS)'}
            </button>
          </div>
        </div>

        {/* Filter Tabs & Search Bar */}
        <div className="p-4 rounded-3xl bg-white border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex bg-slate-100 p-1 rounded-2xl gap-1">
            <button
              onClick={() => setStatusFilter('DRAFT')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                statusFilter === 'DRAFT'
                  ? 'bg-amber-500 text-slate-950 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Menunggu Kurasi (Draft)
            </button>
            <button
              onClick={() => setStatusFilter('PUBLISHED')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                statusFilter === 'PUBLISHED'
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Sudah Diterbitkan (Siswa)
            </button>
            <button
              onClick={() => setStatusFilter('REJECTED')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                statusFilter === 'REJECTED'
                  ? 'bg-red-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ditolak
            </button>
            <button
              onClick={() => setStatusFilter('ALL')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                statusFilter === 'ALL'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Semua
            </button>
          </div>

          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari artikel..."
              className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-200 focus:border-emerald-600 outline-none"
            />
          </div>
        </div>

        {/* Article Cards Grid */}
        <div className="space-y-4">
          {loading ? (
            <div className="p-12 text-center text-xs font-bold text-slate-400 animate-pulse">
              Memuat data artikel...
            </div>
          ) : filtered.length > 0 ? (
            filtered.map((art) => (
              <div
                key={art.id}
                className="p-6 rounded-3xl bg-white border border-slate-200 hover:border-emerald-500 hover:shadow-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="space-y-2 max-w-3xl">
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase ${
                        art.status === 'DRAFT'
                          ? 'bg-amber-100 text-amber-800'
                          : art.status === 'PUBLISHED'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {art.status === 'DRAFT'
                        ? 'MENUNGGU KURASI GURU'
                        : art.status === 'PUBLISHED'
                        ? 'TERBIT DI SISWA'
                        : 'DITOLAK'}
                    </span>
                    <span className="text-xs text-slate-400">• Sumber: {art.sourceName}</span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900">{art.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">{art.summary}</p>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 shrink-0 self-start md:self-auto">
                  <button
                    onClick={() => setSelectedArticle(art)}
                    className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors"
                  >
                    Tinjau Isi
                  </button>

                  {art.status !== 'PUBLISHED' && (
                    <button
                      onClick={() => handleCurate(art.id, 'PUBLISH')}
                      className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition-colors shadow-xs flex items-center gap-1.5"
                    >
                      <CheckCircle className="w-3.5 h-3.5" /> Terbitkan
                    </button>
                  )}

                  {art.status !== 'REJECTED' && (
                    <button
                      onClick={() => handleCurate(art.id, 'REJECT')}
                      className="px-4 py-2 rounded-xl bg-red-50 hover:bg-red-600 hover:text-white text-red-700 text-xs font-bold transition-colors flex items-center gap-1.5"
                    >
                      <XCircle className="w-3.5 h-3.5" /> Tolak
                    </button>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="p-12 text-center bg-white rounded-3xl border border-slate-200 text-slate-400 text-xs">
              Tidak ada artikel pada status ini.
            </div>
          )}
        </div>

        {/* Modal Review */}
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
                <h2 className="text-xl font-black text-slate-900">{selectedArticle.title}</h2>
                <p className="text-xs text-slate-500 mt-1">
                  Ditarik pada: {new Date(selectedArticle.createdAt).toLocaleString('id-ID')}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed">
                <strong>Ringkasan:</strong> {selectedArticle.summary}
              </div>

              <div className="prose prose-slate max-w-none text-xs sm:text-sm text-slate-700 whitespace-pre-line leading-relaxed">
                {selectedArticle.content}
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={selectedArticle.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-emerald-700 hover:underline flex items-center gap-1.5"
                >
                  Buka Sumber Web Asli <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleCurate(selectedArticle.id, 'REJECT')}
                    className="px-4 py-2 rounded-xl bg-red-100 hover:bg-red-600 hover:text-white text-red-800 text-xs font-bold transition-colors"
                  >
                    Tolak Artikel
                  </button>
                  <button
                    onClick={() => handleCurate(selectedArticle.id, 'PUBLISH')}
                    className="px-5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition-colors shadow-md"
                  >
                    Setujui & Terbitkan ke Siswa
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
