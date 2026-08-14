'use client';

import React, { useEffect, useState } from 'react';
import { History, Search, ShieldCheck, User, Calendar, Activity } from 'lucide-react';
import DashboardSidebar from '@/components/sidebar/DashboardSidebar';

interface LogItem {
  id: string;
  action: string;
  description: string;
  ipAddress?: string | null;
  createdAt: string;
  user?: { name: string; email: string; role: string; avatar?: string | null } | null;
}

export default function AdminLogsPage() {
  const [logs, setLogs] = useState<LogItem[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/logs')
      .then((res) => res.json())
      .then((data) => {
        if (data.logs) setLogs(data.logs);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filtered = logs.filter(
    (l) =>
      l.action.toLowerCase().includes(search.toLowerCase()) ||
      l.description.toLowerCase().includes(search.toLowerCase()) ||
      (l.user && l.user.name.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-slate-100 flex">
      <DashboardSidebar role="ADMIN" />

      <main className="flex-1 p-6 md:p-8 space-y-8 overflow-y-auto max-h-screen">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider block">
              Audit Trail & Keamanan
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Log Aktivitas Pengguna & Sistem
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Catatan riwayat autentikasi login, pembuatan materi, kurasi artikel, dan eksekusi cron.
            </p>
          </div>

          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari aktivitas atau nama..."
              className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-200 bg-white focus:border-emerald-600 outline-none"
            />
          </div>
        </div>

        {/* Logs Table */}
        <div className="p-6 md:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider">
                  <th className="pb-3 pr-4">Waktu (WIB)</th>
                  <th className="pb-3 pr-4">Tipe Aksi</th>
                  <th className="pb-3 pr-4">Deskripsi Aktivitas</th>
                  <th className="pb-3 pr-4">Pelaku (User)</th>
                  <th className="pb-3 text-right">IP Address</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-slate-400 font-medium">
                      Memuat log aktivitas...
                    </td>
                  </tr>
                ) : filtered.length > 0 ? (
                  filtered.map((log) => (
                    <tr key={log.id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-3.5 pr-4 text-slate-500 whitespace-nowrap">
                        <span className="flex items-center gap-1 font-mono">
                          <Calendar className="w-3.5 h-3.5 text-slate-400" />
                          {new Date(log.createdAt).toLocaleString('id-ID')}
                        </span>
                      </td>

                      <td className="py-3.5 pr-4">
                        <span className="px-2.5 py-1 rounded-md font-mono font-bold text-[10px] bg-slate-100 text-slate-700">
                          {log.action}
                        </span>
                      </td>

                      <td className="py-3.5 pr-4 font-medium text-slate-800">{log.description}</td>

                      <td className="py-3.5 pr-4">
                        {log.user ? (
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-900">{log.user.name}</span>
                            <span className="text-[10px] text-slate-400">({log.user.role})</span>
                          </div>
                        ) : (
                          <span className="text-emerald-700 font-bold">Sistem (Cron Job)</span>
                        )}
                      </td>

                      <td className="py-3.5 text-right font-mono text-slate-400 text-[11px]">
                        {log.ipAddress || '127.0.0.1'}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-slate-400 font-medium">
                      Tidak ada catatan aktivitas ditemukan.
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
