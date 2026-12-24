import React from 'react';
import { UserRole } from '../../types';

interface NotificationsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  role: UserRole;
  onActionClick: (title: string) => void;
}

export const NotificationsDrawer: React.FC<NotificationsDrawerProps> = ({
  isOpen,
  onClose,
  role,
  onActionClick,
}) => {
  if (!isOpen) return null;

  const teacherNotifications = [
    {
      id: 'tn1',
      title: 'Pengumpulan Tugas Baru',
      desc: 'Siti Rahma (X MIPA 1) mengumpulkan Tugas Vektor Bab 3.',
      time: '5 menit yang lalu',
      type: 'submission',
      icon: 'upload_file',
      color: 'text-[#00288e] bg-[#dde1ff]',
    },
    {
      id: 'tn2',
      title: 'Permohonan Izin Siswa',
      desc: 'Ahmad Fauzi mengajukan izin sakit dengan surat dokter.',
      time: '15 menit yang lalu',
      type: 'permit',
      icon: 'medical_services',
      color: 'text-[#6b4200] bg-[#ffddb8]',
    },
    {
      id: 'tn3',
      title: 'Pertanyaan Forum Kelas',
      desc: 'Dian Nugraha bertanya pada topik materi Integral Parsial.',
      time: '42 menit yang lalu',
      type: 'forum',
      icon: 'forum',
      color: 'text-[#006a61] bg-[#86f2e4]/40',
    },
  ];

  const studentNotifications = [
    {
      id: 'sn1',
      title: 'Peringatan Tenggat Tugas',
      desc: 'Tugas 3: Analisis Grafik Fungsi Kuadrat harus diserahkan besok 23:59 WIB.',
      time: '1 jam yang lalu',
      type: 'deadline',
      icon: 'alarm',
      color: 'text-[#ba1a1a] bg-[#ffdad6]',
    },
    {
      id: 'sn2',
      title: 'Nilai Kuis Diterbitkan',
      desc: 'Pak Aris memberikan nilai 92/100 (Predikat A) pada Kuis Trigonometri.',
      time: 'Kemarin, 14:20 WIB',
      type: 'grade',
      icon: 'stars',
      color: 'text-[#006a61] bg-[#86f2e4]/40',
    },
    {
      id: 'sn3',
      title: 'Pengumuman Akademik',
      desc: 'Ujian Tengah Semester (UTS) dijadwalkan mulai 4 November 2024.',
      time: '2 hari lalu',
      type: 'announcement',
      icon: 'campaign',
      color: 'text-[#00288e] bg-[#dde1ff]',
    },
  ];

  const list = role === 'teacher' ? teacherNotifications : studentNotifications;

  return (
    <div className="fixed inset-0 z-50 bg-[#213145]/40 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl flex flex-col gap-3 animate-in slide-in-from-bottom duration-200 max-h-[80vh] overflow-hidden">
        <div className="flex items-center justify-between border-b border-[#c4c5d5]/30 pb-3">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#00288e] text-[22px]">
              notifications_active
            </span>
            <h3 className="font-headline text-[17px] text-[#0b1c30] font-bold">
              Notifikasi {role === 'teacher' ? 'Pengajar' : 'Siswa'}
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

        <div className="flex-1 overflow-y-auto space-y-2.5 pr-1 no-scrollbar">
          {list.map((item) => (
            <div
              key={item.id}
              onClick={() => {
                onActionClick(item.title);
                onClose();
              }}
              className="p-3 rounded-2xl bg-[#eff4ff]/60 border border-[#c4c5d5]/30 hover:bg-[#eff4ff] active:scale-98 transition-all cursor-pointer flex items-start gap-3"
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${item.color}`}
              >
                <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-[#0b1c30] truncate">
                    {item.title}
                  </h4>
                  <span className="text-[10px] text-[#757684] flex-shrink-0">
                    {item.time}
                  </span>
                </div>
                <p className="text-[11px] text-[#444653] mt-0.5 leading-snug">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={onClose}
          className="w-full h-11 rounded-xl bg-[#e5eeff] text-[#00288e] text-xs font-semibold hover:bg-[#dce9ff] transition-colors mt-1"
        >
          Tutup
        </button>
      </div>
    </div>
  );
};
