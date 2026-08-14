'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Users,
  GraduationCap,
  FileCheck2,
  BookOpen,
  ArrowRight,
  TrendingUp,
  AlertCircle,
  Sparkles,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import DashboardSidebar from '@/components/sidebar/DashboardSidebar';
import { useAuth } from '@/components/auth/AuthContext';

export default function TeacherDashboardPage() {
  const { user } = useAuth();
  const [data, setData] = useState<{
    studentsCount: number;
    avgScore: number;
    pendingDrafts: number;
    totalModules: number;
    recentDrafts: Array<{ id: string; title: string; summary: string; sourceName: string; createdAt: string }>;
  }>({
    studentsCount: 3,
    avgScore: 91,
    pendingDrafts: 2,
    totalModules: 4,
    recentDrafts: [],
  });

  useEffect(() => {
    // Fetch articles for pending curation count
    fetch('/api/articles?status=DRAFT')
      .then((res) => res.json())
      .then((resData) => {
        if (resData.articles) {
          setData((prev) => ({
            ...prev,
            pendingDrafts: resData.pendingCount || resData.articles.length,
            recentDrafts: resData.articles.slice(0, 3),
          }));
        }
      })
      .catch(() => {});

    // Fetch gradebook for stats
    fetch('/api/gradebook')
      .then((res) => res.json())
      .then((resData) => {
        if (resData.students) {
          const students = resData.students;
          const avg = students.length > 0
            ? Math.round(students.reduce((acc: number, s: any) => acc + s.averageScore, 0) / students.length)
            : 0;
          setData((prev) => ({
            ...prev,
            studentsCount: students.length,
            avgScore: avg,
          }));
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 flex">
      <DashboardSidebar role="TEACHER" />

      <main className="flex-1 p-6 md:p-8 space-y-8 overflow-y-auto max-h-screen">
        {/* Header Title */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold uppercase tracking-wider">
                Panel Pendidik
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Dashboard Guru & Kurator Konten
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Selamat datang, <strong>{user?.name || 'Novia Rahmawati, S.Pd.'}</strong>. Kelola modul, nilai, dan kurasi artikel sains.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/guru/modul"
              className="px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition-all shadow-md shadow-emerald-700/20 flex items-center gap-1.5"
            >
              <BookOpen className="w-4 h-4" /> Kelola Modul
            </Link>
            <Link
              href="/guru/nilai"
              className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all shadow-sm flex items-center gap-1.5"
            >
              <GraduationCap className="w-4 h-4 text-emerald-400" /> Buka Buku Nilai
            </Link>
          </div>
        </div>

        {/* Pending Curation Urgent Alert */}
        {data.pendingDrafts > 0 && (
          <div className="p-5 rounded-2xl bg-amber-500/10 border-2 border-amber-500/40 text-slate-900 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-bold shrink-0">
                <AlertCircle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  Perhatian: Ada {data.pendingDrafts} Artikel Baru Menunggu Kurasi Guru!
                </h3>
                <p className="text-xs text-slate-600">
                  Sistem otomatis menarik artikel kimia terbaru. Silakan tinjau dan klik Terbitkan agar masuk ke menu bacaan Siswa.
                </p>
              </div>
            </div>
            <Link
              href="/guru/kurasi"
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs transition-colors shadow-xs flex items-center gap-1.5 shrink-0 self-start sm:self-auto"
            >
              Kurasi Sekarang <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-1">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-2">
              <Users className="w-5 h-5" />
            </div>
            <span className="text-xs text-slate-500 font-bold block">Siswa Aktif</span>
            <span className="text-2xl font-black text-slate-900">{data.studentsCount} Siswa</span>
          </div>

          <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-1">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-2">
              <TrendingUp className="w-5 h-5" />
            </div>
            <span className="text-xs text-slate-500 font-bold block">Rata-Rata Nilai Kuis</span>
            <span className="text-2xl font-black text-emerald-700">{data.avgScore} / 100</span>
          </div>

          <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-1">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-2">
              <BookOpen className="w-5 h-5" />
            </div>
            <span className="text-xs text-slate-500 font-bold block">Total Modul Kimia</span>
            <span className="text-2xl font-black text-slate-900">{data.totalModules} Modul</span>
          </div>

          <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-1">
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center mb-2">
              <FileCheck2 className="w-5 h-5" />
            </div>
            <span className="text-xs text-slate-500 font-bold block">Artikel Draft (Kurasi)</span>
            <span className="text-2xl font-black text-amber-600">{data.pendingDrafts} Draft</span>
          </div>
        </div>

        {/* Quick Curation & Recent Articles Preview */}
        <div className="p-6 md:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <FileCheck2 className="w-5 h-5 text-emerald-600" />
                Daftar Artikel Menunggu Keputusan Guru
              </h2>
              <p className="text-xs text-slate-500">
                Artikel kimia ditarik secara berkala via RSS/API. Klik &lsquo;Kurasi&rsquo; untuk memeriksa kelayakan materi bagi siswa.
              </p>
            </div>
            <Link href="/guru/kurasi" className="text-xs font-bold text-emerald-700 hover:underline">
              Buka Semua ({data.pendingDrafts})
            </Link>
          </div>

          <div className="divide-y divide-slate-100">
            {data.recentDrafts.map((art) => (
              <div key={art.id} className="py-3.5 flex items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] font-extrabold text-amber-700 uppercase block">
                    {art.sourceName} • DRAFT
                  </span>
                  <h3 className="text-xs sm:text-sm font-bold text-slate-800 line-clamp-1">{art.title}</h3>
                  <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">{art.summary}</p>
                </div>
                <Link
                  href="/guru/kurasi"
                  className="px-3.5 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-700 hover:text-white text-emerald-800 text-xs font-bold transition-colors shrink-0"
                >
                  Kurasi
                </Link>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
