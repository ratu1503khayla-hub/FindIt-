import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Header } from '../components/Header';
import { BottomNav } from '../components/BottomNav';
import { 
  User as UserIcon, 
  Mail, 
  Phone, 
  ShieldCheck, 
  LogOut, 
  Edit3, 
  CheckCircle2, 
  FileText, 
  Clock, 
  Bookmark, 
  ChevronRight,
  Shield,
  Camera
} from 'lucide-react';

export const ProfileScreen: React.FC = () => {
  const { currentUser, items, logout, updateProfile, navigateTo, bookmarks } = useApp();

  const [showEditModal, setShowEditModal] = useState(false);
  const [editName, setEditName] = useState(currentUser?.name || '');
  const [editPhone, setEditPhone] = useState(currentUser?.phone || '');
  const [editAvatar, setEditAvatar] = useState(currentUser?.avatar || '');

  const myReports = items.filter((i) => i.userId === currentUser?.id || i.reporterName === currentUser?.name);
  const returnedCount = myReports.filter((i) => i.status === 'Sudah kembali').length + (currentUser?.returnedItemsCount || 0);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(editName, editPhone, editAvatar);
    setShowEditModal(false);
  };

  return (
    <div className="flex-1 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 flex flex-col min-h-0">
      <Header title="Profil Saya" showBack />

      <main className="flex-1 overflow-y-auto p-4 space-y-4 pb-20">
        {/* Profile Card Banner */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-5 border border-slate-200 dark:border-slate-700 shadow-xs flex flex-col items-center text-center relative">
          <button
            onClick={() => {
              setEditName(currentUser?.name || '');
              setEditPhone(currentUser?.phone || '');
              setEditAvatar(currentUser?.avatar || '');
              setShowEditModal(true);
            }}
            className="absolute top-4 right-4 p-2 text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/50 rounded-full hover:bg-blue-100 transition cursor-pointer"
            title="Edit Profil"
          >
            <Edit3 className="w-4 h-4" />
          </button>

          <div className="relative mb-3">
            <img
              src={
                currentUser?.avatar ||
                'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=250'
              }
              alt={currentUser?.name || 'User Avatar'}
              className="w-20 h-20 rounded-full object-cover ring-4 ring-blue-500/30 shadow-md"
            />
            {currentUser?.role === 'admin' && (
              <span className="absolute bottom-0 right-0 p-1 bg-amber-400 text-slate-900 rounded-full shadow-md" title="Admin">
                <Shield className="w-4 h-4" />
              </span>
            )}
          </div>

          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
            {currentUser?.name || 'Pengguna Lost & Found'}
          </h2>

          <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5">
            <Mail className="w-3.5 h-3.5 text-slate-400" />
            <span>{currentUser?.email || 'email@contoh.com'}</span>
          </p>

          <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5">
            <Phone className="w-3.5 h-3.5 text-emerald-500" />
            <span>{currentUser?.phone || '6281234567890'}</span>
          </p>

          {/* Role Badge */}
          <div className="mt-3">
            <span
              className={`text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider ${
                currentUser?.role === 'admin'
                  ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-300'
                  : 'bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300 border border-blue-300'
              }`}
            >
              {currentUser?.role === 'admin' ? 'AKUN ADMIN' : 'ANGGOTA TERVERIFIKASI'}
            </span>
          </div>
        </div>

        {/* User Statistics Row */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white dark:bg-slate-800 p-4 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xs flex items-center gap-3">
            <div className="p-3 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 rounded-2xl">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xl font-extrabold text-slate-900 dark:text-white">{returnedCount}</span>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium leading-tight">Barang Dikembalikan</p>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 p-4 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xs flex items-center gap-3">
            <div className="p-3 bg-blue-100 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 rounded-2xl">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xl font-extrabold text-slate-900 dark:text-white">{myReports.length}</span>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium leading-tight">Total Laporan Saya</p>
            </div>
          </div>
        </div>

        {/* Navigation Menu Links */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xs overflow-hidden divide-y divide-slate-100 dark:divide-slate-700">
          <button
            onClick={() => navigateTo('history')}
            className="w-full p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-700/50 transition cursor-pointer text-left"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 rounded-xl">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-slate-900 dark:text-white">Riwayat Laporan Saya</h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Kelola status laporan yang telah Anda buat</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </button>

          <button
            onClick={() => navigateTo('search')}
            className="w-full p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-700/50 transition cursor-pointer text-left"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 rounded-xl">
                <Bookmark className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-slate-900 dark:text-white">Laporan Disimpan ({bookmarks.length})</h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Lihat barang favorit yang Anda tandai</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </button>

          {currentUser?.role === 'admin' && (
            <button
              onClick={() => navigateTo('admin')}
              className="w-full p-4 flex items-center justify-between bg-amber-50/50 dark:bg-amber-950/20 hover:bg-amber-100/50 transition cursor-pointer text-left"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-amber-500 text-white rounded-xl">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-amber-900 dark:text-amber-300">Panel Admin Sistem</h3>
                  <p className="text-[11px] text-amber-700 dark:text-amber-400">Moderasi laporan & verifikasi pengguna</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-amber-600" />
            </button>
          )}
        </div>

        {/* Logout Button */}
        <button
          onClick={logout}
          className="w-full py-3.5 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 hover:bg-rose-100 text-rose-700 dark:text-rose-300 font-bold rounded-2xl text-xs flex items-center justify-center gap-2 transition cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Keluar dari Akun (Logout)</span>
        </button>
      </main>

      {/* Edit Profile Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 w-full max-w-sm shadow-2xl border border-slate-200 dark:border-slate-700">
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-3">Edit Profil Anda</h3>

            <form onSubmit={handleSaveProfile} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Nama Lengkap</label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Nomor WhatsApp</label>
                <input
                  type="text"
                  value={editPhone}
                  onChange={(e) => setEditPhone(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">URL Foto Profil (Avatar)</label>
                <input
                  type="text"
                  value={editAvatar}
                  onChange={(e) => setEditAvatar(e.target.value)}
                  placeholder="https://..."
                  className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowEditModal(false)}
                  className="flex-1 py-2.5 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-semibold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-blue-600 text-white rounded-xl text-xs font-semibold hover:bg-blue-700"
                >
                  Simpan Profil
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  );
};
