import React, { useState, useEffect } from 'react';

interface AttendanceQrModalProps {
  isOpen: boolean;
  onClose: () => void;
  classNameTitle: string;
  onSwitchToManual: () => void;
}

export const AttendanceQrModal: React.FC<AttendanceQrModalProps> = ({
  isOpen,
  onClose,
  classNameTitle,
  onSwitchToManual,
}) => {
  const [secondsLeft, setSecondsLeft] = useState(14 * 60 + 52);

  useEffect(() => {
    if (!isOpen) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [isOpen]);

  if (!isOpen) return null;

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const timeFormatted = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  return (
    <div className="fixed inset-0 z-50 bg-[#213145]/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl p-6 shadow-2xl flex flex-col items-center text-center animate-in slide-in-from-bottom duration-200">
        <div className="w-12 h-1.5 bg-[#c4c5d5] rounded-full mb-3 sm:hidden" />

        <div className="flex items-center justify-between w-full mb-3">
          <div className="text-left">
            <span className="px-2.5 py-0.5 rounded-full bg-[#ffddb8] text-[#4c2e00] text-[10px] font-bold uppercase tracking-wider">
              QR Dinamis Aktif
            </span>
            <h3 className="font-headline text-[18px] text-[#0b1c30] font-bold mt-1">
              Sesi Presensi {classNameTitle || 'XI MIPA 3'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-[#eff4ff] flex items-center justify-center text-[#444653] hover:bg-[#dce9ff]"
            type="button"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* SVG QR Code Simulation */}
        <div className="p-4 bg-[#f8f9ff] rounded-2xl my-2 flex flex-col items-center border border-[#d3e4fe]">
          <svg className="w-48 h-48 text-[#0b1c30]" viewBox="0 0 100 100" fill="currentColor">
            <path d="M5,5 h30 v30 h-30 z M10,10 v20 h20 v-20 z M15,15 h10 v10 h-10 z" />
            <path d="M65,5 h30 v30 h-30 z M70,10 v20 h20 v-20 z M75,15 h10 v10 h-10 z" />
            <path d="M5,65 h30 v30 h-30 z M10,70 v20 h20 v-20 z M15,75 h10 v10 h-10 z" />
            <path d="M42,10 h6 v15 h-6 z M52,10 h6 v8 h-6 z M42,30 h16 v6 h-16 z" />
            <path d="M10,42 h15 v6 h-15 z M30,42 h8 v15 h-8 z M22,52 h6 v15 h-6 z" />
            <path d="M45,45 h10 v10 h-10 z M60,45 h8 v6 h-8 z M75,45 h15 v6 h-15 z" />
            <path d="M45,60 h6 v20 h-6 z M58,60 h12 v6 h-12 z M75,58 h18 v8 h-18 z" />
            <path d="M60,75 h10 v15 h-10 z M78,75 h12 v15 h-12 z M45,85 h8 v8 h-8 z" />
          </svg>

          {/* Countdown timer */}
          <div className="flex items-center gap-1.5 mt-3 px-3 py-1 rounded-full bg-[#ffdad6] text-[#ba1a1a] text-xs font-bold">
            <span className="material-symbols-outlined text-[15px]">timer</span>
            <span>{timeFormatted} tersisa</span>
          </div>
        </div>

        <p className="text-xs text-[#444653] max-w-xs mb-4">
          Minta siswa membuka aplikasi GuruPintar Siswa dan arahkan kamera ke kode QR ini.
        </p>

        <div className="flex gap-2 w-full">
          <button
            onClick={() => {
              onClose();
              onSwitchToManual();
            }}
            className="flex-1 h-11 rounded-xl bg-[#e5eeff] text-[#00288e] text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-[#dce9ff] transition-all"
            type="button"
          >
            <span className="material-symbols-outlined text-[18px]">rule</span>
            <span>Beralih ke Manual</span>
          </button>
          <button
            onClick={onClose}
            className="flex-1 h-11 rounded-xl bg-[#00288e] text-white text-xs font-semibold hover:bg-[#1e40af] transition-all"
            type="button"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
