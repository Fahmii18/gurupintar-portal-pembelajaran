import React, { useState } from 'react';
import { ASSETS } from '../../data/mockData';

interface TeacherScheduleProps {
  onOpenQrModal: (className: string) => void;
  onOpenManualModal: (className: string) => void;
  onOpenRekapModal: () => void;
  onShowToast: (msg: string) => void;
}

export const TeacherSchedule: React.FC<TeacherScheduleProps> = ({
  onOpenQrModal,
  onOpenManualModal,
  onOpenRekapModal,
  onShowToast,
}) => {
  const [activeDate, setActiveDate] = useState<number>(22);

  const dates = [
    { day: 'Sen', date: 21, hasDot: true },
    { day: 'Sel', date: 22, hasDot: true },
    { day: 'Rab', date: 23, hasDot: false },
    { day: 'Kam', date: 24, hasDot: false },
    { day: 'Jum', date: 25, hasDot: false },
  ];

  return (
    <div className="flex flex-col w-full pb-8">
      {/* Interactive Weekly Calendar Strip */}
      <section className="px-4 pt-3 pb-3">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <span className="font-headline text-[18px] text-[#0b1c30] font-bold tracking-tight">
              Oktober 2024
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#dde1ff] text-[#001453] text-[11px] font-semibold">
              Minggu ke-4
            </span>
          </div>
          <button
            onClick={() => onShowToast('Membuka kalender akademik bulanan...')}
            className="w-8 h-8 rounded-full bg-[#eff4ff] flex items-center justify-center text-[#444653] hover:bg-[#e5eeff] transition-colors"
            type="button"
          >
            <span className="material-symbols-outlined text-[18px]">tune</span>
          </button>
        </div>

        {/* 5-Day Strip */}
        <div className="grid grid-cols-5 gap-2">
          {dates.map((d) => {
            const isActive = activeDate === d.date;
            return (
              <button
                key={d.date}
                onClick={() => {
                  setActiveDate(d.date);
                  onShowToast(`Menampilkan jadwal untuk tanggal ${d.date} Oktober 2024`);
                }}
                className={`flex flex-col items-center justify-center py-2.5 rounded-2xl transition-all duration-200 active:scale-95 ${
                  isActive
                    ? 'bg-[#00288e] text-white shadow-[0_4px_12px_rgba(0,40,142,0.25)] scale-[1.02]'
                    : 'bg-[#eff4ff] text-[#444653] hover:bg-[#e5eeff]'
                }`}
                type="button"
              >
                <span className="text-[10px] uppercase font-bold mb-0.5 opacity-90">
                  {d.day}
                </span>
                <span className="font-headline text-[17px] font-bold leading-none">
                  {d.date}
                </span>
                <span
                  className={`w-1.5 h-1.5 rounded-full mt-1.5 ${
                    isActive ? 'bg-[#89f5e7]' : d.hasDot ? 'bg-[#006a61]' : 'bg-[#c4c5d5]'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </section>

      {/* Daily Summary Micro-Banner */}
      <section className="px-4 mb-3">
        <div className="bg-white rounded-2xl p-3.5 shadow-xs flex items-center justify-between border border-[#c4c5d5]/30">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#eff4ff] flex items-center justify-center text-[#00288e] flex-shrink-0">
              <span className="material-symbols-outlined text-[22px]">school</span>
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-xs font-bold text-[#0b1c30] truncate">
                Selasa Ini, 22 Okt
              </span>
              <span className="text-[11px] text-[#444653] truncate">
                3 Sesi Mengajar (5 Jam Pelajaran)
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1 bg-[#86f2e4]/30 px-2.5 py-1 rounded-full text-[#006f66] flex-shrink-0">
            <span className="material-symbols-outlined text-[14px]">bolt</span>
            <span className="text-[11px] font-bold">1 Selesai</span>
          </div>
        </div>
      </section>

      {/* Schedule Stream */}
      <section className="px-4 space-y-3 mb-4">
        <div className="flex items-center justify-between">
          <h2 className="font-headline text-[17px] font-bold text-[#0b1c30]">
            Agenda Mengajar Hari Ini
          </h2>
          <span className="text-xs text-[#444653]">2 Sesi Tersisa</span>
        </div>

        {/* Sesi 1: X MIPA 1 (Selesai Disimpan) */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#c4c5d5]/30 relative overflow-hidden">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#006a61]" />
              <span className="text-xs text-[#006a61] font-bold">Presensi Tersimpan</span>
            </div>
            <div className="flex items-center gap-1 text-[#444653]">
              <span className="material-symbols-outlined text-[15px]">schedule</span>
              <span className="text-xs font-medium">07:15 - 08:45 WIB</span>
            </div>
          </div>

          <div className="flex items-start justify-between gap-2 mb-2">
            <div className="min-w-0">
              <h3 className="font-headline text-[16px] font-bold text-[#0b1c30] truncate">
                X MIPA 1 • Fisika Dasar
              </h3>
              <p className="text-xs text-[#444653] mt-0.5">
                Ruang Lab Fisika 2 • 36 Total Siswa
              </p>
            </div>
            <div className="flex -space-x-2 flex-shrink-0">
              <img
                className="w-7 h-7 rounded-full object-cover ring-2 ring-white"
                src={ASSETS.studentPeer1}
                alt="Student 1"
              />
              <img
                className="w-7 h-7 rounded-full object-cover ring-2 ring-white"
                src={ASSETS.studentPeer2}
                alt="Student 2"
              />
              <div className="w-7 h-7 rounded-full bg-[#dde1ff] text-[#00288e] flex items-center justify-center text-[10px] font-bold ring-2 ring-white">
                +34
              </div>
            </div>
          </div>

          {/* Quick Tally Pills */}
          <div className="grid grid-cols-3 gap-2 py-1 mb-2">
            <div className="bg-[#86f2e4]/30 rounded-xl p-2 flex flex-col items-center">
              <span className="font-headline text-[18px] font-bold text-[#006a61] leading-none">
                34
              </span>
              <span className="text-[10px] text-[#006a61] font-bold uppercase mt-1">
                Hadir
              </span>
            </div>
            <div className="bg-[#eff4ff] rounded-xl p-2 flex flex-col items-center">
              <span className="font-headline text-[18px] font-bold text-[#0b1c30] leading-none">
                1
              </span>
              <span className="text-[10px] text-[#444653] font-semibold uppercase mt-1">
                Sakit
              </span>
            </div>
            <div className="bg-[#eff4ff] rounded-xl p-2 flex flex-col items-center">
              <span className="font-headline text-[18px] font-bold text-[#0b1c30] leading-none">
                1
              </span>
              <span className="text-[10px] text-[#444653] font-semibold uppercase mt-1">
                Izin
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onOpenRekapModal}
              className="flex-1 h-11 rounded-xl bg-[#eff4ff] hover:bg-[#e5eeff] text-[#00288e] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors active:scale-98"
              type="button"
            >
              <span className="material-symbols-outlined text-[18px]">fact_check</span>
              <span>Lihat Rekap / Edit Presensi</span>
            </button>
            <button
              onClick={() => onShowToast('Rekap kehadiran X MIPA 1 disalin ke clipboard untuk Wali Kelas.')}
              className="w-11 h-11 rounded-xl bg-[#eff4ff] hover:bg-[#e5eeff] text-[#444653] flex items-center justify-center transition-colors active:scale-95"
              type="button"
              aria-label="Bagikan Rekap ke Wali Kelas"
            >
              <span className="material-symbols-outlined text-[18px]">share</span>
            </button>
          </div>
        </div>

        {/* Sesi 2: XI MIPA 3 (Sesi Siang) */}
        <div className="bg-white rounded-2xl p-4 shadow-[0_4px_16px_rgba(0,40,142,0.08)] border border-[#ffddb8] relative overflow-hidden">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5 bg-[#ffddb8] px-2.5 py-0.5 rounded-full text-[#4c2e00]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#6b4200] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#6b4200]" />
              </span>
              <span className="text-xs font-bold">Siap Dimulai • Belum Presensi</span>
            </div>
            <div className="flex items-center gap-1 text-[#00288e] font-semibold text-xs">
              <span className="material-symbols-outlined text-[15px]">schedule</span>
              <span>13:00 - 14:30 WIB</span>
            </div>
          </div>

          <div className="mb-2">
            <h3 className="font-headline text-[17px] font-bold text-[#0b1c30]">
              XI MIPA 3 • Termodinamika
            </h3>
            <p className="text-xs text-[#444653] mt-0.5">
              Ruang Kelas 11-A (Lantai 2) • 35 Siswa Terdaftar
            </p>
          </div>

          {/* Quick Classroom Snapshot Banner */}
          <div className="bg-[#eff4ff] rounded-xl p-2.5 flex items-center justify-between mb-3 border border-[#d3e4fe]">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px] text-[#00288e]">
                notifications_active
              </span>
              <span className="text-xs text-[#0b1c30]">Belum ada siswa yang check-in</span>
            </div>
            <span className="text-xs font-bold text-[#ba1a1a]">0 / 35</span>
          </div>

          {/* Primary Action Buttons */}
          <div className="flex flex-col gap-2">
            <button
              onClick={() => onOpenQrModal('XI MIPA 3')}
              className="w-full h-11 rounded-xl bg-[#00288e] hover:bg-[#1e40af] text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-md active:scale-98 transition-all"
              type="button"
            >
              <span className="material-symbols-outlined text-[18px]">qr_code_scanner</span>
              <span>Mulai Presensi QR / Cek Manual</span>
            </button>
            <button
              onClick={() => onOpenManualModal('XI MIPA 3')}
              className="w-full h-10 rounded-xl bg-[#e5eeff] hover:bg-[#dce9ff] text-[#001453] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
              type="button"
            >
              <span className="material-symbols-outlined text-[18px]">checklist</span>
              <span>Buka Lembar Ceklis Cepat</span>
            </button>
          </div>
        </div>

        {/* Sesi 3: XII MIPA 2 (Sore) */}
        <div className="bg-white rounded-2xl p-4 opacity-85 shadow-xs border border-[#c4c5d5]/30">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs text-[#444653] font-semibold">Sesi Terakhir</span>
            <div className="flex items-center gap-1 text-[#444653]">
              <span className="material-symbols-outlined text-[15px]">schedule</span>
              <span className="text-xs">15:00 - 16:30 WIB</span>
            </div>
          </div>
          <h3 className="font-headline text-[16px] font-bold text-[#0b1c30]">
            XII MIPA 2 • Persiapan UTBK
          </h3>
          <p className="text-xs text-[#444653] mt-0.5">Auditorium Sains • 38 Siswa</p>
        </div>
      </section>

      {/* Quick Attendance Tool: Dual-Mode Drawer */}
      <section className="px-4 mb-4">
        <div className="bg-[#eff4ff] rounded-2xl p-4 border border-[#d3e4fe]">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h2 className="font-headline text-[16px] font-bold text-[#0b1c30]">
                Alat Presensi Praktis
              </h2>
              <p className="text-xs text-[#444653]">Pilih metode yang paling nyaman di kelas</p>
            </div>
            <span className="material-symbols-outlined text-[24px] text-[#00288e]">
              touch_app
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {/* Mode 1: QR Generator Card */}
            <button
              onClick={() => onOpenQrModal('XI MIPA 3')}
              className="bg-white p-3 rounded-xl flex flex-col text-left transition-all active:scale-95 shadow-xs hover:border-[#00288e] border border-[#c4c5d5]/30"
              type="button"
            >
              <div className="w-9 h-9 rounded-lg bg-[#dde1ff] text-[#00288e] flex items-center justify-center mb-1.5">
                <span className="material-symbols-outlined text-[20px]">qr_code_2</span>
              </div>
              <span className="text-xs font-bold text-[#0b1c30]">QR 15 Menit</span>
              <span className="text-[11px] text-[#444653] mt-0.5 line-clamp-2">
                Siswa mandiri scan kode di layar guru
              </span>
            </button>

            {/* Mode 2: Roster Checklist Card */}
            <button
              onClick={() => onOpenManualModal('XI MIPA 3')}
              className="bg-white p-3 rounded-xl flex flex-col text-left transition-all active:scale-95 shadow-xs hover:border-[#006a61] border border-[#c4c5d5]/30"
              type="button"
            >
              <div className="w-9 h-9 rounded-lg bg-[#86f2e4]/30 text-[#006a61] flex items-center justify-center mb-1.5">
                <span className="material-symbols-outlined text-[20px]">format_list_bulleted</span>
              </div>
              <span className="text-xs font-bold text-[#0b1c30]">Daftar Ceklis</span>
              <span className="text-[11px] text-[#444653] mt-0.5 line-clamp-2">
                Tandai H, S, I, A sekali sentuh
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Weekly Attendance Analytics & Sparkline */}
      <section className="px-4 mb-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#c4c5d5]/30">
          <div className="flex items-start justify-between mb-3">
            <div>
              <span className="text-[11px] text-[#444653] uppercase tracking-wider font-bold">
                Rekap Mingguan
              </span>
              <div className="flex items-baseline gap-2 mt-0.5">
                <span className="font-headline text-[24px] font-bold text-[#00288e]">
                  95.8%
                </span>
                <span className="text-xs text-[#006a61] font-bold flex items-center">
                  <span className="material-symbols-outlined text-[14px]">trending_up</span>{' '}
                  +1.4%
                </span>
              </div>
              <p className="text-xs text-[#444653] mt-0.5">
                Rata-rata kehadiran seluruh kelas binaan
              </p>
            </div>
            <div className="w-9 h-9 rounded-full bg-[#eff4ff] flex items-center justify-center text-[#00288e]">
              <span className="material-symbols-outlined text-[20px]">insights</span>
            </div>
          </div>

          {/* Weekly Trend Bars */}
          <div className="space-y-2.5 mb-3">
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-[#0b1c30] font-semibold">X MIPA 1 (36 Siswa)</span>
                <span className="text-[#00288e] font-bold">97.2%</span>
              </div>
              <div className="h-2 w-full bg-[#eff4ff] rounded-full overflow-hidden flex">
                <div className="h-full bg-[#006a61] rounded-full" style={{ width: '97.2%' }} />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-[#0b1c30] font-semibold">XI MIPA 3 (35 Siswa)</span>
                <span className="text-[#00288e] font-bold">94.5%</span>
              </div>
              <div className="h-2 w-full bg-[#eff4ff] rounded-full overflow-hidden flex">
                <div className="h-full bg-[#1e40af] rounded-full" style={{ width: '94.5%' }} />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-[#0b1c30] font-semibold">XII MIPA 2 (38 Siswa)</span>
                <span className="text-[#00288e] font-bold">95.7%</span>
              </div>
              <div className="h-2 w-full bg-[#eff4ff] rounded-full overflow-hidden flex">
                <div className="h-full bg-[#6bd8cb] rounded-full" style={{ width: '95.7%' }} />
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-[#c4c5d5]/30 flex items-center gap-1.5 text-[#444653] text-xs">
            <span className="material-symbols-outlined text-[16px] text-[#006a61]">verified</span>
            <span>
              Tingkat kehadiran terbaik: <b>X MIPA 1</b> dengan 97.2%
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};
