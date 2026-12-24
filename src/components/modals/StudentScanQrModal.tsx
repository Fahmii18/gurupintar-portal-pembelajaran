import React, { useState } from 'react';

interface StudentScanQrModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (message: string) => void;
}

export const StudentScanQrModal: React.FC<StudentScanQrModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const [isScanning, setIsScanning] = useState(false);

  if (!isOpen) return null;

  const handleConfirm = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      onSuccess('Presensi Sesi Matematika Wajib berhasil! Hadir di Ruang 10-A.');
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#213145]/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-sm p-6 shadow-2xl flex flex-col items-center text-center animate-in slide-in-from-bottom duration-200">
        <div className="w-12 h-1.5 rounded-full bg-[#c4c5d5] mb-4 sm:hidden" />

        <div className="w-14 h-14 rounded-2xl bg-[#86f2e4]/30 text-[#006a61] flex items-center justify-center mb-3 shadow-sm">
          <span className="material-symbols-outlined text-[32px]">qr_code_scanner</span>
        </div>

        <h3 className="font-headline text-[18px] text-[#0b1c30] font-bold">
          Pindai Kode QR Kelas
        </h3>
        <p className="text-xs text-[#444653] mt-1 mb-4 leading-relaxed">
          Arahkan kamera ke layar presentasi guru di <strong>Ruang 10-A (Gedung B)</strong>. Validasi radius geofence: <span className="text-[#006a61] font-semibold">Tersambung (15m)</span>.
        </p>

        {/* Simulated Camera Viewfinder */}
        <div className="relative w-52 h-52 rounded-2xl bg-[#0b1c30] flex items-center justify-center overflow-hidden mb-4 shadow-inner">
          <div className="absolute inset-4 rounded-xl border-2 border-dashed border-[#86f2e4] pointer-events-none" />
          
          {/* Animated Scanning Laser Line */}
          <div className="absolute left-6 right-6 h-0.5 bg-[#86f2e4] shadow-[0_0_8px_#86f2e4] animate-bounce" />

          {/* Background Camera Mock UI */}
          <div className="flex flex-col items-center text-white/60 text-xs">
            <span className="material-symbols-outlined text-[48px] text-[#86f2e4] opacity-80 mb-1">
              qr_code_2
            </span>
            <span>Mendeteksi QR Presensi...</span>
          </div>
        </div>

        <div className="flex gap-2 w-full">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 h-11 rounded-xl bg-[#e5eeff] text-[#0b1c30] text-xs font-semibold hover:bg-[#dce9ff]"
          >
            Batal
          </button>
          <button
            type="button"
            disabled={isScanning}
            onClick={handleConfirm}
            className="flex-1 h-11 rounded-xl bg-[#00288e] text-white text-xs font-semibold shadow-md hover:bg-[#1e40af] flex items-center justify-center gap-1.5 transition-all"
          >
            {isScanning ? (
              <>
                <span className="material-symbols-outlined text-[16px] animate-spin">
                  progress_activity
                </span>
                <span>Memverifikasi...</span>
              </>
            ) : (
              <>
                <span className="material-symbols-outlined text-[16px]">check_circle</span>
                <span>Konfirmasi Hadir</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
