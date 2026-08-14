'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Award,
  CheckCircle2,
  XCircle,
  Calendar,
  Sparkles,
  Printer,
  ChevronRight,
  TrendingUp,
  FlaskConical
} from 'lucide-react';
import StudentNavbar from '@/components/navbar/StudentNavbar';
import { useAuth } from '@/components/auth/AuthContext';

export default function StudentRaporPage() {
  const { user } = useAuth();
  const [data, setData] = useState<{
    progressPercent: number;
    completedQuizzes: number;
    totalQuizzes: number;
    averageScore: number;
    attempts: Array<{
      id: string;
      score: number;
      completedAt: string;
      quiz: { id: string; title: string; passingScore: number; module: { title: string; slug: string } };
    }>;
  } | null>(null);

  useEffect(() => {
    fetch('/api/student/progress')
      .then((res) => res.json())
      .then((resData) => setData(resData))
      .catch(() => {});
  }, []);

  const isEligibleForCertificate = (data?.completedQuizzes || 0) >= 4;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <StudentNavbar />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-8">
        {/* Rapor Header */}
        <div className="p-8 rounded-3xl bg-white border border-emerald-100 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-extrabold text-emerald-700 uppercase tracking-wider block">
              Buku Rapor & Capaian Belajar
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
              Rapor Evaluasi Siswa
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Siswa: <strong>{user?.name}</strong> ({user?.email})
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-center">
              <span className="text-[10px] font-bold text-emerald-800 uppercase block">Rata-Rata Nilai</span>
              <span className="text-2xl font-black text-emerald-700">{data?.averageScore || 0}</span>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center">
              <span className="text-[10px] font-bold text-slate-500 uppercase block">Kuis Tuntas</span>
              <span className="text-2xl font-black text-slate-800">
                {data?.completedQuizzes || 0} / {data?.totalQuizzes || 4}
              </span>
            </div>
          </div>
        </div>

        {/* Certificate Badge Banner */}
        {isEligibleForCertificate ? (
          <div className="p-6 rounded-3xl bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-800 text-white shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-emerald-200 shrink-0">
                <Sparkles className="w-7 h-7 text-emerald-300 animate-spin" />
              </div>
              <div>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-400/30 text-emerald-200 text-[10px] font-black uppercase">
                  Sertifikat Kompetensi Terbuka
                </span>
                <h3 className="text-lg font-black mt-0.5">Sertifikat Kelulusan Modul Kimia Asam Basa</h3>
                <p className="text-xs text-emerald-100/90">
                  Selamat! Anda telah menyelesaikan seluruh modul kuis evaluasi dengan predikat TUNTAS.
                </p>
              </div>
            </div>
            <button
              onClick={() => window.print()}
              className="px-5 py-2.5 rounded-xl bg-white text-emerald-900 font-extrabold text-xs hover:bg-slate-100 transition-colors shadow-md flex items-center gap-2 shrink-0 self-start sm:self-auto"
            >
              <Printer className="w-4 h-4 text-emerald-700" /> Cetak Rapor & Sertifikat
            </button>
          </div>
        ) : (
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-center justify-between">
            <p>
              💡 Selesaikan seluruh 4 modul kuis untuk membuka <strong>Sertifikat Kelulusan Kimia Asam Basa</strong>.
            </p>
            <Link href="/siswa/modul" className="font-bold text-amber-950 underline hover:no-underline">
              Lanjutkan Kuis
            </Link>
          </div>
        )}

        {/* History Table */}
        <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
          <h3 className="text-base font-bold text-slate-900">Riwayat Pengerjaan Kuis & Evaluasi</h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase tracking-wider">
                  <th className="pb-3">Judul Kuis / Modul</th>
                  <th className="pb-3">Waktu Selesai</th>
                  <th className="pb-3">Nilai Akhir</th>
                  <th className="pb-3">Passing Grade</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data?.attempts && data.attempts.length > 0 ? (
                  data.attempts.map((att) => {
                    const isPassed = att.score >= att.quiz.passingScore;
                    return (
                      <tr key={att.id} className="hover:bg-slate-50/70 transition-colors">
                        <td className="py-3.5 pr-4 font-bold text-slate-800">
                          {att.quiz.title}
                          <span className="block text-[10px] text-slate-400 font-normal">
                            Modul: {att.quiz.module.title}
                          </span>
                        </td>
                        <td className="py-3.5 pr-4 text-slate-500">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-slate-400" />
                            {new Date(att.completedAt).toLocaleDateString('id-ID', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </span>
                        </td>
                        <td className="py-3.5 pr-4">
                          <span className="font-black text-sm text-slate-900">{att.score}</span> / 100
                        </td>
                        <td className="py-3.5 pr-4 text-slate-500">{att.quiz.passingScore}%</td>
                        <td className="py-3.5 pr-4">
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-black inline-flex items-center gap-1 ${
                            isPassed ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                          }`}>
                            {isPassed ? <CheckCircle2 className="w-3 h-3 text-emerald-600" /> : <XCircle className="w-3 h-3 text-red-600" />}
                            {isPassed ? 'LULUS' : 'REMIDIAL'}
                          </span>
                        </td>
                        <td className="py-3.5 text-right">
                          <Link
                            href={`/siswa/kuis/${att.quiz.id}`}
                            className="px-3 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-700 hover:text-white text-emerald-800 font-bold transition-colors"
                          >
                            Coba Ulang
                          </Link>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-slate-400 font-medium">
                      Belum ada riwayat pengerjaan kuis. Silakan buka Ruang Modul untuk mulai belajar!
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
