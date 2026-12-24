import React from 'react';
import { UserRole, TeacherTab, StudentTab } from '../types';
import { ASSETS } from '../data/mockData';

interface HeaderProps {
  role: UserRole;
  onRoleChange: (newRole: UserRole) => void;
  teacherTab: TeacherTab;
  studentTab: StudentTab;
  onOpenNotifications: () => void;
  isMobileFrame: boolean;
  onToggleMobileFrame: () => void;
  unreadCount?: number;
}

export const Header: React.FC<HeaderProps> = ({
  role,
  onRoleChange,
  teacherTab,
  studentTab,
  onOpenNotifications,
  isMobileFrame,
  onToggleMobileFrame,
  unreadCount = 2,
}) => {
  const getSubTitle = () => {
    if (role === 'teacher') {
      switch (teacherTab) {
        case 'beranda':
          return 'BERANDA';
        case 'kelas-saya':
          return 'KELAS SAYA';
        case 'tugas-dan-nilai':
          return 'TUGAS DAN NILAI';
        case 'jadwal-dan-presensi':
          return 'JADWAL DAN PRESENSI';
      }
    } else {
      switch (studentTab) {
        case 'student-dashboard':
          return 'PORTAL SISWA';
        case 'student-courses':
          return 'PORTAL SISWA';
        case 'student-assignments':
          return 'PORTAL SISWA';
        case 'student-schedule':
          return 'PORTAL SISWA';
      }
    }
  };

  const logoSrc = role === 'teacher' ? ASSETS.logoTeacher : ASSETS.logoStudent;
  const avatarSrc = role === 'teacher' ? ASSETS.teacherAvatar : ASSETS.studentAvatar;
  const userName = role === 'teacher' ? 'Pak Aris, M.Pd.' : 'Farhan Pratama';
  const roleBadge = role === 'teacher' ? 'Guru' : 'Siswa';

  return (
    <header className="sticky top-0 inset-x-0 z-40 bg-[#f8f9ff]/90 backdrop-blur-xl border-b border-[#0b1c30]/5 shadow-[0_1px_8px_rgba(11,28,48,0.04)] pt-safe">
      <div className="h-16 px-4 flex items-center justify-between gap-2 max-w-7xl mx-auto">
        {/* Brand Logo & Section Title */}
        <div className="flex items-center gap-2.5 min-w-0">
          <img
            alt="GuruPintar Logo"
            className="h-8 w-auto object-contain flex-shrink-0"
            src={logoSrc}
          />
          <div className="flex flex-col min-w-0">
            <span className="font-headline text-[17px] font-bold text-[#00288e] tracking-tight truncate leading-tight">
              GuruPintar
            </span>
            <span className="text-[11px] font-semibold text-[#444653] truncate uppercase tracking-wider">
              {getSubTitle()}
            </span>
          </div>
        </div>

        {/* Center / Right controls: Role Selector + Device Mode + Notifications + Avatar */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Quick Role Switcher Pill */}
          <div className="flex items-center bg-[#e5eeff] p-0.5 rounded-full text-xs font-semibold shadow-inner">
            <button
              onClick={() => onRoleChange('teacher')}
              className={`px-2.5 py-1 rounded-full transition-all duration-200 flex items-center gap-1 ${
                role === 'teacher'
                  ? 'bg-[#00288e] text-white shadow-sm'
                  : 'text-[#444653] hover:text-[#0b1c30]'
              }`}
              title="Masuk sebagai Pak Aris (Guru)"
            >
              <span className="text-xs">👨‍🏫</span>
              <span className="hidden sm:inline">Guru</span>
            </button>
            <button
              onClick={() => onRoleChange('student')}
              className={`px-2.5 py-1 rounded-full transition-all duration-200 flex items-center gap-1 ${
                role === 'student'
                  ? 'bg-[#00288e] text-white shadow-sm'
                  : 'text-[#444653] hover:text-[#0b1c30]'
              }`}
              title="Masuk sebagai Farhan (Siswa)"
            >
              <span className="text-xs">👨‍🎓</span>
              <span className="hidden sm:inline">Siswa</span>
            </button>
          </div>

          {/* Desktop/Mobile Frame Toggle for preview convenience */}
          <button
            onClick={onToggleMobileFrame}
            className="hidden md:flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#e5eeff] hover:bg-[#dce9ff] text-[#00288e] text-[11px] font-semibold transition-colors"
            title={isMobileFrame ? 'Tampilan Lebar / Full Width' : 'Tampilan Bingkai Mobile'}
          >
            <span className="material-symbols-outlined text-[16px]">
              {isMobileFrame ? 'fullscreen' : 'smartphone'}
            </span>
            <span>{isMobileFrame ? 'Penuh' : 'HP'}</span>
          </button>

          {/* Notifications Trigger */}
          <button
            aria-label="Notifikasi"
            onClick={onOpenNotifications}
            className="relative w-10 h-10 flex items-center justify-center rounded-full text-[#444653] hover:bg-[#dce9ff] active:scale-95 transition-all"
            type="button"
          >
            <span className="material-symbols-outlined text-[22px]">notifications</span>
            {unreadCount > 0 && (
              <span className="absolute top-2 right-2 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ba1a1a] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#ba1a1a]"></span>
              </span>
            )}
          </button>

          {/* Profile Avatar & Tooltip */}
          <button
            onClick={() => onRoleChange(role === 'teacher' ? 'student' : 'teacher')}
            className="flex items-center gap-1.5 p-0.5 rounded-full hover:ring-2 hover:ring-[#00288e]/30 transition-all group"
            title={`Profil: ${userName} (${roleBadge}) - Klik untuk ganti peran`}
          >
            <img
              alt={userName}
              className="w-8 h-8 rounded-full object-cover shadow-[0_1px_3px_rgba(15,23,42,0.08)] ring-1 ring-[#00288e]/20"
              src={avatarSrc}
            />
          </button>
        </div>
      </div>
    </header>
  );
};
