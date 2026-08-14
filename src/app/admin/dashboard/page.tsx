'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ShieldAlert,
  Users,
  Rss,
  History,
  Activity,
  Server,
  Database,
  Cpu,
  CheckCircle2,
  BookOpen,
  HelpCircle,
  FileCheck2
} from 'lucide-react';
import DashboardSidebar from '@/components/sidebar/DashboardSidebar';

export default function AdminDashboardPage() {
  const [data, setData] = useState<{
    stats: {
      totalUsers: number;
      totalStudents: number;
      totalTeachers: number;
      totalModules: number;
      totalQuizzes: number;
      totalArticles: number;
      draftArticles: number;
      totalAttempts: number;
      serverStatus: string;
      dbEngine: string;
      cronStatus: string;
    };
    recentLogs: Array<{
      id: string;
      action: string;
      description: string;
      createdAt: string;
      user?: { name: string; role: string };
    }>;
  } | null>(null);

  useEffect(() => {
    fetch('/api/admin/stats')
      .then((res) => res.json())
      .then((resData) => setData(resData))
      .catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 flex">
      <DashboardSidebar role="ADMIN" />

      <main className="flex-1 p-6 md:p-8 space-y-8 overflow-y-auto max-h-screen">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider block">
              Super Admin Panel
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Dashboard Sistem & Infrastruktur
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Pantau kondisi server, aktivitas pengguna, dan konfigurasi background scheduler.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3.5 py-1.5 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
              Sistem Aktif & Normal
            </span>
          </div>
        </div>

        {/* Server & Infrastructure Health Metrics */}
        <div className="grid sm:grid-cols-3 gap-5">
          <div className="p-6 rounded-3xl bg-slate-900 text-white shadow-xl flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
              <Server className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-bold uppercase">Status Server</p>
              <p className="text-lg font-black text-emerald-400">ONLINE (Vercel Ready)</p>
              <p className="text-[10px] text-slate-400 mt-0.5">Next.js App Router (Node 24 / Edge)</p>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-slate-900 text-white shadow-xl flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
              <Database className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-bold uppercase">Database Engine</p>
              <p className="text-lg font-black text-white">Prisma ORM Client</p>
              <p className="text-[10px] text-slate-400 mt-0.5">PostgreSQL / SQLite Storage</p>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-slate-900 text-white shadow-xl flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
              <Rss className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-bold uppercase">Auto-Ingest Cron</p>
              <p className="text-lg font-black text-white">SCHEDULED</p>
              <p className="text-[10px] text-slate-400 mt-0.5">Endpoint: /api/cron/ingest-articles</p>
            </div>
          </div>
        </div>

        {/* System Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-1">
            <span className="text-xs text-slate-500 font-bold block">Total Pengguna Terdaftar</span>
            <span className="text-2xl font-black text-slate-900">{data?.stats.totalUsers || 0} Akun</span>
            <span className="text-[10px] text-slate-400 block">
              {data?.stats.totalStudents || 0} Siswa • {data?.stats.totalTeachers || 0} Guru
            </span>
          </div>

          <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-1">
            <span className="text-xs text-slate-500 font-bold block">Modul Pembelajaran</span>
            <span className="text-2xl font-black text-slate-900">{data?.stats.totalModules || 4} Modul</span>
            <span className="text-[10px] text-slate-400 block">{data?.stats.totalQuizzes || 4} Kuis Interaktif</span>
          </div>

          <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-1">
            <span className="text-xs text-slate-500 font-bold block">Total Pengerjaan Kuis</span>
            <span className="text-2xl font-black text-emerald-700">{data?.stats.totalAttempts || 0} Selesai</span>
            <span className="text-[10px] text-slate-400 block">Tercatat di Gradebook</span>
          </div>

          <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-1">
            <span className="text-xs text-slate-500 font-bold block">Total Artikel Terkelola</span>
            <span className="text-2xl font-black text-slate-900">{data?.stats.totalArticles || 0} Artikel</span>
            <span className="text-[10px] text-amber-600 font-bold block">
              {data?.stats.draftArticles || 0} Menunggu Kurasi
            </span>
          </div>
        </div>

        {/* Recent Activity Log Snapshot */}
        <div className="p-6 md:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <History className="w-5 h-5 text-emerald-600" />
                Log Aktivitas Terbaru (Audit Trail)
              </h2>
              <p className="text-xs text-slate-500">Catatan autentikasi dan manipulasi data sistem.</p>
            </div>
            <Link href="/admin/logs" className="text-xs font-bold text-emerald-700 hover:underline">
              Lihat Log Lengkap
            </Link>
          </div>

          <div className="space-y-3">
            {data?.recentLogs && data.recentLogs.length > 0 ? (
              data.recentLogs.map((log) => (
                <div
                  key={log.id}
                  className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-4 text-xs"
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded-md font-mono font-bold bg-slate-200 text-slate-700 text-[10px]">
                        {log.action}
                      </span>
                      <span className="font-bold text-slate-800">{log.description}</span>
                    </div>
                    {log.user && (
                      <p className="text-[10px] text-slate-500">
                        Oleh: {log.user.name} ({log.user.role})
                      </p>
                    )}
                  </div>
                  <span className="text-[10px] text-slate-400 shrink-0">
                    {new Date(log.createdAt).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-xs text-slate-400 py-4 text-center">Belum ada catatan aktivitas.</p>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
