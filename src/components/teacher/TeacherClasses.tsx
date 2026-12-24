import React, { useState } from 'react';
import { ClassItem } from '../../types';

interface TeacherClassesProps {
  classes: ClassItem[];
  onOpenCreateClass: () => void;
  onShowToast: (msg: string) => void;
}

export const TeacherClasses: React.FC<TeacherClassesProps> = ({
  classes,
  onOpenCreateClass,
  onShowToast,
}) => {
  const [semesterTab, setSemesterTab] = useState<'active' | 'archive'>('active');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredClasses = classes.filter((c) => {
    if (semesterTab === 'archive') return false; // Simulated empty archive
    const term = searchQuery.toLowerCase().trim();
    if (!term) return true;
    return (
      c.name.toLowerCase().includes(term) ||
      c.grade.toLowerCase().includes(term) ||
      c.code.toLowerCase().includes(term) ||
      c.currentTopic.toLowerCase().includes(term)
    );
  });

  return (
    <div className="flex flex-col w-full pb-8">
      {/* Friendly Educator Greeting & Mini Spark Banner */}
      <div className="px-4 pt-4 pb-2 flex flex-col gap-1">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#86f2e4]/40 text-[#006a61]">
              <span className="material-symbols-outlined text-[15px]">verified</span>
            </span>
            <span className="text-xs text-[#006a61] font-semibold">Tahun Ajaran Aktif</span>
          </div>
          <span className="text-xs text-[#444653] bg-[#e5eeff] px-2.5 py-0.5 rounded-full font-medium">
            {classes.length} Kelas Diampu
          </span>
        </div>
        <div className="flex items-baseline justify-between mt-0.5">
          <h1 className="font-headline text-[24px] sm:text-[28px] text-[#0b1c30] font-bold tracking-tight">
            Kelas Saya
          </h1>
          <span className="text-xs text-[#00288e] font-semibold">Pak Aris, M.Pd.</span>
        </div>
      </div>

      {/* Tab Semester Switcher */}
      <div className="px-4 py-1">
        <div className="bg-[#e5eeff] p-1 rounded-2xl flex items-center shadow-xs">
          <button
            onClick={() => setSemesterTab('active')}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl transition-all text-xs font-semibold ${
              semesterTab === 'active'
                ? 'bg-white text-[#00288e] shadow-[0_1px_4px_rgba(11,28,48,0.08)]'
                : 'text-[#444653] hover:text-[#0b1c30]'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">calendar_month</span>
            <span className="truncate">Genap 2024/2025</span>
          </button>
          <button
            onClick={() => setSemesterTab('archive')}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl transition-all text-xs font-semibold ${
              semesterTab === 'archive'
                ? 'bg-white text-[#00288e] shadow-[0_1px_4px_rgba(11,28,48,0.08)]'
                : 'text-[#444653] hover:text-[#0b1c30]'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">archive</span>
            <span className="truncate">Arsip Kelas</span>
          </button>
        </div>
      </div>

      {/* Search & Add Class Quick Action Toolbar */}
      <div className="px-4 pt-2.5 pb-2 flex items-center gap-2">
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#757684]">
            <span className="material-symbols-outlined text-[20px]">search</span>
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari nama kelas atau topik..."
            className="w-full h-11 pl-10 pr-9 rounded-2xl bg-white text-[#0b1c30] placeholder:text-[#757684] text-xs sm:text-sm shadow-xs focus:outline-none focus:ring-2 focus:ring-[#00288e]/20 transition-all border border-[#c4c5d5]/30"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#757684] hover:text-[#0b1c30]"
            >
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
          )}
        </div>

        <button
          onClick={onOpenCreateClass}
          className="h-11 px-3.5 flex items-center gap-1.5 rounded-2xl bg-[#00288e] text-white text-xs font-semibold shadow-md active:scale-95 transition-transform flex-shrink-0 hover:bg-[#1e40af]"
          type="button"
        >
          <span className="material-symbols-outlined text-[18px]">add</span>
          <span className="hidden sm:inline">Buat Kelas</span>
          <span className="sm:hidden">Tambah</span>
        </button>
      </div>

      {/* Overview Summary Pods */}
      <div className="px-4 py-1.5">
        <div className="bg-[#eff4ff] rounded-2xl p-4 shadow-xs flex items-center justify-between border border-[#d3e4fe]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#dde1ff] flex items-center justify-center text-[#001453]">
              <span className="material-symbols-outlined text-[22px]">groups</span>
            </div>
            <div>
              <div className="font-headline text-[18px] text-[#0b1c30] font-bold">142</div>
              <div className="text-[10px] text-[#444653] uppercase tracking-wider font-semibold">
                Total Peserta Didik
              </div>
            </div>
          </div>
          <div className="h-8 w-px bg-[#c4c5d5]/60" />
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#89f5e7] flex items-center justify-center text-[#005049]">
              <span className="material-symbols-outlined text-[22px]">menu_book</span>
            </div>
            <div>
              <div className="font-headline text-[18px] text-[#0b1c30] font-bold">35</div>
              <div className="text-[10px] text-[#444653] uppercase tracking-wider font-semibold">
                Modul Terbit
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Class Cards List */}
      <div className="px-4 flex flex-col gap-3.5 pt-2">
        {filteredClasses.length === 0 ? (
          <div className="py-12 flex flex-col items-center text-center bg-white rounded-2xl p-6 border border-[#c4c5d5]/30">
            <div className="w-16 h-16 rounded-full bg-[#eff4ff] flex items-center justify-center text-[#757684] mb-3">
              <span className="material-symbols-outlined text-[36px]">inventory_2</span>
            </div>
            <h3 className="font-headline text-base text-[#0b1c30] font-bold">
              {semesterTab === 'archive'
                ? 'Arsip Kelas Belum Ada'
                : 'Tidak Ada Kelas Ditemukan'}
            </h3>
            <p className="text-xs text-[#444653] max-w-xs mt-1">
              {semesterTab === 'archive'
                ? 'Seluruh kelas yang telah selesai pada semester sebelumnya akan disimpan di sini.'
                : 'Coba periksa kata kunci pencarian Anda atau buat kelas baru melalui tombol di atas.'}
            </p>
            {semesterTab === 'archive' ? (
              <button
                onClick={() => setSemesterTab('active')}
                className="mt-4 px-4 py-2 rounded-xl bg-[#e5eeff] text-[#00288e] text-xs font-semibold"
              >
                Lihat Kelas Aktif
              </button>
            ) : (
              <button
                onClick={() => setSearchQuery('')}
                className="mt-4 px-4 py-2 rounded-xl bg-[#e5eeff] text-[#00288e] text-xs font-semibold"
              >
                Reset Pencarian
              </button>
            )}
          </div>
        ) : (
          filteredClasses.map((item) => (
            <article
              key={item.id}
              className="bg-white rounded-2xl p-4 shadow-[0_2px_12px_rgba(11,28,48,0.05)] flex flex-col gap-2.5 transition-all border border-[#c4c5d5]/30 hover:border-[#00288e]/30"
            >
              {/* Header Badge Row */}
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#dde1ff] text-[#001453] text-[11px] font-bold">
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: item.accentColor }}
                    />
                    {item.grade}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#e5eeff] text-[#444653] text-[11px] font-medium">
                    {item.category}
                  </span>
                </div>
                <button
                  onClick={() => onShowToast(`Menu opsi untuk kelas ${item.name}`)}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-[#757684] hover:bg-[#eff4ff] transition-colors"
                  type="button"
                >
                  <span className="material-symbols-outlined text-[20px]">more_vert</span>
                </button>
              </div>

              {/* Class Title & Quick Meta */}
              <div>
                <h2 className="font-headline text-[17px] font-bold text-[#0b1c30] leading-snug">
                  {item.name}
                </h2>
                <p className="text-xs text-[#444653] mt-0.5">
                  Kode: {item.code} • {item.room}
                </p>
              </div>

              {/* Metric Pills Row */}
              <div className="grid grid-cols-3 gap-2 py-1">
                <div className="bg-[#eff4ff] rounded-xl p-2 flex flex-col items-center justify-center text-center">
                  <span className="material-symbols-outlined text-[18px] text-[#00288e] mb-0.5">
                    group
                  </span>
                  <span className="font-headline text-base font-bold text-[#0b1c30] leading-none">
                    {item.studentsCount}
                  </span>
                  <span className="text-[10px] text-[#444653] mt-1 uppercase font-semibold">
                    Siswa
                  </span>
                </div>

                <div className="bg-[#eff4ff] rounded-xl p-2 flex flex-col items-center justify-center text-center">
                  <span className="material-symbols-outlined text-[18px] text-[#006a61] mb-0.5">
                    auto_stories
                  </span>
                  <span className="font-headline text-base font-bold text-[#0b1c30] leading-none">
                    {item.modulesCount}
                  </span>
                  <span className="text-[10px] text-[#444653] mt-1 uppercase font-semibold">
                    Modul
                  </span>
                </div>

                <div className="bg-[#eff4ff] rounded-xl p-2 flex flex-col items-center justify-center text-center">
                  <span className="material-symbols-outlined text-[18px] text-[#6b4200] mb-0.5">
                    pending_actions
                  </span>
                  <span className="font-headline text-base font-bold text-[#4c2e00] leading-none">
                    {item.activeTasksCount}
                  </span>
                  <span className="text-[10px] text-[#444653] mt-1 uppercase font-semibold">
                    Tugas Aktif
                  </span>
                </div>
              </div>

              {/* Curriculum Progress Bar */}
              <div className="bg-[#eff4ff] p-2.5 rounded-xl flex flex-col gap-1.5">
                <div className="flex items-center justify-between text-xs font-semibold text-[#0b1c30]">
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px] text-[#00288e]">
                      analytics
                    </span>
                    <span>Capaian KD / TP</span>
                  </span>
                  <span className="font-bold text-[#00288e]">{item.progressLabel}</span>
                </div>
                <div className="w-full h-2 rounded-full bg-[#e5eeff] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${item.progressPercent}%`,
                      backgroundColor: item.accentColor,
                    }}
                  />
                </div>
              </div>

              {/* Preview Materi Minggu Ini */}
              <div className="bg-[#dce9ff]/40 rounded-xl p-3 flex items-start gap-2.5 border border-[#d3e4fe]">
                <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-[#00288e] flex-shrink-0 shadow-xs">
                  <span className="material-symbols-outlined text-[20px]">play_circle</span>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] uppercase font-bold text-[#00288e] bg-[#dde1ff] px-1.5 py-0.5 rounded">
                      {item.currentWeek}
                    </span>
                    <span className="text-xs text-[#444653] truncate">Materi Terbit</span>
                  </div>
                  <p className="text-xs text-[#0b1c30] font-bold truncate mt-0.5">
                    {item.currentTopic}
                  </p>
                  <div className="flex items-center gap-2 mt-1 text-[11px] text-[#444653] flex-wrap">
                    <span className="flex items-center gap-0.5">
                      <span className="material-symbols-outlined text-[13px]">
                        picture_as_pdf
                      </span>
                      <span>{item.materials.pdf}</span>
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-0.5">
                      <span className="material-symbols-outlined text-[13px]">
                        smart_display
                      </span>
                      <span>{item.materials.video}</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-1 flex items-center gap-2">
                <button
                  onClick={() => onShowToast(`Membuka kelola materi untuk ${item.name}...`)}
                  className="flex-1 h-11 px-3 rounded-xl bg-[#00288e] text-white text-xs font-semibold flex items-center justify-center gap-1.5 shadow-sm active:scale-98 transition-transform hover:bg-[#1e40af]"
                  type="button"
                >
                  <span className="material-symbols-outlined text-[18px]">menu_book</span>
                  <span>Kelola Materi</span>
                </button>
                <button
                  onClick={() => onShowToast(`Menampilkan daftar ${item.studentsCount} siswa kelas ${item.grade}...`)}
                  className="h-11 px-3 rounded-xl bg-[#e5eeff] text-[#0b1c30] text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-[#dce9ff] active:scale-98 transition-colors"
                  type="button"
                >
                  <span className="material-symbols-outlined text-[18px]">group</span>
                  <span>Anggota ({item.studentsCount})</span>
                </button>
              </div>
            </article>
          ))
        )}
      </div>

      {/* Bottom Tip Banner */}
      <div className="px-4 pt-4">
        <div className="bg-gradient-to-r from-[#00288e]/10 via-[#006a61]/10 to-[#00288e]/5 rounded-2xl p-4 flex items-start gap-3 border border-[#c4c5d5]/30">
          <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center text-[#00288e] flex-shrink-0 shadow-xs">
            <span className="material-symbols-outlined text-[20px]">lightbulb</span>
          </div>
          <div className="min-w-0">
            <h4 className="text-xs text-[#0b1c30] font-bold">Tips Pembelajaran Merdeka</h4>
            <p className="text-[11px] text-[#444653] mt-0.5 leading-relaxed">
              Modul ajar interaktif dengan video penjelas memiliki tingkat ketuntasan tugas 35% lebih tinggi pada kelas sains.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
