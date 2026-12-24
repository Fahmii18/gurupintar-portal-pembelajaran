import React, { useState } from 'react';
import { UserRole, TeacherTab, StudentTab, ClassItem, TaskItem, StudentTask, StudentCourse } from './types';
import {
  INITIAL_TEACHER_CLASSES,
  INITIAL_TEACHER_TASKS,
  INITIAL_STUDENT_COURSES,
  INITIAL_STUDENT_TASKS,
} from './data/mockData';

// Shared Components
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { Toast } from './components/Toast';

// Teacher Views
import { TeacherHome } from './components/teacher/TeacherHome';
import { TeacherClasses } from './components/teacher/TeacherClasses';
import { TeacherTasks } from './components/teacher/TeacherTasks';
import { TeacherSchedule } from './components/teacher/TeacherSchedule';

// Student Views
import { StudentHome } from './components/student/StudentHome';
import { StudentCourses } from './components/student/StudentCourses';
import { StudentTasks } from './components/student/StudentTasks';
import { StudentSchedule } from './components/student/StudentSchedule';

// Modals
import { CreateClassModal } from './components/modals/CreateClassModal';
import { QuickGradeModal } from './components/modals/QuickGradeModal';
import { AttendanceQrModal } from './components/modals/AttendanceQrModal';
import { ManualRosterModal } from './components/modals/ManualRosterModal';
import { AttendanceRekapModal } from './components/modals/AttendanceRekapModal';
import { StudentScanQrModal } from './components/modals/StudentScanQrModal';
import { StudentSubmitTaskModal } from './components/modals/StudentSubmitTaskModal';
import { StudentQuizModal } from './components/modals/StudentQuizModal';
import { StudentPermissionModal } from './components/modals/StudentPermissionModal';
import { NotificationsDrawer } from './components/modals/NotificationsDrawer';

export default function App() {
  // Navigation & Role State
  const [role, setRole] = useState<UserRole>('teacher');
  const [teacherTab, setTeacherTab] = useState<TeacherTab>('beranda');
  const [studentTab, setStudentTab] = useState<StudentTab>('student-dashboard');
  const [isMobileFrame, setIsMobileFrame] = useState<boolean>(true);

  // Data State
  const [classes, setClasses] = useState<ClassItem[]>(INITIAL_TEACHER_CLASSES);
  const [teacherTasks, setTeacherTasks] = useState<TaskItem[]>(INITIAL_TEACHER_TASKS);
  const [studentCourses] = useState<StudentCourse[]>(INITIAL_STUDENT_COURSES);
  const [studentTasks, setStudentTasks] = useState<StudentTask[]>(INITIAL_STUDENT_TASKS);

  // Toast Notification State
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 4000);
  };

  // Modals Visibility State
  const [isCreateClassOpen, setIsCreateClassOpen] = useState(false);
  const [gradeModalInfo, setGradeModalInfo] = useState<{
    isOpen: boolean;
    title: string;
    classGroup: string;
  }>({
    isOpen: false,
    title: '',
    classGroup: '',
  });
  const [qrModalInfo, setQrModalInfo] = useState<{ isOpen: boolean; className: string }>({
    isOpen: false,
    className: '',
  });
  const [manualRosterInfo, setManualRosterInfo] = useState<{
    isOpen: boolean;
    className: string;
  }>({
    isOpen: false,
    className: '',
  });
  const [isRekapModalOpen, setIsRekapModalOpen] = useState(false);
  const [isScanQrOpen, setIsScanQrOpen] = useState(false);
  const [selectedTaskToSubmit, setSelectedTaskToSubmit] = useState<StudentTask | null>(null);
  const [isQuizModalOpen, setIsQuizModalOpen] = useState(false);
  const [isPermissionModalOpen, setIsPermissionModalOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  // Teacher Handlers
  const handleCreateClass = (newClassData: Partial<ClassItem>) => {
    const newClass: ClassItem = {
      id: `c_${Date.now()}`,
      name: newClassData.name || 'Kelas Baru',
      grade: newClassData.grade || 'Kelas X',
      code: newClassData.code || 'CLS-NEW-2025',
      room: newClassData.room || 'Ruang Kelas',
      category: newClassData.category || 'Wajib',
      studentsCount: newClassData.studentsCount || 36,
      modulesCount: newClassData.modulesCount || 1,
      activeTasksCount: newClassData.activeTasksCount || 1,
      progressPercent: 0,
      progressLabel: '0% Baru',
      currentWeek: 'Minggu ke-1',
      currentTopic: 'Bab 1: Pengenalan Materi',
      materials: {
        pdf: 'Silabus Kelas.pdf',
        video: 'Video Sambutan',
      },
      accentColor: newClassData.accentColor || '#00288e',
    };
    setClasses([newClass, ...classes]);
    showToast(`Kelas "${newClass.name}" berhasil dibuat dan ditambahkan ke daftar!`);
  };

  const handleGradeSaved = (studentName: string, score: number, feedback: string) => {
    // Update pending counter in tasks
    setTeacherTasks((prev) =>
      prev.map((t) => {
        if (t.pendingCount > 0) {
          return {
            ...t,
            pendingCount: Math.max(0, t.pendingCount - 1),
            gradedCount: t.gradedCount + 1,
          };
        }
        return t;
      })
    );
    showToast(
      `Nilai ${score} tersimpan untuk ${studentName}! Catatan: "${feedback || 'Lengkap'}"`
    );
  };

  const handleSaveManualRoster = (stats: {
    hadir: number;
    sakit: number;
    izin: number;
    alpa: number;
  }) => {
    showToast(
      `Presensi berhasil disimpan: ${stats.hadir} Hadir, ${stats.sakit} Sakit, ${stats.izin} Izin, ${stats.alpa} Alpa.`
    );
  };

  // Student Handlers
  const handleStudentSubmitTask = (taskId: string, fileName: string) => {
    setStudentTasks((prev) =>
      prev.map((t) =>
        t.id === taskId
          ? {
              ...t,
              status: 'review',
            }
          : t
      )
    );
    showToast(`Tugas berhasil diserahkan dengan berkas: "${fileName}"!`);
  };

  const handleQuizCompleted = (score: number) => {
    setStudentTasks((prev) =>
      prev.map((t) =>
        t.id === 'st3'
          ? {
              ...t,
              status: 'done',
              grade: score,
              feedback: 'Kuis online selesai otomatis. Pemahaman konsep sangat baik!',
            }
          : t
      )
    );
    showToast(`Kuis selesai dengan skor ${score}/100! Data nilai tercatat di buku nilai.`);
  };

  const handleStudentPermissionSubmitted = (reason: string, type: 'Sakit' | 'Izin') => {
    showToast(`Pengajuan ${type} telah terkirim ke Pak Aris dan Wali Kelas.`);
  };

  // Counts for Badges
  const teacherPendingTotal = teacherTasks.reduce((acc, t) => acc + t.pendingCount, 0);
  const studentPendingTotal = studentTasks.filter((t) => t.status === 'todo').length;

  return (
    <div className="min-h-screen bg-[#eff4ff] text-[#0b1c30] flex flex-col items-center">
      {/* Toast Notification Container */}
      <Toast message={toastMessage} onClose={() => setToastMessage(null)} />

      {/* Main Responsive Wrapper */}
      <div
        className={`w-full bg-[#f8f9ff] min-h-screen flex flex-col transition-all duration-300 ${
          isMobileFrame
            ? 'max-w-md shadow-2xl border-x border-[#0b1c30]/10 my-0 sm:my-2 sm:rounded-3xl overflow-hidden'
            : 'max-w-4xl shadow-xl'
        }`}
      >
        {/* Sticky Header */}
        <Header
          role={role}
          onRoleChange={(newRole) => {
            setRole(newRole);
            showToast(
              newRole === 'teacher'
                ? 'Beralih ke Portal Guru: Pak Aris, M.Pd.'
                : 'Beralih ke Portal Siswa: Farhan Pratama'
            );
          }}
          teacherTab={teacherTab}
          studentTab={studentTab}
          onOpenNotifications={() => setIsNotificationsOpen(true)}
          isMobileFrame={isMobileFrame}
          onToggleMobileFrame={() => setIsMobileFrame(!isMobileFrame)}
          unreadCount={role === 'teacher' ? 3 : 2}
        />

        {/* Dynamic Screen Content */}
        <main className="flex-1 overflow-y-auto pb-20">
          {role === 'teacher' ? (
            <>
              {teacherTab === 'beranda' && (
                <TeacherHome
                  onNavigateTab={(tab) => setTeacherTab(tab)}
                  onOpenQuickGrade={(title, classGroup) =>
                    setGradeModalInfo({ isOpen: true, title, classGroup })
                  }
                  onOpenAttendanceModal={(className) =>
                    setQrModalInfo({ isOpen: true, className })
                  }
                  onShowToast={showToast}
                />
              )}

              {teacherTab === 'kelas-saya' && (
                <TeacherClasses
                  classes={classes}
                  onOpenCreateClass={() => setIsCreateClassOpen(true)}
                  onShowToast={showToast}
                />
              )}

              {teacherTab === 'tugas-dan-nilai' && (
                <TeacherTasks
                  tasks={teacherTasks}
                  onOpenQuickGrade={(title, classGroup) =>
                    setGradeModalInfo({ isOpen: true, title, classGroup })
                  }
                  onShowToast={showToast}
                />
              )}

              {teacherTab === 'jadwal-dan-presensi' && (
                <TeacherSchedule
                  onOpenQrModal={(className) => setQrModalInfo({ isOpen: true, className })}
                  onOpenManualModal={(className) =>
                    setManualRosterInfo({ isOpen: true, className })
                  }
                  onOpenRekapModal={() => setIsRekapModalOpen(true)}
                  onShowToast={showToast}
                />
              )}
            </>
          ) : (
            <>
              {studentTab === 'student-dashboard' && (
                <StudentHome
                  onNavigateTab={(tab) => setStudentTab(tab)}
                  onOpenScanQr={() => setIsScanQrOpen(true)}
                  onOpenQuiz={() => setIsQuizModalOpen(true)}
                  onOpenSubmitTask={(task) => setSelectedTaskToSubmit(task)}
                  urgentTask={studentTasks.find((t) => t.isUrgent && t.status === 'todo') || null}
                  onShowToast={showToast}
                />
              )}

              {studentTab === 'student-courses' && (
                <StudentCourses courses={studentCourses} onShowToast={showToast} />
              )}

              {studentTab === 'student-assignments' && (
                <StudentTasks
                  tasks={studentTasks}
                  onOpenSubmitTask={(task) => setSelectedTaskToSubmit(task)}
                  onOpenQuizModal={() => setIsQuizModalOpen(true)}
                  onShowToast={showToast}
                />
              )}

              {studentTab === 'student-schedule' && (
                <StudentSchedule
                  onOpenScanQr={() => setIsScanQrOpen(true)}
                  onOpenPermissionModal={() => setIsPermissionModalOpen(true)}
                  onShowToast={showToast}
                />
              )}
            </>
          )}
        </main>

        {/* Sticky Mobile Bottom Navigation Bar */}
        <BottomNav
          role={role}
          teacherTab={teacherTab}
          onTeacherTabChange={(tab) => setTeacherTab(tab)}
          studentTab={studentTab}
          onStudentTabChange={(tab) => setStudentTab(tab)}
          teacherPendingCount={teacherPendingTotal}
          studentPendingCount={studentPendingTotal}
        />
      </div>

      {/* Teacher Modals */}
      <CreateClassModal
        isOpen={isCreateClassOpen}
        onClose={() => setIsCreateClassOpen(false)}
        onCreate={handleCreateClass}
      />

      <QuickGradeModal
        isOpen={gradeModalInfo.isOpen}
        onClose={() =>
          setGradeModalInfo({ isOpen: false, title: '', classGroup: '' })
        }
        taskTitle={gradeModalInfo.title}
        classGroup={gradeModalInfo.classGroup}
        onGradeSaved={handleGradeSaved}
      />

      <AttendanceQrModal
        isOpen={qrModalInfo.isOpen}
        onClose={() => setQrModalInfo({ isOpen: false, className: '' })}
        classNameTitle={qrModalInfo.className}
        onSwitchToManual={() =>
          setManualRosterInfo({ isOpen: true, className: qrModalInfo.className })
        }
      />

      <ManualRosterModal
        isOpen={manualRosterInfo.isOpen}
        onClose={() => setManualRosterInfo({ isOpen: false, className: '' })}
        classNameTitle={manualRosterInfo.className}
        onSave={handleSaveManualRoster}
      />

      <AttendanceRekapModal
        isOpen={isRekapModalOpen}
        onClose={() => setIsRekapModalOpen(false)}
        onEdit={() => {
          setIsRekapModalOpen(false);
          setManualRosterInfo({ isOpen: true, className: 'X MIPA 1' });
        }}
      />

      {/* Student Modals */}
      <StudentScanQrModal
        isOpen={isScanQrOpen}
        onClose={() => setIsScanQrOpen(false)}
        onSuccess={(msg) => showToast(msg)}
      />

      <StudentSubmitTaskModal
        isOpen={!!selectedTaskToSubmit}
        onClose={() => setSelectedTaskToSubmit(null)}
        task={selectedTaskToSubmit}
        onSubmitSuccess={handleStudentSubmitTask}
      />

      <StudentQuizModal
        isOpen={isQuizModalOpen}
        onClose={() => setIsQuizModalOpen(false)}
        onQuizCompleted={handleQuizCompleted}
      />

      <StudentPermissionModal
        isOpen={isPermissionModalOpen}
        onClose={() => setIsPermissionModalOpen(false)}
        onSubmit={handleStudentPermissionSubmitted}
      />

      {/* Notifications Drawer */}
      <NotificationsDrawer
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        role={role}
        onActionClick={(title) => showToast(`Membuka rincian: ${title}`)}
      />
    </div>
  );
}
