'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  Plus,
  Trash2,
  Edit,
  ExternalLink,
  HelpCircle,
  Video,
  CheckCircle2,
  X
} from 'lucide-react';
import DashboardSidebar from '@/components/sidebar/DashboardSidebar';

export default function TeacherModulManagerPage() {
  const [modules, setModules] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    category: 'Teori Asam Basa',
    summary: '',
    content: '',
    videoUrl: '',
    phetUrl: '',
  });

  const fetchModules = () => {
    fetch('/api/modules')
      .then((res) => res.json())
      .then((data) => {
        if (data.modules) setModules(data.modules);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchModules();
  }, []);

  const handleCreateModule = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/modules', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setShowModal(false);
        setFormData({
          title: '',
          slug: '',
          category: 'Teori Asam Basa',
          summary: '',
          content: '',
          videoUrl: '',
          phetUrl: '',
        });
        fetchModules();
      } else {
        alert('Gagal membuat modul.');
      }
    } catch {
      alert('Terjadi kesalahan jaringan.');
    }
  };

  const handleDeleteModule = async (slug: string) => {
    if (!confirm('Yakin ingin menghapus modul materi ini beserta kuisnya?')) return;

    try {
      const res = await fetch(`/api/modules/${slug}`, { method: 'DELETE' });
      if (res.ok) fetchModules();
      else alert('Gagal menghapus modul.');
    } catch {
      alert('Terjadi kesalahan jaringan.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex">
      <DashboardSidebar role="TEACHER" />

      <main className="flex-1 p-6 md:p-8 space-y-8 overflow-y-auto max-h-screen">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider block">
              Kurikulum & Konten
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Manajemen Modul Pembelajaran
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Kelola materi kimia asam-basa, integrasi video YouTube, simulasi praktikum PhET, dan kuis.
            </p>
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition-all shadow-md shadow-emerald-700/20 flex items-center gap-1.5 shrink-0 self-start md:self-auto"
          >
            <Plus className="w-4 h-4" /> Buat Modul Baru
          </button>
        </div>

        {/* Modules List */}
        <div className="grid md:grid-cols-2 gap-6">
          {modules.map((mod, idx) => (
            <div
              key={mod.id}
              className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-md text-[10px] font-extrabold bg-emerald-100 text-emerald-800 uppercase">
                    Modul {idx + 1} • {mod.category}
                  </span>
                  <span className="text-xs text-emerald-700 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Diterbitkan
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900 leading-snug">{mod.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">{mod.summary}</p>

                <div className="flex items-center gap-4 text-xs text-slate-400 pt-2">
                  <span className="flex items-center gap-1">
                    <HelpCircle className="w-3.5 h-3.5 text-emerald-600" />
                    {mod.quizzes?.length || 0} Kuis Terhubung
                  </span>
                  {mod.videoUrl && (
                    <span className="flex items-center gap-1 text-emerald-700">
                      <Video className="w-3.5 h-3.5" /> Ada Video
                    </span>
                  )}
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                <Link
                  href={`/siswa/modul/${mod.slug}`}
                  target="_blank"
                  className="text-xs font-bold text-slate-600 hover:text-emerald-700 flex items-center gap-1"
                >
                  <ExternalLink className="w-3.5 h-3.5" /> Pratinjau Tampilan Siswa
                </Link>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleDeleteModule(mod.slug)}
                    className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal Create Module */}
        {showModal && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 md:p-8 space-y-6 shadow-2xl border border-slate-200">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <h3 className="text-lg font-black text-slate-900">Tambah Modul Pembelajaran Baru</h3>
                <button
                  onClick={() => setShowModal(false)}
                  className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 font-bold"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleCreateModule} className="space-y-4 text-xs">
                <div>
                  <label className="font-bold text-slate-700 uppercase block mb-1">Judul Modul</label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        title: e.target.value,
                        slug: e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
                      })
                    }
                    placeholder="Contoh: Titrasi Redoks & Asam Basa"
                    className="w-full p-2.5 rounded-xl border border-slate-300 focus:border-emerald-600 outline-none"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 uppercase block mb-1">Slug URL</label>
                  <input
                    type="text"
                    required
                    value={formData.slug}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 bg-slate-50 focus:border-emerald-600 outline-none font-mono"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 uppercase block mb-1">Kategori Topik</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 focus:border-emerald-600 outline-none"
                  >
                    <option value="Pendahuluan">Pendahuluan</option>
                    <option value="Teori Asam Basa">Teori Asam Basa</option>
                    <option value="Indikator & pH">Indikator & pH</option>
                    <option value="Titrasi Asam Basa">Titrasi Asam Basa</option>
                    <option value="Pengayaan Sains">Pengayaan Sains</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold text-slate-700 uppercase block mb-1">Ringkasan Materi (Summary)</label>
                  <textarea
                    rows={2}
                    value={formData.summary}
                    onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                    placeholder="Ringkasan 1-2 kalimat untuk kartu materi"
                    className="w-full p-2.5 rounded-xl border border-slate-300 focus:border-emerald-600 outline-none"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 uppercase block mb-1">Isi Modul Lengkap (Teks / Rumus)</label>
                  <textarea
                    rows={6}
                    required
                    value={formData.content}
                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                    placeholder="Tuliskan penjelasan teori, rumus kimia, contoh reaksi, dan kaidah analisis..."
                    className="w-full p-2.5 rounded-xl border border-slate-300 focus:border-emerald-600 outline-none font-mono"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold text-slate-700 uppercase block mb-1">Embed URL Video YouTube</label>
                    <input
                      type="text"
                      value={formData.videoUrl}
                      onChange={(e) => setFormData({ ...formData, videoUrl: e.target.value })}
                      placeholder="https://www.youtube.com/embed/..."
                      className="w-full p-2.5 rounded-xl border border-slate-300 focus:border-emerald-600 outline-none"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 uppercase block mb-1">URL Simulasi PhET</label>
                    <input
                      type="text"
                      value={formData.phetUrl}
                      onChange={(e) => setFormData({ ...formData, phetUrl: e.target.value })}
                      placeholder="https://phet.colorado.edu/..."
                      className="w-full p-2.5 rounded-xl border border-slate-300 focus:border-emerald-600 outline-none"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold shadow-sm"
                  >
                    Simpan Modul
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
