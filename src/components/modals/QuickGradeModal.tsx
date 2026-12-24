import React, { useState } from 'react';

interface QuickGradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  taskTitle: string;
  classGroup: string;
  onGradeSaved: (studentName: string, score: number, feedback: string) => void;
}

export const QuickGradeModal: React.FC<QuickGradeModalProps> = ({
  isOpen,
  onClose,
  taskTitle,
  classGroup,
  onGradeSaved,
}) => {
  const [score, setScore] = useState<number>(88);
  const [selectedChips, setSelectedChips] = useState<string[]>([
    '+ Analisis Sangat Rinci',
    '+ Grafik Tepat & Rapi',
  ]);
  const [currentStudentIndex, setCurrentStudentIndex] = useState(0);

  const studentsList = [
    { name: 'Ahmad Dani Ramadhan', initials: 'AD', nisn: '0081273918', time: 'Diserahkan 2 jam lalu' },
    { name: 'Bella Anggraini', initials: 'BA', nisn: '006482911', time: 'Diserahkan 3 jam lalu' },
    { name: 'Farhan Pratama', initials: 'FP', nisn: '0064829104', time: 'Diserahkan 4 jam lalu' },
    { name: 'Siti Rahma', initials: 'SR', nisn: '006482940', time: 'Diserahkan 5 menit lalu' },
  ];

  if (!isOpen) return null;

  const currentStudent = studentsList[currentStudentIndex % studentsList.length];

  const handleAdjustScore = (delta: number) => {
    setScore((prev) => Math.max(0, Math.min(100, prev + delta)));
  };

  const toggleChip = (chip: string) => {
    if (selectedChips.includes(chip)) {
      setSelectedChips(selectedChips.filter((c) => c !== chip));
    } else {
      setSelectedChips([...selectedChips, chip]);
    }
  };

  const handleSave = () => {
    const feedbackStr = selectedChips.join(', ');
    onGradeSaved(currentStudent.name, score, feedbackStr);

    if (currentStudentIndex < studentsList.length - 1) {
      setCurrentStudentIndex((prev) => prev + 1);
      setScore(85);
      setSelectedChips(['+ Analisis Sangat Rinci']);
    } else {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#213145]/40 backdrop-blur-xs flex flex-col justify-end transition-opacity">
      <div className="w-full max-w-lg mx-auto bg-white rounded-t-3xl shadow-2xl p-4 sm:p-6 flex flex-col gap-3.5 max-h-[85vh] overflow-y-auto animate-in slide-in-from-bottom duration-300">
        {/* Sheet Handle */}
        <div
          className="w-12 h-1.5 bg-[#c4c5d5] rounded-full mx-auto cursor-pointer"
          onClick={onClose}
        />

        <div className="flex items-start justify-between pb-1 border-b border-[#c4c5d5]/30">
          <div>
            <span className="px-2.5 py-0.5 rounded-md bg-[#e5eeff] text-[#00288e] text-xs font-semibold">
              {classGroup}
            </span>
            <h2 className="font-headline text-[18px] text-[#0b1c30] font-bold mt-1">
              {taskTitle || 'Penilaian Siswa'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-[#eff4ff] flex items-center justify-center text-[#444653] hover:text-[#0b1c30]"
            type="button"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Student Profile Card */}
        <div className="bg-[#eff4ff] p-3.5 rounded-2xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-[#dde1ff] flex items-center justify-center text-[#001453] font-bold text-sm">
              {currentStudent.initials}
            </div>
            <div>
              <p className="text-sm font-bold text-[#0b1c30] leading-tight">
                {currentStudent.name}
              </p>
              <p className="text-xs text-[#444653] mt-0.5">
                NISN: {currentStudent.nisn} • {currentStudent.time}
              </p>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-[#ffddb8] text-[#4c2e00] text-[11px] font-bold">
            Esai File PDF
          </span>
        </div>

        {/* Document Preview Badge */}
        <div className="bg-[#f8f9ff] border border-[#d3e4fe] p-3 rounded-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#ba1a1a] text-[24px]">
              picture_as_pdf
            </span>
            <div>
              <span className="text-xs font-semibold text-[#0b1c30] block">
                Lembar_Analisis_{currentStudent.name.replace(/\s+/g, '_')}.pdf
              </span>
              <span className="text-[11px] text-[#757684]">2.4 MB • 4 Halaman</span>
            </div>
          </div>
          <button
            onClick={() => alert(`Membuka lampiran berkas PDF untuk ${currentStudent.name}...`)}
            className="px-2.5 py-1 bg-white text-[#00288e] rounded-lg text-xs font-semibold border border-[#d3e4fe] hover:bg-[#eff4ff]"
          >
            Buka PDF
          </button>
        </div>

        {/* Grade Scoring Form & Micro Controls */}
        <div className="bg-[#eff4ff]/60 p-4 rounded-2xl flex flex-col gap-3 border border-[#c4c5d5]/30">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-[#0b1c30]">
              Input Nilai Siswa (0 - 100)
            </label>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleAdjustScore(-5)}
                className="w-9 h-9 rounded-xl bg-white border border-[#c4c5d5]/50 text-[#0b1c30] flex items-center justify-center active:scale-95 transition-all shadow-xs"
              >
                <span className="material-symbols-outlined text-[18px]">remove</span>
              </button>
              <input
                type="number"
                min="0"
                max="100"
                value={score}
                onChange={(e) => setScore(Math.max(0, Math.min(100, Number(e.target.value) || 0)))}
                className="w-16 h-9 text-center bg-white font-headline text-lg font-bold text-[#00288e] rounded-xl border border-[#c4c5d5]/50 focus:outline-none focus:ring-2 focus:ring-[#00288e]/30 shadow-xs"
              />
              <button
                type="button"
                onClick={() => handleAdjustScore(5)}
                className="w-9 h-9 rounded-xl bg-white border border-[#c4c5d5]/50 text-[#0b1c30] flex items-center justify-center active:scale-95 transition-all shadow-xs"
              >
                <span className="material-symbols-outlined text-[18px]">add</span>
              </button>
            </div>
          </div>

          {/* Quick Rubric / Feedback Chips */}
          <div>
            <span className="text-[11px] text-[#444653] font-semibold uppercase tracking-wider block mb-1.5">
              Catatan Umpan Balik Cepat:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {[
                '+ Analisis Sangat Rinci',
                '+ Grafik Tepat & Rapi',
                '+ Pemahaman Konsep Kuat',
                'Perbaiki Kesimpulan',
                'Periksa Ketelitian Rumus',
              ].map((chip) => {
                const isSelected = selectedChips.includes(chip);
                return (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => toggleChip(chip)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                      isSelected
                        ? 'bg-[#86f2e4] text-[#005049] shadow-xs'
                        : 'bg-white text-[#444653] border border-[#c4c5d5]/40 hover:bg-[#e5eeff]'
                    }`}
                  >
                    {chip}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-2">
          <button
            type="button"
            onClick={handleSave}
            className="w-full h-12 rounded-xl bg-[#00288e] text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-md active:scale-98 transition-transform"
          >
            <span className="material-symbols-outlined text-[20px]">check_circle</span>
            <span>
              Simpan & Siswa Berikutnya ({currentStudentIndex + 1}/{studentsList.length})
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
