'use client';

import React, { useEffect, useState } from 'react';
import {
  Rss,
  Plus,
  RefreshCw,
  Trash2,
  CheckCircle2,
  XCircle,
  ExternalLink,
  Clock,
  Sparkles,
  X
} from 'lucide-react';
import DashboardSidebar from '@/components/sidebar/DashboardSidebar';

interface RssItem {
  id: string;
  name: string;
  feedUrl: string;
  isActive: boolean;
  lastFetchedAt?: string | null;
  createdAt: string;
}

export default function AdminRssConfigPage() {
  const [sources, setSources] = useState<RssItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    feedUrl: '',
  });

  const fetchSources = () => {
    fetch('/api/admin/rss-sources')
      .then((res) => res.json())
      .then((data) => {
        if (data.sources) setSources(data.sources);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchSources();
  }, []);

  const handleToggle = async (id: string, current: boolean) => {
    try {
      const res = await fetch('/api/admin/rss-sources', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, isActive: !current }),
      });
      if (res.ok) fetchSources();
    } catch {
      alert('Gagal mengubah status sumber RSS.');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Hapus sumber RSS ini?')) return;
    try {
      const res = await fetch(`/api/admin/rss-sources?id=${id}`, { method: 'DELETE' });
      if (res.ok) fetchSources();
    } catch {
      alert('Gagal menghapus sumber RSS.');
    }
  };

  const handleAddSource = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/admin/rss-sources', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setShowAddModal(false);
        setFormData({ name: '', feedUrl: '' });
        fetchSources();
      } else {
        alert('Gagal menambah sumber RSS.');
      }
    } catch {
      alert('Terjadi kesalahan jaringan.');
    }
  };

  const handleTriggerSync = async () => {
    setSyncing(true);
    try {
      const res = await fetch('/api/cron/ingest-articles?force=true');
      const data = await res.json();
      if (res.ok) {
        alert(`Sukses! ${data.ingestedCount} artikel ditarik ke status DRAFT (Menunggu Kurasi Guru).`);
        fetchSources();
      } else {
        alert(data.error || 'Gagal menjalankan sync.');
      }
    } catch {
      alert('Terjadi kesalahan jaringan.');
    } finally {
      setSyncing(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex">
      <DashboardSidebar role="ADMIN" />

      <main className="flex-1 p-6 md:p-8 space-y-8 overflow-y-auto max-h-screen">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider block">
              Konfigurasi Auto-Ingestion
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Sumber RSS & Jadwal Cron Artikel
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Atur tautan RSS Feed portal berita sains/kimia dan kelola penarikan otomatis materi baru.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleTriggerSync}
              disabled={syncing}
              className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all shadow-sm flex items-center gap-2 disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${syncing ? 'animate-spin' : ''}`} />
              {syncing ? 'Menjalankan Cron...' : 'Jalankan Cron Sekarang'}
            </button>
            <button
              onClick={() => setShowAddModal(true)}
              className="px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition-all shadow-md shadow-emerald-700/20 flex items-center gap-1.5 shrink-0"
            >
              <Plus className="w-4 h-4" /> Tambah Sumber RSS
            </button>
          </div>
        </div>

        {/* Vercel Cron Configuration Notice */}
        <div className="p-6 rounded-3xl bg-emerald-50/80 border border-emerald-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-emerald-950">
          <div className="space-y-1">
            <p className="font-bold flex items-center gap-1.5 text-sm text-emerald-900">
              <Clock className="w-4 h-4 text-emerald-700" /> Vercel Cron Scheduling Aktif
            </p>
            <p className="text-slate-600">
              Endpoint cron: <code className="bg-white px-2 py-0.5 rounded font-mono text-[11px] border border-emerald-200">/api/cron/ingest-articles</code>
              {' '}otomatis dieksekusi setiap pukul 00:00 WIB untuk mengumpulkan feed kimia terbaru ke status DRAFT.
            </p>
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-200 text-emerald-900 font-bold shrink-0 self-start md:self-auto">
            Jadwal: 0 0 * * * (Tiap Tengah Malam)
          </span>
        </div>

        {/* RSS Sources List */}
        <div className="p-6 md:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-slate-900">Daftar Sumber Feed Kimia Terdaftar</h2>

          <div className="space-y-3">
            {sources.map((src) => (
              <div
                key={src.id}
                className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold text-slate-900">{src.name}</h3>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        src.isActive ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      {src.isActive ? 'Aktif' : 'Nonaktif'}
                    </span>
                  </div>
                  <a
                    href={src.feedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-emerald-700 font-mono hover:underline flex items-center gap-1"
                  >
                    {src.feedUrl} <ExternalLink className="w-3 h-3" />
                  </a>
                  <p className="text-[10px] text-slate-400">
                    Terakhir ditarik:{' '}
                    {src.lastFetchedAt ? new Date(src.lastFetchedAt).toLocaleString('id-ID') : 'Belum pernah'}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => handleToggle(src.id, src.isActive)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                      src.isActive
                        ? 'bg-slate-200 hover:bg-slate-300 text-slate-700'
                        : 'bg-emerald-100 hover:bg-emerald-200 text-emerald-800'
                    }`}
                  >
                    {src.isActive ? 'Nonaktifkan' : 'Aktifkan'}
                  </button>
                  <button
                    onClick={() => handleDelete(src.id)}
                    className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Modal Add RSS */}
        {showAddModal && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-md w-full p-6 md:p-8 space-y-6 shadow-2xl border border-slate-200">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="text-base font-bold text-slate-900">Tambah Sumber RSS Kimia Baru</h3>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 font-bold"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleAddSource} className="space-y-4 text-xs">
                <div>
                  <label className="font-bold text-slate-700 uppercase block mb-1">Nama Sumber / Portal</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Contoh: Nature Chemistry News"
                    className="w-full p-2.5 rounded-xl border border-slate-300 focus:border-emerald-600 outline-none"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 uppercase block mb-1">URL Endpoint RSS (XML)</label>
                  <input
                    type="url"
                    required
                    value={formData.feedUrl}
                    onChange={(e) => setFormData({ ...formData, feedUrl: e.target.value })}
                    placeholder="https://example.com/rss.xml"
                    className="w-full p-2.5 rounded-xl border border-slate-300 focus:border-emerald-600 outline-none font-mono"
                  />
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-bold"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold"
                  >
                    Simpan Sumber RSS
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
