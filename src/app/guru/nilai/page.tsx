'use client';

import React, { useEffect, useState } from 'react';
import {
  GraduationCap,
  Download,
  Search,
  CheckCircle2,
  XCircle,
  FileSpreadsheet,
  Users
} from 'lucide-react';
import DashboardSidebar from '@/components/sidebar/DashboardSidebar';

interface StudentGrade {
  id: string;
  name: string;
  email: string;
  avatar?: string | null;
  quizScores: Record<string, number | null>;
  quizzesTaken: number;
  totalQuizzes: number;
  averageScore: number;
  status: 'TUNTAS' | 'REMIDIAL';
}

interface QuizItem {
  id: string;
  title: string;
  passingScore: number;
  module: { title: string };
}

export default function TeacherGradebookPage() {
  const [students, setStudents] = useState<StudentGrade[]>([]);
  const [quizzes, setQuizzes] = useState<QuizItem[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/gradebook')
      .then((res) => res.json())
      .then((data) => {
        if (data.students) setStudents(data.students);
        if (data.quizzes) setQuizzes(data.quizzes);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filteredStudents = students.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-100 flex">
      <DashboardSidebar role="TEACHER" />

      <main className="flex-1 p-6 md:p-8 space-y-8 overflow-y-auto max-h-screen">
        {/* Header Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider block">
              Evaluasi Hasil Belajar
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Buku Nilai & Rekapitulasi Siswa
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Pantau capaian nilai kuis seluruh siswa dan unduh rekapitulasi nilai dalam format Microsoft Excel (.xlsx).
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="/api/gradebook/export"
              download
              className="px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition-all shadow-md shadow-emerald-700/20 flex items-center gap-2"
            >
              <FileSpreadsheet className="w-4 h-4" /> Unduh Excel (.xlsx)
            </a>
          </div>
        </div>

        {/* Filter & Search */}
        <div className="p-4 rounded-3xl bg-white border border-slate-200 shadow-sm flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
            <Users className="w-4 h-4 text-emerald-600" />
            <span>Total Siswa Terdaftar: {students.length} Orang</span>
          </div>

          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama siswa..."
              className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-200 focus:border-emerald-600 outline-none"
            />
          </div>
        </div>

        {/* Gradebook Table */}
        <div className="p-6 md:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider">
                  <th className="pb-3 pr-4">No</th>
                  <th className="pb-3 pr-4">Nama Siswa</th>
                  {quizzes.map((q, idx) => (
                    <th key={q.id} className="pb-3 pr-4 text-center">
                      Kuis {idx + 1}
                    </th>
                  ))}
                  <th className="pb-3 pr-4 text-center">Rata-Rata</th>
                  <th className="pb-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td colSpan={quizzes.length + 4} className="py-8 text-center text-slate-400 font-medium">
                      Memuat data buku nilai...
                    </td>
                  </tr>
                ) : filteredStudents.length > 0 ? (
                  filteredStudents.map((s, idx) => (
                    <tr key={s.id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-3.5 pr-4 text-slate-400 font-bold">{idx + 1}</td>
                      <td className="py-3.5 pr-4 font-bold text-slate-900">
                        <div className="flex items-center gap-2.5">
                          <img
                            src={s.avatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${s.name}`}
                            className="w-7 h-7 rounded-full bg-slate-100"
                          />
                          <div>
                            <span>{s.name}</span>
                            <span className="block text-[10px] text-slate-400 font-normal">{s.email}</span>
                          </div>
                        </div>
                      </td>

                      {quizzes.map((q) => {
                        const score = s.quizScores[q.id];
                        return (
                          <td key={q.id} className="py-3.5 pr-4 text-center">
                            {score !== null && score !== undefined ? (
                              <span
                                className={`px-2 py-1 rounded-md font-extrabold ${
                                  score >= q.passingScore
                                    ? 'bg-emerald-100 text-emerald-800'
                                    : 'bg-red-100 text-red-800'
                                }`}
                              >
                                {score}
                              </span>
                            ) : (
                              <span className="text-slate-300 font-bold">-</span>
                            )}
                          </td>
                        );
                      })}

                      <td className="py-3.5 pr-4 text-center font-black text-sm text-slate-900">
                        {s.averageScore}
                      </td>

                      <td className="py-3.5 text-right">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[10px] font-black inline-flex items-center gap-1 ${
                            s.status === 'TUNTAS'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {s.status === 'TUNTAS' ? (
                            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                          ) : (
                            <XCircle className="w-3 h-3 text-amber-600" />
                          )}
                          {s.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={quizzes.length + 4} className="py-8 text-center text-slate-400 font-medium">
                      Tidak ada siswa ditemukan.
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
