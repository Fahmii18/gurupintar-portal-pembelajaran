import React from 'react';
import { StudentTab, StudentTask } from '../../types';

interface StudentHomeProps {
  onNavigateTab: (tab: StudentTab) => void;
  onOpenScanQr: () => void;
  onOpenQuiz: () => void;
  onOpenSubmitTask: (task: StudentTask) => void;
  urgentTask: StudentTask | null;
  onShowToast: (msg: string) => void;
}

export const StudentHome: React.FC<StudentHomeProps> = ({
  onNavigateTab,
  onOpenScanQr,
  onOpenQuiz,
  onOpenSubmitTask,
  urgentTask,
  onShowToast,
}) => {
  return (
    <div className="flex flex-col w-full pb-8">
      {/* Sapaan Profil & Pengumuman Sekolah */}
      <section className="px-4 pt-3 pb-2 flex flex-col gap-2.5">
        <div className="bg-white rounded-2xl p-4 shadow-sm relative overflow-hidden border border-[#c4c5d5]/30">
          <div className="absolute -right-6 -bottom-6 w-28 h-28 bg-[#00288e]/5 rounded-full pointer-events-none" />
          
          <div className="flex items-center justify-between">
            <div className="flex flex-col min-w-0 pr-2">
              <div className="inline-flex items-center gap-1.5 mb-1">
                <span className="w-2 h-2 rounded-full bg-[#006a61]" />
                <span className="text-[10px] text-[#006a61] font-bold uppercase tracking-wider">
                  Semester Ganjil 2024/2025
                </span>
              </div>
              <h1 className="font-headline text-[20px] sm:text-[24px] font-bold text-[#0b1c30] tracking-tight truncate">
                Halo, Farhan Pratama! 👋
              </h1>
              <p className="text-xs text-[#444653] mt-0.5">
                NISN: 0064829104 • Kelas X MIPA 1
              </p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-[#dde1ff] flex items-center justify-center flex-shrink-0 text-[#00288e] shadow-xs">
              <span className="material-symbols-outlined text-[28px] fill-1">school</span>
            </div>
          </div>

          {/* Banner Pengumuman */}
          <div
            onClick={() => onShowToast('Jadwal UTS: Senin, 4 November 2024. Cek silabus materi di tab Pelajaran.')}
            className="mt-3 bg-[#eff4ff] rounded-xl p-3 flex items-start gap-2.5 border border-[#d3e4fe] cursor-pointer hover:bg-[#e5eeff] transition-colors"
          >
            <span className="material-symbols-outlined text-[#6b4200] text-[20px] mt-0.5 flex-shrink-0 fill-1">
              campaign
            </span>
            <div className="flex flex-col min-w-0">
              <span className="text-[10px] text-[#4c2e00] font-bold uppercase tracking-wider">
                Pengumuman Akademik
              </span>
              <p className="text-xs text-[#0b1c30] leading-snug">
                Ujian Tengah Semester (UTS) dijadwalkan mulai{' '}
                <span className="font-bold text-[#00288e]">Senin, 4 November 2024</span>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Ringkasan Status Belajar (4 Bento Metric Cards) */}
      <section className="px-4 py-1">
        <div className="grid grid-cols-2 gap-2.5">
          {/* IPK / Rata-rata */}
          <div className="bg-white rounded-2xl p-3.5 shadow-sm flex flex-col justify-between border border-[#c4c5d5]/30">
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-[#444653] font-bold uppercase tracking-wider">
                Nilai Rata-rata
              </span>
              <span className="w-7 h-7 rounded-lg bg-[#dde1ff] flex items-center justify-center text-[#00288e]">
                <span className="material-symbols-outlined text-[17px]">analytics</span>
              </span>
            </div>
            <div className="my-2">
              <span className="font-headline text-[24px] text-[#00288e] font-bold">88.4</span>
            </div>
            <div className="inline-flex items-center gap-1 self-start px-2 py-0.5 rounded-full bg-[#86f2e4]/30 text-[#006f66]">
              <span className="material-symbols-outlined text-[12px] fill-1">military_tech</span>
              <span className="text-[10px] font-bold">Peringkat 4 Kelas</span>
            </div>
          </div>

          {/* Tugas Aktif */}
          <div
            onClick={() => onNavigateTab('student-assignments')}
            className="bg-white rounded-2xl p-3.5 shadow-sm flex flex-col justify-between border border-[#c4c5d5]/30 cursor-pointer hover:border-[#00288e]/30 transition-colors"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-[#444653] font-bold uppercase tracking-wider">
                Tugas Aktif
              </span>
              <span className="w-7 h-7 rounded-lg bg-[#e5eeff] flex items-center justify-center text-[#00288e]">
                <span className="material-symbols-outlined text-[17px]">assignment</span>
              </span>
            </div>
            <div className="my-2">
              <span className="font-headline text-[24px] text-[#0b1c30] font-bold">
                3 Tugas
              </span>
            </div>
            <div className="inline-flex items-center gap-1 self-start px-2 py-0.5 rounded-full bg-[#ffdad6] text-[#ba1a1a]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ba1a1a] animate-pulse" />
              <span className="text-[10px] font-bold">2 Hari Terdekat</span>
            </div>
          </div>

          {/* Presensi */}
          <div
            onClick={() => onNavigateTab('student-schedule')}
            className="bg-white rounded-2xl p-3.5 shadow-sm flex flex-col justify-between border border-[#c4c5d5]/30 cursor-pointer hover:border-[#006a61]/30 transition-colors"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-[#444653] font-bold uppercase tracking-wider">
                Kehadiran
              </span>
              <span className="w-7 h-7 rounded-lg bg-[#86f2e4]/30 flex items-center justify-center text-[#006a61]">
                <span className="material-symbols-outlined text-[17px]">how_to_reg</span>
              </span>
            </div>
            <div className="my-2">
              <span className="font-headline text-[24px] text-[#006a61] font-bold">98%</span>
            </div>
            <div className="inline-flex items-center gap-1 self-start px-2 py-0.5 rounded-full bg-[#eff4ff] text-[#006a61]">
              <span className="material-symbols-outlined text-[12px] text-[#006a61]">
                check_circle
              </span>
              <span className="text-[10px] font-bold">Sangat Baik</span>
            </div>
          </div>

          {/* EXP Belajar */}
          <div className="bg-white rounded-2xl p-3.5 shadow-sm flex flex-col justify-between border border-[#c4c5d5]/30">
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-[#444653] font-bold uppercase tracking-wider">
                Keaktifan
              </span>
              <span className="w-7 h-7 rounded-lg bg-[#ffddb8] flex items-center justify-center text-[#6b4200]">
                <span className="material-symbols-outlined text-[17px] fill-1">stars</span>
              </span>
            </div>
            <div className="my-2">
              <span className="font-headline text-[24px] text-[#0b1c30] font-bold">
                1.450 XP
              </span>
            </div>
            <div className="inline-flex items-center gap-1 self-start px-2 py-0.5 rounded-full bg-[#ffddb8] text-[#4c2e00]">
              <span className="material-symbols-outlined text-[12px]">verified</span>
              <span className="text-[10px] font-bold">Level 5 Pelajar</span>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Pintasan Belajar Cepat (Quick Action Pills) */}
      <section className="px-4 pt-3 pb-2 flex flex-col gap-2">
        <span className="font-headline text-[17px] font-bold text-[#0b1c30]">
          Pintasan Cepat
        </span>
        <div className="grid grid-cols-4 gap-2">
          {/* QR Scanner */}
          <button
            onClick={onOpenScanQr}
            className="flex flex-col items-center p-2.5 rounded-2xl bg-white shadow-xs border border-[#c4c5d5]/30 hover:border-[#00288e] active:scale-95 transition-all text-center group"
          >
            <div className="w-11 h-11 rounded-2xl bg-[#dde1ff] text-[#00288e] flex items-center justify-center mb-1 group-hover:scale-105 transition-transform">
              <span className="material-symbols-outlined text-[22px]">qr_code_scanner</span>
            </div>
            <span className="text-[11px] font-semibold text-[#0b1c30] truncate w-full">
              Presensi QR
            </span>
          </button>

          {/* Kuis Mandiri */}
          <button
            onClick={onOpenQuiz}
            className="flex flex-col items-center p-2.5 rounded-2xl bg-white shadow-xs border border-[#c4c5d5]/30 hover:border-[#006a61] active:scale-95 transition-all text-center group"
          >
            <div className="w-11 h-11 rounded-2xl bg-[#86f2e4]/40 text-[#006a61] flex items-center justify-center mb-1 group-hover:scale-105 transition-transform">
              <span className="material-symbols-outlined text-[22px]">quiz</span>
            </div>
            <span className="text-[11px] font-semibold text-[#0b1c30] truncate w-full">
              Kuis Mandiri
            </span>
          </button>

          {/* Materi File */}
          <button
            onClick={() => onNavigateTab('student-courses')}
            className="flex flex-col items-center p-2.5 rounded-2xl bg-white shadow-xs border border-[#c4c5d5]/30 hover:border-[#6b4200] active:scale-95 transition-all text-center group"
          >
            <div className="w-11 h-11 rounded-2xl bg-[#ffddb8] text-[#6b4200] flex items-center justify-center mb-1 group-hover:scale-105 transition-transform">
              <span className="material-symbols-outlined text-[22px]">cloud_download</span>
            </div>
            <span className="text-[11px] font-semibold text-[#0b1c30] truncate w-full">
              Materi File
            </span>
          </button>

          {/* Rapor Siswa */}
          <button
            onClick={() => onShowToast('Mengunduh pratinjau Buku Rapor Digital Semester Ganjil...')}
            className="flex flex-col items-center p-2.5 rounded-2xl bg-white shadow-xs border border-[#c4c5d5]/30 hover:border-[#00288e] active:scale-95 transition-all text-center group"
          >
            <div className="w-11 h-11 rounded-2xl bg-[#e5eeff] text-[#00288e] flex items-center justify-center mb-1 group-hover:scale-105 transition-transform">
              <span className="material-symbols-outlined text-[22px]">receipt_long</span>
            </div>
            <span className="text-[11px] font-semibold text-[#0b1c30] truncate w-full">
              Rapor Siswa
            </span>
          </button>
        </div>
      </section>

      {/* Kartu Jadwal Pelajaran Hari Ini (Live Session Card) */}
      <section className="px-4 pt-2 pb-2 flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="font-headline text-[17px] font-bold text-[#0b1c30]">
            Jadwal Sesi Hari Ini
          </span>
          <button
            onClick={() => onNavigateTab('student-schedule')}
            className="text-xs text-[#00288e] font-semibold hover:underline"
          >
            Lihat Semua
          </button>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#c4c5d5]/30 relative overflow-hidden flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#dde1ff] text-[#00288e] text-xs font-bold">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00288e] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00288e]" />
              </span>
              Sedang Berlangsung
            </div>
            <span className="text-xs text-[#444653] font-medium">07:15 - 08:45 WIB</span>
          </div>

          <div>
            <h2 className="font-headline text-[17px] font-bold text-[#0b1c30]">
              Fisika Dasar: Termodinamika
            </h2>
            <div className="flex items-center gap-2 mt-1 text-[#444653] text-xs">
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[15px]">person</span>
                <span>Pak Aris, M.Pd.</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[15px]">meeting_room</span>
                <span>Lab Fisika 2</span>
              </div>
            </div>
          </div>

          {/* Status Presensi Siswa */}
          <div className="bg-[#86f2e4]/20 rounded-xl p-3 flex items-center justify-between border border-[#86f2e4]/50">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#006a61] text-[20px] fill-1">
                verified
              </span>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-[#006a61]">
                  Presensi Terverifikasi
                </span>
                <span className="text-[11px] text-[#444653]">
                  Tercatat masuk pukul 07:10 WIB
                </span>
              </div>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-[#006a61] text-white text-[10px] font-bold">
              HADIR
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-0.5">
            <button
              onClick={() => onShowToast('Membuka modul materi Termodinamika & Hukum Gas...')}
              className="h-11 rounded-xl bg-[#00288e] hover:bg-[#1e40af] text-white text-xs font-semibold flex items-center justify-center gap-1.5 shadow-sm active:scale-95 transition-all"
            >
              <span className="material-symbols-outlined text-[18px]">menu_book</span>
              <span>Buka Modul</span>
            </button>
            <button
              onClick={() => onShowToast('Membuka forum diskusi kelas Fisika Dasar...')}
              className="h-11 rounded-xl bg-[#eff4ff] hover:bg-[#e5eeff] text-[#00288e] text-xs font-semibold flex items-center justify-center gap-1.5 active:scale-95 transition-all border border-[#d3e4fe]"
            >
              <span className="material-symbols-outlined text-[18px]">forum</span>
              <span>Forum Diskusi</span>
            </button>
          </div>
        </div>
      </section>

      {/* Kartu Tugas Mendesak (Upcoming Deadlines) */}
      <section className="px-4 pt-2 pb-2 flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="font-headline text-[17px] font-bold text-[#0b1c30]">
              Tugas Mendesak
            </span>
            <span className="px-2 py-0.2 rounded-full bg-[#ba1a1a] text-white text-[10px] font-bold">
              2
            </span>
          </div>
          <button
            onClick={() => onNavigateTab('student-assignments')}
            className="text-xs text-[#00288e] font-semibold hover:underline"
          >
            Daftar Lengkap
          </button>
        </div>

        {/* Task Item 1: Urgen */}
        {urgentTask && (
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#c4c5d5]/30 flex flex-col gap-2.5">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg bg-[#eff4ff] flex items-center justify-center text-[#00288e] flex-shrink-0">
                  <span className="material-symbols-outlined text-[18px]">functions</span>
                </span>
                <div>
                  <span className="text-[11px] text-[#444653] font-semibold block">
                    {urgentTask.subject}
                  </span>
                  <h3 className="text-xs sm:text-sm font-bold text-[#0b1c30] line-clamp-1">
                    {urgentTask.title}
                  </h3>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-[#ffdad6] text-[#ba1a1a] text-[10px] font-bold whitespace-nowrap">
                Besok 23:59
              </span>
            </div>
            <p className="text-xs text-[#444653] line-clamp-2 leading-relaxed">
              {urgentTask.description}
            </p>
            <div className="flex items-center justify-between pt-1">
              <span className="text-[11px] text-[#757684]">Bobot: 15% Nilai Akhir</span>
              <button
                onClick={() => onOpenSubmitTask(urgentTask)}
                className="h-9 px-4 rounded-xl bg-[#00288e] hover:bg-[#1e40af] text-white text-xs font-semibold flex items-center gap-1 shadow-sm active:scale-95 transition-all"
              >
                <span className="material-symbols-outlined text-[15px]">upload_file</span>
                <span>Kumpulkan</span>
              </button>
            </div>
          </div>
        )}

        {/* Task Item 2: Draf */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#c4c5d5]/30 flex flex-col gap-2.5">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-[#86f2e4]/30 flex items-center justify-center text-[#006a61] flex-shrink-0">
                <span className="material-symbols-outlined text-[18px]">biotech</span>
              </span>
              <div>
                <span className="text-[11px] text-[#444653] font-semibold block">
                  Biologi Peminatan
                </span>
                <h3 className="text-xs sm:text-sm font-bold text-[#0b1c30] line-clamp-1">
                  Laporan Praktikum Fotosintesis
                </h3>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-[#e5eeff] text-[#444653] text-[10px] font-semibold whitespace-nowrap">
              3 Hari Lagi
            </span>
          </div>
          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-1 text-[#444653] text-xs">
              <span className="material-symbols-outlined text-[16px] text-[#6b4200]">
                edit_note
              </span>
              <span>Draf tersimpan (80%)</span>
            </div>
            <button
              onClick={() => onShowToast('Membuka draf laporan praktikum Biologi Anda...')}
              className="h-9 px-4 rounded-xl bg-[#e5eeff] hover:bg-[#dce9ff] text-[#00288e] text-xs font-semibold active:scale-95 transition-all"
            >
              Lanjutkan
            </button>
          </div>
        </div>
      </section>

      {/* Progres Belajar Minggu Ini */}
      <section className="px-4 pt-2 pb-2 flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="font-headline text-[17px] font-bold text-[#0b1c30]">
            Progres Belajar Minggu Ini
          </span>
          <span className="text-xs text-[#444653] font-medium">Pekan 9</span>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#c4c5d5]/30 space-y-3.5">
          {/* Item 1 */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-xs">
              <div>
                <h4 className="font-bold text-[#0b1c30]">Matematika Wajib</h4>
                <span className="text-[11px] text-[#757684]">Modul 4: Rasio Trigonometri</span>
              </div>
              <span className="font-headline text-base text-[#00288e] font-bold">75%</span>
            </div>
            <div className="w-full bg-[#eff4ff] h-2 rounded-full overflow-hidden">
              <div className="bg-[#00288e] h-full rounded-full" style={{ width: '75%' }} />
            </div>
          </div>

          {/* Item 2 */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-xs">
              <div>
                <h4 className="font-bold text-[#0b1c30]">Fisika Dasar</h4>
                <span className="text-[11px] text-[#757684]">Modul 3: Hukum Termodinamika I</span>
              </div>
              <span className="font-headline text-base text-[#006a61] font-bold">50%</span>
            </div>
            <div className="w-full bg-[#eff4ff] h-2 rounded-full overflow-hidden">
              <div className="bg-[#006a61] h-full rounded-full" style={{ width: '50%' }} />
            </div>
          </div>

          {/* Item 3 */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-xs">
              <div>
                <h4 className="font-bold text-[#0b1c30]">Bahasa Inggris</h4>
                <span className="text-[11px] text-[#757684]">Unit 2: Narrative Text & Folklore</span>
              </div>
              <span className="font-headline text-base text-[#6b4200] font-bold">90%</span>
            </div>
            <div className="w-full bg-[#eff4ff] h-2 rounded-full overflow-hidden">
              <div className="bg-[#6b4200] h-full rounded-full" style={{ width: '90%' }} />
            </div>
          </div>
        </div>
      </section>

      {/* Banner Motivasi Siswa Interaktif */}
      <section className="px-4 pt-2">
        <div className="bg-gradient-to-r from-[#00288e] to-[#1e40af] text-white rounded-2xl p-4 shadow-md flex items-center justify-between">
          <div className="flex flex-col gap-0.5 pr-2">
            <span className="text-[10px] uppercase tracking-wider text-[#b8c4ff] font-bold">
              Streak Belajar
            </span>
            <h3 className="font-headline text-base sm:text-lg font-bold">
              Hebat, 8 Hari Berturut-turut! 🔥
            </h3>
            <p className="text-xs text-[#dde1ff]">
              Pertahankan rutinitas presensi dan pengumpulan tugas tepat waktu.
            </p>
          </div>
          <div className="w-13 h-13 rounded-2xl bg-white/10 backdrop-blur-xs flex items-center justify-center flex-shrink-0 text-white">
            <span className="material-symbols-outlined text-[30px] fill-1">
              local_fire_department
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};
