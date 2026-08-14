'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  ArrowLeft,
  Video,
  TestTube2,
  ExternalLink,
  Award,
  ChevronRight,
  Lock,
  Sun,
  Moon,
  Type
} from 'lucide-react';
import PublicNavbar from '@/components/navbar/PublicNavbar';
import PublicFooter from '@/components/footer/PublicFooter';
import MarkdownRenderer from '@/components/content/MarkdownRenderer';
import { useAuth } from '@/components/auth/AuthContext';
import { useTheme } from '@/components/theme/ThemeContext';

export default function RuangBacaDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [moduleData, setModuleData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [fontSize, setFontSize] = useState<'sm' | 'base' | 'lg'>('base');

  useEffect(() => {
    if (!slug) return;
    fetch(`/api/modules/${slug}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.module) setModuleData(data.module);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-transparent text-slate-900 dark:text-white flex flex-col">
        <PublicNavbar />
        <div className="flex-1 flex items-center justify-center">
          <p className="text-xs font-bold text-slate-400 animate-pulse">Memuat materi...</p>
        </div>
      </div>
    );
  }

  if (!moduleData) {
    return (
      <div className="min-h-screen bg-transparent text-slate-900 dark:text-white flex flex-col">
        <PublicNavbar />
        <div className="flex-1 flex flex-col items-center justify-center p-4">
          <h2 className="text-lg font-bold text-slate-800 dark:text-white">Materi tidak ditemukan</h2>
          <Link href="/ruang-baca" className="mt-2 text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline">
            Kembali ke Ruang Baca
          </Link>
        </div>
      </div>
    );
  }

  const primaryQuiz = moduleData.quizzes && moduleData.quizzes[0];

  const fontSizeClass =
    fontSize === 'sm' ? 'text-xs leading-relaxed' : fontSize === 'lg' ? 'text-base leading-loose' : 'text-sm leading-relaxed';

  return (
    <div className="min-h-screen bg-transparent text-slate-900 dark:text-slate-100 flex flex-col relative z-10 transition-colors">
      <PublicNavbar />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full space-y-8">
        {/* Navigation & Reading Preference Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <Link
            href="/ruang-baca"
            className="text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-400 flex items-center gap-1.5 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Kembali ke Ruang Baca
          </Link>

          {/* Reading Mode Controls (Theme + Font Sizer) */}
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider hidden sm:inline">
              Mode Baca:
            </span>

            {/* Font Size Adjuster */}
            <div className="flex bg-slate-100 dark:bg-slate-800 rounded-lg p-0.5 text-xs font-bold">
              <button
                onClick={() => setFontSize('sm')}
                className={`px-2 py-1 rounded-md ${fontSize === 'sm' ? 'bg-white dark:bg-slate-700 text-emerald-700 dark:text-emerald-300 shadow-xs' : 'text-slate-600 dark:text-slate-400'}`}
              >
                A-
              </button>
              <button
                onClick={() => setFontSize('base')}
                className={`px-2 py-1 rounded-md ${fontSize === 'base' ? 'bg-white dark:bg-slate-700 text-emerald-700 dark:text-emerald-300 shadow-xs' : 'text-slate-600 dark:text-slate-400'}`}
              >
                A
              </button>
              <button
                onClick={() => setFontSize('lg')}
                className={`px-2 py-1 rounded-md ${fontSize === 'lg' ? 'bg-white dark:bg-slate-700 text-emerald-700 dark:text-emerald-300 shadow-xs' : 'text-slate-600 dark:text-slate-400'}`}
              >
                A+
              </button>
            </div>

            {/* Reading Dark/Light Switcher */}
            <button
              onClick={toggleTheme}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 transition-colors"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400" /> Mode Terang
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-slate-700" /> Mode Malam
                </>
              )}
            </button>
          </div>
        </div>

        {/* Title Header */}
        <div className="p-8 rounded-3xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 uppercase">
              {moduleData.category}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
            {moduleData.title}
          </h1>
          {moduleData.summary && (
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-l-2 border-emerald-600 pl-3">
              {moduleData.summary}
            </p>
          )}
        </div>

        {/* Video Embed */}
        {moduleData.videoUrl && (
          <div className="p-6 rounded-3xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Video className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              Video Pembahasan
            </h3>
            <div className="aspect-video rounded-2xl overflow-hidden bg-slate-900 border border-slate-200 dark:border-slate-800">
              <iframe
                src={moduleData.videoUrl}
                title={moduleData.title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        )}

        {/* Content Body with Markdown and Typography Renderer */}
        <div className="p-8 rounded-3xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <MarkdownRenderer content={moduleData.content} fontSize={fontSize} />
        </div>

        {/* PhET Simulation Box */}
        {moduleData.phetUrl && (
          <div className="p-6 rounded-3xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">Simulasi Interaktif PhET</h4>
              <p className="text-xs text-slate-600 dark:text-slate-400">Praktikum virtual kesetimbangan dan konsentrasi ion asam-basa.</p>
            </div>
            <a
              href={moduleData.phetUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-emerald-700 hover:bg-slate-800 dark:hover:bg-emerald-600 text-white text-xs font-bold transition-all shadow-sm flex items-center gap-2 shrink-0 self-start md:self-auto"
            >
              <TestTube2 className="w-4 h-4 text-emerald-400" /> Buka Simulasi <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        )}

        {/* Quiz Evaluation Box */}
        {primaryQuiz && (
          <div className="p-7 rounded-3xl bg-slate-900 dark:bg-slate-950 text-white shadow-lg border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-emerald-400" />
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                  Latihan Soal: {primaryQuiz.title}
                </span>
              </div>
              <p className="text-xs text-slate-300 max-w-md">
                Uji pemahaman Anda dengan mengerjakan kuis evaluasi. Nilai akan tercatat di buku rapor siswa.
              </p>
            </div>

            {user ? (
              <Link
                href={`/siswa/kuis/${primaryQuiz.id}`}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-all shadow-sm shrink-0 flex items-center gap-2 self-start md:self-auto"
              >
                Mulai Kuis <ChevronRight className="w-4 h-4" />
              </Link>
            ) : (
              <Link
                href="/login"
                className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs border border-slate-700 transition-all shrink-0 flex items-center gap-2 self-start md:self-auto"
              >
                <Lock className="w-4 h-4 text-emerald-400" /> Masuk untuk Kuis
              </Link>
            )}
          </div>
        )}
      </main>

      <PublicFooter />
    </div>
  );
}
