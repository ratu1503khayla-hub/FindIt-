import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Header } from '../components/Header';
import { BottomNav } from '../components/BottomNav';
import { Search, MapPin, Calendar, Tag, ShieldCheck, RefreshCw, Eye } from 'lucide-react';

export const SearchScreen: React.FC = () => {
  const { items, categories, navigateTo } = useApp();

  const [keyword, setKeyword] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [locationInput, setLocationInput] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');

  const filtered = items.filter((item) => {
    const matchKeyword =
      !keyword ||
      item.title.toLowerCase().includes(keyword.toLowerCase()) ||
      item.description.toLowerCase().includes(keyword.toLowerCase());

    const matchCategory = !selectedCategory || item.category === selectedCategory;

    const matchLocation =
      !locationInput || item.location.toLowerCase().includes(locationInput.toLowerCase());

    const matchDate = !selectedDate || item.date === selectedDate;

    const matchStatus = !selectedStatus || item.status === selectedStatus;

    const matchType = selectedType === 'all' || item.type === selectedType;

    return matchKeyword && matchCategory && matchLocation && matchDate && matchStatus && matchType;
  });

  const handleReset = () => {
    setKeyword('');
    setSelectedCategory('');
    setLocationInput('');
    setSelectedDate('');
    setSelectedStatus('');
    setSelectedType('all');
  };

  return (
    <div className="flex-1 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 flex flex-col min-h-0">
      <Header title="Pencarian Detail" showBack />

      <main className="flex-1 overflow-y-auto p-4 space-y-4 pb-20">
        {/* Filters Form Card */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-4 border border-slate-200 dark:border-slate-700 shadow-xs space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-700">
            <h2 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
              <Search className="w-4 h-4 text-blue-600" /> Filter Pencarian
            </h2>
            <button
              onClick={handleReset}
              className="text-xs text-rose-600 dark:text-rose-400 font-medium flex items-center gap-1 hover:underline cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Reset Filter</span>
            </button>
          </div>

          {/* Keyword Search Input */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Nama Barang / Kata Kunci
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Contoh: Dompet, iPhone, Kunci..."
                className="w-full pl-9 pr-3 py-2 bg-slate-100 dark:bg-slate-700/60 border border-slate-200 dark:border-slate-600 rounded-xl text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Filter Type Radio Group */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Jenis Laporan
            </label>
            <div className="flex gap-2">
              <button
                onClick={() => setSelectedType('all')}
                className={`flex-1 py-1.5 rounded-xl text-xs font-medium border transition cursor-pointer ${
                  selectedType === 'all'
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-600'
                }`}
              >
                Semua
              </button>
              <button
                onClick={() => setSelectedType('hilang')}
                className={`flex-1 py-1.5 rounded-xl text-xs font-medium border transition cursor-pointer ${
                  selectedType === 'hilang'
                    ? 'bg-rose-500 text-white border-rose-500'
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-600'
                }`}
              >
                Hilang
              </button>
              <button
                onClick={() => setSelectedType('ditemukan')}
                className={`flex-1 py-1.5 rounded-xl text-xs font-medium border transition cursor-pointer ${
                  selectedType === 'ditemukan'
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-600'
                }`}
              >
                Ditemukan
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {/* Category Dropdown */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1">
                <Tag className="w-3.5 h-3.5 text-blue-500" /> Kategori
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-2.5 py-2 bg-slate-100 dark:bg-slate-700/60 border border-slate-200 dark:border-slate-600 rounded-xl text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Semua Kategori</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Status Dropdown */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Status</label>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full px-2.5 py-2 bg-slate-100 dark:bg-slate-700/60 border border-slate-200 dark:border-slate-600 rounded-xl text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Semua Status</option>
                <option value="Belum ditemukan">Belum Ditemukan</option>
                <option value="Menunggu pemilik">Menunggu Pemilik</option>
                <option value="Sudah kembali">Sudah Kembali</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {/* Location Input */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-blue-500" /> Lokasi
              </label>
              <input
                type="text"
                value={locationInput}
                onChange={(e) => setLocationInput(e.target.value)}
                placeholder="Contoh: Depok, Jakarta"
                className="w-full px-2.5 py-2 bg-slate-100 dark:bg-slate-700/60 border border-slate-200 dark:border-slate-600 rounded-xl text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Date Input */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-blue-500" /> Tanggal
              </label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full px-2.5 py-2 bg-slate-100 dark:bg-slate-700/60 border border-slate-200 dark:border-slate-600 rounded-xl text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Results Heading */}
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Hasil Pencarian ({filtered.length})
          </h3>
        </div>

        {/* Results List */}
        {filtered.length === 0 ? (
          <div className="p-8 text-center bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Tidak ada barang yang cocok dengan kriteria filter di atas.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((item) => (
              <div
                key={item.id}
                onClick={() => navigateTo('detail', item.id)}
                className="bg-white dark:bg-slate-800 p-4 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xs hover:shadow-md transition cursor-pointer flex gap-3.5 group"
              >
                <div className="w-20 h-20 rounded-2xl bg-slate-100 dark:bg-slate-900 overflow-hidden shrink-0 relative">
                  {item.images && item.images.length > 0 ? (
                    <img
                      src={item.images[0]}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[10px] text-slate-400">
                      No Image
                    </div>
                  )}
                  <span
                    className={`absolute bottom-1.5 left-1.5 text-[8px] font-bold px-2 py-0.5 rounded-full ${
                      item.type === 'hilang'
                        ? 'bg-red-100 text-red-600 dark:bg-red-950 dark:text-red-300'
                        : 'bg-emerald-100 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-300'
                    }`}
                  >
                    {item.type === 'hilang' ? 'LOST' : 'FOUND'}
                  </span>
                </div>

                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div>
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                        {item.category}
                      </span>
                      {item.isVerified && <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />}
                    </div>
                    <h4 className="font-bold text-xs text-slate-900 dark:text-white truncate group-hover:text-blue-600 transition">
                      {item.title}
                    </h4>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-slate-400 mt-2 pt-1 border-t border-slate-100 dark:border-slate-700/60">
                    <span className="truncate max-w-[120px]">{item.location}</span>
                    <span className="font-bold text-blue-600 dark:text-blue-400 uppercase">VIEW DETAILS</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
};
