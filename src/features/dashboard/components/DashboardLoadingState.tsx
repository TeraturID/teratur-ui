import React from "react";
import { RefreshCw } from "lucide-react";

export const DashboardLoadingState: React.FC = () => (
  <div className="bg-[#F8FAFC] min-h-screen pb-28 flex items-center justify-center">
    <div className="text-center space-y-3">
      <RefreshCw className="w-8 h-8 text-[#337DBC] animate-spin mx-auto" />
      <p className="text-slate-600 font-semibold">Memuat data dashboard...</p>
    </div>
  </div>
);
