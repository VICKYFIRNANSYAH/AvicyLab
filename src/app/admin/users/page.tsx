'use client';

import React, { useEffect, useState } from 'react';
import {
  Users,
  Plus,
  Search,
  CheckCircle2,
  XCircle,
  KeyRound,
  Trash2,
  ShieldCheck,
  GraduationCap,
  Atom,
  X
} from 'lucide-react';
import DashboardSidebar from '@/components/sidebar/DashboardSidebar';

interface UserItem {
  id: string;
  name: string;
  email: string;
  role: 'ADMIN' | 'TEACHER' | 'STUDENT';
  avatar?: string | null;
  isActive: boolean;
  createdAt: string;
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<UserItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<'ALL' | 'ADMIN' | 'TEACHER' | 'STUDENT'>('ALL');
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: 'REDACTED',
    role: 'STUDENT',
  });

  const fetchUsers = () => {
    fetch('/api/admin/users')
      .then((res) => res.json())
      .then((data) => {
        if (data.users) setUsers(data.users);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleToggleStatus = async (id: string, currentStatus: boolean) => {
    try {
      const res = await fetch('/api/admin/users', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, isActive: !currentStatus }),
      });
      if (res.ok) fetchUsers();
      else alert('Gagal memperbarui status akun.');
    } catch {
      alert('Terjadi kesalahan jaringan.');
    }
  };

  const handleResetPassword = async (id: string, name: string) => {
    const newPass = prompt(`Masukkan password baru untuk ${name}:`, 'REDACTED');
    if (!newPass) return;

    try {
      const res = await fetch('/api/admin/users', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, newPassword: newPass }),
      });
      if (res.ok) alert(`Password ${name} berhasil diubah.`);
      else alert('Gagal reset password.');
    } catch {
      alert('Terjadi kesalahan jaringan.');
    }
  };

  const handleDeleteUser = async (id: string, name: string) => {
    if (!confirm(`Yakin ingin menghapus akun ${name}? Seluruh riwayatnya akan ikut terhapus.`)) return;

    try {
      const res = await fetch(`/api/admin/users?id=${id}`, { method: 'DELETE' });
      if (res.ok) fetchUsers();
      else alert('Gagal menghapus pengguna.');
    } catch {
      alert('Terjadi kesalahan jaringan.');
    }
  };

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/admin/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setShowAddModal(false);
        setFormData({ name: '', email: '', password: 'REDACTED', role: 'STUDENT' });
        fetchUsers();
      } else {
        alert('Gagal menambahkan pengguna.');
      }
    } catch {
      alert('Terjadi kesalahan jaringan.');
    }
  };

  const filtered = users.filter((u) => {
    const matchSearch =
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === 'ALL' || u.role === roleFilter;
    return matchSearch && matchRole;
  });

  return (
    <div className="min-h-screen bg-slate-100 flex">
      <DashboardSidebar role="ADMIN" />

      <main className="flex-1 p-6 md:p-8 space-y-8 overflow-y-auto max-h-screen">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider block">
              Manajemen Pengguna
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Daftar Akun Pengguna AvicyLab
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Kelola hak akses role Admin, Guru Pengajar, dan Siswa, reset kata sandi, serta kontrol status aktif.
            </p>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition-all shadow-md shadow-emerald-700/20 flex items-center gap-1.5 shrink-0 self-start md:self-auto"
          >
            <Plus className="w-4 h-4" /> Tambah Akun Baru
          </button>
        </div>

        {/* Filters */}
        <div className="p-4 rounded-3xl bg-white border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex bg-slate-100 p-1 rounded-2xl gap-1">
            {(['ALL', 'STUDENT', 'TEACHER', 'ADMIN'] as const).map((r) => (
              <button
                key={r}
                onClick={() => setRoleFilter(r)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  roleFilter === r
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {r === 'ALL' ? 'Semua' : r === 'STUDENT' ? 'Siswa' : r === 'TEACHER' ? 'Guru' : 'Admin'}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama atau email..."
              className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-200 focus:border-emerald-600 outline-none"
            />
          </div>
        </div>

        {/* Users Table */}
        <div className="p-6 md:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider">
                  <th className="pb-3 pr-4">Pengguna</th>
                  <th className="pb-3 pr-4">Peran (Role)</th>
                  <th className="pb-3 pr-4">Status Akun</th>
                  <th className="pb-3 pr-4">Tgl Terdaftar</th>
                  <th className="pb-3 text-right">Tindakan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3.5 pr-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={u.avatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${u.name}`}
                          className="w-8 h-8 rounded-full bg-slate-100"
                        />
                        <div>
                          <p className="font-bold text-slate-900">{u.name}</p>
                          <p className="text-[10px] text-slate-400">{u.email}</p>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 pr-4">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-black inline-flex items-center gap-1 ${
                          u.role === 'ADMIN'
                            ? 'bg-purple-100 text-purple-800'
                            : u.role === 'TEACHER'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-blue-100 text-blue-800'
                        }`}
                      >
                        {u.role === 'ADMIN' ? (
                          <ShieldCheck className="w-3 h-3 text-purple-600" />
                        ) : u.role === 'TEACHER' ? (
                          <GraduationCap className="w-3 h-3 text-emerald-600" />
                        ) : (
                          <Atom className="w-3 h-3 text-blue-600" />
                        )}
                        {u.role}
                      </span>
                    </td>

                    <td className="py-3.5 pr-4">
                      <button
                        onClick={() => handleToggleStatus(u.id, u.isActive)}
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold cursor-pointer transition-colors ${
                          u.isActive
                            ? 'bg-emerald-50 text-emerald-700 hover:bg-red-50 hover:text-red-700'
                            : 'bg-red-50 text-red-700 hover:bg-emerald-50 hover:text-emerald-700'
                        }`}
                      >
                        {u.isActive ? 'Aktif (Klik Blokir)' : 'Diblokir (Klik Aktifkan)'}
                      </button>
                    </td>

                    <td className="py-3.5 pr-4 text-slate-400">
                      {new Date(u.createdAt).toLocaleDateString('id-ID')}
                    </td>

                    <td className="py-3.5 text-right space-x-2">
                      <button
                        onClick={() => handleResetPassword(u.id, u.name)}
                        title="Reset Password"
                        className="p-1.5 rounded-lg text-slate-500 hover:text-emerald-700 hover:bg-emerald-50 transition-colors"
                      >
                        <KeyRound className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteUser(u.id, u.name)}
                        title="Hapus Akun"
                        className="p-1.5 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal Add User */}
        {showAddModal && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-md w-full p-6 md:p-8 space-y-6 shadow-2xl border border-slate-200">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="text-base font-bold text-slate-900">Tambah Akun Pengguna Baru</h3>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 font-bold"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleCreateUser} className="space-y-4 text-xs">
                <div>
                  <label className="font-bold text-slate-700 uppercase block mb-1">Nama Lengkap</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Contoh: Budi Santoso, S.Si"
                    className="w-full p-2.5 rounded-xl border border-slate-300 focus:border-emerald-600 outline-none"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 uppercase block mb-1">Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="user@domain.com"
                    className="w-full p-2.5 rounded-xl border border-slate-300 focus:border-emerald-600 outline-none"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 uppercase block mb-1">Password Awal</label>
                  <input
                    type="password"
                    required
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 focus:border-emerald-600 outline-none"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 uppercase block mb-1">Peran (Role)</label>
                  <select
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 focus:border-emerald-600 outline-none"
                  >
                    <option value="STUDENT">Siswa (Student)</option>
                    <option value="TEACHER">Guru (Teacher)</option>
                    <option value="ADMIN">Admin Sistem</option>
                  </select>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-bold"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold"
                  >
                    Simpan Akun
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
