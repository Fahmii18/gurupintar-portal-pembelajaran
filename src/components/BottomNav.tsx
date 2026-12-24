import React from 'react';
import { UserRole, TeacherTab, StudentTab } from '../types';

interface BottomNavProps {
  role: UserRole;
  teacherTab: TeacherTab;
  onTeacherTabChange: (tab: TeacherTab) => void;
  studentTab: StudentTab;
  onStudentTabChange: (tab: StudentTab) => void;
  teacherPendingCount?: number;
  studentPendingCount?: number;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  role,
  teacherTab,
  onTeacherTabChange,
  studentTab,
  onStudentTabChange,
  teacherPendingCount = 12,
  studentPendingCount = 3,
}) => {
  return (
    <nav className="fixed bottom-0 inset-x-0 z-40 pb-safe bg-[#f8f9ff]/95 backdrop-blur-xl border-t border-[#0b1c30]/5 shadow-[0_-2px_12px_rgba(11,28,48,0.06)]">
      <div className="max-w-md mx-auto flex justify-around items-center h-16 px-1">
        {role === 'teacher' ? (
          <>
            {/* Beranda */}
            <button
              onClick={() => onTeacherTabChange('beranda')}
              className={`flex flex-col items-center justify-center flex-1 h-12 transition-all ${
                teacherTab === 'beranda'
                  ? 'text-[#00288e] font-semibold scale-105'
                  : 'text-[#444653] hover:text-[#0b1c30]'
              }`}
            >
              <span
                className={`material-symbols-outlined text-[22px] ${
                  teacherTab === 'beranda' ? 'fill-1' : ''
                }`}
              >
                dashboard
              </span>
              <span className="text-[11px] font-medium tracking-tight mt-0.5 truncate">
                Beranda
              </span>
            </button>

            {/* Kelas Saya */}
            <button
              onClick={() => onTeacherTabChange('kelas-saya')}
              className={`flex flex-col items-center justify-center flex-1 h-12 transition-all ${
                teacherTab === 'kelas-saya'
                  ? 'text-[#00288e] font-semibold scale-105'
                  : 'text-[#444653] hover:text-[#0b1c30]'
              }`}
            >
              <span
                className={`material-symbols-outlined text-[22px] ${
                  teacherTab === 'kelas-saya' ? 'fill-1' : ''
                }`}
              >
                school
              </span>
              <span className="text-[11px] font-medium tracking-tight mt-0.5 truncate">
                Kelas Saya
              </span>
            </button>

            {/* Tugas & Nilai */}
            <button
              onClick={() => onTeacherTabChange('tugas-dan-nilai')}
              className={`flex flex-col items-center justify-center flex-1 h-12 relative transition-all ${
                teacherTab === 'tugas-dan-nilai'
                  ? 'text-[#00288e] font-semibold scale-105'
                  : 'text-[#444653] hover:text-[#0b1c30]'
              }`}
            >
              <div className="relative flex items-center justify-center">
                <span
                  className={`material-symbols-outlined text-[22px] ${
                    teacherTab === 'tugas-dan-nilai' ? 'fill-1' : ''
                  }`}
                >
                  rate_review
                </span>
                {teacherPendingCount > 0 && (
                  <span className="absolute -top-1 -right-2.5 px-1.5 py-0.5 rounded-full bg-[#ffb95f] text-[#2a1700] text-[10px] leading-none font-bold shadow-xs">
                    {teacherPendingCount}
                  </span>
                )}
              </div>
              <span className="text-[11px] font-medium tracking-tight mt-0.5 truncate">
                Tugas & Nilai
              </span>
            </button>

            {/* Jadwal & Presensi */}
            <button
              onClick={() => onTeacherTabChange('jadwal-dan-presensi')}
              className={`flex flex-col items-center justify-center flex-1 h-12 transition-all ${
                teacherTab === 'jadwal-dan-presensi'
                  ? 'text-[#00288e] font-semibold scale-105'
                  : 'text-[#444653] hover:text-[#0b1c30]'
              }`}
            >
              <span
                className={`material-symbols-outlined text-[22px] ${
                  teacherTab === 'jadwal-dan-presensi' ? 'fill-1' : ''
                }`}
              >
                event_available
              </span>
              <span className="text-[11px] font-medium tracking-tight mt-0.5 truncate">
                Jadwal & Presensi
              </span>
            </button>
          </>
        ) : (
          <>
            {/* Beranda Siswa */}
            <button
              onClick={() => onStudentTabChange('student-dashboard')}
              className={`flex flex-col items-center justify-center flex-1 h-12 transition-all ${
                studentTab === 'student-dashboard'
                  ? 'text-[#00288e] font-semibold scale-105'
                  : 'text-[#444653] hover:text-[#0b1c30]'
              }`}
            >
              <span
                className={`material-symbols-outlined text-[22px] ${
                  studentTab === 'student-dashboard' ? 'fill-1' : ''
                }`}
              >
                grid_view
              </span>
              <span className="text-[11px] font-medium tracking-tight mt-0.5 truncate">
                Beranda
              </span>
            </button>

            {/* Pelajaran Siswa */}
            <button
              onClick={() => onStudentTabChange('student-courses')}
              className={`flex flex-col items-center justify-center flex-1 h-12 transition-all ${
                studentTab === 'student-courses'
                  ? 'text-[#00288e] font-semibold scale-105'
                  : 'text-[#444653] hover:text-[#0b1c30]'
              }`}
            >
              <span
                className={`material-symbols-outlined text-[22px] ${
                  studentTab === 'student-courses' ? 'fill-1' : ''
                }`}
              >
                menu_book
              </span>
              <span className="text-[11px] font-medium tracking-tight mt-0.5 truncate">
                Pelajaran
              </span>
            </button>

            {/* Tugas Siswa */}
            <button
              onClick={() => onStudentTabChange('student-assignments')}
              className={`flex flex-col items-center justify-center flex-1 h-12 relative transition-all ${
                studentTab === 'student-assignments'
                  ? 'text-[#00288e] font-semibold scale-105'
                  : 'text-[#444653] hover:text-[#0b1c30]'
              }`}
            >
              <div className="relative flex items-center justify-center">
                <span
                  className={`material-symbols-outlined text-[22px] ${
                    studentTab === 'student-assignments' ? 'fill-1' : ''
                  }`}
                >
                  assignment_turned_in
                </span>
                {studentPendingCount > 0 && (
                  <span className="absolute -top-1 -right-2 px-1.5 py-0.2 bg-[#ba1a1a] text-white text-[10px] rounded-full leading-tight font-bold shadow-xs">
                    {studentPendingCount}
                  </span>
                )}
              </div>
              <span className="text-[11px] font-medium tracking-tight mt-0.5 truncate">
                Tugas
              </span>
            </button>

            {/* Jadwal Siswa */}
            <button
              onClick={() => onStudentTabChange('student-schedule')}
              className={`flex flex-col items-center justify-center flex-1 h-12 transition-all ${
                studentTab === 'student-schedule'
                  ? 'text-[#00288e] font-semibold scale-105'
                  : 'text-[#444653] hover:text-[#0b1c30]'
              }`}
            >
              <span
                className={`material-symbols-outlined text-[22px] ${
                  studentTab === 'student-schedule' ? 'fill-1' : ''
                }`}
              >
                event_available
              </span>
              <span className="text-[11px] font-medium tracking-tight mt-0.5 truncate">
                Jadwal
              </span>
            </button>
          </>
        )}
      </div>
    </nav>
  );
};
