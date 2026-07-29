import React, { useState } from 'react';
import { X, QrCode, Camera, CheckCircle2, AlertCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface QRScannerModalProps {
  onClose: () => void;
}

export const QRScannerModal: React.FC<QRScannerModalProps> = ({ onClose }) => {
  const { verifyQRCodeHandover, items } = useApp();
  const [inputCode, setInputCode] = useState('');
  const [scannedResult, setScannedResult] = useState<{ success: boolean; message: string; itemTitle?: string } | null>(null);

  const handleVerify = (codeToVerify: string) => {
    if (!codeToVerify.trim()) return;
    const result = verifyQRCodeHandover(codeToVerify.trim());
    setScannedResult({
      success: result.success,
      message: result.message,
      itemTitle: result.item?.title,
    });
  };

  const handleQuickSimulateScan = (itemQr: string) => {
    setInputCode(itemQr);
    handleVerify(itemQr);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 w-full max-w-sm shadow-2xl border border-slate-200 dark:border-slate-700 relative flex flex-col">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-white rounded-full transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 rounded-2xl">
            <Camera className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Scan QR Code Serah Terima</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Verifikasi pengembalian barang secara aman.</p>
          </div>
        </div>

        {/* Simulated Camera Viewfinder */}
        <div className="relative aspect-square w-full bg-slate-900 rounded-2xl overflow-hidden mb-4 border-2 border-blue-500/40 flex flex-col items-center justify-center text-center p-4">
          <div className="absolute inset-8 border-2 border-dashed border-blue-400/80 rounded-xl animate-pulse flex items-center justify-center">
            <QrCode className="w-16 h-16 text-blue-400/40" />
          </div>
          <p className="text-xs text-slate-300 z-10 bg-slate-900/80 px-3 py-1 rounded-full border border-slate-700">
            Arahkan kamera ke QR Code barang
          </p>
        </div>

        {/* Manual Input Fallback */}
        <div className="mb-4">
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Atau Masukkan Kode QR Manual:
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={inputCode}
              onChange={(e) => setInputCode(e.target.value)}
              placeholder="Contoh: LF-QR-ITEM-1-8932"
              className="flex-1 bg-slate-100 dark:bg-slate-700/60 border border-slate-200 dark:border-slate-600 rounded-xl px-3 py-2 text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={() => handleVerify(inputCode)}
              className="px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold transition cursor-pointer"
            >
              Verifikasi
            </button>
          </div>
        </div>

        {/* Quick Demo Test Buttons */}
        <div className="mb-4 bg-slate-50 dark:bg-slate-700/30 p-2.5 rounded-xl border border-slate-100 dark:border-slate-700">
          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1.5">
            Coba Scan Cepat (Laporan yang Tersedia):
          </p>
          <div className="flex flex-wrap gap-1.5">
            {items.slice(0, 3).map((item) => (
              <button
                key={item.id}
                onClick={() => handleQuickSimulateScan(item.qrCode)}
                className="text-[10px] bg-white dark:bg-slate-600 border border-slate-200 dark:border-slate-500 text-slate-700 dark:text-slate-200 px-2 py-1 rounded-lg hover:border-blue-500 transition cursor-pointer"
              >
                {item.title.substring(0, 15)}...
              </button>
            ))}
          </div>
        </div>

        {/* Result Message */}
        {scannedResult && (
          <div
            className={`p-3 rounded-2xl mb-3 flex items-start gap-2.5 text-xs font-medium ${
              scannedResult.success
                ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800'
                : 'bg-rose-50 dark:bg-rose-950/60 text-rose-800 dark:text-rose-200 border border-rose-200 dark:border-rose-800'
            }`}
          >
            {scannedResult.success ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
            )}
            <div>
              {scannedResult.itemTitle && <p className="font-bold">{scannedResult.itemTitle}</p>}
              <p>{scannedResult.message}</p>
            </div>
          </div>
        )}

        <button
          onClick={onClose}
          className="w-full py-2.5 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 font-semibold rounded-xl text-xs transition cursor-pointer"
        >
          Tutup Scanner
        </button>
      </div>
    </div>
  );
};
