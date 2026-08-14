'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  FlaskConical,
  BookOpen,
  Newspaper,
  Award,
  LogOut,
  Menu,
  X,
  ChevronDown,
  Sparkles,
  TestTube2,
  Atom,
  GraduationCap
} from 'lucide-react';
import { useAuth } from '../auth/AuthContext';

export default function StudentNavbar() {
  const pathname = usePathname();
  const { user, logout, quickLogin } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [modulDropdownOpen, setModulDropdownOpen] = useState(false);

  const modules = [
    { title: '1. Pendahuluan Asam-Basa', slug: 'pendahuluan-asam-basa' },
    { title: '2. Teori Asam Basa (Arrhenius, Brønsted, Lewis)', slug: 'teori-asam-basa' },
    { title: '3. Indikator & Derajat Keasaman (pH)', slug: 'indikator-dan-ph' },
    { title: '4. Titrasi Asam Basa', slug: 'titrasi-asam-basa' },
  ];

  const navLinks = [
    { href: '/siswa/dashboard', label: 'Beranda', icon: Atom },
    { href: '/siswa/artikel', label: 'Jurnal Sains', icon: Newspaper },
    { href: '/siswa/lab', label: 'Laboratorium Mini', icon: TestTube2 },
    { href: '/siswa/rapor', label: 'Rapor & Nilai', icon: Award },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-emerald-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <div className="flex items-center gap-8">
            <Link href="/siswa/dashboard" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-700 to-emerald-500 flex items-center justify-center text-white shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-transform">
                <FlaskConical className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xl font-black bg-gradient-to-r from-emerald-800 to-emerald-600 bg-clip-text text-transparent tracking-tight">
                  AvicyLab
                </span>
                <span className="block text-[10px] font-semibold tracking-wider text-emerald-600 uppercase -mt-1">
                  E-Learning Kimia
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              <Link
                href="/siswa/dashboard"
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                  pathname === '/siswa/dashboard'
                    ? 'bg-emerald-50 text-emerald-800 font-semibold'
                    : 'text-slate-600 hover:text-emerald-700 hover:bg-slate-50'
                }`}
              >
                <Atom className="w-4 h-4 text-emerald-600" />
                Beranda
              </Link>

              {/* Modul Materi Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setModulDropdownOpen(!modulDropdownOpen)}
                  onBlur={() => setTimeout(() => setModulDropdownOpen(false), 200)}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                    pathname.startsWith('/siswa/modul')
                      ? 'bg-emerald-50 text-emerald-800 font-semibold'
                      : 'text-slate-600 hover:text-emerald-700 hover:bg-slate-50'
                  }`}
                >
                  <BookOpen className="w-4 h-4 text-emerald-600" />
                  Ruang Modul
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${modulDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {modulDropdownOpen && (
                  <div className="absolute left-0 mt-1 w-80 rounded-2xl bg-white border border-emerald-100 shadow-xl shadow-emerald-950/10 py-2 z-50 animate-in fade-in slide-in-from-top-2">
                    <div className="px-4 py-2 border-b border-slate-100 flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Topik Asam-Basa</span>
                      <Link href="/siswa/modul" className="text-xs text-emerald-600 hover:underline font-medium">Lihat Semua</Link>
                    </div>
                    {modules.map((m) => (
                      <Link
                        key={m.slug}
                        href={`/siswa/modul/${m.slug}`}
                        className="block px-4 py-2.5 text-xs font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-800 transition-colors"
                      >
                        {m.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {navLinks.slice(1).map((link) => {
                const Icon = link.icon;
                const active = pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                      active
                        ? 'bg-emerald-50 text-emerald-800 font-semibold'
                        : 'text-slate-600 hover:text-emerald-700 hover:bg-slate-50'
                    }`}
                  >
                    <Icon className="w-4 h-4 text-emerald-600" />
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* User Profile & Role Switcher */}
          <div className="hidden sm:flex items-center gap-3">
            {user ? (
              <div className="flex items-center gap-3 pl-3 border-l border-slate-200">
                <div className="text-right">
                  <p className="text-xs font-bold text-slate-800 leading-tight">{user.name}</p>
                  <span className="inline-block px-1.5 py-0.5 text-[10px] font-semibold bg-emerald-100 text-emerald-800 rounded">
                    Siswa Aktif
                  </span>
                </div>
                <img
                  src={user.avatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${user.name}`}
                  alt={user.name}
                  className="w-9 h-9 rounded-full ring-2 ring-emerald-500/30 object-cover bg-emerald-50"
                />
                <button
                  onClick={() => logout()}
                  title="Logout"
                  className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  href="/login"
                  className="px-4 py-2 text-sm font-semibold text-emerald-700 hover:bg-emerald-50 rounded-lg transition-colors"
                >
                  Masuk
                </Link>
                <Link
                  href="/register"
                  className="px-4 py-2 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg shadow-sm shadow-emerald-700/20 transition-all"
                >
                  Daftar Siswa
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 hover:text-emerald-700 hover:bg-slate-100"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6 text-emerald-700" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-emerald-100 bg-white px-4 pt-3 pb-6 space-y-2">
          <Link
            href="/siswa/dashboard"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-emerald-50"
          >
            <Atom className="w-4 h-4 text-emerald-600" />
            Beranda
          </Link>
          <Link
            href="/siswa/modul"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-emerald-50"
          >
            <BookOpen className="w-4 h-4 text-emerald-600" />
            Daftar Modul Asam Basa
          </Link>
          <Link
            href="/siswa/artikel"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-emerald-50"
          >
            <Newspaper className="w-4 h-4 text-emerald-600" />
            Jurnal Sains Kimia
          </Link>
          <Link
            href="/siswa/lab"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-emerald-50"
          >
            <TestTube2 className="w-4 h-4 text-emerald-600" />
            Laboratorium Mini
          </Link>
          <Link
            href="/siswa/rapor"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-emerald-50"
          >
            <Award className="w-4 h-4 text-emerald-600" />
            Rapor & Progres
          </Link>

          {user && (
            <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <img src={user.avatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${user.name}`} className="w-8 h-8 rounded-full" />
                <span className="text-xs font-bold text-slate-800">{user.name}</span>
              </div>
              <button
                onClick={() => logout()}
                className="text-xs font-bold text-red-600 hover:underline flex items-center gap-1"
              >
                <LogOut className="w-3.5 h-3.5" /> Keluar
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
