import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Header } from '../components/Header';
import { BottomNav } from '../components/BottomNav';
import { Moon, Sun, Smartphone, Bell, Globe, RefreshCw, Info, ShieldCheck } from 'lucide-react';

export const SettingsScreen: React.FC = () => {
  const { darkMode, toggleDarkMode, isAndroidFrame, toggleAndroidFrame, showToast } = useApp();

  const [notifEnabled, setNotifEnabled] = useState(true);

  const handleResetData = () => {
    if (confirm('Apakah Anda yakin ingin mereset seluruh data kembali ke pengaturan awal?')) {
      localStorage.clear();
      showToast('Data aplikasi berhasil direset ke mode awal.');
      window.location.reload();
    }
  };

  return (
    <div className="flex-1 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 flex flex-col min-h-0">
      <Header title="Pengaturan" showBack />

      <main className="flex-1 overflow-y-auto p-4 space-y-4 pb-20">
        {/* Appearance Group */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xs overflow-hidden">
          <div className="p-3.5 bg-slate-100 dark:bg-slate-700/50 border-b border-slate-200 dark:border-slate-700">
            <h2 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Tampilan & Mode</h2>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-700">
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-amber-100 text-amber-600 rounded-xl">
                  {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5 text-slate-700" />}
                </div>
                <div>
                  <h3 className="text-xs font-bold text-slate-900 dark:text-white">Mode Gelap (Dark Mode)</h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Ganti tema ke tampilan gelap atau terang</p>
                </div>
              </div>

              <button
                onClick={toggleDarkMode}
                className={`w-12 h-6 rounded-full transition p-1 cursor-pointer flex items-center ${
                  darkMode ? 'bg-blue-600 justify-end' : 'bg-slate-300 dark:bg-slate-600 justify-start'
                }`}
              >
                <div className="w-4 h-4 rounded-full bg-white shadow-md"></div>
              </button>
            </div>

            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-100 text-emerald-600 rounded-xl">
                  <Smartphone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-slate-900 dark:text-white">Simulasi Frame Android</h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Tampilkan bingkai layar smartphone Android</p>
                </div>
              </div>

              <button
                onClick={toggleAndroidFrame}
                className={`w-12 h-6 rounded-full transition p-1 cursor-pointer flex items-center ${
                  isAndroidFrame ? 'bg-blue-600 justify-end' : 'bg-slate-300 dark:bg-slate-600 justify-start'
                }`}
              >
                <div className="w-4 h-4 rounded-full bg-white shadow-md"></div>
              </button>
            </div>
          </div>
        </div>

        {/* System Preferences Group */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xs overflow-hidden">
          <div className="p-3.5 bg-slate-100 dark:bg-slate-700/50 border-b border-slate-200 dark:border-slate-700">
            <h2 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Sistem & Notifikasi</h2>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-700">
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 text-blue-600 rounded-xl">
                  <Bell className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-slate-900 dark:text-white">Notifikasi Aplikasi</h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Terima pesan saat barang cocok ditemukan</p>
                </div>
              </div>

              <button
                onClick={() => setNotifEnabled((prev) => !prev)}
                className={`w-12 h-6 rounded-full transition p-1 cursor-pointer flex items-center ${
                  notifEnabled ? 'bg-blue-600 justify-end' : 'bg-slate-300 dark:bg-slate-600 justify-start'
                }`}
              >
                <div className="w-4 h-4 rounded-full bg-white shadow-md"></div>
              </button>
            </div>

            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-indigo-100 text-indigo-600 rounded-xl">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-slate-900 dark:text-white">Bahasa / Language</h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Bahasa Indonesia (Baku)</p>
                </div>
              </div>

              <span className="text-xs font-bold text-blue-600 dark:text-blue-400">ID</span>
            </div>
          </div>
        </div>

        {/* Data Reset Button */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-4 border border-slate-200 dark:border-slate-700 shadow-xs">
          <button
            onClick={handleResetData}
            className="w-full py-3 px-4 bg-rose-50 dark:bg-rose-950/30 hover:bg-rose-100 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 rounded-2xl text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Reset Seluruh Data Aplikasi (Demo)</span>
          </button>
        </div>

        {/* App Info Footer */}
        <div className="text-center py-4 space-y-1 text-slate-400 text-xs">
          <div className="flex items-center justify-center gap-1.5 font-bold text-slate-700 dark:text-slate-300">
            <ShieldCheck className="w-4 h-4 text-blue-500" /> FindIt! Lost & Found App
          </div>
          <p className="text-[11px]">Versi 2.4.0 • Clean Architecture + Firebase Simulated Storage</p>
        </div>
      </main>

      <BottomNav />
    </div>
  );
};
