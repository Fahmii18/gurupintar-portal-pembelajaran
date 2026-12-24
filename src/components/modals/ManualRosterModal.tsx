import React, { useState } from 'react';
import { StudentAttendanceItem } from '../../types';
import { INITIAL_STUDENTS_ROSTER } from '../../data/mockData';

interface ManualRosterModalProps {
  isOpen: boolean;
  onClose: () => void;
  classNameTitle: string;
  onSave: (stats: { hadir: number; sakit: number; izin: number; alpa: number }) => void;
}

export const ManualRosterModal: React.FC<ManualRosterModalProps> = ({
  isOpen,
  onClose,
  classNameTitle,
  onSave,
}) => {
  const [roster, setRoster] = useState<StudentAttendanceItem[]>(INITIAL_STUDENTS_ROSTER);

  if (!isOpen) return null;

  const handleSetStatus = (id: string, status: 'H' | 'S' | 'I' | 'A') => {
    setRoster((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status } : s))
    );
  };

  const handleMarkAllPresent = () => {
    setRoster((prev) => prev.map((s) => ({ ...s, status: 'H' })));
  };

  const handleSave = () => {
    const hadir = roster.filter((s) => s.status === 'H').length;
    const sakit = roster.filter((s) => s.status === 'S').length;
    const izin = roster.filter((s) => s.status === 'I').length;
    const alpa = roster.filter((s) => s.status === 'A').length;

    onSave({ hadir, sakit, izin, alpa });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#213145]/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-white w-full max-w-md max-h-[85vh] rounded-t-3xl sm:rounded-3xl p-4 sm:p-6 flex flex-col shadow-2xl animate-in slide-in-from-bottom duration-200 overflow-hidden">
        {/* Header */}
        <div className="flex flex-col items-center mb-2 flex-shrink-0">
          <div className="w-12 h-1 bg-[#c4c5d5] rounded-full mb-3 sm:hidden" />
          <div className="flex items-center justify-between w-full">
            <div>
              <span className="text-xs text-[#006a61] font-bold uppercase tracking-wider">
                Ceklis Manual Siswa
              </span>
              <h3 className="font-headline text-[18px] text-[#0b1c30] font-bold">
                {classNameTitle || 'XI MIPA 3'} ({roster.length} Siswa)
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

        {/* Quick Action: Tandai Semua Hadir */}
        <div className="flex items-center justify-between py-2 px-3 bg-[#eff4ff] rounded-xl mb-3 flex-shrink-0">
          <span className="text-xs text-[#0b1c30] font-medium">Isi Otomatis Cepat:</span>
          <button
            onClick={handleMarkAllPresent}
            type="button"
            className="px-3 py-1.5 rounded-lg bg-[#006a61] text-white text-xs font-semibold flex items-center gap-1 active:scale-95 transition-all shadow-xs"
          >
            <span className="material-symbols-outlined text-[15px]">done_all</span>
            <span>Semua Hadir</span>
          </button>
        </div>

        {/* Scrollable Student List */}
        <div className="flex-1 overflow-y-auto space-y-2 pr-1 no-scrollbar">
          {roster.map((student) => {
            const initials = student.name
              .split(' ')
              .map((n) => n[0])
              .join('')
              .slice(0, 2);

            return (
              <div
                key={student.id}
                className="p-2.5 rounded-xl bg-white border border-[#c4c5d5]/30 flex items-center justify-between gap-2 shadow-[0_1px_4px_rgba(11,28,48,0.03)]"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-full bg-[#dde1ff] text-[#001453] text-xs flex items-center justify-center font-bold flex-shrink-0">
                    {initials}
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-semibold text-[#0b1c30] block truncate">
                      {student.name}
                    </span>
                    <span className="text-[10px] text-[#757684]">
                      NISN: {student.nisn}
                    </span>
                  </div>
                </div>

                {/* H, S, I, A buttons */}
                <div className="flex gap-1 flex-shrink-0">
                  <button
                    type="button"
                    onClick={() => handleSetStatus(student.id, 'H')}
                    className={`w-7 h-7 rounded-lg text-xs font-bold transition-all ${
                      student.status === 'H'
                        ? 'bg-[#006a61] text-white shadow-xs'
                        : 'bg-[#eff4ff] text-[#444653] hover:bg-[#e5eeff]'
                    }`}
                  >
                    H
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSetStatus(student.id, 'S')}
                    className={`w-7 h-7 rounded-lg text-xs font-bold transition-all ${
                      student.status === 'S'
                        ? 'bg-[#ffb95f] text-[#2a1700] shadow-xs'
                        : 'bg-[#eff4ff] text-[#444653] hover:bg-[#e5eeff]'
                    }`}
                  >
                    S
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSetStatus(student.id, 'I')}
                    className={`w-7 h-7 rounded-lg text-xs font-bold transition-all ${
                      student.status === 'I'
                        ? 'bg-[#ffddb8] text-[#4c2e00] shadow-xs'
                        : 'bg-[#eff4ff] text-[#444653] hover:bg-[#e5eeff]'
                    }`}
                  >
                    I
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSetStatus(student.id, 'A')}
                    className={`w-7 h-7 rounded-lg text-xs font-bold transition-all ${
                      student.status === 'A'
                        ? 'bg-[#ba1a1a] text-white shadow-xs'
                        : 'bg-[#eff4ff] text-[#444653] hover:bg-[#e5eeff]'
                    }`}
                  >
                    A
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Sticky Save Bar */}
        <div className="pt-3 mt-2 flex-shrink-0">
          <button
            type="button"
            onClick={handleSave}
            className="w-full h-12 rounded-xl bg-[#00288e] text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-[0_4px_12px_rgba(0,40,142,0.2)] active:scale-98 transition-transform"
          >
            <span className="material-symbols-outlined text-[20px]">save</span>
            <span>Simpan Presensi Kelas</span>
          </button>
        </div>
      </div>
    </div>
  );
};
