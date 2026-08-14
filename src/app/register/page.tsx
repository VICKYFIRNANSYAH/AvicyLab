'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Lock,
  Mail,
  User,
  Hash,
  ArrowRight,
  ArrowLeft,
  AlertCircle,
  Sun,
  Moon,
  LogIn
} from 'lucide-react';
import { useAuth } from '@/components/auth/AuthContext';
import { useTheme } from '@/components/theme/ThemeContext';
import { supabase } from '@/lib/supabase';
import AvicyLogo from '@/components/brand/AvicyLogo';

export default function RegisterPage() {
  const { refreshUser } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [classCode, setClassCode] = useState('KIMIA11-MIPA1');
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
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

  const handleGoogleRegister = async () => {
    try {
      setError(null);
      setGoogleLoading(true);
      const redirectUrl = `${window.location.origin}/api/auth/callback`;
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: redirectUrl,
          queryParams: {
            access_type: 'offline',
            prompt: 'consent',
          },
        },
      });

      if (error) {
        setError(error.message);
        setGoogleLoading(false);
      }
    } catch (err: any) {
      setError(err?.message || 'Gagal memulai pendaftaran Google');
      setGoogleLoading(false);
    }
  };

  return (
    <div className="h-screen w-screen overflow-hidden bg-transparent text-slate-900 dark:text-slate-100 flex flex-col justify-between p-4 sm:p-6 relative z-10 transition-colors">
      {/* Top Header Bar with Back Button */}
      <div className="max-w-5xl w-full mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Back to Home Button */}
          <Link
            href="/"
            className="px-3 py-1.5 rounded-xl bg-white/80 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-700/80 border border-slate-200/80 dark:border-slate-700/80 text-slate-700 dark:text-slate-200 text-xs font-bold transition-all flex items-center gap-1.5 shadow-xs group"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
            <span className="hidden sm:inline">Kembali ke Beranda</span>
            <span className="sm:hidden">Kembali</span>
          </Link>

          <Link href="/">
            <AvicyLogo size="sm" showSubtitle={false} />
          </Link>
        </div>

        <div className="flex items-center gap-2">
          {/* Theme Switcher */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle Dark/Light Mode"
            className="w-8 h-8 rounded-xl flex items-center justify-center bg-white/80 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="w-3.5 h-3.5 text-amber-400" />
            ) : (
              <Moon className="w-3.5 h-3.5 text-slate-700" />
            )}
          </button>

          <Link
            href="/login"
            className="px-3.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-emerald-600 hover:text-white dark:hover:bg-emerald-600 text-slate-800 dark:text-slate-200 text-xs font-bold transition-all flex items-center gap-1"
          >
            <LogIn className="w-3 h-3 text-emerald-500" />
            <span>Masuk</span>
          </Link>
        </div>
      </div>

      {/* Center Compact Register Card */}
      <div className="w-full max-w-md mx-auto my-auto">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-white/85 dark:bg-slate-900/85 backdrop-blur-md py-5 px-6 sm:px-8 shadow-2xl rounded-3xl border border-slate-200/80 dark:border-slate-800"
        >
          <div className="text-center mb-3">
            <h1 className="text-xl font-black text-slate-900 dark:text-white tracking-tight">
              Pendaftaran Siswa
            </h1>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              Bergabung ke platform edukasi sains AvicyLab
            </p>
          </div>

          {error && (
            <div className="mb-2.5 p-2.5 rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 text-[11px] text-red-700 dark:text-red-300 flex items-center gap-2">
              <AlertCircle className="w-3.5 h-3.5 text-red-600 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Google OAuth Register Button */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleGoogleRegister}
            disabled={googleLoading}
            className="w-full py-2 px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700/80 text-slate-800 dark:text-slate-200 font-bold text-xs shadow-xs transition-all flex items-center justify-center gap-2 mb-2.5 cursor-pointer disabled:opacity-60"
          >
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span>{googleLoading ? 'Menghubungkan...' : 'Daftar Cepat dengan Google'}</span>
          </motion.button>

          {/* Divider */}
          <div className="relative flex py-0.5 items-center mb-2.5">
            <div className="flex-grow border-t border-slate-200 dark:border-slate-700"></div>
            <span className="shrink-0 mx-2.5 text-[9px] uppercase font-bold text-slate-400">
              atau formulir
            </span>
            <div className="flex-grow border-t border-slate-200 dark:border-slate-700"></div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-2.5 text-xs">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[10px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                  Nama Siswa
                </label>
                <div className="relative">
                  <User className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nama lengkap"
                    className="w-full pl-8 pr-2.5 py-1.5 text-xs rounded-xl border border-slate-300/80 dark:border-slate-700 focus:border-emerald-600 outline-none bg-white/90 dark:bg-slate-800/90 text-slate-900 dark:text-white transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                  Kode Kelas
                </label>
                <div className="relative">
                  <Hash className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                  <input
                    type="text"
                    value={classCode}
                    onChange={(e) => setClassCode(e.target.value)}
                    placeholder="KIMIA11-MIPA1"
                    className="w-full pl-8 pr-2.5 py-1.5 text-xs rounded-xl border border-slate-300/80 dark:border-slate-700 focus:border-emerald-600 outline-none bg-white/90 dark:bg-slate-800/90 text-slate-900 dark:text-white transition-all"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                Alamat Email
              </label>
              <div className="relative">
                <Mail className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="siswa@domain.com"
                  className="w-full pl-8 pr-2.5 py-1.5 text-xs rounded-xl border border-slate-300/80 dark:border-slate-700 focus:border-emerald-600 outline-none bg-white/90 dark:bg-slate-800/90 text-slate-900 dark:text-white transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                Kata Sandi
              </label>
              <div className="relative">
                <Lock className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimal 6 karakter"
                  className="w-full pl-8 pr-2.5 py-1.5 text-xs rounded-xl border border-slate-300/80 dark:border-slate-700 focus:border-emerald-600 outline-none bg-white/90 dark:bg-slate-800/90 text-slate-900 dark:text-white transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs shadow-md shadow-emerald-700/20 transition-all flex items-center justify-center gap-1.5 disabled:opacity-50 cursor-pointer hover:scale-102 active:scale-98 mt-1"
            >
              {loading ? 'Mendaftarkan...' : 'Daftar Sekarang'}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>

          <div className="mt-3.5 pt-2.5 border-t border-slate-100 dark:border-slate-800 text-center">
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Sudah memiliki akun?{' '}
              <Link href="/login" className="font-bold text-emerald-700 dark:text-emerald-400 hover:underline">
                Masuk di sini
              </Link>
            </p>
          </div>
        </motion.div>
      </div>

      {/* Bottom Minimal Footer Bar */}
      <div className="text-center text-[11px] text-slate-500 dark:text-slate-400 py-1">
        © {new Date().getFullYear()} AvicyLab Education Ecosystem. Seluruh hak cipta dilindungi.
      </div>
    </div>
  );
}
