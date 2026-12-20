import React from "react";
import { Clock, UserPlus, Users } from "lucide-react";

interface KaryawanHeaderProps {
  hasActiveShift: boolean;
  onOpenShiftHandover: () => void;
  onOpenAddStaff: () => void;
}

export const KaryawanHeader: React.FC<KaryawanHeaderProps> = ({
  hasActiveShift,
  onOpenShiftHandover,
  onOpenAddStaff,
}) => (
  <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E2E2E2]/80 shadow-xs flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
    <div className="space-y-1">
      <div className="flex items-center gap-2">
        <span className="p-2 bg-[#0066FF]/10 text-[#0066FF] rounded-xl flex items-center justify-center">
          <Users className="w-5 h-5" />
        </span>
        <h1 className="text-lg sm:text-2xl font-bold text-[#0A0A0A] tracking-tight">
          Manajemen Karyawan & Shift
        </h1>
      </div>
      <p className="text-xs sm:text-sm text-[#525252]">
        Kelola data staf, buka & tutup shift kasir, performa penjualan tim, dan
        payroll gaji.
      </p>
    </div>

    <div className="flex flex-wrap items-center gap-2 sm:gap-3">
      <button
        onClick={onOpenShiftHandover}
        className="px-3.5 py-2 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors shadow-xs active:scale-95 cursor-pointer"
      >
        <Clock className="w-3.5 h-3.5 text-amber-600" />
        {hasActiveShift ? "Tutup & Serah Terima Shift" : "Buka Shift Kasir"}
      </button>

      <button
        onClick={onOpenAddStaff}
        className="px-4 py-2 bg-[#0066FF] hover:bg-[#0052CC] text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-xs shadow-[#0066FF]/30 active:scale-95 cursor-pointer"
      >
        <UserPlus className="w-3.5 h-3.5" />+ Tambah Staf Baru
      </button>
    </div>
  </div>
);
