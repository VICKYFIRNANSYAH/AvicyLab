'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export interface UserSession {
  id: string;
  name: string;
  email: string;
  role: 'ADMIN' | 'TEACHER' | 'STUDENT';
  avatar?: string | null;
}

interface AuthContextType {
  user: UserSession | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string; role?: string }>;
  quickLogin: (role: 'ADMIN' | 'TEACHER' | 'STUDENT') => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserSession | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const refreshUser = async () => {
    try {
      const res = await fetch('/api/auth/me');
      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
      } else {
        setUser(null);
      }
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshUser();
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (res.ok && data.success) {
        setUser(data.user);
        return { success: true, role: data.user.role };
      } else {
        return { success: false, error: data.error || 'Login gagal.' };
      }
    } catch (err) {
      return { success: false, error: 'Terjadi kesalahan jaringan.' };
    }
  };

  const quickLogin = async (role: 'ADMIN' | 'TEACHER' | 'STUDENT') => {
    const credentials = {
      ADMIN: { email: 'admin@avicylab.com', password: 'REDACTED' },
      TEACHER: { email: 'guru@avicylab.com', password: 'REDACTED' },
      STUDENT: { email: 'siswa@avicylab.com', password: 'REDACTED' },
    };

    const cred = credentials[role];
    const res = await login(cred.email, cred.password);
    if (res.success) {
      if (role === 'ADMIN') router.push('/admin/dashboard');
      else if (role === 'TEACHER') router.push('/guru/dashboard');
      else router.push('/siswa/dashboard');
    }
  };

  const logout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      setUser(null);
      window.location.href = '/login';
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, quickLogin, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
