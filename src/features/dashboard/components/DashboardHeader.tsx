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
    <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <span className="p-2 text-[#337DBC] rounded-xl flex items-center justify-center">
            <img
              src={IloveTeraturLogo}
              alt="Logo TERATUR"
              className="w-10 h-full object-contain"
            />{" "}
          </span>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Ringkasan Bisnis & Operasional TERATUR
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
          {activeOutlet && (
            <>
              <span className="flex items-center gap-1 font-semibold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-md">
                <Store className="w-3.5 h-3.5 text-[#337DBC]" />{" "}
                {activeOutlet.name}
              </span>
              <span>•</span>
            </>
          )}
          <span
            className={`flex items-center gap-1 font-semibold px-2 py-0.5 rounded-md ${
              activeShift
                ? "text-emerald-700 bg-emerald-50"
                : "text-slate-600 bg-slate-100"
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
            className="flex items-center gap-1 text-[#337DBC] font-semibold hover:underline cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Refresh
          </button>
        </div>
      </div>

      {/* Quick Filters & Shortcuts */}
      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
        {/* Filter Waktu */}
        <div className="inline-flex rounded-xl p-1 bg-slate-100 border border-slate-200/60 text-xs">
          {["hari", "kemarin", "minggu", "bulan"].map((type) => (
            <button
              key={type}
              onClick={() => {
                onTimeRangeChange(type);
                toast.info(`Memuat data statistik periode: ${type}`);
              }}
              className={`px-3 py-1.5 rounded-lg capitalize transition-all font-semibold cursor-pointer ${
                timeRange === type
                  ? "bg-white text-[#337DBC] shadow-sm font-bold"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Shortcut Input Opname / Waste */}
        <button
          onClick={() => navigate(ROUTES.DASHBOARD.PERSEDIAAN)}
          className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-[color,background-color,translate,scale] duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer"
        >
          <Package className="w-3.5 h-3.5 text-slate-600" />
          Kelola Stok & Waste
        </button>

        {/* Shortcut Master Data Resep / HPP */}
        <button
          onClick={() => navigate(ROUTES.DASHBOARD.MASTER_DATA.INDEX)}
          className="px-4 py-2 bg-[#337DBC] hover:bg-[#28669b] text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm shadow-[#337DBC]/30 transition-[background-color,translate,scale,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-md active:scale-95 cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5" />
          Master Produk & HPP
        </button>
      </div>
    </div>
  );
};
