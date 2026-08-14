'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import confetti from 'canvas-confetti';
import {
  HelpCircle,
  Timer,
  CheckCircle,
  XCircle,
  Award,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Sparkles,
  BookOpen
} from 'lucide-react';

interface QuestionItem {
  id: string;
  questionText: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
}

interface EvaluatedQuestion extends QuestionItem {
  studentAnswer: string | null;
  correctAnswer: string;
  isCorrect: boolean;
  explanation: string | null;
}

interface QuizData {
  id: string;
  title: string;
  description?: string | null;
  durationMinutes: number;
  passingScore: number;
  module: {
    title: string;
    slug: string;
  };
  questions: QuestionItem[];
}

interface SubmitResult {
  score: number;
  correctCount: number;
  totalQuestions: number;
  passed: boolean;
  passingScore: number;
  results: EvaluatedQuestion[];
}

export default function QuizPlayer({ quiz }: { quiz: QuizData }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [timeLeft, setTimeLeft] = useState(quiz.durationMinutes * 60);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SubmitResult | null>(null);

  // Timer countdown
  useEffect(() => {
    if (submitted) return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [submitted]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleSelectOption = (questionId: string, optionKey: string) => {
    if (submitted) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: optionKey,
    }));
  };

  const handleSubmit = async () => {
    if (submitted || loading) return;
    setLoading(true);

    try {
      const res = await fetch(`/api/quizzes/${quiz.id}/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answers: selectedAnswers }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setResult(data);
        setSubmitted(true);
        if (data.passed) {
          confetti({
            particleCount: 120,
            spread: 70,
            origin: { y: 0.6 },
          });
        }
      } else {
        alert(data.error || 'Gagal mengirim jawaban.');
      }
    } catch (err) {
      alert('Terjadi kesalahan jaringan.');
    } finally {
      setLoading(false);
    }
  };

  const currentQ = quiz.questions[currentIdx];
  const answeredCount = Object.keys(selectedAnswers).length;
  const progressPercent = Math.round((answeredCount / (quiz.questions.length || 1)) * 100);

  // RESULTS SCREEN
  if (submitted && result) {
    return (
      <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
        {/* Score Summary Card */}
        <div className={`p-8 rounded-3xl text-white shadow-xl text-center relative overflow-hidden ${
          result.passed ? 'bg-gradient-to-tr from-emerald-800 to-emerald-600' : 'bg-gradient-to-tr from-amber-700 to-amber-500'
        }`}>
          <div className="relative z-10 space-y-3">
            <div className="w-20 h-20 rounded-full mx-auto bg-white/20 backdrop-blur-md flex items-center justify-center border-2 border-white/40 shadow-inner">
              <Award className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-3xl font-black tracking-tight">
              {result.passed ? 'Selamat! Anda Lulus Kuis' : 'Belum Memenuhi Passing Grade'}
            </h2>
            <p className="text-white/90 text-sm max-w-md mx-auto">
              {result.passed
                ? 'Pemahaman Anda pada modul ini sangat baik. Hasil ini otomatis tercatat di Rapor Belajar Anda.'
                : `Nilai standar kelulusan adalah ${result.passingScore}. Silakan pelajari kembali modul materi dan coba lagi.`}
            </p>

            <div className="inline-flex items-center gap-6 bg-white/10 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/20 mt-4">
              <div>
                <span className="text-xs text-emerald-200 block uppercase font-bold">Skor Anda</span>
                <span className="text-4xl font-black">{result.score}</span>
              </div>
              <div className="h-8 w-px bg-white/30" />
              <div>
                <span className="text-xs text-emerald-200 block uppercase font-bold">Jawaban Benar</span>
                <span className="text-4xl font-black">{result.correctCount} / {result.totalQuestions}</span>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
              <Link
                href={`/siswa/modul/${quiz.module.slug}`}
                className="px-5 py-2.5 rounded-xl bg-white text-slate-800 text-xs font-bold hover:bg-slate-100 transition-colors shadow-sm flex items-center gap-2"
              >
                <BookOpen className="w-4 h-4 text-emerald-600" /> Baca Ulang Modul
              </Link>
              <Link
                href="/siswa/rapor"
                className="px-5 py-2.5 rounded-xl bg-emerald-950/50 text-white text-xs font-bold hover:bg-emerald-950 transition-colors shadow-sm flex items-center gap-2"
              >
                <Award className="w-4 h-4" /> Lihat Rapor Saya
              </Link>
            </div>
          </div>
        </div>

        {/* Detailed Question Review */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-emerald-600" />
            Pembahasan Jawaban Soal
          </h3>

          <div className="space-y-4">
            {result.results.map((q, idx) => (
              <div
                key={q.id}
                className={`p-6 rounded-2xl bg-white border transition-all ${
                  q.isCorrect ? 'border-emerald-200 shadow-xs' : 'border-red-200 bg-red-50/20 shadow-xs'
                }`}
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex items-center gap-2.5">
                    <span className={`w-7 h-7 rounded-lg text-xs font-black flex items-center justify-center ${
                      q.isCorrect ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {idx + 1}
                    </span>
                    <h4 className="text-sm font-bold text-slate-800">{q.questionText}</h4>
                  </div>
                  {q.isCorrect ? (
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 flex items-center gap-1 shrink-0">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-600" /> Benar (+100)
                    </span>
                  ) : (
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-red-100 text-red-800 flex items-center gap-1 shrink-0">
                      <XCircle className="w-3.5 h-3.5 text-red-600" /> Salah
                    </span>
                  )}
                </div>

                {/* Option grid */}
                <div className="grid sm:grid-cols-2 gap-2 my-3 text-xs">
                  {(['A', 'B', 'C', 'D'] as const).map((optKey) => {
                    const text = q[`option${optKey}` as keyof QuestionItem];
                    const isStudentPick = q.studentAnswer === optKey;
                    const isCorrectOpt = q.correctAnswer === optKey;

                    let style = 'bg-slate-50 border-slate-200 text-slate-700';
                    if (isCorrectOpt) style = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-bold';
                    else if (isStudentPick && !isCorrectOpt) style = 'bg-red-50 border-red-400 text-red-800 line-through';

                    return (
                      <div key={optKey} className={`p-3 rounded-xl border flex items-center gap-2 ${style}`}>
                        <span className="w-5 h-5 rounded-md bg-white border border-slate-300 flex items-center justify-center font-bold text-[10px] shrink-0">
                          {optKey}
                        </span>
                        <span>{text}</span>
                      </div>
                    );
                  })}
                </div>

                {/* Explanation Box */}
                {q.explanation && (
                  <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200 text-xs text-emerald-950 mt-3">
                    <span className="font-bold block mb-0.5 flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-emerald-700" /> Pembahasan:
                    </span>
                    {q.explanation}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ACTIVE QUIZ INTERFACE
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Quiz Header Bar */}
      <div className="p-5 rounded-2xl bg-white border border-emerald-100 shadow-sm flex items-center justify-between">
        <div>
          <span className="text-xs font-extrabold text-emerald-700 uppercase tracking-wider block">
            {quiz.module.title}
          </span>
          <h2 className="text-lg font-bold text-slate-800">{quiz.title}</h2>
        </div>

        {/* Timer */}
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 text-white font-mono font-bold text-sm shadow-inner">
          <Timer className="w-4 h-4 text-emerald-400 animate-pulse" />
          <span>{formatTime(timeLeft)}</span>
        </div>
      </div>

      {/* Progress Line */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs font-bold text-slate-500">
          <span>Soal {currentIdx + 1} dari {quiz.questions.length}</span>
          <span className="text-emerald-700">{answeredCount} Terjawab ({progressPercent}%)</span>
        </div>
        <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 transition-all duration-300"
            style={{ width: `${((currentIdx + 1) / (quiz.questions.length || 1)) * 100}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      {currentQ && (
        <div className="p-6 md:p-8 rounded-3xl bg-white border border-emerald-100 shadow-lg space-y-6">
          <div className="flex items-start gap-4">
            <span className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-800 font-black flex items-center justify-center text-sm shrink-0">
              {currentIdx + 1}
            </span>
            <p className="text-base font-bold text-slate-800 leading-relaxed pt-1.5">
              {currentQ.questionText}
            </p>
          </div>

          {/* Options */}
          <div className="space-y-3 pt-2">
            {(['A', 'B', 'C', 'D'] as const).map((optKey) => {
              const text = currentQ[`option${optKey}` as keyof QuestionItem];
              const isSelected = selectedAnswers[currentQ.id] === optKey;

              return (
                <button
                  key={optKey}
                  onClick={() => handleSelectOption(currentQ.id, optKey)}
                  className={`w-full p-4 rounded-2xl border text-left transition-all flex items-center gap-3.5 group ${
                    isSelected
                      ? 'border-emerald-600 bg-emerald-50/80 text-emerald-950 shadow-sm font-semibold'
                      : 'border-slate-200 hover:border-emerald-300 hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <span className={`w-8 h-8 rounded-xl font-bold flex items-center justify-center text-xs transition-colors shrink-0 ${
                    isSelected
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 group-hover:bg-emerald-100 group-hover:text-emerald-800'
                  }`}>
                    {optKey}
                  </span>
                  <span className="text-sm leading-relaxed">{text}</span>
                </button>
              );
            })}
          </div>

          {/* Bottom Nav Controls */}
          <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
            <button
              onClick={() => setCurrentIdx((prev) => Math.max(0, prev - 1))}
              disabled={currentIdx === 0}
              className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none transition-colors flex items-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Sebelumnya
            </button>

            {currentIdx < quiz.questions.length - 1 ? (
              <button
                onClick={() => setCurrentIdx((prev) => Math.min(quiz.questions.length - 1, prev + 1))}
                className="px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition-all shadow-md shadow-emerald-700/20 flex items-center gap-1.5"
              >
                Selanjutnya <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="px-6 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-black transition-all shadow-lg shadow-emerald-800/30 flex items-center gap-2"
              >
                {loading ? 'Memeriksa Nilai...' : 'Kumpulkan Jawaban'}
                <CheckCircle className="w-4 h-4 text-emerald-300" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
