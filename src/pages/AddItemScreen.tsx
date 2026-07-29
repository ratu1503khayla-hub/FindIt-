import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Header } from '../components/Header';
import { BottomNav } from '../components/BottomNav';
import { ItemType } from '../types';
import { Camera, Upload, Trash2, Phone, MapPin, Calendar, Tag, FileText, UserCheck, Send, Plus } from 'lucide-react';

interface AddItemScreenProps {
  initialType?: ItemType;
}

export const AddItemScreen: React.FC<AddItemScreenProps> = ({ initialType = 'hilang' }) => {
  const { categories, addItem, currentUser, showToast, goBack } = useApp();

  const [type, setType] = useState<ItemType>(initialType);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(categories[0] || 'HP');
  const [categoryOther, setCategoryOther] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [images, setImages] = useState<string[]>([]);
  const [reporterName, setReporterName] = useState(currentUser?.name || '');
  const [whatsappNumber, setWhatsappNumber] = useState(currentUser?.phone || '6281234567890');

  // Handle Photo Upload (Convert to DataURL / Local preview)
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArr = Array.from(e.target.files);
      if (images.length + filesArr.length > 5) {
        showToast('Maksimal 5 foto per laporan.', 'error');
        return;
      }

      filesArr.forEach((file: File) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          if (reader.result) {
            setImages((prev) => [...prev, reader.result as string].slice(0, 5));
          }
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const handleAddSampleImage = (presetUrl: string) => {
    if (images.length >= 5) {
      showToast('Maksimal 5 foto per laporan.', 'error');
      return;
    }
    setImages((prev) => [...prev, presetUrl]);
  };

  const handleRemovePhoto = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return showToast('Nama barang wajib diisi.', 'error');
    if (!category) return showToast('Pilih kategori barang.', 'error');
    if (category === 'Lainnya' && !categoryOther.trim()) {
      return showToast('Isi keterangan kategori lainnya.', 'error');
    }
    if (!description.trim()) return showToast('Deskripsi barang wajib diisi.', 'error');
    if (!location.trim()) return showToast('Lokasi wajib diisi.', 'error');
    if (!date) return showToast('Tanggal wajib diisi.', 'error');
    if (!reporterName.trim()) return showToast('Nama pelapor wajib diisi.', 'error');
    if (!whatsappNumber.trim()) return showToast('Nomor WhatsApp wajib diisi.', 'error');

    // Default image if no upload
    const finalImages =
      images.length > 0
        ? images
        : [
            type === 'hilang'
              ? 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=600'
              : 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=600',
          ];

    const status = type === 'hilang' ? 'Belum ditemukan' : 'Menunggu pemilik';

    addItem({
      type,
      title,
      category,
      categoryOther: category === 'Lainnya' ? categoryOther : undefined,
      description,
      location,
      date,
      images: finalImages,
      reporterName,
      whatsappNumber,
      status,
      userId: currentUser?.id || 'usr_guest',
    });
  };

  return (
    <div className="flex-1 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 flex flex-col min-h-0">
      <Header
        title={type === 'hilang' ? 'Laporkan Barang Hilang' : 'Laporkan Barang Ditemukan'}
        showBack
      />

      <main className="flex-1 overflow-y-auto p-4 space-y-4 pb-20">
        {/* Toggle Type Header */}
        <div className="flex bg-slate-200 dark:bg-slate-800 p-1 rounded-2xl">
          <button
            type="button"
            onClick={() => setType('hilang')}
            className={`flex-1 py-2 text-xs font-bold rounded-xl transition cursor-pointer ${
              type === 'hilang'
                ? 'bg-rose-500 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            Barang Hilang
          </button>
          <button
            type="button"
            onClick={() => setType('ditemukan')}
            className={`flex-1 py-2 text-xs font-bold rounded-xl transition cursor-pointer ${
              type === 'ditemukan'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            Barang Ditemukan
          </button>
        </div>

        {/* Main Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Photos Upload Section */}
          <div className="bg-white dark:bg-slate-800 p-4 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xs space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <Camera className="w-4 h-4 text-blue-500" /> Foto Barang (Maks. 5 Foto)
              </label>
              <span className="text-[11px] font-semibold text-slate-400">{images.length}/5</span>
            </div>

            {/* Photo Previews & Add Button */}
            <div className="grid grid-cols-3 gap-2.5 pt-1">
              {images.map((img, idx) => (
                <div key={idx} className="relative aspect-square rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 dark:border-slate-700 group">
                  <img src={img} alt="preview" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => handleRemovePhoto(idx)}
                    className="absolute top-1 right-1 p-1 bg-rose-600 text-white rounded-full text-xs shadow-md cursor-pointer opacity-90 hover:opacity-100"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              ))}

              {images.length < 5 && (
                <label className="aspect-square rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-600 hover:border-blue-500 bg-slate-50 dark:bg-slate-700/40 flex flex-col items-center justify-center cursor-pointer transition text-center p-2">
                  <Upload className="w-5 h-5 text-blue-500 mb-1" />
                  <span className="text-[10px] font-semibold text-slate-600 dark:text-slate-300">Unggah Foto</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                </label>
              )}
            </div>

            {/* Sample Image Quick Selector */}
            <div className="pt-2 border-t border-slate-100 dark:border-slate-700">
              <p className="text-[10px] text-slate-400 mb-1.5">Pilih Foto Contoh Cepat:</p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() =>
                    handleAddSampleImage('https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&q=80&w=400')
                  }
                  className="text-[10px] bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded-lg hover:bg-blue-100 hover:text-blue-700 dark:hover:bg-slate-600 transition cursor-pointer"
                >
                  + Dompet
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleAddSampleImage('https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=400')
                  }
                  className="text-[10px] bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded-lg hover:bg-blue-100 hover:text-blue-700 dark:hover:bg-slate-600 transition cursor-pointer"
                >
                  + Smartphone
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleAddSampleImage('https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&q=80&w=400')
                  }
                  className="text-[10px] bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded-lg hover:bg-blue-100 hover:text-blue-700 dark:hover:bg-slate-600 transition cursor-pointer"
                >
                  + Kunci
                </button>
              </div>
            </div>
          </div>

          {/* Form Fields Card */}
          <div className="bg-white dark:bg-slate-800 p-4 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xs space-y-3.5">
            {/* Title */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Nama Barang <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Contoh: Dompet Kulit Cokelat / iPhone 13 Pro"
                className="w-full px-3.5 py-2.5 bg-slate-100 dark:bg-slate-700/60 border border-slate-200 dark:border-slate-600 rounded-2xl text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Category Select */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1">
                <Tag className="w-3.5 h-3.5 text-blue-500" /> Kategori <span className="text-rose-500">*</span>
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-100 dark:bg-slate-700/60 border border-slate-200 dark:border-slate-600 rounded-2xl text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>

              {category === 'Lainnya' && (
                <input
                  type="text"
                  value={categoryOther}
                  onChange={(e) => setCategoryOther(e.target.value)}
                  placeholder="Sebutkan kategori lainnya..."
                  className="w-full mt-2 px-3.5 py-2 bg-slate-100 dark:bg-slate-700/60 border border-slate-200 dark:border-slate-600 rounded-xl text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              )}
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1">
                <FileText className="w-3.5 h-3.5 text-blue-500" /> Deskripsi Lengkap <span className="text-rose-500">*</span>
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                placeholder="Tuliskan ciri-ciri khusus barang (warna, merk, isi, bekas goresan, dll)..."
                className="w-full p-3 bg-slate-100 dark:bg-slate-700/60 border border-slate-200 dark:border-slate-600 rounded-2xl text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              />
            </div>

            {/* Location & Date Grid */}
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-blue-500" /> {type === 'hilang' ? 'Lokasi Terakhir' : 'Lokasi Ditemukan'}
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Lokasi spesifik..."
                  className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-700/60 border border-slate-200 dark:border-slate-600 rounded-xl text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-blue-500" /> Tanggal
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-700/60 border border-slate-200 dark:border-slate-600 rounded-xl text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Contact Details Card */}
          <div className="bg-white dark:bg-slate-800 p-4 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xs space-y-3">
            <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Kontak Pelapor</h3>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1">
                <UserCheck className="w-3.5 h-3.5 text-blue-500" /> Nama Pelapor / Penemu
              </label>
              <input
                type="text"
                value={reporterName}
                onChange={(e) => setReporterName(e.target.value)}
                placeholder="Nama Anda"
                className="w-full px-3.5 py-2.5 bg-slate-100 dark:bg-slate-700/60 border border-slate-200 dark:border-slate-600 rounded-2xl text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-emerald-500" /> Nomor WhatsApp Active
              </label>
              <input
                type="tel"
                value={whatsappNumber}
                onChange={(e) => setWhatsappNumber(e.target.value)}
                placeholder="6281234567890"
                className="w-full px-3.5 py-2.5 bg-slate-100 dark:bg-slate-700/60 border border-slate-200 dark:border-slate-600 rounded-2xl text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className={`w-full py-4 font-bold rounded-2xl text-xs shadow-xl text-white flex items-center justify-center gap-2 transition cursor-pointer ${
              type === 'hilang'
                ? 'bg-rose-600 hover:bg-rose-700 shadow-rose-600/20'
                : 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/20'
            }`}
          >
            <Send className="w-4 h-4" />
            <span>Kirim Laporan Sekarang</span>
          </button>
        </form>
      </main>

      <BottomNav />
    </div>
  );
};
