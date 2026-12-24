import React, { useState } from 'react';
import { TaskItem } from '../../types';

interface TeacherTasksProps {
  tasks: TaskItem[];
  onOpenQuickGrade: (title: string, classGroup: string) => void;
  onShowToast: (msg: string) => void;
}

export const TeacherTasks: React.FC<TeacherTasksProps> = ({
  tasks,
  onOpenQuickGrade,
  onShowToast,
}) => {
  const [activeCategory, setActiveCategory] = useState<'pending' | 'active' | 'completed'>('pending');
  const [selectedClass, setSelectedClass] = useState('all');
  const [sortBy, setSortBy] = useState<'deadline' | 'pending' | 'total'>('deadline');

  const filteredTasks = tasks
    .filter((task) => {
      if (activeCategory === 'pending') {
        if (task.category !== 'pending') return false;
      } else if (activeCategory === 'active') {
        // Simulated other categories
        return false;
      } else if (activeCategory === 'completed') {
        return false;
      }
      if (selectedClass !== 'all' && !task.classGroup.includes(selectedClass)) {
        return false;
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'deadline') return a.daysRemaining - b.daysRemaining;
      if (sortBy === 'pending') return b.pendingCount - a.pendingCount;
      if (sortBy === 'total') return b.submittedCount - a.submittedCount;
      return 0;
    });

  return (
    <div className="flex flex-col w-full pb-8">
      {/* Hero Review Queue Summary Module */}
      <section className="px-4 pt-3 pb-2">
        <div className="relative overflow-hidden bg-[#00288e] text-white rounded-2xl p-4 shadow-md">
          {/* Decorative Backdrop */}
          <div className="absolute -right-6 -bottom-8 w-36 h-36 rounded-full bg-[#1e40af]/50 pointer-events-none blur-xl" />
          <div className="absolute right-6 top-2 opacity-10 pointer-events-none">
            <span className="material-symbols-outlined text-[90px]">assignment_turned_in</span>
          </div>

          <div className="relative z-10 flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#ffddb8] text-[#2a1700] text-xs font-bold">
                <span className="material-symbols-outlined text-[14px]">timer</span>
                <span>Deadline Evaluasi: 2 Hari Lagi</span>
              </span>
              <span className="text-xs text-[#b8c4ff] font-medium">Semester Ganjil</span>
            </div>

            <div>
              <h1 className="font-headline text-[24px] sm:text-[28px] font-bold tracking-tight text-white leading-tight">
                12 Pengumpulan
              </h1>
              <p className="text-xs text-[#dde1ff] mt-0.5">
                Menunggu penilaian dan umpan balik personal dari Anda
              </p>
            </div>

            {/* 3-Metric Horizontal Summary Module */}
            <div className="grid grid-cols-3 gap-2 pt-1">
              <div className="bg-white/15 backdrop-blur-md rounded-xl p-2.5 flex flex-col">
                <span className="font-headline text-lg sm:text-xl font-bold text-white leading-tight">
                  102
                </span>
                <span className="text-[10px] uppercase text-[#b8c4ff] tracking-wider font-semibold mt-0.5">
                  Total Masuk
                </span>
              </div>
              <div className="bg-[#6b4200]/80 backdrop-blur-md rounded-xl p-2.5 flex flex-col shadow-xs border border-[#ffb95f]/30">
                <span className="font-headline text-lg sm:text-xl font-bold text-[#ffa929] leading-tight">
                  12
                </span>
                <span className="text-[10px] uppercase text-[#ffddb8] tracking-wider font-semibold mt-0.5">
                  Perlu Nilai
                </span>
              </div>
              <div className="bg-white/15 backdrop-blur-md rounded-xl p-2.5 flex flex-col">
                <span className="font-headline text-lg sm:text-xl font-bold text-[#89f5e7] leading-tight">
                  83.4
                </span>
                <span className="text-[10px] uppercase text-[#b8c4ff] tracking-wider font-semibold mt-0.5">
                  Rata-Rata
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Segmentation Navigation Tabs */}
      <section className="px-4 mt-2">
        <div className="flex items-center gap-1 bg-[#dce9ff] p-1 rounded-2xl">
          <button
            onClick={() => {
              setActiveCategory('pending');
              onShowToast('Menampilkan 12 tugas yang memerlukan evaluasi pengajar');
            }}
            className={`flex-1 py-2 px-1 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
              activeCategory === 'pending'
                ? 'bg-white text-[#00288e] shadow-xs'
                : 'text-[#444653] hover:text-[#0b1c30]'
            }`}
            type="button"
          >
            <span>Perlu Dinilai</span>
            <span className="px-1.5 py-0.5 rounded-full bg-[#ffddb8] text-[#2a1700] text-[10px] font-bold">
              12
            </span>
          </button>

          <button
            onClick={() => {
              setActiveCategory('active');
              onShowToast('Menampilkan 5 penugasan yang masih dalam masa pengerjaan siswa');
            }}
            className={`flex-1 py-2 px-1 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
              activeCategory === 'active'
                ? 'bg-white text-[#00288e] shadow-xs'
                : 'text-[#444653] hover:text-[#0b1c30]'
            }`}
            type="button"
          >
            <span>Sedang Berjalan</span>
            <span className="px-1.5 py-0.5 rounded-full bg-[#e5eeff] text-[#001453] text-[10px] font-bold">
              5
            </span>
          </button>

          <button
            onClick={() => {
              setActiveCategory('completed');
              onShowToast('Menampilkan 28 penugasan yang selesai dinilai');
            }}
            className={`flex-1 py-2 px-1 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
              activeCategory === 'completed'
                ? 'bg-white text-[#00288e] shadow-xs'
                : 'text-[#444653] hover:text-[#0b1c30]'
            }`}
            type="button"
          >
            <span>Selesai</span>
            <span className="px-1.5 py-0.5 rounded-full bg-[#e5eeff] text-[#444653] text-[10px] font-bold">
              28
            </span>
          </button>
        </div>
      </section>

      {/* Filter & Sort Quick Toolstrip */}
      <section className="px-4 mt-3 flex items-center justify-between gap-2">
        <div className="relative flex-1">
          <select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            className="w-full h-10 pl-3 pr-8 bg-white text-[#0b1c30] text-xs font-semibold rounded-xl appearance-none shadow-xs border border-[#c4c5d5]/30 focus:outline-none focus:ring-2 focus:ring-[#00288e]/20"
          >
            <option value="all">Semua Kelas Terdaftar</option>
            <option value="X MIPA 1">X MIPA 1 (Matematika Wajib)</option>
            <option value="XI MIPA 3">XI MIPA 3 (Matematika Peminatan)</option>
            <option value="XII IPS 1">XII IPS 1 (Statistika Terapan)</option>
          </select>
          <span className="material-symbols-outlined text-[#757684] absolute right-2.5 top-2.5 pointer-events-none text-[20px]">
            expand_more
          </span>
        </div>

        <div className="relative w-40 sm:w-48">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="w-full h-10 pl-3 pr-8 bg-white text-[#0b1c30] text-xs font-semibold rounded-xl appearance-none shadow-xs border border-[#c4c5d5]/30 focus:outline-none focus:ring-2 focus:ring-[#00288e]/20"
          >
            <option value="deadline">Tenggat Terdekat</option>
            <option value="pending">Belum Dinilai Terbanyak</option>
            <option value="total">Total Terkumpul</option>
          </select>
          <span className="material-symbols-outlined text-[#757684] absolute right-2.5 top-2.5 pointer-events-none text-[20px]">
            sort
          </span>
        </div>
      </section>

      {/* Main Tasks Evaluation List */}
      <section className="px-4 mt-3 flex flex-col gap-3">
        {filteredTasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-8 bg-white rounded-2xl text-center shadow-xs border border-[#c4c5d5]/30">
            <div className="w-14 h-14 rounded-full bg-[#eff4ff] flex items-center justify-center text-[#00288e] mb-2">
              <span className="material-symbols-outlined text-[28px]">filter_list_off</span>
            </div>
            <h3 className="font-headline text-sm font-bold text-[#0b1c30]">
              Tidak Ada Tugas Ditemukan
            </h3>
            <p className="text-xs text-[#444653] mt-1 max-w-xs">
              Tidak ada penugasan yang sesuai dengan filter kelas atau kategori yang dipilih saat ini.
            </p>
            <button
              onClick={() => {
                setSelectedClass('all');
                setSortBy('deadline');
                setActiveCategory('pending');
              }}
              className="mt-3 px-4 py-2 rounded-xl bg-[#e5eeff] text-[#00288e] text-xs font-semibold hover:bg-[#dce9ff]"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          filteredTasks.map((task) => (
            <div
              key={task.id}
              className="bg-white rounded-2xl p-4 shadow-sm border border-[#c4c5d5]/30 flex flex-col gap-2.5 transition-all hover:border-[#00288e]/30"
            >
              {/* Top Meta: Subject & Status Badges */}
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      task.type === 'Tugas'
                        ? 'bg-[#1e40af]'
                        : task.type === 'Kuis'
                        ? 'bg-[#006a61]'
                        : 'bg-[#6b4200]'
                    }`}
                  />
                  <span className="text-[11px] text-[#444653] font-bold uppercase tracking-wider">
                    {task.subject}
                  </span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-[#ffddb8] text-[#4c2e00] text-[11px] font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ffa929]" />
                  {task.pendingBadge}
                </span>
              </div>

              {/* Card Title & Class Group */}
              <div>
                <h2 className="font-headline text-[16px] font-bold text-[#0b1c30] leading-snug">
                  {task.title}
                </h2>
                <div className="flex items-center gap-2 mt-1 text-[#444653] text-xs flex-wrap">
                  <span className="inline-flex items-center gap-1 text-[#00288e] font-semibold">
                    <span className="material-symbols-outlined text-[15px]">school</span>
                    Kelas {task.classGroup}
                  </span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1 text-xs">
                    <span className="material-symbols-outlined text-[15px] text-[#ba1a1a]">
                      event
                    </span>
                    {task.deadlineText}
                  </span>
                </div>
              </div>

              {/* Submission Progress Bar & Student Stats */}
              <div className="bg-[#eff4ff] p-3 rounded-xl border border-[#d3e4fe]">
                <div className="flex justify-between items-center text-xs mb-1.5">
                  <span className="font-semibold text-[#0b1c30] flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px] text-[#006a61]">
                      file_present
                    </span>
                    Pengumpulan Siswa
                  </span>
                  <span className="text-xs font-bold text-[#0b1c30]">
                    {task.submittedCount}{' '}
                    <span className="text-[#444653] font-normal">
                      / {task.totalStudents} Siswa
                    </span>
                  </span>
                </div>

                {/* Segmented Colored Bar Gauge */}
                <div className="w-full h-2.5 bg-[#dce9ff] rounded-full overflow-hidden flex">
                  <div
                    className="bg-[#006a61] h-full"
                    style={{
                      width: `${(task.gradedCount / task.totalStudents) * 100}%`,
                    }}
                    title={`${task.gradedCount} Selesai Dinilai`}
                  />
                  <div
                    className="bg-[#ffb95f] h-full"
                    style={{
                      width: `${(task.pendingCount / task.totalStudents) * 100}%`,
                    }}
                    title={`${task.pendingCount} Belum Dinilai`}
                  />
                  <div
                    className="bg-[#c4c5d5] h-full"
                    style={{
                      width: `${(task.unsubmittedCount / task.totalStudents) * 100}%`,
                    }}
                    title={`${task.unsubmittedCount} Belum Mengumpulkan`}
                  />
                </div>

                <div className="flex items-center justify-between mt-2 text-[10px] text-[#444653] font-semibold flex-wrap gap-1">
                  <div className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-[#006a61]" />
                    <span>{task.gradedCount} Dinilai</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-[#ffb95f]" />
                    <span className="text-[#6b4200] font-bold">
                      {task.pendingCount} Menunggu
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-[#c4c5d5]" />
                    <span>{task.unsubmittedCount} Belum Kirim</span>
                  </div>
                </div>
              </div>

              {/* Quick Action CTA Bar */}
              <div className="pt-1 flex items-center gap-2">
                <button
                  onClick={() => onOpenQuickGrade(task.title, `Kelas ${task.classGroup}`)}
                  className={`flex-1 h-11 px-3 rounded-xl text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-all ${
                    task.type === 'Kuis'
                      ? 'bg-[#006a61] hover:bg-[#005049]'
                      : 'bg-[#00288e] hover:bg-[#1e40af]'
                  }`}
                  type="button"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    {task.type === 'Kuis' ? 'rate_review' : 'draw'}
                  </span>
                  <span>
                    {task.type === 'Kuis'
                      ? 'Koreksi Jawaban Esai'
                      : task.type === 'Praktikum'
                      ? `Review Laporan (${task.pendingCount})`
                      : 'Koreksi Cepat (Grade)'}
                  </span>
                </button>

                <button
                  onClick={() => onShowToast(`Melihat detail penugasan: ${task.title}`)}
                  className="w-11 h-11 flex items-center justify-center rounded-xl bg-[#e5eeff] text-[#444653] hover:text-[#0b1c30] hover:bg-[#dce9ff] transition-colors flex-shrink-0"
                  type="button"
                >
                  <span className="material-symbols-outlined text-[20px]">more_vert</span>
                </button>
              </div>
            </div>
          ))
        )}
      </section>
    </div>
  );
};
