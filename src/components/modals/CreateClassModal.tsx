import React, { useState } from 'react';
import { ClassItem } from '../../types';

interface CreateClassModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (newClass: Partial<ClassItem>) => void;
}

export const CreateClassModal: React.FC<CreateClassModalProps> = ({
  isOpen,
  onClose,
  onCreate,
}) => {
  const [subjectName, setSubjectName] = useState('');
  const [rombel, setRombel] = useState('');
  const [room, setRoom] = useState('');
  const [category, setCategory] = useState<'Wajib' | 'Peminatan'>('Wajib');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subjectName.trim() || !rombel.trim()) return;

    onCreate({
      name: `${subjectName} - ${rombel}`,
      grade: `Kelas ${rombel}`,
      code: `${subjectName.slice(0, 3).toUpperCase()}-${rombel.replace(/\s+/g, '')}-2025`,
      room: room.trim() ? room : 'Ruang Kelas',
      category: category,
      studentsCount: 36,
      modulesCount: 1,
      activeTasksCount: 1,
      progressPercent: 0,
      progressLabel: '0% Baru',
      currentWeek: 'Minggu ke-1',
      currentTopic: 'Bab 1: Pengenalan & Silabus',
      materials: {
        pdf: 'Silabus Pembelajaran',
        video: 'Video Sambutan',
      },
      accentColor: category === 'Wajib' ? '#00288e' : '#006a61',
    });

    setSubjectName('');
    setRombel('');
    setRoom('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#213145]/40 backdrop-blur-xs p-0 sm:p-4">
      <div className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-6 shadow-2xl flex flex-col gap-4 animate-in slide-in-from-bottom duration-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#dde1ff] flex items-center justify-center text-[#00288e]">
              <span className="material-symbols-outlined text-[20px]">add_circle</span>
            </div>
            <h3 className="font-headline text-[18px] text-[#0b1c30] font-bold">
              Buat Kelas Baru
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#757684] hover:bg-[#e5eeff] transition-colors"
            type="button"
          >
            <span className="material-symbols-outlined text-[22px]">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <div>
            <label className="block text-xs font-semibold text-[#0b1c30] mb-1">
              Mata Pelajaran
            </label>
            <input
              type="text"
              required
              value={subjectName}
              onChange={(e) => setSubjectName(e.target.value)}
              placeholder="Contoh: Matematika Peminatan"
              className="w-full h-11 px-3.5 rounded-xl bg-[#eff4ff] text-[#0b1c30] placeholder:text-[#757684] text-sm focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#00288e]/20 transition-all border border-[#c4c5d5]/30"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-semibold text-[#0b1c30] mb-1">
                Rombel / Kelas
              </label>
              <input
                type="text"
                required
                value={rombel}
                onChange={(e) => setRombel(e.target.value)}
                placeholder="Contoh: X MIPA 3"
                className="w-full h-11 px-3.5 rounded-xl bg-[#eff4ff] text-[#0b1c30] placeholder:text-[#757684] text-sm focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#00288e]/20 transition-all border border-[#c4c5d5]/30"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0b1c30] mb-1">
                Ruangan
              </label>
              <input
                type="text"
                value={room}
                onChange={(e) => setRoom(e.target.value)}
                placeholder="Contoh: Lab Komputer 2"
                className="w-full h-11 px-3.5 rounded-xl bg-[#eff4ff] text-[#0b1c30] placeholder:text-[#757684] text-sm focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#00288e]/20 transition-all border border-[#c4c5d5]/30"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0b1c30] mb-1">
              Kategori Kurikulum
            </label>
            <div className="grid grid-cols-2 gap-2">
              <label
                className={`flex items-center gap-2 p-2.5 rounded-xl cursor-pointer border transition-all ${
                  category === 'Wajib'
                    ? 'bg-[#dde1ff]/40 border-[#00288e] text-[#00288e]'
                    : 'bg-[#eff4ff] border-transparent text-[#0b1c30]'
                }`}
              >
                <input
                  type="radio"
                  name="category"
                  checked={category === 'Wajib'}
                  onChange={() => setCategory('Wajib')}
                  className="accent-[#00288e]"
                />
                <span className="text-xs font-semibold">Wajib</span>
              </label>
              <label
                className={`flex items-center gap-2 p-2.5 rounded-xl cursor-pointer border transition-all ${
                  category === 'Peminatan'
                    ? 'bg-[#86f2e4]/30 border-[#006a61] text-[#006a61]'
                    : 'bg-[#eff4ff] border-transparent text-[#0b1c30]'
                }`}
              >
                <input
                  type="radio"
                  name="category"
                  checked={category === 'Peminatan'}
                  onChange={() => setCategory('Peminatan')}
                  className="accent-[#006a61]"
                />
                <span className="text-xs font-semibold">Peminatan</span>
              </label>
            </div>
          </div>

          <div className="pt-2 flex items-center gap-2 mt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 h-11 rounded-xl bg-[#e5eeff] text-[#0b1c30] text-sm font-semibold hover:bg-[#dce9ff] transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              className="flex-1 h-11 rounded-xl bg-[#00288e] text-white text-sm font-semibold shadow-md active:scale-98 transition-transform"
            >
              Simpan Kelas
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
