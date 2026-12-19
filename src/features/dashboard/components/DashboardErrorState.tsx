import React from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";

interface DashboardErrorStateProps {
  onRetry: () => void;
}

export const DashboardErrorState: React.FC<DashboardErrorStateProps> = ({
  onRetry,
}) => (
  <div className="bg-[#F8FAFC] min-h-screen pb-28 flex items-center justify-center">
    <div className="text-center space-y-3 max-w-sm">
      <AlertTriangle className="w-8 h-8 text-rose-500 mx-auto" />
      <p className="text-slate-900 font-bold">Gagal memuat data dashboard</p>
      <p className="text-slate-500 text-sm">
        Pastikan server backend berjalan dan outlet aktif sudah dipilih.
      </p>
      <button
        onClick={onRetry}
        className="px-4 py-2 bg-[#337DBC] text-white text-sm font-bold rounded-xl flex items-center gap-2 mx-auto cursor-pointer"
      >
        <RefreshCw className="w-4 h-4" /> Coba Lagi
      </button>
    </div>
  </div>
);
