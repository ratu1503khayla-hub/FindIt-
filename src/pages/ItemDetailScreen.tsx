import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Header } from '../components/Header';
import { BottomNav } from '../components/BottomNav';
import { QRCodeModal } from '../components/QRCodeModal';
import { 
  MapPin, 
  Calendar, 
  User, 
  MessageSquare, 
  CheckCircle2, 
  QrCode, 
  Share2, 
  Bookmark, 
  BookmarkCheck, 
  ShieldCheck, 
  AlertOctagon, 
  ChevronLeft, 
  ChevronRight,
  Phone,
  Eye,
  AlertTriangle,
  Clock
} from 'lucide-react';

export const ItemDetailScreen: React.FC = () => {
  const { 
    items, 
    selectedItemId, 
    bookmarks, 
    toggleBookmark, 
    markItemAsReturned, 
    showToast,
    submitAbuseReport,
    currentUser,
    goBack
  } = useApp();

  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const [showQRModal, setShowQRModal] = useState(false);
  const [showAbuseModal, setShowAbuseModal] = useState(false);
  const [abuseReason, setAbuseReason] = useState('');

  const item = items.find((i) => i.id === selectedItemId) || items[0];

  if (!item) {
    return (
      <div className="flex-1 bg-slate-50 dark:bg-slate-900 p-6 text-center">
        <p className="text-slate-500">Laporan barang tidak ditemukan.</p>
        <button onClick={goBack} className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-xl text-xs">
          Kembali
        </button>
      </div>
    );
  }

  const isBookmarked = bookmarks.includes(item.id);

  // WhatsApp pre-filled message link generator
  const handleContactWhatsApp = () => {
    let cleanPhone = item.whatsappNumber.replace(/[^0-9]/g, '');
    if (cleanPhone.startsWith('0')) {
      cleanPhone = '62' + cleanPhone.substring(1);
    }

    const message = encodeURIComponent(
      `Halo ${item.reporterName}, saya melihat laporan barang ${item.type} "${item.title}" di aplikasi Lost & Found. Saya ingin melakukan konfirmasi.`
    );

    const waUrl = `https://wa.me/${cleanPhone}?text=${message}`;
    window.open(waUrl, '_blank');
    showToast('Membuka WhatsApp...');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: item.title,
        text: `Laporan Barang ${item.type}: ${item.title} di ${item.location}`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      showToast('Tautan laporan disalin ke clipboard!');
    }
  };

  const handleReportAbuseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!abuseReason.trim()) {
      showToast('Mohon tuliskan alasan laporan.', 'error');
      return;
    }
    submitAbuseReport(item.id, item.title, abuseReason);
    setShowAbuseModal(false);
    setAbuseReason('');
  };

  return (
    <div className="flex-1 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 flex flex-col min-h-0">
      <Header title="Detail Barang" showBack />

      <main className="flex-1 overflow-y-auto pb-24">
        {/* Photo Gallery Carousel */}
        <div className="relative w-full h-72 bg-slate-900 overflow-hidden group">
          {item.images && item.images.length > 0 ? (
            <img
              src={item.images[activeImgIndex]}
              alt={item.title}
              className="w-full h-full object-cover transition-all duration-300"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-slate-500 text-xs">
              Tidak ada foto tersedia
            </div>
          )}

          {/* Gallery Navigation Arrows */}
          {item.images && item.images.length > 1 && (
            <>
              <button
                onClick={() =>
                  setActiveImgIndex((prev) => (prev === 0 ? item.images.length - 1 : prev - 1))
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2 bg-slate-900/60 hover:bg-slate-900 text-white rounded-full backdrop-blur-xs transition cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() =>
                  setActiveImgIndex((prev) => (prev === item.images.length - 1 ? 0 : prev + 1))
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-slate-900/60 hover:bg-slate-900 text-white rounded-full backdrop-blur-xs transition cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Pagination Dots */}
              <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5 z-10">
                {item.images.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImgIndex(idx)}
                    className={`w-2 h-2 rounded-full transition ${
                      activeImgIndex === idx ? 'bg-white w-5' : 'bg-white/50'
                    }`}
                  />
                ))}
              </div>
            </>
          )}

          {/* Type Badge Floating */}
          <div className="absolute top-3 left-3 flex items-center gap-2">
            <span
              className={`text-xs font-extrabold px-3 py-1 rounded-full text-white shadow-lg uppercase tracking-wider flex items-center gap-1 ${
                item.type === 'hilang' ? 'bg-rose-500' : 'bg-emerald-600'
              }`}
            >
              {item.type === 'hilang' ? <AlertTriangle className="w-3.5 h-3.5" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
              {item.type === 'hilang' ? 'BARANG HILANG' : 'BARANG DITEMUKAN'}
            </span>

            {item.isVerified && (
              <span className="p-1 bg-blue-600 text-white rounded-full shadow-lg" title="Terverifikasi oleh Admin">
                <ShieldCheck className="w-4 h-4" />
              </span>
            )}
          </div>

          {/* Action Icons Floating Right */}
          <div className="absolute top-3 right-3 flex items-center gap-2">
            <button
              onClick={handleShare}
              className="p-2.5 bg-slate-900/60 hover:bg-slate-900 text-white rounded-full backdrop-blur-xs transition cursor-pointer shadow-md"
              title="Bagikan Laporan"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => toggleBookmark(item.id)}
              className="p-2.5 bg-slate-900/60 hover:bg-slate-900 text-white rounded-full backdrop-blur-xs transition cursor-pointer shadow-md"
              title={isBookmarked ? 'Hapus dari Simpanan' : 'Simpan Laporan'}
            >
              {isBookmarked ? <BookmarkCheck className="w-4 h-4 text-amber-400" /> : <Bookmark className="w-4 h-4 text-white" />}
            </button>
          </div>
        </div>

        {/* Content Container */}
        <div className="p-4 space-y-4">
          {/* Title & Status */}
          <div className="bg-white dark:bg-slate-800 p-4 rounded-3xl border border-slate-200/80 dark:border-slate-700/80 shadow-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                Kategori: {item.category}
              </span>
              <span
                className={`text-xs font-bold px-3 py-1 rounded-full border ${
                  item.status === 'Sudah kembali'
                    ? 'bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-900 dark:text-blue-200'
                    : item.status === 'Menunggu pemilik'
                    ? 'bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-900 dark:text-emerald-200'
                    : 'bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-900 dark:text-amber-200'
                }`}
              >
                {item.status}
              </span>
            </div>

            <h1 className="text-xl font-extrabold text-slate-900 dark:text-white leading-tight">{item.title}</h1>

            <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-700/60">
              <div className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                <span className="font-medium text-slate-700 dark:text-slate-300">{item.location}</span>
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span>{item.date}</span>
              </div>
              <div className="flex items-center gap-1 ml-auto">
                <Eye className="w-3.5 h-3.5 text-slate-400" />
                <span>{item.views} dilihat</span>
              </div>
            </div>
          </div>

          {/* Description Card */}
          <div className="bg-white dark:bg-slate-800 p-4 rounded-3xl border border-slate-200/80 dark:border-slate-700/80 shadow-xs space-y-2">
            <h2 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Deskripsi Lengkap</h2>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
              {item.description}
            </p>
          </div>

          {/* Reporter & Contact Info */}
          <div className="bg-white dark:bg-slate-800 p-4 rounded-3xl border border-slate-200/80 dark:border-slate-700/80 shadow-xs space-y-3">
            <h2 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Informasi Pelapor / Penemu</h2>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300 font-bold flex items-center justify-center text-sm">
                {item.reporterName.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-xs font-bold text-slate-900 dark:text-white truncate">{item.reporterName}</h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1">
                  <Phone className="w-3 h-3 text-emerald-500" /> WhatsApp: {item.whatsappNumber}
                </p>
              </div>
            </div>

            {/* Primary Action Button: WhatsApp */}
            <button
              onClick={handleContactWhatsApp}
              className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl text-xs shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Hubungi via WhatsApp</span>
            </button>
          </div>

          {/* QR Code Handover & Status Actions Card */}
          <div className="bg-white dark:bg-slate-800 p-4 rounded-3xl border border-slate-200/80 dark:border-slate-700/80 shadow-xs space-y-3">
            <h2 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Verifikasi Serah Terima</h2>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={() => setShowQRModal(true)}
                className="py-3 px-3 bg-blue-50 dark:bg-blue-950/40 hover:bg-blue-100 dark:hover:bg-blue-900/50 border border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-200 font-bold rounded-2xl text-xs flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <QrCode className="w-4 h-4 text-blue-600" />
                <span>Tampilkan QR Code</span>
              </button>

              {item.status !== 'Sudah kembali' ? (
                <button
                  onClick={() => markItemAsReturned(item.id)}
                  className="py-3 px-3 bg-emerald-50 dark:bg-emerald-950/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 font-bold rounded-2xl text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Sudah Kembali</span>
                </button>
              ) : (
                <div className="py-3 px-3 bg-slate-100 dark:bg-slate-700/50 text-slate-500 rounded-2xl text-[11px] font-bold flex items-center justify-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Selesai</span>
                </div>
              )}
            </div>

            <div className="pt-2 text-center">
              <button
                onClick={() => setShowAbuseModal(true)}
                className="text-[11px] text-slate-400 hover:text-rose-600 flex items-center justify-center gap-1 mx-auto hover:underline cursor-pointer"
              >
                <AlertOctagon className="w-3.5 h-3.5" />
                <span>Laporkan Penyalahgunaan Laporan Ini</span>
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* QR Code Modal */}
      {showQRModal && <QRCodeModal item={item} onClose={() => setShowQRModal(false)} />}

      {/* Report Abuse Modal */}
      {showAbuseModal && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 w-full max-w-sm shadow-2xl border border-slate-200 dark:border-slate-700">
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">Laporkan Penyalahgunaan</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
              Bantu tim admin kami menjaga platform tetap aman dari penipuan atau laporan palsu.
            </p>

            <form onSubmit={handleReportAbuseSubmit} className="flex flex-col gap-3">
              <textarea
                value={abuseReason}
                onChange={(e) => setAbuseReason(e.target.value)}
                rows={3}
                placeholder="Tuliskan alasan laporan (contoh: Laporan palsu, spam, informasi kontak penipu)..."
                className="w-full p-3 bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-2xl text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-rose-500 resize-none"
              />

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowAbuseModal(false)}
                  className="flex-1 py-2.5 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-semibold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-rose-600 text-white rounded-xl text-xs font-semibold hover:bg-rose-700"
                >
                  Kirim Laporan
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
