import React from "react";
import { Flame } from "lucide-react";
import type { DashboardMenuPerformanceItem } from "@/shared/types/api";
import type { DashboardMenuFilter } from "../types";
import { formatRupiah } from "../utils/dashboardHelpers";

interface DashboardMenuPerformanceCardProps {
  menuPerformance: DashboardMenuPerformanceItem[];
  selectedMenuFilter: DashboardMenuFilter;
  onFilterChange: (filter: DashboardMenuFilter) => void;
}

export const DashboardMenuPerformanceCard: React.FC<
  DashboardMenuPerformanceCardProps
> = ({ menuPerformance, selectedMenuFilter, onFilterChange }) => (
  <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
    <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div>
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400">
          Performa Menu & Analisis HPP
        </h2>
        <p className="text-base font-extrabold text-slate-900 mt-0.5">
          Daftar Menu Terlaris & Profitabilitas
        </p>
      </div>

      {/* Filter Switcher */}
      <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs font-bold">
        <button
          onClick={() => onFilterChange("terlaris")}
          className={`px-3 py-1.5 rounded-lg transition-[color,background-color,box-shadow,scale] duration-200 cursor-pointer active:scale-95 ${
            selectedMenuFilter === "terlaris"
              ? "bg-white text-[#337DBC] shadow-sm"
              : "text-slate-500"
          }`}
        >
          Paling Laris
        </button>
        <button
          onClick={() => onFilterChange("margin_tinggi")}
          className={`px-3 py-1.5 rounded-lg transition-[color,background-color,box-shadow,scale] duration-200 cursor-pointer active:scale-95 ${
            selectedMenuFilter === "margin_tinggi"
              ? "bg-white text-[#337DBC] shadow-sm"
              : "text-slate-500"
          }`}
        >
          Margin Tertinggi (%)
        </button>
      </div>
    </div>

    <div className="overflow-x-auto">
      <table className="w-full text-left text-xs sm:text-sm">
        <thead className="bg-slate-50 text-slate-400 uppercase text-[10px] sm:text-[11px] font-bold border-b border-slate-200/70 tracking-wider">
          <tr>
            <th className="p-4">Menu & Kategori</th>
            <th className="p-4">Terjual</th>
            <th className="p-4">Harga Jual</th>
            <th className="p-4">HPP Bahan</th>
            <th className="p-4">Gross Margin</th>
            <th className="p-4 text-right">Laba Kotor</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {menuPerformance.map((menu, idx) => (
            <tr key={idx} className="hover:bg-slate-50/70 transition-colors duration-200">
              <td className="p-4">
                <div className="font-bold text-slate-900 flex items-center gap-1.5">
                  {menu.soldCount >= 300 && (
                    <Flame className="w-3.5 h-3.5 text-amber-500" />
                  )}
                  {menu.name}
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">
                  Menu
                </div>
              </td>
              <td className="p-4 font-black text-slate-800">
                {menu.soldCount}{" "}
                <span className="text-[10px] font-normal text-slate-400">
                  Porsi
                </span>
              </td>
              <td className="p-4 text-slate-700 font-medium">
                {formatRupiah(menu.sellingPriceIdr)}
              </td>
              <td className="p-4 text-amber-600 font-semibold">
                {formatRupiah(menu.cogsIdr)}
              </td>
              <td className="p-4">
                <span className="inline-flex items-center font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 text-xs">
                  {menu.marginPct}%
                </span>
              </td>
              <td className="p-4 text-right font-black text-[#337DBC]">
                {formatRupiah(menu.grossProfitIdr)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);
