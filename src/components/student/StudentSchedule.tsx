import React, { useState } from 'react';

interface StudentScheduleProps {
  onOpenScanQr: () => void;
  onOpenPermissionModal: () => void;
  onShowToast: (msg: string) => void;
}

export const StudentSchedule: React.FC<StudentScheduleProps> = ({
  onOpenScanQr,
  onOpenPermissionModal,
  onShowToast,
}) => {
  const [selectedDate, setSelectedDate] = useState<number>(22);

  const dates = [
    { day: 'Sen', date: 21, hasDot: true },
    { day: 'Sel', date: 22, hasDot: true },
    { day: 'Rab', date: 23, hasDot: false },
    { day: 'Kam', date: 24, hasDot: false },
    { day: 'Jum', date: 25, hasDot: false },
  ];

  return (
    <div className="flex flex-col w-full pb-8">
      {/* Weekly Date Strip */}
      <section className="px-4 pt-3 pb-2">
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
            onClick={onOpenPermissionModal}
            className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#ffddb8] text-[#4c2e00] text-xs font-bold active:scale-95 transition-all shadow-xs"
          >
            <span className="material-symbols-outlined text-[16px]">medical_services</span>
            <span>Ajukan Izin / Sakit</span>
          </button>
        </div>

        <div className="grid grid-cols-5 gap-2">
          {dates.map((d) => {
            const isActive = selectedDate === d.date;
            return (
              <button
                key={d.date}
                onClick={() => {
                  setSelectedDate(d.date);
                  onShowToast(`Menampilkan jadwal belajar untuk tanggal ${d.date} Oktober 2024`);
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

      {/* Attendance Summary Farhan */}
      <section className="px-4 py-2">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#c4c5d5]/30">
          <div className="flex items-center justify-between mb-3">
            <div>
              <span className="text-[10px] text-[#444653] font-bold uppercase tracking-wider">
                Catatan Presensi Semester Ganjil
              </span>
              <div className="flex items-baseline gap-2 mt-0.5">
                <span className="font-headline text-[24px] font-bold text-[#006a61]">
                  98%
                </span>
                <span className="text-xs text-[#006a61] font-semibold">Tingkat Kehadiran</span>
              </div>
            </div>
            <div className="w-10 h-10 rounded-xl bg-[#86f2e4]/30 text-[#006a61] flex items-center justify-center">
              <span className="material-symbols-outlined text-[22px]">how_to_reg</span>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2 text-center">
            <div className="p-2 rounded-xl bg-[#eff4ff]">
              <span className="font-headline text-base font-bold text-[#006a61]">47</span>
              <span className="text-[10px] text-[#444653] block uppercase font-bold">Hadir</span>
            </div>
            <div className="p-2 rounded-xl bg-[#eff4ff]">
              <span className="font-headline text-base font-bold text-[#6b4200]">0</span>
              <span className="text-[10px] text-[#444653] block uppercase font-bold">Sakit</span>
            </div>
            <div className="p-2 rounded-xl bg-[#eff4ff]">
              <span className="font-headline text-base font-bold text-[#00288e]">1</span>
              <span className="text-[10px] text-[#444653] block uppercase font-bold">Izin</span>
            </div>
            <div className="p-2 rounded-xl bg-[#eff4ff]">
              <span className="font-headline text-base font-bold text-[#ba1a1a]">0</span>
              <span className="text-[10px] text-[#444653] block uppercase font-bold">Alpa</span>
            </div>
          </div>
        </div>
      </section>

      {/* Sesi Pelajaran Hari Ini */}
      <section className="px-4 py-2 space-y-3">
        <div className="flex items-center justify-between">
          <span className="font-headline text-[17px] font-bold text-[#0b1c30]">
            Sesi Hari Ini (Selasa, 22 Okt)
          </span>
          <span className="text-xs text-[#444653]">4 Jam Pelajaran</span>
        </div>

        {/* Sesi 1 */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#c4c5d5]/30 flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <span className="px-2.5 py-0.5 rounded-full bg-[#86f2e4]/30 text-[#006a61] text-xs font-bold flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]">check_circle</span>
              Telah Hadir (07:10 WIB)
            </span>
            <span className="text-xs text-[#444653] font-medium">07:15 - 08:45 WIB</span>
          </div>

          <div>
            <h3 className="font-headline text-[16px] font-bold text-[#0b1c30]">
              Fisika Dasar: Termodinamika
            </h3>
            <p className="text-xs text-[#444653] mt-0.5">
              Pak Aris, M.Pd. • Lab Fisika 2
            </p>
          </div>
        </div>

        {/* Sesi 2 (Next / Active Scan) */}
        <div className="bg-white rounded-2xl p-4 shadow-md border-2 border-[#00288e]/30 flex flex-col gap-3 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#dde1ff] text-[#00288e] text-xs font-bold">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00288e] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00288e]" />
              </span>
              Sesi Berikutnya
            </div>
            <span className="text-xs text-[#00288e] font-bold">09:00 - 10:30 WIB</span>
          </div>

          <div>
            <h3 className="font-headline text-[17px] font-bold text-[#0b1c30]">
              Matematika Wajib: Fungsi Kuadrat
            </h3>
            <p className="text-xs text-[#444653] mt-0.5">
              Pak Aris, M.Pd. • Lab Komputer 2 (Gedung B)
            </p>
          </div>

          <button
            onClick={onOpenScanQr}
            className="w-full h-11 rounded-xl bg-[#00288e] hover:bg-[#1e40af] text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-sm active:scale-98 transition-all"
          >
            <span className="material-symbols-outlined text-[18px]">qr_code_scanner</span>
            <span>Buka Pemindai QR Presensi Kelas</span>
          </button>
        </div>

        {/* Sesi 3 */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#c4c5d5]/30 opacity-90 flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#757684]">Mendatang</span>
            <span className="text-xs text-[#444653]">10:45 - 12:15 WIB</span>
          </div>
          <div>
            <h3 className="font-headline text-[16px] font-bold text-[#0b1c30]">
              Bahasa Inggris: Narrative Text
            </h3>
            <p className="text-xs text-[#444653] mt-0.5">
              Ms. Sarah Jenkins • Ruang 10-A
            </p>
          </div>
        </div>

        {/* Sesi 4 */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#c4c5d5]/30 opacity-80 flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#757684]">Sesi Siang</span>
            <span className="text-xs text-[#444653]">13:00 - 14:30 WIB</span>
          </div>
          <div>
            <h3 className="font-headline text-[16px] font-bold text-[#0b1c30]">
              Biologi Peminatan: Struktur Sel
            </h3>
            <p className="text-xs text-[#444653] mt-0.5">
              Ibu Retno, M.Si. • Lab Biologi Terpadu
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
