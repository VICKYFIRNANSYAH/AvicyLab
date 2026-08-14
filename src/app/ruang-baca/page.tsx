'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  BookOpen,
  ChevronRight,
  TestTube2,
  Search,
  CheckCircle2
} from 'lucide-react';
import PublicNavbar from '@/components/navbar/PublicNavbar';
import PublicFooter from '@/components/footer/PublicFooter';

export default function RuangBacaPage() {
  const [modules, setModules] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState<'MODUL' | 'KOMPETENSI' | 'PETA_KONSEP' | 'PETUNJUK'>('MODUL');

  useEffect(() => {
    fetch('/api/modules')
      .then((res) => res.json())
      .then((data) => {
        if (data.modules) setModules(data.modules);
      })
      .catch(() => {});
  }, []);

  const filtered = modules.filter(
    (m) =>
      m.title.toLowerCase().includes(search.toLowerCase()) ||
      m.summary.toLowerCase().includes(search.toLowerCase()) ||
      m.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-transparent text-slate-900 dark:text-slate-100 flex flex-col relative z-10 transition-colors">
      <PublicNavbar />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-10 w-full">
        {/* Header Title */}
        <div className="p-8 rounded-3xl bg-white/85 dark:bg-slate-900/85 backdrop-blur-md border border-slate-200/80 dark:border-slate-800 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              Pusat Sumber Belajar & Modul Interaktif
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
              Repositori materi pembelajaran kimia asam-basa terbuka, capaian kompetensi dasar, peta konsep keilmuan, dan laboratorium virtual interaktif.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Link
              href="/siswa/lab"
              className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 hover:scale-105 active:scale-95 text-white text-xs font-bold transition-all shadow-xs flex items-center gap-1.5"
            >
              <TestTube2 className="w-4 h-4" /> Laboratorium Virtual
            </Link>
          </div>
        </div>

        {/* Tab Navigation Menu */}
        <div className="flex bg-slate-200/70 dark:bg-slate-800/70 backdrop-blur-xs p-1.5 rounded-2xl gap-1 max-w-2xl mx-auto border border-slate-300/40 dark:border-slate-700/40">
          {(['MODUL', 'KOMPETENSI', 'PETA_KONSEP', 'PETUNJUK'] as const).map((tab) => (
            <motion.button
              key={tab}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === tab
                  ? 'bg-emerald-700 text-white shadow-sm'
                  : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tab === 'MODUL'
                ? 'Modul Pembelajaran'
                : tab === 'KOMPETENSI'
                ? 'Kompetensi Dasar'
                : tab === 'PETA_KONSEP'
                ? 'Peta Konsep'
                : 'Petunjuk Belajar'}
            </motion.button>
          ))}
        </div>

        {/* TAB 1: MODUL LIST with Hover Motion */}
        {activeTab === 'MODUL' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                Silabus Modul Asam & Basa
              </h2>

              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Cari topik modul..."
                  className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-300/80 dark:border-slate-700 focus:border-emerald-600 outline-none bg-white/90 dark:bg-slate-900/90 text-slate-900 dark:text-white"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {filtered.map((mod, idx) => (
                <motion.div
                  key={mod.id}
                  whileHover={{ y: -6, scale: 1.015 }}
                  transition={{ duration: 0.2 }}
                  className="h-full"
                >
                  <div className="p-6 rounded-3xl bg-white/85 dark:bg-slate-900/85 backdrop-blur-md border border-slate-200/80 dark:border-slate-800 hover:border-emerald-500 hover:shadow-xl dark:hover:border-emerald-500 transition-all flex flex-col justify-between group shadow-sm h-full">
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="w-7 h-7 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-bold flex items-center justify-center text-xs">
                          {idx + 1}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                          {mod.category}
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                        {mod.title}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">{mod.summary}</p>
                    </div>

                    <div className="pt-4 mt-4 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between">
                      <span className="text-xs text-slate-400">Akses Terbuka</span>
                      <Link
                        href={`/ruang-baca/${mod.slug}`}
                        className="px-3.5 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 hover:scale-105 text-white text-xs font-bold transition-all flex items-center gap-1.5 shadow-xs"
                      >
                        Buka Materi <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: KOMPETENSI */}
        {activeTab === 'KOMPETENSI' && (
          <div className="p-8 rounded-3xl bg-white/85 dark:bg-slate-900/85 backdrop-blur-md border border-slate-200/80 dark:border-slate-800 shadow-md space-y-6">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Capaian & Standar Kompetensi Dasar (KD)</h2>
            <div className="space-y-4 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              <div className="p-5 rounded-2xl bg-white/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-2">
                <span className="font-bold text-emerald-800 dark:text-emerald-300 text-sm block">KD 3.10 — Dimensi Pengetahuan:</span>
                <p className="leading-relaxed">
                  Memahami konsep dasar larutan asam dan basa, kekuatan elektrolit ionisasi, kesetimbangan fasa pengionan dalam larutan akuatik (teori asam-basa Arrhenius, Brønsted-Lowry, dan Lewis), perhitungan formulasi derajat keasaman (pH dan pOH), serta stoikiometri reaksi netralisasi titrasi volumetri.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-2">
                <span className="font-bold text-emerald-800 dark:text-emerald-300 text-sm block">KD 4.10 — Dimensi Keterampilan & Praktikum:</span>
                <p className="leading-relaxed">
                  Menganalisis trayek perubahan pH berbagai larutan asam-basa menggunakan indikator alami maupun sintetis (kertas lakmus, fenolftalein, bromtimol biru, metil jingga) serta melaksanakan eksperimen praktikum penentuan konsentrasi sampel secara virtual.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: PETA KONSEP */}
        {activeTab === 'PETA_KONSEP' && (
          <div className="p-8 rounded-3xl bg-white/85 dark:bg-slate-900/85 backdrop-blur-md border border-slate-200/80 dark:border-slate-800 shadow-md space-y-6">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Struktur Hirarki Peta Konsep Keilmuan</h2>
            <div className="p-6 rounded-2xl bg-slate-900 dark:bg-slate-950 text-white font-mono text-xs leading-relaxed space-y-2.5 shadow-inner border border-slate-800">
              <p className="text-emerald-400 font-bold">LARUTAN ASAM & BASA</p>
              <p className="pl-4">├── 1. Sifat Fisiko-Kimiawi Larutan (Karakteristik Korosif, Kaustik, Elektrolit)</p>
              <p className="pl-4">├── 2. Teori Asam-Basa (Model Arrhenius, Brønsted-Lowry, Lewis)</p>
              <p className="pl-4">├── 3. Derajat Keasaman & Kesetimbangan Ionik (pH = −log[H⁺], Kw = [H⁺][OH⁻] = 10⁻¹⁴)</p>
              <p className="pl-4">└── 4. Analisis Titrasi Volumetri (Va · Ma · na = Vb · Mb · nb)</p>
            </div>
          </div>
        )}

        {/* TAB 4: PETUNJUK */}
        {activeTab === 'PETUNJUK' && (
          <div className="p-8 rounded-3xl bg-white/85 dark:bg-slate-900/85 backdrop-blur-md border border-slate-200/80 dark:border-slate-800 shadow-md space-y-4">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Petunjuk Pembelajaran Mandiri Terstruktur</h2>
            <ul className="text-xs text-slate-700 dark:text-slate-300 space-y-3 leading-relaxed">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <span>Pelajari silabus modul secara berurutan, mulai dari sifat larutan hingga stoikiometri reaksi titrasi untuk membangun pemahaman konsep yang kokoh.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <span>Manfaatkan fasilitas Laboratorium Virtual untuk menguji trayek pH larutan dan mengamati respon kertas lakmus secara interaktif.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <span>Akses akun siswa Anda untuk mengerjakan latihan kuis asesmen dan merekam riwayat capaian kompetensi belajar.</span>
              </li>
            </ul>
          </div>
        )}
      </main>

      <PublicFooter />
    </div>
  );
}
