'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  BookOpen,
  ArrowLeft,
  Video,
  Sparkles,
  HelpCircle,
  Award,
  ChevronRight,
  ExternalLink,
  TestTube2
} from 'lucide-react';
import StudentNavbar from '@/components/navbar/StudentNavbar';
import MarkdownRenderer from '@/components/content/MarkdownRenderer';

interface ModuleData {
  id: string;
  title: string;
  slug: string;
  category: string;
  summary: string;
  content: string;
  videoUrl?: string | null;
  phetUrl?: string | null;
  quizzes: Array<{
    id: string;
    title: string;
    description?: string;
    durationMinutes: number;
    passingScore: number;
    questions: Array<{ id: string; questionText: string }>;
  }>;
}

export default function StudentModulDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const [moduleData, setModuleData] = useState<ModuleData | null>(null);
  const [loading, setLoading] = useState(true);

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
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <StudentNavbar />
        <div className="flex-1 flex items-center justify-center">
          <p className="text-xs font-bold text-slate-500 animate-pulse">Memuat materi pembelajaran...</p>
        </div>
      </div>
    );
  }

  if (!moduleData) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <StudentNavbar />
        <div className="flex-1 flex flex-col items-center justify-center p-4">
          <h2 className="text-lg font-bold text-slate-800">Modul tidak ditemukan</h2>
          <Link href="/siswa/modul" className="mt-2 text-xs font-bold text-emerald-700 hover:underline">
            Kembali ke daftar modul
          </Link>
        </div>
      </div>
    );
  }

  const primaryQuiz = moduleData.quizzes[0];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <StudentNavbar />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-8">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between">
          <Link
            href="/siswa/modul"
            className="text-xs font-bold text-slate-500 hover:text-emerald-700 flex items-center gap-1.5 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Kembali ke Daftar Modul
          </Link>
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
            {moduleData.category}
          </span>
        </div>

        {/* Module Header Title */}
        <div className="p-8 rounded-3xl bg-white border border-emerald-100 shadow-sm space-y-3">
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-tight">
            {moduleData.title}
          </h1>
          {moduleData.summary && (
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed border-l-4 border-emerald-500 pl-3">
              {moduleData.summary}
            </p>
          )}
        </div>

        {/* Video Learning (If exists) */}
        {moduleData.videoUrl && (
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-3">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Video className="w-4 h-4 text-emerald-600" />
              Video Pembelajaran & Demonstrasi Kimia
            </h3>
            <div className="aspect-video rounded-2xl overflow-hidden bg-slate-900 border border-slate-200">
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

        {/* Core Content Viewer with Markdown Renderer */}
        <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm">
          <MarkdownRenderer content={moduleData.content} />
        </div>

        {/* PhET Interactive Simulation Link/Embed (If exists) */}
        {moduleData.phetUrl && (
          <div className="p-6 rounded-3xl bg-emerald-50/80 border border-emerald-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[10px] font-extrabold text-emerald-800 uppercase tracking-wider block">
                Simulasi PhET Interactive University of Colorado
              </span>
              <h4 className="text-sm font-bold text-slate-900">
                Praktikum Interaktif Skala pH & Reaksi Asam-Basa
              </h4>
              <p className="text-xs text-slate-600">
                Eksplorasi molekul ion hidrogen dan hidroksida secara visual.
              </p>
            </div>
            <a
              href={moduleData.phetUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition-all shadow-md shadow-emerald-700/20 flex items-center gap-2 shrink-0 self-start md:self-auto"
            >
              <TestTube2 className="w-4 h-4" /> Buka Simulasi PhET <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        )}

        {/* Quiz CTA Card */}
        {primaryQuiz && (
          <div className="p-8 rounded-3xl bg-gradient-to-tr from-emerald-800 to-emerald-700 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-emerald-300" />
                <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-200">
                  Uji Pemahaman Materi
                </span>
              </div>
              <h3 className="text-xl font-black">{primaryQuiz.title}</h3>
              <p className="text-xs text-emerald-100 max-w-md">
                Tersedia {primaryQuiz.questions?.length || 3} soal pilihan ganda. Passing grade: {primaryQuiz.passingScore}%. Nilai otomatis tercatat di buku rapor Anda.
              </p>
            </div>

            <Link
              href={`/siswa/kuis/${primaryQuiz.id}`}
              className="px-6 py-3 rounded-2xl bg-white text-emerald-900 font-extrabold text-xs hover:bg-slate-100 hover:scale-105 transition-all shadow-lg shrink-0 flex items-center justify-center gap-2 self-start md:self-auto"
            >
              Mulai Kerjakan Kuis <ChevronRight className="w-4 h-4 text-emerald-700" />
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}
