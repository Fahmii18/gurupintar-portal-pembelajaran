import React from 'react';

interface AttendanceRekapModalProps {
  isOpen: boolean;
  onClose: () => void;
  onEdit: () => void;
}

export const AttendanceRekapModal: React.FC<AttendanceRekapModalProps> = ({
  isOpen,
  onClose,
  onEdit,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#213145]/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-white w-full max-w-md max-h-[85vh] rounded-t-3xl sm:rounded-3xl p-4 sm:p-6 flex flex-col shadow-2xl animate-in slide-in-from-bottom duration-200 overflow-hidden">
        <div className="flex flex-col items-center mb-3 flex-shrink-0">
          <div className="w-12 h-1 bg-[#c4c5d5] rounded-full mb-3 sm:hidden" />
          <div className="flex items-center justify-between w-full">
            <div>
              <span className="text-xs text-[#006a61] font-bold uppercase tracking-wider">
                Detail Rekap Sesi 1
              </span>
              <h3 className="font-headline text-[18px] text-[#0b1c30] font-bold">
                X MIPA 1 • Fisika Dasar
              </h3>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-[#eff4ff] flex items-center justify-center text-[#444653] hover:text-[#0b1c30]"
              type="button"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>
        </div>

        {/* Breakdown 4 pods */}
        <div className="p-3 rounded-2xl bg-[#eff4ff] mb-4 flex justify-around text-center border border-[#c4c5d5]/30">
          <div>
            <span className="block font-headline text-lg font-bold text-[#006a61]">34</span>
            <span className="text-[10px] text-[#444653] uppercase font-bold">Hadir</span>
          </div>
          <div>
            <span className="block font-headline text-lg font-bold text-[#ffb95f]">1</span>
            <span className="text-[10px] text-[#444653] uppercase font-bold">Sakit</span>
          </div>
          <div>
            <span className="block font-headline text-lg font-bold text-[#ffddb8]">1</span>
            <span className="text-[10px] text-[#444653] uppercase font-bold">Izin</span>
          </div>
          <div>
            <span className="block font-headline text-lg font-bold text-[#ba1a1a]">0</span>
            <span className="text-[10px] text-[#444653] uppercase font-bold">Alpa</span>
          </div>
        </div>

        {/* Specific student notes */}
        <div className="flex-1 overflow-y-auto space-y-2.5 mb-4 pr-1 no-scrollbar">
          <div className="text-xs font-semibold text-[#0b1c30]">
            Catatan Khusus Kehadiran:
          </div>

          <div className="p-3 bg-[#eff4ff] rounded-xl flex items-start gap-2.5 border border-[#c4c5d5]/30">
            <span className="material-symbols-outlined text-[#6b4200] text-[20px] mt-0.5">
              sick
            </span>
            <div>
              <span className="text-xs font-bold text-[#0b1c30] block">
                Nabila Putri (Sakit)
              </span>
              <span className="text-[11px] text-[#444653] leading-relaxed">
                Surat dokter terlampir via portal orang tua. Istirahat 2 hari terhitung sejak hari ini.
              </span>
            </div>
          </div>

          <div className="p-3 bg-[#eff4ff] rounded-xl flex items-start gap-2.5 border border-[#c4c5d5]/30">
            <span className="material-symbols-outlined text-[#00288e] text-[20px] mt-0.5">
              assignment
            </span>
            <div>
              <span className="text-xs font-bold text-[#0b1c30] block">
                Rian Pratama (Izin)
              </span>
              <span className="text-[11px] text-[#444653] leading-relaxed">
                Mewakili sekolah di Olimpiade Sains Kota (OSK Bidang Fisika).
              </span>
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => {
              onClose();
              onEdit();
            }}
            className="flex-1 h-11 rounded-xl bg-[#e5eeff] text-[#00288e] text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-[#dce9ff]"
            type="button"
          >
            <span className="material-symbols-outlined text-[18px]">edit</span>
            <span>Koreksi Absen</span>
          </button>
          <button
            onClick={onClose}
            className="flex-1 h-11 rounded-xl bg-[#00288e] text-white text-xs font-semibold hover:bg-[#1e40af]"
            type="button"
          >
            Selesai
          </button>
        </div>
      </div>
    </div>
  );
};
