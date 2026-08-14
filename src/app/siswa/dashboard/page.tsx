'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Atom,
  BookOpen,
  Newspaper,
  Award,
  ChevronRight,
  Sparkles,
  TestTube2,
  CheckCircle2,
  Clock,
  ArrowRight,
  TrendingUp
} from 'lucide-react';
import StudentNavbar from '@/components/navbar/StudentNavbar';
import { useAuth } from '@/components/auth/AuthContext';

export default function StudentDashboard() {
  const { user } = useAuth();
  const [data, setData] = useState<{
    progressPercent: number;
    completedQuizzes: number;
    totalQuizzes: number;
    averageScore: number;
    modules: Array<{ id: string; title: string; slug: string; category: string; summary: string; order: number }>;
    attempts: Array<{ id: string; score: number; quiz: { title: string; module: { title: string; slug: string } } }>;
    recentArticles: Array<{ id: string; title: string; slug: string; summary: string; sourceName: string; publishedAt: string }>;
  } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/student/progress')
      .then((res) => res.json())
      .then((resData) => {
        setData(resData);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <StudentNavbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-8">
        {/* Welcome Greeting & Progress Card */}
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-800 text-white shadow-xl shadow-emerald-950/10 relative overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-[radial-gradient(ellipse_at_top_right,theme(colors.emerald.400/20),transparent)] pointer-events-none" />

          <div className="relative z-10 grid md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-8 space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-200 text-xs font-bold border border-emerald-400/30">
                <Sparkles className="w-3.5 h-3.5" /> Ruang Belajar Mandiri
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
                Halo, {user?.name || 'Siswa AvicyLab'}! 👋
              </h1>
              <p className="text-emerald-100 text-xs sm:text-sm max-w-xl leading-relaxed">
                Anda sudah menyelesaikan <span className="font-bold text-white">{data?.progressPercent || 0}%</span> dari keseluruhan materi & kuis Asam-Basa. Lanjutkan pembelajaran hari ini!
              </p>

              {/* Progress Line */}
              <div className="pt-3 max-w-md space-y-1.5">
                <div className="flex justify-between text-xs font-bold text-emerald-200">
                  <span>Progres Kurikulum</span>
                  <span>{data?.progressPercent || 0}% Tuntas</span>
                </div>
                <div className="h-2.5 rounded-full bg-emerald-950/50 p-0.5 border border-emerald-400/30 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-emerald-300 to-teal-200 transition-all duration-500"
                    style={{ width: `${data?.progressPercent || 0}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Quick Stats Pill */}
            <div className="md:col-span-4 flex flex-col sm:flex-row md:flex-col gap-3 justify-center">
              <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-emerald-500/30 flex items-center justify-center text-emerald-200">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-emerald-200 block">Kuis Lulus</span>
                    <span className="text-base font-black">{data?.completedQuizzes || 0} / {data?.totalQuizzes || 4}</span>
                  </div>
                </div>
                <Link
                  href="/siswa/rapor"
                  className="text-xs font-bold text-emerald-200 hover:text-white flex items-center gap-1"
                >
                  Detail <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-emerald-500/30 flex items-center justify-center text-emerald-200">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-emerald-200 block">Rata-Rata Nilai</span>
                    <span className="text-base font-black">{data?.averageScore || 0} / 100</span>
                  </div>
                </div>
                <span className={`px-2 py-0.5 text-[10px] font-extrabold rounded-md ${
                  (data?.averageScore || 0) >= 75 ? 'bg-emerald-400 text-slate-950' : 'bg-amber-400 text-slate-950'
                }`}>
                  {(data?.averageScore || 0) >= 75 ? 'Tuntas' : 'Remidial'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Learning Modules Track */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-emerald-600" />
                Modul Pembelajaran Kimia Asam Basa
              </h2>
              <p className="text-xs text-slate-500">Pilih topik materi untuk mulai membaca teori & simulasi</p>
            </div>
            <Link href="/siswa/modul" className="text-xs font-bold text-emerald-700 hover:underline">
              Lihat Semua Modul
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {data?.modules.map((mod, idx) => (
              <Link
                key={mod.id}
                href={`/siswa/modul/${mod.slug}`}
                className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-emerald-500 hover:shadow-lg transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-2.5 py-0.5 rounded-md text-[10px] font-extrabold bg-emerald-50 text-emerald-800 uppercase">
                      Topik {idx + 1}
                    </span>
                    <span className="text-xs text-slate-400">{mod.category}</span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-800 group-hover:text-emerald-700 transition-colors line-clamp-2">
                    {mod.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1.5 line-clamp-2 leading-relaxed">
                    {mod.summary}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-emerald-700">
                  <span>Pelajari Materi</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Quick Tools: Mini Lab Banner & Curated Science Articles */}
        <div className="grid md:grid-cols-12 gap-8">
          {/* Mini Lab Teaser */}
          <div className="md:col-span-5 p-6 rounded-3xl bg-white border border-emerald-100 shadow-md flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
                <TestTube2 className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-black text-slate-900">Laboratorium Mini Virtual</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Uji langsung sifat kimia larutan asam klorida, cuka dapur, sabun, dan natrium hidroksida dengan simulasi pH meter, kertas lakmus, serta simulasi titrasi netralisasi.
              </p>
            </div>
            <Link
              href="/siswa/lab"
              className="mt-6 w-full py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs text-center transition-colors shadow-sm flex items-center justify-center gap-2"
            >
              <TestTube2 className="w-4 h-4" /> Buka Laboratorium Mini
            </Link>
          </div>

          {/* Curated Articles Feed */}
          <div className="md:col-span-7 p-6 rounded-3xl bg-white border border-emerald-100 shadow-md space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Newspaper className="w-4 h-4 text-emerald-600" />
                <h3 className="text-sm font-bold text-slate-900">Jurnal & Artikel Kimia Terbaru</h3>
              </div>
              <Link href="/siswa/artikel" className="text-xs text-emerald-700 font-bold hover:underline">
                Lihat Semua Artikel
              </Link>
            </div>

            <div className="space-y-3">
              {data?.recentArticles.map((art) => (
                <div
                  key={art.id}
                  className="p-3.5 rounded-xl bg-slate-50 hover:bg-emerald-50/60 border border-slate-200 hover:border-emerald-200 transition-colors flex items-center justify-between"
                >
                  <div>
                    <span className="text-[10px] font-bold text-emerald-700 block uppercase">
                      {art.sourceName}
                    </span>
                    <h4 className="text-xs font-bold text-slate-800 line-clamp-1">{art.title}</h4>
                    <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">{art.summary}</p>
                  </div>
                  <Link
                    href="/siswa/artikel"
                    className="p-2 text-slate-400 hover:text-emerald-700 shrink-0"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
