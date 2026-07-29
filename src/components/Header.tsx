import React from 'react';
import { useApp } from '../context/AppContext';
import { ArrowLeft, Bell, Moon, Sun, Shield, Settings } from 'lucide-react';

interface HeaderProps {
  title?: string;
  showBack?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ title, showBack = false }) => {
  const { currentScreen, goBack, navigateTo, unreadNotifCount, darkMode, toggleDarkMode, currentUser } = useApp();

  const getScreenTitle = () => {
    if (title) return title;
    switch (currentScreen) {
      case 'home':
        return 'FindIt!';
      case 'search':
        return 'Pencarian Barang';
      case 'detail':
        return 'Detail Barang';
      case 'add_lost':
        return 'Laporkan Barang Hilang';
      case 'add_found':
        return 'Laporkan Barang Ditemukan';
      case 'profile':
        return 'Profil Saya';
      case 'history':
        return 'Riwayat Laporan';
      case 'settings':
        return 'Pengaturan';
      case 'admin':
        return 'Panel Admin';
      case 'notifications':
        return 'Notifikasi';
      default:
        return 'FindIt!';
    }
  };

  return (
    <header className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-4 py-3 sticky top-0 z-40 shadow-xs flex items-center justify-between border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="flex items-center gap-3">
        {showBack ? (
          <button
            onClick={goBack}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 active:scale-95 transition cursor-pointer text-slate-700 dark:text-slate-200"
            aria-label="Kembali"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        ) : (
          <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-md shadow-blue-200 dark:shadow-none shrink-0">
            F
          </div>
        )}
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <h1 className="text-base font-bold tracking-tight text-slate-900 dark:text-white line-clamp-1">{getScreenTitle()}</h1>
            {currentUser?.role === 'admin' && (
              <span className="bg-amber-400 text-slate-900 text-[10px] font-extrabold px-1.5 py-0.5 rounded flex items-center gap-1 shadow-xs">
                <Shield className="w-3 h-3" /> ADMIN
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-1">
        {/* Dark Mode Toggle */}
        <button
          onClick={toggleDarkMode}
          className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
          title={darkMode ? 'Mode Terang' : 'Mode Gelap'}
        >
          {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
        </button>

        {/* Notifications Icon */}
        <button
          onClick={() => navigateTo('notifications')}
          className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 relative transition cursor-pointer"
          title="Notifikasi"
        >
          <Bell className="w-5 h-5" />
          {unreadNotifCount > 0 && (
            <span className="absolute top-1.5 right-1.5 min-w-[18px] h-[18px] bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1 shadow-sm border-2 border-white dark:border-slate-900 animate-pulse">
              {unreadNotifCount}
            </span>
          )}
        </button>

        {/* Settings Icon */}
        <button
          onClick={() => navigateTo('settings')}
          className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
          title="Pengaturan"
        >
          <Settings className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
};
