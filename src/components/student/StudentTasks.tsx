import React, { useState } from 'react';
import { StudentTask } from '../../types';

interface StudentTasksProps {
  tasks: StudentTask[];
  onOpenSubmitTask: (task: StudentTask) => void;
  onOpenQuizModal: () => void;
  onShowToast: (msg: string) => void;
}

export const StudentTasks: React.FC<StudentTasksProps> = ({
  tasks,
  onOpenSubmitTask,
  onOpenQuizModal,
  onShowToast,
}) => {
  const [activeTab, setActiveTab] = useState<'todo' | 'review' | 'done'>('todo');

  const todoTasks = tasks.filter((t) => t.status === 'todo');
  const reviewTasks = tasks.filter((t) => t.status === 'review');
  const doneTasks = tasks.filter((t) => t.status === 'done');

  const currentList =
    activeTab === 'todo' ? todoTasks : activeTab === 'review' ? reviewTasks : doneTasks;

  return (
    <div className="flex flex-col w-full pb-8">
      {/* Header */}
      <section className="px-4 pt-3 pb-2 flex flex-col gap-1">
        <div className="flex items-center justify-between">
          <span className="text-xs text-[#006a61] font-semibold flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#006a61]" />
            Evaluasi Siswa
          </span>
          <span className="text-xs text-[#ba1a1a] bg-[#ffdad6] px-2.5 py-0.5 rounded-full font-bold">
            {todoTasks.length} Belum Dikirim
          </span>
        </div>
        <h1 className="font-headline text-[24px] sm:text-[28px] font-bold text-[#0b1c30] tracking-tight">
          Tugas & Evaluasi
        </h1>
        <p className="text-xs text-[#444653]">
          Pantau tenggat pengumpulan tugas, kuis online, dan umpan balik nilai dari guru.
        </p>
      </section>

      {/* Segmented Status Tabs */}
      <section className="px-4 py-2">
        <div className="flex items-center gap-1 bg-[#dce9ff] p-1 rounded-2xl">
          <button
            onClick={() => setActiveTab('todo')}
            className={`flex-1 py-2 px-1 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
              activeTab === 'todo'
                ? 'bg-white text-[#00288e] shadow-xs'
                : 'text-[#444653] hover:text-[#0b1c30]'
            }`}
          >
            <span>Tugas Aktif</span>
            <span className="px-1.5 py-0.5 rounded-full bg-[#ffdad6] text-[#ba1a1a] text-[10px] font-bold">
              {todoTasks.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('review')}
            className={`flex-1 py-2 px-1 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
              activeTab === 'review'
                ? 'bg-white text-[#00288e] shadow-xs'
                : 'text-[#444653] hover:text-[#0b1c30]'
            }`}
          >
            <span>Ditinjau</span>
            <span className="px-1.5 py-0.5 rounded-full bg-[#ffddb8] text-[#4c2e00] text-[10px] font-bold">
              {reviewTasks.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('done')}
            className={`flex-1 py-2 px-1 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
              activeTab === 'done'
                ? 'bg-white text-[#00288e] shadow-xs'
                : 'text-[#444653] hover:text-[#0b1c30]'
            }`}
          >
            <span>Selesai</span>
            <span className="px-1.5 py-0.5 rounded-full bg-[#e5eeff] text-[#001453] text-[10px] font-bold">
              {doneTasks.length}
            </span>
          </button>
        </div>
      </section>

      {/* Task Cards List */}
      <section className="px-4 pt-1 flex flex-col gap-3">
        {currentList.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center border border-[#c4c5d5]/30">
            <span className="material-symbols-outlined text-[36px] text-[#006a61] mb-2">
              task_alt
            </span>
            <h3 className="font-headline text-sm font-bold text-[#0b1c30]">
              Semua Beres!
            </h3>
            <p className="text-xs text-[#444653] mt-1">
              Tidak ada tugas yang menunggu pada tab ini.
            </p>
          </div>
        ) : (
          currentList.map((task) => (
            <div
              key={task.id}
              className="bg-white rounded-2xl p-4 shadow-sm border border-[#c4c5d5]/30 flex flex-col gap-2.5 hover:border-[#00288e]/30 transition-all"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] text-[#444653] font-bold uppercase tracking-wider">
                    {task.subject}
                  </span>
                  <span className="text-xs text-[#757684]">•</span>
                  <span className="text-xs text-[#757684]">{task.teacher}</span>
                </div>

                {task.isUrgent && task.status === 'todo' && (
                  <span className="px-2 py-0.5 rounded-full bg-[#ffdad6] text-[#ba1a1a] text-[10px] font-bold animate-pulse">
                    Mendesak
                  </span>
                )}
                {task.status === 'review' && (
                  <span className="px-2 py-0.5 rounded-full bg-[#ffddb8] text-[#4c2e00] text-[10px] font-bold">
                    Sedang Dinilai Guru
                  </span>
                )}
                {task.status === 'done' && (
                  <span className="px-2.5 py-0.5 rounded-full bg-[#86f2e4]/30 text-[#006a61] text-[11px] font-bold">
                    Nilai: {task.grade}/100
                  </span>
                )}
              </div>

              <div>
                <h2 className="font-headline text-[16px] font-bold text-[#0b1c30] leading-snug">
                  {task.title}
                </h2>
                <p className="text-xs text-[#444653] mt-1 leading-relaxed">
                  {task.description}
                </p>
              </div>

              {/* Meta details */}
              <div className="bg-[#eff4ff] p-2.5 rounded-xl flex items-center justify-between text-xs border border-[#d3e4fe]">
                <div className="flex items-center gap-1.5 text-[#444653]">
                  <span className="material-symbols-outlined text-[16px] text-[#00288e]">
                    event
                  </span>
                  <span>{task.deadlineText}</span>
                </div>
                <span className="text-[#0b1c30] font-semibold">
                  Bobot: {task.weight}
                </span>
              </div>

              {/* Feedback if graded */}
              {task.status === 'done' && task.feedback && (
                <div className="bg-[#f8f9ff] p-2.5 rounded-xl border border-[#c4c5d5]/40 text-xs">
                  <span className="font-semibold text-[#006a61] block mb-0.5">
                    Catatan Guru:
                  </span>
                  <p className="text-[#444653] italic">"{task.feedback}"</p>
                </div>
              )}

              {/* Actions */}
              {task.status === 'todo' && (
                <div className="pt-1 flex gap-2">
                  {task.id === 'st3' ? (
                    <button
                      onClick={onOpenQuizModal}
                      className="flex-1 h-11 rounded-xl bg-[#006a61] hover:bg-[#005049] text-white text-xs font-semibold flex items-center justify-center gap-1.5 shadow-sm active:scale-95 transition-all"
                    >
                      <span className="material-symbols-outlined text-[18px]">quiz</span>
                      <span>Mulai Kuis Online Sekarang</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => onOpenSubmitTask(task)}
                      className="flex-1 h-11 rounded-xl bg-[#00288e] hover:bg-[#1e40af] text-white text-xs font-semibold flex items-center justify-center gap-1.5 shadow-sm active:scale-95 transition-all"
                    >
                      <span className="material-symbols-outlined text-[18px]">upload_file</span>
                      <span>Kumpulkan Tugas</span>
                    </button>
                  )}
                  <button
                    onClick={() => onShowToast(`Mengunduh lembar instruksi tugas untuk ${task.title}...`)}
                    className="w-11 h-11 rounded-xl bg-[#e5eeff] hover:bg-[#dce9ff] text-[#00288e] flex items-center justify-center flex-shrink-0"
                    title="Unduh Instruksi"
                  >
                    <span className="material-symbols-outlined text-[18px]">download</span>
                  </button>
                </div>
              )}

              {task.status === 'review' && (
                <div className="pt-1">
                  <button
                    onClick={() => onShowToast('Berkas tugas Anda telah terkirim dan tersimpan aman di server.')}
                    className="w-full h-10 rounded-xl bg-[#eff4ff] text-[#00288e] text-xs font-semibold flex items-center justify-center gap-1.5"
                  >
                    <span className="material-symbols-outlined text-[16px]">check</span>
                    <span>Sudah Diserahkan (Menunggu Evaluasi Guru)</span>
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </section>
    </div>
  );
};
