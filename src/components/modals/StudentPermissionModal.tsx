import React, { useState } from 'react';

interface StudentPermissionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (reason: string, type: 'Sakit' | 'Izin') => void;
}

export const StudentPermissionModal: React.FC<StudentPermissionModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
}) => {
  const [type, setType] = useState<'Sakit' | 'Izin'>('Sakit');
  const [reason, setReason] = useState('');
  const [hasFile, setHasFile] = useState(true);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(reason || (type === 'Sakit' ? 'Demam dan flu' : 'Keperluan keluarga'), type);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#213145]/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl p-5 sm:p-6 shadow-2xl flex flex-col gap-3.5 animate-in slide-in-from-bottom duration-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#6b4200] text-[24px]">
              medical_services
            </span>
            <h3 className="font-headline text-[17px] text-[#0b1c30] font-bold">
              Pengajuan Izin / Sakit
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

        <p className="text-xs text-[#444653]">
          Permohonan akan otomatis diverifikasi oleh Wali Kelas dan Pak Aris sebagai Guru Mapel.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <div>
            <label className="block text-xs font-semibold text-[#0b1c30] mb-1">
              Jenis Permohonan
            </label>
            <div className="grid grid-cols-2 gap-2">
              <label
                className={`flex items-center gap-2 p-2.5 rounded-xl cursor-pointer border text-xs font-semibold ${
                  type === 'Sakit'
                    ? 'bg-[#ffddb8]/40 border-[#6b4200] text-[#4c2e00]'
                    : 'bg-[#eff4ff] border-transparent text-[#0b1c30]'
                }`}
              >
                <input
                  type="radio"
                  name="perm_type"
                  checked={type === 'Sakit'}
                  onChange={() => setType('Sakit')}
                  className="accent-[#6b4200]"
                />
                <span>Izin Sakit</span>
              </label>
              <label
                className={`flex items-center gap-2 p-2.5 rounded-xl cursor-pointer border text-xs font-semibold ${
                  type === 'Izin'
                    ? 'bg-[#dde1ff]/40 border-[#00288e] text-[#00288e]'
                    : 'bg-[#eff4ff] border-transparent text-[#0b1c30]'
                }`}
              >
                <input
                  type="radio"
                  name="perm_type"
                  checked={type === 'Izin'}
                  onChange={() => setType('Izin')}
                  className="accent-[#00288e]"
                />
                <span>Keperluan Khusus</span>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0b1c30] mb-1">
              Alasan / Keterangan
            </label>
            <textarea
              rows={2}
              required
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Contoh: Mengalami demam tinggi dan disarankan dokter istirahat di rumah..."
              className="w-full p-2.5 rounded-xl bg-[#eff4ff] text-[#0b1c30] text-xs placeholder:text-[#757684] focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#00288e]/20 border border-[#c4c5d5]/30 resize-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0b1c30] mb-1">
              Lampiran Surat Dokter / Bukti (Opsional)
            </label>
            <div
              onClick={() => setHasFile(!hasFile)}
              className="p-2.5 rounded-xl bg-[#eff4ff] border border-dashed border-[#c4c5d5] flex items-center justify-between cursor-pointer hover:bg-[#e5eeff]"
            >
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[20px] text-[#00288e]">
                  attach_file
                </span>
                <span className="text-xs text-[#0b1c30]">
                  {hasFile ? 'Surat_Dokter_Klinik_Sehat.pdf (320 KB)' : 'Pilih Berkas Lampiran'}
                </span>
              </div>
              <span className="text-[10px] text-[#00288e] font-semibold">
                {hasFile ? 'Terpasang' : 'Unggah'}
              </span>
            </div>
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
              className="flex-1 h-11 rounded-xl bg-[#00288e] text-white text-xs font-semibold shadow-md active:scale-98 transition-transform"
            >
              Kirim Pengajuan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
