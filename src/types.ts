export type UserRole = 'teacher' | 'student';

export type TeacherTab = 'beranda' | 'kelas-saya' | 'tugas-dan-nilai' | 'jadwal-dan-presensi';
export type StudentTab = 'student-dashboard' | 'student-courses' | 'student-assignments' | 'student-schedule';

export interface ClassItem {
  id: string;
  name: string;
  code: string;
  room: string;
  category: 'Wajib' | 'Peminatan' | 'Lintas Minat';
  grade: string;
  studentsCount: number;
  modulesCount: number;
  activeTasksCount: number;
  progressPercent: number;
  progressLabel: string;
  currentWeek: string;
  currentTopic: string;
  materials: {
    pdf: string;
    video: string;
    quiz?: string;
  };
  accentColor: string;
}

export interface StudentAttendanceItem {
  id: string;
  name: string;
  nisn: string;
  status: 'H' | 'S' | 'I' | 'A';
  note?: string;
}

export interface TaskItem {
  id: string;
  title: string;
  subject: string;
  classGroup: string;
  deadlineText: string;
  daysRemaining: number;
  totalStudents: number;
  submittedCount: number;
  gradedCount: number;
  pendingCount: number;
  unsubmittedCount: number;
  averageScore?: number;
  category: 'pending' | 'active' | 'completed';
  type: 'Tugas' | 'Kuis' | 'Praktikum';
  pendingBadge: string;
}

export interface StudentCourse {
  id: string;
  name: string;
  title?: string;
  teacher: string;
  category: string;
  categoryLabel?: string;
  gradeAverage: number;
  currentTopic: string;
  currentChapter?: string;
  progressPercent: number;
  modulesCount: number;
  modulesCompleted?: number;
  totalModules?: number;
  subLabel?: string;
  accentColor: string;
  imageUrl?: string;
}

export interface StudentTask {
  id: string;
  title: string;
  subject: string;
  type: string;
  teacher: string;
  points?: number;
  weight?: string;
  timeLeft?: string;
  deadlineText: string;
  formatText?: string;
  description: string;
  status: 'todo' | 'review' | 'done';
  priority?: 'high' | 'normal';
  isUrgent?: boolean;
  grade?: number;
  feedback?: string;
  userSubmission?: {
    submittedAt?: string;
    score?: number;
    feedback?: string;
    gradePredicate?: string;
  };
}
