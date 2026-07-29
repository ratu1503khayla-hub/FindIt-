import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Search, 
  AlertTriangle, 
  CheckCircle2, 
  MapPin, 
  Calendar, 
  Bookmark, 
  BookmarkCheck, 
  Filter, 
  QrCode,
  ShieldCheck,
  Eye,
  Plus,
  RefreshCw
} from 'lucide-react';
import { Header } from '../components/Header';
import { BottomNav } from '../components/BottomNav';
import { QRScannerModal } from '../components/QRScannerModal';

export const HomeScreen: React.FC = () => {
  const { 
    items, 
    categories, 
    navigateTo, 
    bookmarks, 
    toggleBookmark, 
    searchQuery, 
    setSearchQuery,
    filterCategory,
    setFilterCategory,
    filterType,
    setFilterType,
    resetFilters
  } = useApp();

  const [showScanner, setShowScanner] = useState(false);

  // Filter items logic
  const filteredItems = items.filter((item) => {
    // Search query filter
    const matchesSearch = 
      !searchQuery ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.location.toLowerCase().includes(searchQuery.toLowerCase());

    // Category filter
    const matchesCategory = !filterCategory || item.category === filterCategory;

    // Type filter
    const matchesType = filterType === 'all' || item.type === filterType;

    return matchesSearch && matchesCategory && matchesType;
  });

  return (
    <div className="flex-1 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 flex flex-col min-h-0">
      <Header />

      <main className="flex-1 overflow-y-auto p-4 space-y-4 pb-20">
        {/* Quick Search & QR Scanner Bar */}
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama barang, deskripsi, atau lokasi..."
              className="w-full pl-10 pr-9 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-xs"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-2.5 text-slate-400 hover:text-slate-600 text-xs font-bold"
              >
                ✕
              </button>
            )}
          </div>

          <button
            onClick={() => setShowScanner(true)}
            className="p-2.5 bg-blue-600 text-white rounded-2xl hover:bg-blue-700 transition shadow-md flex items-center justify-center cursor-pointer shrink-0"
            title="Scan QR Code Serah Terima"
          >
            <QrCode className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Report Action Buttons (Barang Hilang vs Barang Ditemukan) */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => {
              setFilterType('hilang');
              navigateTo('add_lost');
            }}
            className="p-4 rounded-3xl bg-rose-500 hover:bg-rose-600 active:scale-98 text-white shadow-md shadow-rose-500/20 transition flex flex-col items-start justify-between cursor-pointer group border border-rose-400/30"
          >
            <div className="flex items-center justify-between w-full mb-2">
              <span className="p-2 bg-white/20 rounded-xl group-hover:scale-110 transition">
                <AlertTriangle className="w-5 h-5 text-white" />
              </span>
              <Plus className="w-4 h-4 text-rose-200" />
            </div>
            <div>
              <h3 className="font-bold text-sm tracking-tight text-white">Barang Hilang</h3>
              <p className="text-[11px] text-rose-100 opacity-90 mt-0.5">Buat Laporan Kehilangan</p>
            </div>
          </button>

          <button
            onClick={() => {
              setFilterType('ditemukan');
              navigateTo('add_found');
            }}
            className="p-4 rounded-3xl bg-emerald-500 hover:bg-emerald-600 active:scale-98 text-white shadow-md shadow-emerald-500/20 transition flex flex-col items-start justify-between cursor-pointer group border border-emerald-400/30"
          >
            <div className="flex items-center justify-between w-full mb-2">
              <span className="p-2 bg-white/20 rounded-xl group-hover:scale-110 transition">
                <CheckCircle2 className="w-5 h-5 text-white" />
              </span>
              <Plus className="w-4 h-4 text-emerald-200" />
            </div>
            <div>
              <h3 className="font-bold text-sm tracking-tight text-white">Barang Ditemukan</h3>
              <p className="text-[11px] text-emerald-100 opacity-90 mt-0.5">Buat Laporan Penemuan</p>
            </div>
          </button>
        </div>

        {/* Filter Type Pills (Semua, Barang Hilang, Barang Ditemukan) */}
        <div className="flex items-center justify-between bg-white dark:bg-slate-800 p-1.5 rounded-full border border-slate-200 dark:border-slate-700 shadow-xs">
          <button
            onClick={() => setFilterType('all')}
            className={`flex-1 py-1.5 text-xs font-semibold rounded-full transition cursor-pointer ${
              filterType === 'all'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Semua ({items.length})
          </button>
          <button
            onClick={() => setFilterType('hilang')}
            className={`flex-1 py-1.5 text-xs font-semibold rounded-full transition cursor-pointer ${
              filterType === 'hilang'
                ? 'bg-rose-500 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Hilang ({items.filter((i) => i.type === 'hilang').length})
          </button>
          <button
            onClick={() => setFilterType('ditemukan')}
            className={`flex-1 py-1.5 text-xs font-semibold rounded-full transition cursor-pointer ${
              filterType === 'ditemukan'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Ditemukan ({items.filter((i) => i.type === 'ditemukan').length})
          </button>
        </div>

        {/* Categories Horizontal Carousel */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Kategori Popular
            </h2>
            {filterCategory && (
              <button
                onClick={() => setFilterCategory('')}
                className="text-xs text-blue-600 dark:text-blue-400 font-semibold hover:underline cursor-pointer"
              >
                Reset
              </button>
            )}
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            <button
              onClick={() => setFilterCategory('')}
              className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition cursor-pointer shrink-0 border ${
                !filterCategory
                  ? 'bg-blue-50 text-blue-700 border-blue-200 font-semibold dark:bg-blue-950 dark:text-blue-300 dark:border-blue-800'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-50'
              }`}
            >
              Semua Kategori
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat === filterCategory ? '' : cat)}
                className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition cursor-pointer shrink-0 border ${
                  filterCategory === cat
                    ? 'bg-blue-600 text-white border-blue-600 shadow-xs font-semibold'
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Items List Section Header */}
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">Laporan Terbaru</h2>
            <span className="text-[11px] font-semibold bg-slate-200 dark:bg-slate-700 px-2 py-0.5 rounded-full text-slate-700 dark:text-slate-300">
              {filteredItems.length}
            </span>
          </div>

          {(searchQuery || filterCategory || filterType !== 'all') && (
            <button
              onClick={resetFilters}
              className="text-xs text-rose-600 dark:text-rose-400 font-medium flex items-center gap-1 hover:underline cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Bersihkan Filter</span>
            </button>
          )}
        </div>

        {/* Empty State */}
        {filteredItems.length === 0 ? (
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-200 dark:border-slate-700 text-center flex flex-col items-center justify-center my-6 shadow-xs">
            <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-400 flex items-center justify-center mb-3">
              <Filter className="w-8 h-8" />
            </div>
            <h3 className="text-sm font-bold text-slate-800 dark:text-white">Tidak ada laporan ditemukan</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-xs">
              Coba kata kunci lain atau bersihkan filter pencarian Anda.
            </p>
            <button
              onClick={resetFilters}
              className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-full text-xs font-semibold shadow-md transition cursor-pointer"
            >
              Tampilkan Semua Laporan
            </button>
          </div>
        ) : (
          /* Cards Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredItems.map((item) => {
              const isBookmarked = bookmarks.includes(item.id);

              return (
                <div
                  key={item.id}
                  onClick={() => navigateTo('detail', item.id)}
                  className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-xs hover:shadow-md transition cursor-pointer flex flex-col group"
                >
                  {/* Card Image Banner */}
                  <div className="relative h-40 bg-slate-200 dark:bg-slate-900 overflow-hidden">
                    {item.images && item.images.length > 0 ? (
                      <img
                        src={item.images[0]}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-400 text-xs font-medium">
                        Tidak ada foto
                      </div>
                    )}

                    {/* Badge Hilang / Ditemukan */}
                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      <span
                        className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1 shadow-xs ${
                          item.type === 'hilang'
                            ? 'bg-red-100 text-red-600 dark:bg-red-950 dark:text-red-300'
                            : 'bg-emerald-100 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-300'
                        }`}
                      >
                        {item.type === 'hilang' ? 'LOST' : 'FOUND'}
                      </span>

                      {item.isVerified && (
                        <span className="p-1 bg-blue-600 text-white rounded-full shadow-xs" title="Terverifikasi Admin">
                          <ShieldCheck className="w-3.5 h-3.5" />
                        </span>
                      )}
                    </div>

                    {/* Bookmark Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleBookmark(item.id);
                      }}
                      className="absolute top-3 right-3 p-2 bg-slate-900/50 hover:bg-slate-900 text-white rounded-full backdrop-blur-xs transition cursor-pointer"
                      title={isBookmarked ? 'Hapus Simpanan' : 'Simpan Laporan'}
                    >
                      {isBookmarked ? (
                        <BookmarkCheck className="w-4 h-4 text-amber-400" />
                      ) : (
                        <Bookmark className="w-4 h-4 text-white" />
                      )}
                    </button>

                    {/* Status Pill */}
                    <div className="absolute bottom-2 left-3">
                      <span
                        className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border shadow-2xs ${
                          item.status === 'Sudah kembali'
                            ? 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900 dark:text-blue-200'
                            : item.status === 'Menunggu pemilik'
                            ? 'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-900 dark:text-emerald-200'
                            : 'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-900 dark:text-amber-200'
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                  </div>

                  {/* Card Content Body */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-2">
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                          {item.category}
                        </span>
                        <span className="text-[10px] text-slate-400 flex items-center gap-1">
                          <Eye className="w-3 h-3" /> {item.views}
                        </span>
                      </div>

                      <h3 className="font-bold text-sm text-slate-900 dark:text-white line-clamp-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition leading-tight">
                        {item.title}
                      </h3>

                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-slate-100 dark:border-slate-700/60 flex flex-col gap-1 text-xs text-slate-500 dark:text-slate-400">
                      <div className="flex items-center gap-1.5 truncate">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="truncate">{item.location}</span>
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <span className="text-xs text-slate-400">{item.date}</span>
                        <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                          DETAIL
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* QR Scanner Modal */}
      {showScanner && <QRScannerModal onClose={() => setShowScanner(false)} />}

      <BottomNav />
    </div>
  );
};
