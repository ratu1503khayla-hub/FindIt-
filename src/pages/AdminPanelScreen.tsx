import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Header } from '../components/Header';
import { BottomNav } from '../components/BottomNav';
import { 
  ShieldCheck, 
  BarChart3, 
  Tag, 
  AlertOctagon, 
  CheckCircle2, 
  Trash2, 
  Edit3, 
  Plus, 
  Eye, 
  FileText, 
  Activity,
  AlertTriangle,
  RefreshCw,
  Search
} from 'lucide-react';
import { ItemStatus } from '../types';

export const AdminPanelScreen: React.FC = () => {
  const { 
    items, 
    categories, 
    addCategory, 
    editCategory, 
    deleteCategory, 
    deleteItem, 
    verifyItem, 
    updateItemStatus,
    activityLogs,
    abuseReports,
    resolveAbuseReport,
    navigateTo,
    showToast 
  } = useApp();

  const [activeTab, setActiveTab] = useState<'overview' | 'reports' | 'categories' | 'abuse' | 'logs'>('overview');

  // Category management state
  const [newCatInput, setNewCatInput] = useState('');
  const [editingCat, setEditingCat] = useState<string | null>(null);
  const [editCatInput, setEditCatInput] = useState('');

  // Admin reports search filter
  const [adminSearch, setAdminSearch] = useState('');

  // Statistics
  const totalReports = items.length;
  const totalLost = items.filter((i) => i.type === 'hilang').length;
  const totalFound = items.filter((i) => i.type === 'ditemukan').length;
  const totalReturned = items.filter((i) => i.status === 'Sudah kembali').length;
  const pendingVerification = items.filter((i) => !i.isVerified).length;

  const filteredAdminReports = items.filter(
    (i) =>
      !adminSearch ||
      i.title.toLowerCase().includes(adminSearch.toLowerCase()) ||
      i.reporterName.toLowerCase().includes(adminSearch.toLowerCase()) ||
      i.category.toLowerCase().includes(adminSearch.toLowerCase())
  );

  const handleAddCat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatInput.trim()) return;
    addCategory(newCatInput);
    setNewCatInput('');
  };

  const handleSaveCatEdit = (oldCat: string) => {
    if (!editCatInput.trim()) return;
    editCategory(oldCat, editCatInput);
    setEditingCat(null);
  };

  return (
    <div className="flex-1 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 flex flex-col min-h-0">
      <Header title="Panel Admin FindIt!" showBack />

      <main className="flex-1 overflow-y-auto p-4 space-y-4 pb-20">
        {/* Navigation Tabs Bar */}
        <div className="flex bg-white dark:bg-slate-800 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-xs overflow-x-auto no-scrollbar gap-1">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'overview' ? 'bg-amber-500 text-slate-950 shadow-xs' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Statistik</span>
          </button>

          <button
            onClick={() => setActiveTab('reports')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'reports' ? 'bg-amber-500 text-slate-950 shadow-xs' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Kelola Laporan ({items.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('categories')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'categories' ? 'bg-amber-500 text-slate-950 shadow-xs' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <Tag className="w-3.5 h-3.5" />
            <span>Kategori ({categories.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('abuse')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'abuse' ? 'bg-amber-500 text-slate-950 shadow-xs' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <AlertOctagon className="w-3.5 h-3.5" />
            <span>Pengaduan ({abuseReports.filter((r) => r.status === 'pending').length})</span>
          </button>

          <button
            onClick={() => setActiveTab('logs')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'logs' ? 'bg-amber-500 text-slate-950 shadow-xs' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>Aktivitas</span>
          </button>
        </div>

        {/* TAB 1: OVERVIEW / STATISTIK */}
        {activeTab === 'overview' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-white dark:bg-slate-800 p-4 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xs">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Total Laporan</span>
                <p className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">{totalReports}</p>
                <span className="text-[10px] text-blue-500 font-medium">Dalam Database</span>
              </div>

              <div className="bg-white dark:bg-slate-800 p-4 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xs">
                <span className="text-[10px] font-bold text-rose-500 uppercase">Barang Hilang</span>
                <p className="text-2xl font-extrabold text-rose-600 mt-1">{totalLost}</p>
                <span className="text-[10px] text-slate-400 font-medium">{Math.round((totalLost / (totalReports || 1)) * 100)}% dari total</span>
              </div>

              <div className="bg-white dark:bg-slate-800 p-4 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xs">
                <span className="text-[10px] font-bold text-emerald-500 uppercase">Ditemukan</span>
                <p className="text-2xl font-extrabold text-emerald-600 mt-1">{totalFound}</p>
                <span className="text-[10px] text-slate-400 font-medium">{Math.round((totalFound / (totalReports || 1)) * 100)}% dari total</span>
              </div>

              <div className="bg-white dark:bg-slate-800 p-4 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xs">
                <span className="text-[10px] font-bold text-blue-500 uppercase">Sudah Kembali</span>
                <p className="text-2xl font-extrabold text-blue-600 mt-1">{totalReturned}</p>
                <span className="text-[10px] text-emerald-500 font-medium">Sukses dikembalikan</span>
              </div>
            </div>

            {/* Category Breakdown Progress Bars */}
            <div className="bg-white dark:bg-slate-800 p-4 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xs space-y-3">
              <h3 className="text-xs font-bold uppercase text-slate-900 dark:text-white">Statistik Per Kategori</h3>
              <div className="space-y-2">
                {categories.slice(0, 6).map((cat) => {
                  const count = items.filter((i) => i.category === cat).length;
                  const percentage = Math.round((count / (totalReports || 1)) * 100);

                  return (
                    <div key={cat} className="space-y-1">
                      <div className="flex justify-between text-xs font-semibold">
                        <span>{cat}</span>
                        <span className="text-slate-400">{count} laporan ({percentage}%)</span>
                      </div>
                      <div className="w-full h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-blue-600 rounded-full transition-all duration-500"
                          style={{ width: `${Math.max(percentage, 5)}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: KELOLA LAPORAN */}
        {activeTab === 'reports' && (
          <div className="space-y-3">
            {/* Search Admin Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                value={adminSearch}
                onChange={(e) => setAdminSearch(e.target.value)}
                placeholder="Cari laporan berdasarkan nama / pelapor..."
                className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div className="space-y-3">
              {filteredAdminReports.map((item) => (
                <div
                  key={item.id}
                  className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-xs space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full text-white uppercase ${
                          item.type === 'hilang' ? 'bg-rose-500' : 'bg-emerald-600'
                        }`}
                      >
                        {item.type}
                      </span>
                      <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400">{item.category}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      {/* Verify Button */}
                      <button
                        onClick={() => verifyItem(item.id, !item.isVerified)}
                        className={`text-[11px] font-bold px-2.5 py-1 rounded-lg border transition cursor-pointer flex items-center gap-1 ${
                          item.isVerified
                            ? 'bg-blue-50 text-blue-700 border-blue-200'
                            : 'bg-slate-100 text-slate-600 border-slate-200'
                        }`}
                      >
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>{item.isVerified ? 'Terverifikasi' : 'Verifikasi'}</span>
                      </button>

                      <button
                        onClick={() => deleteItem(item.id)}
                        className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer"
                        title="Hapus Laporan Palsu"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-bold text-xs text-slate-900 dark:text-white">{item.title}</h3>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      Pelapor: {item.reporterName} ({item.whatsappNumber}) • Lokasi: {item.location}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-700">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-semibold text-slate-400">Ubah Status:</span>
                      <select
                        value={item.status}
                        onChange={(e) => updateItemStatus(item.id, e.target.value as ItemStatus)}
                        className="text-[10px] font-bold px-2 py-1 bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-800 dark:text-white"
                      >
                        <option value="Belum ditemukan">Belum ditemukan</option>
                        <option value="Menunggu pemilik">Menunggu pemilik</option>
                        <option value="Sudah kembali">Sudah kembali</option>
                      </select>
                    </div>

                    <button
                      onClick={() => navigateTo('detail', item.id)}
                      className="text-[11px] text-blue-600 dark:text-blue-400 font-bold hover:underline cursor-pointer"
                    >
                      Lihat Detail
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: KELOLA KATEGORI */}
        {activeTab === 'categories' && (
          <div className="space-y-4">
            {/* Add Category Form */}
            <form onSubmit={handleAddCat} className="bg-white dark:bg-slate-800 p-4 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xs flex gap-2">
              <input
                type="text"
                value={newCatInput}
                onChange={(e) => setNewCatInput(e.target.value)}
                placeholder="Tambah Kategori Baru..."
                className="flex-1 px-3.5 py-2.5 bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-2xl text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
              <button
                type="submit"
                className="px-4 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-2xl text-xs flex items-center gap-1 cursor-pointer shrink-0"
              >
                <Plus className="w-4 h-4" /> Tambah
              </button>
            </form>

            {/* Categories List */}
            <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xs divide-y divide-slate-100 dark:divide-slate-700 overflow-hidden">
              {categories.map((cat) => (
                <div key={cat} className="p-3.5 flex items-center justify-between gap-2">
                  {editingCat === cat ? (
                    <div className="flex-1 flex gap-2">
                      <input
                        type="text"
                        value={editCatInput}
                        onChange={(e) => setEditCatInput(e.target.value)}
                        className="flex-1 px-3 py-1.5 bg-slate-100 dark:bg-slate-700 border rounded-xl text-xs text-slate-800 dark:text-white"
                      />
                      <button
                        onClick={() => handleSaveCatEdit(cat)}
                        className="px-3 py-1.5 bg-blue-600 text-white rounded-xl text-xs font-bold"
                      >
                        Simpan
                      </button>
                      <button
                        onClick={() => setEditingCat(null)}
                        className="px-3 py-1.5 bg-slate-200 text-slate-700 rounded-xl text-xs"
                      >
                        Batal
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center gap-2">
                        <Tag className="w-4 h-4 text-amber-500" />
                        <span className="text-xs font-bold text-slate-900 dark:text-white">{cat}</span>
                        <span className="text-[10px] text-slate-400">({items.filter((i) => i.category === cat).length} barang)</span>
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => {
                            setEditingCat(cat);
                            setEditCatInput(cat);
                          }}
                          className="p-1.5 text-slate-500 hover:text-blue-600 rounded-lg cursor-pointer"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => deleteCategory(cat)}
                          className="p-1.5 text-slate-500 hover:text-rose-600 rounded-lg cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: ABUSE REPORTS */}
        {activeTab === 'abuse' && (
          <div className="space-y-3">
            {abuseReports.length === 0 ? (
              <div className="p-8 text-center bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700">
                <p className="text-xs text-slate-500 dark:text-slate-400">Tidak ada laporan pengaduan penyalahgunaan.</p>
              </div>
            ) : (
              abuseReports.map((report) => (
                <div key={report.id} className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-rose-600">Laporan Penyalahgunaan</span>
                    <span className="text-[10px] text-slate-400">{report.createdAt.substring(0, 10)}</span>
                  </div>
                  <h4 className="font-bold text-xs text-slate-900 dark:text-white">{report.itemTitle}</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300">Alasan: {report.reason}</p>
                  <div className="pt-2 flex justify-between items-center text-[11px]">
                    <span className="text-slate-400">Pelapor: {report.reporterEmail}</span>
                    {report.status === 'pending' ? (
                      <button
                        onClick={() => resolveAbuseReport(report.id)}
                        className="px-3 py-1 bg-emerald-600 text-white rounded-lg font-bold"
                      >
                        Selesaikan Laporan
                      </button>
                    ) : (
                      <span className="text-emerald-600 font-bold">Selesai</span>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* TAB 5: LOGS */}
        {activeTab === 'logs' && (
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-4 border border-slate-200 dark:border-slate-700 shadow-xs space-y-3">
            <h3 className="text-xs font-bold uppercase text-slate-900 dark:text-white">Riwayat Log Aktivitas Sistem</h3>
            <div className="space-y-2.5 divide-y divide-slate-100 dark:divide-slate-700/60">
              {activityLogs.map((log) => (
                <div key={log.id} className="pt-2 text-xs flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                  <div className="flex-1">
                    <p className="font-semibold text-slate-800 dark:text-slate-200">{log.action}</p>
                    <span className="text-[10px] text-slate-400">{log.userName} • {log.timestamp}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
};
