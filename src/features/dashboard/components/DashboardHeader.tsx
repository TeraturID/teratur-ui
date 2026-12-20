import React from "react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { Clock, Package, RefreshCw, Sparkles, Store } from "lucide-react";
import { ROUTES } from "@/shared/constants/routes";
import { IloveTeraturLogo } from "@/shared/assets";
import type { Outlet, Shift } from "@/shared/types/api";

interface DashboardHeaderProps {
  activeOutlet?: Outlet;
  activeShift?: Shift | null;
  isLoadingShift: boolean;
  timeRange: string;
  onTimeRangeChange: (type: string) => void;
  onRefresh: () => void;
}

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  activeOutlet,
  activeShift,
  isLoadingShift,
  timeRange,
  onTimeRangeChange,
  onRefresh,
}) => {
  const navigate = useNavigate();

  return (
    <div className="bg-white p-5 rounded-2xl border border-[#E2E2E2]/80 shadow-sm flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <span className="p-2 text-[#0066FF] rounded-xl flex items-center justify-center">
            <img
              src={IloveTeraturLogo}
              alt="Logo TERATUR"
              className="w-10 h-full object-contain"
            />{" "}
          </span>
          <h1 className="text-xl sm:text-2xl font-bold text-[#0A0A0A] tracking-tight">
            Ringkasan Bisnis & Operasional TERATUR
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#525252]">
          {activeOutlet && (
            <>
              <span className="flex items-center gap-1 font-semibold text-[#525252] bg-[#F6F6F6] px-2 py-0.5 rounded-md">
                <Store className="w-3.5 h-3.5 text-[#0066FF]" />{" "}
                {activeOutlet.name}
              </span>
              <span>•</span>
            </>
          )}
          <span
            className={`flex items-center gap-1 font-semibold px-2 py-0.5 rounded-md ${
              activeShift
                ? "text-[#1D7F0E] bg-[#ECFAE9]"
                : "text-[#525252] bg-[#F6F6F6]"
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            {isLoadingShift
              ? "Memuat shift..."
              : activeShift
                ? `Shift ${activeShift.shiftName === "morning" ? "Pagi" : "Sore"} Aktif`
                : "Shift Belum Dibuka"}
          </span>
          <span>•</span>
          <button
            onClick={onRefresh}
            className="flex items-center gap-1 text-[#0066FF] font-semibold hover:underline cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Refresh
          </button>
        </div>
      </div>

      {/* Quick Filters & Shortcuts */}
      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
        {/* Filter Waktu */}
        <div className="inline-flex rounded-xl p-1 bg-[#F6F6F6] border border-[#E2E2E2]/60 text-xs">
          {["hari", "kemarin", "minggu", "bulan"].map((type) => (
            <button
              key={type}
              onClick={() => {
                onTimeRangeChange(type);
                toast.info(`Memuat data statistik periode: ${type}`);
              }}
              className={`px-3 py-1.5 rounded-lg capitalize transition-all font-semibold cursor-pointer ${
                timeRange === type
                  ? "bg-white text-[#0066FF] shadow-sm font-bold"
                  : "text-[#525252] hover:text-[#0A0A0A]"
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Shortcut Input Opname / Waste */}
        <button
          onClick={() => navigate(ROUTES.DASHBOARD.PERSEDIAAN)}
          className="px-3.5 py-2 bg-[#F6F6F6] hover:bg-[#E2E2E2] text-[#525252] rounded-xl text-xs font-bold flex items-center gap-1.5 transition-[color,background-color,translate,scale] duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer"
        >
          <Package className="w-3.5 h-3.5 text-[#525252]" />
          Kelola Stok & Waste
        </button>

        {/* Shortcut Master Data Resep / HPP */}
        <button
          onClick={() => navigate(ROUTES.DASHBOARD.MASTER_DATA.INDEX)}
          className="px-4 py-2 bg-[#0066FF] hover:bg-[#0052CC] text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm shadow-[#0066FF]/30 transition-[background-color,translate,scale,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-md active:scale-95 cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5" />
          Master Produk & HPP
        </button>
      </div>
    </div>
  );
};
