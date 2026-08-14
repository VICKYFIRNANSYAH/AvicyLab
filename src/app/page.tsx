'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  FlaskConical,
  TestTube2,
  BookOpen,
  CreditCard,
  ChevronRight,
  Layers,
  Flame,
  Dna,
  CheckCircle2,
  Zap,
  Atom,
  ArrowRight
} from 'lucide-react';
import PublicNavbar from '@/components/navbar/PublicNavbar';
import PublicFooter from '@/components/footer/PublicFooter';

export default function GeneralChemistryHomePage() {
  const [activeBranch, setActiveBranch] = useState<'ANALITIK' | 'ORGANIK' | 'ANORGANIK' | 'FISIK' | 'BIOKIMIA'>('ANALITIK');
  const { scrollY } = useScroll();

  // Scroll interactive transforms for right-side hero graphic
  const rotateFlask = useTransform(scrollY, [0, 500], [0, 30]);
  const scaleOrbit = useTransform(scrollY, [0, 500], [1, 1.12]);
  const translateYGraphic = useTransform(scrollY, [0, 500], [0, 50]);

  const branches = [
    {
      id: 'ANALITIK',
      name: 'Kimia Analitik',
      icon: TestTube2,
      desc: 'Mempelajari metodologi pemisahan, identifikasi kualitatif, serta penetapan kuantitatif komposisi materi melalui teknik titrasi volumetri dan analisis instrumen presisi.',
      topics: ['Titrasi Asam-Basa Volumetri', 'Identifikasi Kation & Anion', 'Spektrofotometri UV-Vis'],
    },
    {
      id: 'ORGANIK',
      name: 'Kimia Organik',
      icon: Flame,
      desc: 'Mengkaji struktur, sifat fisika-kimia, mekanisme reaksi, serta sintesis senyawa berbasis rantai karbon dan gugus fungsi biologis.',
      topics: ['Senyawa Hidrokarbon', 'Gugus Fungsi Karbon', 'Polimer & Makromolekul'],
    },
    {
      id: 'ANORGANIK',
      name: 'Kimia Anorganik',
      icon: Layers,
      desc: 'Menganalisis sifat, struktur kisi kristal, dan reaktivitas unsur-unsur tabel periodik, mineral logam, serta senyawa kompleks koordinasi.',
      topics: ['Periodisitas Unsur', 'Ikatan Kimia & Kisi Kristal', 'Senyawa Kompleks Logam Transisi'],
    },
    {
      id: 'FISIK',
      name: 'Kimia Fisik',
      icon: Zap,
      desc: 'Menerapkan prinsip fundamental termodinamika energi, laju kinetika reaksi, kesetimbangan fasa, serta mekanisme elektrokimia sel.',
      topics: ['Termodinamika & Entalpi Reaksi', 'Kinetika Laju Reaksi & Katalis', 'Elektrokimia Sel Volta & Elektrolisis'],
    },
    {
      id: 'BIOKIMIA',
      name: 'Biokimia',
      icon: Dna,
      desc: 'Mengeksplorasi proses transformasi kimia molekuler dalam organisme hidup, metabolisme biomolekul, serta mekanisme regulasi enzim.',
      topics: ['Sistem Penyangga Fisiologis Tubuh', 'Kinetika Enzimatis', 'Metabolisme Karbohidrat & Lipid'],
    },
  ];

  const currentBranch = branches.find((b) => b.id === activeBranch)!;

  return (
    <div className="min-h-screen bg-transparent text-slate-900 dark:text-slate-100 flex flex-col relative z-10 transition-colors">
      <PublicNavbar />

      {/* Hero Section: Left Text + Right Interactive Scroll Motion Graphic */}
      <section className="py-14 md:py-20 border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">
              Media Pembelajaran &{' '}
              <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
                Praktikum Sains Interaktif
              </span>
            </h1>

            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl font-normal">
              Platform edukasi interaktif untuk memahami konsep fundamental kimia, teori larutan asam-basa, stoikiometri analitik, hingga eksperimen simulasi laboratorium virtual terintegrasi.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                href="/ruang-baca"
                className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 hover:scale-105 active:scale-95 text-white font-bold text-xs shadow-md shadow-emerald-600/20 transition-all flex items-center gap-2"
              >
                <BookOpen className="w-4 h-4" /> Eksplorasi Ruang Baca
              </Link>
              <Link
                href="/program"
                className="px-5 py-3 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 hover:scale-105 active:scale-95 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs transition-all flex items-center gap-2 shadow-xs"
              >
                <CreditCard className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> Program Pembelajaran
              </Link>
            </div>
          </div>

          {/* Right Column: Clean Contained 2.5D Animated Lab Graphic */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              style={{ y: translateYGraphic }}
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.3 }}
              className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-3xl bg-white/80 dark:bg-slate-900/80 p-6 border border-slate-200 dark:border-slate-700/80 backdrop-blur-md shadow-xl flex items-center justify-center overflow-hidden cursor-pointer"
            >
              {/* Rotating Atomic Orbital Rings */}
              <motion.div
                style={{ scale: scaleOrbit }}
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-6 rounded-full border border-dashed border-emerald-500/40 pointer-events-none"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-12 rounded-full border border-teal-500/30 pointer-events-none"
              />

              {/* Central Interactive Flask with Scroll Reaction */}
              <motion.div
                style={{ rotate: rotateFlask }}
                animate={{ y: [-6, 6, -6] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="relative z-10 w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white flex flex-col items-center justify-center shadow-lg shadow-emerald-600/30 group"
              >
                <FlaskConical className="w-12 h-12 sm:w-14 sm:h-14 group-hover:scale-105 transition-transform" />
                <span className="text-[10px] font-mono font-bold tracking-widest mt-1 text-emerald-100">
                  pH = 7.00
                </span>

                {/* Bubbling Reaction Particles */}
                <motion.div
                  animate={{ y: [-15, -45], opacity: [1, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity }}
                  className="absolute -top-3 left-8 w-2 h-2 rounded-full bg-cyan-300 shadow-sm"
                />
                <motion.div
                  animate={{ y: [-12, -40], opacity: [1, 0] }}
                  transition={{ duration: 2.2, repeat: Infinity, delay: 0.7 }}
                  className="absolute -top-4 right-8 w-2.5 h-2.5 rounded-full bg-emerald-200 shadow-sm"
                />
              </motion.div>

              {/* Corner Interactive Science Badges */}
              <div className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-slate-800 text-emerald-800 dark:text-emerald-300 font-mono text-[10px] font-bold border border-emerald-200 dark:border-slate-700 flex items-center gap-1">
                <Atom className="w-3 h-3 text-emerald-600 animate-spin" />
                <span>H⁺ / OH⁻</span>
              </div>

              <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-teal-50 dark:bg-slate-800 text-teal-800 dark:text-teal-300 font-mono text-[10px] font-bold border border-teal-200 dark:border-slate-700">
                Simulasi Titrasi
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5 Cabang Utama Ilmu Kimia */}
      <section className="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 w-full">
        <div className="text-center max-w-2xl mx-auto space-y-1">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Kajian Utama Disiplin Kimia
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Struktur keilmuan kimia terbagi ke dalam bidang kajian spesifik yang saling berkesinambungan.
          </p>
        </div>

        {/* Tab Buttons with Smooth Hover */}
        <div className="flex flex-wrap justify-center gap-1.5 p-1.5 rounded-xl bg-slate-200/70 dark:bg-slate-800/70 backdrop-blur-xs w-full max-w-2xl mx-auto border border-slate-300/40 dark:border-slate-700/40">
          {branches.map((b) => {
            const Icon = b.icon;
            const active = activeBranch === b.id;
            return (
              <motion.button
                key={b.id}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setActiveBranch(b.id as any)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                  active
                    ? 'bg-emerald-700 text-white shadow-sm'
                    : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/70 dark:hover:bg-slate-700'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${active ? 'text-emerald-200' : 'text-emerald-700 dark:text-emerald-400'}`} />
                <span>{b.name}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Active Branch Display with Motion Hover */}
        <motion.div
          key={activeBranch}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="p-8 rounded-3xl bg-white/85 dark:bg-slate-900/85 backdrop-blur-md border border-slate-200/80 dark:border-slate-800 shadow-md hover:shadow-xl hover:border-emerald-500/50 transition-all duration-300 grid md:grid-cols-2 gap-8 items-center"
        >
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">{currentBranch.name}</h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{currentBranch.desc}</p>

            <div className="pt-2 space-y-2">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">Cakupan Topik Pembahasan:</span>
              <div className="flex flex-wrap gap-2">
                {currentBranch.topics.map((t, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 rounded-lg bg-emerald-50/70 dark:bg-emerald-950/40 text-slate-800 dark:text-slate-200 text-xs font-medium border border-emerald-200/60 dark:border-emerald-800/60 flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-slate-900 dark:bg-slate-950 rounded-2xl p-6 text-white text-center space-y-4 flex flex-col justify-center items-center shadow-lg border border-slate-700/50">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <FlaskConical className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">Modul & Praktikum Terbuka</p>
              <p className="text-xs text-slate-300 mt-1 max-w-xs leading-relaxed">
                Pelajari materi pembelajaran dan akses simulasi praktikum virtual di Ruang Baca.
              </p>
            </div>
            <Link
              href="/ruang-baca"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 hover:scale-105 active:scale-95 text-white text-xs font-bold transition-all w-full max-w-xs justify-center"
            >
              <span>Buka Ruang Baca</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Highlight Materi Asam Basa with Card Hover Motions */}
      <section className="py-16 bg-white/50 dark:bg-slate-900/50 backdrop-blur-xs border-y border-slate-200/60 dark:border-slate-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                Kurikulum Larutan Asam & Basa
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-xl">
                Silabus materi terstruktur mencakup konsep larutan, teori asam-basa modern, perhitungan pH, dan stoikiometri titrasi.
              </p>
            </div>

            <Link
              href="/ruang-baca"
              className="px-3.5 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 hover:scale-105 text-white text-xs font-bold transition-all flex items-center gap-1 shrink-0 self-start md:self-auto shadow-sm"
            >
              <span>Daftar Modul Lengkap</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                num: '01',
                title: 'Sifat Larutan Asam & Basa',
                desc: 'Menganalisis sifat makroskopis asam-basa, karakteristik rasa, sifat korosif, dan indikator lakmus.',
                slug: 'pendahuluan-asam-basa',
              },
              {
                num: '02',
                title: 'Teori Asam Basa Modern',
                desc: 'Komparasi teori asam-basa Arrhenius, transfer proton Brønsted-Lowry, dan pasangan elektron Lewis.',
                slug: 'teori-asam-basa',
              },
              {
                num: '03',
                title: 'Derajat Keasaman (pH)',
                desc: 'Formulasi matematis pH, pOH, tetapan ionisasi air (Kw), serta trayek indikator sintetis.',
                slug: 'indikator-dan-ph',
              },
              {
                num: '04',
                title: 'Titrasi Asam Basa',
                desc: 'Prinsip analisis volumetri, titik ekuivalen reaksi netralisasi, dan penentuan konsentrasi sampel.',
                slug: 'titrasi-asam-basa',
              },
            ].map((m) => (
              <motion.div
                key={m.slug}
                whileHover={{ y: -7, scale: 1.02 }}
                transition={{ duration: 0.2 }}
                className="h-full"
              >
                <Link
                  href={`/ruang-baca/${m.slug}`}
                  className="p-5 rounded-2xl bg-white/85 dark:bg-slate-900/85 backdrop-blur-md border border-slate-200/80 dark:border-slate-800 hover:border-emerald-500 hover:shadow-xl dark:hover:border-emerald-500 transition-all group flex flex-col justify-between h-full shadow-xs"
                >
                  <div>
                    <span className="text-lg font-black text-emerald-700 dark:text-emerald-400">{m.num}</span>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white mt-2 mb-1 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                      {m.title}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{m.desc}</p>
                  </div>
                  <span className="mt-4 text-xs font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Pelajari Modul <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Program Kelas Jenjang with Hover Motion Cards */}
      <section className="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 w-full">
        <div className="text-center max-w-2xl mx-auto space-y-1">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Program Pembelajaran Terbimbing
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Paket pendampingan belajar, asesmen formatif berkala, dan evaluasi hasil belajar siswa per jenjang pendidikan.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          <motion.div
            whileHover={{ y: -8, scale: 1.02 }}
            transition={{ duration: 0.2 }}
            className="p-6 rounded-2xl bg-white/85 dark:bg-slate-900/85 backdrop-blur-md border border-slate-200/80 dark:border-slate-800 hover:border-emerald-500/50 hover:shadow-xl transition-all flex flex-col justify-between h-full"
          >
            <div className="space-y-3">
              <span className="text-xs font-bold text-slate-500">Kelas X — Fase E</span>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Fondasi Kimia & Struktur Atom</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">Pengenalan ilmu kimia, struktur atom, periodisitas unsur, dan konfigurasi elektron.</p>
              <div className="text-xl font-black text-slate-900 dark:text-white pt-1">Rp 99.000 <span className="text-xs font-normal text-slate-500">/ semester</span></div>
            </div>
            <Link href="/program" className="mt-6 w-full py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-emerald-600 hover:text-white dark:hover:bg-emerald-600 text-slate-800 dark:text-slate-200 font-bold text-xs text-center transition-all flex items-center justify-center gap-1.5">
              <span>Detail Program</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </motion.div>

          <motion.div
            whileHover={{ y: -10, scale: 1.03 }}
            transition={{ duration: 0.2 }}
            className="p-6 rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-2 border-emerald-600 shadow-lg hover:shadow-2xl transition-all flex flex-col justify-between h-full relative"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">Kelas XI — Fase F</span>
                <span className="text-[10px] font-bold uppercase bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 px-2 py-0.5 rounded-md">
                  Rekomendasi
                </span>
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Larutan Asam Basa & Stoikiometri</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">Larutan asam-basa, titrasi analitik, larutan penyangga, hidrolisis, dan simulasi lab virtual.</p>
              <div className="text-xl font-black text-emerald-700 dark:text-emerald-400 pt-1">Rp 149.000 <span className="text-xs font-normal text-slate-500">/ semester</span></div>
            </div>
            <Link href="/program" className="mt-6 w-full py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs text-center transition-all shadow-sm flex items-center justify-center gap-1.5">
              <span>Detail Program</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </motion.div>

          <motion.div
            whileHover={{ y: -8, scale: 1.02 }}
            transition={{ duration: 0.2 }}
            className="p-6 rounded-2xl bg-white/85 dark:bg-slate-900/85 backdrop-blur-md border border-slate-200/80 dark:border-slate-800 hover:border-emerald-500/50 hover:shadow-xl transition-all flex flex-col justify-between h-full"
          >
            <div className="space-y-3">
              <span className="text-xs font-bold text-slate-500">Kelas XII & UTBK / SNBT</span>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Intensif UTBK & Ujian Akhir</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">Pendalaman soal-soal penalaran sains HOTS, elektrokimia, senyawa karbon, dan tryout berbasis CAT.</p>
              <div className="text-xl font-black text-slate-900 dark:text-white pt-1">Rp 199.000 <span className="text-xs font-normal text-slate-500">/ paket</span></div>
            </div>
            <Link href="/program" className="mt-6 w-full py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-emerald-600 hover:text-white dark:hover:bg-emerald-600 text-slate-800 dark:text-slate-200 font-bold text-xs text-center transition-all flex items-center justify-center gap-1.5">
              <span>Detail Program</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Rich Dark Footer */}
      <PublicFooter />
    </div>
  );
}
