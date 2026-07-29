import React from 'react';
import { useApp } from '../context/AppContext';
import { Search, ShieldCheck, ArrowRight, UserCheck } from 'lucide-react';
import { motion } from 'motion/react';

export const SplashScreen: React.FC = () => {
  const { navigateTo, loginAsUser } = useApp();

  return (
    <div className="min-h-full bg-gradient-to-b from-blue-600 via-blue-700 to-slate-900 text-white flex flex-col items-center justify-between p-6 text-center select-none">
      {/* Top Tagline */}
      <div className="pt-8">
        <span className="bg-white/10 backdrop-blur-md text-blue-100 text-xs font-semibold px-3 py-1 rounded-full border border-white/20">
          Aplikasi Penemuan Barang Hilang
        </span>
      </div>

      {/* Hero Central Graphic */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center my-auto py-8"
      >
        <div className="relative mb-6">
          <div className="w-28 h-28 rounded-3xl bg-white/15 backdrop-blur-md flex items-center justify-center border border-white/30 shadow-2xl">
            <Search className="w-14 h-14 text-white" />
          </div>
          <div className="absolute -bottom-2 -right-2 bg-emerald-500 text-white p-2.5 rounded-2xl shadow-lg border-2 border-slate-900">
            <ShieldCheck className="w-6 h-6" />
          </div>
        </div>

        <h1 className="text-3xl font-extrabold tracking-tight text-white mb-2">FindIt!</h1>
        <p className="text-sm text-blue-100 max-w-xs leading-relaxed">
          Laporkan dan temukan kembali barang berharga Anda dengan cepat, aman, dan mudah.
        </p>
      </motion.div>

      {/* Action Buttons */}
      <div className="w-full max-w-xs flex flex-col gap-3 pb-8">
        <button
          onClick={() => navigateTo('login')}
          className="w-full py-3.5 bg-white text-blue-700 hover:bg-blue-50 font-bold rounded-2xl text-sm shadow-xl hover:scale-[1.02] active:scale-95 transition flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>Masuk ke Akun</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <button
          onClick={() => navigateTo('register')}
          className="w-full py-3.5 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold rounded-2xl text-sm transition cursor-pointer"
        >
          Daftar Akun Baru
        </button>

        <button
          onClick={loginAsUser}
          className="text-xs text-blue-200 hover:text-white underline mt-2 flex items-center justify-center gap-1 cursor-pointer"
        >
          <UserCheck className="w-3.5 h-3.5" />
          <span>Masuk Langsung sebagai Mode Tamu (Ahmad Rizky)</span>
        </button>
      </div>
    </div>
  );
};
