import React from 'react';
import { useApp } from '../context/AppContext';
import { Header } from '../components/Header';
import { BottomNav } from '../components/BottomNav';
import { Bell, Check, Trash2, ShieldCheck, MessageSquare, CheckCircle2, ChevronRight } from 'lucide-react';

export const NotificationsScreen: React.FC = () => {
  const { notifications, markNotifAsRead, clearAllNotifs, navigateTo } = useApp();

  return (
    <div className="flex-1 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 flex flex-col min-h-0">
      <Header title="Notifikasi" showBack />

      <main className="flex-1 overflow-y-auto p-4 space-y-4 pb-20">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Pemberitahuan
            </h2>
            <span className="text-[10px] bg-blue-100 text-blue-800 font-bold px-2 py-0.5 rounded-full">
              {notifications.length}
            </span>
          </div>

          {notifications.length > 0 && (
            <button
              onClick={clearAllNotifs}
              className="text-xs text-rose-600 dark:text-rose-400 font-medium flex items-center gap-1 hover:underline cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Bersihkan Semua</span>
            </button>
          )}
        </div>

        {notifications.length === 0 ? (
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-200 dark:border-slate-700 text-center flex flex-col items-center justify-center my-6">
            <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-400 flex items-center justify-center mb-3">
              <Bell className="w-8 h-8" />
            </div>
            <h3 className="text-sm font-bold text-slate-800 dark:text-white">Tidak ada notifikasi baru</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Anda akan menerima pemberitahuan ketika ada kecocokan barang atau status berubah.
            </p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {notifications.map((notif) => (
              <div
                key={notif.id}
                onClick={() => {
                  markNotifAsRead(notif.id);
                  if (notif.itemId) {
                    navigateTo('detail', notif.itemId);
                  }
                }}
                className={`p-4 rounded-2xl border transition cursor-pointer flex gap-3 items-start ${
                  !notif.isRead
                    ? 'bg-blue-50/80 dark:bg-blue-950/40 border-blue-200 dark:border-blue-800 shadow-xs'
                    : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                }`}
              >
                <div
                  className={`p-2.5 rounded-2xl shrink-0 ${
                    notif.type === 'match'
                      ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                      : notif.type === 'contact'
                      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                      : 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300'
                  }`}
                >
                  {notif.type === 'match' && <Bell className="w-5 h-5" />}
                  {notif.type === 'contact' && <MessageSquare className="w-5 h-5" />}
                  {notif.type === 'status' && <CheckCircle2 className="w-5 h-5" />}
                  {notif.type === 'admin' && <ShieldCheck className="w-5 h-5" />}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-xs font-bold text-slate-900 dark:text-white truncate">{notif.title}</h3>
                    <span className="text-[10px] text-slate-400 shrink-0 ml-2">{notif.timestamp}</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{notif.message}</p>
                </div>

                <ChevronRight className="w-4 h-4 text-slate-400 shrink-0 self-center" />
              </div>
            ))}
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
};
