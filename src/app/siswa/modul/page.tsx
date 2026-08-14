'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { BookOpen, ChevronRight, HelpCircle, Video, Sparkles } from 'lucide-react';
import StudentNavbar from '@/components/navbar/StudentNavbar';

export default function StudentModulListPage() {
  const [modules, setModules] = useState<Array<{
    id: string;
    title: string;
    slug: string;
    category: string;
    summary: string;
    order: number;
    quizzes: Array<{ id: string; title: string; passingScore: number; _count: { questions: number } }>;
  }>>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/modules')
      .then((res) => res.json())
      .then((data) => {
        if (data.modules) setModules(data.modules);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <StudentNavbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-8">
        <div className="p-8 rounded-3xl bg-white border border-emerald-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-extrabold text-emerald-700 uppercase tracking-wider block">
              Kurikulum Lengkap Asam-Basa
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
              Ruang Kelas & Modul Pembelajaran
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-xl">
              Pelajari materi konsep, reaksi kimia, rumus matematis derajat keasaman, dan uji pemahaman Anda melalui kuis di setiap modul.
            </p>
          </div>
          <div className="px-4 py-2 rounded-2xl bg-emerald-50 text-emerald-800 text-xs font-bold shrink-0 self-start md:self-auto">
            Total {modules.length} Modul Pembelajaran
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {modules.map((mod, idx) => (
            <div
              key={mod.id}
              className="p-6 rounded-3xl bg-white border border-slate-200 hover:border-emerald-500 hover:shadow-xl transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 font-black flex items-center justify-center text-xs">
                    0{idx + 1}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600">
                    Kategori: {mod.category}
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900 leading-snug">{mod.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{mod.summary}</p>
              </div>

              <div className="pt-6 mt-4 border-t border-slate-100 flex items-center justify-between">
                {mod.quizzes.length > 0 ? (
                  <span className="text-xs text-slate-500 flex items-center gap-1.5 font-medium">
                    <HelpCircle className="w-4 h-4 text-emerald-600" />
                    Tersedia {mod.quizzes[0]._count.questions} Soal Kuis
                  </span>
                ) : (
                  <span className="text-xs text-slate-400">Materi Teori</span>
                )}

                <Link
                  href={`/siswa/modul/${mod.slug}`}
                  className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition-all shadow-sm flex items-center gap-1.5"
                >
                  Buka Modul <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
