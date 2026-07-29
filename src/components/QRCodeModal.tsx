import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { ReportItem } from '../types';
import { X, Download, Share2, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface QRCodeModalProps {
  item: ReportItem;
  onClose: () => void;
}

export const QRCodeModal: React.FC<QRCodeModalProps> = ({ item, onClose }) => {
  const { showToast } = useApp();

  const handleCopyCode = () => {
    navigator.clipboard.writeText(item.qrCode);
    showToast('Kode verifikasi disalin ke clipboard!');
  };

  return (
    <div className="fixed inset-0 bg-slate-900/75 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 w-full max-w-sm shadow-2xl border border-slate-200 dark:border-slate-700 text-center relative flex flex-col items-center">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-white rounded-full transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-3">
          <ShieldCheck className="w-6 h-6" />
        </div>

        <h3 className="text-lg font-bold text-slate-900 dark:text-white">QR Code Serah Terima</h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 mb-4">
          Tunjukkan QR Code ini kepada penemu/pemilik barang untuk melakukan verifikasi serah terima secara aman.
        </p>

        {/* QR Canvas Container */}
        <div className="p-4 bg-white rounded-2xl border-2 border-slate-100 shadow-inner mb-3">
          <QRCodeSVG value={item.qrCode} size={180} level="H" includeMargin={true} />
        </div>

        <div className="bg-slate-100 dark:bg-slate-700/50 px-3 py-1.5 rounded-lg text-xs font-mono font-bold text-slate-700 dark:text-slate-200 mb-4 tracking-wider flex items-center gap-2">
          <span>{item.qrCode}</span>
          <button onClick={handleCopyCode} className="text-blue-600 dark:text-blue-400 text-[11px] underline cursor-pointer">
            Salin
          </button>
        </div>

        <div className="w-full flex items-center gap-2">
          <button
            onClick={handleCopyCode}
            className="flex-1 py-2.5 px-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-md transition cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Bagikan QR</span>
          </button>
          <button
            onClick={onClose}
            className="py-2.5 px-4 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 font-semibold rounded-xl text-xs transition cursor-pointer"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
