import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Header } from '../components/Header';
import { BottomNav } from '../components/BottomNav';
import { Clock, CheckCircle2, Trash2, Edit2, QrCode, ShieldCheck, MapPin, Calendar, Plus } from 'lucide-react';
import { QRCodeModal } from '../components/QRCodeModal';
import { ReportItem, ItemStatus } from '../types';

export const HistoryScreen: React.FC = () => {
  const { items, currentUser, updateItemStatus, deleteItem, navigateTo, showToast } = useApp();

  const [selectedQRItem, setSelectedQRItem] = useState<ReportItem | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('all');

  // Filter user's reports
  const userItems = items.filter(
    (i) => i.userId === currentUser?.id || i.reporterName === currentUser?.name
  );

  const filteredUserItems = userItems.filter((i) => {
    if (filterStatus === 'all') return true;
    return i.status === filterStatus;
  });

  return (
    <div className="flex-1 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 flex flex-col min-h-0">
      <Header title="Riwayat Laporan Saya" showBack />

      <main className="flex-1 overflow-y-auto p-4 space-y-4 pb-20">
        {/* Status Filter Tabs */}
        <div className="flex bg-white dark:bg-slate-800 p-1.5 rounded-full border border-slate-200 dark:border-slate-700 shadow-xs overflow-x-auto no-scrollbar gap-1">
          <button
            onClick={() => setFilterStatus('all')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
              filterStatus === 'all'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
            }`}
          >
            Semua ({userItems.length})
          </button>
          <button
            onClick={() => setFilterStatus('Belum ditemukan')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
              filterStatus === 'Belum ditemukan'
                ? 'bg-amber-500 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
            }`}
          >
            Belum Ditemukan
          </button>
          <button
            onClick={() => setFilterStatus('Menunggu pemilik')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
              filterStatus === 'Menunggu pemilik'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
            }`}
          >
            Menunggu Pemilik
          </button>
          <button
            onClick={() => setFilterStatus('Sudah kembali')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
              filterStatus === 'Sudah kembali'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
            }`}
          >
            Sudah Kembali
          </button>
        </div>

        {/* Empty State */}
        {filteredUserItems.length === 0 ? (
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-200 dark:border-slate-700 text-center flex flex-col items-center justify-center my-6">
            <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-400 flex items-center justify-center mb-3">
              <Clock className="w-8 h-8" />
            </div>
            <h3 className="text-sm font-bold text-slate-800 dark:text-white">Belum Ada Riwayat Laporan</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-xs">
              Anda belum membuat laporan kehilangan atau penemuan barang.
            </p>
            <div className="flex gap-2 mt-4">
              <button
                onClick={() => navigateTo('add_lost')}
                className="px-4 py-2 bg-rose-500 hover:bg-rose-600 text-white rounded-full text-xs font-semibold shadow-md transition cursor-pointer flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> Laporkan Hilang
              </button>
              <button
                onClick={() => navigateTo('add_found')}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full text-xs font-semibold shadow-md transition cursor-pointer flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> Laporkan Penemuan
              </button>
            </div>
          </div>
        ) : (
          /* Reports List */
          <div className="space-y-3.5">
            {filteredUserItems.map((item) => (
              <div
                key={item.id}
                className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 p-4.5 shadow-xs space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider ${
                        item.type === 'hilang'
                          ? 'bg-red-100 text-red-600 dark:bg-red-950 dark:text-red-300'
                          : 'bg-emerald-100 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-300'
                      }`}
                    >
                      {item.type === 'hilang' ? 'LOST' : 'FOUND'}
                    </span>
                    <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                      {item.category}
                    </span>
                  </div>

                  {/* Status Dropdown */}
                  <select
                    value={item.status}
                    onChange={(e) => updateItemStatus(item.id, e.target.value as ItemStatus)}
                    className="text-[10px] font-bold px-2.5 py-1 bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-full text-slate-800 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
                  >
                    <option value="Belum ditemukan">Belum ditemukan</option>
                    <option value="Menunggu pemilik">Menunggu pemilik</option>
                    <option value="Sudah kembali">Sudah kembali</option>
                  </select>
                </div>

                <div className="flex gap-3">
                  <img
                    src={
                      item.images && item.images.length > 0
                        ? item.images[0]
                        : 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=200'
                    }
                    alt={item.title}
                    className="w-16 h-16 rounded-xl object-cover shrink-0 bg-slate-100"
                    referrerPolicy="no-referrer"
                  />

                  <div className="flex-1 min-w-0">
                    <h3
                      onClick={() => navigateTo('detail', item.id)}
                      className="text-xs font-bold text-slate-900 dark:text-white truncate cursor-pointer hover:text-blue-600"
                    >
                      {item.title}
                    </h3>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                      {item.description}
                    </p>
                    <div className="flex items-center gap-3 text-[10px] text-slate-400 mt-1.5">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-blue-500" /> {item.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> {item.date}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Bottom Quick Actions */}
                <div className="pt-2 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between">
                  <button
                    onClick={() => setSelectedQRItem(item)}
                    className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <QrCode className="w-3.5 h-3.5" />
                    <span>Tampilkan QR</span>
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => navigateTo('detail', item.id)}
                      className="px-2.5 py-1 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 text-slate-700 dark:text-slate-200 rounded-lg text-[11px] font-medium cursor-pointer"
                    >
                      Detail
                    </button>
                    <button
                      onClick={() => deleteItem(item.id)}
                      className="p-1 text-rose-500 hover:text-rose-700 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/40 transition cursor-pointer"
                      title="Hapus Laporan"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* QR Modal */}
      {selectedQRItem && <QRCodeModal item={selectedQRItem} onClose={() => setSelectedQRItem(null)} />}

      <BottomNav />
    </div>
  );
};
