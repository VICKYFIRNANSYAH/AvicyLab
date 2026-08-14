'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Lock,
  Mail,
  User,
  Hash,
  ArrowRight,
  AlertCircle
} from 'lucide-react';
import { useAuth } from '@/components/auth/AuthContext';
import PublicNavbar from '@/components/navbar/PublicNavbar';
import PublicFooter from '@/components/footer/PublicFooter';
import AvicyLogo from '@/components/brand/AvicyLogo';

export default function RegisterPage() {
  const { refreshUser } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [classCode, setClassCode] = useState('KIMIA11-MIPA1');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          password,
          role: 'STUDENT',
          classCode,
        }),
      });

      const data = await res.json();
      setLoading(false);

      if (res.ok && data.success) {
        await refreshUser();
        window.location.href = '/siswa/dashboard';
      } else {
        setError(data.error || 'Registrasi gagal.');
      }
    } catch {
      setError('Terjadi kesalahan jaringan.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-transparent text-slate-900 dark:text-slate-100 flex flex-col relative z-10 transition-colors">
      <PublicNavbar />

      <main className="flex-1 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="sm:mx-auto sm:w-full sm:max-w-md text-center flex flex-col items-center">
          <Link href="/" className="mb-4">
            <AvicyLogo size="lg" showSubtitle={false} />
          </Link>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Pendaftaran Siswa
          </h1>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 font-medium">
            Mulai petualangan belajar sains dan teknologi bersama AVICY
          </p>
        </div>

        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4 sm:px-0">
          <div className="bg-white/85 dark:bg-slate-900/85 backdrop-blur-md py-8 px-6 sm:px-10 shadow-xl rounded-3xl border border-slate-200/80 dark:border-slate-800">
            {error && (
              <div className="mb-4 p-3 rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 text-xs text-red-700 dark:text-red-300 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                  Nama Lengkap Siswa
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: Muhammad Vicky"
                    className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-slate-300/80 dark:border-slate-700 focus:border-emerald-600 outline-none bg-white/90 dark:bg-slate-800/90 text-slate-900 dark:text-white transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                  Alamat Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="siswa@domain.com"
                    className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-slate-300/80 dark:border-slate-700 focus:border-emerald-600 outline-none bg-white/90 dark:bg-slate-800/90 text-slate-900 dark:text-white transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                  Kata Sandi
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimal 6 karakter"
                    className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-slate-300/80 dark:border-slate-700 focus:border-emerald-600 outline-none bg-white/90 dark:bg-slate-800/90 text-slate-900 dark:text-white transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                  Kode Kelas dari Guru (Opsional)
                </label>
                <div className="relative">
                  <Hash className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    value={classCode}
                    onChange={(e) => setClassCode(e.target.value)}
                    placeholder="Contoh: KIMIA11-MIPA1"
                    className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-slate-300/80 dark:border-slate-700 focus:border-emerald-600 outline-none bg-white/90 dark:bg-slate-800/90 text-slate-900 dark:text-white transition-all"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm shadow-md shadow-emerald-700/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer hover:scale-105 active:scale-95"
              >
                {loading ? 'Mendaftarkan Akun...' : 'Daftar Sebagai Siswa'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 text-center">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Sudah memiliki akun?{' '}
                <Link href="/login" className="font-bold text-emerald-700 dark:text-emerald-400 hover:underline">
                  Masuk di sini
                </Link>
              </p>
            </div>
          </div>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
