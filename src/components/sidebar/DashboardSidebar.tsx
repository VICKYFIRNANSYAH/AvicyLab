'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  FlaskConical,
  LayoutDashboard,
  Users,
  BookOpen,
  FileCheck2,
  GraduationCap,
  ShieldAlert,
  Rss,
  History,
  LogOut,
  Sparkles,
  ExternalLink,
  ChevronRight,
  RefreshCw
} from 'lucide-react';
import { useAuth } from '../auth/AuthContext';

interface NavLinkItem {
  href: string;
  label: string;
  icon: any;
  badge?: string;
}

interface Props {
  role: 'TEACHER' | 'ADMIN';
}

export default function DashboardSidebar({ role }: Props) {
  const pathname = usePathname();
  const { user, logout, quickLogin } = useAuth();
  const [pendingDrafts, setPendingDrafts] = useState<number>(0);

  useEffect(() => {
    if (role === 'TEACHER') {
      fetch('/api/articles?status=DRAFT')
        .then((res) => res.json())
        .then((data) => {
          if (data.pendingCount !== undefined) setPendingDrafts(data.pendingCount);
        })
        .catch(() => {});
    }
  }, [role, pathname]);

  const teacherLinks: NavLinkItem[] = [
    { href: '/guru/dashboard', label: 'Dashboard Guru', icon: LayoutDashboard },
    { href: '/guru/kelas', label: 'Manajemen Kelas & Siswa', icon: Users },
    { href: '/guru/modul', label: 'Manajemen Modul & Kuis', icon: BookOpen },
    {
      href: '/guru/kurasi',
      label: 'Kurasi Artikel',
      icon: FileCheck2,
      badge: pendingDrafts > 0 ? `${pendingDrafts} Baru` : undefined,
    },
    { href: '/guru/nilai', label: 'Buku Nilai (Gradebook)', icon: GraduationCap },
  ];

  const adminLinks: NavLinkItem[] = [
    { href: '/admin/dashboard', label: 'Dashboard Sistem', icon: LayoutDashboard },
    { href: '/admin/users', label: 'Manajemen Pengguna', icon: Users },
    { href: '/admin/rss', label: 'Konfigurasi RSS & Cron', icon: Rss },
    { href: '/admin/logs', label: 'Log Aktivitas', icon: History },
  ];

  const links = role === 'ADMIN' ? adminLinks : teacherLinks;

  return (
    <aside className="w-64 bg-slate-900 text-slate-200 min-h-screen flex flex-col justify-between border-r border-slate-800 shrink-0">
      {/* Brand Header */}
      <div>
        <div className="p-5 border-b border-slate-800/80">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-emerald-400 flex items-center justify-center text-white shadow-lg shadow-emerald-600/30 group-hover:scale-105 transition-transform">
              <FlaskConical className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-white tracking-tight text-lg">AvicyLab</span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 uppercase">
                  {role}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium">Platform LMS Kimia</p>
            </div>
          </Link>
        </div>

        {/* Navigation Links */}
        <nav className="p-3 space-y-1.5">
          <p className="px-3 py-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Menu Utama</p>
          {links.map((link) => {
            const Icon = link.icon;
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all group ${
                  active
                    ? 'bg-gradient-to-r from-emerald-700 to-emerald-600 text-white shadow-md shadow-emerald-900/30'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 transition-colors ${active ? 'text-white' : 'text-emerald-400 group-hover:text-emerald-300'}`} />
                  <span>{link.label}</span>
                </div>
                {link.badge && (
                  <span className="px-2 py-0.5 text-[10px] font-black bg-amber-500 text-slate-950 rounded-full animate-pulse">
                    {link.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Role Quick Switcher & User Footer */}
      <div className="p-3 border-t border-slate-800/80 bg-slate-950/40">
        {/* Quick Testing Switcher */}
        <div className="mb-3 p-2.5 rounded-xl bg-slate-800/50 border border-slate-700/50">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-emerald-400" /> Mode Role Cepat:
          </p>
          <div className="grid grid-cols-3 gap-1">
            <button
              onClick={() => quickLogin('STUDENT')}
              className="py-1 text-[10px] font-bold rounded bg-slate-700 hover:bg-emerald-700 text-slate-200 transition-colors"
            >
              Siswa
            </button>
            <button
              onClick={() => quickLogin('TEACHER')}
              className="py-1 text-[10px] font-bold rounded bg-slate-700 hover:bg-emerald-700 text-slate-200 transition-colors"
            >
              Guru
            </button>
            <button
              onClick={() => quickLogin('ADMIN')}
              className="py-1 text-[10px] font-bold rounded bg-slate-700 hover:bg-emerald-700 text-slate-200 transition-colors"
            >
              Admin
            </button>
          </div>
        </div>

        {/* User Card & Logout */}
        <div className="flex items-center justify-between p-2 rounded-xl bg-slate-800/40">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <img
              src={user?.avatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${user?.name || 'User'}`}
              alt={user?.name || 'User'}
              className="w-8 h-8 rounded-full ring-1 ring-emerald-400/40 object-cover bg-slate-800 shrink-0"
            />
            <div className="truncate">
              <p className="text-xs font-bold text-white truncate">{user?.name || 'Pengguna'}</p>
              <p className="text-[10px] text-emerald-400 truncate">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={() => logout()}
            title="Keluar"
            className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors shrink-0"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
