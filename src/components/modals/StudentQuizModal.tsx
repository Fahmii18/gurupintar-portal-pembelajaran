import React, { useState, useEffect } from 'react';

interface StudentQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  onQuizCompleted: (score: number) => void;
}

interface Question {
  id: number;
  text: string;
  options: string[];
  correctIndex: number;
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    text: 'Hukum I Termodinamika pada hakikatnya merupakan pernyataan dari prinsip kekekalan...',
    options: ['Massa', 'Energi', 'Momentum', 'Entropi'],
    correctIndex: 1,
  },
  {
    id: 2,
    text: 'Proses termodinamika yang berlangsung pada volume tetap (konstan) dinamakan...',
    options: ['Isotermal', 'Isobarik', 'Isokhorik', 'Adiabatik'],
    correctIndex: 2,
  },
  {
    id: 3,
    text: 'Pada siklus Carnot, efisiensi termal mesin kalor bergantung secara langsung pada...',
    options: [
      'Jenis fluida kerja yang digunakan',
      'Suhu reservoir tinggi dan rendah',
      'Besarnya kapasitas kalor gas ideal',
      'Kecepatan putaran poros mesin',
    ],
    correctIndex: 1,
  },
];

export const StudentQuizModal: React.FC<StudentQuizModalProps> = ({
  isOpen,
  onClose,
  onQuizCompleted,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [timeLeft, setTimeLeft] = useState(30 * 60);
  const [isFinished, setIsFinished] = useState(false);
  const [finalScore, setFinalScore] = useState(0);

  useEffect(() => {
    if (!isOpen || isFinished) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [isOpen, isFinished]);

  if (!isOpen) return null;

  const handleSelectOption = (qIdx: number, optIdx: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
  };

  const handleFinish = () => {
    let correct = 0;
    QUESTIONS.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctIndex) {
        correct++;
      }
    });
    const calculated = Math.round((correct / QUESTIONS.length) * 100);
    setFinalScore(calculated);
    setIsFinished(true);
    onQuizCompleted(calculated);
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const timerStr = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  const currentQ = QUESTIONS[currentIdx];

  return (
    <div className="fixed inset-0 z-50 bg-[#213145]/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl p-5 sm:p-6 shadow-2xl flex flex-col gap-3.5 animate-in slide-in-from-bottom duration-200 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-[#c4c5d5]/30 pb-2">
          <div>
            <span className="px-2 py-0.5 rounded-full bg-[#86f2e4]/30 text-[#006a61] text-[10px] font-bold uppercase tracking-wider">
              Kuis Formatif Online
            </span>
            <h3 className="font-headline text-[16px] text-[#0b1c30] font-bold mt-0.5">
              Termodinamika & Hukum Gas
            </h3>
          </div>
          <div className="flex items-center gap-2">
            {!isFinished && (
              <span className="px-2.5 py-1 rounded-full bg-[#ffdad6] text-[#ba1a1a] text-xs font-bold flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">timer</span>
                <span>{timerStr}</span>
              </span>
            )}
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-[#eff4ff] flex items-center justify-center text-[#444653] hover:text-[#0b1c30]"
              type="button"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>
        </div>

        {isFinished ? (
          <div className="flex flex-col items-center text-center py-4 gap-3">
            <div className="w-16 h-16 rounded-full bg-[#86f2e4]/30 text-[#006a61] flex items-center justify-center text-3xl font-bold">
              🎉
            </div>
            <div>
              <h4 className="font-headline text-xl font-bold text-[#0b1c30]">
                Kuis Berhasil Diselesaikan!
              </h4>
              <p className="text-xs text-[#444653] mt-1">
                Nilai akhir Anda langsung terkirim ke buku nilai Pak Aris.
              </p>
            </div>

            <div className="p-4 bg-[#eff4ff] rounded-2xl w-full flex items-center justify-around">
              <div>
                <span className="text-[11px] text-[#444653] font-semibold uppercase block">
                  Nilai Akhir
                </span>
                <span className="font-headline text-3xl font-bold text-[#00288e]">
                  {finalScore}
                </span>
                <span className="text-xs text-[#757684]"> / 100</span>
              </div>
              <div className="h-10 w-px bg-[#c4c5d5]/50" />
              <div>
                <span className="text-[11px] text-[#444653] font-semibold uppercase block">
                  Predikat
                </span>
                <span className="text-sm font-bold text-[#006a61] block">
                  {finalScore >= 80 ? 'Sangat Memuaskan' : 'Cukup Baik'}
                </span>
                <span className="text-[10px] text-[#757684]">XP +120 diperoleh</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-full h-11 rounded-xl bg-[#00288e] text-white text-xs font-semibold shadow-md mt-2"
            >
              Tutup & Kembali ke Menu
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {/* Progress indicator */}
            <div className="flex items-center justify-between text-xs text-[#444653]">
              <span>
                Soal <strong className="text-[#00288e]">{currentIdx + 1}</strong> dari{' '}
                {QUESTIONS.length}
              </span>
              <span>Bobot: 33.3 Poin</span>
            </div>
            <div className="w-full bg-[#eff4ff] h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-[#00288e] h-full rounded-full transition-all duration-300"
                style={{ width: `${((currentIdx + 1) / QUESTIONS.length) * 100}%` }}
              />
            </div>

            {/* Question Text */}
            <div className="p-3.5 bg-[#eff4ff] rounded-2xl border border-[#c4c5d5]/30">
              <p className="text-sm font-semibold text-[#0b1c30] leading-relaxed">
                {currentQ.text}
              </p>
            </div>

            {/* Options */}
            <div className="flex flex-col gap-2">
              {currentQ.options.map((opt, oIdx) => {
                const isSelected = selectedAnswers[currentIdx] === oIdx;
                const optLetter = String.fromCharCode(65 + oIdx);
                return (
                  <button
                    key={oIdx}
                    type="button"
                    onClick={() => handleSelectOption(currentIdx, oIdx)}
                    className={`p-3 rounded-xl border text-left flex items-start gap-2.5 transition-all ${
                      isSelected
                        ? 'bg-[#dde1ff]/50 border-[#00288e] text-[#00288e] font-semibold'
                        : 'bg-white border-[#c4c5d5]/40 text-[#0b1c30] hover:bg-[#eff4ff]'
                    }`}
                  >
                    <span
                      className={`w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center flex-shrink-0 ${
                        isSelected
                          ? 'bg-[#00288e] text-white'
                          : 'bg-[#eff4ff] text-[#444653]'
                      }`}
                    >
                      {optLetter}
                    </span>
                    <span className="text-xs leading-normal mt-0.5">{opt}</span>
                  </button>
                );
              })}
            </div>

            {/* Stepper Buttons */}
            <div className="flex gap-2 pt-2">
              {currentIdx > 0 && (
                <button
                  type="button"
                  onClick={() => setCurrentIdx((prev) => prev - 1)}
                  className="flex-1 h-11 rounded-xl bg-[#e5eeff] text-[#0b1c30] text-xs font-semibold"
                >
                  Sebelumnya
                </button>
              )}
              {currentIdx < QUESTIONS.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentIdx((prev) => prev + 1)}
                  className="flex-1 h-11 rounded-xl bg-[#00288e] text-white text-xs font-semibold shadow-sm"
                >
                  Selanjutnya
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleFinish}
                  className="flex-1 h-11 rounded-xl bg-[#006a61] text-white text-xs font-semibold shadow-md"
                >
                  Kirim Jawaban Kuis
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
