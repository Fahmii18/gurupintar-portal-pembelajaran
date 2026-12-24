import React from 'react';

interface ToastProps {
  message: string | null;
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <div className="fixed top-20 left-4 right-4 max-w-md mx-auto z-50 bg-[#213145] text-[#eaf1ff] px-4 py-3 rounded-2xl shadow-2xl flex items-center justify-between transition-all duration-300 animate-in fade-in slide-in-from-top-4">
      <div className="flex items-center gap-3 min-w-0">
        <span className="material-symbols-outlined text-[#89f5e7] text-[22px] flex-shrink-0">
          task_alt
        </span>
        <span className="text-[13px] font-medium leading-snug truncate">
          {message}
        </span>
      </div>
      <button
        onClick={onClose}
        className="p-1 text-[#c4c5d5] hover:text-white rounded-lg transition-colors flex-shrink-0 ml-2"
        aria-label="Tutup notifikasi"
      >
        <span className="material-symbols-outlined text-[18px]">close</span>
      </button>
    </div>
  );
};
