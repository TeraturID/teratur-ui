import React from "react";
import { RefreshCw } from "lucide-react";

export const DashboardLoadingState: React.FC = () => (
  <div className="bg-[#F6F6F6] min-h-screen pb-28 flex items-center justify-center">
    <div className="text-center space-y-3">
      <RefreshCw className="w-8 h-8 text-[#0066FF] animate-spin mx-auto" />
      <p className="text-[#525252] font-semibold">Memuat data dashboard...</p>
    </div>
  </div>
);
