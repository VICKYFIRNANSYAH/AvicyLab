'use client';

import React from 'react';
import Link from 'next/link';
import AvicyLogo from '../brand/AvicyLogo';

export default function PublicFooter() {
  return (
    <footer className="mt-auto bg-slate-950 text-slate-400 py-12 border-t border-slate-800 text-xs relative z-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-4 gap-8 mb-8">
        <div className="space-y-3 md:col-span-2">
          <Link href="/">
            <AvicyLogo size="md" showSubtitle={false} />
          </Link>
          <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
            Avicy Education Ecosystem — Platform ekosistem edukasi dan pembelajaran teknologi terintegrasi dengan modul interaktif, laboratorium virtual, dan analitik capaian belajar.
          </p>
        </div>

        <div className="space-y-2">
          <p className="font-bold text-white uppercase tracking-wider text-[11px]">Navigasi Utama</p>
          <ul className="space-y-1.5 text-slate-400">
            <li><Link href="/" className="hover:text-emerald-400 transition-colors">Home</Link></li>
            <li><Link href="/program" className="hover:text-emerald-400 transition-colors">Program Kelas</Link></li>
            <li><Link href="/ruang-baca" className="hover:text-emerald-400 transition-colors">Ruang Baca Modul</Link></li>
            <li><Link href="/blog" className="hover:text-emerald-400 transition-colors">Blog & Jurnal Edukasi</Link></li>
            <li><Link href="/contact" className="hover:text-emerald-400 transition-colors">Contact & Konsultasi</Link></li>
          </ul>
        </div>

        <div className="space-y-2">
          <p className="font-bold text-white uppercase tracking-wider text-[11px]">Portal Masuk</p>
          <ul className="space-y-1.5 text-slate-400">
            <li><Link href="/login" className="hover:text-emerald-400 transition-colors">Masuk Akun</Link></li>
            <li><Link href="/register" className="hover:text-emerald-400 transition-colors">Pendaftaran Siswa</Link></li>
          </ul>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px]">
        <p>© {new Date().getFullYear()} AVICY Education. Seluruh hak cipta dilindungi.</p>
        <p className="text-slate-500">Mendukung pembelajaran sains dan teknologi interaktif modern.</p>
      </div>
    </footer>
  );
}
