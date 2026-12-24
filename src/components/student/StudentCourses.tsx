import React, { useState } from 'react';
import { StudentCourse } from '../../types';

interface StudentCoursesProps {
  courses: StudentCourse[];
  onShowToast: (msg: string) => void;
}

export const StudentCourses: React.FC<StudentCoursesProps> = ({
  courses,
  onShowToast,
}) => {
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredCourses = courses.filter((course) => {
    if (filterCategory !== 'all' && course.category !== filterCategory) return false;
    if (searchQuery.trim()) {
      const term = searchQuery.toLowerCase().trim();
      return (
        course.name.toLowerCase().includes(term) ||
        course.teacher.toLowerCase().includes(term) ||
        course.currentTopic.toLowerCase().includes(term)
      );
    }
    return true;
  });

  return (
    <div className="flex flex-col w-full pb-8">
      {/* Header section */}
      <section className="px-4 pt-3 pb-2 flex flex-col gap-1">
        <div className="flex items-center justify-between">
          <span className="text-xs text-[#006a61] font-semibold flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#006a61]" />
            Semester Ganjil 2024/2025
          </span>
          <span className="text-xs bg-[#e5eeff] text-[#00288e] px-2.5 py-0.5 rounded-full font-bold">
            {courses.length} Mapel Aktif
          </span>
        </div>
        <h1 className="font-headline text-[24px] sm:text-[28px] font-bold text-[#0b1c30] tracking-tight">
          Pelajaran Saya
        </h1>
        <p className="text-xs text-[#444653]">
          Akses modul ajar, rekaman kelas, materi presentasi, dan bank soal latihan.
        </p>
      </section>

      {/* Search Input */}
      <section className="px-4 py-1.5">
        <div className="relative">
          <span className="material-symbols-outlined absolute left-3 top-3 text-[20px] text-[#757684]">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari mata pelajaran atau topik modul..."
            className="w-full h-11 pl-10 pr-9 rounded-2xl bg-white text-xs sm:text-sm text-[#0b1c30] placeholder:text-[#757684] shadow-xs border border-[#c4c5d5]/30 focus:outline-none focus:ring-2 focus:ring-[#00288e]/20"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-3 text-[#757684] hover:text-[#0b1c30]"
            >
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
          )}
        </div>
      </section>

      {/* Filter Category Tabs */}
      <section className="px-4 py-1.5">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {[
            { id: 'all', label: 'Semua (6)' },
            { id: 'Sains', label: 'Sains & Matematika (3)' },
            { id: 'Bahasa', label: 'Bahasa (2)' },
            { id: 'Sosial', label: 'Sosial (1)' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilterCategory(cat.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                filterCategory === cat.id
                  ? 'bg-[#00288e] text-white shadow-xs'
                  : 'bg-white text-[#444653] border border-[#c4c5d5]/30 hover:bg-[#eff4ff]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Course Cards List */}
      <section className="px-4 pt-2 flex flex-col gap-3">
        {filteredCourses.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center border border-[#c4c5d5]/30">
            <span className="material-symbols-outlined text-[36px] text-[#757684] mb-2">
              search_off
            </span>
            <p className="text-xs text-[#444653]">
              Tidak ada mata pelajaran yang cocok dengan pencarian atau filter Anda.
            </p>
          </div>
        ) : (
          filteredCourses.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-2xl p-4 shadow-sm border border-[#c4c5d5]/30 flex flex-col gap-3 hover:border-[#00288e]/30 transition-all"
            >
              {/* Header Row */}
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm shadow-xs"
                    style={{ backgroundColor: `${course.accentColor}18`, color: course.accentColor }}
                  >
                    <span className="material-symbols-outlined text-[22px]">
                      {course.category === 'Sains'
                        ? 'functions'
                        : course.category === 'Bahasa'
                        ? 'translate'
                        : 'history_edu'}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#444653] font-bold uppercase tracking-wider block">
                      {course.category}
                    </span>
                    <h3 className="font-headline text-[16px] font-bold text-[#0b1c30] leading-snug">
                      {course.name}
                    </h3>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] text-[#444653] block">Nilai Berjalan</span>
                  <span className="font-headline text-base font-bold text-[#00288e]">
                    {course.gradeAverage}
                  </span>
                </div>
              </div>

              {/* Teacher & Modules Count */}
              <div className="flex items-center justify-between text-xs text-[#444653] bg-[#eff4ff] p-2.5 rounded-xl border border-[#d3e4fe]">
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px] text-[#00288e]">
                    person
                  </span>
                  <span>{course.teacher}</span>
                </div>
                <span className="font-semibold text-[#0b1c30]">
                  {course.modulesCount} Modul Ajar
                </span>
              </div>

              {/* Progress & Current Topic */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#0b1c30] font-semibold truncate max-w-[70%]">
                    {course.currentTopic}
                  </span>
                  <span className="font-bold text-[#00288e]">{course.progressPercent}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-[#eff4ff] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${course.progressPercent}%`,
                      backgroundColor: course.accentColor,
                    }}
                  />
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-0.5">
                <button
                  onClick={() => onShowToast(`Membuka modul materi untuk ${course.name}...`)}
                  className="flex-1 h-10 rounded-xl bg-[#00288e] hover:bg-[#1e40af] text-white text-xs font-semibold flex items-center justify-center gap-1.5 shadow-sm active:scale-95 transition-all"
                >
                  <span className="material-symbols-outlined text-[16px]">menu_book</span>
                  <span>Lanjutkan Belajar</span>
                </button>
                <button
                  onClick={() => onShowToast(`Silabus lengkap dan capaian kompetensi untuk ${course.name}...`)}
                  className="px-3 h-10 rounded-xl bg-[#e5eeff] hover:bg-[#dce9ff] text-[#00288e] text-xs font-semibold flex items-center justify-center gap-1 active:scale-95 transition-all"
                >
                  <span className="material-symbols-outlined text-[16px]">info</span>
                  <span className="hidden sm:inline">Silabus</span>
                </button>
              </div>
            </div>
          ))
        )}
      </section>
    </div>
  );
};
