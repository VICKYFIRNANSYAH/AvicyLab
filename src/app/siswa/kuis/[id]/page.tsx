'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import StudentNavbar from '@/components/navbar/StudentNavbar';
import QuizPlayer from '@/components/quiz/QuizPlayer';

export default function StudentQuizExecutionPage() {
  const params = useParams();
  const id = params?.id as string;
  const [quiz, setQuiz] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    fetch(`/api/quizzes/${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.quiz) setQuiz(data.quiz);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <StudentNavbar />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-6">
        <div className="flex items-center justify-between">
          <Link
            href="/siswa/modul"
            className="text-xs font-bold text-slate-500 hover:text-emerald-700 flex items-center gap-1.5 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Kembali ke Ruang Modul
          </Link>
        </div>

        {loading ? (
          <div className="p-12 text-center text-xs font-bold text-slate-400 animate-pulse">
            Memuat soal kuis interaktif...
          </div>
        ) : quiz ? (
          <QuizPlayer quiz={quiz} />
        ) : (
          <div className="p-12 text-center text-xs font-bold text-slate-500">
            Kuis tidak ditemukan.
          </div>
        )}
      </main>
    </div>
  );
}
