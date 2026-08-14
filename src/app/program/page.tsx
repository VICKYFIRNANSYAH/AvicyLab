'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import PublicNavbar from '@/components/navbar/PublicNavbar';
import PublicFooter from '@/components/footer/PublicFooter';

export default function ProgramPackagesPage() {
  const programs = [
    {
      id: 'KELAS_10',
      title: 'Program Kelas X',
      badge: 'Fase E (SMA/MA)',
      price: 'Rp 99.000',
      period: 'semester',
      desc: 'Materi dasar ilmu kimia mencakup hakikat keilmuan, model struktur atom, konfigurasi elektron, sistem periodisitas unsur, dan tata nama senyawa.',
      features: [
        'Akses seluruh modul materi Kelas X',
        'Bank soal latihan formatif terstruktur',
        'Rekapitulasi nilai dan catatan capaian belajar siswa',
        'Forum konsultasi dan diskusi akademik',
      ],
      popular: false,
    },
    {
      id: 'KELAS_11',
      title: 'Program Kelas XI',
      badge: 'Fase F (SMA/MA)',
      price: 'Rp 149.000',
      period: 'semester',
      desc: 'Pendalaman komprehensif larutan asam-basa, formulasi matematis pH, titrasi volumetri, larutan penyangga, hidrolisis garam, dan laboratorium virtual.',
      features: [
        'Akses 4 modul asam-basa lengkap berstandar silabus',
        'Simulasi praktikum buret & lab virtual interaktif',
        'Kuis evaluasi formatif dengan batas waktu pengerjaan',
        'Sertifikat kelulusan capaian kompetensi materi',
        'Konsultasi capaian hasil belajar bersama guru',
      ],
      popular: true,
    },
    {
      id: 'KELAS_12',
      title: 'Program Kelas XII & SNBT',
      badge: 'Persiapan Masuk PTN',
      price: 'Rp 199.000',
      period: 'paket',
      desc: 'Pemantapan konsep sifat koligatif larutan, reaksi redoks, elektrokimia, kimia unsur, kimia karbon, serta penalaran sains seleksi nasional PTN.',
      features: [
        'Kompilasi soal penalaran sains tipe UTBK / SNBT',
        'Simulasi tryout berbasis komputer (CAT) dengan timer',
        'Analisis capaian skor dan pembahasan komprehensif',
        'Video bedah konsep dan penyelesaian soal-soal HOTS',
      ],
      popular: false,
    },
  ];

  return (
    <div className="min-h-screen bg-transparent text-slate-900 dark:text-slate-100 flex flex-col relative z-10 transition-colors">
      <PublicNavbar />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-10 w-full">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-1.5 p-6 rounded-3xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Program Pembelajaran Kimia
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Pilih paket bimbingan belajar terstruktur sesuai jenjang pendidikan untuk mengakses kuis evaluasi formatif, laboratorium simulasi, dan riwayat rapor belajar siswa.
          </p>
        </div>

        {/* Pricing Cards with Motion Hover */}
        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          {programs.map((prog) => (
            <motion.div
              key={prog.id}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ duration: 0.2 }}
              className={`p-7 rounded-3xl flex flex-col justify-between h-full transition-all shadow-md ${
                prog.popular
                  ? 'bg-white/95 dark:bg-slate-900/95 backdrop-blur-md text-slate-900 dark:text-white shadow-xl border-2 border-emerald-600'
                  : 'bg-white/85 dark:bg-slate-900/85 backdrop-blur-md text-slate-900 dark:text-white border border-slate-200/80 dark:border-slate-800 hover:border-emerald-500/50'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold ${
                      prog.popular ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {prog.badge}
                  </span>
                  {prog.popular && (
                    <span className="text-[10px] font-bold uppercase text-emerald-800 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-950 px-2 py-0.5 rounded-md">
                      Rekomendasi
                    </span>
                  )}
                </div>

                <h2 className="text-lg font-bold text-slate-900 dark:text-white">{prog.title}</h2>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {prog.desc}
                </p>

                <div className="pt-2">
                  <span className={`text-2xl font-black ${prog.popular ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-900 dark:text-white'}`}>
                    {prog.price}
                  </span>
                  <span className="text-xs ml-1 text-slate-500 dark:text-slate-400">
                    / {prog.period}
                  </span>
                </div>

                <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800 space-y-2 text-xs">
                  <p className={`font-bold ${prog.popular ? 'text-emerald-800 dark:text-emerald-300' : 'text-slate-700 dark:text-slate-300'}`}>
                    Fasilitas Pembelajaran:
                  </p>
                  {prog.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span className="text-slate-700 dark:text-slate-300">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-8">
                <Link
                  href="/register"
                  className={`w-full py-2.5 rounded-xl font-bold text-xs text-center transition-all flex items-center justify-center gap-2 shadow-xs hover:scale-105 active:scale-95 ${
                    prog.popular
                      ? 'bg-emerald-700 hover:bg-emerald-800 text-white'
                      : 'bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white'
                  }`}
                >
                  <span>Daftar Program</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Partnership Section with Hover Motion */}
        <motion.div
          whileHover={{ y: -4, scale: 1.01 }}
          transition={{ duration: 0.2 }}
          className="p-7 rounded-3xl bg-white/85 dark:bg-slate-900/85 backdrop-blur-md border border-slate-200/80 dark:border-slate-800 shadow-md hover:border-emerald-500/50 transition-all flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div className="space-y-1 max-w-xl">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Kemitraan Terintegrasi untuk Pendidik & Sekolah
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              Tersedia fasilitas panel akun guru untuk mengelola rombongan belajar, menyusun modul evaluasi khusus, memantau kemajuan asesmen siswa secara real-time, dan mengunduh buku nilai format spreadsheet (Excel).
            </p>
          </div>
          <Link
            href="/contact"
            className="px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-emerald-600 dark:hover:bg-emerald-600 text-white text-xs font-bold transition-all shrink-0 self-start md:self-auto hover:scale-105 active:scale-95"
          >
            Konsultasi Kemitraan
          </Link>
        </motion.div>
      </main>

      <PublicFooter />
    </div>
  );
}
