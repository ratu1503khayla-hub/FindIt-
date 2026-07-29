import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Smartphone, Monitor, Wifi, Battery, Signal } from 'lucide-react';

interface AndroidFrameProps {
  children: React.ReactNode;
}

export const AndroidFrame: React.FC<AndroidFrameProps> = ({ children }) => {
  const { isAndroidFrame, toggleAndroidFrame } = useApp();
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }));
    };
    updateTime();
    const interval = setInterval(updateTime, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex flex-col items-center justify-center p-0 sm:p-4 transition-colors font-sans antialiased selection:bg-blue-500 selection:text-white">
      {/* Top Floating Control Bar */}
      <div className="hidden sm:flex items-center justify-between w-full max-w-4xl mb-3 px-4 text-xs font-medium text-slate-400">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>Aplikasi Mobile Android: <strong className="text-white">Lost & Found</strong></span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={toggleAndroidFrame}
            className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-lg border border-slate-700 transition cursor-pointer"
            title="Ganti Mode Frame Android / Full Web"
          >
            {isAndroidFrame ? (
              <>
                <Monitor className="w-3.5 h-3.5 text-blue-400" />
                <span>Mode Full Web</span>
              </>
            ) : (
              <>
                <Smartphone className="w-3.5 h-3.5 text-emerald-400" />
                <span>Simulasi Android Phone</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Frame Container */}
      <div
        className={`w-full transition-all duration-300 relative flex flex-col ${
          isAndroidFrame
            ? 'sm:max-w-[420px] sm:h-[860px] sm:rounded-[44px] sm:border-[10px] sm:border-slate-800 sm:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7)] sm:ring-1 sm:ring-slate-700 overflow-hidden bg-slate-50 dark:bg-slate-900'
            : 'max-w-5xl h-screen sm:h-[90vh] sm:rounded-2xl sm:border border-slate-700 shadow-2xl overflow-hidden bg-slate-50 dark:bg-slate-900'
        }`}
      >
        {/* Android Top Status Bar (Only visible in Android Frame mode or mobile view) */}
        {isAndroidFrame && (
          <div className="bg-blue-600 dark:bg-slate-950 text-white px-6 py-2.5 flex items-center justify-between text-xs font-semibold select-none z-50 shrink-0 border-b border-blue-700/50 dark:border-slate-800">
            <span>{time || '10:00'}</span>
            {/* Front Camera Punch Hole */}
            <div className="w-3.5 h-3.5 rounded-full bg-slate-900 border border-slate-700 shadow-inner hidden sm:block"></div>
            <div className="flex items-center gap-2 opacity-90">
              <Signal className="w-3.5 h-3.5" />
              <Wifi className="w-3.5 h-3.5" />
              <Battery className="w-4 h-4" />
            </div>
          </div>
        )}

        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto relative flex flex-col scrollbar-thin scrollbar-thumb-slate-300 dark:scrollbar-thumb-slate-700">
          {children}
        </div>

        {/* Android Gesture Home Bar (Only visible in Android Frame mode) */}
        {isAndroidFrame && (
          <div className="bg-slate-50 dark:bg-slate-900 py-1.5 flex justify-center items-center shrink-0 border-t border-slate-200 dark:border-slate-800">
            <div className="w-32 h-1 bg-slate-400 dark:bg-slate-600 rounded-full"></div>
          </div>
        )}
      </div>
    </div>
  );
};
