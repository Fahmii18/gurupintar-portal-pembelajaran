import React, { useState } from 'react';
import { StudentTask } from '../../types';

interface StudentSubmitTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  task: StudentTask | null;
  onSubmitSuccess: (taskId: string, fileName: string) => void;
}

export const StudentSubmitTaskModal: React.FC<StudentSubmitTaskModalProps> = ({
  isOpen,
  onClose,
  task,
  onSubmitSuccess,
}) => {
  const [fileName, setFileName] = useState('Analisis_Grafik_Farhan_Pratama.pdf');
  const [studentNote, setStudentNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen || !task) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      onSubmitSuccess(task.id, fileName);
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#213145]/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl p-5 sm:p-6 shadow-2xl flex flex-col gap-3.5 animate-in slide-in-from-bottom duration-200">
        <div className="flex items-center justify-between">
          <div>
            <span className="px-2 py-0.5 rounded-full bg-[#dde1ff] text-[#00288e] text-[10px] font-bold uppercase tracking-wider">
              {task.subject}
            </span>
            <h3 className="font-headline text-[18px] text-[#0b1c30] font-bold mt-1">
              Unggah Pengumpulan Tugas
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

        <div className="bg-[#eff4ff] p-3 rounded-xl">
          <p className="text-xs font-semibold text-[#0b1c30]">{task.title}</p>
          <p className="text-[11px] text-[#444653] mt-0.5">
            Pengajar: {task.teacher} • Tenggat: {task.deadlineText}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          {/* File Upload Drop Area */}
          <div className="border-2 border-dashed border-[#00288e]/30 hover:border-[#00288e] rounded-2xl p-4 bg-[#f8f9ff] text-center flex flex-col items-center justify-center gap-1.5 transition-colors cursor-pointer">
            <span className="material-symbols-outlined text-[#00288e] text-[36px]">
              cloud_upload
            </span>
            <div className="text-xs font-semibold text-[#0b1c30]">
              {fileName || 'Pilih atau Seret Berkas Anda'}
            </div>
            <p className="text-[11px] text-[#757684]">
              Format PDF, DOCX, atau Gambar PNG/JPG (Maks. 25 MB)
            </p>
            <button
              type="button"
              onClick={() => {
                const sampleNames = [
                  'Tugas_Geogebra_Farhan_Final.pdf',
                  'Grafik_Fungsi_Kuadrat_Farhan.pdf',
                  'Lembar_Kerja_4.2_Lengkap.pdf',
                ];
                const rand = sampleNames[Math.floor(Math.random() * sampleNames.length)];
                setFileName(rand);
              }}
              className="mt-1 px-3 py-1 bg-white text-[#00288e] border border-[#d3e4fe] rounded-lg text-xs font-semibold hover:bg-[#eff4ff]"
            >
              Ganti Berkas Sampel
            </button>
          </div>

          {/* Student Note */}
          <div>
            <label className="block text-xs font-semibold text-[#0b1c30] mb-1">
              Catatan untuk Guru (Opsional)
            </label>
            <textarea
              rows={2}
              value={studentNote}
              onChange={(e) => setStudentNote(e.target.value)}
              placeholder="Contoh: Lampiran grafik Geogebra sudah saya sertakan pada halaman 2."
              className="w-full p-2.5 rounded-xl bg-[#eff4ff] text-[#0b1c30] text-xs placeholder:text-[#757684] focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#00288e]/20 border border-[#c4c5d5]/30 resize-none"
            />
          </div>

          <div className="pt-2 flex gap-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 h-11 rounded-xl bg-[#e5eeff] text-[#0b1c30] text-xs font-semibold hover:bg-[#dce9ff]"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 h-11 rounded-xl bg-[#00288e] text-white text-xs font-semibold shadow-md active:scale-98 transition-transform flex items-center justify-center gap-1.5"
            >
              {isSubmitting ? (
                <span>Mengirim...</span>
              ) : (
                <>
                  <span className="material-symbols-outlined text-[16px]">send</span>
                  <span>Kirim Tugas</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
