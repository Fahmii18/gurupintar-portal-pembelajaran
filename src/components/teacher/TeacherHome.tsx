import React from 'react';
import { TeacherTab } from '../../types';

interface TeacherHomeProps {
  onNavigateTab: (tab: TeacherTab) => void;
  onOpenQuickGrade: (title: string, classGroup: string) => void;
  onOpenAttendanceModal: (className: string) => void;
  onShowToast: (msg: string) => void;
}

export const TeacherHome: React.FC<TeacherHomeProps> = ({
  onNavigateTab,
  onOpenQuickGrade,
  onOpenAttendanceModal,
  onShowToast,
}) => {
  return (
    <div className="flex flex-col w-full pb-8">
      {/* Greeting Banner & School Notice */}
      <div className="px-4 pt-4 pb-2">
        <div className="bg-white rounded-2xl p-4 shadow-sm flex flex-col gap-3 relative overflow-hidden border border-[#c4c5d5]/30">
          {/* Decorative background accent glow */}
          <div className="absolute -right-8 -top-8 w-32 h-32 bg-[#dde1ff]/40 rounded-full blur-2xl pointer-events-none" />
          
          <div className="flex items-start justify-between relative z-10">
            <div className="flex flex-col min-w-0 pr-2">
              <div className="flex items-center gap-1.5 flex-wrap">
                <h1 className="font-headline text-[19px] sm:text-[22px] font-bold text-[#0b1c30] tracking-tight">
                  Selamat pagi, Pak Aris!
                </h1>
                <span className="text-xl">👋</span>
              </div>
              <div className="flex items-center gap-2 mt-1 flex-wrap">
                <span className="text-[11px] text-[#444653] font-medium">
                  NIP. 19840315 200902 1 003
                </span>
                <span className="w-1 h-1 rounded-full bg-[#c4c5d5]" />
                <span className="text-[11px] text-[#00288e] font-bold">
                  Guru Matematika
                </span>
              </div>
            </div>

            <div className="w-11 h-11 rounded-2xl bg-[#dde1ff] flex items-center justify-center text-[#00288e] flex-shrink-0 shadow-xs">
              <span className="material-symbols-outlined text-[22px] fill-1">auto_stories</span>
            </div>
          </div>

          {/* School Announcement Banner */}
          <div
            onClick={() => onShowToast('Rapat Kurikulum Merdeka dimulai pukul 13.00 WIB di Aula Utama.')}
            className="relative z-10 flex items-start gap-2.5 p-3 bg-[#eff4ff] hover:bg-[#e5eeff] transition-colors rounded-xl cursor-pointer border border-[#d3e4fe]"
          >
            <span className="material-symbols-outlined text-[18px] text-[#6b4200] mt-0.5 flex-shrink-0 fill-1">
              campaign
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-[11px] text-[#4c2e00] font-bold uppercase tracking-wider">
                Pengumuman Sekolah
              </p>
              <p className="text-xs text-[#0b1c30] line-clamp-1">
                Rapat Kurikulum Merdeka Semester Genap dimulai pukul 13.00 WIB di Aula Utama.
              </p>
            </div>
            <span className="material-symbols-outlined text-[18px] text-[#757684] self-center">
              chevron_right
            </span>
          </div>
        </div>
      </div>

      {/* Key Metrics 4-Pod Grid */}
      <div className="px-4 py-2">
        <div className="grid grid-cols-2 gap-2.5">
          {/* Pod 1: Kelas Aktif */}
          <div
            onClick={() => onNavigateTab('kelas-saya')}
            className="bg-white p-3.5 rounded-2xl shadow-sm flex flex-col justify-between border border-[#c4c5d5]/30 cursor-pointer hover:border-[#00288e]/40 transition-all active:scale-[0.99]"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-[#444653] font-semibold uppercase tracking-wider">
                Kelas Aktif
              </span>
              <div className="w-7 h-7 rounded-full bg-[#dce9ff] flex items-center justify-center text-[#00288e]">
                <span className="material-symbols-outlined text-[16px]">groups</span>
              </div>
            </div>
            <div className="mt-3 flex items-baseline gap-1.5">
              <span className="font-headline text-[24px] font-bold text-[#0b1c30]">4</span>
              <span className="text-xs text-[#444653] font-medium">Rombel</span>
            </div>
          </div>

          {/* Pod 2: Total Siswa */}
          <div
            onClick={() => onNavigateTab('kelas-saya')}
            className="bg-white p-3.5 rounded-2xl shadow-sm flex flex-col justify-between border border-[#c4c5d5]/30 cursor-pointer hover:border-[#006a61]/40 transition-all active:scale-[0.99]"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-[#444653] font-semibold uppercase tracking-wider">
                Total Siswa
              </span>
              <div className="w-7 h-7 rounded-full bg-[#86f2e4]/40 flex items-center justify-center text-[#006a61]">
                <span className="material-symbols-outlined text-[16px]">person</span>
              </div>
            </div>
            <div className="mt-3 flex items-baseline gap-1.5">
              <span className="font-headline text-[24px] font-bold text-[#0b1c30]">142</span>
              <span className="text-xs text-[#006a61] font-semibold">Binaan</span>
            </div>
          </div>

          {/* Pod 3: Perlu Dinilai (Amber Emphasis) */}
          <div
            onClick={() => onNavigateTab('tugas-dan-nilai')}
            className="bg-gradient-to-br from-white via-[#ffddb8]/20 to-white p-3.5 rounded-2xl shadow-sm flex flex-col justify-between border border-[#ffb95f]/50 cursor-pointer hover:shadow-md transition-all active:scale-[0.99]"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-[#4c2e00] font-bold uppercase tracking-wider">
                Perlu Dinilai
              </span>
              <span className="px-1.5 py-0.5 rounded-full bg-[#ffb95f] text-[#2a1700] text-[10px] font-bold animate-pulse">
                Action
              </span>
            </div>
            <div className="mt-3 flex items-baseline gap-1.5">
              <span className="font-headline text-[24px] font-bold text-[#6b4200]">12</span>
              <span className="text-xs text-[#4c2e00] font-semibold">Tugas Baru</span>
            </div>
          </div>

          {/* Pod 4: Rata-rata Presensi */}
          <div
            onClick={() => onNavigateTab('jadwal-dan-presensi')}
            className="bg-white p-3.5 rounded-2xl shadow-sm flex flex-col justify-between border border-[#c4c5d5]/30 cursor-pointer hover:border-[#006a61]/40 transition-all active:scale-[0.99]"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-[#444653] font-semibold uppercase tracking-wider">
                Presensi
              </span>
              <div className="w-7 h-7 rounded-full bg-[#86f2e4]/40 flex items-center justify-center text-[#006a61]">
                <span className="material-symbols-outlined text-[16px]">check_circle</span>
              </div>
            </div>
            <div className="mt-3 flex items-baseline gap-1.5">
              <span className="font-headline text-[24px] font-bold text-[#006a61]">96%</span>
              <span className="text-xs text-[#006a61] font-semibold">Kehadiran</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Action Grid */}
      <div className="px-4 pt-3 pb-2">
        <div className="flex items-center justify-between mb-2.5">
          <h2 className="font-headline text-[17px] font-bold text-[#0b1c30]">
            Pintasan Cepat
          </h2>
          <button
            onClick={() => onShowToast('Fitur kustomisasi pintasan cepat disimpan.')}
            className="text-xs text-[#00288e] font-semibold hover:underline"
          >
            Kustomisasi
          </button>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {/* Action 1: Buat Tugas */}
          <button
            onClick={() => onNavigateTab('tugas-dan-nilai')}
            className="flex flex-col items-center gap-1.5 p-2 rounded-2xl hover:bg-[#eff4ff] active:scale-95 transition-all text-center group"
            type="button"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#dde1ff] flex items-center justify-center text-[#00288e] shadow-xs group-hover:scale-105 transition-transform">
              <span className="material-symbols-outlined text-[24px]">post_add</span>
            </div>
            <span className="text-xs text-[#0b1c30] font-medium leading-tight">
              Buat Tugas
            </span>
          </button>

          {/* Action 2: Unggah Modul */}
          <button
            onClick={() => onNavigateTab('kelas-saya')}
            className="flex flex-col items-center gap-1.5 p-2 rounded-2xl hover:bg-[#eff4ff] active:scale-95 transition-all text-center group"
            type="button"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#89f5e7] flex items-center justify-center text-[#006a61] shadow-xs group-hover:scale-105 transition-transform">
              <span className="material-symbols-outlined text-[24px]">upload_file</span>
            </div>
            <span className="text-xs text-[#0b1c30] font-medium leading-tight">
              Unggah Modul
            </span>
          </button>

          {/* Action 3: Input Nilai */}
          <button
            onClick={() => onOpenQuickGrade('Tugas 3: Analisis Grafik Fungsi Kuadrat', 'Kelas X MIPA 1')}
            className="flex flex-col items-center gap-1.5 p-2 rounded-2xl hover:bg-[#eff4ff] active:scale-95 transition-all text-center group"
            type="button"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#ffddb8] flex items-center justify-center text-[#6b4200] shadow-xs group-hover:scale-105 transition-transform">
              <span className="material-symbols-outlined text-[24px]">grading</span>
            </div>
            <span className="text-xs text-[#0b1c30] font-medium leading-tight">
              Input Nilai
            </span>
          </button>

          {/* Action 4: Kirim Edaran */}
          <button
            onClick={() => onShowToast('Membuka formulir broadcast edaran sekolah ke grup kelas...')}
            className="flex flex-col items-center gap-1.5 p-2 rounded-2xl hover:bg-[#eff4ff] active:scale-95 transition-all text-center group"
            type="button"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#dce9ff] flex items-center justify-center text-[#444653] shadow-xs group-hover:scale-105 transition-transform">
              <span className="material-symbols-outlined text-[24px]">broadcast_on_personal</span>
            </div>
            <span className="text-xs text-[#0b1c30] font-medium leading-tight">
              Kirim Edaran
            </span>
          </button>
        </div>
      </div>

      {/* Today's Teaching Schedule */}
      <div className="px-4 pt-3 pb-2">
        <div className="flex items-center justify-between mb-2.5">
          <div className="flex items-center gap-2">
            <h2 className="font-headline text-[17px] font-bold text-[#0b1c30]">
              Jadwal Mengajar Hari Ini
            </h2>
            <span className="px-2 py-0.5 rounded-full bg-[#dde1ff] text-[#00288e] text-xs font-semibold">
              2 Kelas
            </span>
          </div>
          <span className="text-xs text-[#444653] font-medium">Senin, 24 Feb</span>
        </div>

        <div className="flex flex-col gap-3">
          {/* Active / Next Class Card */}
          <div className="bg-white rounded-2xl p-4 shadow-sm relative overflow-hidden flex flex-col gap-3 border border-[#c4c5d5]/30">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#00288e]" />

            <div className="flex items-start justify-between pl-1">
              <div className="flex flex-col">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#86f2e4]/30 text-[#006f66] text-xs font-bold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#006a61] animate-ping" />
                    Akan Dimulai
                  </span>
                  <span className="text-xs text-[#444653] font-medium flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">schedule</span>
                    08.00 - 09.30 WIB
                  </span>
                </div>
                <h3 className="font-headline text-[17px] font-bold text-[#0b1c30] mt-1">
                  Matematika Wajib
                </h3>
                <p className="text-xs text-[#444653]">Kelas X-MIPA 1</p>
              </div>

              <div className="flex flex-col items-end">
                <span className="px-2.5 py-1 rounded-xl bg-[#e5eeff] text-xs text-[#0b1c30] font-semibold flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px] text-[#00288e]">
                    meeting_room
                  </span>
                  Lab Komputer 2
                </span>
                <span className="text-[11px] text-[#757684] mt-1">36 Siswa</span>
              </div>
            </div>

            {/* Attendance mini progress bar */}
            <div className="pl-1 flex flex-col gap-1">
              <div className="flex justify-between text-xs text-[#444653]">
                <span>Kesiapan Siswa</span>
                <span className="font-bold text-[#00288e]">32/36 Siap di Kelas</span>
              </div>
              <div className="w-full bg-[#e5eeff] h-1.5 rounded-full overflow-hidden">
                <div className="bg-[#00288e] h-full rounded-full transition-all duration-500" style={{ width: '88%' }} />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pl-1 pt-1 flex items-center gap-2">
              <button
                onClick={() => onShowToast('Kelas Matematika Wajib X-MIPA 1 telah dimulai! Presensi live dibuka.')}
                className="flex-1 h-11 bg-[#00288e] hover:bg-[#1e40af] text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 shadow-sm active:scale-[0.98] transition-all"
                type="button"
              >
                <span className="material-symbols-outlined text-[18px]">play_circle</span>
                <span>Mulai Kelas</span>
              </button>
              <button
                onClick={() => onOpenAttendanceModal('X-MIPA 1')}
                className="flex-1 h-11 bg-[#eff4ff] hover:bg-[#e5eeff] text-[#00288e] rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 active:scale-[0.98] transition-all border border-[#d3e4fe]"
                type="button"
              >
                <span className="material-symbols-outlined text-[18px]">how_to_reg</span>
                <span>Buka Presensi</span>
              </button>
            </div>
          </div>

          {/* Upcoming Class Card */}
          <div className="bg-white rounded-2xl p-4 shadow-sm relative overflow-hidden flex flex-col gap-2.5 border border-[#c4c5d5]/30">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#c4c5d5]" />

            <div className="flex items-start justify-between pl-1">
              <div className="flex flex-col">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2 py-0.5 rounded-full bg-[#e5eeff] text-xs text-[#444653] font-medium">
                    Siang Nanti
                  </span>
                  <span className="text-xs text-[#444653] font-medium flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">schedule</span>
                    10.00 - 11.30 WIB
                  </span>
                </div>
                <h3 className="font-headline text-[17px] font-bold text-[#0b1c30] mt-1">
                  Kalkulus Dasar
                </h3>
                <p className="text-xs text-[#444653]">Kelas XII-IPA 2</p>
              </div>

              <div className="flex flex-col items-end">
                <span className="px-2.5 py-1 rounded-xl bg-[#eff4ff] text-xs text-[#0b1c30] font-medium flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px] text-[#757684]">
                    meeting_room
                  </span>
                  Ruang 304
                </span>
                <span className="text-[11px] text-[#757684] mt-1">34 Siswa</span>
              </div>
            </div>

            <div className="pl-1 pt-1 flex items-center justify-between">
              <span className="text-xs text-[#444653] flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px] text-[#006a61]">
                  assignment_turned_in
                </span>
                <span>Materi: Integral Parsial</span>
              </span>
              <button
                onClick={() => onShowToast('Membuka modul materi Kalkulus: Integral Parsial...')}
                className="h-8 px-3 rounded-lg bg-[#e5eeff] text-[#0b1c30] text-xs font-semibold flex items-center gap-1 hover:bg-[#dce9ff]"
                type="button"
              >
                <span>Lihat Modul</span>
                <span className="material-symbols-outlined text-[14px]">chevron_right</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Student Activity Feed */}
      <div className="px-4 pt-3">
        <div className="flex items-center justify-between mb-2.5">
          <div className="flex items-center gap-2">
            <h2 className="font-headline text-[17px] font-bold text-[#0b1c30]">
              Aktivitas Siswa Terkini
            </h2>
            <span className="w-2 h-2 rounded-full bg-[#006a61]" />
          </div>
          <button
            onClick={() => onNavigateTab('tugas-dan-nilai')}
            className="text-xs text-[#00288e] font-semibold hover:underline"
            type="button"
          >
            Lihat Semua
          </button>
        </div>

        <div className="bg-white rounded-2xl p-2 shadow-sm flex flex-col gap-1 border border-[#c4c5d5]/30">
          {/* Item 1: Submission */}
          <div className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#eff4ff] transition-colors">
            <div className="w-10 h-10 rounded-full bg-[#dde1ff] flex items-center justify-center text-[#00288e] flex-shrink-0 font-bold text-xs">
              SR
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-[#0b1c30] leading-snug">
                <strong className="font-bold">Siti Rahma</strong> mengumpulkan{' '}
                <span className="text-[#00288e] font-semibold">Tugas Vektor Bab 3</span>
              </p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-[11px] text-[#444653]">X-MIPA 1</span>
                <span className="w-1 h-1 rounded-full bg-[#c4c5d5]" />
                <span className="text-[11px] text-[#006a61] font-semibold">5 menit yang lalu</span>
              </div>
            </div>
            <button
              onClick={() => onOpenQuickGrade('Tugas Vektor Bab 3', 'Kelas X-MIPA 1')}
              className="h-8 px-3 rounded-lg bg-[#ffddb8] hover:bg-[#ffb95f] text-[#4c2e00] text-xs font-bold flex items-center self-center flex-shrink-0 active:scale-95 transition-all shadow-xs"
              type="button"
            >
              Nilai
            </button>
          </div>

          {/* Item 2: Sick Leave Request */}
          <div className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#eff4ff] transition-colors">
            <div className="w-10 h-10 rounded-full bg-[#ffddb8] flex items-center justify-center text-[#4c2e00] flex-shrink-0 font-bold text-xs">
              AF
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-[#0b1c30] leading-snug">
                <strong className="font-bold">Ahmad Fauzi</strong> mengajukan{' '}
                <span className="text-[#6b4200] font-semibold">izin sakit</span> untuk kelas hari ini
              </p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-[11px] text-[#444653]">X-MIPA 1 (Surat Terlampir)</span>
                <span className="w-1 h-1 rounded-full bg-[#c4c5d5]" />
                <span className="text-[11px] text-[#757684]">15 menit yang lalu</span>
              </div>
            </div>
            <button
              onClick={() => onShowToast('Izin sakit Ahmad Fauzi dikonfirmasi dan dicatat ke sistem presensi.')}
              className="h-8 px-3 rounded-lg bg-[#dce9ff] hover:bg-[#d3e4fe] text-[#0b1c30] text-xs font-bold flex items-center self-center flex-shrink-0 active:scale-95 transition-all"
              type="button"
            >
              Konfirmasi
            </button>
          </div>

          {/* Item 3: Discussion Note */}
          <div className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#eff4ff] transition-colors">
            <div className="w-10 h-10 rounded-full bg-[#89f5e7] flex items-center justify-center text-[#006a61] flex-shrink-0 font-bold text-xs">
              DN
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-[#0b1c30] leading-snug">
                <strong className="font-bold">Dian Nugraha</strong> bertanya pada forum{' '}
                <span className="text-[#444653] font-semibold">Kalkulus Dasar</span>
              </p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-[11px] text-[#444653]">XII-IPA 2</span>
                <span className="w-1 h-1 rounded-full bg-[#c4c5d5]" />
                <span className="text-[11px] text-[#757684]">42 menit yang lalu</span>
              </div>
            </div>
            <button
              onClick={() => onShowToast('Membuka forum diskusi Kalkulus Dasar untuk membalas pertanyaan Dian...')}
              className="h-8 px-3 rounded-lg bg-[#dce9ff] hover:bg-[#d3e4fe] text-[#0b1c30] text-xs font-bold flex items-center self-center flex-shrink-0 active:scale-95 transition-all"
              type="button"
            >
              Jawab
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
