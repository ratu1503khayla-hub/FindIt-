import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Home, Search, Plus, Clock, User, Shield, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const BottomNav: React.FC = () => {
  const { currentScreen, navigateTo, currentUser } = useApp();
  const [showAddMenu, setShowAddMenu] = useState(false);

  // Do not show bottom nav on splash, login, register
  if (['splash', 'login', 'register'].includes(currentScreen)) {
    return null;
  }

  return (
    <>
      {/* Floating Speed Dial Overlay */}
      <AnimatePresence>
        {showAddMenu && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-end justify-center p-4">
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.9 }}
              className="bg-white dark:bg-slate-800 rounded-3xl p-5 w-full max-w-sm shadow-2xl border border-slate-200 dark:border-slate-700 flex flex-col gap-3 mb-16"
            >
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-3">
                <h3 className="text-base font-bold text-slate-800 dark:text-white">Pilih Jenis Laporan</h3>
                <button
                  onClick={() => setShowAddMenu(false)}
                  className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 font-bold text-lg px-2"
                >
                  ✕
                </button>
              </div>

              <button
                onClick={() => {
                  setShowAddMenu(false);
                  navigateTo('add_lost');
                }}
                className="flex items-center gap-4 p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 dark:hover:bg-rose-900/50 border border-rose-200 dark:border-rose-800/60 transition group text-left cursor-pointer"
              >
                <div className="p-3 bg-rose-500 text-white rounded-xl shadow-md group-hover:scale-105 transition">
                  <AlertTriangle className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-rose-900 dark:text-rose-200 text-sm">Laporkan Barang Hilang</h4>
                  <p className="text-xs text-rose-700 dark:text-rose-300 mt-0.5">Barang milik Anda yang tidak sengaja hilang atau tertinggal.</p>
                </div>
              </button>

              <button
                onClick={() => {
                  setShowAddMenu(false);
                  navigateTo('add_found');
                }}
                className="flex items-center gap-4 p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 border border-emerald-200 dark:border-emerald-800/60 transition group text-left cursor-pointer"
              >
                <div className="p-3 bg-emerald-500 text-white rounded-xl shadow-md group-hover:scale-105 transition">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-emerald-900 dark:text-emerald-200 text-sm">Laporkan Barang Ditemukan</h4>
                  <p className="text-xs text-emerald-700 dark:text-emerald-300 mt-0.5">Barang milik orang lain yang Anda temukan di jalan/tempat umum.</p>
                </div>
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Main Bottom Navigation Bar */}
      <nav className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 px-3 py-2 sticky bottom-0 z-40 shadow-xs flex items-center justify-around transition-colors">
        {/* Home */}
        <button
          onClick={() => navigateTo('home')}
          className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition cursor-pointer ${
            currentScreen === 'home'
              ? 'text-blue-600 dark:text-blue-400 font-bold'
              : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
          }`}
        >
          <Home className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] font-bold tracking-wider uppercase">Beranda</span>
        </button>

        {/* Search */}
        <button
          onClick={() => navigateTo('search')}
          className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition cursor-pointer ${
            currentScreen === 'search'
              ? 'text-blue-600 dark:text-blue-400 font-bold'
              : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
          }`}
        >
          <Search className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] font-bold tracking-wider uppercase">Cari</span>
        </button>

        {/* Center Add Floating Action Button */}
        <div className="relative -top-5">
          <button
            onClick={() => setShowAddMenu((prev) => !prev)}
            className="w-13 h-13 rounded-full bg-blue-600 hover:bg-blue-700 active:scale-95 text-white flex items-center justify-center shadow-lg shadow-blue-500/25 ring-4 ring-slate-50 dark:ring-slate-900 transition cursor-pointer"
            title="Tambah Laporan"
          >
            <Plus className="w-7 h-7 stroke-[2.5]" />
          </button>
        </div>

        {/* History */}
        <button
          onClick={() => navigateTo('history')}
          className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition cursor-pointer ${
            currentScreen === 'history'
              ? 'text-blue-600 dark:text-blue-400 font-bold'
              : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
          }`}
        >
          <Clock className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] font-bold tracking-wider uppercase">Riwayat</span>
        </button>

        {/* Profile or Admin */}
        {currentUser?.role === 'admin' ? (
          <button
            onClick={() => navigateTo('admin')}
            className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition cursor-pointer ${
              currentScreen === 'admin'
                ? 'text-amber-500 font-bold'
                : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
            }`}
          >
            <Shield className="w-5 h-5 mb-0.5" />
            <span className="text-[10px] font-bold tracking-wider uppercase">Admin</span>
          </button>
        ) : (
          <button
            onClick={() => navigateTo('profile')}
            className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition cursor-pointer ${
              currentScreen === 'profile'
                ? 'text-blue-600 dark:text-blue-400 font-bold'
                : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
            }`}
          >
            <User className="w-5 h-5 mb-0.5" />
            <span className="text-[10px] font-bold tracking-wider uppercase">Profil</span>
          </button>
        )}
      </nav>
    </>
  );
};
