'use client';

import React, { useEffect, useState } from 'react';
import { Users, Hash, Plus, CheckCircle2, UserCheck } from 'lucide-react';
import DashboardSidebar from '@/components/sidebar/DashboardSidebar';

export default function TeacherKelasPage() {
  const [classes, setClasses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/classes')
      .then((res) => res.json())
      .then((data) => {
        if (data.classes) setClasses(data.classes);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 flex">
      <DashboardSidebar role="TEACHER" />

      <main className="flex-1 p-6 md:p-8 space-y-8 overflow-y-auto max-h-screen">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider block">
              Manajemen Rombel
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Daftar Kelas & Siswa Terbimbing
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Pantau siswa yang bergabung ke kelas Anda melalui Kode Kelas.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          {classes.map((cls) => (
            <div key={cls.id} className="p-6 md:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">{cls.name}</h2>
                  <p className="text-xs text-slate-500">Wali Kelas / Pengajar: {cls.teacher?.name}</p>
                </div>
                <div className="px-3.5 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold flex items-center gap-1.5 self-start sm:self-auto">
                  <Hash className="w-4 h-4 text-emerald-700" />
                  Kode Kelas: <span className="font-mono font-black">{cls.code}</span>
                </div>
              </div>

              {/* Student list */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Siswa Terdaftar ({cls.enrollments?.length || 0} Orang):
                </h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {cls.enrollments?.map((enr: any) => (
                    <div
                      key={enr.id}
                      className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-3"
                    >
                      <img
                        src={enr.student.avatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${enr.student.name}`}
                        className="w-9 h-9 rounded-full bg-white shadow-xs"
                      />
                      <div className="truncate">
                        <p className="text-xs font-bold text-slate-800 truncate">{enr.student.name}</p>
                        <p className="text-[10px] text-slate-400 truncate">{enr.student.email}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
